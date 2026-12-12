import { renderBotanicalKind } from '../art/botanicals';
import { JOURNAL_CONTENT } from '../data/journalContent';
import type { LightboxController, LightboxItem } from './LightboxDialog';

export function createStoryTimeline(lightbox: LightboxController): HTMLElement {
  const { eyebrow, heading, intro, chapters } = JOURNAL_CONTENT.timeline;

  const section = document.createElement('section');
  section.className = 'section-timeline reveal-on-scroll';
  section.id = 'our-little-story';
  section.setAttribute('aria-labelledby', 'timeline-heading');

  const lightboxItems: LightboxItem[] = chapters.map((ch) => ({
    photo: ch.photo,
    caption: ch.caption,
    note: `${ch.dateLabel} — ${ch.title}`,
    alt: ch.alt,
  }));

  section.innerHTML = `
    <div class="section-shell">
      <div class="section-heading-block">
        <p class="journal-eyebrow">${eyebrow}</p>
        <h2 id="timeline-heading" class="section-title">${heading}</h2>
        <p class="section-intro">${intro}</p>
      </div>

      <div class="timeline-parchment-board">
        <div class="timeline-vine-spine" aria-hidden="true"></div>

        <ol class="story-timeline-list">
          ${chapters
            .map(
              (chapter, idx) => `
                <li class="timeline-chapter timeline-chapter--${idx % 2 === 0 ? 'left' : 'right'} reveal-on-scroll">
                  <div class="timeline-node-marker" aria-hidden="true">
                    <span class="timeline-seed-dot"></span>
                  </div>

                  <article class="timeline-card">
                    <div class="timeline-card-flora" aria-hidden="true">
                      ${renderBotanicalKind(chapter.botanical)}
                    </div>

                    <div class="timeline-text-col">
                      <p class="timeline-date-label">${chapter.dateLabel}</p>
                      <h3 class="timeline-chapter-title">${chapter.title}</h3>
                      <p class="timeline-story-copy">${chapter.story}</p>
                    </div>

                    <figure class="timeline-photo-col">
                      <button
                        type="button"
                        class="timeline-photo-btn timeline-photo-btn--${chapter.photo.orientation}"
                        data-chapter-index="${idx}"
                        aria-label="Inspect photograph for ${chapter.title}"
                      >
                        <span class="washi-tape washi-tape--top" aria-hidden="true"></span>
                        <span class="timeline-photo-wrap">
                          <picture>
                            <source
                              type="image/webp"
                              srcset="${chapter.photo.srcWebp800} 800w, ${chapter.photo.srcWebp1400} 1400w"
                              sizes="(max-width: 768px) 84vw, 320px"
                            />
                            <img
                              src="${chapter.photo.srcJpg}"
                              alt="${chapter.alt}"
                              width="${chapter.photo.width}"
                              height="${chapter.photo.height}"
                              loading="lazy"
                              fetchpriority="low"
                              decoding="async"
                            />
                          </picture>
                        </span>
                      </button>
                      <figcaption class="timeline-photo-caption">${chapter.caption}</figcaption>
                    </figure>
                  </article>
                </li>
              `
            )
            .join('')}
        </ol>
      </div>
    </div>
  `;

  section.addEventListener('click', (event) => {
    const btn = (event.target as HTMLElement).closest<HTMLButtonElement>('[data-chapter-index]');
    if (!btn) return;
    const idx = Number(btn.dataset.chapterIndex ?? 0);
    lightbox.open(lightboxItems, idx);
  });

  return section;
}
