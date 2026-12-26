// Opening 3D Velvet Pop-Up Storybook Experience:
// Closed pink velvet elephant-medallion cover -> TAP TO OPEN -> 3D page turn with rose petals ->
// Bursting 3D origami palace diorama hero with Arjun & Kiara dove banner + SCROLL CTA.
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { COUPLE } from './data';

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
  const [stage, setStage] = useState<'closed' | 'turning' | 'done'>(opened ? 'done' : 'closed');

  useEffect(() => {
    if (stage === 'closed' || stage === 'turning') {
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = '';
      };
    }
    return undefined;
  }, [stage]);

  const handleOpenBook = () => {
    if (stage !== 'closed') return;
    navigator.vibrate?.(18);
    onStartMusic();
    setStage('turning');
    window.setTimeout(() => {
      document.body.style.overflow = '';
      setStage('done');
      onOpened();
    }, 1500);
  };

  const handleSkip = () => {
    onStartMusic();
    document.body.style.overflow = '';
    setStage('done');
    onOpened();
  };

  const scrollToInvite = () => {
    document.getElementById('invitation')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-[#2b1d17]"
      style={{ perspective: '1800px' }}
    >
      {/* Ambient blurred room backdrop on wide desktop screens */}
      <img
        src={stage === 'done' ? dioramaSrc : closedSrc}
        alt=""
        aria-hidden
        className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-55 blur-2xl"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_25%,rgba(28,16,12,0.72)_100%)]"
        aria-hidden
      />

      {/* Centered Storybook Stage (full-bleed mobile, refined centered 9:16 theatre on desktop) */}
      <div className="relative h-[100svh] w-full max-w-[520px] overflow-hidden shadow-[0_28px_90px_rgba(12,6,4,0.65)]">
        {/* LAYER 1: Pop-Up 3D Origami Palace Diorama (always mounted beneath, pops up on open!) */}
        <motion.div
          className="absolute inset-0"
          initial={false}
          animate={
            stage === 'done'
              ? { scale: 1, opacity: 1, rotateX: 0 }
              : stage === 'turning'
                ? { scale: 0.94, opacity: 1, rotateX: 10 }
                : { scale: 0.88, opacity: 0.2, rotateX: 18 }
          }
          transition={{ duration: 1.05, ease: [0.22, 0.8, 0.28, 1] }}
          style={{ transformOrigin: 'center bottom' }}
        >
          <img
            src={dioramaSrc}
            alt="Pop-up storybook paper palace with bride and groom"
            className="h-full w-full object-cover object-center select-none"
            draggable={false}
          />

          {/* Warm sunlit vignette for readable banner & button */}
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-[#f8edf2]/55 via-[#f8edf2]/15 to-transparent"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#3a2016]/45 to-transparent"
            aria-hidden
          />

          {/* Top Satin Ribbon Banner Held by Two White Doves: "Arjun & Kiara" */}
          <motion.div
            className="pointer-events-none absolute inset-x-0 top-[9svh] z-20 flex justify-center px-5"
            initial={false}
            animate={stage === 'done' ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: -16, scale: 0.94 }}
            transition={{ duration: 0.85, delay: 0.25, ease: [0.22, 0.8, 0.28, 1] }}
          >
            <div className="relative flex w-full max-w-[360px] items-center justify-center">
              {/* Left Dove */}
              <svg viewBox="0 0 64 52" className="-mr-4 -mt-3 h-12 w-12 shrink-0 drop-shadow-md sm:h-14 sm:w-14" fill="none">
                <path d="M24 22 C14 8 6 12 10 24 C14 32 24 34 34 30 Z" fill="#fff9fb" stroke="#d5c2cc" strokeWidth="1.2" />
                <path d="M28 24 C20 12 14 4 22 6 C30 10 34 18 34 26 Z" fill="#ffffff" stroke="#d5c2cc" strokeWidth="1.2" />
                <circle cx="40" cy="24" r="7" fill="#fff9fb" stroke="#d5c2cc" strokeWidth="1.1" />
                <circle cx="42.5" cy="23" r="1.2" fill="#4e303c" />
                <path d="M46 24 L52 25 L46 27 Z" fill="#d9975a" />
              </svg>

              {/* Curved Ribbon Card */}
              <div className="relative flex-1 rounded-[50%/16%] border border-[#dbb582] bg-gradient-to-b from-[#fffdfa] to-[#f9edf2] px-6 py-3 text-center shadow-[0_14px_30px_-10px_rgba(70,30,45,0.45)]">
                <div className="pointer-events-none absolute inset-1 rounded-[50%/16%] border border-[#e8cfa5]/70" />
                <h1 className="font-script text-[2.3rem] leading-none text-[#8b1c4c] sm:text-[2.6rem]">
                  {COUPLE.groom} <span className="font-serif text-[1.15rem] italic text-[#9b6c7a]">&amp;</span>{' '}
                  {COUPLE.bride}
                </h1>
              </div>

              {/* Right Dove */}
              <svg viewBox="0 0 64 52" className="-ml-4 -mt-3 h-12 w-12 shrink-0 -scale-x-100 drop-shadow-md sm:h-14 sm:w-14" fill="none">
                <path d="M24 22 C14 8 6 12 10 24 C14 32 24 34 34 30 Z" fill="#fff9fb" stroke="#d5c2cc" strokeWidth="1.2" />
                <path d="M28 24 C20 12 14 4 22 6 C30 10 34 18 34 26 Z" fill="#ffffff" stroke="#d5c2cc" strokeWidth="1.2" />
                <circle cx="40" cy="24" r="7" fill="#fff9fb" stroke="#d5c2cc" strokeWidth="1.1" />
                <circle cx="42.5" cy="23" r="1.2" fill="#4e303c" />
                <path d="M46 24 L52 25 L46 27 Z" fill="#d9975a" />
              </svg>
            </div>
          </motion.div>

          {/* Twinkling fairy-light sparkles overlay */}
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
          {stage === 'done' && (
            <motion.button
              type="button"
              onClick={scrollToInvite}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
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

        {/* LAYER 2: 3D Flipping Ivory Page Turn Effect during 'turning' stage */}
        <AnimatePresence>
          {stage === 'turning' && (
            <motion.div
              className="pointer-events-none absolute inset-0 z-30 origin-left bg-gradient-to-br from-[#fffdf9] via-[#f7eef2] to-[#ecd9e2] shadow-2xl"
              initial={{ rotateY: 0, opacity: 1 }}
              animate={{ rotateY: -108, opacity: 0 }}
              transition={{ duration: 1.15, delay: 0.25, ease: [0.4, 0.05, 0.2, 1] }}
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Rose petals tumbling off the turning page */}
              <div className="flex h-full w-full items-center justify-center">
                <div className="h-32 w-32 rounded-full bg-gradient-to-tr from-[#e06d95]/20 to-transparent blur-xl" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* LAYER 3: Closed Pink Velvet & Gold Filigree Elephant Storybook Cover */}
        <AnimatePresence>
          {stage === 'closed' && (
            <motion.div
              className="absolute inset-0 z-40 origin-left"
              exit={{ rotateY: -96, opacity: 0 }}
              transition={{ duration: 0.85, ease: [0.45, 0.05, 0.25, 1] }}
              style={{ transformStyle: 'preserve-3d' }}
            >
              <img
                src={closedSrc}
                alt="Arjun & Kiara pink velvet wedding storybook"
                className="h-full w-full object-cover object-center select-none"
                draggable={false}
              />

              {/* ◆ TAP TO OPEN ◆ Deep Magenta Pill Button */}
              <motion.button
                type="button"
                onClick={handleOpenBook}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="foil-shimmer absolute bottom-[22svh] left-1/2 z-20 -translate-x-1/2 cursor-pointer whitespace-nowrap rounded-full border border-[#f5b4ce]/70 bg-gradient-to-b from-[#a8185a] to-[#7f0e40] px-7 py-2.5 font-sans text-[0.8rem] font-medium tracking-[0.22em] text-white shadow-[0_12px_28px_rgba(70,10,36,0.5)]"
              >
                ♦ &nbsp;TAP TO OPEN&nbsp; ♦
              </motion.button>

              {/* SKIP Frosted Pill Bottom-Right */}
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
      </div>
    </section>
  );
}
