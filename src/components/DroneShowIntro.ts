import dronePortraitPoints from '../data/dronePortraitPoints.json';
import roseHandPoints from '../data/roseHandPoints.json';
import { canTransitionDisplay } from '../utils/transitions';

type RoseLedKind = 'red' | 'mint' | 'ivory' | 'gold';
type RawRosePoint = [number, number, RoseLedKind];
// [nx, ny, hexColor, layer]
type RawPortraitPoint = [number, number, string, number];

interface DroneParticle {
  tx: number;
  ty: number;
  color: string;
  layer: number;
  rx: number;
  ry: number;
  roseSprite: RoseLedKind;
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

const easeInOutCubic = (t: number): number =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

const easeOutCubic = (t: number): number => 1 - Math.pow(1 - t, 3);

const clamp01 = (v: number): number => (v < 0 ? 0 : v > 1 ? 1 : v);

function createLedSprite(rgb: string): HTMLCanvasElement {
  const size = 32;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const g = c.getContext('2d')!;
  const half = size * 0.5;

  const grad = g.createRadialGradient(half, half, 0, half, half, half);
  grad.addColorStop(0, 'rgba(255, 250, 242, 0.96)');
  grad.addColorStop(0.16, `rgba(${rgb}, 0.85)`);
  grad.addColorStop(0.45, `rgba(${rgb}, 0.24)`);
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

  const roseSprites: Record<RoseLedKind, HTMLCanvasElement> = {
    red: createLedSprite('255, 52, 58'),
    mint: createLedSprite('166, 228, 174'),
    ivory: createLedSprite('252, 242, 224'),
    gold: createLedSprite('246, 204, 130'),
  };

  const portraitPts = dronePortraitPoints as RawPortraitPoint[];
  const rosePts = roseHandPoints as RawRosePoint[];
  const total = portraitPts.length;

  const particles: DroneParticle[] = portraitPts.map(([tx, ty, color, layer], idx) => {
    const [rx, ry, roseKind] = rosePts[idx % rosePts.length];
    return {
      tx,
      ty,
      color,
      layer,
      rx,
      ry,
      roseSprite: roseKind,
      startX: ((idx * 97) % 100) / 100 - 0.5,
      startY: 0.56 + ((idx * 53) % 24) / 100,
      delay: layer === 0 ? 0.02 : layer === 1 ? 0.12 : 0.22,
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

  // Offscreen HiDPI drone mosaic buffer built directly from the 22k sampled drone coordinates
  // so settled rendering runs at locked 60fps on any device without pasting any photo!
  const portraitBuffer = document.createElement('canvas');
  let bufferScaleBox = 0;

  function buildPortraitBuffer(scaleBox: number): void {
    const size = Math.max(1, Math.round(scaleBox * dpr));
    if (portraitBuffer.width === size && Math.abs(bufferScaleBox - scaleBox) < 1) return;
    bufferScaleBox = scaleBox;
    portraitBuffer.width = size;
    portraitBuffer.height = size;
    const bg = portraitBuffer.getContext('2d')!;
    bg.setTransform(dpr, 0, 0, dpr, 0, 0);
    bg.clearRect(0, 0, scaleBox, scaleBox);

    const halfBox = scaleBox * 0.5;
    const faceDot = width < 520 ? 1.55 : 1.95;
    const bodyDot = width < 520 ? 1.75 : 2.15;

    for (let i = 0; i < total; i++) {
      const p = particles[i];
      const dSize = p.layer === 2 ? faceDot : bodyDot;
      const halfD = dSize * 0.5;
      const x = halfBox + p.tx * scaleBox;
      const y = halfBox + p.ty * scaleBox;
      bg.fillStyle = p.color;
      bg.fillRect(x - halfD, y - halfD, dSize, dSize);
    }
  }

  function resizeCanvas(): void {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const scaleBox = Math.min(width * 0.88, height * 0.72, 560);
    buildPortraitBuffer(scaleBox);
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
        ctx.drawImage(roseSprites.ivory, rx - 9, ry - 9, 18, 18);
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
        ctx.drawImage(roseSprites.gold, sx - 6, sy - 6, 12, 12);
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

    // 0.0 - 2.45s: Glowing LED rose + offering hand (rosedrone.webp style)
    // 2.45 - 4.75s: 6,200 pinpoint sky drones converge cleanly into Krishna's true-color portrait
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

    const launchT = reduced ? 1 : easeOutCubic(clamp01(elapsed / 1.15));
    const offerT = reduced ? 1 : easeInOutCubic(clamp01((elapsed - 0.9) / 1.35));
    const scatterT = reduced ? 0 : easeInOutCubic(clamp01((elapsed - 7.3) / 1.2));

    const offerScale = 0.95 + offerT * 0.08;
    const offerShiftX = offerT * 0.015 * scaleBox;
    const offerShiftY = (1 - offerT) * 14 - offerT * 5 + Math.sin(elapsed * 1.6) * 3.5;

    const roseSpriteSize = width < 520 ? 10 : 12.5;
    const halfRoseSprite = roseSpriteSize * 0.5;
    const faceDotSize = width < 520 ? 1.45 : 1.8;
    const bodyDotSize = width < 520 ? 1.75 : 2.15;

    // Pass 1 (additive glow): Only during rose+hand phase (first 974 distinct LEDs)
    // OR flying transition sparks, so Krishna's 6,200 facial LEDs never white-out!
    const roseBlendCutoff = reduced ? 0 : clamp01(1 - (elapsed - 2.35) / 1.45);
    if (roseBlendCutoff > 0.02) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < rosePts.length; i++) {
        const p = particles[i];
        const flowerX = centerX + p.rx * scaleBox * offerScale + offerShiftX;
        const flowerY = centerY + p.ry * scaleBox * offerScale + offerShiftY;
        const startPxX = centerX + p.startX * width;
        const startPxY = centerY + p.startY * height;
        const domeX = startPxX + (flowerX - startPxX) * launchT;
        const domeY = startPxY + (flowerY - startPxY) * launchT;
        const targetX = centerX + p.tx * scaleBox;
        const targetY = centerY + p.ty * scaleBox;
        const morphT = easeInOutCubic(clamp01((elapsed - (2.45 + p.delay)) / 1.95));
        const x = domeX + (targetX - domeX) * morphT;
        const y = domeY + (targetY - domeY) * morphT;
        const twinkle = 0.82 + 0.18 * Math.sin(elapsed * 3.4 + p.twinklePhase);
        ctx.globalAlpha = clamp01(0.86 * roseBlendCutoff * twinkle);
        ctx.drawImage(
          roseSprites[p.roseSprite],
          x - halfRoseSprite,
          y - halfRoseSprite,
          roseSpriteSize,
          roseSpriteSize
        );
      }
      ctx.restore();
    }

    // Pass 2a: Flying transition swarm (stride 4 -> ~5,600 live flying drones streaming from rose to Krishna)
    const flyingVisibility = reduced ? 0 : clamp01((elapsed - 2.35) / 0.8) * (1 - clamp01((elapsed - 4.35) / 0.55));
    if (flyingVisibility > 0.01) {
      for (let i = 0; i < total; i += 4) {
        const p = particles[i];
        const flowerX = centerX + p.rx * scaleBox * offerScale + offerShiftX;
        const flowerY = centerY + p.ry * scaleBox * offerScale + offerShiftY;
        const targetX = centerX + p.tx * scaleBox;
        const targetY = centerY + p.ty * scaleBox;
        const morphT = easeInOutCubic(clamp01((elapsed - (2.35 + p.delay)) / 1.9));
        const x = flowerX + (targetX - flowerX) * morphT;
        const y = flowerY + (targetY - flowerY) * morphT;
        const dSize = p.layer === 2 ? faceDotSize : bodyDotSize;
        const halfD = dSize * 0.5;
        ctx.globalAlpha = clamp01(flyingVisibility * 0.92);
        ctx.fillStyle = p.color;
        ctx.fillRect(x - halfD, y - halfD, dSize, dSize);
      }
      ctx.globalAlpha = 1;
    }

    // Pass 2b: Ultra-detailed 22k-drone constellation mosaic + live twinkling highlight drones
    const settledAlpha = reduced ? 1 : clamp01((elapsed - 3.6) / 0.95);
    if (settledAlpha > 0.01) {
      const liftY = scatterT > 0 ? -scatterT * 85 : 0;
      const fadeOut = scatterT > 0 ? 1 - scatterT : 1;
      ctx.save();
      ctx.globalAlpha = clamp01(settledAlpha * fadeOut);
      ctx.drawImage(
        portraitBuffer,
        centerX - scaleBox * 0.5,
        centerY - scaleBox * 0.5 + liftY,
        scaleBox,
        scaleBox
      );

      // Live twinkling drones shimmering gently across her settled silhouette
      if (!reduced) {
        for (let i = 0; i < total; i += 14) {
          const p = particles[i];
          const tw = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(elapsed * 4.2 + p.twinklePhase));
          const x = centerX + p.tx * scaleBox + Math.sin(elapsed * 1.8 + p.twinklePhase) * 0.5;
          const y = centerY + p.ty * scaleBox + liftY + Math.cos(elapsed * 1.6 + p.twinklePhase) * 0.5;
          ctx.globalAlpha = clamp01(settledAlpha * fadeOut * tw * 0.85);
          ctx.fillStyle = '#fff8ec';
          ctx.fillRect(x - 0.8, y - 0.8, 1.6, 1.6);
        }
      }
      ctx.restore();
    }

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
