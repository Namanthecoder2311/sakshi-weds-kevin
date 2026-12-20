// The long scroll, in the order of the film: sky and names, Shiv and Parvati, the invitation card, the temple,
// the six golden cards, the Shivling, the flower frame, the two hands, the photos, the families, the maps,
// the bride's feet, the reply, the countdown and the last scene.
import { AnimatePresence, motion, useInView, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { art } from './art';
import { Bell, FlowerFrame, Ganesh, GoldCard, Lotus, MountainArch, Plaque, SHIVLING, StarLine, TEMPLE, Trishul } from './drawn';
import { celebrateRsvp, DiyaGlow, SacredAura, Tilt3D, Unfold3D } from './effects';
import { GUEST, INVITED } from './guest';
import { digits, useText } from './language';
import { Scene } from './Scene';
import { Reveal, whenNearAndStill } from './smooth';

/* ───────── shared bits ───────── */
/** Words that appear line by line as they are scrolled up into view. */
function Unveil({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.96', 'end 0.72'] });
  const mask = useTransform(scrollYProgress, (v) => `linear-gradient(#000 ${v * 140 - 40}%, rgba(0,0,0,0.08) ${v * 140}%)`);
  return (
    <motion.div ref={ref} className={className} style={{ maskImage: mask, WebkitMaskImage: mask }}>
      {children}
    </motion.div>
  );
}

function Title({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <Reveal className={`px-6 text-center ${className}`}>
      <h2 className="font-body text-[clamp(2rem,8vw,3.5rem)] leading-[1.18] font-semibold text-[#2b3192] [text-wrap:balance]">{children}</h2>
    </Reveal>
  );
}

/* ───────── sky, names, Shiv and Parvati ───────── */
const StandingTrishul = (
  <svg x="150" y="330" width="250" height="620" viewBox="0 0 80 190">
    <rect x="37" y="60" width="6" height="130" fill="url(#gold)" />
    <svg width="80" height="130">
      <Trishul />
    </svg>
  </svg>
);

export function Sky({ rise }: { rise: boolean }) {
  const { NAMES, UI } = useText();
  const ref = useRef<HTMLElement>(null);
  const { scrollY, scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  // the names climb more slowly than the mountain, so it passes in front of them
  const y = useTransform(scrollY, (v) => v * 0.42);
  const zoom = useTransform(scrollYProgress, [0, 0.7], [1.04, 1]);
  const big = 'font-names text-[clamp(4rem,min(21vw,16svh),9rem)] leading-[0.98] [text-shadow:0_6px_26px_rgba(20,30,90,0.55)]';
  return (
    <section ref={ref} className="sky-night relative overflow-hidden">
      <div className="stars absolute inset-x-0 top-0 h-[90svh]" aria-hidden />
      <span className="shooting-star top-[14svh] left-[12%]" aria-hidden />
      <span className="shooting-star top-[26svh] left-[52%]" style={{ animationDelay: '3.8s' }} aria-hidden />
      <motion.div className="absolute inset-x-0 top-[9svh] z-[1]" style={{ y, transformPerspective: 1000 }}>
        <motion.div
          className="px-4 text-center text-white"
          initial={false}
          animate={rise ? { y: '0vh', rotate: 0, rotateX: 0, scale: 1 } : { y: '58vh', rotate: 5, rotateX: 26, scale: 0.92 }}
          transition={{ duration: rise ? 2 : 0, delay: rise ? 0.8 : 0, ease: [0.2, 0.75, 0.25, 1] }}
        >
          <p className={big}>{NAMES.first}</p>
          <p className="font-weds text-[clamp(2rem,min(9vw,7svh),3.6rem)] leading-none font-bold [text-shadow:0_4px_16px_rgba(20,30,90,0.5)]">{UI.weds}</p>
          <p className={big}>{NAMES.second}</p>
        </motion.div>
      </motion.div>
      <motion.div className="relative z-[2] mt-[47svh] sm:mt-[44svh]" style={{ scale: zoom }}>
        <Scene name="divine" label={UI.aria.divine} seed={1} className="fade-bottom" drawn={StandingTrishul}>
          <SacredAura className="top-[24%] left-[29%] aspect-square w-[42%]" />
          <DiyaGlow className="bottom-[16%] left-[23%] h-[11%] w-[11%]" />
        </Scene>
      </motion.div>
    </section>
  );
}

/* ───────── the invitation card ───────── */
function Person({ name, parents }: { name: string; parents: string }) {
  const { INVITE } = useText();
  return (
    <Unveil className="mt-5">
      <p className="font-names text-[clamp(3.6rem,17vw,6.5rem)] leading-[1.1] text-white [text-shadow:0_3px_10px_rgba(60,30,120,0.35)]">
        {INVITE.namePrefix}
        {name}
      </p>
      <p className="gu-parents mt-2 text-[1.12rem] font-semibold text-[#fff8e6] sm:text-[1.35rem]">{parents}</p>
    </Unveil>
  );
}

export function Card() {
  const { INVITE, INVOCATIONS, NAMES, UI } = useText();
  const mark = UI.blessingMark;
  const guests = <b className="font-bold whitespace-nowrap text-[#7c1238] underline decoration-[#e8c470] decoration-2 underline-offset-4">{INVITE.invited[INVITED]}</b>;
  const text = 'mx-auto max-w-xl text-[1.2rem] leading-relaxed text-[#20246f] sm:text-[1.5rem]';
  return (
    <section id="invitation" className="relative z-[3] -mt-[9vw] pb-[8vw] text-center font-body">
      <Unfold3D className="relative mx-auto w-[min(94vw,880px)]">
        <MountainArch className="block w-full" />
        <div className="card-body relative -mt-px px-5 pb-28 sm:px-20">
          <div className="pointer-events-none absolute inset-x-[3%] top-0 flex justify-between" aria-hidden>
            {[0, 1].map((s) => (
              <span key={s} className={`flex items-start gap-1 ${s ? 'flex-row-reverse' : ''}`}>
                <Bell pale string={150} className="bell-swing w-5 sm:w-9" />
                <Bell pale string={76} className="bell-swing w-4 sm:w-8" />
              </span>
            ))}
          </div>
          <div className="relative -mt-[14%]">
            <Unveil>
              <p className="text-[1.1rem] font-semibold text-[#20246f] sm:text-[1.3rem]">
                {mark} {INVOCATIONS[1]} {mark}
              </p>
              <div className="relative mx-auto my-5 w-[clamp(96px,25vw,140px)]">
                <SacredAura className="-inset-6" />
                <Ganesh label={UI.aria.ganesh} className="relative w-full text-[#1f2f96]" />
              </div>
              {[INVOCATIONS[0], INVOCATIONS[2]].map((t) => (
                <p key={t} className="text-[1.1rem] leading-relaxed font-semibold text-[#20246f] sm:text-[1.3rem]">
                  {mark} {t} {mark}
                </p>
              ))}
            </Unveil>
            <Unveil className={`mt-10 ${text}`}>
              <p>
                <b className="font-bold text-[#7c1238]">{INVITE.host}</b> {INVITE.invitesBefore} {INVITE.closing.length === 0 && guests} {INVITE.invitesAfter}
              </p>
            </Unveil>
            <Person name={NAMES.first} parents={NAMES.firstParents} />
            <p className="mt-5 font-weds text-[2.1rem] font-bold text-white sm:text-[2.8rem]">{UI.with}</p>
            <Person name={NAMES.second} parents={NAMES.secondParents} />
            {INVITE.closing.length > 0 && (
              <Unveil className={`mt-8 ${text}`}>
                <p>
                  {INVITE.closing[0]} {guests} {INVITE.closing[1]}
                </p>
              </Unveil>
            )}
          </div>
        </div>
      </Unfold3D>
    </section>
  );
}

/* ───────── temple, then “A Journey of Celebration” ───────── */
export function Temple() {
  const { UI } = useText();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const zoom = useTransform(scrollYProgress, [0, 0.6], [1.08, 1]);
  return (
    <section ref={ref} className="relative z-[4] -mt-44 overflow-hidden text-center">
      <motion.div style={{ scale: zoom }}>
        <Scene name="temple" label={UI.aria.temple} seed={5} drawn={TEMPLE} className="fade-both" shape="aspect-[1/1]">
          <DiyaGlow className="top-[57%] left-[47%] h-[11%] w-[11%]" />
          <DiyaGlow className="top-[68%] left-[54%] h-[8%] w-[8%]" style={{ animationDelay: '0.7s' }} />
          <DiyaGlow className="top-[74%] left-[39%] h-[8%] w-[8%]" style={{ animationDelay: '1.3s' }} />
        </Scene>
      </motion.div>
      <Reveal className="relative -mt-[12vw] px-6 sm:-mt-[9vw]">
        <h2 className="mx-auto max-w-[11em] font-body text-[clamp(2.7rem,11vw,5.2rem)] leading-[1.12] font-bold text-white [text-shadow:0_3px_12px_rgba(60,30,120,0.5)] [text-wrap:balance]">{UI.journeyTitle}</h2>
        <p className="mt-4 font-body text-[1.2rem] font-semibold text-white [text-shadow:0_2px_8px_rgba(60,30,120,0.5)] [text-wrap:balance] sm:text-[1.5rem]">{UI.journeySub}</p>
      </Reveal>
    </section>
  );
}

export function Celebrations() {
  const { CELEBRATIONS } = useText();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.6', 'end 0.6'] });
  const bead = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);
  return (
    <section className="relative py-16 sm:py-20">
      <div ref={ref} className="relative mx-auto w-[min(94vw,860px)]">
        {/* the thread with a rudraksha bead that follows the guest down */}
        <div className="absolute inset-y-0 left-1/2 w-0" aria-hidden>
          <span className="absolute inset-y-0 w-px -translate-x-1/2 bg-[linear-gradient(transparent,#f0d48c_6%,#f0d48c_94%,transparent)]" />
          <motion.span className="absolute inset-0" style={{ y: bead }}>
            <span className="music-halo absolute -top-4 left-0 h-8 w-8 -translate-x-1/2 rounded-full" />
            <span className="absolute -top-3 block h-6 w-4 -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_35%_30%,#e07a45,#8a2f12_70%)] shadow-[0_0_16px_5px_rgba(255,214,130,0.88)]" />
          </motion.span>
        </div>
        <div className="grid grid-cols-1 justify-items-center gap-y-10 sm:grid-cols-2 sm:gap-x-24 sm:gap-y-24">
          {CELEBRATIONS.map((c, i) => (
            <Unfold3D key={c.id} delay={(i % 2) * 0.12} className="w-[min(78vw,330px)] sm:w-[min(100%,330px)]">
              <Tilt3D maxTilt={8}>
                <GoldCard>
                  <Trishul className="w-[12%]" />
                  <h3 className="mt-[6%] flex min-h-[2.3em] items-center font-body text-[1.6rem] leading-[1.15] font-bold text-[#8e3a1c] [text-wrap:balance]">{c.name}</h3>
                  <p className="mt-[3%] font-body text-[1.15rem] leading-[1.38] text-[#5d3b1d] [text-wrap:balance]">
                    <b className="block font-bold">{c.day}</b>
                    <span className="block">{c.place}</span>
                    <span className="block font-semibold whitespace-pre-line">{c.time}</span>
                  </p>
                </GoldCard>
              </Tilt3D>
            </Unfold3D>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── the Shivling above the waterfall; the cobra's hood rises behind it ───────── */
export function Shivling() {
  const { UI } = useText();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0.18, 0.36], ['102%', '0%']);
  const auraOpacity = useTransform(scrollYProgress, [0.18, 0.38, 0.72], [0.15, 0.95, 0.45]);
  const auraScale = useTransform(scrollYProgress, [0.18, 0.4], [0.72, 1.15]);
  const cobra = art('shivling') && art('cobra');
  return (
    <section ref={ref} className="relative">
      <Scene name="shivling" label={UI.aria.shivling} seed={9} drawn={SHIVLING} className="fade-both">
        <motion.div className="pointer-events-none absolute bottom-[63%] left-[33%] aspect-square w-[34%]" style={{ opacity: auraOpacity, scale: auraScale }} aria-hidden>
          <SacredAura rays className="inset-0" />
        </motion.div>
        {cobra && (
          // cut off along the top curve of the stone, so it rises from behind the Shivling
          <div className="absolute bottom-[70.2%] left-[41.5%] w-[17%] overflow-hidden rounded-b-[50%]">
            <motion.img src={cobra} alt="" className="block w-full" style={{ y }} />
          </div>
        )}
      </Scene>
    </section>
  );
}

/* ───────── meet the bride & groom ───────── */
export function Meet() {
  const { MEET, UI } = useText();
  return (
    <section className="relative pb-16">
      <Title>
        {UI.meet[0]}
        <span className="block">{UI.meet[1]}</span>
      </Title>
      <Unfold3D className="mx-auto mt-24 w-[min(84vw,640px)]">
        <Tilt3D maxTilt={4}>
          <FlowerFrame className="w-full">
            <div className="flex min-h-[min(118vw,560px)] items-center px-[13%] py-28">
              <Unveil>
                <p className="text-center font-body text-[1.3rem] leading-[1.62] text-[#30325f] sm:text-[1.65rem]">{MEET}</p>
              </Unveil>
            </div>
          </FlowerFrame>
        </Tilt3D>
      </Unfold3D>
    </section>
  );
}

/* ───────── two hands reach for each other (only once their paintings are there) ───────── */
export function Hands() {
  const l = art('hand-left'), r = art('hand-right');
  return l && r ? <Reaching l={l} r={r} /> : null;
}

function Reaching({ l, r }: { l: string; r: string }) {
  const { UI } = useText();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const left = useTransform(scrollYProgress, [0.1, 0.5], ['-34%', '0%']);
  const right = useTransform(scrollYProgress, [0.1, 0.5], ['34%', '0%']);
  const glow = useTransform(scrollYProgress, [0.44, 0.54, 0.8], [0, 1, 0.45]);
  const size = useTransform(scrollYProgress, [0.44, 0.6], [0.3, 1]);
  return (
    <section ref={ref} className="fade-bottom relative h-[56vw] overflow-hidden" role="img" aria-label={UI.aria.hands}>
      <motion.span className="touch-glow absolute top-[4%] left-[28%] aspect-square w-[44%]" style={{ opacity: glow, scale: size }} aria-hidden />
      <motion.div className="pointer-events-none absolute top-[6%] left-[30%] aspect-square w-[40%]" style={{ opacity: glow, scale: size }} aria-hidden>
        <SacredAura rays className="inset-0" />
      </motion.div>
      <motion.img src={l} alt="" className="absolute top-[18%] left-0 w-[53%]" style={{ x: left }} />
      <motion.img src={r} alt="" className="absolute top-[18%] right-0 w-[53%]" style={{ x: right }} />
    </section>
  );
}

/* ───────── a wheel of photos around the words, then one in a gold frame ───────── */
function WheelPhoto({ i, n, turn, src, pos, label, onOpen }: { i: number; n: number; turn: MotionValue<number>; src: string; pos: string; label: string; onOpen: () => void }) {
  const at = useTransform(turn, (t) => ((((i / n) * 360 + t) % 360) + 360) % 360); // 0 = the top of the wheel
  const transform = useTransform(at, (a) => `rotate(${a}deg) translateY(calc(var(--ring) * -1)) rotate(${(a > 180 ? 360 - a : -a) * 0.75}deg)`);
  // only the upper half of the wheel is seen
  const opacity = useTransform(at, (a) => Math.min(1, Math.max(0, (115 - Math.min(a, 360 - a)) / 25)));
  const visibility = useTransform(opacity, (o) => (o < 0.02 ? 'hidden' : 'visible'));
  return (
    <motion.button
      type="button"
      onClick={onOpen}
      aria-label={label}
      whileHover={{ scale: 1.12, zIndex: 20 }}
      whileTap={{ scale: 0.96 }}
      className="photo-wheel-item absolute overflow-hidden rounded-lg border-[3px] border-white shadow-[0_12px_24px_-10px_rgba(50,30,90,0.6)] transition-shadow hover:border-[#f3d488] hover:shadow-[0_18px_32px_-8px_rgba(120,75,160,0.75)]"
      style={{ transform, opacity, visibility }}
    >
      <img src={src} alt="" className="h-full w-full object-cover" style={{ objectPosition: pos }} />
    </motion.button>
  );
}

export function Glimpse() {
  const { PHOTOS, UI } = useText();
  const ref = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const turn = useTransform(scrollYProgress, [0, 1], [-70, 130]);
  const big = PHOTOS[0];
  useEffect(() => {
    if (open === null) return;
    const key = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null);
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [open]);
  return (
    <section className="relative overflow-x-clip pt-6 pb-20">
      <div ref={ref} className="photo-wheel relative mx-auto grid place-items-center">
        {PHOTOS.map((p, i) => (
          <WheelPhoto key={p.src} i={i} n={PHOTOS.length} turn={turn} src={p.src} pos={p.pos} label={`${UI.aria.viewPhoto}: ${p.caption}`} onOpen={() => setOpen(i)} />
        ))}
        <h2 className="pointer-events-none relative max-w-[8.5em] text-center font-body text-[clamp(1.75rem,6.6vw,3.4rem)] leading-[1.2] font-semibold text-[#2b3192] [text-wrap:balance]">{UI.glimpse}</h2>
      </div>
      <Unfold3D className="relative mx-auto w-[min(92vw,860px)]">
        <svg viewBox="0 0 120 46" className="absolute bottom-full left-1/2 w-28 -translate-x-1/2" fill="url(#gold)" aria-hidden>
          <path d="M60 2 C66 16 66 28 60 42 C54 28 54 16 60 2Z M60 42 C48 38 42 28 42 16 C52 22 58 30 60 42Z M60 42 C72 38 78 28 78 16 C68 22 62 30 60 42Z M0 43 H120 V46 H0Z" />
        </svg>
        <Tilt3D maxTilt={5}>
          <button type="button" onClick={() => setOpen(0)} aria-label={`${UI.aria.viewPhoto}: ${big.caption}`} className="gold-frame gold-shimmer block w-full">
            <img src={big.src} alt="" decoding="async" loading="lazy" className="block aspect-[4/3] w-full object-cover" />
          </button>
        </Tilt3D>
        <Lotus className="mx-auto mt-3 w-56" />
      </Unfold3D>
      <AnimatePresence>
        {open !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={PHOTOS[open].caption}
            className="fixed inset-0 z-[60] flex flex-col items-center justify-center gap-4 bg-[#171235]/95 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
          >
            <motion.img src={PHOTOS[open].src} alt="" className="max-h-[80svh] max-w-full rounded-xl border-[3px] border-[#e0b454] object-contain" initial={{ scale: 0.88 }} animate={{ scale: 1 }} exit={{ scale: 0.92 }} />
            <p className="font-body text-[1.5rem] text-[#f6dfa4]">{PHOTOS[open].caption}</p>
            <button autoFocus className="absolute top-4 right-4 grid h-11 w-11 place-items-center rounded-full bg-white/15 text-xl text-white" aria-label={UI.aria.close}>
              ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* ───────── the families ───────── */
function Small({ children }: { children: ReactNode }) {
  return <h3 className="text-[1.4rem] font-bold text-[#8e3a1c] sm:text-[1.6rem]">{children}</h3>;
}

export function Families() {
  const { UI, WELCOME } = useText();
  const [eyebrow, title, sub] = UI.familiesTitle;
  return (
    <section className="relative pb-24 text-center font-body">
      <Reveal className="px-6">
        <p className="text-[1.15rem] text-[#3d3f7a] sm:text-[1.3rem]">{eyebrow}</p>
        <h2 className="text-[clamp(2.3rem,9vw,3.8rem)] leading-[1.18] font-semibold text-[#2b3192]">{title}</h2>
        <p className="text-[1.15rem] text-[#3d3f7a] sm:text-[1.3rem]">{sub}</p>
      </Reveal>
      <Unfold3D className="mx-auto mt-20 w-[min(87vw,820px)]">
        <Tilt3D maxTilt={3.5}>
          <FlowerFrame className="w-full">
            <div className="px-[5%] py-28 text-[#30325f] sm:px-[9%]">
          <Small>{WELCOME.complimentsTitle}</Small>
          <div className="mx-auto mt-4 grid w-fit gap-x-8 gap-y-1.5 text-[1.08rem] leading-snug sm:grid-cols-[auto_auto] sm:text-left">
            {WELCOME.compliments.map((n) => (
              <p key={n}>{n}</p>
            ))}
          </div>
          <p className="mt-5 text-[1.12rem] font-semibold">{WELCOME.complimentsClosing}</p>
          <StarLine className="mx-auto my-8 max-w-xs" />
          <Small>{WELCOME.loveTitle}</Small>
          <p className="mt-2 text-[1.25rem] font-semibold text-[#7c1238]">
            {UI.quotes[0]}
            {WELCOME.loveLine}
            {UI.quotes[1]}
          </p>
          <p className="mx-auto mt-4 flex max-w-lg flex-wrap justify-center gap-x-5 gap-y-1.5 text-[1.15rem]">
            {WELCOME.love.map((n, i) => (
              <span key={i} className="whitespace-nowrap">
                {n}
              </span>
            ))}
          </p>
          {WELCOME.kids.length > 0 && (
            <>
              <StarLine className="mx-auto my-8 max-w-xs" />
              <Small>{WELCOME.kidsTitle}</Small>
              <p className="mt-2 text-[1.25rem] font-semibold text-[#7c1238]">{WELCOME.kidsLine}</p>
              <p className="mt-4 text-[1.15rem]">{WELCOME.kids.join(' · ')}</p>
            </>
          )}
          <p className="mt-9 text-[1.45rem] leading-snug font-semibold text-[#2b3192] sm:text-[1.8rem]">
            {UI.quotes[0]}
            {WELCOME.presence}
            {UI.quotes[1]}
          </p>
        </div>
      </FlowerFrame>
        </Tilt3D>
      </Unfold3D>
    </section>
  );
}

/* ───────── the maps ───────── */
export function Venue() {
  const { CELEBRATIONS, HOME_VENUE, UI, VENUE } = useText();
  const [id, setId] = useState('wedding');
  const p = id === 'wedding' ? { ...VENUE, more: VENUE.note } : { ...HOME_VENUE, more: HOME_VENUE.landmark };
  const tabs = [{ id: 'wedding', name: VENUE.tab }, ...CELEBRATIONS.slice(0, 3)];
  return (
    <section className="relative pb-16">
      <Title>{UI.venueTitle}</Title>
      <Unfold3D className="mx-auto mt-8 grid w-[min(92vw,820px)] gap-4 font-body sm:grid-cols-2">
        <div className="relative min-h-[88vw] overflow-hidden rounded-2xl bg-[#e4e0f5] shadow-[0_20px_44px_-24px_rgba(50,40,120,0.6)] sm:min-h-[520px]">
          <MapFrame key={p.embedUrl} title={`${UI.aria.map} ${p.name}`} src={p.embedUrl} />
          <a href={p.mapsUrl} target="_blank" rel="noreferrer" className="gold-shimmer absolute bottom-8 left-3 rounded-full bg-[#1f2ba8] px-5 py-2.5 text-[1.05rem] font-semibold text-white shadow-lg transition-transform hover:scale-105 active:scale-95">
            {UI.openMap}
          </a>
        </div>
        <div className="flex flex-col gap-3">
          <div className="flex-1 rounded-2xl bg-white/90 p-6 text-left text-[#30325f] shadow-[0_20px_44px_-24px_rgba(50,40,120,0.6)]" aria-live="polite">
            <p className="text-[1.7rem] leading-tight font-semibold">{p.name}</p>
            <p className="mt-3 text-[1.15rem] leading-relaxed">{p.address}</p>
            <p className="mt-2 text-[1.15rem] font-semibold">{p.more}</p>
          </div>
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setId(t.id)}
              aria-pressed={t.id === id}
              className={`min-h-12 rounded-full px-5 text-[1.15rem] font-semibold shadow-[0_8px_18px_-12px_rgba(50,40,120,0.8)] transition-all hover:-translate-y-0.5 active:scale-[0.98] ${t.id === id ? 'bg-[#1f2ba8] text-white' : 'bg-white/90 text-[#3d3f7a] hover:bg-white'}`}
            >
              {t.name}
            </button>
          ))}
        </div>
      </Unfold3D>
    </section>
  );
}

/** Google Maps is heavy: it loads when the guest is close to it and has paused, never in the middle of a scroll. */
function MapFrame({ title, src }: { title: string; src: string }) {
  const { UI } = useText();
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => whenNearAndStill(ref.current!, () => setOn(true)), []);
  return (
    <div ref={ref} className="absolute inset-0 grid place-items-center">
      <span className="text-[1.05rem] text-[#3d3f7a]">{UI.loadingMap}</span>
      {on && <iframe title={title} src={src} referrerPolicy="no-referrer-when-downgrade" className="absolute inset-0 h-full w-full border-0" />}
    </div>
  );
}

/* ───────── the bride's feet; a hand comes up with the garland (only once the paintings are there) ───────── */
export function Feet() {
  const skirt = art('lehenga'), hand = art('garland');
  return skirt && hand ? <Offering skirt={skirt} hand={hand} /> : null;
}

function Offering({ skirt, hand }: { skirt: string; hand: string }) {
  const { UI } = useText();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] });
  const y = useTransform(scrollYProgress, [0.5, 1], ['26%', '0%']);
  const x = useTransform(scrollYProgress, [0.5, 1], ['-10%', '0%']);
  return (
    <section ref={ref} className="relative aspect-[4/5] overflow-hidden" role="img" aria-label={UI.aria.feet}>
      <SacredAura className="top-[32%] left-[26%] aspect-square w-[48%]" />
      <motion.img src={hand} alt="" className="fade-left absolute bottom-0 left-0 w-[86%]" style={{ x, y }} />
      <img src={skirt} alt="" loading="lazy" className="fade-top absolute -top-[4%] right-0 w-[72%]" />
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        {[
          { left: '42%', top: '42%', dx: '26px', dur: '6.2s', del: '0s', c: '#f8a8c2' },
          { left: '58%', top: '38%', dx: '-30px', dur: '7.4s', del: '1.6s', c: '#fff8f4' },
          { left: '48%', top: '50%', dx: '18px', dur: '6.8s', del: '3.1s', c: '#f489ac' },
          { left: '66%', top: '44%', dx: '-22px', dur: '7.8s', del: '4.4s', c: '#fff8f4' },
        ].map((p, i) => (
          <svg
            key={i}
            viewBox="0 0 12 16"
            className="petal-float absolute w-3 sm:w-4"
            style={{ left: p.left, top: p.top, ['--dx' as string]: p.dx, ['--dur' as string]: p.dur, ['--del' as string]: p.del }}
          >
            <path d="M6 0 C12 5 11 12 6 16 C1 12 0 5 6 0Z" fill={p.c} />
          </svg>
        ))}
      </div>
    </section>
  );
}

/* ───────── the reply ───────── */
export function Reply() {
  const { CELEBRATIONS, RSVP, UI } = useText();
  const most = { one: 1, two: 2, family: 12 }[INVITED];
  const [name, setName] = useState(GUEST);
  const [event, setEvent] = useState(0);
  const [people, setPeople] = useState(Math.min(2, most));
  const events = [RSVP.all, ...CELEBRATIONS.map((c) => c.name)];
  const field = 'mt-1 min-h-12 w-full rounded-lg border border-[#b9a9cf] bg-white px-3 text-[1.1rem] font-normal text-[#30325f] outline-none focus:border-[#7a55b8] focus:ring-2 focus:ring-[#c9b4ea]';
  const label = 'block text-left text-[1.05rem] font-semibold text-[#3d3f7a]';
  return (
    <section className="relative pt-32 pb-28 font-body">
      <Unfold3D className="mx-auto w-[min(94vw,680px)]">
        <Tilt3D maxTilt={4}>
          <Plaque className="w-full">
            <form
              className="px-[9%] pt-20 pb-14 text-center"
              onSubmit={(e) => {
                e.preventDefault();
                celebrateRsvp();
                const text = RSVP.message(name.trim(), events[event], digits(people, UI));
                window.open(`https://wa.me/${RSVP.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
              }}
            >
          <h2 className="text-[1.5rem] leading-tight font-semibold text-[#30325f] [text-wrap:balance] sm:text-[1.8rem]">{RSVP.title}</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <label className={`${label} sm:col-span-2`}>
              {RSVP.name}
              <input required pattern=".*\S.*" maxLength={60} autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} className={field} />
            </label>
            <label className={label}>
              {RSVP.celebration}
              <select value={event} onChange={(e) => setEvent(+e.target.value)} className={field}>
                {events.map((n, i) => (
                  <option key={n} value={i}>
                    {n}
                  </option>
                ))}
              </select>
            </label>
            <label className={label}>
              {RSVP.people}
              <select value={people} onChange={(e) => setPeople(+e.target.value)} className={field}>
                {Array.from({ length: most }, (_, i) => (
                  <option key={i} value={i + 1}>
                    {digits(i + 1, UI)}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <button className="gold-shimmer mt-6 min-h-13 w-full rounded-full bg-[#1c8043] px-6 text-[1.2rem] font-semibold text-white shadow-[0_12px_24px_-12px_rgba(20,110,50,0.9)] transition-transform hover:scale-[1.015] active:scale-[0.98]">{RSVP.send}</button>
          <Lotus className="mx-auto mt-7 w-[min(100%,300px)]" />
        </form>
      </Plaque>
        </Tilt3D>
      </Unfold3D>
    </section>
  );
}

/* ───────── countdown ───────── */
export function Countdown() {
  const { THANK_YOU, UI, WEDDING_DATE } = useText();
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref);
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!seen) return; // only ticks while it is on screen
    const t = window.setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [seen]);
  const left = Math.max(0, new Date(WEDDING_DATE.iso).getTime() - now);
  const parts = [Math.floor(left / 86_400_000), Math.floor(left / 3_600_000) % 24, Math.floor(left / 60_000) % 60, Math.floor(left / 1000) % 60];
  return (
    <section className="relative z-[2] px-5 pt-10 text-center font-body">
      <Title>{left ? UI.countdownTitle : UI.dayIsHere}</Title>
      <Unveil className="mx-auto mt-5 max-w-[34rem]">
        <p className="text-[1.3rem] leading-[1.55] text-[#30325f] sm:text-[1.65rem]">{THANK_YOU}</p>
      </Unveil>
      <StarLine className="mx-auto mt-10 max-w-2xl" />
      <div ref={ref} className="mx-auto mt-5 grid max-w-2xl grid-cols-4">
        {left > 0 &&
          parts.map((v, i) => (
            <div key={i}>
              <p className="count-digits text-[clamp(2.4rem,11vw,4.4rem)] leading-tight font-bold text-[#a06a14]">{digits(String(v).padStart(2, '0'), UI)}</p>
              <p className="count-label text-[1rem] font-semibold text-[#3d3f7a] sm:text-[1.1rem]">{UI.countUnits[i]}</p>
            </div>
          ))}
      </div>
    </section>
  );
}

export function Closing() {
  const { UI } = useText();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] });
  const zoom = useTransform(scrollYProgress, [0, 1], [1.07, 1]);
  return (
    <section ref={ref} className="relative overflow-hidden pt-6">
      <motion.div style={{ scale: zoom }}>
        <Scene name="closing" label={UI.aria.closing} seed={12} drawn={TEMPLE} className="fade-top">
          <DiyaGlow className="top-[57%] left-[44%] h-[11%] w-[11%]" />
          <DiyaGlow className="top-[68%] left-[52%] h-[8%] w-[8%]" style={{ animationDelay: '0.8s' }} />
        </Scene>
      </motion.div>
    </section>
  );
}
