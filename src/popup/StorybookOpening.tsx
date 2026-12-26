// The opening: tap the velvet book, golden glow bursts over the medallion, cover lifts over the petal-scattered
// cream spread, the palace unfolds with rising origami birds and a blooming heart, and doves bring the banner.
import confetti from 'canvas-confetti';
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import blankSpread from '../assets/popup-book/blank-spread.webp';
import couple from '../assets/popup-book/layers/couple.webp';
import elephants from '../assets/popup-book/layers/elephants.webp';
import emptyBook from '../assets/popup-book/layers/base.webp';
import mandap from '../assets/popup-book/layers/mandap.webp';
import palace from '../assets/popup-book/layers/palace.webp';
import peacocks from '../assets/popup-book/layers/peacocks.webp';
import pool from '../assets/popup-book/layers/pool.webp';
import { COUPLE } from './data';
import { DoveBanner } from './ornaments';

// closed → glowing → lifting → palace → garden → couple → banner → open
const STEPS = ['closed', 'glowing', 'lifting', 'palace', 'garden', 'couple', 'banner', 'open'] as const;
type Step = (typeof STEPS)[number];
const TIMES: [Step, number][] = [
  ['glowing', 30],
  ['lifting', 620],
  ['palace', 1950],
  ['garden', 3550],
  ['couple', 4450],
  ['banner', 5650],
  ['open', 7650],
];
const LAYERS = [blankSpread, emptyBook, palace, pool, elephants, peacocks, mandap, couple];

const EASE = [0.22, 0.8, 0.28, 1] as const;
const POP = { type: 'spring', stiffness: 120, damping: 14 } as const;
const COVER = 'polygon(41.9% 32.5%, 92.7% 41%, 62.4% 73.9%, 5.6% 63.6%)';

const PAGE_PETALS = [
  { x: '32%', y: '56%', delay: 0.1, rot: -25, c: '#df5c82' },
  { x: '44%', y: '62%', delay: 0.22, rot: 40, c: '#ef99b2' },
  { x: '56%', y: '58%', delay: 0.34, rot: -55, c: '#d84770' },
  { x: '66%', y: '64%', delay: 0.45, rot: 18, c: '#f2b1c4' },
  { x: '48%', y: '68%', delay: 0.52, rot: 72, c: '#de5b82' },
  { x: '38%', y: '66%', delay: 0.6, rot: -15, c: '#eab85a' },
];

const SPARKLES = [
  ['26%', '22%', 0.2], ['38%', '16%', 0.9], ['50%', '12%', 0.4], ['62%', '17%', 1.3],
  ['73%', '24%', 0.7], ['30%', '34%', 1.5], ['70%', '36%', 0.5], ['46%', '28%', 1.1],
] as const;

/** A 9:16 picture box that always covers the stage, so every layer lines up. */
function Scene({ children }: { children: ReactNode }) {
  return (
    <div
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
      style={{ height: 'max(100cqh, 177.78cqw)', aspectRatio: '9 / 16' }}
    >
      {children}
    </div>
  );
}

const layer = 'pointer-events-none absolute inset-0 h-full w-full select-none';

export function StorybookOpening({
  closedSrc,
  dioramaSrc,
  opened,
  onStartMusic,
  onOpened,
}: {
  closedSrc: string;
  dioramaSrc: string;
  opened: boolean;
  onStartMusic: () => void;
  onOpened: () => void;
}) {
  const [step, setStep] = useState<Step>(opened ? 'open' : 'closed');
  const [heart, setHeart] = useState(opened);
  const timers = useRef<number[]>([]);
  const at = (s: Step) => STEPS.indexOf(step) >= STEPS.indexOf(s);

  useEffect(() => {
    document.body.style.overflow = step === 'open' ? '' : 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [step]);

  useEffect(() => {
    if (!opened) LAYERS.forEach((src) => void (new Image().src = src));
    const list = timers.current;
    return () => list.forEach(clearTimeout);
  }, [opened]);

  const finish = () => {
    timers.current.forEach(clearTimeout);
    setHeart(true);
    setStep('open');
    onOpened();
  };

  const openBook = () => {
    if (step !== 'closed') return;
    navigator.vibrate?.(20);
    onStartMusic();
    timers.current = TIMES.map(([s, ms]) => window.setTimeout(() => (s === 'open' ? finish() : setStep(s)), ms));
    timers.current.push(
      window.setTimeout(() => {
        setHeart(true);
        void confetti({
          particleCount: 34,
          spread: 76,
          origin: { y: 0.42 },
          colors: ['#e87f97', '#f7d87c', '#f4a3b4', '#fff5ea'],
          disableForReducedMotion: true,
        });
      }, 4850),
    );
  };

  const skip = () => {
    onStartMusic();
    finish();
  };

  return (
    <section className="relative flex h-[100svh] w-full items-center justify-center overflow-hidden bg-[#e9dbe6]">
      <img
        src={at('palace') ? dioramaSrc : closedSrc}
        alt=""
        aria-hidden
        className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-60 blur-2xl"
      />

      <div
        className="relative h-full w-full max-w-[520px] overflow-hidden sm:shadow-[0_0_80px_rgba(60,25,40,0.45)]"
        style={{ containerType: 'size' }}
      >
        {/* The pop-up scene, one paper layer at a time */}
        <motion.div
          className="absolute inset-0"
          initial={false}
          animate={{ scale: at('palace') ? 1.08 : 1.18, y: at('palace') ? '4%' : 0 }}
          transition={{ duration: 1.8, ease: EASE }}
        >
          <Scene>
            {at('open') ? (
              <motion.img
                src={dioramaSrc}
                alt="Pop-up storybook palace with the bride and groom under a flower arch"
                className={layer}
                draggable={false}
              />
            ) : (
              at('lifting') && (
                <>
                  <img src={emptyBook} alt="" className={layer} />
                  <motion.img
                    src={blankSpread}
                    alt=""
                    className={layer}
                    initial={{ opacity: 1 }}
                    animate={at('palace') ? { opacity: 0 } : { opacity: 1 }}
                    transition={{ duration: 0.75, delay: 0.15, ease: 'easeOut' }}
                  />
                  {!at('garden') &&
                    PAGE_PETALS.map((p, idx) => (
                      <motion.span
                        key={idx}
                        className="pointer-events-none absolute z-10 h-3.5 w-2.5 rounded-[70%_30%_65%_35%]"
                        style={{ left: p.x, top: p.y, background: p.c, boxShadow: '0 2px 4px rgba(120,40,70,0.22)' }}
                        initial={{ y: -110, x: -16, opacity: 0, rotate: p.rot - 50, scale: 0.7 }}
                        animate={{ y: 0, x: 0, opacity: 0.92, rotate: p.rot, scale: 1 }}
                        transition={{ duration: 1.05, delay: p.delay, ease: EASE }}
                        aria-hidden
                      />
                    ))}
                  <motion.img
                    src={pool}
                    alt=""
                    className={layer}
                    style={{ transformOrigin: '49% 66%' }}
                    initial={{ opacity: 0, scale: 0.16 }}
                    animate={at('palace') ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 1.15, delay: 0.25, ease: EASE }}
                  />
                  <motion.img
                    src={palace}
                    alt=""
                    className={layer}
                    style={{ transformOrigin: '49% 64%' }}
                    initial={{ opacity: 0, scaleX: 0.14, scaleY: 0.04 }}
                    animate={at('palace') ? { opacity: 1, scaleX: [0.14, 0.44, 1], scaleY: [0.04, 0.52, 1] } : {}}
                    transition={{ duration: 1.65, times: [0, 0.38, 1], ease: EASE, opacity: { duration: 0.18 } }}
                  />
                  {at('garden') && (
                    <>
                      <motion.img
                        src={peacocks}
                        alt=""
                        className={layer}
                        style={{ transformOrigin: '50% 61%' }}
                        initial={{ opacity: 0, scaleX: 0.7, scaleY: 0.05 }}
                        animate={{ opacity: 1, scaleX: 1, scaleY: 1 }}
                        transition={{ ...POP, opacity: { duration: 0.15 } }}
                      />
                      {[-1, 1].map((k) => (
                        <motion.img
                          key={k}
                          src={elephants}
                          alt=""
                          className={layer}
                          style={{ clipPath: k < 0 ? 'inset(0 50% 0 0)' : 'inset(0 0 0 50%)' }}
                          initial={{ x: `${k * 45}%` }}
                          animate={{ x: 0 }}
                          transition={{ duration: 0.95, delay: 0.1, ease: EASE }}
                        />
                      ))}
                    </>
                  )}
                  {at('couple') && (
                    <>
                      <motion.img
                        src={mandap}
                        alt=""
                        className={layer}
                        style={{ transformOrigin: '50% 61%' }}
                        initial={{ opacity: 0, scaleY: 0.03 }}
                        animate={{ opacity: 1, scaleY: 1 }}
                        transition={{ ...POP, opacity: { duration: 0.15 } }}
                      />
                      <motion.img
                        src={couple}
                        alt=""
                        className={layer}
                        style={{ transformOrigin: '50% 63%' }}
                        initial={{ opacity: 0, scaleY: 0.03 }}
                        animate={{ opacity: 1, scaleY: 1 }}
                        transition={{ ...POP, delay: 0.3, opacity: { duration: 0.15, delay: 0.3 } }}
                      />
                      <motion.img
                        src={dioramaSrc}
                        alt=""
                        className={layer}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.5, delay: 0.85 }}
                      />
                    </>
                  )}
                </>
              )
            )}

            {/* Paper birds & twinkling palace sparkles while the diorama is alive */}
            {at('palace') &&
              SPARKLES.map(([sx, sy, sd], idx) => (
                <motion.span
                  key={idx}
                  className="pointer-events-none absolute z-10 h-2 w-2 rounded-full bg-[#fff5c8] shadow-[0_0_10px_4px_rgba(255,214,120,0.8)]"
                  style={{ left: sx, top: sy }}
                  animate={{ opacity: [0.15, 0.95, 0.2], scale: [0.5, 1.35, 0.6] }}
                  transition={{ duration: 2.2, delay: sd, repeat: Infinity, ease: 'easeInOut' }}
                  aria-hidden
                />
              ))}

            {(step === 'palace' || step === 'garden') &&
              [
                [-26, -23, 0], [-14, -30, 0.15], [4, -27, 0.3], [18, -31, 0.1], [29, -22, 0.4], [-8, -35, 0.25], [14, -24, 0.55],
              ].map(([x, y, d]) => (
                <motion.svg
                  key={`${x}-${y}`}
                  viewBox="0 0 36 22"
                  className="pointer-events-none absolute top-[34%] left-1/2 w-[5%]"
                  initial={{ x: 0, y: 0, opacity: 0, scale: 0.4 }}
                  animate={{ x: `${x * 18}%`, y: `${y * 30}%`, opacity: [0, 1, 1, 0], scale: 1 }}
                  transition={{ duration: 2.2, delay: 0.7 + d, ease: 'easeOut' }}
                  aria-hidden
                >
                  <path className="bird-flap" d="M1 6 Q10 2 18 13 Q26 2 35 6 Q27 9 21 17 L15 17 Q9 9 1 6Z" fill="#fffaf7" stroke="#d9c6bf" strokeWidth="0.8" />
                </motion.svg>
              ))}
          </Scene>
        </motion.div>

        {/* Closed book: golden light aura bursts on the medallion before the cover turns on its spine */}
        <AnimatePresence>
          {!at('palace') && (
            <motion.div className="absolute inset-0" exit={{ opacity: 0 }} transition={{ duration: 0.65 }}>
              <Scene>
                <div className="absolute inset-0" style={{ perspective: '1500px' }}>
                  <img
                    src={closedSrc}
                    alt="Pink velvet storybook with a gold elephant"
                    className={`${layer} transition-opacity duration-500 ${at('lifting') ? 'opacity-20' : 'opacity-100'}`}
                    draggable={false}
                  />
                  {at('glowing') && (
                    <>
                      {/* Bright golden sunburst flare over the elephant medallion */}
                      <motion.div
                        className="pointer-events-none absolute top-[49%] left-[52%] -translate-x-1/2 -translate-y-1/2 rounded-full"
                        style={{
                          width: '68cqw',
                          height: '68cqw',
                          background: 'radial-gradient(circle, rgba(255,250,210,0.96) 0%, rgba(255,214,102,0.72) 28%, rgba(247,178,72,0.22) 56%, transparent 74%)',
                          mixBlendMode: 'screen',
                        }}
                        initial={{ scale: 0.25, opacity: 0 }}
                        animate={{ scale: at('lifting') ? [1.1, 1.45, 0.9] : [0.25, 1.15], opacity: at('lifting') ? [0.95, 0.7, 0] : [0, 1] }}
                        transition={{ duration: at('lifting') ? 0.9 : 0.55, ease: 'easeOut' }}
                        aria-hidden
                      />
                    </>
                  )}
                  {at('lifting') && (
                    <motion.div
                      className="absolute inset-0"
                      style={{ transformOrigin: '23.7% 48%', transformStyle: 'preserve-3d' }}
                      initial={{ transform: 'rotate3d(-0.56, 0.86, 0, 0deg)', opacity: 1 }}
                      animate={{ transform: 'rotate3d(-0.56, 0.86, 0, -154deg)', opacity: [1, 1, 0] }}
                      transition={{ duration: 1.35, ease: [0.42, 0.04, 0.3, 1], opacity: { duration: 1.35, times: [0, 0.78, 1] } }}
                    >
                      <img src={closedSrc} alt="" className={`${layer} [backface-visibility:hidden]`} style={{ clipPath: COVER }} />
                      <div
                        className="absolute inset-0 bg-[linear-gradient(125deg,#fdf7f2,#f4e6dc)] [backface-visibility:hidden]"
                        style={{ clipPath: COVER, transform: 'rotateY(180deg)' }}
                      />
                    </motion.div>
                  )}
                </div>
                {step === 'closed' && (
                  <motion.button
                    type="button"
                    onClick={openBook}
                    whileTap={{ scale: 0.95 }}
                    animate={{ scale: [1, 1.035, 1] }}
                    transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute top-[63.5%] left-1/2 -ml-[92px] h-[44px] w-[184px] cursor-pointer rounded-full bg-[#8a0b55] font-caps text-[0.72rem] tracking-[0.2em] text-white shadow-[0_8px_20px_rgba(70,10,40,0.45)]"
                  >
                    <span className="pointer-events-none absolute inset-[3px] rounded-full border border-[#e9a9cb]/70" aria-hidden />
                    <span className="mr-1.5 text-[0.5rem]">◆</span> TAP TO OPEN <span className="ml-1 text-[0.5rem]">◆</span>
                  </motion.button>
                )}
              </Scene>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Name banner, with the names focusing cleanly inside after the cloth settles */}
        <motion.div
          className="pointer-events-none absolute inset-x-0 top-[4.5%] z-20 px-3"
          initial={false}
          animate={at('banner') ? { opacity: 1, y: 0 } : { opacity: 0, y: -90 }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          <DoveBanner show={at('banner')}>
            <motion.h1
              className="font-script text-[clamp(1.5rem,7.8cqw,2.45rem)] leading-none whitespace-nowrap text-[#94205a]"
              initial={false}
              animate={at('banner') ? { opacity: 1, clipPath: 'inset(0 0% 0 0)' } : { opacity: 0, clipPath: 'inset(0 100% 0 0)' }}
              transition={{ duration: 0.95, delay: opened ? 0 : 0.72, ease: EASE }}
            >
              {COUPLE.groom} <span className="font-serif text-[0.62em] italic text-[#8d6b2c]">&amp;</span> {COUPLE.bride}
            </motion.h1>
          </DoveBanner>
        </motion.div>

        {/* Faceted 3D origami heart rises & floats gently in the arch sky niche */}
        <AnimatePresence>
          {(heart || opened) && at('couple') && (
            <motion.svg
              viewBox="0 0 60 54"
              className="pointer-events-none absolute top-[39%] left-1/2 z-10 -ml-5 w-10 drop-shadow-[0_6px_10px_rgba(120,25,55,0.32)]"
              initial={{ scale: 0, y: 24, opacity: 0 }}
              animate={{ scale: [0.92, 1.05, 0.94], y: [0, -5, 0], opacity: 1 }}
              transition={{
                scale: { duration: 2.8, repeat: Infinity, ease: 'easeInOut' },
                y: { duration: 2.8, repeat: Infinity, ease: 'easeInOut' },
                opacity: { duration: 0.5 },
              }}
              aria-hidden
            >
              <path d="M30 51 C14 39 3 28 3 16 C3 7 10 2 17 2 C23 2 28 6 30 11Z" fill="#f49ab0" />
              <path d="M30 51 C46 39 57 28 57 16 C57 7 50 2 43 2 C37 2 32 6 30 11Z" fill="#e56e8c" />
              <path d="M30 11 L20 26 L30 51 L40 26 Z" fill="#f8b6c7" opacity="0.55" />
            </motion.svg>
          )}
        </AnimatePresence>

        {/* The table melts into the page below */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-28 bg-gradient-to-t from-[#f6f1f9] via-[#f3dfe6]/55 to-transparent" aria-hidden />

        {at('open') ? (
          <motion.button
            type="button"
            onClick={() => document.getElementById('invitation')?.scrollIntoView({ behavior: 'smooth' })}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="absolute bottom-6 left-1/2 z-20 -ml-[58px] flex w-[116px] flex-col items-center rounded-full bg-[#fbf3f8]/85 pt-2.5 pb-2 text-[#6b4557] shadow-[0_4px_16px_rgba(80,40,60,0.18)]"
          >
            <span className="font-caps text-[0.66rem] tracking-[0.24em]">SCROLL</span>
            <svg viewBox="0 0 12 12" className="scroll-hint mt-0.5 h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden>
              <path d="M2 2 L6 5.5 L10 2 M2 6 L6 9.5 L10 6" />
            </svg>
          </motion.button>
        ) : (
          <button
            type="button"
            onClick={skip}
            className="absolute right-4 bottom-7 z-20 rounded-full bg-[#fbeef4]/85 px-5 py-2.5 font-caps text-[0.64rem] tracking-[0.2em] text-[#6b4557] shadow-sm"
          >
            SKIP
          </button>
        )}
      </div>
    </section>
  );
}
