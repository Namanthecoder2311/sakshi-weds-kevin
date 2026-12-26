// "Meet us in Mumbai" section:
// The palace watercolor painting unfolds from a narrow vertical center slit
// to full card width as it enters view, above each address and its Google Maps directions link.
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { VENUE_CITY, VENUES } from './data';
import { FadeRise } from './motion';

export function VenueUdaipur({ palaceSrc }: { palaceSrc: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });

  return (
    <section id="venue" className="relative overflow-hidden py-14 sm:py-20">
      <div className="mx-auto max-w-[540px] px-5 text-center">
        <FadeRise>
          <h2 className="heading-pair">
            Meet us in <em>{VENUE_CITY}</em>
          </h2>
        </FadeRise>

        {/* Vertical Slit-to-Full Watercolor Venue Reveal */}
        <div ref={ref} className="mx-auto mt-9 max-w-[330px] overflow-hidden rounded-sm shadow-[0_20px_42px_-22px_rgba(40,55,50,0.4)]">
          <motion.img
            src={palaceSrc}
            alt="A palace by the lake"
            className="block aspect-[4/3] w-full object-cover"
            initial={{ clipPath: 'inset(0% 45% 0% 45%)', scale: 1.06 }}
            animate={
              inView
                ? { clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }
                : { clipPath: 'inset(0% 45% 0% 45%)', scale: 1.06 }
            }
            transition={{ duration: 1.05, ease: [0.22, 0.8, 0.28, 1] }}
          />
        </div>

        {VENUES.map((v) => (
          <FadeRise key={v.name} delay={0.2}>
            <h3 className="mt-7 font-serif text-[1.6rem] font-normal text-[#2f302c] sm:text-[1.8rem]">{v.name}</h3>
            <p className="mt-2 whitespace-pre-line font-serif text-[1.06rem] leading-[1.58] italic text-[#5e5b52]">
              {v.address}
            </p>
            <p className="mt-4 whitespace-pre-line font-serif text-[1.08rem] leading-[1.55] text-[#45433c]">
              {v.note}
            </p>
  
            <a
              href={v.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-block font-serif text-[1.06rem] text-[#3a3832] underline underline-offset-4 transition hover:text-[#9e2152]"
            >
              Get directions
            </a>
          </FadeRise>
        ))}
      </div>
    </section>
  );
}
