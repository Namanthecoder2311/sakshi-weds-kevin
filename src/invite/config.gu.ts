// ─────────────────────────────────────────────────────────────
//  THE GUJARATI INVITATION: its own copy of all the words.
//  Changing anything here never changes the English (config.ts).
//  Everything a guest can see has to be in Gujarati here.
// ─────────────────────────────────────────────────────────────
import { COUPLE as ENGLISH_COUPLE, HOME_VENUE as HOME, PHOTOS as PICTURES, RSVP as REPLY, SIDE, VENUE as PLACE } from './config';

export const COUPLE = { ...ENGLISH_COUPLE, bride: 'સાક્ષી', groom: 'કેવિન' };

/** The three blessings at the top of the main card. */
export const INVOCATIONS = ['શ્રી અંબે મા', 'શ્રી ગણેશાય નમઃ', 'શ્રી મહાવીરાય નમઃ'];

/** The main invitation text. */
export const INVITE = {
  quote: ['“બે દિલ એકબીજાને મળી ગયાં,', 'અને હવે શરૂ થઈ રહી છે એક સફર… અનંત સાથની!”'],
  /** the host and “her granddaughter”; the guests are named in the closing line */
  host: 'શ્રીમતી વિમળાબેન વસનજી સતરા',
  invitesBefore: '',
  invitesAfter: 'તેમની પૌત્રી',
  namePrefix: 'ચિ. ',
  /** before and after the highlighted guests */
  closing: ['ના શુભ લગ્ન પ્રસંગે', 'પધારી નવદંપતીને આશીર્વાદ આપવા હાર્દિક આમંત્રણ આપે છે.'],
  /** by link: /one, /two (and the plain link), /family */
  invited: { one: 'આપશ્રી', two: 'બે જણ', family: 'સહકુટુંબ' },
  highlight: ['વિમળાબેન વસનજી સતરા'],
  brideParents: 'શ્રી અશ્વિન વસનજી સતરા તથા શ્રીમતી અનિતા અશ્વિન સતરા ની સુપુત્રી',
  groomParents: 'સ્વ. હરેશ ચાંપશી ગાલા તથા શ્રીમતી પ્રજ્ઞા હરેશ ગાલા ના સુપુત્ર',
};

/** The couple in this side’s order, with each one’s parents line.
 *  `both` is for the boarding pass, `signed` for the Thank You card. */
export const NAMES =
  SIDE === 'bride'
    ? { first: COUPLE.bride, second: COUPLE.groom, both: 'સાક્ષી અને કેવિન', signed: 'સાક્ષી ❤️ કેવિન', firstParents: INVITE.brideParents, secondParents: INVITE.groomParents }
    : { first: COUPLE.groom, second: COUPLE.bride, both: 'કેવિન અને સાક્ષી', signed: 'કેવિન ❤️ સાક્ષી', firstParents: INVITE.groomParents, secondParents: INVITE.brideParents };

/** Buttons, labels and headings (what each one is for: see UI in config.ts). */
export const UI = {
  lang: 'gu' as 'en' | 'gu',
  digits: '૦૧૨૩૪૫૬૭૮૯',
  blessingMark: '॥',
  quotes: ['', ''],
  enter: 'પ્રવેશ માટે ટૅપ કરો',
  dateLabel: 'તારીખ :',
  speciallyFor: 'ખાસ આપના માટે',
  weds: 'સાથે',
  with: 'સાથે',
  monthComma: ',',
  journeyTitle: 'ઉજવણીની સફર',
  journeySub: 'તારીખ યાદ રાખજો… અમારો ખાસ દિવસ આવી રહ્યો છે!',
  meet: ['મળો', 'વર-વધૂને'],
  glimpse: 'અમારી યાદગાર પળો',
  familiesTitle: ['પ્રેમ અને આદર સાથે', 'આવકાર', 'આપની રાહ જોતા પરિવારો'],
  venueTitle: 'આપના આગમનની પ્રતીક્ષામાં',
  openMap: 'રસ્તો જુઓ',
  loadingMap: 'નકશો ખૂલી રહ્યો છે…',
  countdownTitle: 'હવે બસ દરેક પળની રાહ છે!',
  countUnits: ['દિવસ', 'કલાક', 'મિનિટ', 'સેકન્ડ'],
  dayIsHere: 'એ શુભ દિવસ આવી ગયો',
  nowPlaying: 'હાલ વાગી રહ્યું છે',
  songTitle: 'વેળા મિલનની',
  tabTitle: 'સાક્ષી અને કેવિનના શુભ લગ્ન',
  aria: {
    ganesh: 'શ્રી ગણેશ',
    map: 'નકશો:',
    divine: 'હિમાલયમાં શિવ અને પાર્વતી',
    temple: 'પહાડોમાં દીવાથી ઝળહળતું મંદિર અને નંદી',
    shivling: 'ધોધની ઉપર શિવલિંગ',
    hands: 'એકબીજા તરફ લંબાતા બે હાથ',
    feet: 'કન્યાના ચરણ પાસે ફૂલમાળા લઈને એક હાથ',
    closing: 'પહાડી મંદિર તરફ જોતાં શિવ અને પાર્વતી',
    playMusic: 'સંગીત ચાલુ કરો',
    pauseMusic: 'સંગીત બંધ કરો',
    viewPhoto: 'ફોટો મોટો જુઓ',
    close: 'બંધ કરો',
  },
};

/** The lines in the flower frame. */
export const MEET: string = 'બે દિલ એકબીજાને મળી ગયાં, અને હવે શરૂ થઈ રહી છે એક સફર… અનંત સાથની! અમારી સાથે હસવા, નાચવા અને અમને આશીર્વાદ આપવા જરૂર પધારજો.';

/** The reply by WhatsApp. The number itself is in config.ts. */
export const RSVP = {
  whatsapp: REPLY.whatsapp,
  title: 'કૃપા કરી આપની હાજરી જણાવશો',
  name: 'પૂરું નામ',
  celebration: 'કયો પ્રસંગ?',
  all: 'બધા પ્રસંગ',
  people: 'કેટલા જણ',
  send: 'વૉટ્સઍપ પર મોકલો',
  message: (name: string, celebration: string, people: string) => `જય જિનેન્દ્ર! સાક્ષી અને કેવિનના લગ્નમાં ${name} જરૂર પધારશે.\nપ્રસંગ: ${celebration}\nકેટલા જણ: ${people}`,
};

/** The wedding day (Save the Date, main card). */
export const WEDDING_DATE = {
  /** the moment the countdown runs to (India time) */
  iso: '2027-02-16T16:30:00+05:30',
  weekday: 'મંગળવાર',
  day: 16,
  suffix: '',
  month: 'ફેબ્રુઆરી',
  year: 2027,
  time: 'સાંજે ૪:૩૦ વાગ્યાથી',
};

/** The six golden cards. */
const HOME_PLACE = 'ભરત કુંજ, વિલે પાર્લે (પૂર્વ)';
const LAWN = 'સેલિબ્રેશન લૉન, બોરીવલી (પશ્ચિમ)';
export const CELEBRATIONS = [
  { id: 'haldi', name: 'હલદી', day: '૧૩ ફેબ્રુઆરી ૨૦૨૭, શનિવાર', place: HOME_PLACE, time: 'સાંજે' },
  { id: 'samota', name: 'સમોટા', day: '૧૪ ફેબ્રુઆરી ૨૦૨૭, રવિવાર', place: HOME_PLACE, time: 'સવારે ૧૦:૦૦ વાગ્યાથી' },
  { id: 'mehendi', name: 'મહેંદી', day: '૧૪ ફેબ્રુઆરી ૨૦૨૭, રવિવાર', place: HOME_PLACE, time: 'બપોરે ૩:૦૦ વાગ્યાથી' },
  { id: 'swagat', name: 'જાનનું સ્વાગત', day: '૧૬ ફેબ્રુઆરી ૨૦૨૭, મંગળવાર', place: LAWN, time: 'બપોરે ૪:૩૦ કલાકે' },
  { id: 'hastmelap', name: 'હસ્તમેળાપ', day: '૧૬ ફેબ્રુઆરી ૨૦૨૭, મંગળવાર', place: LAWN, time: 'બપોરે ૫:૧૫ કલાકે' },
  { id: 'reception', name: 'પ્રીતિ ભોજન અને આશિષ સંધ્યા', day: '૧૬ ફેબ્રુઆરી ૨૦૨૭, મંગળવાર', place: LAWN, time: 'ભોજન ૫:૩૦ કલાકે\nઆશિષ સંધ્યા ૮:૦૦ થી ૧૦:૦૦' },
];

/** The families who welcome the guests. */
export const WELCOME = {
  /** elders */
  complimentsTitle: 'સ્વાગતનું સૌભાગ્ય ઝંખતા',
  compliments: [
    'માતૃશ્રી શ્રીમતી વિમળાબેન વસનજી સતરા (ગુંદાલા)',
    'રેખાબેન વસનજી સતરા',
    'માતૃશ્રી શ્રીમતી શાંતાબેન દામજી ગાલા (વડાલા)',
    'અ.સૌ હિના કીર્તિ સતરા (ગુંદાલા)',
    'અ.સૌ પુષ્પા રસિક ગંગર (લાખાપર)',
    'શ્રીમતી પ્રીતિ કિરીટ બૌવા (તુંબડી)',
    'શ્રીમતી મોહિની મિહિર સતરા (ગુંદાલા)',
    'શ્રી નમન અશ્વિન સતરા (ગુંદાલા)',
    'શ્રીમતી પૂજા પરેશ ગાલા (વડાલા)',
    'શ્રી નયના રોહિત છેડા (નવાવાસ)',
    'અ.સૌ રીટા નરેશ સાંગોઈ (ટોડા)',
    'અ.સૌ ભારતી દીપક વિસરિયા (મોખા)',
    'અ.સૌ હિરલ હર્ષ છેડા (નવાવાસ)',
  ],
  complimentsClosing: 'અને સમગ્ર સતરા તથા ગાલા પરિવાર તરફથી જય જિનેન્દ્ર.',
  /** brothers & sisters */
  loveTitle: 'ખૂબ પ્રેમ સાથે',
  loveLine: 'અમારી બહેનના લગ્નમાં આવવાનું ભૂલતા નહીં હોં!',
  love: ['નમન', 'વિશાલ', 'મિહિર', 'હિનલ – અમિત', 'ઉદિત', 'ખુશ્બુ', 'જિંકલ', 'કાજલ – જય', 'અર્ચિતા – દેવેન્દ્ર', 'હિનલ', 'હેત', 'રાજ', 'જિનય', 'સેતવી'],
  /** the little ones — ✏️ add the kids’ names here (the group stays hidden while the list is empty) */
  kidsTitle: 'ખૂબ બધી મસ્તી સાથે',
  kidsLine: 'મામા અને માસીના લગ્ન છે, અમે નાચવા તૈયાર છીએ!',
  kids: [] as string[],
  presence: 'સ્વીકાર માત્ર આશીર્વાદ',
};

/** The wedding venue. The map itself is the same as in the English invitation. */
export const VENUE = {
  ...PLACE,
  tab: 'લગ્ન',
  embedUrl: PLACE.embedUrl.replace('hl=en', 'hl=gu'),
  name: 'સેલિબ્રેશન લૉન',
  address: 'લિંક રોડ, મંડપેશ્વર મેટ્રો સ્ટેશનની નીચે, ગણપત પાટીલ નગર, બોરીવલી (પશ્ચિમ), મુંબઈ – ૪૦૦૧૦૩.',
  note: 'વેલેટ પાર્કિંગની સુવિધા રાખવામાં આવી છે.',
};

/** The home venue. */
export const HOME_VENUE = {
  ...HOME,
  embedUrl: HOME.embedUrl.replace('hl=en', 'hl=gu'),
  name: 'ભરત કુંજ',
  label: 'અમારું ઘર · હલદી અને મહેંદી અગાશી પર, સમોટા ઘરે',
  address: '૧૪/એ, ભરત કુંજ, શ્રદ્ધાનંદ રોડ, વિલે પાર્લે (પૂર્વ), મુંબઈ – ૪૦૦૦૫૭',
  landmark: 'કેનેરા બેંકની સામે',
};

/** The words on each photo. The photos and their order come from config.ts. */
const CAPTIONS: Record<string, string> = {
  '/photos/10.webp': 'પહાડો અને અમે',
  '/photos/5.webp': 'જન્મોજનમનો સાથ',
  '/photos/11.webp': 'મારું મનપસંદ સ્થળ',
  '/photos/6.webp': 'દુનિયાની ટોચ પર',
  '/photos/12.webp': 'બરફમાં ખીલ્યો પ્રેમ',
  '/photos/7.webp': 'પિઝા, પાસ્તા અને તું',
  '/photos/8.webp': 'તારા વિના અધૂરું',
  '/photos/9.webp': 'તારી આંખોની દુનિયા',
};
export const PHOTOS = PICTURES.map((p) => ({ ...p, caption: CAPTIONS[p.src] ?? p.caption }));

/** The closing thank you. */
export const THANK_YOU = 'તમારા પ્રેમ, આશીર્વાદ અને હાજરી અમારા માટે ખૂબ જ કિંમતી છે. અમારી આ નવી સફરનો ભાગ બનવા બદલ દિલથી આભાર!';
