// "The celebrations" section:
// Lake Pichola peacock-teal water backdrop with shimmering horizontal ripples and
// ornate Rajasthani chhatri mandap pavilions whose dotted silk curtains roll upward on scroll.
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { CELEBRATIONS, type CelebrationItem } from './data';
import { FadeRise } from './motion';
import { EventIcon, FloralCorner, LotusMedallion, MandapCrown } from './ornaments';
import { downloadIcs } from './SaveDateCalendar';

function MandapCard({ item, index }: { item: CelebrationItem; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });

  return (
    <div ref={ref} className="relative mx-auto w-full max-w-[390px]">
      {/* Delicate exterior vine accents on alternating sides */}
      {index === 0 && (
        <FloralCorner className="pointer-events-none absolute top-28 -left-4 z-0 w-20 opacity-75" />
      )}
      {index === 1 && (
        <FloralCorner flipX className="pointer-events-none absolute top-24 -right-4 z-0 w-20 opacity-75" />
      )}
      {index === 2 && (
        <FloralCorner className="pointer-events-none absolute top-24 -left-4 z-0 w-20 opacity-75" />
      )}

      {/* Ornate Hand-Painted Jharokha Mandap Canopy */}
      <MandapCrown className="relative z-20 -mb-7 w-full" />

      {/* Golden-Pillared Pavilion Body */}
      <div className="relative z-10 mx-auto w-[84%] border-x-[8px] border-b-[8px] border-[#ddb15d] bg-[#fdfaf2] shadow-[0_24px_44px_-16px_rgba(7,44,50,0.58)]">
        {/* Left & Right sandstone-gold pillar bevels */}
        <div
          className="pointer-events-none absolute inset-y-0 -left-[8px] w-[8px] bg-gradient-to-r from-[#fff3c2] via-[#dca33d] to-[#9b6515]"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-y-0 -right-[8px] w-[8px] bg-gradient-to-r from-[#9b6515] via-[#dca33d] to-[#fff3c2]"
          aria-hidden
        />

        {/* Interior Event Card */}
        <div className="relative flex min-h-[268px] flex-col justify-center overflow-hidden px-5 pt-10 pb-8 text-center">
          {/* Subtle inner paper hairline */}
          <div className="pointer-events-none absolute inset-2.5 border border-[#eadbbf]" aria-hidden />

          <div className="relative z-0">
            <EventIcon type={item.icon} className="mx-auto h-7 w-7 text-[#5e5652]" />

            <h3 className="mt-1.5 font-script text-[3rem] leading-none text-[#9e2152] sm:text-[3.25rem]">
              {item.name}
            </h3>

            <p className="mt-2 font-serif text-[1.02rem] font-medium text-[#4e4b44]">
              {item.date} <span className="mx-1 text-[0.75em] text-[#9e2152]">◆</span> {item.time}
            </p>

            <p className="mt-3.5 font-serif text-[1.22rem] text-[#2f302c]">{item.venue}</p>
            <p className="mt-0.5 font-serif text-[1.04rem] italic text-[#5e5a50]">{item.tagline}</p>

            <button
              type="button"
              onClick={() =>
                downloadIcs(
                  `Sakshi-Kevin-${item.id}.ics`,
                  `${item.name} — Sakshi & Kevin`,
                  item.icsStart,
                  item.icsEnd,
                  `${item.venue}, Mumbai`,
                )
              }
              className="mt-4 inline-block font-serif text-[0.98rem] text-[#45423a] underline underline-offset-4 transition hover:text-[#9e2152]"
            >
              Add to calendar
            </button>
          </div>

          {/* Rolling Dotted Silk Curtain Overlay */}
          <motion.div
            className="silk-dots absolute inset-0 z-20 flex flex-col items-center justify-center border-x-2 border-b-[3px] border-[#e7c36a] shadow-[0_10px_24px_rgba(0,0,0,0.3)]"
            style={{
              backgroundColor: item.curtainColor,
              backgroundImage: `radial-gradient(circle, rgba(255, 240, 198, 0.72) 1.3px, transparent 1.5px), repeating-linear-gradient(180deg, rgba(255,255,255,0.06) 0px, rgba(255,255,255,0.06) 1px, transparent 1px, transparent 4px), linear-gradient(90deg, ${item.curtainDeep} 0%, ${item.curtainColor} 18%, ${item.curtainColor} 82%, ${item.curtainDeep} 100%)`,
              backgroundSize: '16px 18px, 100% 100%, 100% 100%',
            }}
            initial={{ y: '0%' }}
            animate={inView ? { y: '-102%' } : { y: '0%' }}
            transition={{ duration: 1.08, delay: 0.1 + (index === 0 ? 0.05 : 0), ease: [0.35, 0.05, 0.25, 1] }}
          >
            <div className="pointer-events-none absolute inset-2 border border-[#f5da8b]/45" aria-hidden />
            <LotusMedallion size={64} className="drop-shadow-[0_4px_10px_rgba(0,0,0,0.35)]" />
          </motion.div>
        </div>
      </div>

      {/* Shimmering Lake Water Ripples under each Pavilion */}
      <div className="water-ripples mx-auto mt-3 w-[82%]" aria-hidden />
    </div>
  );
}

export function CelebrationsMandap() {
  return (
    <section id="celebrations" className="lake-section relative overflow-hidden pt-4 pb-24">
      <FloralCorner className="pointer-events-none absolute top-4 -left-4 w-24 opacity-85 sm:left-6 sm:w-28" />

      <div className="mx-auto max-w-[560px] px-4 text-center">
        <FadeRise>
          <h2 className="heading-pair">
            The <em>celebrations</em>
          </h2>
        </FadeRise>

        <div className="relative mt-10 space-y-14 sm:space-y-16">
          {CELEBRATIONS.map((c, idx) => (
            <MandapCard key={c.id} item={c} index={idx} />
          ))}
        </div>
      </div>

      <FloralCorner flipX className="pointer-events-none absolute right-0 bottom-8 w-24 opacity-80 sm:right-6 sm:w-28" />
    </section>
  );
}
