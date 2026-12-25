import './styles/journal.css';
import { createAmbientPetals } from './components/AmbientPetals';
import { createAdmireNotes } from './components/AdmireNotes';
import { createBirthdayCountdown } from './components/BirthdayCountdown';
import { createBirthdayLetter } from './components/BirthdayLetter';
import { createDroneShowIntro } from './components/DroneShowIntro';
import { createEntranceWindow } from './components/EntranceWindow';
import { createFinalBouquet } from './components/FinalBouquet';
import { createLightboxDialog } from './components/LightboxDialog';
import { createMemoryGarden } from './components/MemoryGarden';
import { createMusicCorner } from './components/MusicCorner';
import { createStoryTimeline } from './components/StoryTimeline';

function initScrollReveals(): void {
  const targets = document.querySelectorAll<HTMLElement>('.reveal-on-scroll');
  if (targets.length === 0) return;

  const supportsViewTimeline = CSS.supports('(animation-timeline: view()) and (animation-range: entry)');
  const prefersReduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReduced) {
    targets.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  if (supportsViewTimeline) {
    targets.forEach((el) => el.classList.add('supports-sda'));
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
  );

  targets.forEach((el) => observer.observe(el));
}

function mountJournal(): void {
  const root = document.getElementById('app');
  if (!root) return;

  const pageShell = document.createElement('div');
  pageShell.className = 'journal-page-shell';

  const scrollToTarget = (selector: string): void => {
    const el = document.querySelector<HTMLElement>(selector);
    if (!el) return;
    const behavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    el.scrollIntoView({ behavior, block: 'start' });
  };

  let birthdayWorldMounted = false;

  // Strictly lock & withhold all birthday sections until 23 February arrives
  const mountBirthdayWorld = (): void => {
    if (birthdayWorldMounted) return;
    birthdayWorldMounted = true;

    const lightbox = createLightboxDialog();

    const main = document.createElement('main');
    main.id = 'main-journal';
    main.tabIndex = -1;

    const entrance = createEntranceWindow(() => {
      const delay = matchMedia('(prefers-reduced-motion: reduce)').matches ? 40 : 280;
      setTimeout(() => {
        scrollToTarget('#birthday-letter');
      }, delay);
    });

    const letter = createBirthdayLetter();
    const gallery = createMemoryGarden(lightbox);
    const timeline = createStoryTimeline(lightbox);
    const admire = createAdmireNotes();
    const music = createMusicCorner();
    const finale = createFinalBouquet(() => scrollToTarget('#feb23-countdown'));

    main.append(letter, gallery, timeline, admire, music);
    pageShell.append(entrance, main, finale, lightbox.element);
    initScrollReveals();
  };

  const countdown = createBirthdayCountdown(mountBirthdayWorld, () => {
    scrollToTarget('#entrance');
  });

  const setBackgroundInert = (isInert: boolean): void => {
    pageShell.inert = isInert;
  };

  const droneIntro = createDroneShowIntro(() => {
    setBackgroundInert(false);
    countdown.tabIndex = -1;
    countdown.focus({ preventScroll: true });
  });

  const { overlay, motionControl } = createAmbientPetals(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setBackgroundInert(true);
    droneIntro.play();
  });

  pageShell.append(overlay, motionControl, countdown);
  root.append(pageShell, droneIntro.element);

  // Start the opening drone show automatically on visit / open / refresh
  setBackgroundInert(true);
  droneIntro.play();
}

mountJournal();
