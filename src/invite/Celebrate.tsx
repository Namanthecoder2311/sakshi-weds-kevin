// “Save the Date” (names in a heart, date blocks, a calendar page with the 16th ringed by a hand-drawn
// heart, a live countdown, add-to-calendar) and the Honeymoon Fund boarding pass, which trolls
// would-be gifters: “Pay via UPI” → “આપની ઉપસ્થિતિ એજ સર્વશ્રેષ્ઠ ઉપહાર · Your blessings are enough!”
import { AnimatePresence, motion, useInView } from 'framer-motion';
import confetti from 'canvas-confetti';
import { useEffect, useMemo, useRef, useState } from 'react';
import { VENUE as ENGLISH_VENUE } from './config';
import { digits, useText, type Text } from './language';
import { Heading, PaperCard } from './Sections';
import { Loop, Reveal } from './smooth';

const ROSE = '#9c1f45';
const HEART = 'M100 172 C 42 128, 2 94, 2 52 C 2 22, 26 2, 54 2 C 76 2, 92 15, 100 32 C 108 15, 124 2, 146 2 C 174 2, 198 22, 198 52 C 198 94, 158 128, 100 172 Z';

/* ───────── countdown ───────── */
function useCountdown(iso: string, on: boolean) {
  const target = new Date(iso).getTime();
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!on) return; // only ticks while it is on screen
    const t = window.setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [on]);
  const left = Math.max(0, target - now);
  return {
    done: left === 0,
    parts: [
      { value: Math.floor(left / 86_400_000) },
      { value: Math.floor(left / 3_600_000) % 24 },
      { value: Math.floor(left / 60_000) % 60 },
      { value: Math.floor(left / 1000) % 60 },
    ],
  };
}

function Tick({ value }: { value: number }) {
  const { UI } = useText();
  const v = digits(String(value).padStart(2, '0'), UI);
  const [shown, setShown] = useState({ v, was: '' });
  if (shown.v !== v) setShown({ v, was: shown.v });
  return (
    <span className="relative inline-block h-[1.15em] overflow-hidden align-top">
      <span key={v} className={`block ${shown.was ? 'tick-in' : ''}`}>
        {v}
      </span>
      {shown.was && (
        <span key={`${shown.was}-out`} className="tick-out absolute inset-x-0 top-0 block" aria-hidden>
          {shown.was}
        </span>
      )}
    </span>
  );
}

/* ───────── add to calendar ───────── */
const utc = (d: Date) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
/** The address stays in English, so the guest's calendar and its map find the venue. */
function calendarLinks({ UI, WEDDING_DATE }: Text) {
  const start = new Date(WEDDING_DATE.iso);
  const end = new Date(start.getTime() + 5.5 * 3_600_000);
  const title = UI.calendarTitle;
  const where = `${ENGLISH_VENUE.name}, ${ENGLISH_VENUE.address}`;
  const details = UI.calendarNote;
  const google =
    'https://calendar.google.com/calendar/render?action=TEMPLATE' +
    `&text=${encodeURIComponent(title)}&dates=${utc(start)}/${utc(end)}` +
    `&details=${encodeURIComponent(details)}&location=${encodeURIComponent(where)}`;
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Sakshi and Kevin//EN',
    'BEGIN:VEVENT',
    `UID:sakshi-kevin-${utc(start)}@invite`,
    `DTSTAMP:${utc(new Date())}`,
    `DTSTART:${utc(start)}`,
    `DTEND:${utc(end)}`,
    `SUMMARY:${title}`,
    `LOCATION:${where.replace(/,/g, '\\,')}`,
    `DESCRIPTION:${details.replace(/,/g, '\\,')}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
  return { google, ics };
}

function downloadIcs(ics: string) {
  const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = 'sakshi-weds-kevin.ics';
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/* ───────── save the date ───────── */

function burstHearts(el: HTMLElement) {
  const r = el.getBoundingClientRect();
  const origin = { x: (r.left + r.width / 2) / innerWidth, y: (r.top + r.height / 2) / innerHeight };
  const heart = confetti.shapeFromPath({ path: HEART });
  const colors = ['#9c1f45', '#d8436e', '#f3d98e', '#c9a24a', '#ffd1dc'];
  confetti({ particleCount: 70, spread: 360, startVelocity: 32, scalar: 1.6, ticks: 140, origin, shapes: [heart], colors });
  confetti({ particleCount: 40, spread: 360, startVelocity: 22, scalar: 0.9, ticks: 120, origin, colors: ['#f3d98e', '#fff3c4'] });
}

const RISING = [
  { left: '6%', size: '1.1rem', delay: 0 },
  { left: '18%', size: '0.8rem', delay: 1.6 },
  { left: '84%', size: '1rem', delay: 0.8 },
  { left: '93%', size: '0.75rem', delay: 2.4 },
  { left: '30%', size: '0.7rem', delay: 3.1 },
  { left: '72%', size: '0.85rem', delay: 3.8 },
];
const BEAT = [1, 1.05, 1, 1.035, 1, 1].map((s, i) => ({ transform: `scale(${s})`, offset: [0, 0.12, 0.24, 0.36, 0.6, 1][i] }));
/** The heart's shape as a mask, for the sheen that sweeps over it. */
const HEART_MASK = `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-8 -8 216 190"><path d="${HEART}"/></svg>`)}")`;

function NamesHeart() {
  const { NAMES, UI } = useText();
  const [taps, setTaps] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, margin: '-60px' });
  return (
    <div ref={ref} className="relative mx-auto w-[min(80vw,340px)] pt-4 pb-2">
      {/* slow-turning golden sunburst and a rosy glow behind the heart */}
      <Loop
        className="pointer-events-none absolute top-1/2 left-1/2 aspect-square w-[min(118%,100vw)] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60 [background:repeating-conic-gradient(from_0deg,rgba(201,162,74,0.55)_0deg_3deg,transparent_3deg_12deg)] [mask-image:radial-gradient(circle,#000_22%,transparent_68%)]"
        frames={[{ transform: 'rotate(0deg)' }, { transform: 'rotate(360deg)' }]}
        ms={60000}
        ease="linear"
        aria-hidden
      />
      <div className="pointer-events-none absolute top-1/2 left-1/2 aspect-square w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(232,93,130,0.35),transparent_65%)]" aria-hidden />

      {/* little hearts floating up */}
      {RISING.map((h, i) => (
        <Loop
          as="span"
          key={i}
          className="pointer-events-none absolute bottom-[18%] text-[#d8436e]"
          style={{ left: h.left, fontSize: h.size }}
          frames={[0, 1, 2].map((k) => ({ transform: `translate(${k === 1 ? (i % 2 ? 10 : -10) : 0}px, ${-85 * k}px)`, opacity: k === 1 ? 0.9 : 0 }))}
          ms={4600}
          delay={h.delay * 1000}
          ease="linear"
          aria-hidden
        >
          ♥
        </Loop>
      ))}

      {/* the heart: tap for a shower of hearts */}
      <Loop frames={BEAT} ms={2400}>
      <button
        type="button"
        onClick={(e) => {
          burstHearts(e.currentTarget);
          setTaps((t) => t + 1);
        }}
        className="relative block w-full cursor-pointer transition-transform active:scale-95 [-webkit-tap-highlight-color:transparent]"
        aria-label={UI.aria.heart}
      >
        {/* a ripple leaves the heart on every beat */}
        <Loop
          as="span"
          className="pointer-events-none absolute inset-0 block"
          frames={[
            { transform: 'scale(1)', opacity: 0.55 },
            { transform: 'scale(1.22)', opacity: 0 },
          ]}
          ms={2400}
          ease="out"
          aria-hidden
        >
          <svg viewBox="-8 -8 216 190" className="w-full overflow-visible">
            <path d={HEART} fill="none" stroke="#d8436e" strokeWidth="2" />
          </svg>
        </Loop>

        <svg viewBox="-8 -8 216 190" className="relative w-full drop-shadow-[0_22px_34px_rgba(120,16,48,0.45)]" aria-hidden>
          <defs>
            <radialGradient id="nh-fill" cx="34%" cy="26%" r="85%">
              <stop offset="0" stopColor="#e2577f" />
              <stop offset="0.45" stopColor="#b0244f" />
              <stop offset="1" stopColor="#5e0b22" />
            </radialGradient>
            <linearGradient id="nh-gold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#fff0b8" />
              <stop offset="0.35" stopColor="#e2b85a" />
              <stop offset="0.65" stopColor="#a8761f" />
              <stop offset="1" stopColor="#f3d98e" />
            </linearGradient>
            <linearGradient id="nh-text" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#fff6d2" />
              <stop offset="0.5" stopColor="#f3d27c" />
              <stop offset="1" stopColor="#d3a043" />
            </linearGradient>
            <filter id="nh-shadow" x="-10%" y="-10%" width="120%" height="140%">
              <feDropShadow dx="0" dy="1.2" stdDeviation="0.9" floodColor="#3a0714" floodOpacity="0.75" />
            </filter>
            <mask id="nh-write-1">
              <motion.rect x="-8" y="-8" height="190" fill="#fff" initial={{ width: 0 }} animate={seen ? { width: 216 } : undefined} transition={{ duration: 1.4, delay: 0.6, ease: 'easeInOut' }} />
            </mask>
            <mask id="nh-write-2">
              <motion.rect x="-8" y="-8" height="190" fill="#fff" initial={{ width: 0 }} animate={seen ? { width: 216 } : undefined} transition={{ duration: 1.4, delay: 2.2, ease: 'easeInOut' }} />
            </mask>
          </defs>

          <path d={HEART} fill="url(#nh-fill)" />
          {/* gold frame: drawn in, then a fine dotted inner line */}
          <motion.path
            d={HEART}
            fill="none"
            stroke="url(#nh-gold)"
            strokeWidth="4.2"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={seen ? { pathLength: 1 } : undefined}
            transition={{ duration: 2, ease: 'easeInOut' }}
          />
          <path d={HEART} fill="none" stroke="#f3d98e" strokeWidth="0.9" strokeDasharray="0.6 3.2" strokeLinecap="round" opacity="0.85" transform="translate(100 90) scale(0.9) translate(-100 -90)" />

          {/* the names, written in gold */}
          <g filter="url(#nh-shadow)" fill="url(#nh-text)" textAnchor="middle" style={{ fontFamily: 'var(--font-script)' }}>
            <text x="100" y="70" fontSize="36" mask="url(#nh-write-1)">
              {NAMES.first}
            </text>
            <text x="100" y="121" fontSize="36" mask="url(#nh-write-2)">
              {NAMES.second}
            </text>
          </g>
          <motion.g initial={{ opacity: 0, scale: 0.6 }} animate={seen ? { opacity: 1, scale: 1 } : undefined} transition={{ delay: 1.9, duration: 0.6 }} style={{ transformOrigin: '100px 85px' }}>
            <line x1="62" y1="84.5" x2="82" y2="84.5" stroke="#f3d98e" strokeWidth="0.8" />
            <line x1="118" y1="84.5" x2="138" y2="84.5" stroke="#f3d98e" strokeWidth="0.8" />
            <text x="100" y="88" fontSize="9" textAnchor="middle" fill="#ffe9b0" letterSpacing={UI.lang === 'gu' ? 0 : 2.2} fontStyle="italic" fontWeight="700" style={{ fontFamily: 'var(--font-display)' }}>
              {UI.withHeart}
            </text>
          </motion.g>
          <text x="100" y="146" fontSize="8" textAnchor="middle" fill="#ffd1dc" opacity="0.9">
            ♥
          </text>
        </svg>
        {/* satin sheen sweeping across, on a layer of its own so the heart is never redrawn */}
        <span className="pointer-events-none absolute inset-0 block overflow-hidden" style={{ maskImage: HEART_MASK, WebkitMaskImage: HEART_MASK, maskSize: '100% 100%', WebkitMaskSize: '100% 100%' }} aria-hidden>
          <Loop
            as="span"
            className="block h-full w-[28%] bg-[linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,0.28),rgba(255,255,255,0))]"
            frames={[{ transform: 'translateX(-200%)' }, { transform: 'translateX(480%)' }]}
            ms={3200}
            rest={2400}
          />
        </span>
      </button>
      </Loop>

      <Loop
        as="p"
        className="gu-label relative mt-3 text-center font-sans text-[0.8rem] font-semibold tracking-[0.18em] text-[#9c1f45]/80 uppercase"
        frames={[0.45, 1, 0.45].map((opacity) => ({ opacity }))}
        ms={2400}
      >
        {UI.heartTaps[taps === 0 ? 0 : taps < 4 ? 1 : 2]}
      </Loop>
    </div>
  );
}

function DateBlocks() {
  const { UI, WEDDING_DATE } = useText();
  const [day, date, month, year] = UI.dateTiles;
  const blocks = [
    { top: day, value: WEDDING_DATE.weekday, small: true },
    { top: date, value: digits(WEDDING_DATE.day, UI), sup: WEDDING_DATE.suffix },
    { top: month, value: WEDDING_DATE.month, small: true },
    { top: year, value: digits(WEDDING_DATE.year, UI) },
  ];
  return (
    <div className="mx-auto grid w-[min(92vw,560px)] grid-cols-4 gap-2 [perspective:900px] sm:gap-3">
      {blocks.map((b, i) => (
        <motion.div
          key={b.top}
          className="relative overflow-hidden rounded-xl bg-[#fffaf2] text-center shadow-[0_14px_28px_-16px_rgba(90,40,30,0.7)] ring-1 ring-[#e3cfa6]"
          style={{ transformOrigin: 'top center' }}
          initial={{ rotateX: -95, opacity: 0 }}
          whileInView={{ rotateX: 0, opacity: 1 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ type: 'spring', stiffness: 120, damping: 14, delay: 0.15 + i * 0.18 }}
        >
          {/* tear-off calendar header with two binder rings */}
          <div className="gu-label relative bg-[linear-gradient(180deg,#a3264c,#7d1734)] py-1.5 font-display text-[0.62rem] font-bold tracking-[0.25em] text-[#f6dfa6] uppercase sm:text-[0.72rem]">
            {b.top}
            <span className="absolute top-[-3px] left-[22%] h-2.5 w-1.5 rounded-full bg-[#e9c977] shadow" />
            <span className="absolute top-[-3px] right-[22%] h-2.5 w-1.5 rounded-full bg-[#e9c977] shadow" />
          </div>
          <div className="grid h-[clamp(64px,17vw,92px)] place-items-center px-1">
            <span
              className={`font-display leading-none font-bold text-[#4a1a24] ${b.small ? 'text-[clamp(0.82rem,3.6vw,1.2rem)] tracking-wide uppercase' : 'gu-digits text-[clamp(2rem,9vw,3rem)]'}`}
            >
              {b.value}
              {b.sup && <sup className="ml-0.5 text-[0.4em] text-[#a0701f]">{b.sup}</sup>}
            </span>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

/** A printed wall-calendar page: month band, Sunday-first week, ruled boxes, the wedding day as a heart. */
function CalendarPage() {
  const { UI, WEDDING_DATE } = useText();
  const month = new Date(WEDDING_DATE.iso).getMonth();
  const year = WEDDING_DATE.year;
  const lead = new Date(year, month, 1).getDay(); // days of the previous month in the first row
  const total = new Date(year, month + 1, 0).getDate();
  const cells = Array.from({ length: Math.ceil((lead + total) / 7) * 7 }, (_, i) => {
    const d = new Date(year, month, i - lead + 1);
    return { day: d.getDate(), inMonth: d.getMonth() === month, sunday: i % 7 === 0 };
  });
  return (
    <div className="mx-auto w-[min(90vw,420px)] overflow-hidden rounded-2xl bg-[#fffaf2] text-center shadow-[0_20px_40px_-24px_rgba(90,40,30,0.7)] ring-1 ring-[#d9bd84]">
      <div className="bg-[linear-gradient(180deg,#a3264c,#7d1734)] px-4 py-3.5">
        <p className="font-display text-[1.45rem] leading-none font-bold tracking-[0.06em] text-[#fbe5a6]">
          {WEDDING_DATE.month} {digits(year, UI)}
        </p>
      </div>
      <div className="grid grid-cols-7 border-b border-[#e3cfa6] bg-[#f6e8cd] font-sans text-[0.72rem] font-semibold tracking-wide uppercase">
        {UI.week.map((d, i) => (
          <span key={d} className={`py-2 ${i === 0 ? 'text-[#b3203f]' : 'text-[#7a5420]'}`}>
            {d}
          </span>
        ))}
      </div>
      <div className="grid grid-cols-7 font-sans text-[1rem] font-medium tabular-nums">
        {cells.map((c, i) => {
          const big = c.inMonth && c.day === WEDDING_DATE.day;
          return (
            <span
              key={i}
              className={`relative grid h-[clamp(44px,12.6vw,54px)] place-items-center border-[#eddfc4] ${i % 7 < 6 ? 'border-r' : ''} ${i < cells.length - 7 ? 'border-b' : ''} ${
                big ? 'font-bold text-white' : !c.inMonth ? 'text-[#c9b79c]' : c.sunday ? 'text-[#b3203f]' : 'text-[#4a2a30]'
              }`}
            >
              {big && (
                <motion.svg
                  viewBox="-2 -2 204 178"
                  className="absolute inset-0 m-auto w-[86%]"
                  aria-hidden
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: 'spring', stiffness: 200, damping: 12, delay: 0.5 }}
                >
                  <path d={HEART} fill={ROSE} />
                </motion.svg>
              )}
              <span className={`relative ${big ? '-translate-y-[2px] text-[1.05rem]' : ''}`}>{digits(c.day, UI)}</span>
            </span>
          );
        })}
      </div>
    </div>
  );
}

function Countdown() {
  const { UI, WEDDING_DATE, WORDS } = useText();
  const ref = useRef<HTMLDivElement>(null);
  const { done, parts } = useCountdown(WEDDING_DATE.iso, useInView(ref));
  return (
    <div ref={ref}>
      {(done || UI.counting) && <p className="caps-label text-[clamp(0.62rem,2.75vw,0.75rem)]! tracking-[0.24em]! text-[#9a6c22] sm:tracking-[0.42em]!">{done ? UI.dayIsHere : UI.counting}</p>}
      <p className="gu-count mt-1 font-script text-[clamp(2rem,8.5vw,2.8rem)] leading-tight text-[#9c1f45]">{done ? UI.justMarried : WORDS.countdownTo}</p>
      {!done && (
        <div className="mx-auto mt-5 grid max-w-md grid-cols-4 gap-2 sm:gap-3">
          {parts.map((p, i) => (
            <div key={i} className="rounded-xl bg-[linear-gradient(180deg,#5a0d1e,#3a0714)] px-1 py-3 shadow-[0_12px_24px_-14px_rgba(60,8,20,0.9)] ring-1 ring-[#c9a24a]/60">
              <p className="font-display text-[clamp(1.7rem,8vw,2.5rem)] leading-none font-bold text-[#f6dfa6] tabular-nums">
                <Tick value={p.value} />
              </p>
              <p className="gu-label mt-1.5 font-sans text-[0.62rem] font-semibold tracking-[0.18em] text-[#e9c977]/85 uppercase sm:text-[0.7rem]">{UI.countUnits[i]}</p>
            </div>
          ))}
        </div>
      )}
      {!done && WORDS.countdownAfter && <p className="gu-count mt-5 font-script text-[clamp(2rem,8.5vw,2.8rem)] leading-tight text-[#9c1f45]">{WORDS.countdownAfter}</p>}
    </div>
  );
}

export function SaveTheDate() {
  const text = useText();
  const { UI, WEDDING_DATE } = text;
  const { google, ics } = useMemo(() => calendarLinks(text), [text]);
  return (
    <section>
      <Heading eyebrow={UI.saveEyebrow} title={UI.saveTitle} rose />
      <Reveal className="mt-8">
        <NamesHeart />
      </Reveal>
      <div className="mt-8">
        <DateBlocks />
      </div>
      <Reveal className="mt-4 flex justify-center">
        <p className="rounded-full bg-[#9c1f45] px-5 py-1.5 font-sans text-[0.95rem] font-semibold tracking-wide text-white shadow-[0_8px_18px_-8px_rgba(156,31,69,0.9)]">
          🕰️ {WEDDING_DATE.time}
        </p>
      </Reveal>

      <Reveal className="mt-10">
        <CalendarPage />
      </Reveal>

      <PaperCard className="mt-10">
        <Countdown />
        <div className="mt-6 flex flex-wrap justify-center gap-2.5">
          <a
            href={google}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[linear-gradient(110deg,#b8893a,#f3d98e_45%,#c99c45)] px-5 py-2.5 font-sans text-[0.9rem] font-semibold text-[#4a1a24] shadow-[0_10px_24px_-10px_rgba(140,90,20,0.8)] transition-transform active:scale-95"
          >
            <span aria-hidden>📅</span> {UI.googleCalendar}
          </a>
          <button
            onClick={() => downloadIcs(ics)}
            className="inline-flex items-center gap-2 rounded-full border border-[#c9a24a] bg-white/80 px-5 py-2.5 font-sans text-[0.9rem] font-semibold text-[#6b3a1c] transition-transform active:scale-95"
          >
            <span aria-hidden>🍎</span> {UI.appleCalendar}
          </button>
        </div>
      </PaperCard>
    </section>
  );
}

/* ───────── honeymoon fund: the boarding pass that won’t take your money ───────── */
type Stage = 'idle' | 'paying' | 'trolled' | 'stamped';

function Field({ label, value, wide = false }: { label: string; value: string; wide?: boolean }) {
  return (
    <div className={wide ? 'col-span-3' : ''}>
      <p className="gu-label font-sans text-[0.58rem] font-semibold tracking-[0.2em] text-[#a0701f] uppercase">{label}</p>
      <p className="font-display text-[0.98rem] leading-tight font-bold text-[#3a1a20] sm:text-[1.05rem]">{value}</p>
    </div>
  );
}

function Barcode() {
  const bars = [3, 1, 2, 1, 3, 2, 1, 1, 3, 1, 2, 3, 1, 2, 1, 3, 1, 1, 2];
  return (
    <div className="flex h-10 items-stretch gap-[2px]" aria-hidden>
      {bars.map((w, i) => (
        <span key={i} className="bg-[#3a1a20]" style={{ width: w }} />
      ))}
    </div>
  );
}

export function HoneymoonFund() {
  const { FUND, NAMES, UI } = useText();
  const [stage, setStage] = useState<Stage>('idle');

  const pay = () => {
    if (stage !== 'idle' && stage !== 'stamped') return;
    setStage('paying');
    window.setTimeout(() => {
      setStage('trolled');
      navigator.vibrate?.([30, 50, 30]);
      confetti({ particleCount: 70, spread: 75, startVelocity: 32, origin: { y: 0.65 }, colors: ['#9c1f45', '#f4b6c8', '#e7c977', '#fff3d6'], shapes: ['circle'], scalar: 0.9 });
    }, 1900);
  };

  return (
    <section>
      <Heading eyebrow={FUND.eyebrow} title={FUND.title} sub={FUND.sub} rose />

      <Reveal className="relative mx-auto mt-8 w-[min(92vw,560px)]">
        <motion.div
          className="relative flex overflow-hidden rounded-[1.4rem] bg-[#fffaf2] shadow-[0_30px_60px_-30px_rgba(80,30,20,0.75)] ring-1 ring-[#e3cfa6]"
          animate={stage === 'trolled' ? { x: [0, -7, 6, -4, 2, 0], rotate: [0, -0.6, 0.5, -0.3, 0] } : {}}
          transition={{ duration: 0.45 }}
        >
          {/* main ticket */}
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2 bg-[linear-gradient(110deg,#7d1734,#a3264c)] px-4 py-2.5 whitespace-nowrap text-[#f6dfa6]">
              <p className="gu-label font-display text-[0.8rem] font-bold tracking-[0.2em] uppercase">✈ {FUND.airline}</p>
              <p className="gu-label font-sans text-[0.56rem] font-semibold tracking-[0.2em] uppercase opacity-90">{FUND.pass}</p>
            </div>
            <div className="px-4 pt-3 pb-4">
              <div className="flex items-center gap-3">
                <p className="font-display text-[2rem] leading-none font-bold text-[#7d1734]">{FUND.from}</p>
                <div className="relative flex-1">
                  <div className="border-t-2 border-dashed border-[#c9a24a]" />
                  <motion.span
                    className="absolute -top-[0.8rem] -translate-x-1/2 text-[1.1rem]"
                    initial={false}
                    animate={stage === 'paying' ? { left: ['6%', '94%'] } : { left: stage === 'trolled' ? '94%' : '50%' }}
                    transition={stage === 'paying' ? { duration: 1.8, ease: 'easeInOut' } : { duration: 0.4 }}
                    aria-hidden
                  >
                    ✈️
                  </motion.span>
                </div>
                <p className="font-display text-[2rem] leading-none font-bold text-[#7d1734]">???</p>
              </div>
              <div className="gu-label mt-0.5 flex justify-between font-sans text-[0.68rem] whitespace-nowrap text-[#7a5a4a]">
                <span>{FUND.fromNote}</span>
                <span>{FUND.toNote}</span>
              </div>
              <div className="mt-3 grid grid-cols-3 gap-x-3 gap-y-2.5 text-left">
                <Field label={FUND.passengers} value={NAMES.both} wide />
                <Field label={FUND.flight[0]} value={FUND.flight[1]} />
                <Field label={FUND.seat[0]} value={FUND.seat[1]} />
                <Field label={FUND.gate[0]} value={FUND.gate[1]} />
              </div>
            </div>
          </div>
          {/* perforated stub */}
          <div className="relative flex w-[80px] shrink-0 flex-col items-center justify-between border-l-2 border-dashed border-[#e0c89a] bg-[#fbf0dc] px-2 py-4 sm:w-[112px]">
            <span className="absolute -top-3 -left-3 h-6 w-6 rounded-full bg-[#f7efe3]" />
            <span className="absolute -bottom-3 -left-3 h-6 w-6 rounded-full bg-[#f7efe3]" />
            <p className="gu-label font-sans text-[0.55rem] font-semibold tracking-[0.2em] text-[#a0701f] uppercase">{FUND.travelClass[0]}</p>
            <p className="text-center font-display text-[0.95rem] leading-tight font-bold text-[#3a1a20]">{FUND.travelClass[1]}</p>
            <Barcode />
          </div>

          {/* the rubber stamp */}
          <AnimatePresence>
            {(stage === 'trolled' || stage === 'stamped') && (
              <motion.div
                className="pointer-events-none absolute top-[30%] left-[16%] rounded-lg border-[3px] border-[#b3203f] bg-[#fffaf2]/40 px-3 py-1.5 text-center text-[#b3203f]"
                initial={{ scale: 2.6, opacity: 0, rotate: -4 }}
                animate={{ scale: 1, opacity: 0.92, rotate: -12 }}
                transition={{ type: 'spring', stiffness: 380, damping: 18 }}
              >
                <p className="gu-button font-display text-[1.25rem] leading-none font-bold tracking-[0.12em] uppercase sm:text-[1.5rem]">{FUND.stamp[0]}</p>
                <p className="gu-label mt-0.5 font-sans text-[0.55rem] font-bold tracking-[0.3em] uppercase">{FUND.stamp[1]}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* the button and its little lie */}
        <div className="mt-6 flex min-h-[3.4rem] justify-center">
          <AnimatePresence mode="wait">
            {(stage === 'idle' || stage === 'stamped') && (
              <motion.button
                key={stage}
                onClick={pay}
                className="gu-button relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-[linear-gradient(110deg,#7d1734,#a3264c)] px-8 py-3.5 font-sans text-[0.95rem] font-bold tracking-[0.18em] text-[#f6dfa6] uppercase shadow-[0_14px_30px_-12px_rgba(125,23,52,0.9)]"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="frame-shimmer pointer-events-none absolute inset-0" />
                {stage === 'idle' ? (
                  <>
                    <span aria-hidden>₹</span> {FUND.pay}
                  </>
                ) : (
                  <>{FUND.again}</>
                )}
              </motion.button>
            )}
            {(stage === 'paying' || stage === 'trolled') && (
              <motion.div key="paying" className="w-[min(80vw,300px)] text-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <p className="font-sans text-[0.9rem] font-semibold text-[#6b3a1c]">{stage === 'paying' ? FUND.opening : FUND.declined}</p>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#f1e0c6]">
                  <motion.div className="h-full rounded-full bg-[linear-gradient(90deg,#b8893a,#9c1f45)]" initial={{ width: '0%' }} animate={{ width: '96%' }} transition={{ duration: 1.8, ease: 'easeOut' }} />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Reveal>

      {/* the reveal */}
      <AnimatePresence>
        {stage === 'trolled' && (
          <motion.div
            className="fixed inset-0 z-[80] grid place-items-center bg-[#2a0610]/55 px-5 backdrop-blur-[3px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ delay: 0.55, duration: 0.35 }}
            onClick={() => setStage('stamped')}
          >
            <motion.div
              role="dialog"
              aria-label={FUND.popupTitle}
              className="relative w-[min(90vw,420px)] rounded-[1.8rem] bg-[linear-gradient(180deg,#fffdf8,#fbf0dc)] px-6 pt-8 pb-6 text-center shadow-[0_40px_80px_-30px_rgba(40,5,15,0.8)] ring-1 ring-[#d6b46a]"
              initial={{ y: 40, scale: 0.9, opacity: 0 }}
              animate={{ y: 0, scale: 1, opacity: 1 }}
              exit={{ y: 20, opacity: 0 }}
              transition={{ delay: 0.6, type: 'spring', stiffness: 220, damping: 20 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button onClick={() => setStage('stamped')} aria-label={UI.aria.close} className="absolute top-3 right-4 text-2xl leading-none text-[#7a5a4a]">
                ×
              </button>
              <motion.div className="mx-auto w-14" animate={{ scale: [1, 1.18, 1, 1.12, 1] }} transition={{ repeat: Infinity, duration: 1.6 }}>
                <svg viewBox="-6 -6 212 186" aria-hidden>
                  <path d={HEART} fill={ROSE} />
                </svg>
              </motion.div>
              <p className="gu-popup mt-1 font-script text-[2.4rem] leading-tight text-[#9c1f45]">{FUND.popupTitle}</p>
              <p className="mx-auto mt-3 max-w-xs font-serif text-[1rem] leading-relaxed font-medium text-[#4a2a30]">
                {FUND.popupText}
              </p>
              <button
                onClick={() => setStage('stamped')}
                className="gu-button mt-5 rounded-full bg-[#9c1f45] px-8 py-3 font-sans text-[0.9rem] font-bold tracking-[0.2em] text-white uppercase shadow-[0_10px_22px_-10px_rgba(156,31,69,0.9)]"
              >
                {FUND.popupButton}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
