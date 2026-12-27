export function createAmbientPetals(): {
  overlay: HTMLElement;
  motionControl: HTMLElement;
  enableReplayIntro: (onReplay: () => void) => void;
} {
  const overlay = document.createElement('div');
  overlay.className = 'ambient-petals-layer';
  overlay.setAttribute('aria-hidden', 'true');

  // Subtle, sparse falling petals (8 petals) so they never distract or slow down rendering
  const petals = [
    { left: '8%', delay: '0s', duration: '18s', drift: '28px', rot: '40deg', tint: 'ivory' },
    { left: '21%', delay: '-5s', duration: '21s', drift: '-22px', rot: '-35deg', tint: 'rose' },
    { left: '36%', delay: '-11s', duration: '19s', drift: '32px', rot: '52deg', tint: 'ivory' },
    { left: '52%', delay: '-3s', duration: '22s', drift: '-28px', rot: '-42deg', tint: 'sage' },
    { left: '67%', delay: '-9s', duration: '17s', drift: '20px', rot: '38deg', tint: 'rose' },
    { left: '81%', delay: '-14s', duration: '20s', drift: '-24px', rot: '-48deg', tint: 'ivory' },
    { left: '92%', delay: '-7s', duration: '23s', drift: '-18px', rot: '26deg', tint: 'rose' },
  ];

  overlay.innerHTML = petals
    .map(
      (p) => `
        <span
          class="falling-petal falling-petal--${p.tint}"
          style="
            --petal-left: ${p.left};
            --petal-delay: ${p.delay};
            --petal-duration: ${p.duration};
            --petal-drift: ${p.drift};
            --petal-rot: ${p.rot};
          "
        ></span>
      `
    )
    .join('');

  // WCAG 2.2.2 Pause, Stop, Hide: visible control to pause persistent decorative animations
  const motionControl = document.createElement('aside');
  motionControl.className = 'ambient-motion-bar';
  motionControl.setAttribute('aria-label', 'Page motion and navigation');

  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let paused = reduced;

  motionControl.innerHTML = `
    <button type="button" class="ambient-motion-btn ambient-replay-btn" aria-label="Replay opening drone show" hidden>
      <span class="ambient-replay-star" aria-hidden="true">&#10022;</span>
      <span>Replay Intro</span>
    </button>
    <button type="button" class="ambient-motion-btn ambient-petals-btn" aria-label="${paused ? 'Resume gentle petals and butterflies' : 'Pause gentle petals and butterflies'}">
      <span class="ambient-motion-dot" aria-hidden="true"></span>
      <span class="ambient-motion-label">${paused ? 'Resume Petals' : 'Pause Petals'}</span>
    </button>
  `;

  const btn = motionControl.querySelector<HTMLButtonElement>('.ambient-petals-btn')!;
  const label = motionControl.querySelector<HTMLElement>('.ambient-motion-label')!;
  const replayBtn = motionControl.querySelector<HTMLButtonElement>('.ambient-replay-btn')!;
  let replayHandler: (() => void) | null = null;

  replayBtn.addEventListener('click', () => {
    replayHandler?.();
  });

  const syncPaused = (): void => {
    document.documentElement.toggleAttribute('data-ambient-paused', paused);
    btn.setAttribute(
      'aria-label',
      paused ? 'Resume gentle petals and butterflies' : 'Pause gentle petals and butterflies'
    );
    label.textContent = paused ? 'Resume Petals' : 'Pause Petals';
  };

  syncPaused();

  btn.addEventListener('click', () => {
    paused = !paused;
    syncPaused();
  });

  return {
    overlay,
    motionControl,
    enableReplayIntro: (onReplay: () => void) => {
      replayHandler = onReplay;
      replayBtn.hidden = false;
    },
  };
}
