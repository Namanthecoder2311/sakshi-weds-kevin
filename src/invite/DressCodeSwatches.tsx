// "What to wear" section:
// Horizontal antique-gold rod with 5 pleated silk swatches hanging from brass rings
// and swaying gently above the dress-code notes.
import { WARDROBE } from './data';
import { FadeRise } from './motion';
import { FloralCorner } from './ornaments';

export function DressCodeSwatches() {
  return (
    <section id="wear" className="relative overflow-hidden py-16 sm:py-22">
      <div className="mx-auto max-w-[540px] px-5 text-center">
        <FadeRise>
          <h2 className="heading-pair">
            What to <em>wear</em>
          </h2>
        </FadeRise>

        {/* Golden Rod + 5 Hanging Silk Swatches */}
        <FadeRise delay={0.12}>
          <div className="relative mx-auto mt-10 max-w-[360px]">
            {/* Horizontal Golden Rod with End Caps */}
            <div className="relative mx-auto flex h-3 items-center">
              <span className="h-3.5 w-3.5 rounded-full border border-[#845614] bg-[radial-gradient(circle_at_35%_35%,#fff0b4,#c48828)] shadow-sm" />
              <div className="h-1.5 flex-1 bg-gradient-to-b from-[#fff0b4] via-[#d49b38] to-[#8b5b14] shadow-sm" />
              <span className="h-3.5 w-3.5 rounded-full border border-[#845614] bg-[radial-gradient(circle_at_35%_35%,#fff0b4,#c48828)] shadow-sm" />
            </div>

            {/* 5 Silk Fabric Ribbons */}
            <div className="mx-auto flex w-[86%] items-start justify-between">
              {WARDROBE.swatches.map((s, i) => (
                <div
                  key={s.name}
                  className="swatch-sway group relative flex flex-col items-center"
                  style={{ animationDelay: `${i * 0.45}s` }}
                  title={s.name}
                >
                  {/* Hanging gold ring */}
                  <span className="-mt-1.5 h-3 w-3 rounded-full border-2 border-[#c8912e] bg-transparent shadow-xs" />
                  {/* Pleated silk swatch */}
                  <div
                    className="relative -mt-0.5 w-11 shadow-[0_8px_16px_-6px_rgba(60,45,30,0.35)] transition-transform duration-300 group-hover:scale-105 sm:w-12"
                    style={{
                      height: `${[68, 76, 84, 70, 62][i]}px`,
                      background: `linear-gradient(90deg, ${s.color} 0%, ${s.sheen} 32%, ${s.color} 55%, ${s.sheen} 80%, ${s.color} 100%)`,
                      clipPath: 'polygon(0 0, 100% 0, 100% 88%, 50% 100%, 0 88%)',
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        </FadeRise>

        {/* Wardrobe Notes */}
        <div className="mx-auto mt-10 max-w-[360px] space-y-8">
          {WARDROBE.notes.map((n, i) => (
            <FadeRise key={n.title} delay={i * 0.05}>
              <h3 className="font-serif text-[1.45rem] font-medium text-[#2f302c] sm:text-[1.6rem]">{n.title}</h3>
              <p className="mt-1.5 font-serif text-[1.08rem] leading-[1.58] text-[#57544c]">{n.body}</p>
            </FadeRise>
          ))}
        </div>
      </div>

      <FloralCorner
        flipX
        className="pointer-events-none absolute right-0 bottom-0 w-24 opacity-85 sm:right-8 sm:w-28"
      />
    </section>
  );
}
