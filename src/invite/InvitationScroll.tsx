// "Our invitation" section:
// Two golden scroll rods start closed in the center with the pink-gem lotus clasp,
// then smoothly unroll vertically as the user scrolls in, revealing the parchment invitation text.
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { COUPLE, INVITE_TEXT } from './data';
import { FloralCorner, LotusMedallion, ScrollRod } from './ornaments';

export function InvitationScroll() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });

  return (
    <section id="invitation" className="relative overflow-hidden py-20 sm:py-28">
      {/* Subtle painted rose & parakeet sprig on upper-left margin */}
      <FloralCorner className="pointer-events-none absolute top-10 -left-4 w-24 opacity-85 sm:left-6 sm:w-32" />

      <div className="mx-auto max-w-[540px] px-5 text-center">
        <h2 className="heading-pair">
          Our <em>invitation</em>
        </h2>

        {/* Unrolling Scroll Container */}
        <div ref={ref} className="relative mx-auto mt-10 max-w-[440px]">
          {/* Top Golden Scroll Rod */}
          <motion.div
            className="relative z-20"
            initial={{ y: 120 }}
            animate={inView ? { y: 0 } : { y: 120 }}
            transition={{ duration: 1.05, ease: [0.22, 0.8, 0.28, 1] }}
          >
            <ScrollRod />
          </motion.div>

          {/* Parchment Body that unrolls vertically */}
          <motion.div
            className="relative z-10 mx-auto -my-2 w-[90%] overflow-hidden bg-gradient-to-b from-[#f3ecd9] via-[#fbf7eb] to-[#f2ead4] shadow-[0_22px_50px_-24px_rgba(70,50,20,0.45)]"
            initial={{ maxHeight: 44, opacity: 0.8 }}
            animate={inView ? { maxHeight: 680, opacity: 1 } : { maxHeight: 44, opacity: 0.8 }}
            transition={{ duration: 1.05, ease: [0.22, 0.8, 0.28, 1] }}
          >
            {/* Inner thin antique gold border frame */}
            <div className="relative m-2.5 border border-[#d6b36c]/80 px-5 py-9 sm:m-3 sm:px-7 sm:py-11">
              <FloralCorner className="pointer-events-none absolute -top-2 -left-2 w-16 opacity-90 sm:w-20" />
              <FloralCorner flipX className="pointer-events-none absolute -top-2 -right-2 w-16 opacity-90 sm:w-20" />

              {/* Center clasp medallion shown briefly while rolled, fading out as it opens */}
              <motion.div
                className="pointer-events-none absolute inset-x-0 top-1/2 flex -translate-y-1/2 justify-center"
                initial={{ opacity: 1, scale: 1 }}
                animate={inView ? { opacity: 0, scale: 0.7 } : { opacity: 1, scale: 1 }}
                transition={{ duration: 0.45 }}
              >
                <LotusMedallion size={56} />
              </motion.div>

              {/* Invitation Text */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: 0.65, delay: 0.35 }}
              >
                <p className="font-serif text-[1.15rem] leading-[1.6] italic text-[#47453e] sm:text-[1.24rem]">
                  Dear family and friends,
                </p>
                <p className="mt-2 whitespace-pre-line font-serif text-[1.15rem] leading-[1.62] text-[#3a3832] sm:text-[1.22rem]">
                  Join us by Lake Pichola for two days of music and laughter. We&apos;d love your blessings as we take our pheras.
                </p>

                <div className="mx-auto my-6 h-px w-[78%] bg-[#d9c9a6]" />

                {/* Two-column Bride & Groom Parents Block */}
                <div className="grid grid-cols-[1fr_auto_1fr] items-start gap-2 sm:gap-3">
                  <div>
                    <p className="font-serif text-[1.75rem] leading-none text-[#2f302c] sm:text-[2rem]">{COUPLE.bride}</p>
                    <p className="mt-1 font-sans text-[0.72rem] font-medium tracking-[0.18em] text-[#5c594f]">{COUPLE.brideLast}</p>
                    <p className="mt-3 font-serif text-[0.98rem] italic text-[#6b675c]">Daughter of</p>
                    <p className="mt-0.5 font-serif text-[1.04rem] leading-snug text-[#3a3832]">{COUPLE.brideParents}</p>
                  </div>

                  <span className="pt-3 font-serif text-[1.15rem] italic text-[#6e6a60]">&amp;</span>

                  <div>
                    <p className="font-script text-[2.25rem] leading-none text-[#9e2152] sm:text-[2.55rem]">{COUPLE.groom}</p>
                    <p className="mt-0.5 font-sans text-[0.72rem] font-medium tracking-[0.18em] text-[#5c594f]">{COUPLE.groomLast}</p>
                    <p className="mt-3 font-serif text-[0.98rem] italic text-[#6b675c]">Son of</p>
                    <p className="mt-0.5 font-serif text-[1.04rem] leading-snug text-[#3a3832]">{COUPLE.groomParents}</p>
                  </div>
                </div>

                <div className="mx-auto my-6 h-px w-[78%] bg-[#d9c9a6]" />

                <p className="font-serif text-[1.12rem] italic text-[#5c594f]">{INVITE_TEXT.closingNote}</p>
                <p className="mt-0.5 font-script text-[2.1rem] leading-tight text-[#9e2152]">{INVITE_TEXT.closingSign}</p>
              </motion.div>
            </div>
          </motion.div>

          {/* Bottom Golden Scroll Rod */}
          <motion.div
            className="relative z-20"
            initial={{ y: -120 }}
            animate={inView ? { y: 0 } : { y: -120 }}
            transition={{ duration: 1.05, ease: [0.22, 0.8, 0.28, 1] }}
          >
            <ScrollRod />
          </motion.div>
        </div>
      </div>

      {/* Subtle corner sprig bottom-right */}
      <FloralCorner flipX flipY className="pointer-events-none absolute right-0 bottom-2 w-20 opacity-80 sm:right-8 sm:w-28" />
    </section>
  );
}
