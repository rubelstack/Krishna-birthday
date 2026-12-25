import dronePortraitPoints from '../data/dronePortraitPoints.json';
import roseHandPoints from '../data/roseHandPoints.json';
import { canTransitionDisplay } from '../utils/transitions';

type RoseLedKind = 'red' | 'mint' | 'ivory' | 'gold';
type RawRosePoint = [number, number, RoseLedKind];
// [nx, ny, paletteId: 0..6]
type RawPortraitPoint = [number, number, number];

type SpriteKey =
  | 'red'
  | 'mint'
  | 'ivory'
  | 'gold'
  | 'skinLight'
  | 'skinMid'
  | 'terracotta'
  | 'hairIndigo';

interface DroneParticle {
  tx: number;
  ty: number;
  targetSprite: SpriteKey;
  rx: number;
  ry: number;
  roseSprite: SpriteKey;
  startX: number;
  startY: number;
  delay: number;
  twinklePhase: number;
}

interface Star {
  x: number;
  y: number;
  r: number;
  phase: number;
  speed: number;
}

interface FirecrackerSpark {
  angle: number;
  speed: number;
  color: string;
  size: number;
  twinkle: number;
}

interface FirecrackerShell {
  launchAt: number;
  burstAt: number;
  side: -1 | 1;
  targetY: number;
  radius: number;
  sparks: FirecrackerSpark[];
}

export interface DroneShowController {
  element: HTMLElement;
  play: () => void;
  skip: () => void;
}

const PORTRAIT_PALETTE: SpriteKey[] = [
  'skinLight',   // 0: warm skin highlight
  'skinMid',     // 1: warm skin tone / shadow
  'ivory',       // 2: white dupatta & embroidery
  'terracotta',  // 3: terracotta orange kameez
  'red',         // 4: crimson rose bouquet
  'mint',        // 5: sage stems & leaves
  'hairIndigo',  // 6: moonlight indigo-silver hair
];

const easeInOutCubic = (t: number): number =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

const easeOutCubic = (t: number): number => 1 - Math.pow(1 - t, 3);

const clamp01 = (v: number): number => (v < 0 ? 0 : v > 1 ? 1 : v);

/**
 * Pre-bake realistic optical LED glow sprites (bright pinpoint center + soft colored halo)
 * so thousands of additive ('lighter') drones render smoothly at 60fps.
 */
function createLedSprite(rgb: string, coreAlpha: number, haloAlpha: number): HTMLCanvasElement {
  const size = 32;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const g = c.getContext('2d')!;
  const half = size * 0.5;

  const grad = g.createRadialGradient(half, half, 0, half, half, half);
  grad.addColorStop(0, `rgba(255, 249, 240, ${coreAlpha})`);
  grad.addColorStop(0.16, `rgba(${rgb}, ${Math.min(1, haloAlpha * 2.5)})`);
  grad.addColorStop(0.45, `rgba(${rgb}, ${haloAlpha})`);
  grad.addColorStop(1, `rgba(${rgb}, 0)`);
  g.fillStyle = grad;
  g.fillRect(0, 0, size, size);
  return c;
}

export function createDroneShowIntro(onComplete: () => void): DroneShowController {
  const overlay = document.createElement('section');
  overlay.className = 'drone-intro-overlay';
  overlay.id = 'drone-show-intro';
  overlay.setAttribute('aria-label', 'Opening night sky drone show for Krishna');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('role', 'dialog');
  overlay.tabIndex = -1;

  overlay.innerHTML = `
    <canvas class="drone-sky-canvas" aria-hidden="true"></canvas>
    <div class="drone-intro-hud">
      <p class="drone-krishna-title" aria-live="polite">Happy Birthday, Krishna</p>
    </div>
    <button type="button" class="drone-skip-btn" aria-label="Skip opening animation">
      Skip <span aria-hidden="true">&#8594;</span>
    </button>
  `;

  const canvas = overlay.querySelector<HTMLCanvasElement>('.drone-sky-canvas')!;
  const ctx = canvas.getContext('2d', { alpha: false })!;
  const titleEl = overlay.querySelector<HTMLElement>('.drone-krishna-title')!;
  const skipBtn = overlay.querySelector<HTMLButtonElement>('.drone-skip-btn')!;

  const ledSprites: Record<SpriteKey, HTMLCanvasElement> = {
    red: createLedSprite('255, 52, 62', 0.92, 0.24),
    mint: createLedSprite('162, 224, 168', 0.88, 0.22),
    ivory: createLedSprite('252, 242, 226', 0.86, 0.2),
    gold: createLedSprite('246, 204, 130', 0.9, 0.24),
    skinLight: createLedSprite('250, 194, 162', 0.85, 0.22),
    skinMid: createLedSprite('220, 148, 118', 0.82, 0.2),
    terracotta: createLedSprite('238, 108, 72', 0.86, 0.22),
    hairIndigo: createLedSprite('122, 140, 188', 0.78, 0.18),
  };

  const portraitPts = dronePortraitPoints as RawPortraitPoint[];
  const rosePts = roseHandPoints as RawRosePoint[];
  const total = portraitPts.length;

  const particles: DroneParticle[] = portraitPts.map(([tx, ty, paletteId], idx) => {
    const [rx, ry, roseKind] = rosePts[idx % rosePts.length];
    const targetSprite = PORTRAIT_PALETTE[paletteId] ?? 'ivory';
    return {
      tx,
      ty,
      targetSprite,
      rx,
      ry,
      roseSprite: roseKind,
      startX: ((idx * 97) % 100) / 100 - 0.5,
      startY: 0.56 + ((idx * 53) % 24) / 100,
      delay: ((idx * 29) % 100) / 420,
      twinklePhase: (idx * 0.618) % (Math.PI * 2),
    };
  });

  const stars: Star[] = Array.from({ length: 68 }, (_, i) => ({
    x: ((i * 137.5) % 100) / 100,
    y: ((i * 73.1) % 82) / 100,
    r: 0.65 + (i % 3) * 0.42,
    phase: i * 0.9,
    speed: 0.8 + (i % 4) * 0.3,
  }));

  const firecrackerPalette = ['#f4d59a', '#faf5eb', '#e8b4a8', '#e39a76'];
  const firecrackers: FirecrackerShell[] = [
    { launchAt: 4.2, burstAt: 4.65, side: -1, targetY: 0.27, radius: 1.0, sparks: [] },
    { launchAt: 4.8, burstAt: 5.25, side: 1, targetY: 0.24, radius: 1.08, sparks: [] },
    { launchAt: 5.5, burstAt: 5.92, side: -1, targetY: 0.38, radius: 0.86, sparks: [] },
    { launchAt: 6.0, burstAt: 6.42, side: 1, targetY: 0.36, radius: 0.92, sparks: [] },
  ].map((shell, sIdx) => ({
    ...shell,
    side: shell.side as -1 | 1,
    sparks: Array.from({ length: 44 }, (_, k) => ({
      angle: (k / 44) * Math.PI * 2 + ((k * 7 + sIdx) % 5) * 0.04,
      speed: 0.52 + (((k * 19 + sIdx * 11) % 100) / 100) * 0.54,
      color: firecrackerPalette[(k + sIdx) % firecrackerPalette.length],
      size: 1.5 + (k % 3) * 0.5,
      twinkle: k * 0.8 + sIdx,
    })),
  }));

  let rafId = 0;
  let startTime = 0;
  let isFinished = false;
  let width = 0;
  let height = 0;
  let dpr = 1;

  function resizeCanvas(): void {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function finishIntro(): void {
    if (isFinished) return;
    isFinished = true;
    cancelAnimationFrame(rafId);
    window.removeEventListener('resize', resizeCanvas);

    const finalizeHide = (): void => {
      overlay.removeAttribute('data-closing');
      overlay.hidden = true;
      onComplete();
    };

    if (canTransitionDisplay()) {
      overlay.hidden = true;
      const animations = overlay.getAnimations();
      if (animations.length > 0) {
        Promise.race([
          Promise.allSettled(animations.map((a) => a.finished)),
          new Promise((r) => setTimeout(r, 900)),
        ]).then(onComplete);
      } else {
        onComplete();
      }
    } else {
      overlay.setAttribute('data-closing', '');
      const animations = overlay.getAnimations();
      if (animations.length > 0) {
        Promise.race([
          Promise.allSettled(animations.map((a) => a.finished)),
          new Promise((r) => setTimeout(r, 900)),
        ]).then(finalizeHide);
      } else {
        finalizeHide();
      }
    }
  }

  function drawHorizon(): void {
    const baseY = height * 0.93;
    ctx.fillStyle = '#070b14';
    ctx.beginPath();
    ctx.moveTo(0, height);
    ctx.lineTo(0, baseY);
    ctx.quadraticCurveTo(width * 0.18, baseY - height * 0.032, width * 0.38, baseY - height * 0.008);
    ctx.quadraticCurveTo(width * 0.56, baseY + height * 0.014, width * 0.76, baseY - height * 0.025);
    ctx.quadraticCurveTo(width * 0.9, baseY - height * 0.04, width, baseY - height * 0.012);
    ctx.lineTo(width, height);
    ctx.closePath();
    ctx.fill();
  }

  function drawFirecrackers(
    elapsed: number,
    reduced: boolean,
    centerX: number,
    scaleBox: number
  ): void {
    const maxBurstPx = Math.min(width * 0.16, 118);
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';

    for (const shell of firecrackers) {
      const flankOffset = Math.max(width * 0.24, Math.min(width * 0.38, scaleBox * 0.52));
      const bx = centerX + shell.side * flankOffset;
      const by = height * shell.targetY;

      if (reduced) {
        ctx.fillStyle = '#f4d59a';
        ctx.globalAlpha = 0.45;
        for (let k = 0; k < 12; k++) {
          const ang = (k / 12) * Math.PI * 2;
          const r = maxBurstPx * 0.45 * shell.radius;
          ctx.fillRect(bx + Math.cos(ang) * r, by + Math.sin(ang) * r, 2, 2);
        }
        continue;
      }

      if (elapsed < shell.launchAt) continue;

      if (elapsed < shell.burstAt) {
        const p = (elapsed - shell.launchAt) / (shell.burstAt - shell.launchAt);
        const eased = easeOutCubic(p);
        const startY = height * 0.93;
        const ry = startY + (by - startY) * eased;
        const rx = bx + shell.side * (1 - eased) * 18;
        for (let t = 0; t < 7; t++) {
          const tp = Math.max(0, eased - t * 0.028);
          const ty = startY + (by - startY) * tp;
          const tx = bx + shell.side * (1 - tp) * 18;
          ctx.fillStyle = t === 0 ? '#faf5eb' : '#f4d59a';
          ctx.globalAlpha = (1 - t / 7) * 0.78;
          ctx.beginPath();
          ctx.arc(tx, ty, 1.6 - t * 0.15, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.drawImage(ledSprites.ivory, rx - 9, ry - 9, 18, 18);
        continue;
      }

      const dt = elapsed - shell.burstAt;
      const burstLife = 1.85;
      if (dt > burstLife) continue;

      const lifeRatio = dt / burstLife;
      const fade =
        lifeRatio < 0.14 ? lifeRatio / 0.14 : Math.pow(1 - (lifeRatio - 0.14) / 0.86, 1.4);
      const dragDist = (1 - Math.exp(-dt * 2.65)) * maxBurstPx * shell.radius;
      const tailDist = (1 - Math.exp(-Math.max(0, dt - 0.09) * 2.65)) * maxBurstPx * shell.radius;
      const gravity = 28 * dt * dt;
      const tailGravity = 28 * Math.max(0, dt - 0.09) * Math.max(0, dt - 0.09);

      for (const sp of shell.sparks) {
        const sx = bx + Math.cos(sp.angle) * sp.speed * dragDist;
        const sy = by + Math.sin(sp.angle) * sp.speed * dragDist + gravity;
        const tx = bx + Math.cos(sp.angle) * sp.speed * tailDist;
        const ty = by + Math.sin(sp.angle) * sp.speed * tailDist + tailGravity;

        const shimmer = 0.72 + 0.28 * Math.sin(elapsed * 9 + sp.twinkle);
        ctx.strokeStyle = sp.color;
        ctx.lineWidth = sp.size * 0.85;
        ctx.globalAlpha = clamp01(fade * shimmer * 0.65);
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(sx, sy);
        ctx.stroke();

        ctx.globalAlpha = clamp01(fade * shimmer * 0.9);
        ctx.drawImage(ledSprites.gold, sx - 6, sy - 6, 12, 12);
      }
    }
    ctx.restore();
  }

  function drawFrame(now: number): void {
    if (isFinished) return;
    const elapsed = (now - startTime) / 1000;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

    const skyGrad = ctx.createRadialGradient(
      width * 0.5,
      height * 0.42,
      20,
      width * 0.5,
      height * 0.48,
      Math.max(width, height) * 0.82
    );
    skyGrad.addColorStop(0, '#1a263c');
    skyGrad.addColorStop(0.55, '#0e1624');
    skyGrad.addColorStop(1, '#070b14');
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, width, height);

    for (const s of stars) {
      const alpha = reduced
        ? 0.28
        : 0.12 + 0.3 * (0.5 + 0.5 * Math.sin(elapsed * s.speed + s.phase));
      ctx.fillStyle = `rgba(247, 242, 232, ${alpha.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(s.x * width, s.y * height, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    const centerX = width * 0.5;
    const centerY = height * 0.45;
    const scaleBox = Math.min(width * 0.88, height * 0.72, 560);

    // 0.0 - 2.45s: Pure LED drones rise from horizon into offering hand + rosedrone
    // 2.45 - 4.75s: Drones fly across the sky to form Krishna's portrait purely from LEDs
    // 4.75 - 7.35s: Pure-drone Krishna + sky firecrackers + "Happy Birthday, Krishna"
    // 7.35 - 8.5s : Drones rise upward into twilight, revealing the 23 February countdown
    const totalDuration = reduced ? 3.2 : 8.5;
    if (elapsed >= totalDuration) {
      finishIntro();
      return;
    }

    drawFirecrackers(elapsed, reduced, centerX, scaleBox);

    const nameVisible = reduced || elapsed >= 4.2;
    titleEl.classList.toggle('is-shown', nameVisible);

    // Pure sky-drone LED rendering with additive ('lighter') optical bloom — zero pasted image
    const launchT = reduced ? 1 : easeOutCubic(clamp01(elapsed / 1.15));
    const offerT = reduced ? 1 : easeInOutCubic(clamp01((elapsed - 0.9) / 1.35));
    const scatterT = reduced ? 0 : easeInOutCubic(clamp01((elapsed - 7.3) / 1.2));

    const offerScale = 0.95 + offerT * 0.08;
    const offerShiftX = offerT * 0.015 * scaleBox;
    const offerShiftY = (1 - offerT) * 14 - offerT * 5 + Math.sin(elapsed * 1.6) * 3.5;

    ctx.save();
    ctx.globalCompositeOperation = 'lighter';

    const roseSpriteSize = width < 520 ? 10 : 12.5;
    const portraitSpriteSize = width < 520 ? 6.5 : 8.5;

    for (let i = 0; i < total; i++) {
      const p = particles[i];

      const flowerX = centerX + p.rx * scaleBox * offerScale + offerShiftX;
      const flowerY = centerY + p.ry * scaleBox * offerScale + offerShiftY;

      const startPxX = centerX + p.startX * width;
      const startPxY = centerY + p.startY * height;
      const domeX = startPxX + (flowerX - startPxX) * launchT;
      const domeY = startPxY + (flowerY - startPxY) * launchT;

      const targetX = centerX + p.tx * scaleBox;
      const targetY = centerY + p.ty * scaleBox;

      const morphT = reduced
        ? 1
        : easeInOutCubic(clamp01((elapsed - (2.45 + p.delay)) / 1.95));

      let x = domeX + (targetX - domeX) * morphT;
      let y = domeY + (targetY - domeY) * morphT;

      if (!reduced && (morphT > 0.85 || (launchT > 0.85 && morphT < 0.2))) {
        const settle = morphT > 0.85 ? (morphT - 0.85) * 6.5 : (launchT - 0.85) * 3.5;
        x += Math.sin(elapsed * 2.0 + p.twinklePhase) * 0.5 * settle;
        y += Math.cos(elapsed * 1.7 + p.twinklePhase) * 0.5 * settle;
      }

      // Note: during Phase 1 (rose+hand), draw only the first 974 distinct rose+hand LEDs at full glow
      // so overlapping duplicate copies don't over-brighten the rose; during Phase 2, all 2,959 drones spread into Krishna!
      const isRosePhase = morphT < 0.25 && !reduced;
      if (isRosePhase && i >= rosePts.length) {
        continue;
      }

      let baseAlpha = isRosePhase ? 0.85 : 0.72;
      if (scatterT > 0) {
        y -= scatterT * (95 + (i % 7) * 24);
        x += Math.sin(p.twinklePhase + scatterT * 3) * 16 * scatterT;
        baseAlpha *= 1 - scatterT;
      }

      const spriteKey = isRosePhase ? p.roseSprite : p.targetSprite;
      const sSize =
        roseSpriteSize + (portraitSpriteSize - roseSpriteSize) * morphT;
      const halfS = sSize * 0.5;
      const twinkle = 0.82 + 0.18 * Math.sin(elapsed * 3.4 + p.twinklePhase);

      ctx.globalAlpha = clamp01(baseAlpha * twinkle);
      ctx.drawImage(ledSprites[spriteKey], x - halfS, y - halfS, sSize, sSize);
    }

    ctx.restore();
    drawHorizon();

    rafId = requestAnimationFrame(drawFrame);
  }

  function startShow(): void {
    cancelAnimationFrame(rafId);
    isFinished = false;
    overlay.removeAttribute('data-closing');
    overlay.hidden = false;
    titleEl.classList.remove('is-shown');

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    startTime = performance.now();
    rafId = requestAnimationFrame(drawFrame);
    overlay.focus({ preventScroll: true });
  }

  skipBtn.addEventListener('click', finishIntro);
  overlay.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      finishIntro();
    }
  });

  return {
    element: overlay,
    play: startShow,
    skip: finishIntro,
  };
}
