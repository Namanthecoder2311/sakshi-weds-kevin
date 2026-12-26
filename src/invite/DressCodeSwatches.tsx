// "What to wear" section:
// Horizontal antique-gold rod with 5 serrated-hem silk swatches hanging cleanly underneath
// in descending length (Ivory, Marigold, Pistachio, Rani Rose, Lake Jade).
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { WARDROBE } from './data';
import { FadeRise } from './motion';
import { FloralCorner } from './ornaments';

const SAWTOOTH_CLIP =
  'polygon(0% 0%, 100% 0%, 100% 91%, 94% 100%, 88% 91%, 82% 100%, 76% 91%, 70% 100%, 64% 91%, 58% 100%, 52% 91%, 46% 100%, 40% 91%, 34% 100%, 28% 91%, 22% 100%, 16% 91%, 10% 100%, 4% 91%, 0% 96%)';

export function DressCodeSwatches() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section id="wear" className="relative overflow-hidden py-16 sm:py-22">
      <FloralCorner className="pointer-events-none absolute top-44 -left-3 w-20 opacity-85 sm:left-6 sm:w-28" />

      <div className="mx-auto max-w-[540px] px-5 text-center">
        <FadeRise>
          <h2 className="heading-pair">
            What to <em>wear</em>
          </h2>
        </FadeRise>

        {/* Golden Rod + 5 Serrated Silk Ribbons */}
        <div ref={ref} className="relative mx-auto mt-10 max-w-[330px]">
          {/* Horizontal Golden Rod with End Caps */}
          <div className="relative z-10 mx-auto flex h-2.5 items-center">
            <span className="h-2.5 w-2.5 rounded-full border border-[#845614] bg-[radial-gradient(circle_at_35%_35%,#fff0b4,#c48828)] shadow-sm" />
            <div className="h-1.5 flex-1 bg-gradient-to-b from-[#fff0b4] via-[#d49b38] to-[#8b5b14] shadow-sm" />
            <span className="h-2.5 w-2.5 rounded-full border border-[#845614] bg-[radial-gradient(circle_at_35%_35%,#fff0b4,#c48828)] shadow-sm" />
          </div>

          {/* 5 Silk Fabric Swatches hanging cleanly from beneath the rod */}
          <div className="mx-auto -mt-0.5 flex w-[84%] items-start justify-between gap-1">
            {WARDROBE.swatches.map((s, i) => (
              <motion.div
                key={s.name}
                className="swatch-sway group relative flex-1"
                style={{ animationDelay: `${i * 0.45}s`, transformOrigin: '50% 0%' }}
                initial={{ scaleY: 0 }}
                animate={inView ? { scaleY: 1 } : { scaleY: 0 }}
                transition={{ duration: 0.58, delay: 0.08 + i * 0.08, ease: [0.22, 0.8, 0.28, 1] }}
                title={s.name}
              >
                <div
                  className="silk-swatch-weave relative w-full shadow-[0_8px_14px_-6px_rgba(60,45,30,0.34)] transition-transform duration-300 group-hover:scale-105"
                  style={{
                    height: `${s.height}px`,
                    backgroundColor: s.color,
                    backgroundImage: `repeating-linear-gradient(180deg, rgba(255,255,255,0.16) 0px, rgba(255,255,255,0.16) 1px, transparent 1px, transparent 3.5px), linear-gradient(90deg, ${s.color} 0%, ${s.sheen} 34%, ${s.color} 58%, ${s.sheen} 82%, ${s.color} 100%)`,
                    clipPath: SAWTOOTH_CLIP,
                  }}
                />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Wardrobe Notes */}
        <div className="mx-auto mt-10 max-w-[350px] space-y-8">
          {WARDROBE.notes.map((n, i) => (
            <FadeRise key={n.title} delay={i * 0.05}>
              <h3 className="font-serif text-[1.48rem] font-medium text-[#2f302c] sm:text-[1.62rem]">{n.title}</h3>
              <p className="mt-1.5 font-serif text-[1.08rem] leading-[1.58] text-[#57544c]">{n.body}</p>
            </FadeRise>
          ))}
        </div>
      </div>

      <FloralCorner
        flipX
        className="pointer-events-none absolute right-0 bottom-0 w-20 opacity-85 sm:right-8 sm:w-28"
      />
    </section>
  );
}
