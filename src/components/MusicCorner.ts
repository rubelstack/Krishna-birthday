import { butterflySvg, vinylBotanicalClusterSvg } from '../art/botanicals';
import { JOURNAL_CONTENT } from '../data/journalContent';

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

export function createMusicCorner(): HTMLElement {
  const { eyebrow, heading, intro, track } = JOURNAL_CONTENT.music;

  const section = document.createElement('section');
  section.className = 'section-music reveal-on-scroll';
  section.id = 'the-music-corner';
  section.setAttribute('aria-labelledby', 'music-heading');

  section.innerHTML = `
    <div class="section-shell">
      <div class="section-heading-block">
        <p class="journal-eyebrow">${eyebrow}</p>
        <h2 id="music-heading" class="section-title">${heading}</h2>
        <p class="section-intro">${intro}</p>
      </div>

      <div class="gramophone-parlour-card">
        <div class="turntable-stage" data-playing="false">
          <div class="turntable-sleeve" aria-hidden="true">
            <span class="sleeve-corner-text">Pressed Botanicals · Side A</span>
          </div>

          <div class="turntable-platter-wrap">
            <div class="vinyl-disc" aria-hidden="true">
              <div class="vinyl-grooves"></div>
              <div class="vinyl-sheen"></div>
              <div class="vinyl-center-label">
                <span class="vinyl-label-small">For Krishna</span>
                <span class="vinyl-label-title">Our Song</span>
                <span class="vinyl-label-rpm">33⅓ RPM</span>
                <span class="vinyl-spindle"></span>
              </div>
            </div>

            <div class="turntable-tonearm" aria-hidden="true">
              <span class="tonearm-pivot"></span>
              <span class="tonearm-rod"></span>
              <span class="tonearm-headshell"></span>
            </div>

            <div class="turntable-dried-flowers" aria-hidden="true">
              ${vinylBotanicalClusterSvg()}
            </div>

            <div class="turntable-butterfly" aria-hidden="true">
              ${butterflySvg('orange', 'flutter-slow')}
            </div>
          </div>
        </div>

        <div class="player-console">
          <div class="player-track-meta">
            <p class="player-eyebrow">Now Cued on Wax</p>
            <h3 class="player-song-title">${track.title}</h3>
            <p class="player-artist">${track.artist}</p>
            <p class="player-album-note">${track.albumNote}</p>
          </div>

          <div class="player-scrubber-row">
            <label class="visually-hidden" for="vinyl-progress">Seek song position</label>
            <input
              id="vinyl-progress"
              class="vintage-range player-progress"
              type="range"
              min="0"
              max="100"
              step="0.5"
              value="0"
            />
            <div class="player-time-readout" aria-live="off">
              <span class="player-current-time">0:00</span>
              <span class="player-duration-time">${track.durationLabel}</span>
            </div>
          </div>

          <div class="player-controls-row">
            <button
              type="button"
              class="vintage-cta-btn player-toggle-btn"
              aria-label="Play song"
            >
              <span class="player-toggle-icon" aria-hidden="true">&#9654;</span>
              <span class="player-toggle-text">Play Record</span>
            </button>

            <div class="player-volume-wrap">
              <label class="volume-label" for="vinyl-volume">Volume</label>
              <input
                id="vinyl-volume"
                class="vintage-range player-volume"
                type="range"
                min="0"
                max="1"
                step="0.05"
                value="0.75"
              />
            </div>
          </div>

          <p class="player-status-note" aria-live="polite">
            Needle resting · Press Play Record whenever you wish.
          </p>

          <audio preload="metadata" loop>
            <source src="${track.src}" type="audio/mp4" />
          </audio>
        </div>
      </div>
    </div>
  `;

  const audio = section.querySelector<HTMLAudioElement>('audio')!;
  const stage = section.querySelector<HTMLElement>('.turntable-stage')!;
  const toggleBtn = section.querySelector<HTMLButtonElement>('.player-toggle-btn')!;
  const toggleIcon = section.querySelector<HTMLElement>('.player-toggle-icon')!;
  const toggleText = section.querySelector<HTMLElement>('.player-toggle-text')!;
  const progressInput = section.querySelector<HTMLInputElement>('.player-progress')!;
  const volumeInput = section.querySelector<HTMLInputElement>('.player-volume')!;
  const currentTimeEl = section.querySelector<HTMLElement>('.player-current-time')!;
  const durationEl = section.querySelector<HTMLElement>('.player-duration-time')!;
  const statusEl = section.querySelector<HTMLElement>('.player-status-note')!;

  audio.volume = 0.75;
  let isSeeking = false;

  const syncPlayState = (playing: boolean): void => {
    stage.setAttribute('data-playing', String(playing));
    toggleBtn.setAttribute('aria-label', playing ? 'Pause song' : 'Play song');
    toggleIcon.innerHTML = playing ? '&#10074;&#10074;' : '&#9654;';
    toggleText.textContent = playing ? 'Pause Record' : 'Play Record';
    statusEl.textContent = playing
      ? `Playing “${track.title}” — gently spinning at 33⅓ RPM.`
      : 'Needle resting · Press Play Record whenever you wish.';
  };

  toggleBtn.addEventListener('click', async () => {
    if (audio.paused) {
      try {
        await audio.play();
        syncPlayState(true);
      } catch {
        statusEl.textContent = 'Unable to start audio playback in this browser.';
      }
    } else {
      audio.pause();
      syncPlayState(false);
    }
  });

  audio.addEventListener('loadedmetadata', () => {
    if (Number.isFinite(audio.duration) && audio.duration > 0) {
      progressInput.max = String(audio.duration);
      durationEl.textContent = formatTime(audio.duration);
    }
  });

  audio.addEventListener('timeupdate', () => {
    if (isSeeking) return;
    currentTimeEl.textContent = formatTime(audio.currentTime);
    if (Number.isFinite(audio.duration) && audio.duration > 0) {
      progressInput.value = String(audio.currentTime);
    }
  });

  progressInput.addEventListener('pointerdown', () => {
    isSeeking = true;
  });
  progressInput.addEventListener('pointerup', () => {
    isSeeking = false;
  });
  progressInput.addEventListener('input', () => {
    const val = Number(progressInput.value);
    currentTimeEl.textContent = formatTime(val);
    if (Number.isFinite(audio.duration)) {
      audio.currentTime = val;
    }
  });

  volumeInput.addEventListener('input', () => {
    audio.volume = Number(volumeInput.value);
  });

  return section;
}
