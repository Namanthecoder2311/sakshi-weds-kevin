// "Counting Down to Forever" over pastel twilight clouds on a marigold toran, then auto-pinned dove
// blessings on curved twine, custom blessing composer, and the couple signing off over the meadow.
import { AnimatePresence, motion, useInView } from 'framer-motion';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { COUPLE, DEFAULT_BLESSINGS, FOOTER_POEM } from './data';
import { FestiveBunting, FlyingDove, JharokhaCountdownFrame, MarigoldToran, SmallRule, VineLotusDivider } from './ornaments';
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
  const [cards, setCards] = useState<string[]>([]);
  const [flight, setFlight] = useState<{ slot: number; id: number } | null>(null);
  const [composerOpen, setComposerOpen] = useState(false);
  const [draft, setDraft] = useState('');
  const [sender, setSender] = useState('');
  const timers = useRef<number[]>([]);
  const autoPlayed = useRef(false);
  const twineRef = useRef<HTMLDivElement>(null);
  const twineInView = useInView(twineRef, { once: true, amount: 0.2 });

  useEffect(() => {
    const id = window.setInterval(() => setTime(remaining()), 1000);
    const list = timers.current;
    return () => {
      clearInterval(id);
      list.forEach(clearTimeout);
    };
  }, []);

  const launchDove = (text: string, slot: number, flightId: number) => {
    setFlight({ slot: slot % 3, id: flightId });
    timers.current.push(
      window.setTimeout(() => {
        setCards((prev) => (prev.includes(text) ? prev : [...prev, text].slice(0, 6)));
      }, 1250),
      window.setTimeout(() => {
        setFlight((cur) => (cur?.id === flightId ? null : cur));
      }, 2150),
    );
  };

  // Auto-fly & pin the 3 signature blessings one by one when scrolling into the dusk clothesline
  useEffect(() => {
    if (!twineInView || autoPlayed.current) return;
    autoPlayed.current = true;
    DEFAULT_BLESSINGS.forEach((text, i) => {
      const t = window.setTimeout(() => {
        launchDove(text, i, i + 1);
      }, 250 + i * 2250);
      timers.current.push(t);
    });
  }, [twineInView]);

  // Trigger immediate next dove flight when tapping SEND A BLESSING (no blocking dialog friction)
  const triggerQuickDove = () => {
    const extraWishes = [
      'May every morning begin with a smile together.',
      'Here is to endless music, warmth & forever!',
      'Blessings for a joyful journey hand in hand.',
    ];
    if (cards.length < DEFAULT_BLESSINGS.length) {
      const nextIdx = cards.length;
      launchDove(DEFAULT_BLESSINGS[nextIdx], nextIdx, Date.now());
      return;
    }
    const nextSlot = cards.length;
    const wish = extraWishes[(cards.length - DEFAULT_BLESSINGS.length) % extraWishes.length];
    launchDove(wish, nextSlot, Date.now());
  };

  const submitBlessing = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = draft.trim();
    if (!cleaned) return;
    const formatted = sender.trim() ? `${cleaned} — ${sender.trim()}` : cleaned;
    setDraft('');
    setSender('');
    setComposerOpen(false);
    const nextSlot = cards.length;
    launchDove(formatted, nextSlot, Date.now());
  };

  return (
    <section id="countdown" className="relative overflow-clip pt-12 text-center">
      {/* Pastel twilight dusk wash starts high enough to frame the countdown Jharokhas */}
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-bottom"
        style={{ backgroundImage: `url(${skySrc})`, maskImage: 'linear-gradient(180deg, transparent 0px, #000 180px)' }}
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

        <motion.div {...reveal(0.1)} className="mt-6">
          <FestiveBunting className="mb-1 px-1" />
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

        <div className="mt-10 flex flex-col items-center gap-2">
          <button
            type="button"
            onClick={triggerQuickDove}
            className="relative z-20 inline-flex h-[52px] items-center gap-3 rounded-full bg-white/92 pr-8 pl-6 font-caps text-[0.82rem] tracking-[0.18em] text-[#4f3a44] shadow-[0_4px_14px_rgba(120,70,110,0.2)] transition hover:bg-white active:scale-[0.96]"
          >
            <FlyingDove className="w-9" />
            SEND A BLESSING
          </button>
          <button
            type="button"
            onClick={() => setComposerOpen(true)}
            className="relative z-20 font-serif text-[0.92rem] italic text-[#6b4557] underline decoration-[#cfa8bc] underline-offset-4 transition hover:text-[#94205a]"
          >
            or write your own note
          </button>
        </div>

        <div ref={twineRef} className="relative mt-16 min-h-[13.5rem]" aria-live="polite">
          <svg viewBox="0 0 420 44" className="absolute inset-x-0 top-0 w-full overflow-visible" fill="none" aria-hidden>
            <path d="M-8 4 Q210 62 428 6" stroke="#8f6a3c" strokeWidth="1.4" />
            {[14, 80, 146, 212, 278, 344, 406].map((x) => {
              const t = (x + 8) / 436;
              return <circle key={x} cx={x} cy={4 * (1 - t) ** 2 + 124 * t * (1 - t) + 6 * t * t} r="3" fill="#d69a2c" />;
            })}
          </svg>
          {cards.slice(0, 3).map((text, i) => (
            <motion.div
              key={`${i}-${text}`}
              className="absolute w-[31.5%]"
              style={{ left: `${1 + i * 33.3}%`, top: [22, 38, 24][i], transformOrigin: '50% 0' }}
              initial={{ opacity: 0, rotate: -14, y: -12 }}
              animate={{ opacity: 1, rotate: [0, 1.4, -0.9][i], y: 0 }}
              transition={{ type: 'spring', stiffness: 130, damping: 9 }}
            >
              <Clip />
              <div className="deckle relative flex min-h-[5.6rem] items-start justify-center bg-[#fffdfb] px-1.5 pt-4 pb-6">
                <p className="font-serif text-[0.86rem] leading-[1.25] font-semibold italic text-[#4b3841]">{text}</p>
                <span className="absolute right-1.5 bottom-0.5 text-[1.15rem] leading-none text-[#e0802f]" aria-hidden>
                  ✿
                </span>
              </div>
            </motion.div>
          ))}
          {cards.length > 3 && (
            <div className="relative pt-44">
              <div className="grid grid-cols-3 gap-2">
                {cards.slice(3).map((text, j) => (
                  <motion.div
                    key={j}
                    initial={{ opacity: 0, rotate: -10, y: -10 }}
                    animate={{ opacity: 1, rotate: j % 2 ? 1 : -1, y: 0 }}
                    transition={{ type: 'spring', stiffness: 130, damping: 9 }}
                    className="relative"
                  >
                    <Clip />
                    <div className="deckle relative flex min-h-[5rem] items-start justify-center bg-[#fffdfb] px-1.5 pt-4 pb-5">
                      <p className="font-serif text-[0.82rem] leading-[1.22] font-semibold italic text-[#4b3841]">{text}</p>
                      <span className="absolute right-1.5 bottom-0.5 text-[1.05rem] leading-none text-[#e0802f]" aria-hidden>
                        ✿
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}
          <AnimatePresence>
            {flight && (
              <motion.div
                key={flight.id}
                className="pointer-events-none absolute top-0 z-30 w-16"
                initial={{ left: '-18%', y: -60, opacity: 0 }}
                animate={{
                  left: ['-18%', `${4 + flight.slot * 33.3}%`, `${8 + flight.slot * 33.3}%`, '112%'],
                  y: [-60, -70, -34, -150],
                  opacity: [0, 1, 1, 0],
                }}
                transition={{ duration: 2.1, times: [0, 0.45, 0.66, 1], ease: 'easeInOut' }}
              >
                <FlyingDove flap />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="mt-20 pb-16">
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

      {/* Custom blessing modal */}
      <AnimatePresence>
        {composerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 grid place-items-center bg-[#321b28]/45 px-4 backdrop-blur-xs"
            onClick={() => setComposerOpen(false)}
          >
            <motion.form
              initial={{ scale: 0.92, opacity: 0, y: 12 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              onSubmit={submitBlessing}
              className="w-full max-w-[360px] rounded-[24px] border border-[#e3d2df] bg-[#fdf9fc] p-6 text-left shadow-[0_18px_40px_rgba(65,25,50,0.3)]"
            >
              <h3 className="text-center font-script text-[2.2rem] leading-none text-[#8c1350]">Send a Blessing</h3>
              <p className="mt-1 text-center font-serif text-[1rem] italic text-[#6b5058]">A dove will carry your note to the string</p>
              <label className="mt-4 block">
                <span className="block font-caps text-[0.68rem] tracking-[0.16em] text-[#5b4650]">YOUR BLESSING</span>
                <textarea
                  required
                  rows={3}
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder="Wishing you both endless joy..."
                  className="mt-1.5 w-full rounded-[16px] border border-[#d9cdd6] bg-white px-4 py-2.5 font-serif text-[1.05rem] text-[#3a2830] focus:border-[#94205a] focus:outline-none"
                />
              </label>
              <label className="mt-3 block">
                <span className="block font-caps text-[0.68rem] tracking-[0.16em] text-[#5b4650]">FROM (OPTIONAL)</span>
                <input
                  value={sender}
                  onChange={(e) => setSender(e.target.value)}
                  placeholder="Your name"
                  className="mt-1.5 h-11 w-full rounded-full border border-[#d9cdd6] bg-white px-4 font-serif text-[1.05rem] text-[#3a2830] focus:border-[#94205a] focus:outline-none"
                />
              </label>
              <div className="mt-5 flex gap-2.5">
                <button
                  type="button"
                  onClick={() => setComposerOpen(false)}
                  className="h-11 flex-1 rounded-full border border-[#d8c9cf] font-caps text-[0.72rem] tracking-[0.14em] text-[#5b4650]"
                >
                  CANCEL
                </button>
                <button
                  type="submit"
                  className="h-11 flex-1 rounded-full bg-[#8a0b55] font-caps text-[0.74rem] tracking-[0.16em] text-white shadow-[0_6px_14px_rgba(138,11,85,0.28)]"
                >
                  SEND DOVE
                </button>
              </div>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
