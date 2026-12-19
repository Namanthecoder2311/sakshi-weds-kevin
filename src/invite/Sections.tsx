// The scrolling invitation (reel-1 style), using the painted artwork.
import { motion, useScroll, useTransform } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { ART, HOME_VENUE, INVITE, INVOCATIONS, LAYOUT, WORDS, NAMES, THANK_YOU, VENUE, WEDDING_DATE, WEDDING_DAY, WELCOME } from './config';
import { Flourish, WaxSeal } from './ornaments';
import { CoverPainting, SoftPainting } from './opening';
import { Reveal, whenNearAndStill } from './smooth';
import { FAMILY_INVITE, GUEST } from './guest';
import { LanternButton, WishLanterns, useLanterns } from './Lanterns';

/* ───────── shared bits ───────── */
export function Heading({ eyebrow, title, sub, rose = false }: { eyebrow: string; title: string; sub?: string; rose?: boolean }) {
  return (
    <Reveal className="px-6 text-center">
      {eyebrow && <p className="caps-label text-[#8c6a3a]">{eyebrow}</p>}
      <h2 className={`mt-1 font-script text-[clamp(2.5rem,10.5vw,3.8rem)] leading-[1.12] ${rose ? 'title-rose text-[#9c1f45]' : 'text-[#4a2230]'}`}>{title}</h2>
      {sub && <p className="mt-1 font-serif font-medium text-[1.02rem] text-[#5f4045] italic [text-wrap:balance]">{sub}</p>}
    </Reveal>
  );
}

function Divider() {
  return (
    <Reveal className={`${LAYOUT.compact ? 'my-7' : 'my-16'} flex justify-center`}>
      <Flourish className="w-56" />
    </Reveal>
  );
}

/* ───────── printed-card styling (ivory paper, gold double border, corner ornaments) ───────── */
function Corner({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 44 44" className={`pointer-events-none absolute w-9 sm:w-11 ${className}`} aria-hidden>
      <path d="M3 41 V12 Q3 3 12 3 H41" fill="none" stroke="#c9a24a" strokeWidth="1.3" />
      <path d="M8.5 33 V15 Q8.5 8.5 15 8.5 H33" fill="none" stroke="#c9a24a" strokeWidth="0.8" opacity="0.7" />
      <path d="M14 14 q5 -1 6 4 q-5 1 -6 -4z" fill="#d9b25e" />
      <circle cx="14" cy="14" r="1.8" fill="#9c1f45" />
    </svg>
  );
}

export function PaperCard({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <Reveal className={`mx-auto w-[min(94vw,740px)] ${className}`}>
      <div className="rounded-[1.75rem] bg-[linear-gradient(180deg,#fffdf8,#fbf2e2)] p-1.5 shadow-[0_30px_70px_-35px_rgba(90,45,25,0.55)] ring-1 ring-[#e3cfa6] sm:p-2">
        <div className="relative rounded-[1.4rem] border border-[#d6b46a] px-4 py-8 text-center sm:px-10 sm:py-11">
          <Corner className="top-1.5 left-1.5" />
          <Corner className="top-1.5 right-1.5 -scale-x-100" />
          <Corner className="bottom-1.5 left-1.5 -scale-y-100" />
          <Corner className="right-1.5 bottom-1.5 -scale-100" />
          {children}
        </div>
      </div>
    </Reveal>
  );
}

function TitleBar({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`mx-auto w-fit rounded-md bg-[#f1e0c6] px-5 py-1.5 font-display text-[1rem] font-bold text-[#4a2a22] shadow-[0_6px_14px_-10px_rgba(90,50,30,0.6)] sm:px-8 sm:text-[1.15rem] ${className}`}>
      {children}
    </p>
  );
}

function SmallFlourish() {
  return (
    <div className="my-6 flex items-center justify-center gap-3 text-[#c9a24a]" aria-hidden>
      <span className="h-px w-16 bg-gradient-to-r from-transparent to-[#c9a24a]" />
      <span className="text-sm">✦</span>
      <span className="h-px w-16 bg-gradient-to-l from-transparent to-[#c9a24a]" />
    </div>
  );
}

/** Names guests should notice first: shown in bold maroon wherever they appear. */
const HIGHLIGHT = INVITE.highlight;
function Highlighted({ text }: { text: string }) {
  const name = HIGHLIGHT.find((h) => text.includes(h));
  if (!name) return <>{text}</>;
  const [before, after] = text.split(name);
  return (
    <>
      {before}
      <b className="text-[1.08em] font-bold whitespace-nowrap text-[#9c1f45]">{name}</b>
      {after}
    </>
  );
}

/* ───────── the main invitation (from the hand-written draft) ───────── */
function Parents({ children }: { children: string }) {
  return <p className="mt-1 font-serif text-[0.98rem] font-semibold text-[#5a3940] italic [text-wrap:balance] sm:text-[1.05rem]">({children})</p>;
}

export function Families() {
  return (
    <section>
      <PaperCard>
        {/* Shree Ganesh */}
        <div className="relative mx-auto mb-4 w-fit">
          <div className="absolute inset-[-18%] rounded-full bg-[radial-gradient(closest-side,rgba(243,210,130,0.55),rgba(243,210,130,0))]" aria-hidden />
          <motion.img
            src={ART.ganesh}
            alt="Shree Ganesh"
            className="relative w-[clamp(96px,28vw,128px)] drop-shadow-[0_8px_12px_rgba(120,70,20,0.25)]"
            initial={{ opacity: 0, scale: 0.85, y: 10 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.2, 0.7, 0.2, 1] }}
          />
        </div>
        {/* the three blessings */}
        <div className="flex flex-col items-center gap-1">
          {INVOCATIONS.map((t) => (
            <p key={t} className="font-display text-[0.98rem] leading-tight font-bold whitespace-nowrap text-[#8e2440] sm:text-[1.06rem]">
              ॥ {t} ॥
            </p>
          ))}
        </div>

        <p className="mx-auto mt-7 max-w-md font-display text-[1.3rem] leading-snug font-semibold text-[#9c1f45] italic sm:text-[1.6rem]">
          {INVITE.quote.map((l) => (
            <span key={l} className="block [text-wrap:balance]">
              {l}
            </span>
          ))}
        </p>

        <SmallFlourish />

        <p className="mx-auto max-w-lg font-serif text-[1.05rem] leading-relaxed font-medium text-[#3f2a2e] sm:text-[1.12rem]">
          <b className="text-[1.08em] font-bold text-[#9c1f45]">{INVITE.host}</b> {INVITE.invitesBefore}{' '}
          <mark className="relative rounded-md bg-[linear-gradient(transparent_55%,rgba(233,195,90,0.55)_55%)] px-1 font-bold whitespace-nowrap text-[#9c1f45]">
            {FAMILY_INVITE ? INVITE.family : INVITE.twoOfYou}
          </mark>{' '}
          {INVITE.invitesAfter}
        </p>

        <div className="mt-6">
          <p className="font-script text-[clamp(3rem,13vw,3.8rem)] leading-none text-[#9c1f45]">{NAMES.first}</p>
          <Parents>{NAMES.firstParents}</Parents>
        </div>
        <p className="my-4 font-display text-[1.3rem] font-semibold tracking-wide text-[#a0701f] italic">with</p>
        <div>
          <p className="font-script text-[clamp(3rem,13vw,3.8rem)] leading-none text-[#9c1f45]">{NAMES.second}</p>
          <Parents>{NAMES.secondParents}</Parents>
        </div>
        {LAYOUT.dateOnCard && (
          <div className="mx-auto mt-7 flex w-fit items-center gap-2 text-[#a0701f] sm:gap-3">
            <span className="h-px w-5 bg-gradient-to-r from-transparent to-[#c9a24a] sm:w-14" aria-hidden />
            <p className="font-display text-[clamp(1rem,4.6vw,1.15rem)] font-bold whitespace-nowrap text-[#7d1734] sm:text-[1.35rem] sm:tracking-wide">
              {WEDDING_DATE.weekday}, {WEDDING_DATE.day}
              <sup className="text-[0.6em]">{WEDDING_DATE.suffix}</sup> {WEDDING_DATE.month} {WEDDING_DATE.year}
            </p>
            <span className="h-px w-5 bg-gradient-to-l from-transparent to-[#c9a24a] sm:w-14" aria-hidden />
          </div>
        )}
        {!FAMILY_INVITE && (
          <p className="mx-auto mt-8 w-fit rounded-full border border-[#d6b46a] bg-[#fbf0dc]/80 px-4 py-2 font-display text-[clamp(0.82rem,3.75vw,0.98rem)] font-bold text-[#7a3a2a] italic sm:px-5 sm:tracking-wide">
            ✦ {INVITE.twoGuestsNote} ✦
          </p>
        )}
      </PaperCard>
    </section>
  );
}

/* ───────── wedding-day programme: Jaan Swagat and the four timings ───────── */
export function WeddingDay() {
  return (
    <section>
      <Heading eyebrow="" title="The Wedding Day" rose />
      <PaperCard className="mt-8">
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
          {WEDDING_DAY.map((e, i) => (
            <motion.div
              key={e.name}
              className="flex flex-col items-center justify-between rounded-2xl bg-[#fbf0dc]/80 px-2 py-4 ring-1 ring-[#ead6ae]"
              initial={{ opacity: 0, y: 16, scale: 0.94 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.12 }}
            >
              <span className="text-2xl" aria-hidden>{e.icon}</span>
              <p className="mt-1 font-script text-[1.8rem] leading-[1.05] text-[#4a2230]">{e.name}</p>
              {e.meaning && <p className="mt-1 font-serif font-medium text-[0.84rem] leading-snug text-[#5f4045] italic">{e.meaning}</p>}
              <p className="mt-2.5 rounded-full bg-[#9c1f45] px-3 py-1 font-sans text-[0.85rem] font-semibold text-white shadow-[0_6px_14px_-8px_rgba(156,31,69,0.9)]">{e.time}</p>
            </motion.div>
          ))}
        </div>

      </PaperCard>
    </section>
  );
}

/* ───────── family who welcome you: elders, brothers & sisters, kids ───────── */
function NameChips({ names, tone }: { names: string[]; tone: 'rose' | 'gold' }) {
  return (
    <div className="mt-4 flex flex-wrap justify-center gap-2">
      {names.map((k, i) => (
        <motion.span
          key={`${k}-${i}`}
          className={`rounded-full border px-3 py-1 font-sans text-[0.92rem] ${tone === 'rose' ? 'border-[#ecc9d3] bg-[#fdf1f4] text-[#7c2a40]' : 'border-[#ead6ae] bg-[#fbf0dc] text-[#6b3a1c]'}`}
          initial={{ opacity: 0, scale: 0.6, y: 10 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: 'spring', stiffness: 260, damping: 15, delay: 0.15 + i * 0.05 }}
        >
          {k}
        </motion.span>
      ))}
    </div>
  );
}

export function Welcome() {
  return (
    <section>
      {LAYOUT.familiesHeading && <Heading eyebrow="With love & respect" title="Aavkaar" sub="The families who await you" />}
      <PaperCard className={LAYOUT.familiesHeading ? 'mt-8' : ''}>
        <TitleBar>{WELCOME.complimentsTitle}</TitleBar>
        {WELCOME.complimentsRight.length > 0 ? (
          // two families side by side: left column, right column (stacked on phones)
          <div className="mx-auto mt-5 grid w-fit justify-center gap-x-9 gap-y-1.5 font-serif text-[clamp(0.8rem,4.1vw,1rem)] font-medium text-[#33242a] sm:grid-cols-[auto_auto] sm:text-[clamp(0.8rem,1.72vw,1.03rem)]">
            {[WELCOME.compliments, WELCOME.complimentsRight].map((col, c) => (
              <div key={c} className="space-y-1.5">
                {col.map((n) => (
                  <p key={n} className="whitespace-nowrap sm:flex sm:items-baseline sm:gap-2.5 sm:text-left">
                    <span className="hidden text-[0.62rem] text-[#c9a24a] sm:inline" aria-hidden>
                      ✦
                    </span>
                    <span>
                      <Highlighted text={n} />
                    </span>
                  </p>
                ))}
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-4 grid gap-x-8 gap-y-1 font-serif font-medium text-[1rem] text-[#33242a] sm:grid-cols-2 sm:text-left sm:text-[1.03rem]">
            {WELCOME.compliments.map((n) => (
              <p key={n}>
                <Highlighted text={n} />
              </p>
            ))}
          </div>
        )}
        {WELCOME.complimentsClosing && <p className="mt-4 font-serif text-[1.02rem] font-bold text-[#4a2a30] sm:text-[1.06rem]">{WELCOME.complimentsClosing}</p>}

        <SmallFlourish />

        <TitleBar>{WELCOME.loveTitle}</TitleBar>
        <p className="mt-3 font-display text-[1.3rem] leading-snug font-bold text-[#9c1f45] italic sm:text-[1.5rem]">“{WELCOME.loveLine}” 😄</p>
        <NameChips names={WELCOME.love} tone="rose" />

        {WELCOME.kids.length > 0 && (
          <>
            <SmallFlourish />
            <TitleBar>{WELCOME.kidsTitle}</TitleBar>
            <p className="mt-3 font-display text-[1.2rem] leading-snug font-bold text-[#a0701f] italic sm:text-[1.35rem]">“{WELCOME.kidsLine}” 🎈</p>
            <NameChips names={WELCOME.kids} tone="gold" />
          </>
        )}

        <SmallFlourish />

        <p className="title-rose font-script text-[clamp(2.4rem,10vw,3.2rem)] leading-tight text-[#9c1f45]">“{WELCOME.presence}”</p>
      </PaperCard>
    </section>
  );
}

/* ───────── how to reach: live map, wedding venue or home ───────── */
const PLACES = [
  { id: 'wedding', tab: 'Wedding', title: VENUE.name, lines: [VENUE.address, `🚗 ${VENUE.note}`], embed: VENUE.embedUrl, maps: VENUE.mapsUrl },
  { id: 'home', tab: 'Haldi · Samota · Mehendi', title: HOME_VENUE.name, lines: [HOME_VENUE.label, HOME_VENUE.address, HOME_VENUE.landmark], embed: HOME_VENUE.embedUrl, maps: HOME_VENUE.mapsUrl },
].filter((x) => LAYOUT.homeMap || x.id !== 'home');

function PlaceText({ p, className = '' }: { p: (typeof PLACES)[number]; className?: string }) {
  return (
    <div className={`mx-auto max-w-md px-6 text-center ${className}`}>
      <p className="font-script text-[2.2rem] leading-none text-[#9c1f45]">{p.title}</p>
      {p.lines.map((l, k) => (
        <p key={l} className={`mt-1.5 font-serif text-[1rem] leading-relaxed text-[#33242a] ${k === p.lines.length - 1 && k > 0 ? 'font-bold' : 'font-medium'}`}>
          {l}
        </p>
      ))}
    </div>
  );
}

export function Venue() {
  const [which, setWhich] = useState(0);
  const p = PLACES[which];
  return (
    <section>
      <Heading eyebrow={WORDS.venueEyebrow} title={WORDS.venueTitle} sub={PLACES.length > 1 ? 'Tap a celebration to see its map' : undefined} />
      {LAYOUT.venueTextFirst && <PlaceText p={p} className="mt-5" />}
      <Reveal className={`mt-6 justify-center ${PLACES.length > 1 ? 'flex' : 'hidden'}`}>
        <div className="flex rounded-full bg-[#f1e0c6] p-1 shadow-inner">
          {PLACES.map((x, k) => (
            <button
              key={x.id}
              onClick={() => setWhich(k)}
              className={`rounded-full px-5 py-2 font-sans text-[0.92rem] font-semibold transition-all ${k === which ? 'bg-[#9c1f45] text-white shadow-[0_6px_14px_-6px_rgba(156,31,69,0.9)]' : 'text-[#6b3a1c]'}`}
            >
              {x.tab}
            </button>
          ))}
        </div>
      </Reveal>
      <Reveal className="mx-auto mt-6 w-[min(90vw,560px)]">
        <div className="rounded-[1.6rem] bg-[linear-gradient(160deg,#f3dfae,#c99c45_50%,#e9c977)] p-[5px] shadow-[0_30px_60px_-30px_rgba(80,40,20,0.7)]">
          <div className="relative overflow-hidden rounded-[1.3rem] bg-[#efe6d6]">
            <MapFrame key={p.id} title={`Map to ${p.title}`} src={p.embed} />
          </div>
        </div>
      </Reveal>
      {!LAYOUT.venueTextFirst && <PlaceText p={p} className="mt-5" />}
      <div className="mt-6 flex justify-center">
        <a
          href={p.maps}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-[linear-gradient(110deg,#b8893a,#f3d98e_45%,#c99c45)] px-7 py-3 font-sans text-[0.95rem] font-semibold tracking-wide text-[#4a1a24] shadow-[0_10px_24px_-10px_rgba(140,90,20,0.8)] transition-transform active:scale-95"
        >
          <span aria-hidden>🧭</span> Get directions
        </a>
      </div>
    </section>
  );
}

/** Google Maps is heavy: it loads when the guest is close to it and has paused, never in the middle of a scroll. */
function MapFrame({ title, src }: { title: string; src: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => whenNearAndStill(ref.current!, () => setOn(true)), []);
  return (
    <div ref={ref} className="relative grid aspect-[4/3.4] w-full place-items-center">
      <span className="font-sans text-[0.9rem] text-[#8c6a3a]">📍 Loading the map…</span>
      {on && <iframe title={title} src={src} referrerPolicy="no-referrer-when-downgrade" className="absolute inset-0 h-full w-full border-0" />}
    </div>
  );
}

/* ───────── thank you (bookend over the painting) ───────── */
export function ThankYou() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] });
  const zoom = useTransform(scrollYProgress, [0, 1], [1.2, 1]);
  const { launches, launch, launched } = useLanterns();
  return (
    <section ref={ref} className="relative mt-24 min-h-[max(100svh,900px)] overflow-hidden">
      <motion.div className="absolute inset-0" style={{ scale: zoom }}>
        {/* wide screens: the painting keeps its upright shape in the middle, so the couple is never cropped */}
        <SoftPainting className="absolute inset-0 hidden scale-110 sm:block" />
        <CoverPainting className="relative mx-auto h-full w-full sm:w-[min(100%,max(72svh,650px))]" />
      </motion.div>
      <div className="absolute inset-x-0 top-0 h-[45%] bg-gradient-to-b from-[#fbf7f1] via-[#fbf7f1]/70 to-transparent" />
      <WishLanterns launches={launches} />
      <div className="relative flex min-h-[100svh] flex-col items-center px-6 pt-[4svh] text-center">
        <Reveal className="w-full max-w-[300px] rounded-[1.6rem] bg-[#fffaf4]/92 px-6 py-5 shadow-[0_20px_50px_-25px_rgba(90,40,30,0.6)] ring-1 ring-[#e6d3b4]">
          <h2 className="font-script text-5xl text-[#9c1f45]">Thank You</h2>
          {GUEST && <p className="mt-1 font-serif font-medium text-[1.03rem] text-[#5a3940] italic">Dear {GUEST},</p>}
          <p className="mt-2 font-serif font-medium text-[0.98rem] leading-relaxed text-[#33242a]">{THANK_YOU}</p>
          <div className="mt-3 flex items-center justify-center gap-3">
            <p className="font-script text-[1.7rem] leading-tight whitespace-nowrap text-[#9c1f45]">
              {NAMES.first} &amp; {NAMES.second}
            </p>
            <WaxSeal className="w-16 shrink-0 drop-shadow-[0_6px_8px_rgba(90,10,30,0.35)]" />
          </div>
        </Reveal>
        <LanternButton onLaunch={launch} launched={launched} />
      </div>
    </section>
  );
}

export { Divider };
