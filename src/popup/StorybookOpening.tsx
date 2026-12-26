// The opening: tap the velvet book, its cover lifts, the palace unfolds from the blank pages with the
// lotus pool, then the elephants, peacocks, flower arch and couple, and two doves bring the name banner.
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import couple from '../assets/popup-book/layers/couple.webp';
import elephants from '../assets/popup-book/layers/elephants.webp';
import emptyBook from '../assets/popup-book/layers/base.webp';
import mandap from '../assets/popup-book/layers/mandap.webp';
import palace from '../assets/popup-book/layers/palace.webp';
import peacocks from '../assets/popup-book/layers/peacocks.webp';
import pool from '../assets/popup-book/layers/pool.webp';
import { COUPLE } from './data';
import { DoveBanner } from './ornaments';

// closed → lifting → palace → garden → couple → banner → open
const STEPS = ['closed', 'lifting', 'palace', 'garden', 'couple', 'banner', 'open'] as const;
type Step = (typeof STEPS)[number];
const TIMES: [Step, number][] = [
  ['lifting', 350],
  ['palace', 1650],
  ['garden', 3400],
  ['couple', 4300],
  ['banner', 5500],
  ['open', 7600],
];
const LAYERS = [emptyBook, palace, pool, elephants, peacocks, mandap, couple];

const EASE = [0.22, 0.8, 0.28, 1] as const;
const POP = { type: 'spring', stiffness: 120, damping: 14 } as const;
// The cover's outline on the 900 × 1600 picture, and the spine it turns on.
const COVER = 'polygon(41.9% 32.5%, 92.7% 41%, 62.4% 73.9%, 5.6% 63.6%)';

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
  const [heart, setHeart] = useState(false);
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
    setHeart(false);
    setStep('open');
    onOpened();
  };

  const openBook = () => {
    if (step !== 'closed') return;
    navigator.vibrate?.(20);
    onStartMusic();
    timers.current = TIMES.map(([s, ms]) => window.setTimeout(() => (s === 'open' ? finish() : setStep(s)), ms));
    timers.current.push(window.setTimeout(() => setHeart(true), 6300), window.setTimeout(() => setHeart(false), 7500));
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
                    src={pool}
                    alt=""
                    className={layer}
                    style={{ transformOrigin: '49% 66%' }}
                    initial={{ opacity: 0, scale: 0.2 }}
                    animate={at('palace') ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 1.1, delay: 0.35, ease: EASE }}
                  />
                  <motion.img
                    src={palace}
                    alt=""
                    className={layer}
                    style={{ transformOrigin: '49% 64%' }}
                    initial={{ opacity: 0, scaleX: 0.16, scaleY: 0.05 }}
                    animate={at('palace') ? { opacity: 1, scaleX: [0.16, 0.42, 1], scaleY: [0.05, 0.5, 1] } : {}}
                    transition={{ duration: 1.7, times: [0, 0.4, 1], ease: 'easeInOut', opacity: { duration: 0.2 } }}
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

            {/* Paper birds leave the palace as it unfolds */}
            {(step === 'palace' || step === 'garden') &&
              [
                [-26, -23, 0], [-14, -30, 0.15], [4, -27, 0.3], [18, -31, 0.1], [29, -22, 0.4],
              ].map(([x, y, d]) => (
                <motion.svg
                  key={x}
                  viewBox="0 0 36 22"
                  className="pointer-events-none absolute top-[34%] left-1/2 w-[5%]"
                  initial={{ x: 0, y: 0, opacity: 0, scale: 0.4 }}
                  animate={{ x: `${x * 18}%`, y: `${y * 30}%`, opacity: [0, 1, 1, 0], scale: 1 }}
                  transition={{ duration: 2.2, delay: 0.9 + d, ease: 'easeOut' }}
                  aria-hidden
                >
                  <path className="bird-flap" d="M1 6 Q10 2 18 13 Q26 2 35 6 Q27 9 21 17 L15 17 Q9 9 1 6Z" fill="#fffaf7" stroke="#d9c6bf" strokeWidth="0.8" />
                </motion.svg>
              ))}
          </Scene>
        </motion.div>

        {/* Closed book: the table fades away while the cover turns on its spine */}
        <AnimatePresence>
          {!at('palace') && (
            <motion.div className="absolute inset-0" exit={{ opacity: 0 }} transition={{ duration: 0.55 }}>
              <Scene>
                <div className="absolute inset-0" style={{ perspective: '1500px' }}>
                  <img src={closedSrc} alt="Pink velvet storybook with a gold elephant" className={layer} draggable={false} />
                  {at('lifting') && (
                    <>
                      <div
                        className="absolute inset-0 bg-[linear-gradient(115deg,#efe3e4_20%,#fffdfb_45%,#f7eef0_85%)]"
                        style={{ clipPath: COVER }}
                      />
                      <motion.div
                        className="absolute inset-0"
                        style={{ transformOrigin: '23.7% 48%' }}
                        initial={{ transform: 'rotate3d(-0.56, 0.86, 0, 0deg)', opacity: 1 }}
                        animate={{ transform: 'rotate3d(-0.56, 0.86, 0, -150deg)', opacity: [1, 1, 0] }}
                        transition={{ duration: 1.25, ease: [0.45, 0.05, 0.35, 1], opacity: { duration: 1.25, times: [0, 0.75, 1] } }}
                      >
                        <img src={closedSrc} alt="" className={layer} style={{ clipPath: COVER }} />
                      </motion.div>
                    </>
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

        {/* Name banner, with the names writing in after the cloth is up */}
        <motion.div
          className="pointer-events-none absolute inset-x-0 top-[3.5%] z-20 px-1"
          initial={false}
          animate={at('banner') ? { opacity: 1, y: 0 } : { opacity: 0, y: -90 }}
          transition={{ duration: 0.95, ease: EASE }}
        >
          <DoveBanner show={at('banner')}>
            <motion.h1
              className="font-script text-[clamp(1.6rem,8.6cqw,2.6rem)] leading-none whitespace-nowrap text-[#94205a]"
              initial={false}
              animate={at('banner') ? { opacity: 1, filter: 'blur(0px)' } : { opacity: 0, filter: 'blur(7px)' }}
              transition={{ duration: 0.9, delay: opened ? 0 : 0.9 }}
            >
              {COUPLE.groom} <span className="font-serif text-[0.62em] italic text-[#a98a4a]">&amp;</span> {COUPLE.bride}
            </motion.h1>
          </DoveBanner>
        </motion.div>

        {/* A folded paper heart rises over the arch, then closes again */}
        <AnimatePresence>
          {heart && (
            <motion.svg
              viewBox="0 0 60 54"
              className="pointer-events-none absolute top-[37%] left-1/2 z-10 -ml-7 w-14 drop-shadow-[0_6px_8px_rgba(120,25,55,0.35)]"
              initial={{ scaleX: 0, y: 24, opacity: 0 }}
              animate={{ scaleX: 1, y: 0, opacity: 1 }}
              exit={{ scaleX: 0, y: -10, opacity: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
              aria-hidden
            >
              <path d="M30 51 C14 39 3 28 3 16 C3 7 10 2 17 2 C23 2 28 6 30 11Z" fill="#f4a3b4" />
              <path d="M30 51 C46 39 57 28 57 16 C57 7 50 2 43 2 C37 2 32 6 30 11Z" fill="#e87f97" />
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
