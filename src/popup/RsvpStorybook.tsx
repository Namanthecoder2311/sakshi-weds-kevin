// "Will you come?": the reply card with sequential field reveals and confetti confirmation.
import confetti from 'canvas-confetti';
import { motion } from 'framer-motion';
import { useState, type FormEvent } from 'react';
import { VineLotusDivider } from './ornaments';
import { reveal } from './reveal';

const label = 'block font-caps text-[0.72rem] tracking-[0.17em] text-[#5b4650]';
const field =
  'mt-2 block w-full border border-[#d9cdd6] bg-white/55 px-5 font-serif text-[1.08rem] text-[#3a2830] placeholder:text-[#8d7a85] focus:border-[#94205a] focus:outline-none';

export function RsvpStorybook() {
  const [name, setName] = useState('');
  const [attending, setAttending] = useState(true);
  const [sent, setSent] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
    void confetti({
      particleCount: 40,
      spread: 65,
      origin: { y: 0.72 },
      colors: ['#8a0b55', '#e87f97', '#f5cf6e', '#ffffff'],
      disableForReducedMotion: true,
    });
  };

  return (
    <section id="rsvp" className="relative overflow-clip py-12">
      <div className="mx-auto max-w-[460px] text-center">
        <motion.h2 {...reveal()} className="font-script text-[2.8rem] leading-none text-[#a0306a]">
          Will you come?
        </motion.h2>
        <motion.p {...reveal(0.08)} className="mt-3 font-serif text-[1.12rem] italic text-[#5b4650]">
          A seat at our table is already yours
        </motion.p>
        <motion.div {...reveal(0.14)}>
          <VineLotusDivider className="mt-3" />
        </motion.div>

        <motion.form
          {...reveal(0.1)}
          onSubmit={submit}
          className="relative mx-auto mt-6 w-[88%] max-w-[400px] rounded-[26px] border border-[#ddd0de] bg-[#fbf9ff]/80 px-5 pt-7 pb-6 text-left shadow-[0_12px_28px_-10px_rgba(120,80,130,0.3)]"
        >
          <span className="pointer-events-none absolute inset-[5px] rounded-[21px] border border-[#e6dbe8]" aria-hidden />
          <div className="relative space-y-4">
            <motion.label {...reveal(0.06)} className="block">
              <span className={label}>YOUR NAME</span>
              <input required autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" className={`${field} h-12 rounded-full`} />
            </motion.label>
            <motion.label {...reveal(0.1)} className="block">
              <span className={label}>PHONE NUMBER</span>
              <input type="tel" autoComplete="tel" placeholder="With country code, e.g. +91" className={`${field} h-12 rounded-full`} />
            </motion.label>
            <motion.fieldset {...reveal(0.14)}>
              <legend className={label}>WILL YOU BE THERE?</legend>
              <div className="mt-2 grid grid-cols-2 gap-2.5">
                {[true, false].map((yes) => (
                  <button
                    key={String(yes)}
                    type="button"
                    aria-pressed={attending === yes}
                    onClick={() => setAttending(yes)}
                    className={`h-12 rounded-full font-caps text-[0.68rem] tracking-[0.1em] transition active:scale-[0.97] ${
                      attending === yes
                        ? 'bg-[#8a0b55] text-white shadow-[0_5px_12px_rgba(138,11,85,0.32)]'
                        : 'border border-[#d9cdd6] bg-white/60 text-[#4f3a44]'
                    }`}
                  >
                    {yes ? 'JOYFULLY YES' : 'REGRETFULLY NO'}
                  </button>
                ))}
              </div>
            </motion.fieldset>
            <motion.label {...reveal(0.18)} className="block">
              <span className={label}>NUMBER OF GUESTS</span>
              <input type="number" min={1} max={20} defaultValue={1} className={`${field} h-12 rounded-full`} />
            </motion.label>
            <motion.label {...reveal(0.22)} className="block">
              <span className={label}>A MESSAGE FOR US</span>
              <textarea rows={3} placeholder="Your blessings & wishes..." className={`${field} rounded-[20px] py-3`} />
            </motion.label>
            <motion.button
              {...reveal(0.26)}
              type="submit"
              className="flex h-[52px] w-full items-center justify-center gap-3 rounded-full bg-[#8a0b55] font-caps text-[0.86rem] tracking-[0.2em] text-white shadow-[0_9px_18px_rgba(138,11,85,0.32)] transition active:scale-[0.98]"
            >
              <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" aria-hidden>
                <path d="M8 1.5 L14 14 L8 11.6 L2 14Z M8 5.5 V11.6" />
              </svg>
              SEND RSVP
            </motion.button>
            {sent && (
              <motion.p
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                role="status"
                className="text-center font-serif text-[1.08rem] italic text-[#7d1c48]"
              >
                {attending ? `We can't wait to celebrate with you, ${name.trim() || 'dear guest'}!` : `You'll be missed dearly, ${name.trim() || 'dear guest'}.`}
              </motion.p>
            )}
          </div>
        </motion.form>
      </div>
    </section>
  );
}
