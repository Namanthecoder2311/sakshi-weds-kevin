// Section 5: "Will you come? — A seat at our table is already yours"
// Interactive frosted blush storybook RSVP card with sequential field reveals and confetti preview.
import confetti from 'canvas-confetti';
import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { VineLotusDivider } from './ornaments';

const fieldReveal = (delay: number) => ({
  initial: { opacity: 0, y: 12, filter: 'blur(2px)' },
  whileInView: { opacity: 1, y: 0, filter: 'blur(0px)' },
  viewport: { once: true, amount: 0.1 },
  transition: { duration: 0.55, delay, ease: [0.22, 0.8, 0.28, 1] as const },
});

export function RsvpStorybook() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [attending, setAttending] = useState<'yes' | 'no'>('yes');
  const [guests, setGuests] = useState('1');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      void confetti({
        particleCount: 55,
        spread: 68,
        origin: { y: 0.72 },
        colors: ['#9b1b59', '#e5b34c', '#f49cba', '#ffffff'],
      });
    } catch {
      /* ignore */
    }
    setSubmitted(true);
  };

  return (
    <section id="rsvp" className="relative overflow-hidden py-12 text-center sm:py-18">
      <div className="mx-auto max-w-[540px] px-4">
        <motion.div {...fieldReveal(0)}>
          <h2 className="font-script text-[2.95rem] leading-none text-[#8b1c4c] sm:text-[3.3rem]">
            Will you come?
          </h2>
          <p className="mt-1 font-serif text-[1.06rem] italic text-[#6d5560]">
            A seat at our table is already yours
          </p>
          <VineLotusDivider className="mt-2.5" />
        </motion.div>

        {/* Frosted Blush RSVP Card */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7 }}
          className="book-card mx-auto mt-7 max-w-[404px] rounded-2xl px-6 py-7 text-left shadow-[0_22px_50px_-24px_rgba(90,32,60,0.3)] sm:px-7"
        >
          {/* YOUR NAME */}
          <motion.label {...fieldReveal(0.06)} className="block">
            <span className="font-sans text-[0.68rem] font-medium tracking-[0.2em] text-[#5c4851]">YOUR NAME</span>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Full name"
              className="mt-2 w-full rounded-full border border-[#d9c7d0] bg-white/75 px-4 py-2.5 font-serif text-[1.04rem] text-[#3a2830] placeholder:text-[#9c8690] focus:border-[#8b1c4c] focus:outline-none"
            />
          </motion.label>

          {/* PHONE NUMBER */}
          <motion.label {...fieldReveal(0.12)} className="mt-4 block">
            <span className="font-sans text-[0.68rem] font-medium tracking-[0.2em] text-[#5c4851]">
              PHONE NUMBER
            </span>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="With country code, e.g. +91"
              className="mt-2 w-full rounded-full border border-[#d9c7d0] bg-white/75 px-4 py-2.5 font-serif text-[1.04rem] text-[#3a2830] placeholder:text-[#9c8690] focus:border-[#8b1c4c] focus:outline-none"
            />
          </motion.label>

          {/* WILL YOU BE THERE? */}
          <motion.div {...fieldReveal(0.18)} className="mt-5">
            <span className="font-sans text-[0.68rem] font-medium tracking-[0.2em] text-[#5c4851]">
              WILL YOU BE THERE?
            </span>
            <div className="mt-2 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setAttending('yes')}
                className={`rounded-full px-3 py-2.5 font-sans text-[0.66rem] font-medium tracking-[0.16em] transition ${
                  attending === 'yes'
                    ? 'bg-[#8f0c4a] text-white shadow-sm'
                    : 'border border-[#d9c7d0] bg-white/70 text-[#5a464f]'
                }`}
              >
                JOYFULLY YES
              </button>
              <button
                type="button"
                onClick={() => setAttending('no')}
                className={`rounded-full px-3 py-2.5 font-sans text-[0.66rem] font-medium tracking-[0.16em] transition ${
                  attending === 'no'
                    ? 'bg-[#8f0c4a] text-white shadow-sm'
                    : 'border border-[#d9c7d0] bg-white/70 text-[#5a464f]'
                }`}
              >
                REGRETFULLY NO
              </button>
            </div>
          </motion.div>

          {/* NUMBER OF GUESTS */}
          <motion.label {...fieldReveal(0.22)} className="mt-5 block">
            <span className="font-sans text-[0.68rem] font-medium tracking-[0.2em] text-[#5c4851]">
              NUMBER OF GUESTS
            </span>
            <input
              type="number"
              min={1}
              max={12}
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              className="mt-2 w-full rounded-full border border-[#d9c7d0] bg-white/75 px-4 py-2.5 font-serif text-[1.04rem] text-[#3a2830] focus:border-[#8b1c4c] focus:outline-none"
            />
          </motion.label>

          {/* A MESSAGE FOR US */}
          <motion.label {...fieldReveal(0.26)} className="mt-5 block">
            <span className="font-sans text-[0.68rem] font-medium tracking-[0.2em] text-[#5c4851]">
              A MESSAGE FOR US
            </span>
            <textarea
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Your blessings & wishes..."
              className="mt-2 w-full resize-none rounded-2xl border border-[#d9c7d0] bg-white/75 px-4 py-2.5 font-serif text-[1.04rem] text-[#3a2830] placeholder:text-[#9c8690] focus:border-[#8b1c4c] focus:outline-none"
            />
          </motion.label>

          {/* SEND RSVP */}
          <motion.button
            {...fieldReveal(0.3)}
            type="submit"
            className="foil-shimmer mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-b from-[#9d0e52] to-[#7c0a3f] py-3 font-sans text-[0.74rem] font-medium tracking-[0.22em] text-white shadow-[0_12px_26px_-8px_rgba(120,10,60,0.55)] transition hover:brightness-105 active:scale-[0.99]"
          >
            <span className="text-xs">▲</span> SEND RSVP
          </motion.button>
        </motion.form>
      </div>

      {/* Confirmation Popup Modal */}
      <AnimatePresence>
        {submitted && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 px-5 backdrop-blur-xs"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSubmitted(false)}
          >
            <motion.div
              className="w-full max-w-[360px] rounded-2xl border border-[#e3cad4] bg-[#fffbfd] p-7 text-center shadow-2xl"
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <p className="font-script text-[2.6rem] leading-none text-[#8b1c4c]">With Gratitude</p>
              <p className="mt-3 font-serif text-[1.06rem] leading-relaxed text-[#4f3943]">
                {attending === 'yes'
                  ? `Thank you, ${name.trim() || 'dear guest'}! Your seat (${guests} ${Number(guests) === 1 ? 'guest' : 'guests'}) at Arjun & Kiara's celebration is saved.`
                  : `Thank you for your warm wishes, ${name.trim() || 'dear friend'}. You will be missed in Udaipur!`}
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-6 rounded-full bg-[#8f0c4a] px-7 py-2 font-sans text-[0.7rem] tracking-[0.2em] text-white"
              >
                CLOSE
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
