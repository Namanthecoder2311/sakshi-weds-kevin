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
 *  (trailer, doors, main card, heart, boarding pass). 'bride' = Sakshi's side, 'groom' = Kevin's side. */
export const SIDE = 'bride' as 'bride' | 'groom';

/** Top of the main invitation: the three blessings in English (the Gujarati ones are in config.gu.ts). */
export const INVOCATIONS = ['Shree Ambe Maa', 'Shree Ganeshay Namah', 'Shree Mahaviray Namah'];
/** The blessings above the palace doors (left, centre, right): the English invitation shows English only. */
export const BLESSINGS = INVOCATIONS;

/** Movie-trailer title cards shown before the doors, then the “Play the trailer” button. */
export const TRAILER = ['A Sakshi Production', 'Starring Kevin', 'Sakshi & Kevin', 'Coming soon to your hearts'];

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

/** Layout choices for this side. The section code is shared by both folders; only these differ. */
export const LAYOUT = {
  /** “Tuesday, 16th February 2027” on the main card, under the couple */
  dateOnCard: false,
  /** order of the sections after the main card (the Honeymoon Fund and Thank You always close the page) */
  order: ['saveTheDate', 'wedding', 'venue', 'families', 'moments'] as ('saveTheDate' | 'families' | 'wedding' | 'venue' | 'moments')[],
  /** the “With love & respect · Aavkaar” heading above the family names */
  familiesHeading: true,
  /** the Haldi · Samota · Mehendi home map next to the wedding venue */
  homeMap: true,
  /** venue name and address above the map (instead of below it) */
  venueTextFirst: false,
  /** smaller gaps between the cards */
  compact: false,
};

/** Small headings that differ between the two sides. */
export const WORDS = {
  /** small line above “The Venue” heading ('' = none) */
  venueEyebrow: 'Shubh Lagna Sthal',
  venueTitle: 'The Venue',
  /** big word under “Counting every second until” */
  countdownTo: '“I do”',
  /** under the countdown ('' = none) */
  countdownAfter: '',
  /** heading above the family names */
  familiesEyebrow: 'With love & respect',
  familiesTitle: 'Aavkaar',
  familiesSub: 'The families who await you',
  /** the two maps: the hint above them, and the button for the home one */
  venueSub: 'Tap a celebration to see its map',
  homeTab: 'Haldi · Samota · Mehendi',
};

export const MUSIC_TITLE = 'Vela Milan Ni';

/** Buttons, labels and headings. */
export const UI = {
  lang: 'en' as 'en' | 'gu',
  digits: '0123456789',
  /** marks around each blessing, and around the two quoted lines in the family card */
  blessingMark: '॥',
  quotes: ['“', '”'],
  playTrailer: 'Play the trailer',
  /** circles around the play button */
  playRim: 'PLAY THE TRAILER ✦ PLAY THE TRAILER ✦' as string | string[],
  openInvitation: 'Open the invitation',
  tapSeal: 'Tap the seal',
  and: '&',
  weddingOf: 'The wedding of',
  /** between the names: under the arch, on the main card, in the heart */
  withFrame: 'with',
  withCard: 'with',
  withHeart: 'WITH',
  scrollDown: 'Scroll down',
  scrollMore: 'Scroll down for more',
  saveEyebrow: 'Mark your calendar',
  saveTitle: 'Save the Date',
  /** under the heart: before any tap, after a few, after many */
  heartTaps: ['Tap the heart ♥', 'Again! ♥', 'So much love! 💞'],
  dateTiles: ['Day', 'Date', 'Month', 'Year'],
  week: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
  /** after the month in “Tuesday, 16th February 2027” */
  monthComma: '',
  counting: 'Counting every second until',
  countUnits: ['Days', 'Hours', 'Minutes', 'Seconds'],
  googleCalendar: 'Google Calendar',
  appleCalendar: 'Apple / Outlook',
  weddingDay: 'The Wedding Day',
  directions: 'Get directions',
  loadingMap: 'Loading the map…',
  skipIntro: 'Skip intro',
  nowPlaying: 'Now playing',
  songTitle: MUSIC_TITLE,
  dayIsHere: 'The day is here',
  justMarried: 'Just Married! 💍',
  speciallyFor: 'Specially for',
  dear: (name: string) => `Dear ${name},`,
  thankYou: 'Thank You',
  /** the entry saved to the guest's calendar */
  calendarTitle: `${NAMES.first} weds ${NAMES.second}`,
  calendarNote: 'Jaan Swagat at 4:30 pm. With love, the Satra & Gala families.',
  tabTitle: 'Sakshi weds Kevin',
  /** read aloud by screen readers */
  aria: {
    ganesh: 'Shree Ganesh',
    heart: `${NAMES.first} with ${NAMES.second}: tap for hearts`,
    map: 'Map to',
    weddingMap: 'Wedding',
    logo: 'Sakshi and Kevin monogram',
    seal: 'Sakshi and Kevin seal',
    painting: `${NAMES.first} and ${NAMES.second} on the palace terrace`,
    playMusic: 'Play music',
    pauseMusic: 'Pause music',
    viewPhoto: 'View photo',
    showPhoto: 'Show photo',
    goToPhoto: 'Go to photo',
    previousPhoto: 'Previous photo',
    nextPhoto: 'Next photo',
    close: 'Close',
  },
};

/** The photo section. */
export const MOMENTS = {
  eyebrow: 'Captured moments',
  title: 'Our Moments',
  sub: 'Swipe through our story · tap a photo to see it bigger',
};

/** The honeymoon fund: heading, boarding pass, button and its little joke. */
export const FUND = {
  eyebrow: 'Gifts & blessings',
  title: 'Honeymoon Funds',
  sub: 'Help us fly off as Mr & Mrs',
  airline: 'SK Airways',
  pass: 'Boarding pass',
  from: 'MUM',
  fromNote: 'Mumbai',
  toNote: 'Somewhere dreamy 🌴',
  passengers: 'Passengers',
  flight: ['Flight', 'SK 1602'],
  seat: ['Seat', 'Together'],
  gate: ['Gate', 'Forever'],
  travelClass: ['Class', 'First Love'],
  stamp: ['Blessings only', 'No gifts please'],
  pay: 'Pay via UPI',
  again: 'Try again 😏',
  opening: 'Opening your UPI app…',
  declined: 'Payment declined 😌',
  /** the pop-up: the big line, the text, the button */
  popupTitle: 'Your blessings are enough!',
  popupText: 'Your love and presence are the only gift we truly need as we begin our journey together. Keep your UPI PIN safe 😉',
  popupButton: 'Aww, okay ❤️',
};

/** The wish lanterns at the very end. */
export const LANTERN = {
  release: 'Release a wish lantern',
  releaseAgain: 'Release another lantern',
  onTheWay: `Your blessings are on their way to ${NAMES.both}`,
  from: (guest: string) => (guest ? `From ${guest}` : 'With love'),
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

/** Wedding-day programme (times only — the date stays hidden). */
export const WEDDING_DAY = [
  { icon: '🎺', name: 'Jaan nu Swagat', meaning: 'Welcoming the groom’s procession', time: '4:30 pm' },
  { icon: '💞', name: 'Hastmelap', meaning: 'The sacred joining of hands', time: '5:15 pm' },
  { icon: '🍽️', name: 'Dinner', meaning: 'Dinner with love', time: '5:30 pm' },
  { icon: '✨', name: 'Reception', meaning: 'An evening of blessings', time: '8 – 10 pm' },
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
  /** a second column of elders (right-hand side); empty = one flowing list */
  complimentsRight: [] as string[],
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

export type EventItem = {
  id: 'haldi' | 'samota' | 'mehendi' | 'wedding';
  name: string;
  hindi: string;
  day: string; // shown instead of a date (the dates stay secret)
  time: string;
  place: string;
  mapsUrl?: string;
  line: string;
  dress: string;
  swatches: string[];
  accent: string;
};

// Map links (full Google Maps place links — the short goo.gl ones don't open reliably)
const WEDDING_MAPS =
  'https://www.google.com/maps/place/Celebration+Lawn+Borivali/@19.2488106,72.8452875,17z/data=!3m1!4b1!4m6!3m5!1s0x3be7b11f83bb2f2f:0xf5f4c23d49c3397!8m2!3d19.2488106!4d72.8452875!16s%2Fg%2F11lnhmdzvj';
const HOME_MAPS =
  'https://www.google.com/maps/place/Bharat+Kunj/@19.0972815,72.8454265,21z/data=!4m15!1m8!4m7!1m4!2m2!1d72.8454368!2d19.0972727!4e1!1m0!3e0!3m5!1s0x3be7c90021d7c757:0xdf76ee1b955b0d3!8m2!3d19.0974288!4d72.845661!16s%2Fg%2F11zzp3zpgy';

// ✏️ times & places
export const EVENTS: EventItem[] = [
  {
    id: 'haldi',
    name: 'Haldi',
    hindi: 'हल्दी',
    day: 'Day One',
    time: 'Evening',
    place: 'On the terrace, Bharat Kunj, Vile Parle (East)',
    mapsUrl: HOME_MAPS,
    line: 'An evening bathed in turmeric, laughter & golden light.',
    dress: 'Sunshine Yellow · florals & soft pastels',
    swatches: ['#F2C230', '#F7DA6A', '#FBF3D9'],
    accent: '#D9A11A',
  },
  {
    id: 'samota',
    name: 'Samota',
    hindi: 'समोटा',
    day: 'Day Two',
    time: '10:00 am onwards',
    place: 'At our home, Bharat Kunj, Vile Parle (East)',
    mapsUrl: HOME_MAPS,
    line: 'A morning of blessings, rituals & family love.',
    dress: 'Marigold & Rani Pink · traditional festive wear',
    swatches: ['#E8822A', '#D6336C', '#FBE3C8'],
    accent: '#D9622B',
  },
  {
    id: 'mehendi',
    name: 'Mehendi',
    hindi: 'मेहंदी',
    day: 'Day Two',
    time: '3:00 pm onwards',
    place: 'On the terrace, Bharat Kunj, Vile Parle (East)',
    mapsUrl: HOME_MAPS,
    line: 'Henna, music and a thousand quiet wishes.',
    dress: 'Olive & Blush · pastel hues, light embroidery',
    swatches: ['#7D8B45', '#E8A8A0', '#F3E6D6'],
    accent: '#6E8A3C',
  },
  {
    id: 'wedding',
    name: 'Wedding',
    hindi: 'विवाह',
    day: 'The Big Day',
    time: '4:30 pm onwards',
    place: 'Celebration Lawn, Borivali (West)',
    mapsUrl: WEDDING_MAPS,
    line: 'The vow that begins our forever.',
    dress: 'Ivory, Red & Emerald · royal silks, heavy gold',
    swatches: ['#9E2B3A', '#F3E6CC', '#3E7B5B'],
    accent: '#9E2B3A',
  },
];

export const VENUE = {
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

/** Photos for the “Our Moments” gallery (public/photos). ✏️ captions are editable. */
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

/** Background song (an mp3 in public/) — it starts on the click of the trailer's play button.
 *  If the file isn't there, the music button simply doesn't appear. */
/** The starting tune under the trailer's title cards (fades out when the play button is pressed). */
export const INTRO_TUNE = '/intro.mp3';
export const MUSIC = '/vela-milan-ni-5.mp3';

/** Paintings made with ChatGPT / Gemini (see ART_PROMPTS.md). Missing files fall back gracefully. */
export const ART = {
  cover: '/art/cover.webp',
  haldi: '/art/haldi.webp',
  samota: '/art/samota.webp',
  mehendi: '/art/mehendi.webp',
  wedding: '/art/wedding.webp',
  ganesh: '/art/ganesh.webp',
};

export const THANK_YOU: string = 'Your love, blessings & presence mean the world to us. Thank you for being a part of our forever.';
