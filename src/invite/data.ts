// All copy, dates, events, wardrobe notes, venue, and gallery captions matching the reference video (Tara & Veer).

export const COUPLE = {
  bride: 'Tara',
  brideLast: 'MEHTA',
  brideParents: 'Leena & Anand Mehta',
  groom: 'Veer',
  groomLast: 'RATHORE',
  groomParents: 'Asha & Dev Rathore',
  monogram: 'T&V',
  dateLine: '22 November 2030',
  city: 'Udaipur',
};

export const INVITE_TEXT = {
  blessingDoor: 'शुभ विवाह',
  blessingHero: '॥ श्री गणेशाय नमः ॥',
  turnPrompt: 'Turn the flower',
  skipOpening: 'Skip opening',
  scrollMessage:
    "Dear family and friends,\nJoin us by Lake Pichola for two days of music and laughter. We'd love your blessings as we take our pheras.",
  closingNote: 'With love,',
  closingSign: 'Our families',
};

export const CALENDAR = {
  month: 'November',
  year: 2030,
  /** 1 Nov 2030 is a Friday (index 5 in Su..Sa) */
  startDay: 5,
  daysInMonth: 30,
  highlightDay: 22,
  sequenceDays: [10, 18, 22],
  icsTitle: 'Tara & Veer Wedding — Udaipur',
  icsStart: '20301121T113000',
  icsEnd: '20301122T230000',
  location: 'The Oberoi Udaivilas, Udaipur, Rajasthan',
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
  icsStart: string;
  icsEnd: string;
}

export const CELEBRATIONS: CelebrationItem[] = [
  {
    id: 'mehndi',
    name: 'Mehndi',
    date: 'Thu 21 November',
    time: '11:30 am',
    venue: 'The Oberoi Udaivilas',
    tagline: 'Henna and chaat in the garden',
    curtainColor: '#1b946a',
    curtainDeep: '#0e6646',
    icon: 'mehndi',
    icsStart: '20301121T113000',
    icsEnd: '20301121T160000',
  },
  {
    id: 'sangeet',
    name: 'Sangeet',
    date: 'Thu 21 November',
    time: '7:00 pm',
    venue: 'The Oberoi Udaivilas',
    tagline: 'Our families have a dance ready for you',
    curtainColor: '#98219b',
    curtainDeep: '#611068',
    icon: 'sangeet',
    icsStart: '20301121T190000',
    icsEnd: '20301121T233000',
  },
  {
    id: 'haldi',
    name: 'Haldi',
    date: 'Fri 22 November',
    time: '9:30 am',
    venue: 'The Oberoi Udaivilas',
    tagline: 'Breakfast and marigold showers',
    curtainColor: '#d99e2c',
    curtainDeep: '#9c6b12',
    icon: 'haldi',
    icsStart: '20301122T093000',
    icsEnd: '20301122T123000',
  },
  {
    id: 'pheras',
    name: 'Pheras',
    date: 'Fri 22 November',
    time: '5:00 pm',
    venue: 'The Oberoi Udaivilas',
    tagline: 'Seven steps, then dinner by the lake',
    curtainColor: '#ce1a51',
    curtainDeep: '#8c0c34',
    icon: 'pheras',
    icsStart: '20301122T170000',
    icsEnd: '20301122T230000',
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
      title: 'In the garden',
      body: 'Think pistachio and ivory for Mehndi, marigold yellow for Haldi.',
    },
    {
      title: 'By the lake',
      body: 'Wear your favourite silk in rose or jade. The lake gets breezy after sunset.',
    },
  ],
};

export const VENUE = {
  name: 'The Oberoi Udaivilas',
  address: 'Haridasji Ki Magri, Mulla Talai,\nUdaipur, Rajasthan 313001',
  note: 'Please be at the mandap\nby 4.30 pm on Friday.',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=The+Oberoi+Udaivilas+Udaipur+Rajasthan+313001',
};

export const RSVP_COPY = {
  deadline: 'Kindly reply by 31 October 2030',
  greeting: 'Dear Tara & Veer,',
  celebrations: [
    { id: 'mehndi', label: 'Mehndi', date: '21 Nov' },
    { id: 'sangeet', label: 'Sangeet', date: '21 Nov' },
    { id: 'haldi', label: 'Haldi', date: '22 Nov' },
    { id: 'pheras', label: 'Pheras', date: '22 Nov' },
  ],
};

export const NAV_SECTIONS = [
  { id: 'invitation', label: 'Our invitation' },
  { id: 'save-the-date', label: 'Save the date' },
  { id: 'celebrations', label: 'The celebrations' },
  { id: 'moments', label: 'Little moments' },
  { id: 'wear', label: 'What to wear' },
  { id: 'venue', label: 'Meet us in Udaipur' },
  { id: 'reply', label: 'Your reply' },
];
