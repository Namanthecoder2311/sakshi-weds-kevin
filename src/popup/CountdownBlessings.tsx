// Section 6: "Counting Down to Forever" + Marigold Toran + 4 Hanging Jharokha Countdown Units +
// Interactive Flying Dove Blessing Wall over Pink/Gold Udaipur Sunset & Closing Signatures.
import confetti from 'canvas-confetti';
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { COUPLE, DEFAULT_BLESSINGS, FOOTER_POEM } from './data';
import { FlyingDove, JharokhaCountdownFrame, MarigoldToran, VineLotusDivider } from './ornaments';

function getTimeRemaining(targetIso: string) {
  const diff = Math.max(0, new Date(targetIso).getTime() - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds };
}

export function CountdownBlessings({ sunsetHorizonSrc }: { sunsetHorizonSrc: string }) {
  const [time, setTime] = useState(() => getTimeRemaining(COUPLE.countdownIso));
  const [blessings, setBlessings] = useState<string[]>(DEFAULT_BLESSINGS);
  const [doveFlying, setDoveFlying] = useState(false);
  const [composerOpen, setComposerOpen] = useState(false);
  const [customBlessing, setCustomBlessing] = useState('');

  useEffect(() => {
    const id = window.setInterval(() => setTime(getTimeRemaining(COUPLE.countdownIso)), 1000);
    return () => clearInterval(id);
  }, []);

  const triggerDoveAnimation = (noteText?: string) => {
    setDoveFlying(true);
    try {
      void confetti({
        particleCount: 24,
        spread: 50,
        origin: { y: 0.72 },
        colors: ['#e57ca0', '#f3b63a', '#ffffff'],
      });
    } catch {
      /* ignore */
    }
    if (noteText && noteText.trim()) {
      window.setTimeout(() => {
        setBlessings((prev) => [noteText.trim(), ...prev].slice(0, 4));
      }, 650);
    }
    window.setTimeout(() => setDoveFlying(false), 1600);
  };

  return (
    <section id="countdown" className="relative overflow-hidden pt-12 text-center">
      {/* Live Countdown Block */}
      <div className="relative z-10 mx-auto max-w-[540px] px-4">
        <p className="font-serif text-[1.35rem] text-[#5c434d] sm:text-[1.5rem]">Counting Down to</p>
        <h2 className="-mt-1 font-script text-[3.3rem] leading-none text-[#8e642e] sm:text-[3.7rem]">
          Forever
        </h2>

        <div className="mx-auto my-2 flex w-36 items-center gap-2 text-[#c99542]">
          <span className="h-px flex-1 bg-[#d8c4c9]" />
          <span className="text-[0.65rem]">✦ ◆ ✦</span>
          <span className="h-px flex-1 bg-[#d8c4c9]" />
        </div>

        {/* Marigold Flower Toran + 4 Hanging Jharokha Countdown Cards */}
        <div className="mx-auto mt-4 max-w-[400px]">
          <MarigoldToran />
          <div className="-mt-8 grid grid-cols-4 justify-items-center gap-1.5 sm:gap-3">
            <JharokhaCountdownFrame value={time.days} label="DAYS" delayIndex={0} />
            <JharokhaCountdownFrame value={time.hours} label="HOURS" delayIndex={1} />
            <JharokhaCountdownFrame value={time.minutes} label="MINUTES" delayIndex={2} />
            <JharokhaCountdownFrame value={time.seconds} label="SECONDS" delayIndex={3} />
          </div>
        </div>
      </div>

      {/* Dreamy Pink/Gold Sunset Backdrop & Flying Dove Blessing Wall + Footer Signatures */}
      <div className="relative mt-10 pt-4 pb-16">
        {/* Background Sunset Horizon Layer */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
          <div className="h-full w-full bg-gradient-to-b from-[#f6eff4] via-[#f7dce9] to-[#f4e4bd]" />
          <img
            src={sunsetHorizonSrc}
            alt=""
            className="absolute inset-x-0 bottom-0 h-[82%] w-full object-cover object-center opacity-55 mix-blend-multiply"
            style={{ maskImage: 'linear-gradient(180deg, transparent 0%, #000 32%, #000 100%)' }}
          />
          <div className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-[#f6eff4] via-[#f6eff4]/65 to-transparent" />
        </div>

        <div className="relative z-10 mx-auto max-w-[540px] px-4">
          <VineLotusDivider />

          <p className="mt-4 font-serif text-[1.22rem] leading-snug italic text-[#4c3740] sm:text-[1.32rem]">
            {FOOTER_POEM.line1}
            <br />
            {FOOTER_POEM.line2}
          </p>

          {/* SEND A BLESSING Button */}
          <div className="relative mt-7 flex flex-col items-center">
            <button
              type="button"
              onClick={() => setComposerOpen((o) => !o)}
              className="inline-flex items-center gap-2.5 rounded-full border border-white/80 bg-white/88 px-7 py-2.5 font-sans text-[0.72rem] font-medium tracking-[0.2em] text-[#4c3640] shadow-[0_10px_24px_-8px_rgba(95,40,65,0.28)] backdrop-blur-sm transition hover:bg-white"
            >
              <FlyingDove className="h-5 w-7" />
              SEND A BLESSING
            </button>

            <AnimatePresence>
              {composerOpen && (
                <motion.form
                  initial={{ opacity: 0, y: -8, height: 0 }}
                  animate={{ opacity: 1, y: 0, height: 'auto' }}
                  exit={{ opacity: 0, y: -8, height: 0 }}
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!customBlessing.trim()) return;
                    triggerDoveAnimation(customBlessing);
                    setCustomBlessing('');
                    setComposerOpen(false);
                  }}
                  className="mt-3 flex w-full max-w-[330px] gap-2 overflow-hidden"
                >
                  <input
                    type="text"
                    value={customBlessing}
                    onChange={(e) => setCustomBlessing(e.target.value)}
                    placeholder="Write a blessing for the couple..."
                    className="flex-1 rounded-full border border-[#d6b7c4] bg-white/95 px-4 py-2 font-serif text-sm text-[#3b2830] focus:border-[#8b1c4c] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="rounded-full bg-[#8f0c4a] px-4 py-2 font-sans text-[0.65rem] tracking-[0.15em] text-white"
                  >
                    PIN
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>

          {/* Curved Twine Blessing String + Pinned Note Cards */}
          <div className="relative mx-auto mt-10 max-w-[430px] pt-3">
            {/* Animated Flying Dove when a blessing is pinned */}
            <AnimatePresence>
              {doveFlying && (
                <motion.div
                  className="pointer-events-none absolute -top-6 left-0 z-30"
                  initial={{ x: -20, y: 12, opacity: 0 }}
                  animate={{ x: [0, 160, 340], y: [10, -14, 6], opacity: [0, 1, 0] }}
                  transition={{ duration: 1.45, ease: 'easeInOut' }}
                >
                  <FlyingDove className="h-12 w-16 drop-shadow-md" />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Dotted curved gold twine */}
            <svg viewBox="0 0 420 26" className="pointer-events-none w-full" fill="none" aria-hidden>
              <path d="M6 6 Q210 28 414 6" stroke="#a66e22" strokeWidth="1.4" />
              {[45, 130, 210, 290, 375].map((cx) => (
                <circle key={cx} cx={cx} cy={cx === 210 ? 17 : 12} r="2.2" fill="#d99e2c" />
              ))}
            </svg>

            {/* 3 Pinned Scalloped Blessing Cards along the string */}
            <div className="-mt-3 grid grid-cols-3 gap-2 sm:gap-3">
              {blessings.slice(0, 3).map((text, idx) => (
                <motion.div
                  key={`${text}-${idx}`}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: idx * 0.1 }}
                  className={`relative rounded-sm border border-[#e3d2cc] bg-[#fffcf8]/95 px-2.5 pt-4 pb-3 shadow-[0_8px_18px_-8px_rgba(70,35,45,0.28)] ${
                    idx === 1 ? 'mt-3' : idx === 0 ? 'rotate-[-1.5deg]' : 'rotate-[1.5deg]'
                  }`}
                >
                  {/* Tiny brass paper clip at top center */}
                  <span className="absolute -top-2 left-1/2 h-3.5 w-2.5 -translate-x-1/2 rounded-sm bg-gradient-to-b from-[#f4d478] to-[#b57f1b] shadow-xs" />
                  <p className="font-serif text-[0.78rem] leading-snug italic text-[#4c3740] sm:text-[0.86rem]">
                    {text}
                  </p>
                  <span className="pointer-events-none absolute right-1 bottom-1 text-[0.65rem] text-[#e59238]">
                    ✿
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Closing Couple Lockup over Sunset Meadow */}
          <div className="mt-14 space-y-1.5">
            <p className="font-serif text-[1rem] italic text-[#5e4752]">With all our love</p>
            <p className="font-script text-[3.1rem] leading-none text-[#8b1c4c] sm:text-[3.5rem]">
              {COUPLE.coupleLine}
            </p>
            <p className="font-serif text-[1.02rem] italic text-[#6d5560]">&amp; Our Families</p>

            <p className="pt-4 font-sans text-[0.68rem] font-medium tracking-[0.22em] text-[#5e4752]">
              {COUPLE.dateFull}
            </p>
            <p className="font-sans text-[0.64rem] font-medium tracking-[0.2em] text-[#6d5560]">
              {COUPLE.venue.toUpperCase()}
            </p>

            <p className="pt-6 font-serif text-[0.82rem] italic text-[#6e5660]">
              Made with <span className="text-[#9e1b52]">♥</span> for our people
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
