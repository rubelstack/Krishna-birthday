import { butterflySvg, gardenRoseSvg, whiteLilySvg } from '../art/botanicals';
import { computeFeb23Countdown, ensureTemporal } from '../utils/temporal';

export function createBirthdayCountdown(onContinue: () => void): HTMLElement {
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
      <p class="journal-eyebrow">Counting Every Dawn · For Krishna</p>
      <h2 id="countdown-heading" class="countdown-title">Until 23 February</h2>
      <p class="countdown-target-date" aria-live="polite">23 February</p>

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
      <p class="countdown-poetic-note">
        Every passing day brings us one sunrise closer to celebrating you, Krishna.
      </p>

      <button type="button" class="vintage-cta-btn countdown-continue-btn">
        <span>Enter Your Little World</span>
        <span aria-hidden="true">&#8595;</span>
      </button>
    </div>
  `;

  const daysEl = section.querySelector<HTMLElement>('[data-unit="days"]')!;
  const hoursEl = section.querySelector<HTMLElement>('[data-unit="hours"]')!;
  const minutesEl = section.querySelector<HTMLElement>('[data-unit="minutes"]')!;
  const secondsEl = section.querySelector<HTMLElement>('[data-unit="seconds"]')!;
  const targetDateEl = section.querySelector<HTMLElement>('.countdown-target-date')!;
  const titleEl = section.querySelector<HTMLElement>('#countdown-heading')!;
  const noteEl = section.querySelector<HTMLElement>('.countdown-poetic-note')!;
  const srSummaryEl = section.querySelector<HTMLElement>('.countdown-accessible-summary')!;
  const continueBtn = section.querySelector<HTMLButtonElement>('.countdown-continue-btn')!;

  const pad2 = (n: number): string => String(n).padStart(2, '0');

  let lastAnnouncedMinute = -1;
  const renderTick = (): void => {
    const state = computeFeb23Countdown();
    targetDateEl.textContent = state.targetDateDisplay;

    if (state.isBirthdayToday) {
      titleEl.textContent = 'Today Is 23 February';
      noteEl.textContent = 'The day we have been counting down to is finally here—Happy Birthday, Krishna.';
    } else {
      titleEl.textContent = 'Until 23 February';
    }

    daysEl.textContent = String(state.days);
    hoursEl.textContent = pad2(state.hours);
    minutesEl.textContent = pad2(state.minutes);
    secondsEl.textContent = pad2(state.seconds);

    if (state.minutes !== lastAnnouncedMinute) {
      lastAnnouncedMinute = state.minutes;
      srSummaryEl.textContent = state.isBirthdayToday
        ? state.formattedAccessible
        : `Time remaining until 23 February: ${state.formattedAccessible}`;
    }
  };

  let intervalId = 0;
  ensureTemporal().then(() => {
    renderTick();
    intervalId = window.setInterval(renderTick, 1000);
  });

  // Clean up timer if removed
  const observer = new MutationObserver(() => {
    if (!document.body.contains(section) && intervalId) {
      clearInterval(intervalId);
      observer.disconnect();
    }
  });
  observer.observe(document.documentElement, { childList: true, subtree: true });

  continueBtn.addEventListener('click', onContinue);

  return section;
}
