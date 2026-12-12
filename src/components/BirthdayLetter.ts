import { postageStampSvg, pressedFernSvg, waxSealSvg, whiteLilySvg } from '../art/botanicals';
import { JOURNAL_CONTENT } from '../data/journalContent';

export function createBirthdayLetter(): HTMLElement {
  const { stampPlace, stampYear, salutation, waxPrompt, openActionLabel, sealInitial, paragraphs, closing, signature } =
    JOURNAL_CONTENT.letter;

  const section = document.createElement('section');
  section.className = 'section-letter reveal-on-scroll';
  section.id = 'birthday-letter';
  section.setAttribute('aria-labelledby', 'letter-heading');

  section.innerHTML = `
    <div class="section-shell letter-shell">
      <div class="section-heading-block">
        <p class="journal-eyebrow">Section II · Sealed Manuscript</p>
        <h2 id="letter-heading" class="section-title">The Birthday Letter</h2>
      </div>

      <div class="envelope-stage">
        <div class="envelope-botanical-left" aria-hidden="true">
          ${pressedFernSvg()}
        </div>
        <div class="envelope-botanical-right" aria-hidden="true">
          ${whiteLilySvg()}
        </div>

        <div class="vintage-envelope" data-opened="false">
          <div class="envelope-back" aria-hidden="true"></div>

          <!-- Aged Parchment Letter Inside -->
          <article class="parchment-letter" aria-hidden="true">
            <div class="parchment-letter-inner">
              <div class="letter-top-meta">
                <span class="letter-date-note">${stampYear} · Keepsake Folio</span>
                <div class="letter-mini-stamp" aria-hidden="true">
                  ${postageStampSvg(stampPlace, stampYear)}
                </div>
              </div>

              <h3 class="letter-salutation">${salutation}</h3>

              <div class="letter-body">
                ${paragraphs.map((p) => `<p>${p}</p>`).join('')}
              </div>

              <footer class="letter-signoff">
                <p class="letter-closing-line">${closing}</p>
                <p class="letter-signature">${signature}</p>
              </footer>
            </div>
          </article>

          <div class="envelope-pocket" aria-hidden="true"></div>
          <div class="envelope-flap" aria-hidden="true"></div>

          <div class="envelope-seal-wrap">
            <button
              type="button"
              class="wax-seal-btn"
              aria-expanded="false"
              aria-label="${openActionLabel}"
            >
              ${waxSealSvg(sealInitial)}
              <span class="wax-prompt">${waxPrompt}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  `;

  const envelope = section.querySelector<HTMLElement>('.vintage-envelope')!;
  const letterEl = section.querySelector<HTMLElement>('.parchment-letter')!;
  const sealBtn = section.querySelector<HTMLButtonElement>('.wax-seal-btn')!;

  const openLetter = (): void => {
    const isOpened = envelope.getAttribute('data-opened') === 'true';
    if (isOpened) return;
    envelope.setAttribute('data-opened', 'true');
    sealBtn.setAttribute('aria-expanded', 'true');
    sealBtn.disabled = true;
    letterEl.removeAttribute('aria-hidden');
    letterEl.setAttribute('tabindex', '-1');
    // Delay focus gently until the unfolding transition begins cleanly
    setTimeout(() => {
      letterEl.focus({ preventScroll: true });
    }, 450);
  };

  sealBtn.addEventListener('click', openLetter);

  return section;
}
