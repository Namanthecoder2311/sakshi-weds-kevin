// Movie-trailer opening. A black “tap to begin” screen first (browsers only let sound play after a
// tap: App starts the starting tune on it), then the title cards fade in and out, then a round
// gold play button. Pressing it (or “Skip intro”) starts the song and goes on to the doors.
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { TRAILER } from './config';
import { Loop } from './smooth';

const ON = 1900; // how long each title stays up (ms), fades included
const GAP = 450; // black between titles
export function Trailer({ onBegin, onPlay }: { onBegin: () => void; onPlay: () => void }) {
  const [started, setStarted] = useState(false);
  // index of the title on screen; -1 = black gap; TRAILER.length = the play button
  const [step, setStep] = useState(-1);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (!started) return;
    let t = 300;
    const timers: number[] = [];
    TRAILER.forEach((_, i) => {
      timers.push(window.setTimeout(() => setStep(i), t + GAP));
      timers.push(window.setTimeout(() => setStep(-1), t + GAP + ON));
      t += GAP + ON;
    });
    timers.push(window.setTimeout(() => setStep(TRAILER.length), t + GAP));
    return () => timers.forEach(clearTimeout);
  }, [started]);

  const begin = () => {
    if (started) return;
    setStarted(true);
    onBegin();
  };

  const play = () => {
    if (leaving) return;
    setLeaving(true);
    onPlay();
  };

  const title = step >= 0 && step < TRAILER.length ? TRAILER[step] : null;

  return (
    <>
      <AnimatePresence>
        {!leaving && (
          <motion.div
            key="trailer"
            className="fixed inset-0 z-[70] grid place-items-center overflow-hidden bg-black"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: 'easeInOut' }}
          >
            {/* faint projector vignette */}
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_55%_at_50%_50%,rgba(60,10,20,0.35),transparent_70%)]" />

            {/* the house lights are down: tap to start the show (and its sound) */}
            <AnimatePresence>
              {!started && (
                <motion.button
                  key="begin"
                  onClick={begin}
                  className="absolute inset-0 flex flex-col items-center justify-center gap-5 text-[#f5ebde]"
                  exit={{ opacity: 0, transition: { duration: 0.5 } }}
                >
                  <span
                    className="relative grid h-[clamp(84px,22vw,112px)] w-[clamp(84px,22vw,112px)] place-items-center rounded-full border border-[#ecc372]/70 text-[clamp(1.6rem,6vw,2.2rem)] text-[#ecc372]"
                    aria-hidden
                  >
                    <Loop
                      as="span"
                      className="absolute inset-0 rounded-full border-2 border-[#ecc372]"
                      frames={[
                        { transform: 'scale(1)', opacity: 0.6 },
                        { transform: 'scale(1.42)', opacity: 0 },
                      ]}
                      ms={1800}
                      ease="out"
                    />
                    ▶
                  </span>
                  <span className="font-trailer text-[clamp(1.7rem,6.5vw,3rem)] leading-none tracking-[0.12em] uppercase">Tap to begin</span>
                  <Loop
                    as="span"
                    className="font-mono2 text-[0.72rem] font-bold tracking-[0.24em] text-[#f5ebde]/55 uppercase"
                    frames={[0.4, 1, 0.4].map((opacity) => ({ opacity }))}
                    ms={2400}
                  >
                    🔊 Sound on for the full show
                  </Loop>
                </motion.button>
              )}
            </AnimatePresence>

            <AnimatePresence mode="wait">
              {title && (
                <motion.h1
                  key={title}
                  className="trailer-title relative px-6 text-center font-trailer text-[clamp(2.3rem,7.6vw,6.8rem)] leading-[1.02] tracking-[0.045em] text-[#f5ebde] uppercase"
                  initial={{ opacity: 0, scale: 1.06, filter: 'blur(6px)' }}
                  animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, scale: 0.985, filter: 'blur(3px)' }}
                  transition={{ duration: 0.55, ease: [0.25, 0.1, 0.25, 1] }}
                >
                  {title}
                </motion.h1>
              )}
            </AnimatePresence>

            <AnimatePresence>
              {step === TRAILER.length && (
                <motion.button
                  key="play"
                  onClick={play}
                  aria-label="Play the trailer"
                  className="group absolute top-1/2 left-1/2 grid aspect-square w-[clamp(220px,60vw,290px)] place-items-center rounded-full"
                  style={{ x: '-50%', y: '-50%' }}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, ease: [0.2, 0.9, 0.3, 1] }}
                  whileTap={{ scale: 0.94 }}
                >
                  {/* the words circle slowly around the button, like the rim of a film reel */}
                  <Loop as="span" className="absolute inset-0 block" frames={[{ transform: 'rotate(0deg)' }, { transform: 'rotate(360deg)' }]} ms={22000} ease="linear" aria-hidden>
                  <svg viewBox="0 0 200 200" className="h-full w-full">
                    <defs>
                      <path id="play-rim" d="M100 100 m-82 0 a82 82 0 1 1 164 0 a82 82 0 1 1 -164 0" />
                    </defs>
                    <text className="font-mono2 font-bold" fontSize="11.5" fill="#ecc372">
                      <textPath href="#play-rim" textLength="508" lengthAdjust="spacing">
                        PLAY THE TRAILER ✦ PLAY THE TRAILER ✦
                      </textPath>
                    </text>
                  </svg>
                  </Loop>
                  {/* light rippling outwards */}
                  {[0, 1.2].map((delay) => (
                    <Loop
                      as="span"
                      key={delay}
                      className="absolute h-[58%] w-[58%] rounded-full border border-[#ecc372]"
                      frames={[
                        { transform: 'scale(1)', opacity: 0.6 },
                        { transform: 'scale(1.32)', opacity: 0 },
                      ]}
                      ms={2400}
                      delay={delay * 1000}
                      ease="out"
                      aria-hidden
                    />
                  ))}
                  <span
                    className="relative grid h-[58%] w-[58%] place-items-center rounded-full bg-[radial-gradient(circle_at_34%_26%,#fff0c4,#ecc372_42%,#b8862f_100%)] shadow-[0_0_55px_rgba(236,195,114,0.38),inset_0_-6px_14px_rgba(110,70,15,0.35),inset_0_3px_6px_rgba(255,255,255,0.55)] transition-[filter,transform] duration-300 group-hover:scale-[1.05] group-hover:brightness-110"
                    aria-hidden
                  >
                    <span className="absolute inset-[7%] rounded-full border border-[#7d5414]/45" />
                    <svg viewBox="0 0 24 24" className="relative w-[40%] translate-x-[9%] drop-shadow-[0_1px_0_rgba(255,240,200,0.6)]">
                      <path d="M6 4.2 L19 12 L6 19.8 Z" fill="#3a0d1a" stroke="#3a0d1a" strokeWidth="2.4" strokeLinejoin="round" />
                    </svg>
                  </span>
                </motion.button>
              )}
            </AnimatePresence>

            <button
              onClick={play}
              className="absolute right-[clamp(1rem,2vw,1.6rem)] bottom-[clamp(1rem,3svh,2rem)] z-[1] font-mono2 text-[0.7rem] font-bold tracking-[0.22em] text-[#f5ebde]/35 uppercase transition-colors hover:text-[#f5ebde]/70"
            >
              Skip intro
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
