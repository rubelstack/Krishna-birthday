import { butterflySvg, postageStampSvg, renderBotanicalKind } from '../art/botanicals';
import { JOURNAL_CONTENT } from '../data/journalContent';
import type { LightboxController, LightboxItem } from './LightboxDialog';

export function createMemoryGarden(lightbox: LightboxController): HTMLElement {
  const { eyebrow, heading, intro, memories } = JOURNAL_CONTENT.gallery;

  const section = document.createElement('section');
  section.className = 'section-gallery reveal-on-scroll';
  section.id = 'garden-of-memories';
  section.setAttribute('aria-labelledby', 'gallery-heading');

  const lightboxItems: LightboxItem[] = memories.map((m) => ({
    photo: m.photo,
    caption: m.caption,
    note: m.dateNote,
    alt: m.alt,
  }));

  section.innerHTML = `
    <div class="section-shell">
      <div class="section-heading-block">
        <p class="journal-eyebrow">${eyebrow}</p>
        <h2 id="gallery-heading" class="section-title">${heading}</h2>
        <p class="section-intro">${intro}</p>
      </div>

      <div class="gallery-stage">
        <div class="gallery-decor-butterfly" aria-hidden="true">
          ${butterflySvg('blue', 'flutter-slow')}
        </div>

        <div class="gallery-toolbar">
          <div class="gallery-nav-group">
            <button type="button" class="vintage-icon-btn gallery-prev" aria-label="Scroll to previous memory">
              <span aria-hidden="true">&#8592;</span> Previous
            </button>
            <button type="button" class="vintage-icon-btn gallery-next" aria-label="Scroll to next memory">
              Next <span aria-hidden="true">&#8594;</span>
            </button>
          </div>
          <p class="gallery-status" aria-live="polite">
            <span class="gallery-active-index">1</span> of ${memories.length} keepsake frames
          </p>
        </div>

        <ul class="polaroid-scroller" tabindex="0" aria-label="Garden of Memories photograph album">
          ${memories
            .map((item, idx) => {
              const offsetClass = idx % 3 === 1 ? 'polaroid-slide--stagger-up' : idx % 3 === 2 ? 'polaroid-slide--stagger-down' : '';
              return `
                <li
                  class="polaroid-slide polaroid-slide--${item.sizeVariant} ${offsetClass}"
                  style="--polaroid-tilt: ${item.tiltDeg}deg;"
                  data-index="${idx}"
                >
                  <button
                    type="button"
                    class="polaroid-card polaroid-card--${item.photo.orientation}"
                    aria-label="Open photograph ${idx + 1}: ${item.caption}"
                    data-photo-index="${idx}"
                  >
                    ${
                      item.tapeStyle === 'top-strip'
                        ? '<span class="washi-tape washi-tape--top" aria-hidden="true"></span>'
                        : item.tapeStyle === 'corner'
                          ? '<span class="washi-tape washi-tape--corner-left" aria-hidden="true"></span><span class="washi-tape washi-tape--corner-right" aria-hidden="true"></span>'
                          : `<span class="polaroid-mini-stamp" aria-hidden="true">${postageStampSvg('MEMORY', `NO.${idx + 1}`)}</span>`
                    }

                    <span class="polaroid-pressed-flora" aria-hidden="true">
                      ${renderBotanicalKind(item.flowerAccent)}
                    </span>

                    <span class="polaroid-photo-frame">
                      <picture>
                        <source
                          type="image/webp"
                          srcset="${item.photo.srcWebp800} 800w, ${item.photo.srcWebp1400} 1400w"
                          sizes="(max-width: 640px) 78vw, 380px"
                        />
                        <img
                          src="${item.photo.srcJpg}"
                          alt="${item.alt}"
                          width="${item.photo.width}"
                          height="${item.photo.height}"
                          loading="lazy"
                          fetchpriority="low"
                          decoding="async"
                        />
                      </picture>
                    </span>

                    <span class="polaroid-meta">
                      <span class="polaroid-date-note">${item.dateNote}</span>
                      <span class="polaroid-caption">${item.caption}</span>
                    </span>
                  </button>
                </li>
              `;
            })
            .join('')}
        </ul>
      </div>
    </div>
  `;

  const scroller = section.querySelector<HTMLUListElement>('.polaroid-scroller')!;
  const slides = Array.from(scroller.querySelectorAll<HTMLLIElement>('.polaroid-slide'));
  const prevBtn = section.querySelector<HTMLButtonElement>('.gallery-prev')!;
  const nextBtn = section.querySelector<HTMLButtonElement>('.gallery-next')!;
  const activeIndexEl = section.querySelector<HTMLElement>('.gallery-active-index')!;

  let currentSlide = 0;

  const scrollToIndex = (index: number): void => {
    const clamped = Math.max(0, Math.min(index, slides.length - 1));
    currentSlide = clamped;
    activeIndexEl.textContent = String(clamped + 1);
    slides[clamped]?.scrollIntoView({
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      inline: 'center',
      block: 'nearest',
    });
  };

  prevBtn.addEventListener('click', () => scrollToIndex(currentSlide - 1));
  nextBtn.addEventListener('click', () => scrollToIndex(currentSlide + 1));

  // Track centered slide cleanly without layout thrashing
  const observer = new IntersectionObserver(
    (entries) => {
      let best: IntersectionObserverEntry | undefined;
      for (const entry of entries) {
        if (entry.isIntersecting && (!best || entry.intersectionRatio > best.intersectionRatio)) {
          best = entry;
        }
      }
      if (best) {
        const idx = Number((best.target as HTMLElement).dataset.index ?? 0);
        currentSlide = idx;
        activeIndexEl.textContent = String(idx + 1);
      }
    },
    { root: scroller, threshold: [0.55, 0.75] }
  );
  slides.forEach((slide) => observer.observe(slide));

  // Fallback for carousel scroll-driven scale/tilt if CSS animation-timeline: view() isn't supported
  if (
    !CSS.supports('(animation-timeline: view()) and (animation-range: entry)') &&
    matchMedia('(prefers-reduced-motion: no-preference)').matches
  ) {
    const anims = new Map<HTMLElement, Animation>();
    slides.forEach((slide) => {
      const anim = slide.animate(
        { transform: ['scale(0.92)', 'scale(1)', 'scale(0.92)'], opacity: ['0.74', '1', '0.74'] },
        { duration: 1, fill: 'both' }
      );
      anim.pause();
      anims.set(slide, anim);
    });

    let rafId = 0;
    const tick = (): void => {
      rafId = 0;
      const scrollerRect = scroller.getBoundingClientRect();
      if (scrollerRect.width === 0) return;
      for (const slide of slides) {
        const anim = anims.get(slide);
        if (!anim) continue;
        const rect = slide.getBoundingClientRect();
        const center = (rect.left + rect.width / 2 - scrollerRect.left) / scrollerRect.width;
        anim.currentTime = Math.max(0, Math.min(1, center));
      }
    };

    scroller.addEventListener('scroll', () => {
      if (!rafId) rafId = requestAnimationFrame(tick);
    });
    tick();
  }

  // Click any Polaroid to open the native <dialog> lightbox
  scroller.addEventListener('click', (event) => {
    const btn = (event.target as HTMLElement).closest<HTMLButtonElement>('[data-photo-index]');
    if (!btn) return;
    const idx = Number(btn.dataset.photoIndex ?? 0);
    lightbox.open(lightboxItems, idx);
  });

  return section;
}
