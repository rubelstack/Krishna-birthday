import './styles/journal.css';
import { createAmbientPetals } from './components/AmbientPetals';
import { createBirthdayCountdown } from './components/BirthdayCountdown';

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

  const { overlay, motionControl, enableReplayIntro } = createAmbientPetals();

  let birthdayWorldMounted = false;

  // Before 23 February, show ONLY the timer. On 23 February, reveal the drone show and full birthday world.
  const mountBirthdayWorld = async (): Promise<void> => {
    if (birthdayWorldMounted) return;
    birthdayWorldMounted = true;

    const [
      { createDroneShowIntro },
      { createEntranceWindow },
      { createBirthdayLetter },
      { createMemoryGarden },
      { createStoryTimeline },
      { createAdmireNotes },
      { createMusicCorner },
      { createFinalBouquet },
      { createLightboxDialog },
    ] = await Promise.all([
      import('./components/DroneShowIntro'),
      import('./components/EntranceWindow'),
      import('./components/BirthdayLetter'),
      import('./components/MemoryGarden'),
      import('./components/StoryTimeline'),
      import('./components/AdmireNotes'),
      import('./components/MusicCorner'),
      import('./components/FinalBouquet'),
      import('./components/LightboxDialog'),
    ]);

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

    const setBackgroundInert = (isInert: boolean): void => {
      pageShell.inert = isInert;
    };

    const droneIntro = createDroneShowIntro(() => {
      setBackgroundInert(false);
      entrance.tabIndex = -1;
      entrance.focus({ preventScroll: true });
    });

    root.append(droneIntro.element);

    enableReplayIntro(() => {
      window.scrollTo({ top: 0, behavior: 'instant' });
      setBackgroundInert(true);
      droneIntro.play();
    });

    setBackgroundInert(true);
    droneIntro.play();
  };

  const countdown = createBirthdayCountdown(
    () => {
      void mountBirthdayWorld();
    },
    () => {
      scrollToTarget('#entrance');
    }
  );

  pageShell.append(overlay, motionControl, countdown);
  root.append(pageShell);
}

mountJournal();
