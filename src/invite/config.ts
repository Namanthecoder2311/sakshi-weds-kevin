// ─────────────────────────────────────────────────────────────
//  ALL INVITATION TEXT LIVES HERE.
//  Lines marked ✏️ are placeholders — replace with the real details.
// ─────────────────────────────────────────────────────────────

export const COUPLE = {
  bride: 'Sakshi',
  groom: 'Kevin',
  monogram: ['S', 'K'] as const,
};

/** Whose side this copy of the invite is for. The host's own child is named first everywhere
 *  (first screen, sky, invitation card). 'bride' = Sakshi's side, 'groom' = Kevin's side. */
export const SIDE = 'bride' as 'bride' | 'groom';

/** Top of the main invitation: the three blessings in English (the Gujarati ones are in config.gu.ts). */
export const INVOCATIONS = ['Shree Ambe Maa', 'Shree Ganeshay Namah', 'Shree Mahaviray Namah'];
/** The main invitation text (from the hand-written draft). */
export const INVITE = {
  quote: ['“Two hearts found their way to each other,', 'and now begins a journey of… Forever.”'],
  /** the host's line above the couple ('' = no such line) */
  host: 'Smt. Vimlaben Vasanji Satra',
  /** “cordially invites [you | the two of you | you and your family] to grace …” — the bracket is highlighted */
  invitesBefore: 'cordially invites',
  invitesAfter: 'to grace the wedding ceremony of her granddaughter',
  /** put before each name on the main card */
  namePrefix: '',
  /** a line after the couple, before and after the highlighted guests (empty = the guests are named in the host's line) */
  closing: [] as string[],
  /** by link: /one, /two (or the plain link), /family (see guest.ts) */
  invited: { one: 'you', two: 'the two of you', family: 'you and your family' },
  /** names shown in bold maroon wherever they appear (main card, Aavkaar) */
  highlight: ['Vimlaben Vasanji Satra'],
  brideParents: 'Daughter of Mrs. Anita Ashwin Satra',
  groomParents: 'Son of Smt. Pragna Haresh Gala',
};

/** The couple in this side's order, with each one's parents line for the main card. */
export const NAMES =
  SIDE === 'bride'
    ? { first: COUPLE.bride, second: COUPLE.groom, both: `${COUPLE.bride} & ${COUPLE.groom}`, signed: `${COUPLE.bride} & ${COUPLE.groom}`, firstParents: INVITE.brideParents, secondParents: INVITE.groomParents }
    : { first: COUPLE.groom, second: COUPLE.bride, both: `${COUPLE.groom} & ${COUPLE.bride}`, signed: `${COUPLE.groom} & ${COUPLE.bride}`, firstParents: INVITE.groomParents, secondParents: INVITE.brideParents };

export const MUSIC_TITLE = 'Vela Milan Ni';

/** Buttons, labels and headings. */
export const UI = {
  lang: 'en' as 'en' | 'gu',
  digits: '0123456789',
  /** marks around each blessing, and around the quoted line in the family frame */
  blessingMark: '॥',
  quotes: ['“', '”'],
  /** the first screen */
  enter: 'Tap to Enter',
  dateLabel: 'Date :',
  speciallyFor: 'Specially for',
  /** between the names: in the sky, and on the arch card */
  weds: 'weds',
  with: 'with',
  /** after the month in “16th February 2027” */
  monthComma: '',
  journeyTitle: 'A Journey of Celebration',
  journeySub: 'Mark your calendars, we can’t wait to celebrate',
  meet: ['Meet the', 'BRIDE & GROOM'],
  glimpse: 'A little glimpse of our forever',
  familiesTitle: ['With love & respect', 'Aavkaar', 'The families who await you'],
  venueTitle: 'Looking forward to seeing you',
  openMap: 'Open in Google Maps',
  loadingMap: 'Loading the map…',
  countdownTitle: 'The countdown to forever begins',
  countUnits: ['Days', 'Hours', 'Minutes', 'Seconds'],
  dayIsHere: 'The day is here',
  nowPlaying: 'Now playing',
  songTitle: MUSIC_TITLE,
  tabTitle: 'Sakshi weds Kevin',
  /** read aloud by screen readers */
  aria: {
    ganesh: 'Shree Ganesh',
    map: 'Map to',
    divine: 'Shiv and Parvati in the Himalayas',
    temple: 'A lamp-lit temple in the mountains with Nandi',
    shivling: 'A Shivling above a waterfall',
    hands: 'Two hands reaching for each other',
    feet: 'A hand holding a flower garland at the bride’s feet',
    closing: 'Shiv and Parvati looking towards a mountain temple',
    playMusic: 'Play music',
    pauseMusic: 'Pause music',
    viewPhoto: 'View photo',
    close: 'Close',
  },
};

/** The lines in the flower frame under “Meet the Bride & Groom”. */
export const MEET: string = 'Two hearts found their way to each other, and now begins a journey of… Forever. Come laugh with us, dance with us and bless us as we take our first steps together.';

/** “Please confirm your presence”: opens WhatsApp with the reply already written. */
export const RSVP = {
  /** ✏️ the number that receives the replies, with country code and no spaces (919812345678).
   *  Empty: WhatsApp opens and the guest picks who to send it to. */
  whatsapp: '',
  title: 'Please confirm your presence',
  name: 'Full name',
  celebration: 'Which celebration?',
  all: 'All celebrations',
  people: 'No. of people',
  send: 'Send on WhatsApp',
  message: (name: string, celebration: string, people: string) => `Jai Jinendra! ${name} will be there for ${NAMES.both}’s wedding.\nCelebration: ${celebration}\nNo. of people: ${people}`,
};

/** The wedding day itself (shown in “Save the Date” and used for the countdown). */
export const WEDDING_DATE = {
  /** the moment the countdown runs to (India time) */
  iso: '2027-02-16T16:30:00+05:30',
  weekday: 'Tuesday',
  day: 16,
  suffix: 'th',
  month: 'February',
  year: 2027,
  time: '4:30 pm onwards',
};

/** The six golden cards: name, then the lines under it. */
export const CELEBRATIONS = [
  { id: 'haldi', name: 'Haldi', day: '13th Feb 2027, Saturday', place: 'Bharat Kunj, Vile Parle (East)', time: 'In the evening' },
  { id: 'samota', name: 'Samota', day: '14th Feb 2027, Sunday', place: 'Bharat Kunj, Vile Parle (East)', time: '10:00 am onwards' },
  { id: 'mehendi', name: 'Mehendi', day: '14th Feb 2027, Sunday', place: 'Bharat Kunj, Vile Parle (East)', time: '3:00 pm onwards' },
  { id: 'swagat', name: 'Jaan nu Swagat', day: '16th Feb 2027, Tuesday', place: 'Celebration Lawn, Borivali (West)', time: '4:30 pm' },
  { id: 'hastmelap', name: 'Hastmelap', day: '16th Feb 2027, Tuesday', place: 'Celebration Lawn, Borivali (West)', time: '5:15 pm' },
  { id: 'reception', name: 'Dinner & Reception', day: '16th Feb 2027, Tuesday', place: 'Celebration Lawn, Borivali (West)', time: 'Dinner 5:30 pm\nReception 8 – 10 pm' },
];

/** The families who welcome the guests, in three groups. */
export const WELCOME = {
  /** elders */
  complimentsTitle: 'With Best Compliments',
  compliments: [
    'Matushree Smt. Vimlaben Vasanji Satra (Gundala)',
    'Rekhaben Vasanji Satra',
    'Matushree Smt. Shantaben Damji Gala (Vadala)',
    'Mrs. Hina Kirti Satra (Gundala)',
    'Mrs. Pushpa Rasik Gangar (Lakhapar)',
    'Smt. Preeti Kirit Bauva (Tumbadi)',
    'Smt. Mohini Mihir Satra (Gundala)',
    'Shri Naman Ashwin Satra (Gundala)',
    'Smt. Pooja Paresh Gala (Vadala)',
    'Shri Nayana Rohit Chheda (Navavas)',
    'Mrs. Rita Naresh Sangoi (Toda)',
    'Mrs. Bharti Deepak Visaria (Mokha)',
    'Mrs. Hiral Harsh Chheda (Navavas)',
  ],
  complimentsClosing: 'and Jai Jinendra from the entire Satra & Gala families.',
  /** brothers & sisters */
  loveTitle: 'With Love',
  loveLine: 'Don’t you dare forget to come to our sister’s wedding!',
  love: ['Naman', 'Vishal', 'Mihir', 'Hinal – Amit', 'Udit', 'Khushbu', 'Jinkal', 'Kajal – Jay', 'Archita – Devendra', 'Hinal', 'Heyt', 'Raj', 'Jinay', 'Setvi'],
  /** the little ones — ✏️ add the kids’ names here (the group stays hidden while the list is empty) */
  kidsTitle: 'With Lots of Mischief',
  kidsLine: 'Mama & Masi’s wedding — we’re ready to dance!',
  kids: [] as string[],
  presence: 'Your presence is the greatest gift',
};

// Map links (full Google Maps place links — the short goo.gl ones don't open reliably)
const WEDDING_MAPS =
  'https://www.google.com/maps/place/Celebration+Lawn+Borivali/@19.2488106,72.8452875,17z/data=!3m1!4b1!4m6!3m5!1s0x3be7b11f83bb2f2f:0xf5f4c23d49c3397!8m2!3d19.2488106!4d72.8452875!16s%2Fg%2F11lnhmdzvj';
const HOME_MAPS =
  'https://www.google.com/maps/place/Bharat+Kunj/@19.0972815,72.8454265,21z/data=!4m15!1m8!4m7!1m4!2m2!1d72.8454368!2d19.0972727!4e1!1m0!3e0!3m5!1s0x3be7c90021d7c757:0xdf76ee1b955b0d3!8m2!3d19.0974288!4d72.845661!16s%2Fg%2F11zzp3zpgy';

/** The wedding venue, and the name of its button next to the map. */
export const VENUE = {
  tab: 'Wedding',
  name: 'Celebration Lawn',
  area: 'Borivali (West), Mumbai',
  address: 'Link Road, below Mandapeshwar Metro Station, Ganpat Patil Nagar, Borivali (West), Mumbai – 400103',
  note: 'Valet parking available',
  /** Live map shown on the page (Google Maps embed, no key needed) */
  embedUrl: 'https://maps.google.com/maps?q=Celebration%20Lawn%2C%20Link%20Road%2C%20Borivali%20West%2C%20Mumbai%20400103&z=16&hl=en&output=embed',
  /** Google Maps link for “Open live location” */
  mapsUrl: WEDDING_MAPS,
};

/** Haldi & Mehendi are on the terrace; Samota is inside the home. */
export const HOME_VENUE = {
  name: 'Bharat Kunj',
  label: 'Our home · Haldi & Mehendi on the terrace, Samota at home',
  address: '14/A, Bharat Kunj, Shraddhanand Road, Vile Parle (East), Mumbai – 400057',
  landmark: 'Opposite Canara Bank',
  mapsUrl: HOME_MAPS,
  /** Address search at street zoom, so the red Bharat Kunj pin and nearby roads are visible */
  embedUrl: 'https://maps.google.com/maps?q=Bharat%20Kunj%2C%20Shraddhanand%20Road%2C%20Vile%20Parle%20East%2C%20Mumbai%20400057&z=17&hl=en&output=embed',
};

/** Photos for “A little glimpse of our forever” (public/photos). The first one also fills the big gold frame. */
export const PHOTOS: { src: string; caption: string; pos: string }[] = [
  { src: '/photos/10.webp', caption: 'Mountains & us', pos: '82% 50%' },
  { src: '/photos/5.webp', caption: 'Forever starts here', pos: '50% 30%' },
  { src: '/photos/11.webp', caption: 'My favourite stop', pos: '50% 58%' },
  { src: '/photos/6.webp', caption: 'On top of the world', pos: '50% 62%' },
  { src: '/photos/12.webp', caption: 'Love in the snow', pos: '50% 88%' },
  { src: '/photos/7.webp', caption: 'Pizza, pasta & you', pos: '50% 32%' },
  { src: '/photos/8.webp', caption: 'My missing piece', pos: '50% 50%' },
  { src: '/photos/9.webp', caption: 'Lost in your eyes', pos: '50% 32%' },
];

/** Background song (an mp3 in public/): it starts on “Tap to Enter”. If the file isn't there, the music button simply doesn't appear. */
export const MUSIC = '/vela-milan-ni-5.mp3';

export const THANK_YOU: string = 'Your love, blessings & presence mean the world to us. Thank you for being a part of our forever.';
