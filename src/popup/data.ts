// Exact copy, chapters, painted moments album, countdown target, and default blessings
// matching Video-20580.mp4 (Arjun & Kiara · 21st February 2027 · Udaipur).

export const COUPLE = {
  groom: 'Arjun',
  groomCaps: 'ARJUN',
  groomParents: 'S/O Shri Rajesh Malhotra\n& Smt. Sunita Malhotra',
  bride: 'Kiara',
  brideCaps: 'KIARA',
  brideParents: 'D/O Shri Vikram Mehta & Smt. Neha Mehta',
  coupleLine: 'Arjun & Kiara',
  dateDay: 'Sunday',
  dateNum: '21',
  dateOrd: 'st',
  dateMonth: 'February 2027',
  dateFooter: 'SUNDAY, 21 FEBRUARY 2027',
  shubhVivah: 'SHUBH VIVAH',
  venue: 'The Palace Lawns, Udaipur',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Fateh+Sagar+Udaipur+Rajasthan',
  // Target timestamp for live countdown: 21 Feb 2027 19:00 IST
  countdownIso: '2027-02-21T19:00:00+05:30',
};

export const FORMAL_SHLOKA = {
  invocation: '॥ श्री गणेशाय नमः ॥',
  verseLine1: 'वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ।',
  verseLine2: 'निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥',
  introLine1: 'With the blessings of Lord Ganesha',
  introLine2: 'we request the honour of your presence',
  introLine3: 'at the wedding celebration of',
};

export interface ChapterItem {
  num: number;
  id: 'mehndi' | 'haldi' | 'sangeet' | 'wedding';
  chapterLabel: string;
  title: string;
  dateTime: string;
  venue: string;
  tagline: string;
  mapsQuery: string;
}

export const CHAPTERS: ChapterItem[] = [
  {
    num: 1,
    id: 'mehndi',
    chapterLabel: 'CHAPTER 1',
    title: 'Mehndi',
    dateTime: '19th Feb 2027 · 4:00 PM',
    venue: 'Malhotra Residence, Fateh Sagar, Udaipur',
    tagline: 'Wear green · Henna, songs and chai',
    mapsQuery: 'https://www.google.com/maps/search/?api=1&query=Fateh+Sagar+Udaipur',
  },
  {
    num: 2,
    id: 'haldi',
    chapterLabel: 'CHAPTER 2',
    title: 'Haldi',
    dateTime: '20th Feb 2027 · 11:00 AM',
    venue: 'Malhotra Residence, Fateh Sagar, Udaipur',
    tagline: 'Wear yellow · Haldi for the bride and groom',
    mapsQuery: 'https://www.google.com/maps/search/?api=1&query=Fateh+Sagar+Udaipur',
  },
  {
    num: 3,
    id: 'sangeet',
    chapterLabel: 'CHAPTER 3',
    title: 'Sangeet',
    dateTime: '20th Feb 2027 · 7:30 PM',
    venue: 'The Lakeside Courtyard, Udaipur',
    tagline: 'Music, dance and dinner till late',
    mapsQuery: 'https://www.google.com/maps/search/?api=1&query=Lakeside+Udaipur+Rajasthan',
  },
  {
    num: 4,
    id: 'wedding',
    chapterLabel: 'CHAPTER 4',
    title: 'Wedding',
    dateTime: '21st Feb 2027 · 7:00 PM',
    venue: 'The Palace Lawns, Udaipur',
    tagline: 'Baraat, varmala and pheras · Dinner to follow',
    mapsQuery: 'https://www.google.com/maps/search/?api=1&query=City+Palace+Udaipur+Rajasthan',
  },
];

export const ALBUM_MOMENTS = [
  { id: 'embrace', caption: 'A tender embrace' },
  { id: 'promises', caption: 'Golden hour promises' },
  { id: 'steps', caption: 'On the palace steps' },
  { id: 'forever', caption: 'The beginning of forever' },
] as const;

export const DEFAULT_BLESSINGS = [
  'May you keep choosing each other.',
  'Wishing you a lifetime of laughter.',
  'May your home always be full of love and dhol beats.',
];

export const FOOTER_POEM = {
  line1: 'Come early. Stay late.',
  line2: 'Dance badly with us.',
};
