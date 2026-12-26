// Opening 3D Velvet Pop-Up Storybook Choreography (matches 0s-8.5s of Video-20580.mp4):
// 1) Closed pink velvet cover -> golden glow burst on elephant medallion & ribbon unties
// 2) Pink velvet cover hinges open in 3D onto blank cream pages with falling crimson rose petals
// 3) Center miniature palace pops up from book crease -> expands into tiered palace + trees + flapping paper birds
// 4) Turquoise lotus pool shimmer + elephants & peacocks + floral arch + couple pop up
// 5) 3D pink origami heart blooms over mandap -> twin white doves unfurl the "Arjun & Kiara" ribbon banner!
import confetti from 'canvas-confetti';
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { COUPLE } from './data';

type Stage = 'closed' | 'glowing' | 'page-turn' | 'pop-stage1' | 'pop-stage2' | 'open';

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
  const [stage, setStage] = useState<Stage>(opened ? 'open' : 'closed');

  useEffect(() => {
    if (stage !== 'open') {
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = '';
      };
    }
    return undefined;
  }, [stage]);

  const handleOpenBook = () => {
    if (stage !== 'closed') return;
    navigator.vibrate?.(20);
    onStartMusic();

    // Beat 1: Golden medallion glow + ribbon release (0s -> 0.8s)
    setStage('glowing');

    // Beat 2: 3D Book Cover hinges open onto cream book pages + sprouting micro-palace (0.8s -> 2.1s)
    window.setTimeout(() => setStage('page-turn'), 800);

    // Beat 3: Stage 1 Pop-Up — Tiered ivory palace, trees & flapping origami birds rise (2.1s -> 3.6s)
    window.setTimeout(() => setStage('pop-stage1'), 2100);

    // Beat 4: Stage 2 Pop-Up — Lotus pool, elephants, peacocks, mandap & couple pop up (3.6s -> 5.1s)
    window.setTimeout(() => {
      setStage('pop-stage2');
      try {
        void confetti({
          particleCount: 28,
          spread: 58,
          origin: { y: 0.65 },
          colors: ['#ec9bb6', '#e6bd56', '#ffffff'],
        });
      } catch {
        /* ignore */
      }
    }, 3600);

    // Beat 5: Origami Heart blooms & Doves unfurl the Arjun & Kiara banner (5.1s)
    window.setTimeout(() => {
      document.body.style.overflow = '';
      setStage('open');
      onOpened();
    }, 5100);
  };

  const handleSkip = () => {
    onStartMusic();
    document.body.style.overflow = '';
    setStage('open');
    onOpened();
  };

  const scrollToInvite = () => {
    document.getElementById('invitation')?.scrollIntoView({ behavior: 'smooth' });
  };

  const showDiorama = stage === 'pop-stage1' || stage === 'pop-stage2' || stage === 'open';
  const showBanner = stage === 'open';

  return (
    <section
      className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-[#2b1d17]"
      style={{ perspective: '1800px' }}
    >
      {/* Ambient sunlit room frame on desktop viewports */}
      <img
        src={showDiorama ? dioramaSrc : closedSrc}
        alt=""
        aria-hidden
        className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-55 blur-2xl"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_25%,rgba(28,16,12,0.72)_100%)]"
        aria-hidden
      />

      {/* Centered Storybook Stage */}
      <div className="relative h-[100svh] w-full max-w-[520px] overflow-hidden shadow-[0_28px_90px_rgba(12,6,4,0.65)]">
        {/* UNDERLAY: Sunlit Table & Open Cream Book Base during page-turn -> pop-stage1 */}
        <div className="absolute inset-0 bg-[#3a251c]">
          <img
            src={dioramaSrc}
            alt=""
            className="h-full w-full object-cover object-center opacity-40 blur-sm"
            aria-hidden
          />
          {/* Blank Cream Book Gutter Base seen at Beat 2 ('page-turn') */}
          <AnimatePresence>
            {stage === 'page-turn' && (
              <motion.div
                className="absolute inset-x-6 top-[22svh] bottom-[15svh] flex items-center justify-center overflow-hidden rounded-sm border-2 border-[#d4ae64] bg-gradient-to-br from-[#fffefb] via-[#f8eff2] to-[#ecdde3] shadow-2xl"
                initial={{ opacity: 0, rotateX: 35, scale: 0.92 }}
                animate={{ opacity: 1, rotateX: 12, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7 }}
              >
                {/* Book Center Spine Crease */}
                <div className="h-full w-1 bg-gradient-to-r from-[#d2bcc5] via-[#efe3e8] to-[#d2bcc5]" />

                {/* Scattered Crimson Rose Petals resting on open pages (v3_01.png) */}
                {[
                  { x: '24%', y: '34%', r: 22 },
                  { x: '68%', y: '58%', r: -35 },
                  { x: '56%', y: '72%', r: 15 },
                  { x: '36%', y: '64%', r: -18 },
                ].map((pt, k) => (
                  <span
                    key={k}
                    className="pointer-events-none absolute h-3.5 w-5 rounded-[65%_35%_70%_30%] bg-gradient-to-br from-[#dc3462] to-[#f482a2] opacity-85 shadow-xs"
                    style={{ left: pt.x, top: pt.y, transform: `rotate(${pt.r}deg)` }}
                  />
                ))}

                {/* Micro Origami Palace Sprouting from Center Spine (fo_02.2.png) */}
                <motion.svg
                  viewBox="0 0 120 110"
                  className="absolute w-32 drop-shadow-md"
                  initial={{ scaleY: 0.05, y: 24, opacity: 0 }}
                  animate={{ scaleY: 1, y: 0, opacity: 1 }}
                  transition={{ duration: 0.95, ease: [0.22, 0.8, 0.28, 1] }}
                  style={{ transformOrigin: '50% 90%' }}
                >
                  <path d="M20 92 V56 H38 V44 L60 20 L82 44 V56 H100 V92 Z" fill="#f7eadc" stroke="#c89e64" strokeWidth="2" />
                  <path d="M60 10 V22 M44 92 V70 Q60 56 76 70 V92 Z" fill="#d9b27a" stroke="#b5894a" strokeWidth="1.5" />
                  <circle cx="60" cy="40" r="5" fill="#ffeaa0" />
                </motion.svg>

                {/* Turning Ghost Page Sweep */}
                <motion.div
                  className="absolute inset-y-0 left-1/2 w-1/2 origin-left bg-gradient-to-r from-[#efe2e7] to-[#fffefb] shadow-xl"
                  initial={{ rotateY: 0 }}
                  animate={{ rotateY: -165, opacity: 0 }}
                  transition={{ duration: 1.05, ease: [0.45, 0.05, 0.25, 1] }}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* STAGE 1 & STAGE 2 & OPEN DIORAMA LAYER */}
        <motion.div
          className="absolute inset-0"
          initial={false}
          animate={
            stage === 'open'
              ? { opacity: 1, scale: 1, rotateX: 0 }
              : stage === 'pop-stage2'
                ? { opacity: 1, scale: 0.99, rotateX: 3 }
                : stage === 'pop-stage1'
                  ? { opacity: 1, scale: 0.94, rotateX: 12 }
                  : { opacity: 0, scale: 0.84, rotateX: 25 }
          }
          transition={{ duration: 1.05, ease: [0.22, 0.8, 0.28, 1] }}
          style={{ transformOrigin: 'center 75%' }}
        >
          {/* Base Diorama Image: revealed in 2 staggered clip tiers for genuine pop-up depth */}
          <motion.img
            src={dioramaSrc}
            alt="Pop-up storybook paper palace with bride and groom"
            className="h-full w-full object-cover object-center select-none"
            draggable={false}
            initial={false}
            animate={
              stage === 'pop-stage1'
                ? { filter: 'brightness(1.03) saturate(0.95)', y: 8 }
                : { filter: 'brightness(1) saturate(1)', y: 0 }
            }
            transition={{ duration: 0.9 }}
          />

          {/* Stage 1 Ivory Paper Veil hiding foreground couple until Stage 2 pops them out */}
          <AnimatePresence>
            {stage === 'pop-stage1' && (
              <motion.div
                className="pointer-events-none absolute inset-x-[18%] top-[44%] bottom-[24%] rounded-t-[60px] bg-gradient-to-t from-[#faf0e6]/95 via-[#fdf8f3]/80 to-transparent blur-md"
                initial={{ opacity: 0.9 }}
                animate={{ opacity: 0.7 }}
                exit={{ opacity: 0, scaleY: 0.2 }}
                transition={{ duration: 0.85 }}
              />
            )}
          </AnimatePresence>

          {/* Flapping White Origami Birds rising upward into the sky during pop-stage1 */}
          <AnimatePresence>
            {(stage === 'pop-stage1' || stage === 'pop-stage2') && (
              <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
                {[
                  { x0: '42%', x1: '24%', d: 0 },
                  { x0: '52%', x1: '46%', d: 0.14 },
                  { x0: '56%', x1: '72%', d: 0.28 },
                  { x0: '46%', x1: '62%', d: 0.42 },
                ].map((b, i) => (
                  <motion.svg
                    key={i}
                    viewBox="0 0 36 24"
                    className="absolute top-[42%] w-8 drop-shadow-sm"
                    initial={{ left: b.x0, y: 0, opacity: 0, scale: 0.6 }}
                    animate={{ left: b.x1, y: -190, opacity: [0, 1, 1, 0], scale: 1.05 }}
                    transition={{ duration: 1.8, delay: b.d, ease: 'easeOut' }}
                  >
                    <path d="M2 14 Q10 4 18 12 Q26 4 34 14 Q24 10 18 16 Q12 10 2 14 Z" fill="#fffaf7" stroke="#d5c0b8" strokeWidth="1" />
                  </motion.svg>
                ))}
              </div>
            )}
          </AnimatePresence>

          {/* Sunlight & Bottom Table Vignettes */}
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-[#f8edf2]/55 via-[#f8edf2]/15 to-transparent"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#3a2016]/45 to-transparent"
            aria-hidden
          />

          {/* 3D Origami Heart Blooming above the Floral Mandap Arch (Beat 4 -> Beat 5) */}
          <motion.svg
            viewBox="0 0 60 56"
            className="pointer-events-none absolute top-[41.5%] left-1/2 z-10 w-10 -translate-x-1/2 drop-shadow-[0_6px_10px_rgba(120,25,55,0.4)] sm:w-12"
            initial={false}
            animate={
              stage === 'pop-stage2' || stage === 'open'
                ? { opacity: 1, scale: [0.3, 1.15, 1], y: [18, -2, 0] }
                : { opacity: 0, scale: 0.3 }
            }
            transition={{ duration: 0.9, ease: [0.22, 0.8, 0.28, 1] }}
            aria-hidden
          >
            <path d="M30 50 C14 38 4 27 4 16 C4 8 10 3 17.5 3 C23 3 27.5 6.5 30 11 C32.5 6.5 37 3 42.5 3 C50 3 56 8 56 16 C56 27 46 38 30 50 Z" fill="#ea789b" stroke="#ffd8e4" strokeWidth="1.2" />
            <path d="M30 11 L30 50" stroke="#c84c74" strokeWidth="1.5" opacity="0.7" />
          </motion.svg>

          {/* Top Satin Banner Unfurling as Twin White Doves Swoop In ("Arjun & Kiara") */}
          <motion.div
            className="pointer-events-none absolute inset-x-0 top-[8.5svh] z-20 flex justify-center px-5"
            initial={false}
            animate={showBanner ? { opacity: 1, y: 0, scaleX: 1 } : { opacity: 0, y: -18, scaleX: 0.45 }}
            transition={{ duration: 0.95, ease: [0.22, 0.8, 0.28, 1] }}
          >
            <div className="relative flex w-full max-w-[360px] items-center justify-center">
              <motion.svg
                viewBox="0 0 64 52"
                className="-mr-4 -mt-3 h-12 w-12 shrink-0 drop-shadow-md sm:h-14 sm:w-14"
                fill="none"
                animate={showBanner ? { x: 0, y: [0, -3, 0] } : { x: -45, y: -25 }}
                transition={{ y: { duration: 2.8, repeat: Infinity, ease: 'easeInOut' }, x: { duration: 0.9 } }}
              >
                <path d="M24 22 C14 8 6 12 10 24 C14 32 24 34 34 30 Z" fill="#fff9fb" stroke="#d5c2cc" strokeWidth="1.2" />
                <path d="M28 24 C20 12 14 4 22 6 C30 10 34 18 34 26 Z" fill="#ffffff" stroke="#d5c2cc" strokeWidth="1.2" />
                <circle cx="40" cy="24" r="7" fill="#fff9fb" stroke="#d5c2cc" strokeWidth="1.1" />
                <circle cx="42.5" cy="23" r="1.2" fill="#4e303c" />
                <path d="M46 24 L52 25 L46 27 Z" fill="#d9975a" />
              </motion.svg>

              <div className="foil-shimmer relative flex-1 rounded-[50%/16%] border border-[#dbb582] bg-gradient-to-b from-[#fffdfa] to-[#f9edf2] px-6 py-3 text-center shadow-[0_14px_30px_-10px_rgba(70,30,45,0.45)]">
                <div className="pointer-events-none absolute inset-1 rounded-[50%/16%] border border-[#e8cfa5]/70" />
                <h1 className="font-script text-[2.3rem] leading-none text-[#8b1c4c] sm:text-[2.6rem]">
                  {COUPLE.groom} <span className="font-serif text-[1.15rem] italic text-[#9b6c7a]">&amp;</span>{' '}
                  {COUPLE.bride}
                </h1>
              </div>

              <motion.svg
                viewBox="0 0 64 52"
                className="-ml-4 -mt-3 h-12 w-12 shrink-0 -scale-x-100 drop-shadow-md sm:h-14 sm:w-14"
                fill="none"
                animate={showBanner ? { x: 0, y: [0, -3, 0] } : { x: 45, y: -25 }}
                transition={{ y: { duration: 2.8, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }, x: { duration: 0.9 } }}
              >
                <path d="M24 22 C14 8 6 12 10 24 C14 32 24 34 34 30 Z" fill="#fff9fb" stroke="#d5c2cc" strokeWidth="1.2" />
                <path d="M28 24 C20 12 14 4 22 6 C30 10 34 18 34 26 Z" fill="#ffffff" stroke="#d5c2cc" strokeWidth="1.2" />
                <circle cx="40" cy="24" r="7" fill="#fff9fb" stroke="#d5c2cc" strokeWidth="1.1" />
                <circle cx="42.5" cy="23" r="1.2" fill="#4e303c" />
                <path d="M46 24 L52 25 L46 27 Z" fill="#d9975a" />
              </motion.svg>
            </div>
          </motion.div>

          {/* Twinkling Fairy-Light Sparkles across the Palace */}
          <div className="pointer-events-none absolute inset-0" aria-hidden>
            {[
              [22, 42], [35, 34], [50, 29], [68, 36], [76, 48], [28, 56], [62, 54],
            ].map(([x, y], i) => (
              <motion.span
                key={i}
                className="absolute h-1.5 w-1.5 rounded-full bg-[#fff5cf] shadow-[0_0_8px_2px_rgba(255,225,130,0.9)]"
                style={{ left: `${x}%`, top: `${y}%` }}
                animate={{ opacity: [0.25, 1, 0.25], scale: [0.8, 1.35, 0.8] }}
                transition={{ duration: 2 + i * 0.35, repeat: Infinity, ease: 'easeInOut' }}
              />
            ))}
          </div>

          {/* Bottom Frosted SCROLL CTA */}
          {stage === 'open' && (
            <motion.button
              type="button"
              onClick={scrollToInvite}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center rounded-full border border-white/75 bg-white/82 px-7 py-2 text-[#5c3244] shadow-[0_8px_24px_rgba(35,16,24,0.28)] backdrop-blur-md transition hover:bg-white"
            >
              <span className="font-sans text-[0.72rem] font-medium tracking-[0.26em]">SCROLL</span>
              <motion.span
                className="-mt-0.5 text-xs text-[#8b1c4c]"
                animate={{ y: [0, 3, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                ⌄
              </motion.span>
            </motion.button>
          )}
        </motion.div>

        {/* LAYER 3: Closed Pink Velvet & Gold Elephant Storybook Cover (glows & swings open in 3D!) */}
        <AnimatePresence>
          {(stage === 'closed' || stage === 'glowing') && (
            <motion.div
              className="absolute inset-0 z-40 origin-left"
              exit={{ rotateY: -108, opacity: 0 }}
              transition={{ duration: 1.15, ease: [0.42, 0.05, 0.22, 1] }}
              style={{ transformStyle: 'preserve-3d' }}
            >
              <img
                src={closedSrc}
                alt="Arjun & Kiara pink velvet wedding storybook"
                className="h-full w-full object-cover object-center select-none"
                draggable={false}
              />

              {/* Beat 1: Radiant Golden Glow Burst over Elephant Medallion on Tap (fo_01.5.png) */}
              {stage === 'glowing' && (
                <motion.div
                  className="pointer-events-none absolute top-[49%] left-1/2 z-30 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,248,200,0.96)_0%,rgba(255,212,112,0.7)_42%,transparent_72%)] blur-xs"
                  initial={{ scale: 0.4, opacity: 0 }}
                  animate={{ scale: [0.4, 1.4, 1.1], opacity: [0, 1, 0.85] }}
                  transition={{ duration: 0.78, ease: 'easeOut' }}
                />
              )}

              {/* ◆ TAP TO OPEN ◆ Pill Button */}
              {stage === 'closed' && (
                <motion.button
                  type="button"
                  onClick={handleOpenBook}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  className="foil-shimmer absolute bottom-[22svh] left-1/2 z-20 -translate-x-1/2 cursor-pointer whitespace-nowrap rounded-full border border-[#f5b4ce]/70 bg-gradient-to-b from-[#a8185a] to-[#7f0e40] px-7 py-2.5 font-sans text-[0.8rem] font-medium tracking-[0.22em] text-white shadow-[0_12px_28px_rgba(70,10,36,0.5)]"
                >
                  ♦ &nbsp;TAP TO OPEN&nbsp; ♦
                </motion.button>
              )}

              {/* SKIP Pill during closed/opening */}
              <button
                type="button"
                onClick={handleSkip}
                className="absolute right-4 bottom-5 z-20 rounded-full border border-white/65 bg-white/75 px-4 py-1.5 font-sans text-[0.68rem] font-medium tracking-[0.22em] text-[#5e3645] shadow-md backdrop-blur-sm transition hover:bg-white"
              >
                SKIP
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Keep SKIP available through intermediate pop stages until banner arrives */}
        {(stage === 'page-turn' || stage === 'pop-stage1' || stage === 'pop-stage2') && (
          <button
            type="button"
            onClick={handleSkip}
            className="absolute right-4 bottom-5 z-50 rounded-full border border-white/65 bg-white/75 px-4 py-1.5 font-sans text-[0.68rem] font-medium tracking-[0.22em] text-[#5e3645] shadow-md backdrop-blur-sm transition hover:bg-white"
          >
            SKIP
          </button>
        )}
      </div>
    </section>
  );
}
