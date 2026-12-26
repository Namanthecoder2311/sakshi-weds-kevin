// Section 1: Ganesha invocation shloka, formal parents invitation card,
// overhanging jeweled latkans, double-arch frame, and View on Map action.
import { motion } from 'framer-motion';
import { COUPLE, FORMAL_SHLOKA } from './data';
import { HangingLatkan, LotusAccent } from './ornaments';

export function FormalInvitation({ palaceHorizonSrc }: { palaceHorizonSrc: string }) {
  return (
    <section id="invitation" className="relative overflow-hidden pt-12 pb-20">
      {/* Subtle pastel Udaipur silhouette & yellow garden wash along bottom edges */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-56 overflow-hidden opacity-28" aria-hidden>
        <img src={palaceHorizonSrc} alt="" className="h-full w-full object-cover object-center blur-[0.5px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#f6eff4] via-transparent to-[#f6eff4]" />
      </div>

      {/* Overhead 3 hanging floral chandelier latkans */}
      <div className="pointer-events-none mx-auto flex max-w-[420px] justify-between px-4" aria-hidden>
        <HangingLatkan className="-mt-6 w-14 opacity-95" tall />
        <HangingLatkan className="-mt-10 w-16 opacity-95" />
        <HangingLatkan className="-mt-6 w-14 opacity-95" tall />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.75, ease: [0.22, 0.8, 0.28, 1] }}
        className="relative z-10 mx-auto -mt-8 max-w-[390px] px-4 sm:max-w-[430px]"
      >
        {/* Outer Scalloped Arch Double Border Card */}
        <div className="relative rounded-t-[195px] rounded-b-[96px] border border-[#e3a8be] bg-white/80 p-2 shadow-[0_24px_56px_-26px_rgba(95,30,60,0.32)] backdrop-blur-xs">
          <div className="relative rounded-t-[188px] rounded-b-[90px] border border-dashed border-[#d993ad]/80 px-6 pt-14 pb-12 text-center sm:px-8">
            <p className="font-serif text-[1.05rem] font-medium tracking-wider text-[#6f4857]">
              {FORMAL_SHLOKA.invocation}
            </p>

            <p className="mt-4 font-serif text-[0.9rem] leading-relaxed text-[#5e4752]">
              {FORMAL_SHLOKA.verseLine1}
              <br />
              {FORMAL_SHLOKA.verseLine2}
            </p>

            <p className="mt-5 font-serif text-[1.06rem] leading-snug italic text-[#5e4752]">
              {FORMAL_SHLOKA.introLine1}
              <br />
              {FORMAL_SHLOKA.introLine2}
              <br />
              {FORMAL_SHLOKA.introLine3}
            </p>

            <LotusAccent className="my-4" />

            <h2 className="font-serif text-[2.2rem] font-normal tracking-[0.14em] text-[#8b1c4c] sm:text-[2.45rem]">
              {COUPLE.groomCaps}
            </h2>
            <p className="mt-1 whitespace-pre-line font-serif text-[0.95rem] leading-snug italic text-[#69525c]">
              {COUPLE.groomParents}
            </p>

            <p className="my-2 font-script text-[1.5rem] text-[#9b6a7a]">&amp;</p>

            <h2 className="font-serif text-[2.2rem] font-normal tracking-[0.14em] text-[#8b1c4c] sm:text-[2.45rem]">
              {COUPLE.brideCaps}
            </h2>
            <p className="mt-1 whitespace-pre-line font-serif text-[0.95rem] leading-snug italic text-[#69525c]">
              {COUPLE.brideParents}
            </p>

            <LotusAccent className="my-4" />

            <p className="font-serif text-[0.88rem] font-semibold tracking-[0.18em] text-[#4c3941]">
              {COUPLE.dateFull}
            </p>
            <p className="mt-1 font-sans text-[0.76rem] font-medium tracking-[0.22em] text-[#7a5d68]">
              {COUPLE.shubhVivah}
            </p>
            <p className="mt-1 font-serif text-[1.06rem] italic text-[#5c4650]">{COUPLE.venue}</p>

            <a
              href={COUPLE.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-[#d6b7c4] bg-[#fbf6f9] px-5 py-1.5 font-sans text-[0.68rem] font-medium tracking-[0.18em] text-[#5c3645] shadow-xs transition hover:border-[#8b1c4c] hover:text-[#8b1c4c]"
            >
              <span>📍</span> VIEW ON MAP
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
