import type { PhotoAsset } from '../data/journalContent';
import { supportsTopLayerExit } from '../utils/transitions';

export interface LightboxItem {
  photo: PhotoAsset;
  caption: string;
  note: string;
  alt: string;
}

export interface LightboxController {
  element: HTMLDialogElement;
  open: (items: LightboxItem[], startIndex: number) => void;
}

export function createLightboxDialog(): LightboxController {
  const dialog = document.createElement('dialog');
  dialog.id = 'memory-lightbox';
  dialog.className = 'memory-lightbox';
  dialog.setAttribute('closedby', 'any');
  dialog.setAttribute('aria-labelledby', 'lightbox-title');

  dialog.innerHTML = `
    <div class="lightbox-card">
      <div class="lightbox-header">
        <h1 id="lightbox-title" class="lightbox-note"></h1>
        <button type="button" class="lightbox-close" aria-label="Close photograph viewer">
          <span aria-hidden="true">&times;</span>
        </button>
      </div>
      <figure class="lightbox-figure">
        <div class="lightbox-frame">
          <picture class="lightbox-picture">
            <source type="image/webp" class="lightbox-source-webp" />
            <img class="lightbox-img" alt="" decoding="async" />
          </picture>
        </div>
        <figcaption class="lightbox-caption"></figcaption>
      </figure>
      <div class="lightbox-controls">
        <button type="button" class="vintage-icon-btn lightbox-prev" aria-label="Previous photograph">
          <span aria-hidden="true">&#8592;</span> Prev
        </button>
        <span class="lightbox-counter" aria-live="polite"></span>
        <button type="button" class="vintage-icon-btn lightbox-next" aria-label="Next photograph">
          Next <span aria-hidden="true">&#8594;</span>
        </button>
      </div>
    </div>
  `;

  const noteEl = dialog.querySelector<HTMLElement>('.lightbox-note')!;
  const sourceEl = dialog.querySelector<HTMLSourceElement>('.lightbox-source-webp')!;
  const imgEl = dialog.querySelector<HTMLImageElement>('.lightbox-img')!;
  const captionEl = dialog.querySelector<HTMLElement>('.lightbox-caption')!;
  const counterEl = dialog.querySelector<HTMLElement>('.lightbox-counter')!;
  const closeBtn = dialog.querySelector<HTMLButtonElement>('.lightbox-close')!;
  const prevBtn = dialog.querySelector<HTMLButtonElement>('.lightbox-prev')!;
  const nextBtn = dialog.querySelector<HTMLButtonElement>('.lightbox-next')!;

  let currentItems: LightboxItem[] = [];
  let currentIndex = 0;

  async function closeTopLayer(): Promise<void> {
    if (!dialog.open) return;
    if (!supportsTopLayerExit()) {
      dialog.setAttribute('data-closing', '');
      const animations = dialog.getAnimations({ subtree: true });
      if (animations.length > 0) {
        await Promise.race([
          Promise.allSettled(animations.map((a) => a.finished)),
          new Promise((resolve) => setTimeout(resolve, 450)),
        ]);
      }
      if (!dialog.hasAttribute('data-closing')) return;
      dialog.removeAttribute('data-closing');
    }
    dialog.close();
  }

  function renderSlide(): void {
    const item = currentItems[currentIndex];
    if (!item) return;
    noteEl.textContent = item.note;
    sourceEl.srcset = `${item.photo.srcWebp800} 800w, ${item.photo.srcWebp1400} 1400w`;
    sourceEl.sizes = '(max-width: 768px) 92vw, 760px';
    imgEl.src = item.photo.srcJpg;
    imgEl.width = item.photo.width;
    imgEl.height = item.photo.height;
    imgEl.alt = item.alt;
    captionEl.textContent = item.caption;
    counterEl.textContent = `${currentIndex + 1} of ${currentItems.length}`;
    const hasMany = currentItems.length > 1;
    prevBtn.hidden = !hasMany;
    nextBtn.hidden = !hasMany;
  }

  function step(delta: number): void {
    if (currentItems.length <= 1) return;
    currentIndex = (currentIndex + delta + currentItems.length) % currentItems.length;
    renderSlide();
  }

  closeBtn.addEventListener('click', () => {
    void closeTopLayer();
  });
  prevBtn.addEventListener('click', () => step(-1));
  nextBtn.addEventListener('click', () => step(1));

  dialog.addEventListener('cancel', (event) => {
    event.preventDefault();
    void closeTopLayer();
  });

  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      step(-1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      step(1);
    }
  });

  // Fallback light-dismiss for browsers without <dialog closedby="any">
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    let pressedOutside = false;
    const isOutside = (e: PointerEvent): boolean => {
      const card = dialog.querySelector('.lightbox-card');
      if (!card) return false;
      const r = card.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    dialog.addEventListener('pointerdown', (e) => {
      pressedOutside = isOutside(e);
    });
    dialog.addEventListener('pointerup', (e) => {
      if (pressedOutside && isOutside(e)) {
        void closeTopLayer();
      }
    });
  }

  return {
    element: dialog,
    open(items: LightboxItem[], startIndex: number) {
      currentItems = items;
      currentIndex = Math.max(0, Math.min(startIndex, items.length - 1));
      dialog.removeAttribute('data-closing');
      renderSlide();
      dialog.showModal();
      closeBtn.focus();
    },
  };
}
