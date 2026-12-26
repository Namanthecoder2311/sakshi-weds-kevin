// Interactive Rajasthani palace double-doors opening sequence:
// Closed doors show unified Kundan clasp bar + rotating flower; tap rotates the flower,
// splits the clasp across the two hinged doors, swings them open in 3D, and reveals the garland & swing hero.
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { COUPLE, INVITE_TEXT } from './data';
import { celebrateJoy } from './motion';
import { ClaspBar, ClaspFullBar, GaneshMark, LotusMedallion } from './ornaments';

export function Doors({
  doorLeftSrc,
  doorRightSrc,
  garlandSrc,
  onStart,
  onOpened,
}: {
  doorLeftSrc: string;
  doorRightSrc: string;
  garlandSrc: string;
  onStart: () => void;
  onOpened: () => void;
}) {
  const [stage, setStage] = useState<'closed' | 'turning' | 'opening' | 'gone'>('closed');

  useEffect(() => {
    if (stage === 'closed') {
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = '';
      };
    }
    return undefined;
  }, [stage]);

  const openDoors = () => {
    if (stage !== 'closed') return;
    navigator.vibrate?.(20);
    onStart();
    setStage('turning');
    window.setTimeout(() => {
      celebrateJoy();
      setStage('opening');
    }, 520);
    window.setTimeout(() => {
      document.body.style.overflow = '';
      setStage('gone');
      onOpened();
    }, 2500);
  };

  const skip = () => {
    if (stage === 'gone') return;
    onStart();
    document.body.style.overflow = '';
    setStage('gone');
    onOpened();
  };

  if (stage === 'gone') return null;

  const isOpening = stage === 'opening';

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#eef3e3]"
      animate={{ opacity: isOpening ? [1, 1, 0] : 1 }}
      transition={{ duration: 1.95, times: [0, 0.72, 1], ease: 'easeInOut' }}
    >
      {/* Revealed behind the parting seam: jasmine & pink rose toran garland + soft pink silk */}
      <motion.div
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={isOpening ? { opacity: [0, 1, 1, 0], scale: [0.96, 1.02, 1.08] } : { opacity: 0 }}
        transition={{ duration: 1.85, ease: 'easeOut' }}
      >
        <div className="relative flex h-full w-full max-w-[540px] items-center justify-center overflow-hidden bg-gradient-to-b from-[#fdf0f4] via-[#fae0e9] to-[#f7d0df]">
          {garlandSrc ? (
            <img
              src={garlandSrc}
              alt=""
              className="h-full w-auto max-w-[270px] object-cover drop-shadow-[0_12px_28px_rgba(110,40,65,0.28)]"
            />
          ) : (
            <div className="h-full w-24 bg-gradient-to-b from-[#fff5f8] via-[#f7a8c2] to-[#e76792]" />
          )}
        </div>
      </motion.div>

      {/* Subtle palace side wash on wide desktop viewports */}
      <div
        className="pointer-events-none absolute inset-0 hidden bg-[radial-gradient(circle_at_center,transparent_28%,rgba(220,231,208,0.88)_100%)] md:block"
        aria-hidden
      />

      {/* 3D Double Doors Stage */}
      <div
        className="relative flex h-full w-full max-w-[540px] shadow-[0_24px_80px_rgba(50,45,30,0.24)]"
        style={{ perspective: '1600px' }}
      >
        {/* Left Door */}
        <motion.div
          className="relative h-full w-1/2 overflow-hidden"
          style={{ transformOrigin: 'left center', transformStyle: 'preserve-3d' }}
          animate={isOpening ? { rotateY: -102, opacity: 0.92 } : { rotateY: 0, opacity: 1 }}
          transition={{ duration: 1.55, ease: [0.35, 0.05, 0.2, 1] }}
        >
          <img
            src={doorLeftSrc}
            alt=""
            className="h-full w-full object-cover object-right saturate-[1.12] contrast-[1.03] select-none"
            draggable={false}
          />
          {/* Left half of clasp bar revealed only once doors begin swinging */}
          {isOpening && (
            <div className="pointer-events-none absolute top-[54%] right-0 z-10 w-[132px] -translate-y-1/2 sm:w-[155px]">
              <ClaspBar side="left" className="drop-shadow-[0_6px_12px_rgba(65,35,10,0.38)]" />
            </div>
          )}
        </motion.div>

        {/* Right Door */}
        <motion.div
          className="relative h-full w-1/2 overflow-hidden"
          style={{ transformOrigin: 'right center', transformStyle: 'preserve-3d' }}
          animate={isOpening ? { rotateY: 102, opacity: 0.92 } : { rotateY: 0, opacity: 1 }}
          transition={{ duration: 1.55, ease: [0.35, 0.05, 0.2, 1] }}
        >
          <img
            src={doorRightSrc}
            alt=""
            className="h-full w-full object-cover object-left saturate-[1.12] contrast-[1.03] select-none"
            draggable={false}
          />
          {/* Right half + flower brooch travel with the right door on open */}
          {isOpening && (
            <div className="pointer-events-none absolute top-[54%] -left-[32px] z-10 w-[184px] -translate-y-1/2 sm:-left-[38px] sm:w-[216px]">
              <ClaspBar side="right" className="drop-shadow-[0_6px_12px_rgba(65,35,10,0.38)]" />
            </div>
          )}
        </motion.div>

        {/* Center vertical hairline door seam when closed */}
        {!isOpening && (
          <div className="pointer-events-none absolute inset-y-0 left-1/2 z-10 w-px -translate-x-1/2 bg-[#b5ab94]/65" aria-hidden />
        )}

        {/* Typography overlay on closed doors */}
        <AnimatePresence>
          {!isOpening && (
            <motion.div
              className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center px-6 pt-[17vh] text-center sm:pt-[17.5vh]"
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28 }}
            >
              <GaneshMark className="h-9 w-11 text-[#8f244c] sm:h-10 sm:w-12" />
              <div className="mt-1.5 flex items-center gap-3 text-[#656258]">
                <span className="h-px w-8 bg-[#b8b3a6]" />
                <span className="text-[1.02rem] font-medium tracking-wide">{INVITE_TEXT.blessingDoor}</span>
                <span className="h-px w-8 bg-[#b8b3a6]" />
              </div>

              <h1 className="mt-2.5 flex items-baseline justify-center gap-2 leading-none">
                <span className="font-serif text-[3.15rem] font-normal tracking-tight text-[#2f302c] sm:text-[3.55rem]">
                  {COUPLE.bride}
                </span>
                <span className="font-serif text-[1.45rem] italic text-[#5d5a51]">&amp;</span>
                <span className="font-script text-[3.8rem] text-[#9e2152] sm:text-[4.25rem]">
                  {COUPLE.groom}
                </span>
              </h1>

              <p className="mt-2 font-serif text-[1.06rem] tracking-wide text-[#56534a] sm:text-[1.15rem]">
                {COUPLE.dateLine} <span className="mx-1.5 text-[0.75em] text-[#9e2152]">◆</span> {COUPLE.city}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Interactive Unified Kundan Door Clasp & Rotating Center Flower (closed & turning states) */}
        {!isOpening && (
          <div className="absolute top-[54%] left-1/2 z-30 flex w-[280px] -translate-x-1/2 -translate-y-1/2 flex-col items-center sm:w-[324px]">
            {/* Curved turn arrow hint above center flower */}
            <motion.svg
              viewBox="0 0 64 26"
              className="pointer-events-none mb-2 w-14 text-[#5e5a50]"
              animate={stage === 'closed' ? { opacity: [0.65, 1, 0.65] } : { opacity: 0 }}
              transition={{ duration: 2.2, repeat: Infinity }}
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 20 C22 6 42 6 52 17" />
              <path d="M46 18 L53 18 L51 11" />
            </motion.svg>

            <button
              type="button"
              onClick={openDoors}
              aria-label="Turn the flower to open the wedding invitation"
              className="group relative flex w-full cursor-pointer items-center justify-center focus:outline-none"
            >
              <ClaspFullBar className="drop-shadow-[0_7px_14px_rgba(65,35,10,0.42)] transition-transform duration-300 group-hover:scale-[1.02]" />
              {/* Spinning Kundan Flower right over center ruby clasp */}
              <motion.div
                className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                animate={stage === 'turning' ? { rotate: 180, scale: 1.06 } : { rotate: [0, 6, 0, -5, 0] }}
                transition={
                  stage === 'turning'
                    ? { duration: 0.5, ease: [0.22, 0.8, 0.28, 1] }
                    : { duration: 4.5, repeat: Infinity, ease: 'easeInOut' }
                }
              >
                <LotusMedallion size={64} className="drop-shadow-[0_3px_8px_rgba(70,25,15,0.42)]" />
              </motion.div>
            </button>

            <motion.p
              className="pointer-events-none mt-4 text-center font-serif text-[1.12rem] italic text-[#4d4a41] drop-shadow-[0_1px_2px_rgba(255,255,255,0.9)]"
              animate={stage === 'closed' ? { opacity: 1 } : { opacity: 0 }}
            >
              {INVITE_TEXT.turnPrompt}
            </motion.p>
          </div>
        )}

        {/* Bottom-right Skip opening pill */}
        <button
          type="button"
          onClick={skip}
          className="absolute right-4 bottom-4 z-30 rounded-full border border-[#e3dac5] bg-white/88 px-4 py-1.5 font-serif text-[0.94rem] italic underline underline-offset-4 text-[#4c4840] shadow-[0_4px_14px_rgba(0,0,0,0.12)] backdrop-blur-sm transition hover:bg-white"
        >
          {INVITE_TEXT.skipOpening}
        </button>
      </div>
    </motion.div>
  );
}
