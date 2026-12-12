import { antiqueWindowSvg, butterflySvg, gardenRoseSvg, whiteLilySvg } from '../art/botanicals';
import { JOURNAL_CONTENT } from '../data/journalContent';

export function createEntranceWindow(onEnter: () => void): HTMLElement {
  const { eyebrow, heading, subheading, ctaLabel } = JOURNAL_CONTENT.entrance;

  const section = document.createElement('header');
  section.className = 'section-entrance';
  section.id = 'entrance';

  section.innerHTML = `
    <div class="entrance-atmosphere" aria-hidden="true">
      <div class="entrance-flora entrance-flora--left">${whiteLilySvg('sway-gentle')}</div>
      <div class="entrance-flora entrance-flora--right">${gardenRoseSvg('sway-gentle-alt')}</div>
    </div>

    <div class="entrance-stage">
      <div class="window-wrapper">
        ${antiqueWindowSvg()}

        <div class="window-butterfly window-butterfly--blue" aria-hidden="true">
          ${butterflySvg('blue', 'flutter-slow')}
        </div>
        <div class="window-butterfly window-butterfly--orange" aria-hidden="true">
          ${butterflySvg('orange', 'flutter-medium')}
        </div>
        <div class="window-butterfly window-butterfly--small-blue" aria-hidden="true">
          ${butterflySvg('blue', 'flutter-medium')}
        </div>

        <div class="window-pane-content">
          <p class="journal-eyebrow">${eyebrow}</p>
          <h1 class="entrance-title">${heading}</h1>
          <p class="entrance-subtitle">${subheading}</p>
          <button type="button" class="vintage-cta-btn entrance-cta">
            <span>${ctaLabel}</span>
            <span class="cta-flourish" aria-hidden="true">&#10087;</span>
          </button>
        </div>
      </div>
    </div>

    <div class="entrance-scroll-cue" aria-hidden="true">
      <span class="scroll-cue-text">Turn the first page</span>
      <span class="scroll-cue-line"></span>
    </div>
  `;

  const ctaBtn = section.querySelector<HTMLButtonElement>('.entrance-cta')!;
  ctaBtn.addEventListener('click', () => {
    section.classList.add('is-opening');
    onEnter();
  });

  return section;
}
