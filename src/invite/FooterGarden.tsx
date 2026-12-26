// Closing garden footer:
// Centered Kundan flower jewel, "Save us a dance.", "Sakshi & Kevin", "Back to the beginning",
// and full-bleed mirrored lotus & green parakeet bottom border matching the opening doors.
import { COUPLE } from './data';
import { FadeRise } from './motion';
import { FloralCorner, LotusMedallion } from './ornaments';

export function FooterGarden({ gardenBorderSrc }: { gardenBorderSrc: string }) {
  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-[#faf7f0] via-[#f5eaeb] to-[#f1ebe2] pt-10 text-center">
      <FloralCorner flipX className="pointer-events-none absolute top-4 -right-3 w-20 opacity-85 sm:right-8 sm:w-28" />

      <FadeRise className="relative z-10 mx-auto max-w-[540px] px-5">
        <LotusMedallion size={60} className="mx-auto drop-shadow-[0_6px_12px_rgba(95,40,30,0.28)]" />

        <p className="mt-5 font-serif text-[1.22rem] italic text-[#5c594f]">Save us a dance.</p>

        <p className="mt-2 flex items-baseline justify-center gap-2 leading-none">
          <span className="font-serif text-[2.45rem] font-normal text-[#2f302c] sm:text-[2.8rem]">{COUPLE.bride}</span>
          <span className="font-serif text-[1.25rem] italic text-[#5c594f]">&amp;</span>
          <span className="font-script text-[2.95rem] text-[#9e2152] sm:text-[3.3rem]">{COUPLE.groom}</span>
        </p>
      </FadeRise>

      {/* Symmetrical Parakeet & Lotus Bottom Garden with "Back to the beginning" nestled above */}
      <div className="relative mx-auto mt-3 max-w-[540px] overflow-hidden">
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="relative z-20 mb-2 inline-block font-serif text-[0.98rem] text-[#4c4940] underline underline-offset-4 transition hover:text-[#9e2152]"
        >
          Back to the beginning
        </button>

        <div className="pointer-events-none relative -mt-8 overflow-hidden">
          <div
            className="pointer-events-none absolute inset-x-0 top-0 z-10 h-16 bg-gradient-to-b from-[#f5eaeb] to-transparent"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#f3eae7] via-[#f3eae7]/75 to-transparent sm:w-24"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#f3eae7] via-[#f3eae7]/75 to-transparent sm:w-24"
            aria-hidden
          />
          <img
            src={gardenBorderSrc}
            alt=""
            className="block w-full object-cover object-bottom saturate-[1.08] opacity-95"
          />
        </div>
      </div>
    </footer>
  );
}
