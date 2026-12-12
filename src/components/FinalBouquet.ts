import { butterflySvg, lilyBouquetSvg } from '../art/botanicals';
import { JOURNAL_CONTENT } from '../data/journalContent';

export function createFinalBouquet(onReplay: () => void): HTMLElement {
  const { eyebrow, heading, message, signOff, replayLabel } = JOURNAL_CONTENT.finale;

  const section = document.createElement('footer');
  section.className = 'section-finale reveal-on-scroll';
  section.id = 'final-surprise';
  section.setAttribute('aria-labelledby', 'finale-heading');

  section.innerHTML = `
    <div class="section-shell finale-shell">
      <div class="finale-storybook-frame">
        <div class="bouquet-composition">
          <div class="finale-butterfly finale-butterfly--left" aria-hidden="true">
            ${butterflySvg('blue', 'flutter-slow')}
          </div>
          <div class="finale-butterfly finale-butterfly--right" aria-hidden="true">
            ${butterflySvg('orange', 'flutter-medium')}
          </div>
          <div class="bouquet-wrap">
            ${lilyBouquetSvg()}
          </div>
        </div>

        <div class="finale-copy-block">
          <p class="journal-eyebrow">${eyebrow}</p>
          <h2 id="finale-heading" class="finale-title">${heading}</h2>
          <p class="finale-message">${message}</p>
          <p class="finale-signoff">${signOff}</p>

          <button type="button" class="vintage-icon-btn finale-replay-btn">
            <span aria-hidden="true">&#8593;</span> ${replayLabel}
          </button>
        </div>
      </div>
    </div>
  `;

  section.querySelector<HTMLButtonElement>('.finale-replay-btn')!.addEventListener('click', onReplay);
  return section;
}
