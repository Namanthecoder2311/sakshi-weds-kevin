// The formal invitation: Ganesha shloka, both families, date and place, inside a tall inlaid arch.
import { motion } from 'framer-motion';
import { COUPLE, FORMAL_SHLOKA } from './data';
import { HangingLatkan, LotusAccent, MapPin, MehrabFrame, MustardField } from './ornaments';
import { pill, reveal } from './reveal';

export function FormalInvitation({ palaceSrc }: { palaceSrc: string }) {
  const name = 'font-caps text-[2.05rem] leading-tight tracking-[0.05em] text-[#8c1350]';
  const parents = 'mt-1.5 font-serif text-[1.02rem] leading-[1.45] whitespace-pre-line italic text-[#5b4650]';
  return (
    <section id="invitation" className="relative overflow-clip pt-14 pb-12">
      <div className="pointer-events-none absolute inset-x-0 top-0 bottom-20 bg-gradient-to-b from-[#f7f4fc] via-[#f3effb] to-[#efe7f6]" aria-hidden>
        <div
          className="absolute inset-x-0 bottom-0 h-72 bg-cover bg-bottom opacity-35"
          style={{
            backgroundImage: `url(${palaceSrc})`,
            maskImage: 'linear-gradient(180deg, transparent, #000 55%)',
          }}
        />
      </div>

      <div className="relative mx-auto max-w-[460px]">
        <MustardField className="absolute bottom-6 -left-6 w-32 opacity-90" />
        <MustardField className="absolute -right-6 bottom-6 w-32 -scale-x-100 opacity-90" />

        <div className="relative mx-auto w-[82%] max-w-[380px]">
          <MehrabFrame>
            <div className="px-3 pt-[5.6rem] pb-[6.2rem] text-center">
              <motion.p {...reveal(0.05)} className="font-serif text-[1.3rem] text-[#8d6b2c]">
                {FORMAL_SHLOKA.invocation}
              </motion.p>
              <motion.p {...reveal(0.12)} className="mt-4 font-serif text-[0.95rem] leading-[1.9] font-medium text-[#3f2c36]">
                {FORMAL_SHLOKA.verseLine1}
                <br />
                {FORMAL_SHLOKA.verseLine2}
              </motion.p>
              <motion.p {...reveal(0.18)} className="mt-4 font-serif text-[1.12rem] italic text-[#5b4650]">
                {FORMAL_SHLOKA.introLine1}
              </motion.p>
              <motion.p {...reveal(0.22)} className="mt-1 font-serif text-[1.08rem] leading-relaxed text-[#4b3841]">
                {FORMAL_SHLOKA.introLine2}
                <br />
                {FORMAL_SHLOKA.introLine3}
              </motion.p>
              <motion.div {...reveal(0.1)}>
                <LotusAccent className="mt-5 mb-4" />
              </motion.div>

              <motion.h2 {...reveal(0.06)} className={name}>
                {COUPLE.groomCaps}
              </motion.h2>
              <motion.p {...reveal(0.12)} className={parents}>
                {COUPLE.groomParents}
              </motion.p>
              <motion.p {...reveal(0.14)} className="my-2.5 font-serif text-[1.7rem] leading-none italic text-[#6b5058]">
                &amp;
              </motion.p>
              <motion.h2 {...reveal(0.06)} className={name}>
                {COUPLE.brideCaps}
              </motion.h2>
              <motion.p {...reveal(0.12)} className={parents}>
                {COUPLE.brideParents}
              </motion.p>
              <motion.div {...reveal(0.1)}>
                <LotusAccent className="mt-5 mb-4" />
              </motion.div>

              <motion.p {...reveal(0.06)} className="font-caps text-[0.98rem] font-semibold tracking-[0.06em] text-[#8c1350] [font-variant-caps:small-caps]">
                {COUPLE.dateDay}, {COUPLE.dateNum}
                <sup className="text-[0.62em]">{COUPLE.dateOrd}</sup> {COUPLE.dateMonth}
              </motion.p>
              <motion.p {...reveal(0.1)} className="mt-2 font-caps text-[0.84rem] tracking-[0.22em] text-[#5b4650]">
                {COUPLE.shubhVivah}
              </motion.p>
              <motion.p {...reveal(0.14)} className="mt-2 font-serif text-[1.12rem] italic text-[#4b3841]">
                {COUPLE.venue}
              </motion.p>
              <motion.a {...reveal(0.18)} href={COUPLE.mapsUrl} target="_blank" rel="noreferrer" className={`${pill} mt-3.5`}>
                <MapPin /> VIEW ON MAP
              </motion.a>
            </div>
          </MehrabFrame>
        </div>

        <HangingLatkan className="absolute -top-28 left-[0.5%] w-[19%]" cord={70} />
        <HangingLatkan className="absolute -top-28 right-[19%] w-[13%]" cord={92} />
        <HangingLatkan className="absolute -top-28 right-[0.5%] w-[19%]" cord={104} />
      </div>
    </section>
  );
}
