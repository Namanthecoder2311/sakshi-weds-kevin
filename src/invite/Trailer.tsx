// Movie-trailer opening. A black screen with two buttons first, English on the upper half and Gujarati
// on the lower (browsers only let sound play after a tap: App starts the starting tune on it), then the title cards fade in and out, then a round
// gold play button. Pressing it (or “Skip intro”) starts the song and goes on to the doors.
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useText, type Lang } from './language';
import { Loop } from './smooth';

const ON = 1900; // how long each title stays up (ms), fades included
const ON_GU = [2600, 2600, 3600, 3600]; // the same for each Gujarati title: longer to read, the last two most of all
const GAP = 450; // black between titles

/** One half of the first screen: the whole half can be pressed. */
function StartButton({ label, lang, onClick }: { label: string; lang: Lang; onClick: () => void }) {
  return (
    <button onClick={onClick} className="flex min-h-0 flex-1 flex-col items-center justify-center gap-[clamp(0.6rem,2.2svh,1.25rem)] px-5 transition-colors hover:bg-white/[0.03] active:bg-white/[0.06]">
      <span className="relative grid aspect-square w-[clamp(52px,min(21vw,13svh),104px)] place-items-center rounded-full border border-[#ecc372]/70 text-[clamp(1.3rem,min(6vw,4svh),2.1rem)] text-[#ecc372]" aria-hidden>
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
      <span lang={lang} className="text-center font-trailer text-[clamp(1.4rem,6.4vw,2.7rem)] leading-[1.1] tracking-[0.08em] uppercase [text-wrap:balance]">{label}</span>
    </button>
  );
}

/** Words set around the play button one whole letter at a time, evenly spaced (see playRim in config.gu.ts). */
function RimLetters({ letters }: { letters: string[] }) {
  const ref = useRef<SVGGElement>(null);
  useLayoutEffect(() => {
    const place = () => {
      const els = [...(ref.current?.children ?? [])] as SVGTextElement[];
      const widths = els.map((e) => (e.textContent!.trim() ? e.getComputedTextLength() : 5));
      const round = 2 * Math.PI * 82;
      const gap = (round - widths.reduce((a, b) => a + b, 0)) / els.length;
      let at = 0;
      els.forEach((e, i) => {
        e.setAttribute('transform', `rotate(${(((at + widths[i] / 2) / round) * 360).toFixed(2)} 100 100)`);
        at += widths[i] + gap;
      });
    };
    place();
    void document.fonts.ready.then(place);
  }, [letters]);
  return (
    <g ref={ref} className="font-mono2 font-bold" fontSize="15.5" fill="#ecc372" textAnchor="middle">
      {letters.map((l, i) => (
        <text key={i} x="100" y="18">
          {l}
        </text>
      ))}
    </g>
  );
}

export function Trailer({ onBegin, onPlay }: { onBegin: (lang: Lang) => void; onPlay: () => void }) {
  const { TRAILER, UI } = useText();
  const [started, setStarted] = useState(false);
  // index of the title on screen; -1 = black gap; TRAILER.length = the play button
  const [step, setStep] = useState(-1);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (!started) return;
    let t = 300;
    const timers: number[] = [];
    TRAILER.forEach((_, i) => {
      const on = UI.lang === 'gu' ? ON_GU[i] : ON;
      timers.push(window.setTimeout(() => setStep(i), t + GAP));
      timers.push(window.setTimeout(() => setStep(-1), t + GAP + on));
      t += GAP + on;
    });
    timers.push(window.setTimeout(() => setStep(TRAILER.length), t + GAP));
    return () => timers.forEach(clearTimeout);
  }, [started, TRAILER, UI]);

  const begin = (lang: Lang) => {
    if (started) return;
    setStarted(true);
    onBegin(lang);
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
                <motion.div key="begin" className="absolute inset-0 flex flex-col text-[#f5ebde]" exit={{ opacity: 0, transition: { duration: 0.5 } }}>
                  <StartButton onClick={() => begin('en')} lang="en" label="Click here for English" />
                  {/* a gold line between the two halves */}
                  <div className="pointer-events-none flex items-center gap-3 px-5" aria-hidden>
                    <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#ecc372]/60" />
                    <Loop
                      as="span"
                      className="text-center font-mono2 text-[clamp(0.56rem,2.5vw,0.72rem)] font-bold tracking-[0.16em] text-[#f5ebde]/70 uppercase"
                      frames={[0.5, 1, 0.5].map((opacity) => ({ opacity }))}
                      ms={2400}
                    >
                      🔊 Sound on for the full show
                    </Loop>
                    <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#ecc372]/60" />
                  </div>
                  <StartButton onClick={() => begin('gu')} lang="gu" label="ગુજરાતી માટે અહીંયા પ્રેસ કરો" />
                </motion.div>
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
                  aria-label={UI.playTrailer}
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
                    {typeof UI.playRim === 'string' ? (
                      <>
                        <defs>
                          <path id="play-rim" d="M100 100 m-82 0 a82 82 0 1 1 164 0 a82 82 0 1 1 -164 0" />
                        </defs>
                        <text className="font-mono2 font-bold" fontSize="11.5" fill="#ecc372">
                          <textPath href="#play-rim" textLength="508" lengthAdjust="spacing">
                            {UI.playRim}
                          </textPath>
                        </text>
                      </>
                    ) : (
                      <RimLetters letters={UI.playRim} />
                    )}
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
              className="gu-label absolute right-[clamp(1rem,2vw,1.6rem)] bottom-[clamp(1rem,3svh,2rem)] z-[1] font-mono2 text-[0.7rem] font-bold tracking-[0.22em] text-[#f5ebde]/35 uppercase transition-colors hover:text-[#f5ebde]/70"
            >
              {UI.skipIntro}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
