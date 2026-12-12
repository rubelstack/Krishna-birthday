import photosMeta from './photosMeta.json';

export interface PhotoAsset {
  id: string;
  sourceName: string;
  orientation: 'landscape' | 'portrait';
  width: number;
  height: number;
  srcWebp800: string;
  srcWebp1400: string;
  srcJpg: string;
}

export interface GalleryMemory {
  photo: PhotoAsset;
  caption: string;
  dateNote: string;
  tiltDeg: number;
  sizeVariant: 'feature' | 'tall' | 'compact';
  tapeStyle: 'corner' | 'top-strip' | 'stamp';
  flowerAccent: 'rose' | 'lily' | 'fern' | 'wildflower';
  alt: string;
}

export interface StoryChapter {
  dateLabel: string;
  title: string;
  story: string;
  photo: PhotoAsset;
  caption: string;
  alt: string;
  botanical: 'lily' | 'rose' | 'wildflower' | 'fern';
}

export interface AdmireNote {
  id: string;
  tag: string;
  title: string;
  body: string;
  signature: string;
  variant: 'postcard' | 'clipping' | 'herbarium' | 'letter-scrap';
  tiltDeg: number;
  accent: 'butterfly-blue' | 'butterfly-orange' | 'pressed-rose' | 'pressed-lily' | 'stamp';
}

export interface MusicTrack {
  title: string;
  artist: string;
  albumNote: string;
  src: string;
  durationLabel: string;
}

const byId = new Map<string, PhotoAsset>(
  (photosMeta as PhotoAsset[]).map((p) => [p.id, p])
);

const pick = (id: string): PhotoAsset => {
  const item = byId.get(id);
  if (!item) {
    throw new Error(`Missing photo metadata for ${id}`);
  }
  return item;
};

/**
 * Easy-to-customize content for the entire birthday journal.
 * Swap names, letter paragraphs, captions, timeline milestones, or music track here.
 */
export const JOURNAL_CONTENT = {
  entrance: {
    eyebrow: 'For Krishna · Botanical Journal',
    heading: 'A little world, made just for you.',
    subheading: 'Some people make ordinary days feel like poetry.',
    ctaLabel: 'Open Your Little World',
  },

  letter: {
    stampPlace: 'GARDEN POST',
    stampYear: 'FOR KRISHNA',
    salutation: 'Dear Krishna — to someone who makes the world a little more beautiful...',
    waxPrompt: 'Tap the wax seal to unseal this letter',
    openActionLabel: 'Open Krishna’s sealed birthday letter',
    sealInitial: 'K',
    paragraphs: [
      'If I could press a feeling between the pages of an old book, it would be the quiet warmth you bring into every room you walk into, Krishna.',
      'Even on overcast afternoons by the water, when the sky turns soft silver and the wind catches your hair, you somehow carry your own golden light—the kind that turns an ordinary walk into a memory I never want to forget.',
      'Today is for celebrating your gentle heart, the way your laugh arrives before your words, and every small, thoughtful detail that makes you unmistakably you. May this new year bring you slow mornings, blooming gardens, favorite songs on repeat, and reasons to smile just like these.',
    ],
    closing: 'Forever admiring your light,',
    signature: 'With all my heart',
  },

  gallery: {
    eyebrow: 'Section III · Herbarium & Photographs',
    heading: 'A Garden of Memories',
    intro:
      'Collected like pressed petals and Polaroid keepsakes inside an old linen album. Drift through each frame, or click any photograph to linger a little closer.',
    memories: [
      {
        photo: pick('memory-01'),
        caption: 'Sitting quietly by the river, where the afternoon felt endless.',
        dateNote: 'Frame I · By the water',
        tiltDeg: -2.2,
        sizeVariant: 'feature',
        tapeStyle: 'top-strip',
        flowerAccent: 'rose',
        alt: 'Smiling softly while seated on a weathered wooden bench by the river with crimson roses beside her.',
      },
      {
        photo: pick('memory-16'),
        caption: 'Your warm smile against the soft silver sky.',
        dateNote: 'Frame II · Gentle breeze',
        tiltDeg: 1.8,
        sizeVariant: 'tall',
        tapeStyle: 'corner',
        flowerAccent: 'lily',
        alt: 'Standing near green riverbank trees holding a bouquet of deep red roses and smiling gently.',
      },
      {
        photo: pick('memory-08'),
        caption: 'Caught mid-laugh—my favorite kind of photograph.',
        dateNote: 'Frame III · Candid joy',
        tiltDeg: -1.4,
        sizeVariant: 'compact',
        tapeStyle: 'stamp',
        flowerAccent: 'wildflower',
        alt: 'Laughing candidly on the wooden bench while holding crimson roses in her lap.',
      },
      {
        photo: pick('memory-03'),
        caption: 'Tucking stray hair behind your ear as the breeze rolled in.',
        dateNote: 'Frame IV · Quiet grace',
        tiltDeg: 2.1,
        sizeVariant: 'feature',
        tapeStyle: 'corner',
        flowerAccent: 'fern',
        alt: 'Looking slightly to the side on the riverside bench, brushing her hair back gracefully.',
      },
      {
        photo: pick('memory-12'),
        caption: 'Crimson roses and coastal greens under a gentle overcast sky.',
        dateNote: 'Frame V · Botanical walk',
        tiltDeg: -2.6,
        sizeVariant: 'tall',
        tapeStyle: 'top-strip',
        flowerAccent: 'rose',
        alt: 'Side-turned portrait standing on the sandy riverbank holding roses close to her shoulder.',
      },
      {
        photo: pick('memory-21'),
        caption: 'Holding a whole armful of blooms, brighter than every one of them.',
        dateNote: 'Frame VI · Full bloom',
        tiltDeg: 1.5,
        sizeVariant: 'compact',
        tapeStyle: 'corner',
        flowerAccent: 'lily',
        alt: 'Close portrait outdoors holding a bouquet of deep crimson roses with a soft smile.',
      },
      {
        photo: pick('memory-05'),
        caption: 'Looking out toward the water—like a scene from an old storybook.',
        dateNote: 'Frame VII · Stillness',
        tiltDeg: -1.8,
        sizeVariant: 'tall',
        tapeStyle: 'stamp',
        flowerAccent: 'fern',
        alt: 'Back-view portrait seated on the wooden bench looking out across the calm river.',
      },
      {
        photo: pick('memory-09'),
        caption: 'Looking down at the petals, smiling to yourself.',
        dateNote: 'Frame VIII · Soft moment',
        tiltDeg: 2.4,
        sizeVariant: 'compact',
        tapeStyle: 'top-strip',
        flowerAccent: 'wildflower',
        alt: 'Seated portrait looking down gently at the bouquet of crimson roses in her hands.',
      },
      {
        photo: pick('memory-15'),
        caption: 'Stepping along the sandy shore as if time had slowed down.',
        dateNote: 'Frame IX · Riverbank',
        tiltDeg: -1.5,
        sizeVariant: 'tall',
        tapeStyle: 'corner',
        flowerAccent: 'rose',
        alt: 'Full-length portrait in terracotta embroidered dress standing against misty green trees.',
      },
      {
        photo: pick('memory-22'),
        caption: 'Looking skyward with that effortless, sunlit warmth.',
        dateNote: 'Frame X · Golden heart',
        tiltDeg: 1.9,
        sizeVariant: 'compact',
        tapeStyle: 'stamp',
        flowerAccent: 'lily',
        alt: 'Portrait looking slightly upward with a joyful expression while cradling red roses.',
      },
      {
        photo: pick('memory-26'),
        caption: 'A silhouette framed by sea air, soft silk, and quiet poetry.',
        dateNote: 'Frame XI · Driftwood hour',
        tiltDeg: -2.1,
        sizeVariant: 'tall',
        tapeStyle: 'top-strip',
        flowerAccent: 'fern',
        alt: 'Side-profile portrait looking toward the water with one hand raised gently near her hair.',
      },
      {
        photo: pick('memory-27'),
        caption: 'The warmth you leave behind in every single frame.',
        dateNote: 'Frame XII · Keepsake',
        tiltDeg: 1.4,
        sizeVariant: 'feature',
        tapeStyle: 'corner',
        flowerAccent: 'wildflower',
        alt: 'Radiant portrait standing by the shore holding crimson roses with a serene smile.',
      },
    ] as GalleryMemory[],
  },

  timeline: {
    eyebrow: 'Section IV · Chronicle of Moments',
    heading: 'Our Little Story',
    intro:
      'Not every chapter needs loud milestones—some of the truest stories are written in small glances, shared laughter, and quiet afternoons.',
    chapters: [
      {
        dateLabel: 'Chapter I · The First Spark',
        title: 'When Ordinary Days Turned Gentle',
        story:
          'Before I even realized it, your voice became my favorite part of the day. Conversations stretched past midnight without ever feeling long enough, and small things suddenly carried meaning.',
        photo: pick('memory-04'),
        caption: 'That calm, effortless grace you carry everywhere.',
        alt: 'Seated on the riverside bench gazing peacefully to the side.',
        botanical: 'lily',
      },
      {
        dateLabel: 'Chapter II · Shared Laughter',
        title: 'The Art of Smiling at Nothing at All',
        story:
          'Some memories live in the sound of an unguarded laugh—the kind where your eyes crinkle first and the whole afternoon feels lighter because you are in it.',
        photo: pick('memory-11'),
        caption: 'A moment of pure, unhurried happiness.',
        alt: 'Smiling warmly with head tilted on the wooden bench while holding roses.',
        botanical: 'rose',
      },
      {
        dateLabel: 'Chapter III · By the Quiet Water',
        title: 'Roses Against a Silver Sky',
        story:
          'Even under muted clouds, everything around you looked painted in warmer colors. Holding a bouquet of crimson blooms, you made the whole shoreline look like a page out of a classic novel.',
        photo: pick('memory-14'),
        caption: 'Pressed into memory like dried petals.',
        alt: 'Standing along the sandy riverbank holding a bouquet of crimson roses.',
        botanical: 'wildflower',
      },
      {
        dateLabel: 'Chapter IV · Today & Always',
        title: 'Here Is to Every Chapter Ahead',
        story:
          'More quiet walks, more melodies playing softly in the background, more reasons to celebrate the wonder of who you are. Happy birthday to my favorite story.',
        photo: pick('memory-25'),
        caption: 'Looking ahead with warmth and wonder.',
        alt: 'Smiling softly against the misty riverbank horizon holding roses.',
        botanical: 'fern',
      },
    ] as StoryChapter[],
  },

  admire: {
    eyebrow: 'Section V · Scrapbook Clippings',
    heading: 'Little Things I Admire',
    intro:
      'Small field notes, handwritten postcards, and pressed-flower clippings—each one a quiet reminder of what makes you rare.',
    notes: [
      {
        id: 'note-1',
        tag: 'Field Note 01',
        title: 'The Gentle Way You Listen',
        body: 'You make people feel truly heard—never rushing a word, always noticing the quiet feelings tucked beneath what someone says.',
        signature: 'Always kind',
        variant: 'postcard',
        tiltDeg: -1.8,
        accent: 'butterfly-blue',
      },
      {
        id: 'note-2',
        tag: 'Pressed Memory',
        title: 'Your Unmistakable Laugh',
        body: 'The way a small joke turns into your whole face lighting up. It is honestly the easiest sound in the world to fall in love with.',
        signature: 'My favorite sound',
        variant: 'clipping',
        tiltDeg: 1.6,
        accent: 'pressed-rose',
      },
      {
        id: 'note-3',
        tag: 'Herbarium Entry',
        title: 'Grace in the Smallest Gestures',
        body: 'From the way you tuck your hair in the wind to how thoughtfully you remember little details—you carry elegance without ever trying.',
        signature: 'Effortlessly you',
        variant: 'herbarium',
        tiltDeg: -1.1,
        accent: 'pressed-lily',
      },
      {
        id: 'note-4',
        tag: 'Postcard · 26 Nov',
        title: 'Strength Wrapped in Softness',
        body: 'You stay warm without losing your spine, and gentle without ever being small. That balance is extraordinarily rare.',
        signature: 'Quietly brave',
        variant: 'letter-scrap',
        tiltDeg: 2.1,
        accent: 'butterfly-orange',
      },
      {
        id: 'note-5',
        tag: 'Marginalia',
        title: 'The Comfort of Your Presence',
        body: 'Even silence feels unhurried beside you—like sitting by an open wooden window while warm rain falls over a quiet garden.',
        signature: 'Home-like calm',
        variant: 'postcard',
        tiltDeg: -1.5,
        accent: 'stamp',
      },
      {
        id: 'note-6',
        tag: 'Birthday Wish',
        title: 'How You Turn Days Into Poetry',
        body: 'You notice beauty where others walk past—wildflowers, soft songs, crooked light—and somehow make everyone around you notice it too.',
        signature: 'Pure magic',
        variant: 'clipping',
        tiltDeg: 1.3,
        accent: 'pressed-rose',
      },
    ] as AdmireNote[],
  },

  music: {
    eyebrow: 'Section VI · The Parlour Gramophone',
    heading: 'The Music Corner',
    intro:
      'Set the needle gently onto the wax. A soft waltz pressed with dried lavender and rosebuds—made to play while you linger over these pages.',
    // Configurable local audio source: replace /assets/audio/our-song.m4a with any personal track if desired.
    track: {
      title: 'Waltz for an Ordinary Afternoon',
      artist: 'Pressed Vinyl Keepsake · Side A',
      albumNote: 'Felt piano & music box in F major · 33⅓ RPM',
      src: '/assets/audio/our-song.m4a',
      durationLabel: '0:42',
    } as MusicTrack,
  },

  finale: {
    eyebrow: 'Section VII · For You, Krishna',
    heading: 'Happy Birthday, Beautiful Soul.',
    message:
      'May your year unfold like white lilies opening in morning light, Krishna—unhurried, fragrant, luminous, and surrounded by every quiet joy your heart has wished for. Thank you for making the world softer, kinder, and infinitely more poetic simply by being in it.',
    signOff: 'Happy Birthday, Krishna — with endless affection.',
    replayLabel: 'Return to the Garden Window',
  },
};
