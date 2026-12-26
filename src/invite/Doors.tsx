// Interactive Rajasthani palace double-doors opening sequence:
// Tap the jeweled flower clasp -> flower rotates, clasp unlocks, 3D double doors swing open,
// revealing a lush jasmine-rose garland and parting silk curtain over the Udaipur swing scene.
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { COUPLE, INVITE_TEXT } from './data';
import { celebrateJoy } from './motion';
import { ClaspBar, GaneshMark, LotusMedallion } from './ornaments';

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
      {/* Revealed behind the opening seam: jasmine & pink rose toran garland + soft pink silk */}
      <motion.div
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={isOpening ? { opacity: [0, 1, 1, 0], scale: [0.96, 1.02, 1.08] } : { opacity: 0 }}
        transition={{ duration: 1.85, ease: 'easeOut' }}
      >
        <div className="relative flex h-full w-full max-w-[540px] items-center justify-center overflow-hidden bg-gradient-to-b from-[#fcecf1]/90 via-[#f8dce5]/85 to-[#f6cedc]/90">
          {garlandSrc ? (
            <img src={garlandSrc} alt="" className="h-full w-auto max-w-[260px] object-cover drop-shadow-[0_12px_28px_rgba(110,40,65,0.28)]" />
          ) : (
            <div className="h-full w-24 bg-gradient-to-b from-[#fff5f8] via-[#f7a8c2] to-[#e76792]" />
          )}
        </div>
      </motion.div>

      {/* Subtle palace side wings on wide desktop viewports */}
      <div className="pointer-events-none absolute inset-0 hidden bg-[radial-gradient(circle_at_center,transparent_28%,rgba(220,231,208,0.85)_100%)] md:block" aria-hidden />

      {/* 3D Double Doors Stage */}
      <div
        className="relative flex h-full w-full max-w-[540px] shadow-[0_24px_80px_rgba(50,45,30,0.22)]"
        style={{ perspective: '1600px' }}
      >
        {/* Left Door */}
        <motion.div
          className="relative h-full w-1/2 overflow-hidden"
          style={{ transformOrigin: 'left center', transformStyle: 'preserve-3d' }}
          animate={isOpening ? { rotateY: -102, opacity: 0.92 } : { rotateY: 0, opacity: 1 }}
          transition={{ duration: 1.55, ease: [0.35, 0.05, 0.2, 1] }}
        >
          <img src={doorLeftSrc} alt="" className="h-full w-full object-cover object-right select-none" draggable={false} />
          {/* Left Clasp Bar */}
          <motion.div
            className="pointer-events-none absolute top-[54%] right-0 z-10 w-[132px] -translate-y-1/2 sm:w-[155px]"
            animate={stage !== 'closed' ? { x: -24 } : { x: 0 }}
            transition={{ duration: 0.45, ease: 'easeInOut' }}
          >
            <ClaspBar side="left" className="w-full drop-shadow-[0_4px_8px_rgba(65,35,10,0.35)]" />
          </motion.div>
        </motion.div>

        {/* Right Door */}
        <motion.div
          className="relative h-full w-1/2 overflow-hidden"
          style={{ transformOrigin: 'right center', transformStyle: 'preserve-3d' }}
          animate={isOpening ? { rotateY: 102, opacity: 0.92 } : { rotateY: 0, opacity: 1 }}
          transition={{ duration: 1.55, ease: [0.35, 0.05, 0.2, 1] }}
        >
          <img src={doorRightSrc} alt="" className="h-full w-full object-cover object-left select-none" draggable={false} />
          {/* Right Clasp Bar */}
          <motion.div
            className="pointer-events-none absolute top-[54%] left-0 z-10 w-[132px] -translate-y-1/2 sm:w-[155px]"
            animate={stage !== 'closed' ? { x: 24 } : { x: 0 }}
            transition={{ duration: 0.45, ease: 'easeInOut' }}
          >
            <ClaspBar side="right" className="w-full drop-shadow-[0_4px_8px_rgba(65,35,10,0.35)]" />
          </motion.div>
        </motion.div>

        {/* Typography & Interactive Rotating Lotus Medallion over the Closed Seam */}
        <AnimatePresence>
          {stage !== 'opening' && (
            <motion.div
              className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center px-6 pt-[17.5vh] text-center sm:pt-[18vh]"
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <GaneshMark className="h-9 w-11 text-[#8f244c] sm:h-10 sm:w-12" />
              <div className="mt-1.5 flex items-center gap-3 text-[#656258]">
                <span className="h-px w-8 bg-[#b8b3a6]" />
                <span className="text-[1.05rem] font-medium tracking-wide">{INVITE_TEXT.blessingDoor}</span>
                <span className="h-px w-8 bg-[#b8b3a6]" />
              </div>

              <h1 className="mt-3 flex items-baseline justify-center gap-2.5 leading-none">
                <span className="font-serif text-[3.1rem] font-normal tracking-tight text-[#2f302c] sm:text-[3.5rem]">{COUPLE.bride}</span>
                <span className="font-serif text-[1.45rem] italic text-[#5d5a51]">&amp;</span>
                <span className="font-script text-[3.7rem] text-[#9e2152] sm:text-[4.1rem]">{COUPLE.groom}</span>
              </h1>

              <p className="mt-2 font-serif text-[1.08rem] tracking-wide text-[#56534a] sm:text-[1.15rem]">
                {COUPLE.dateLine} <span className="mx-1.5 text-[0.75em] text-[#9e2152]">◆</span> {COUPLE.city}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Interactive Center Flower Clasp Button */}
        <motion.div
          className="absolute top-[54%] left-1/2 z-30 -translate-x-1/2 -translate-y-1/2"
          animate={isOpening ? { opacity: 0, scale: 0.8 } : { opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
        >
          {/* Curved arrow hint above flower */}
          <motion.svg
            viewBox="0 0 64 26"
            className="pointer-events-none mx-auto mb-1 w-14 text-[#5e5a50]"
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

          <motion.button
            type="button"
            onClick={openDoors}
            aria-label="Turn the flower to open the wedding invitation"
            className="group relative flex items-center justify-center rounded-full p-1 focus:outline-none"
            whileHover={{ scale: 1.07 }}
            whileTap={{ scale: 0.94 }}
            animate={stage === 'turning' ? { rotate: 180 } : { rotate: [0, 8, 0, -6, 0] }}
            transition={
              stage === 'turning'
                ? { duration: 0.55, ease: [0.22, 0.8, 0.28, 1] }
                : { duration: 4.5, repeat: Infinity, ease: 'easeInOut' }
            }
          >
            <LotusMedallion size={86} className="drop-shadow-[0_6px_14px_rgba(90,40,20,0.42)]" />
          </motion.button>

          <motion.p
            className="pointer-events-none mt-4 text-center font-serif text-[1.15rem] italic text-[#4d4a41] drop-shadow-[0_1px_2px_rgba(255,255,255,0.9)]"
            animate={stage === 'closed' ? { opacity: 1 } : { opacity: 0 }}
          >
            {INVITE_TEXT.turnPrompt}
          </motion.p>
        </motion.div>

        {/* Bottom-right Skip opening pill */}
        <button
          type="button"
          onClick={skip}
          className="absolute right-4 bottom-4 z-30 rounded-full bg-white/85 px-4 py-1.5 font-serif text-[0.95rem] italic underline underline-offset-4 text-[#4c4840] shadow-[0_4px_14px_rgba(0,0,0,0.12)] backdrop-blur-sm transition hover:bg-white"
        >
          {INVITE_TEXT.skipOpening}
        </button>
      </div>
    </motion.div>
  );
}
