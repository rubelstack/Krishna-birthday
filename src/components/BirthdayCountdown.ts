import { butterflySvg, gardenRoseSvg, waxSealSvg, whiteLilySvg } from '../art/botanicals';
import { computeFeb23Countdown, ensureTemporal } from '../utils/temporal';

export function createBirthdayCountdown(onUnlock: () => void, onEnter?: () => void): HTMLElement {
  const section = document.createElement('section');
  section.className = 'section-countdown';
  section.id = 'feb23-countdown';
  section.setAttribute('aria-labelledby', 'countdown-heading');

  section.innerHTML = `
    <div class="countdown-botanicals" aria-hidden="true">
      <div class="countdown-flora countdown-flora--left">${whiteLilySvg('sway-gentle')}</div>
      <div class="countdown-flora countdown-flora--right">${gardenRoseSvg('sway-gentle-alt')}</div>
      <div class="countdown-butterfly countdown-butterfly--blue">${butterflySvg('blue', 'flutter-slow')}</div>
      <div class="countdown-butterfly countdown-butterfly--orange">${butterflySvg('orange', 'flutter-medium')}</div>
    </div>

    <div class="countdown-folio-card">
      <p class="journal-eyebrow">For Krishna · Opening on 23 February</p>
      <h1 id="countdown-heading" class="countdown-title">Until Your Birthday</h1>
      <p class="countdown-target-date" aria-live="polite">February 23, 2027</p>

      <div class="countdown-grid" role="timer" aria-live="off">
        <div class="countdown-unit-card">
          <span class="countdown-number" data-unit="days">--</span>
          <span class="countdown-label">Days</span>
        </div>
        <div class="countdown-unit-card">
          <span class="countdown-number" data-unit="hours">--</span>
          <span class="countdown-label">Hours</span>
        </div>
        <div class="countdown-unit-card">
          <span class="countdown-number" data-unit="minutes">--</span>
          <span class="countdown-label">Minutes</span>
        </div>
        <div class="countdown-unit-card">
          <span class="countdown-number" data-unit="seconds">--</span>
          <span class="countdown-label">Seconds</span>
        </div>
      </div>

      <p class="countdown-accessible-summary visually-hidden" aria-live="polite"></p>

      <div class="countdown-sealed-notice">
        <div class="countdown-seal-icon" aria-hidden="true">
          ${waxSealSvg('K')}
        </div>
        <p class="countdown-poetic-note">
          This little world is sealed until 23 February. Come back on your birthday, Krishna—every flower, photograph, and handwritten word is waiting for you.
        </p>
      </div>

      <div class="countdown-unlock-slot" hidden></div>
    </div>
  `;

  const daysEl = section.querySelector<HTMLElement>('[data-unit="days"]')!;
  const hoursEl = section.querySelector<HTMLElement>('[data-unit="hours"]')!;
  const minutesEl = section.querySelector<HTMLElement>('[data-unit="minutes"]')!;
  const secondsEl = section.querySelector<HTMLElement>('[data-unit="seconds"]')!;
  const targetDateEl = section.querySelector<HTMLElement>('.countdown-target-date')!;
  const titleEl = section.querySelector<HTMLElement>('#countdown-heading')!;
  const noteEl = section.querySelector<HTMLElement>('.countdown-poetic-note')!;
  const sealedNoticeEl = section.querySelector<HTMLElement>('.countdown-sealed-notice')!;
  const unlockSlotEl = section.querySelector<HTMLElement>('.countdown-unlock-slot')!;
  const srSummaryEl = section.querySelector<HTMLElement>('.countdown-accessible-summary')!;

  const pad2 = (n: number): string => String(n).padStart(2, '0');

  let lastAnnouncedMinute = -1;
  let unlockedHandled = false;
  let intervalId = 0;

  const showUnlockedCta = (): void => {
    if (unlockedHandled) return;
    unlockedHandled = true;
    clearInterval(intervalId);
    sealedNoticeEl.hidden = true;
    titleEl.textContent = 'Happy Birthday, Krishna';
    unlockSlotEl.hidden = false;
    unlockSlotEl.innerHTML = `
      <p class="countdown-poetic-note">
        The seal is broken—your birthday garden is open.
      </p>
      <button type="button" class="vintage-cta-btn countdown-continue-btn">
        <span>Open Your Little World</span>
        <span aria-hidden="true">&#8595;</span>
      </button>
    `;
    unlockSlotEl.querySelector<HTMLButtonElement>('.countdown-continue-btn')?.addEventListener('click', () => {
      onEnter?.();
    });
    onUnlock();
  };

  const renderTick = (): void => {
    const state = computeFeb23Countdown();
    targetDateEl.textContent = state.targetDateDisplay;

    daysEl.textContent = String(state.days);
    hoursEl.textContent = pad2(state.hours);
    minutesEl.textContent = pad2(state.minutes);
    secondsEl.textContent = pad2(state.seconds);

    if (state.isUnlocked) {
      srSummaryEl.textContent = state.formattedAccessible;
      noteEl.textContent = 'The seal is broken—your birthday garden is open.';
      showUnlockedCta();
      return;
    }

    if (state.minutes !== lastAnnouncedMinute) {
      lastAnnouncedMinute = state.minutes;
      srSummaryEl.textContent = `Time remaining until 23 February: ${state.formattedAccessible}`;
    }
  };

  ensureTemporal().then(() => {
    renderTick();
    if (!unlockedHandled) {
      intervalId = window.setInterval(renderTick, 1000);
    }
  });

  const observer = new MutationObserver(() => {
    if (!document.body.contains(section) && intervalId) {
      clearInterval(intervalId);
      observer.disconnect();
    }
  });
  observer.observe(document.documentElement, { childList: true, subtree: true });

  return section;
}
