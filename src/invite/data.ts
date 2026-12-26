// All copy, dates, events, wardrobe notes, venues, and gallery captions for Sakshi & Kevin (Sakshi's side).

export const COUPLE = {
  bride: 'Sakshi',
  brideLast: 'SATRA',
  brideParents: 'Mrs. Anita Ashwin Satra',
  groom: 'Kevin',
  groomLast: 'GALA',
  groomParents: 'Smt. Pragna Haresh Gala',
  monogram: 'S&K',
  dateLine: '16 February 2027',
  city: 'Mumbai',
};

export const INVITE_TEXT = {
  blessingDoor: 'शुभ विवाह',
  blessingHero: '॥ श्री गणेशाय नमः ॥',
  turnPrompt: 'Turn the flower',
  skipOpening: 'Skip opening',
  greeting: 'Dear family and friends,',
  scrollMessage:
    'Smt. Vimlaben Vasanji Satra cordially invites you to grace the wedding ceremony of her granddaughter',
  closingNote: 'With love,',
  closingSign: 'Our families',
};

export const CALENDAR = {
  month: 'February',
  year: 2027,
  /** 1 Feb 2027 is a Monday (index 1 in Su..Sa) */
  startDay: 1,
  daysInMonth: 28,
  highlightDay: 16,
  sequenceDays: [13, 14, 16],
  icsTitle: 'Sakshi & Kevin Wedding',
  icsStart: '20270216T163000',
  icsEnd: '20270216T220000',
  location: 'Celebration Lawn, Link Road, Borivali (West), Mumbai 400103',
};

export interface CelebrationItem {
  id: string;
  name: string;
  date: string;
  time: string;
  venue: string;
  tagline: string;
  curtainColor: string;
  curtainDeep: string;
  icon: 'mehndi' | 'sangeet' | 'haldi' | 'pheras';
  /** without a time ('20270213') the event is saved as all-day */
  icsStart: string;
  /** left out where the invitation gives no ending time */
  icsEnd?: string;
}

export const CELEBRATIONS: CelebrationItem[] = [
  {
    id: 'haldi',
    name: 'Haldi',
    date: 'Sat 13 February',
    time: 'In the evening',
    venue: 'Bharat Kunj',
    tagline: 'On the terrace, Vile Parle (East)',
    curtainColor: '#d99e2c',
    curtainDeep: '#9c6b12',
    icon: 'haldi',
    icsStart: '20270213',
  },
  {
    id: 'samota',
    name: 'Samota',
    date: 'Sun 14 February',
    time: '10:00 am onwards',
    venue: 'Bharat Kunj',
    tagline: 'At our home, Vile Parle (East)',
    curtainColor: '#ce1a51',
    curtainDeep: '#8c0c34',
    icon: 'pheras',
    icsStart: '20270214T100000',
  },
  {
    id: 'mehendi',
    name: 'Mehendi',
    date: 'Sun 14 February',
    time: '3:00 pm onwards',
    venue: 'Bharat Kunj',
    tagline: 'On the terrace, Vile Parle (East)',
    curtainColor: '#1b946a',
    curtainDeep: '#0e6646',
    icon: 'mehndi',
    icsStart: '20270214T150000',
  },
  {
    id: 'swagat',
    name: 'Jaan nu Swagat',
    date: 'Tue 16 February',
    time: '4:30 pm',
    venue: 'Celebration Lawn',
    tagline: 'Borivali (West), Mumbai',
    curtainColor: '#98219b',
    curtainDeep: '#611068',
    icon: 'sangeet',
    icsStart: '20270216T163000',
  },
  {
    id: 'hastmelap',
    name: 'Hastmelap',
    date: 'Tue 16 February',
    time: '5:15 pm',
    venue: 'Celebration Lawn',
    tagline: 'Borivali (West), Mumbai',
    curtainColor: '#ce1a51',
    curtainDeep: '#8c0c34',
    icon: 'pheras',
    icsStart: '20270216T171500',
  },
  {
    id: 'reception',
    name: 'Dinner & Reception',
    date: 'Tue 16 February',
    time: '8 – 10 pm',
    venue: 'Celebration Lawn',
    tagline: 'Dinner from 5:30 pm',
    curtainColor: '#d99e2c',
    curtainDeep: '#9c6b12',
    icon: 'sangeet',
    icsStart: '20270216T173000',
    icsEnd: '20270216T220000',
  },
];

export const MOMENTS = [
  { id: 'mehndi', caption: 'His name in my mehndi', corner: 'left' as const },
  { id: 'hair', caption: 'Roses tucked into jasmine', corner: 'right' as const },
  { id: 'knot', caption: 'Our wedding knot', corner: 'left' as const },
];

export const WARDROBE = {
  swatches: [
    { name: 'Ivory', color: '#dcd7d2', sheen: '#faf9f7', height: 88 },
    { name: 'Marigold', color: '#cfa22b', sheen: '#f5dc7b', height: 88 },
    { name: 'Pistachio', color: '#c8d4cd', sheen: '#f0f5f2', height: 78 },
    { name: 'Rani Rose', color: '#b5225c', sheen: '#ea6c98', height: 64 },
    { name: 'Lake Jade', color: '#428388', sheen: '#88c5ca', height: 50 },
  ],
  notes: [
    {
      title: 'At our home',
      body: 'Think pistachio and ivory for Mehendi, marigold yellow for Haldi.',
    },
    {
      title: 'On the wedding day',
      body: 'Wear your favourite silk in rose or jade.',
    },
  ],
};

export const VENUE_CITY = 'Mumbai';

export const VENUES = [
  {
    name: 'Celebration Lawn',
    address: 'Link Road, below Mandapeshwar Metro Station,\nGanpat Patil Nagar, Borivali (West),\nMumbai 400103',
    note: 'Tuesday 16 February, 4:30 pm onwards.\nValet parking available.',
    mapsUrl:
      'https://www.google.com/maps/place/Celebration+Lawn+Borivali/@19.2488106,72.8452875,17z/data=!3m1!4b1!4m6!3m5!1s0x3be7b11f83bb2f2f:0xf5f4c23d49c3397!8m2!3d19.2488106!4d72.8452875!16s%2Fg%2F11lnhmdzvj',
  },
  {
    name: 'Bharat Kunj',
    address: '14/A, Bharat Kunj, Shraddhanand Road,\nVile Parle (East), Mumbai 400057\nOpposite Canara Bank',
    note: 'Our home. Haldi and Mehendi on the terrace,\nSamota at home.',
    mapsUrl:
      'https://www.google.com/maps/place/Bharat+Kunj/@19.0972815,72.8454265,21z/data=!4m15!1m8!4m7!1m4!2m2!1d72.8454368!2d19.0972727!4e1!1m0!3e0!3m5!1s0x3be7c90021d7c757:0xdf76ee1b955b0d3!8m2!3d19.0974288!4d72.845661!16s%2Fg%2F11zzp3zpgy',
  },
];

export const RSVP_COPY = {
  deadline: 'Please confirm your presence',
  greeting: 'Dear Sakshi & Kevin,',
  celebrations: [
    { id: 'haldi', label: 'Haldi', date: '13 Feb' },
    { id: 'samota', label: 'Samota', date: '14 Feb' },
    { id: 'mehendi', label: 'Mehendi', date: '14 Feb' },
    { id: 'swagat', label: 'Jaan nu Swagat', date: '16 Feb' },
    { id: 'hastmelap', label: 'Hastmelap', date: '16 Feb' },
    { id: 'reception', label: 'Dinner & Reception', date: '16 Feb' },
  ],
};

export const NAV_SECTIONS = [
  { id: 'invitation', label: 'Our invitation' },
  { id: 'save-the-date', label: 'Save the date' },
  { id: 'celebrations', label: 'The celebrations' },
  { id: 'moments', label: 'Little moments' },
  { id: 'wear', label: 'What to wear' },
  { id: 'venue', label: 'Meet us in Mumbai' },
  { id: 'reply', label: 'Your reply' },
];
