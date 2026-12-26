// "Little moments" section:
// Three circular beaded-gold frames decorated with painted rose & parakeet corners,
// revealing each photograph with an iris aperture expansion as you scroll into view.
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { MOMENTS } from './data';
import { FadeRise } from './motion';
import { FloralCorner, LotusMedallion } from './ornaments';

function MomentRing({
  src,
  caption,
  corner,
}: {
  src: string;
  caption: string;
  corner: 'left' | 'right';
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.42 });

  return (
    <div ref={ref} className="mx-auto flex flex-col items-center">
      <div className="relative h-[260px] w-[260px] sm:h-[290px] sm:w-[290px]">
        {/* Floral rose & parakeet corner garland */}
        <FloralCorner
          flipX={corner === 'right'}
          className={`pointer-events-none absolute -top-4 z-20 w-28 sm:w-32 ${
            corner === 'left' ? '-left-4' : '-right-4'
          }`}
        />

        {/* Beaded Gold Circular Frame */}
        <div className="beaded-gold-ring relative h-full w-full overflow-hidden rounded-full bg-[#f7f2e6]">
          {/* Underlying jewel medallion seen before the iris expands */}
          <div className="absolute inset-0 flex items-center justify-center">
            <LotusMedallion size={52} />
          </div>

          {/* Photo expanding via circular iris clipPath */}
          <motion.img
            src={src}
            alt={caption}
            className="relative z-10 h-full w-full object-cover"
            initial={{ clipPath: 'circle(15% at 50% 50%)', scale: 1.08 }}
            animate={
              inView
                ? { clipPath: 'circle(52% at 50% 50%)', scale: 1 }
                : { clipPath: 'circle(15% at 50% 50%)', scale: 1.08 }
            }
            transition={{ duration: 1.1, ease: [0.22, 0.8, 0.28, 1] }}
          />
        </div>
      </div>

      <motion.p
        className="mt-5 font-serif text-[1.22rem] italic text-[#4c4940] sm:text-[1.32rem]"
        initial={{ opacity: 0, y: 10 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
        transition={{ duration: 0.65, delay: 0.3 }}
      >
        {caption}
      </motion.p>
    </div>
  );
}

export function LittleMoments({
  photos,
}: {
  photos: { mehndi: string; hair: string; knot: string };
}) {
  return (
    <section id="moments" className="relative overflow-hidden py-14 sm:py-20">
      <div className="mx-auto max-w-[540px] px-5 text-center">
        <FadeRise>
          <h2 className="heading-pair">
            Little <em>moments</em>
          </h2>
        </FadeRise>

        <div className="mt-11 space-y-14 sm:space-y-16">
          {MOMENTS.map((m) => (
            <MomentRing
              key={m.id}
              src={photos[m.id as keyof typeof photos]}
              caption={m.caption}
              corner={m.corner}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
