import {
  butterflySvg,
  gardenRoseSvg,
  postageStampSvg,
  whiteLilySvg,
} from '../art/botanicals';
import { JOURNAL_CONTENT, type AdmireNote } from '../data/journalContent';

function renderNoteAccent(accent: AdmireNote['accent']): string {
  switch (accent) {
    case 'butterfly-blue':
      return butterflySvg('blue', 'note-butterfly');
    case 'butterfly-orange':
      return butterflySvg('orange', 'note-butterfly');
    case 'pressed-rose':
      return gardenRoseSvg('note-pressed-flower');
    case 'pressed-lily':
      return whiteLilySvg('note-pressed-flower');
    case 'stamp':
      return postageStampSvg('KEEPSAKE', '26 NOV');
  }
}

export function createAdmireNotes(): HTMLElement {
  const { eyebrow, heading, intro, notes } = JOURNAL_CONTENT.admire;

  const section = document.createElement('section');
  section.className = 'section-admire reveal-on-scroll';
  section.id = 'little-things-i-admire';
  section.setAttribute('aria-labelledby', 'admire-heading');

  section.innerHTML = `
    <div class="section-shell">
      <div class="section-heading-block">
        <p class="journal-eyebrow">${eyebrow}</p>
        <h2 id="admire-heading" class="section-title">${heading}</h2>
        <p class="section-intro">${intro}</p>
      </div>

      <ul class="scrapbook-notes-board">
        ${notes
          .map(
            (note) => `
              <li
                class="scrapbook-note scrapbook-note--${note.variant} reveal-on-scroll"
                style="--note-tilt: ${note.tiltDeg}deg;"
              >
                <article class="scrapbook-note-card">
                  <span class="note-pin-tape" aria-hidden="true"></span>
                  <div class="note-accent" aria-hidden="true">
                    ${renderNoteAccent(note.accent)}
                  </div>
                  <p class="note-tag">${note.tag}</p>
                  <h3 class="note-title">${note.title}</h3>
                  <p class="note-body">${note.body}</p>
                  <p class="note-signature">${note.signature}</p>
                </article>
              </li>
            `
          )
          .join('')}
      </ul>
    </div>
  `;

  return section;
}
