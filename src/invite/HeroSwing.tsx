// Hero section revealed behind the doors:
// Couple seated on a floral swing overlooking Lake Pichola at golden sunrise,
// with floating petals, parallax sky typography, and stacked Tara & / Veer calligraphic lockup.
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { COUPLE, INVITE_TEXT } from './data';
import { FloatingPetals } from './motion';
import { GaneshMark } from './ornaments';

export function HeroSwing({
  portraitSrc,
  wideSrc,
  revealed,
}: {
  portraitSrc: string;
  wideSrc: string;
  revealed: boolean;
}) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const skyY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.07]);

  return (
    <section ref={ref} className="relative min-h-[100svh] w-full overflow-hidden bg-[#eef3e8]">
      {/* Responsive full-bleed painting (9:16 portrait on mobile, 16:9 wide on desktop) */}
      <motion.div className="absolute inset-0" style={{ scale: imgScale }}>
        <picture>
          {wideSrc && <source media="(min-width: 768px)" srcSet={wideSrc} />}
          <img
            src={portraitSrc}
            alt="Bride and groom on a floral swing overlooking Lake Pichola, Udaipur"
            className="h-full w-full object-cover object-bottom md:object-center"
          />
        </picture>
      </motion.div>

      {/* Subtle bright petal dissolve along the very bottom into the cream paper below */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-b from-transparent to-[#faf7f0]"
        aria-hidden
      />

      {/* Drifting rose & jasmine petals */}
      <FloatingPetals count={14} />

      {/* Upper Sky Header Typography (matches video stacked lockup) */}
      <motion.div
        className="relative z-10 flex flex-col items-center px-6 pt-[7.5svh] text-center sm:pt-[7svh]"
        style={{ y: skyY }}
        initial={false}
        animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
        transition={{ duration: 1.05, delay: 0.15, ease: [0.22, 0.8, 0.28, 1] }}
      >
        <GaneshMark className="h-9 w-11 text-[#8f244c] sm:h-10 sm:w-12" />
        <p className="mt-1 text-[0.98rem] font-medium tracking-wide text-[#504d45] sm:text-[1.06rem]">
          {INVITE_TEXT.blessingHero}
        </p>

        <h1 className="mt-2.5 flex flex-col items-center leading-none">
          <span className="flex items-baseline gap-2.5">
            <span className="font-serif text-[3.25rem] font-normal tracking-tight text-[#2f302c] sm:text-[4rem]">
              {COUPLE.bride}
            </span>
            <span className="font-serif text-[1.45rem] italic text-[#5c594f] sm:text-[1.75rem]">&amp;</span>
          </span>
          <span className="-mt-1 font-script text-[4.1rem] leading-[0.95] text-[#9e2152] sm:text-[5rem]">
            {COUPLE.groom}
          </span>
        </h1>

        <p className="mt-2.5 font-serif text-[1.08rem] tracking-wide text-[#49463e] sm:text-[1.22rem]">
          {COUPLE.dateLine} <span className="mx-1.5 text-[0.75em] text-[#9e2152]">◆</span> {COUPLE.city}
        </p>
      </motion.div>
    </section>
  );
}
