// "Your reply" section:
// Emerald dotted envelope V-flap with pink-gem Kundan lotus seal opens onto an airmail-bordered
// letter card ("Dear Tara & Veer," + pink palace postage stamp) and interactive RSVP controls.
import { AnimatePresence, motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { RSVP_COPY } from './data';
import { celebrateJoy, FadeRise } from './motion';
import { FloralCorner, LotusMedallion, PalaceStamp } from './ornaments';

export function ReplyEnvelope() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });

  const [name, setName] = useState('');
  const [attending, setAttending] = useState<'yes' | 'no'>('yes');
  const [guests, setGuests] = useState(1);
  const [events, setEvents] = useState<Record<string, boolean>>({
    mehndi: false,
    sangeet: false,
    haldi: false,
    pheras: false,
  });
  const [wish, setWish] = useState('');
  const [previewOpen, setPreviewOpen] = useState(false);

  const toggleEvent = (id: string) => setEvents((prev) => ({ ...prev, [id]: !prev[id] }));

  const chosenList = RSVP_COPY.celebrations.filter((c) => events[c.id]).map((c) => c.label);
  const previewText =
    attending === 'yes'
      ? `Namaste! ${name.trim() || 'Guest'} will gladly join Tara & Veer's celebrations in Udaipur (${guests} ${guests === 1 ? 'guest' : 'guests'}).\nEvents: ${chosenList.join(', ') || 'None selected'}${wish.trim() ? `\nWish: "${wish.trim()}"` : ''}`
      : `With love, ${name.trim() || 'Guest'} won't be able to attend in person, sending warmest blessings to Tara & Veer.${wish.trim() ? `\nWish: "${wish.trim()}"` : ''}`;

  return (
    <section id="reply" className="relative overflow-hidden py-16 sm:py-22">
      <FloralCorner className="pointer-events-none absolute top-14 -left-3 w-20 opacity-85 sm:left-6 sm:w-28" />

      <div className="mx-auto max-w-[540px] px-4 text-center">
        <FadeRise>
          <h2 className="heading-pair">
            Your <em>reply</em>
          </h2>
          <p className="mt-2 font-serif text-[1.06rem] text-[#57544c]">{RSVP_COPY.deadline}</p>
        </FadeRise>

        {/* Emerald Envelope + Sliding Airmail Letter Card */}
        <div ref={ref} className="relative mx-auto mt-8 max-w-[392px]">
          <div className="relative overflow-hidden rounded-xs bg-[#167b56] pt-3.5 shadow-[0_24px_50px_-22px_rgba(14,56,42,0.5)]">
            {/* Emerald dotted envelope pocket background */}
            <div
              className="silk-dots pointer-events-none absolute inset-x-0 top-0 h-28"
              style={{
                backgroundImage:
                  'radial-gradient(circle, rgba(255, 240, 198, 0.7) 1.3px, transparent 1.5px), linear-gradient(180deg, #1b9365 0%, #126a48 100%)',
                backgroundSize: '16px 18px, 100% 100%',
              }}
              aria-hidden
            />

            {/* Animated Emerald V-Flap + Lotus Seal that swings open as you scroll in */}
            <motion.div
              className="pointer-events-none absolute inset-x-0 top-0 z-20 h-24 origin-top"
              initial={{ rotateX: 0, opacity: 1 }}
              animate={inView ? { rotateX: 180, opacity: 0 } : { rotateX: 0, opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 0.8, 0.28, 1] }}
              style={{ backfaceVisibility: 'hidden', transformStyle: 'preserve-3d' }}
              aria-hidden
            >
              <div
                className="silk-dots h-full w-full"
                style={{
                  clipPath: 'polygon(0 0, 100% 0, 50% 94%)',
                  backgroundColor: '#157f57',
                  backgroundImage:
                    'radial-gradient(circle, rgba(255, 240, 198, 0.75) 1.3px, transparent 1.5px), linear-gradient(180deg, #1d9a6b 0%, #136d4a 100%)',
                  backgroundSize: '16px 18px, 100% 100%',
                }}
              />
              <svg viewBox="0 0 400 96" className="absolute inset-0 h-full w-full">
                <path d="M0 0 L200 90 L400 0" fill="none" stroke="#e4bc62" strokeWidth="2.2" />
              </svg>
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/3">
                <LotusMedallion size={48} className="drop-shadow-[0_4px_8px_rgba(0,0,0,0.3)]" />
              </div>
            </motion.div>

            {/* White Letter Card with Top & Bottom Airmail Stripes & Greeting + Stamp */}
            <motion.form
              onSubmit={(e) => {
                e.preventDefault();
                celebrateJoy();
                setPreviewOpen(true);
              }}
              initial={{ y: 24 }}
              animate={inView ? { y: 0 } : { y: 24 }}
              transition={{ duration: 0.85, delay: 0.35, ease: [0.22, 0.8, 0.28, 1] }}
              className="relative z-10 mx-2.5 mb-2.5 border border-[#dfd5be] bg-[#fcfaf4] text-left shadow-[0_-4px_18px_rgba(0,0,0,0.14)]"
            >
              {/* Top Airmail Stripe */}
              <div className="airmail-border h-2 w-full" aria-hidden />

              <div className="relative px-6 pt-5 pb-7 sm:px-7">
                {/* Script Salutation + Pink Palace Postage Stamp Row */}
                <div className="mb-5 flex items-center justify-between gap-2">
                  <p className="font-script text-[2rem] leading-none text-[#8d244d]">{RSVP_COPY.greeting}</p>
                  <PalaceStamp className="w-13 shrink-0 opacity-95" />
                </div>

                {/* Your name */}
                <label className="block font-serif text-[1.1rem] text-[#3a3832]">
                  Your name
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your full name"
                    className="mt-1.5 w-full border-b border-[#d4cbb8] bg-transparent py-1.5 font-serif text-[1.06rem] text-[#2f302c] placeholder:text-[#aba494] focus:border-[#9e2152] focus:outline-none"
                  />
                </label>

                {/* Will you join us? */}
                <div className="mt-6">
                  <p className="font-serif text-[1.1rem] text-[#3a3832]">Will you join us?</p>
                  <div className="mt-2.5 flex items-center gap-6">
                    {(
                      [
                        { val: 'yes', label: 'Yes, gladly' },
                        { val: 'no', label: 'No, with love' },
                      ] as const
                    ).map((opt) => (
                      <label
                        key={opt.val}
                        className="flex cursor-pointer items-center gap-2 font-serif text-[1.04rem] text-[#3a3832]"
                      >
                        <input
                          type="radio"
                          name="attending"
                          checked={attending === opt.val}
                          onChange={() => setAttending(opt.val)}
                          className="h-4 w-4 accent-[#9e2152]"
                        />
                        <span>{opt.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Divider */}
                <div className="my-5 h-px bg-[#e4dccb]" />

                {/* Guests stepper */}
                <div className="flex items-center justify-between gap-3">
                  <div className="font-serif text-[1.08rem] leading-tight text-[#3a3832]">
                    Guests
                    <span className="block text-[0.95rem] italic text-[#6c685d]">(including you)</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setGuests((g) => Math.max(1, g - 1))}
                      aria-label="Decrease guests"
                      className="grid h-8 w-8 place-items-center rounded-full border border-[#cfc6b4] font-serif text-lg text-[#4e4a42] transition hover:border-[#9e2152]"
                    >
                      −
                    </button>
                    <span className="min-w-8 border-b border-[#cfc6b4] pb-0.5 text-center font-serif text-[1.12rem] text-[#2f302c]">
                      {guests}
                    </span>
                    <button
                      type="button"
                      onClick={() => setGuests((g) => Math.min(10, g + 1))}
                      aria-label="Increase guests"
                      className="grid h-8 w-8 place-items-center rounded-full border border-[#cfc6b4] font-serif text-lg text-[#4e4a42] transition hover:border-[#9e2152]"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="my-5 h-px bg-[#e4dccb]" />

                {/* Which celebrations? */}
                <div>
                  <p className="font-serif text-[1.1rem] text-[#3a3832]">Which celebrations?</p>
                  <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-3">
                    {RSVP_COPY.celebrations.map((c) => (
                      <label key={c.id} className="flex cursor-pointer items-start gap-2.5 font-serif text-[#3a3832]">
                        <input
                          type="checkbox"
                          checked={!!events[c.id]}
                          onChange={() => toggleEvent(c.id)}
                          className="mt-1 h-4 w-4 accent-[#9e2152]"
                        />
                        <span className="leading-tight">
                          <span className="block text-[1.04rem]">{c.label}</span>
                          <span className="block text-[0.88rem] text-[#6d695f]">{c.date}</span>
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* A wish for us */}
                <label className="mt-6 block font-serif text-[1.1rem] text-[#3a3832]">
                  A wish for us <span className="italic text-[#6b675c]">(optional)</span>
                  <textarea
                    rows={2}
                    value={wish}
                    onChange={(e) => setWish(e.target.value)}
                    placeholder="Write a warm note for Tara & Veer"
                    className="mt-2 w-full resize-none border-y border-[#d4cbb8] bg-transparent py-2 font-serif text-[1.02rem] leading-relaxed text-[#2f302c] placeholder:text-[#aba494] focus:border-[#9e2152] focus:outline-none"
                  />
                </label>

                {/* Preview reply emerald double-ring pill button */}
                <div className="mt-7 text-center">
                  <button
                    type="submit"
                    className="gold-shimmer inline-flex items-center justify-center rounded-full bg-[#157d58] px-9 py-2.5 font-serif text-[1.08rem] text-white ring-2 ring-[#157d58] ring-offset-2 ring-offset-[#fcfaf4] shadow-[0_8px_20px_-6px_rgba(14,75,52,0.5)] transition hover:bg-[#116849] active:scale-[0.98]"
                  >
                    Preview reply
                  </button>
                  <p className="mt-2.5 text-[0.76rem] text-[#757166]">Preview only. Your reply will not be sent.</p>
                </div>
              </div>

              {/* Bottom Airmail Stripe */}
              <div className="airmail-border h-2 w-full" aria-hidden />
            </motion.form>
          </div>
        </div>
      </div>

      {/* Interactive Reply Preview Modal */}
      <AnimatePresence>
        {previewOpen && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 px-5 backdrop-blur-xs"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewOpen(false)}
          >
            <motion.div
              className="w-full max-w-[360px] rounded-2xl border border-[#e3d7bd] bg-[#fcfaf4] p-7 text-center shadow-2xl"
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <LotusMedallion size={52} className="mx-auto" />
              <h3 className="mt-3 font-script text-[2.4rem] leading-none text-[#9e2152]">Thank you</h3>
              <p className="mt-3 whitespace-pre-line font-serif text-[1.06rem] leading-relaxed text-[#3d3b34]">
                {previewText}
              </p>
              <button
                type="button"
                onClick={() => setPreviewOpen(false)}
                className="mt-6 rounded-full bg-[#157d58] px-7 py-2 font-serif text-base text-white transition hover:bg-[#116849]"
              >
                Close preview
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
