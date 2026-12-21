// All business content for the DBeats demo.
// Sources: the build brief (Dec 21, 2026), @dbeats_dance_studios and @asif_dstunner on Instagram, FITPASS listing.
// Items marked "confirm" in comments are reasonable fills Asif should check before going live.

export const STUDIO = {
  name: 'DBeats Dance Studio',
  founder: 'Asif Master',
  founded: 2017,
  motto: 'To Touch, To Move, To Inspire.',
  tagline: ['Think Dance.', 'Think DBeats.'],
};

export const PHONE_DISPLAY = '+91 88843 56567';
export const TEL = 'tel:+918884356567';
export const waLink = (text: string) => `https://wa.me/918884356567?text=${encodeURIComponent(text)}`;
export const TRIAL_MSG = 'Hello DBeats Dance Studio! I would like to book a trial class.';

export const SOCIAL = {
  studio: 'https://www.instagram.com/dbeats_dance_studios/',
  studioHandle: '@dbeats_dance_studios',
  founder: 'https://www.instagram.com/asif_dstunner/',
  founderHandle: '@asif_dstunner',
};

export const ADDRESS = {
  line: 'Galaxy Layout, 23, Kembathalli Main Rd, South Avenue, Gottigere, Bengaluru 560083',
  landmarks: ['Near Fiton Sports', 'Opposite Anjaneya Temple'],
  directions: 'https://maps.app.goo.gl/A1Kx8MUDCdkUdqsc9', // pin from their Instagram bio
  embed: `https://www.google.com/maps?q=${encodeURIComponent('DBeats Dance Studio, Galaxy Layout, Kembathalli Main Rd, Gottigere, Bengaluru 560083')}&output=embed`,
};

export const CREDITS = ['DKD Season 8 runner-up', 'DKD Season 7 finalist', 'Dhee', 'Dance Warriors', 'Dance Jodi Dance', 'National winners three times'];

// Asif's own bio: "Choreographer | Teacher · DKD | DJD | Dhee | Dance Warriors · Building next generation of dancers"
export const FOUNDER = {
  title: 'Founder, choreographer and teacher',
  bio: 'Asif choreographs and teaches every batch himself. His dancers have performed on DKD, Dance Jodi Dance, Dhee and Dance Warriors, and he says his job is simple: building the next generation of dancers.',
};

// What a child learns: the studio's four focus areas (studio description).
export const FOCUS = [
  { title: 'Technique', line: 'Clean basics first: counts, footwork, posture and control.' },
  { title: 'Confidence', line: 'Shy kids learn to face a mirror, then a room, then a crowd.' },
  { title: 'Fitness', line: 'Two hours of movement every evening, in place of a screen.' },
  { title: 'Stage presence', line: 'Expression, energy and owning the stage, the way TV judges look for.' },
];

// DKD = Dance Karnataka Dance (Zee Kannada). confirm
export const WINS = [
  { show: 'Dance Karnataka Dance', short: 'DKD', detail: 'Season 8', result: 'Runner-up' },
  { show: 'Dance Karnataka Dance', short: 'DKD', detail: 'Season 7', result: 'Finalist' },
  { show: 'Dhee', short: 'Dhee', detail: 'TV dance show', result: 'Performed' },
  { show: 'Dance Warriors', short: 'Dance Warriors', detail: 'TV dance show', result: 'Performed' },
  { show: 'Dance Jodi Dance', short: 'DJD', detail: 'TV dance show', result: 'Performed' },
  { show: 'Nationals', short: 'Nationals', detail: '2024 to 2026', result: 'Won 3 times' },
];

// Why parents pick DBeats: every point is backed by a fact above.
export const WHY = [
  { icon: 'tv', title: 'A teacher with TV results', line: 'Asif’s students have reached the finals of Dance Karnataka Dance twice, and danced on Dhee, Dance Warriors and Dance Jodi Dance.' },
  { icon: 'trophy', title: 'Real stages, not just class', line: 'DBeats hosts its own kids’ championship, Little Legends, and takes the team to nationals. They have won three times.' },
  { icon: 'clock', title: 'After school, not instead of it', line: 'Dance runs 7 to 9 PM, so homework and school days stay as they are.' },
  { icon: 'pulse', title: 'Zumba for you, same hour', line: 'Zumba runs 7:30 to 8:30 PM, inside the dance batch. You can work out while your child dances.' },
];

// Days: FITPASS lists no Sunday sessions. confirm Mon–Sat with Asif.
export const CLASSES = [
  { name: 'Dance', from: 0, to: 120, time: '7:00 – 9:00 PM', days: 'Monday to Saturday', who: 'Kids, teens and adults', what: 'Choreography for stage and TV' },
  { name: 'Zumba', from: 30, to: 90, time: '7:30 – 8:30 PM', days: 'Monday to Saturday', who: 'Teens and adults', what: 'Dance fitness' },
];

const img = (name: string) => `/images/dbeats/${name}.webp`;
export const LOGO = img('logo');

export const IMAGES = {
  hero: { src: img('kids-batch-opening'), alt: 'A large group of DBeats students with trophies under a balloon arch at the studio' },
  opening: { src: img('studio-opening-ribbon'), alt: 'Ribbon cutting at the opening of the new DBeats studio' },
  tvSet: { src: img('dance-warriors-set'), alt: 'Asif Master with a DBeats dancer on the Dance Warriors set' },
  stage: { src: img('stage-group-performance'), alt: 'DBeats dancers in yellow performing a group routine on stage' },
  founder: { src: img('asif-hosting'), alt: 'Asif Master speaking at the Little Legends championship at DBeats' },
  nationals: { src: img('journey-for-nationals'), alt: 'DBeats poster: Journey for Nationals, Bengaluru to Hyderabad' },
  legends: { src: img('little-legends-winners'), alt: 'Participants with certificates at the Little Legends Dance Championship' },
  celebration: { src: img('studio-celebration'), alt: 'Students and families celebrating at the studio' },
};

// From their Instagram posts.
export const EVENTS = [
  {
    title: 'Little Legends Dance Championship',
    kind: 'Hosted by DBeats',
    facts: [['Date', 'Nov 28, 2026, 9:30 AM'], ['Venue', 'DBeats Studio, Gottigere'], ['Judges', 'Shekhar Master, Ms. Manjima, Ms. Anjali']],
    text: 'Kids competed on the DBeats floor in front of guest judges: Shekhar Master runs Gravity Dance Academy and Ms. Manjima runs Heights to High Dance Studio.',
    img: IMAGES.legends,
    href: 'https://www.instagram.com/asif_dstunner/reel/DgjjLtYuO1l/',
  },
  {
    title: 'Journey for Nationals',
    kind: 'On the road',
    facts: [['Route', 'Bengaluru to Hyderabad'], ['Series', 'Chapter 1: The Journey'], ['Record', 'National winners 2024 to 2026']],
    text: 'The team travelled to Hyderabad to compete at nationals, adding to three national wins since 2024.',
    img: IMAGES.nationals,
    href: 'https://www.instagram.com/asif_dstunner/reel/DgXnMpOu96F/',
  },
];

export const GALLERY = [
  { ...IMAGES.hero, wide: true },
  { ...IMAGES.stage, wide: true },
  IMAGES.tvSet,
  IMAGES.founder,
  IMAGES.opening,
  { ...IMAGES.celebration, reel: 'https://www.instagram.com/dbeats_dance_studios/reel/DgeEoSAhxWW/' },
] as { src: string; alt: string; wide?: boolean; reel?: string }[];

export const BATCHES = ['Dance, 7–9 PM', 'Zumba, 7:30–8:30 PM'];
