// "Your reply" section:
// Emerald dotted envelope flap with pink-gem lotus seal opening onto an airmail-bordered
// white letter card with pink palace postage stamp, interactive RSVP controls, and preview modal.
import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { RSVP_COPY } from './data';
import { celebrateJoy, FadeRise } from './motion';
import { FloralCorner, LotusMedallion, PalaceStamp } from './ornaments';

export function ReplyEnvelope() {
  const [name, setName] = useState('');
  const [attending, setAttending] = useState<'yes' | 'no'>('yes');
  const [guests, setGuests] = useState(1);
  const [events, setEvents] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(RSVP_COPY.celebrations.map((c) => [c.id, true])),
  );
  const [wish, setWish] = useState('');
  const [previewOpen, setPreviewOpen] = useState(false);

  const toggleEvent = (id: string) => setEvents((prev) => ({ ...prev, [id]: !prev[id] }));

  const chosenList = RSVP_COPY.celebrations.filter((c) => events[c.id]).map((c) => c.label);
  const previewText =
    attending === 'yes'
      ? `Jai Jinendra! ${name.trim() || 'Guest'} will gladly join Sakshi & Kevin's celebrations in Mumbai (${guests} ${guests === 1 ? 'guest' : 'guests'}).\nEvents: ${chosenList.join(', ') || 'None selected'}${wish.trim() ? `\nWish: "${wish.trim()}"` : ''}`
      : `With love, ${name.trim() || 'Guest'} won't be able to attend in person, sending warmest blessings to Sakshi & Kevin.${wish.trim() ? `\nWish: "${wish.trim()}"` : ''}`;

  return (
    <section id="reply" className="relative overflow-hidden py-16 sm:py-22">
      <FloralCorner className="pointer-events-none absolute top-14 -left-4 w-24 opacity-85 sm:left-6 sm:w-28" />

      <div className="mx-auto max-w-[540px] px-4 text-center">
        <FadeRise>
          <h2 className="heading-pair">
            Your <em>reply</em>
          </h2>
          <p className="mt-2 font-serif text-[1.06rem] text-[#57544c]">{RSVP_COPY.deadline}</p>
        </FadeRise>

        {/* Emerald Envelope + Sliding Airmail Letter Card */}
        <FadeRise delay={0.14}>
          <div className="relative mx-auto mt-8 max-w-[400px] overflow-hidden rounded-sm bg-[#167b56] pt-14 shadow-[0_26px_54px_-22px_rgba(14,56,42,0.5)]">
            {/* Emerald dotted envelope back & angled flap lines */}
            <div
              className="silk-dots pointer-events-none absolute inset-x-0 top-0 h-32"
              style={{
                backgroundImage:
                  'radial-gradient(circle, rgba(255, 240, 198, 0.7) 1.3px, transparent 1.5px), linear-gradient(180deg, #1b9365 0%, #126a48 100%)',
                backgroundSize: '16px 18px, 100% 100%',
              }}
              aria-hidden
            />
            <svg viewBox="0 0 400 90" className="pointer-events-none absolute inset-x-0 top-0 w-full" aria-hidden>
              <path d="M0 0 L200 72 L400 0" fill="none" stroke="#e4bc62" strokeWidth="1.8" />
            </svg>

            {/* Pink-gem lotus wax seal on envelope */}
            <div className="pointer-events-none absolute top-12 left-1/2 z-20 -translate-x-1/2">
              <LotusMedallion size={50} className="drop-shadow-[0_4px_8px_rgba(0,0,0,0.3)]" />
            </div>

            {/* White Letter Card with Airmail Stripes & Stamp */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                celebrateJoy();
                setPreviewOpen(true);
              }}
              className="relative z-10 mx-2.5 mb-2.5 bg-[#fcfaf4] text-left shadow-[0_-6px_22px_rgba(0,0,0,0.14)]"
            >
              {/* Top Airmail Stripe */}
              <div className="airmail-border h-2 w-full" aria-hidden />

              <div className="relative px-6 pt-7 pb-8 sm:px-7">
                {/* Postage Stamp Top-Right */}
                <PalaceStamp className="pointer-events-none absolute top-3 right-3 w-14 opacity-95" />

                {/* Your name */}
                <label className="block font-serif text-[1.12rem] text-[#3a3832]">
                  Your name
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your full name"
                    className="mt-1.5 w-full border-b border-[#d4cbb8] bg-transparent py-1.5 font-serif text-[1.08rem] text-[#2f302c] placeholder:text-[#aba494] focus:border-[#9e2152] focus:outline-none"
                  />
                </label>

                {/* Will you join us? */}
                <div className="mt-6">
                  <p className="font-serif text-[1.12rem] text-[#3a3832]">Will you join us?</p>
                  <div className="mt-2.5 flex items-center gap-6">
                    {(
                      [
                        { val: 'yes', label: 'Yes, gladly' },
                        { val: 'no', label: 'No, with love' },
                      ] as const
                    ).map((opt) => (
                      <label key={opt.val} className="flex cursor-pointer items-center gap-2 font-serif text-[1.04rem] text-[#3a3832]">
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
                  <p className="font-serif text-[1.12rem] text-[#3a3832]">Which celebrations?</p>
                  <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-3">
                    {RSVP_COPY.celebrations.map((c) => (
                      <label key={c.id} className="flex cursor-pointer items-start gap-2.5 font-serif text-[#3a3832]">
                        <input
                          type="checkbox"
                          checked={!!events[c.id]}
                          onChange={() => toggleEvent(c.id)}
                          className="mt-1 h-4 w-4 shrink-0 accent-[#9e2152]"
                        />
                        <span className="leading-tight">
                          <span className="block text-[1.04rem]">{c.label}</span>
                          <span className="block text-[0.9rem] text-[#6d695f]">{c.date}</span>
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* A wish for us */}
                <label className="mt-6 block font-serif text-[1.12rem] text-[#3a3832]">
                  A wish for us <span className="italic text-[#6b675c]">(optional)</span>
                  <textarea
                    rows={2}
                    value={wish}
                    onChange={(e) => setWish(e.target.value)}
                    placeholder="Write a warm note for Sakshi & Kevin"
                    className="mt-2 w-full resize-none border-y border-[#d4cbb8] bg-transparent py-2 font-serif text-[1.02rem] leading-relaxed text-[#2f302c] placeholder:text-[#aba494] focus:border-[#9e2152] focus:outline-none"
                  />
                </label>

                {/* Preview reply emerald pill button */}
                <div className="mt-6 text-center">
                  <button
                    type="submit"
                    className="gold-shimmer inline-flex min-h-12 min-w-[200px] items-center justify-center rounded-full border border-[#c6b588] bg-[#167d57] px-8 font-serif text-[1.15rem] text-white shadow-[0_10px_24px_-10px_rgba(14,82,56,0.75)] transition-transform hover:scale-[1.02] active:scale-[0.98]"
                  >
                    Preview reply
                  </button>
                  <p className="mt-2.5 font-sans text-[0.76rem] text-[#6e6a60]">
                    Check your reply, then share it on WhatsApp.
                  </p>
                </div>
              </div>

              {/* Bottom Airmail Stripe */}
              <div className="airmail-border h-2 w-full" aria-hidden />
            </form>
          </div>
        </FadeRise>
      </div>

      {/* Preview Modal */}
      <AnimatePresence>
        {previewOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Reply preview"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewOpen(false)}
          >
            <motion.div
              className="w-full max-w-md rounded-2xl border border-[#e3d7bd] bg-[#fcfaf4] p-6 text-center shadow-2xl"
              initial={{ scale: 0.92, y: 12 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.94, y: 8 }}
              onClick={(e) => e.stopPropagation()}
            >
              <LotusMedallion size={46} className="mx-auto" />
              <h3 className="mt-2 font-serif text-[1.6rem] text-[#2f302c]">
                Your <em>reply preview</em>
              </h3>
              <p className="mt-3 whitespace-pre-line rounded-xl border border-[#e8dec9] bg-white p-4 text-left font-serif text-[1.04rem] leading-relaxed text-[#3a3832]">
                {previewText}
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(previewText)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full bg-[#167d57] px-5 py-2 font-serif text-[1rem] text-white transition hover:bg-[#136a4a]"
                >
                  Share on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => setPreviewOpen(false)}
                  className="rounded-full border border-[#cfc6b4] px-5 py-2 font-serif text-[1rem] text-[#3a3832] hover:bg-[#f2ece0]"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
