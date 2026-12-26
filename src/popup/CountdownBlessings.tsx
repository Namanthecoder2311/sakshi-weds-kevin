// "Counting Down to Forever" on a marigold toran, then the painted dusk: each tap on "Send a blessing"
// sends a dove that pins the next card to the string, and the couple sign off over the meadow.
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { COUPLE, DEFAULT_BLESSINGS, FOOTER_POEM } from './data';
import { FlyingDove, JharokhaCountdownFrame, MarigoldToran, SmallRule, VineLotusDivider } from './ornaments';
import { reveal } from './reveal';

const TARGET = new Date(COUPLE.countdownIso).getTime();

function remaining() {
  const s = Math.max(0, Math.floor((TARGET - Date.now()) / 1000));
  return [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60];
}

function Clip() {
  return (
    <svg viewBox="0 0 20 24" className="absolute -top-3.5 left-1/2 z-10 -ml-2.5 h-6 w-5" aria-hidden>
      <path d="M7 10 C4 2 8 1 10 1 C12 1 16 2 13 10" fill="none" stroke="#a87a1c" strokeWidth="1.6" />
      <path d="M4 10 H16 L18 21 H2Z" fill="#d9a93a" stroke="#94681a" strokeWidth="0.9" />
      <path d="M5 13 H15" stroke="#fbe6a4" strokeWidth="1.2" />
    </svg>
  );
}

export function CountdownBlessings({ skySrc }: { skySrc: string }) {
  const [time, setTime] = useState(remaining);
  const [pinned, setPinned] = useState(0);
  const [flight, setFlight] = useState<number | null>(null);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const id = window.setInterval(() => setTime(remaining()), 1000);
    const list = timers.current;
    return () => {
      clearInterval(id);
      list.forEach(clearTimeout);
    };
  }, []);

  const send = () => {
    if (flight !== null) return;
    const full = pinned >= DEFAULT_BLESSINGS.length;
    const slot = full ? 0 : pinned;
    if (full) setPinned(0);
    setFlight(slot);
    timers.current.push(
      window.setTimeout(() => setPinned(slot + 1), 1500),
      window.setTimeout(() => setFlight(null), 2300),
    );
  };

  return (
    <section id="countdown" className="relative overflow-clip pt-12 text-center">
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-bottom"
        style={{ backgroundImage: `url(${skySrc})`, maskImage: 'linear-gradient(180deg, transparent 60px, #000 420px)' }}
        aria-hidden
      />

      <div className="relative mx-auto max-w-[460px] px-3">
        <motion.p {...reveal()} className="font-serif text-[1.4rem] leading-none italic text-[#5b4650]">
          Counting Down to
        </motion.p>
        <motion.h2 {...reveal(0.08)} className="mt-1 font-script text-[3.2rem] leading-none text-[#86662b]">
          Forever
        </motion.h2>
        <SmallRule className="mt-3" />

        <motion.div {...reveal(0.1)} className="mt-8">
          <MarigoldToran />
          <div className="-mt-[8%] grid grid-cols-4 gap-1.5 px-0.5" role="timer" aria-label={`${time[0]} days to go`}>
            {['DAYS', 'HOURS', 'MINUTES', 'SECONDS'].map((unit, i) => (
              <JharokhaCountdownFrame key={unit} value={time[i]} label={unit} delayIndex={i} />
            ))}
          </div>
        </motion.div>

        <motion.div {...reveal()}>
          <VineLotusDivider className="mt-9" />
        </motion.div>
        <motion.p {...reveal(0.08)} className="mt-5 font-serif text-[1.5rem] leading-[1.35] italic text-[#4b3841]">
          {FOOTER_POEM.line1}
          <br />
          {FOOTER_POEM.line2}
        </motion.p>

        <button
          type="button"
          onClick={send}
          className="relative z-20 mt-14 inline-flex h-[52px] items-center gap-3 rounded-full bg-white/92 pr-8 pl-6 font-caps text-[0.82rem] tracking-[0.18em] text-[#4f3a44] shadow-[0_4px_14px_rgba(120,70,110,0.2)] transition active:scale-[0.97]"
        >
          <FlyingDove className="w-9" />
          SEND A BLESSING
        </button>

        <div className="relative mt-20 h-44" aria-live="polite">
          <svg viewBox="0 0 420 44" className="absolute inset-x-0 top-0 w-full overflow-visible" fill="none" aria-hidden>
            <path d="M-8 4 Q210 62 428 6" stroke="#8f6a3c" strokeWidth="1.4" />
            {[14, 80, 146, 212, 278, 344, 406].map((x) => {
              const t = (x + 8) / 436;
              return <circle key={x} cx={x} cy={4 * (1 - t) ** 2 + 124 * t * (1 - t) + 6 * t * t} r="3" fill="#d69a2c" />;
            })}
          </svg>
          {DEFAULT_BLESSINGS.map((text, i) => (
            <AnimatePresence key={text}>
              {i < pinned && (
                <motion.div
                  className="absolute w-[31.5%]"
                  style={{ left: `${1 + i * 33.3}%`, top: [22, 38, 24][i], transformOrigin: '50% 0' }}
                  initial={{ opacity: 0, rotate: -14 }}
                  animate={{ opacity: 1, rotate: [0, 1.2, -0.8][i] }}
                  exit={{ opacity: 0, y: 24 }}
                  transition={{ type: 'spring', stiffness: 130, damping: 8 }}
                >
                  <Clip />
                  <div className="deckle relative flex min-h-[5.6rem] items-start justify-center bg-[#fffdfb] px-1.5 pt-4 pb-6">
                    <p className="font-serif text-[0.86rem] leading-[1.25] font-semibold italic text-[#4b3841]">{text}</p>
                    <span className="absolute right-1.5 bottom-0.5 text-[1.15rem] leading-none text-[#e0802f]" aria-hidden>
                      ✿
                    </span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          ))}
          <AnimatePresence>
            {flight !== null && (
              <motion.div
                key={flight}
                className="pointer-events-none absolute top-0 z-30 w-16"
                initial={{ left: '-18%', y: -60, opacity: 0 }}
                animate={{
                  left: ['-18%', `${4 + flight * 33.3}%`, `${8 + flight * 33.3}%`, '112%'],
                  y: [-60, -70, -34, -150],
                  opacity: [0, 1, 1, 0],
                }}
                transition={{ duration: 2.3, times: [0, 0.45, 0.66, 1], ease: 'easeInOut' }}
              >
                <FlyingDove flap />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="mt-24 pb-16">
          <motion.p {...reveal()} className="font-serif text-[1.18rem] italic text-[#5b4650]">
            With all our love
          </motion.p>
          <motion.p {...reveal(0.08)} className="mt-1 font-script text-[2.9rem] leading-tight text-[#a01860]">
            {COUPLE.coupleLine}
          </motion.p>
          <motion.p {...reveal(0.12)} className="font-serif text-[1.18rem] italic text-[#4b3841]">
            &amp; Our Families
          </motion.p>
          <motion.p {...reveal(0.16)} className="mt-6 font-caps text-[0.78rem] leading-[1.9] tracking-[0.16em] text-[#5b4650]">
            {COUPLE.dateFooter}
            <br />
            {COUPLE.venue.toUpperCase()}
          </motion.p>
          <p className="mt-8 font-serif text-[1.08rem] italic text-[#4b3841]">
            Made with <span className="text-[#94205a] not-italic">♥</span> for our people
          </p>
        </div>
      </div>
    </section>
  );
}
