// The guest's name on the closed doors: a maroon & gold plaque that matches the palace doors.
import { motion } from 'framer-motion';
import { GUEST } from './guest';
import { useText } from './language';

export function GuestPlaque() {
  const { UI } = useText();
  if (!GUEST) return null;
  return (
    <motion.div
      className="relative mt-3 max-w-[86vw] overflow-hidden rounded-2xl border border-[#e7c977] bg-[linear-gradient(180deg,rgba(110,18,40,0.96),rgba(58,7,20,0.96))] px-7 pt-2 pb-3 text-center shadow-[0_12px_30px_rgba(0,0,0,0.6),inset_0_0_0_4px_rgba(58,7,20,0.9),inset_0_0_0_5px_rgba(231,201,119,0.55)]"
      initial={{ opacity: 0, y: 10, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: 0.5, duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {/* soft gold glint sweeping across */}
      <div className="frame-shimmer pointer-events-none absolute inset-0" />
      <p className="flex items-center justify-center gu-label gap-2 font-display text-[0.72rem] font-bold tracking-[0.32em] text-[#e9c977] uppercase">
        <span aria-hidden>✦</span>{UI.speciallyFor}<span aria-hidden>✦</span>
      </p>
      <p className="mt-0.5 font-display text-[clamp(1.45rem,6.4vw,2rem)] leading-tight font-bold text-[#fff1d0] [text-shadow:0_2px_6px_rgba(0,0,0,0.5)]">{GUEST}</p>
    </motion.div>
  );
}

/** The three blessings that crown the doors: Ambe Maa · Ganesh · Mahavir. */
export function Blessings() {
  const { BLESSINGS, UI } = useText();
  return (
    <div className={`${UI.lang === 'gu' ? 'gu-doorline font-guj' : 'font-display text-[clamp(0.58rem,2.95vw,1.15rem)]'} flex max-w-[96vw] flex-nowrap items-center justify-center gap-x-[clamp(4px,1.5vw,16px)] gap-y-1.5 rounded-[1.4rem] border border-[#d6ad5c]/65 bg-[#2a0610]/80 px-[clamp(10px,3.5vw,22px)] py-1.5 leading-snug font-semibold text-[#f3d98e] shadow-[0_6px_16px_rgba(0,0,0,0.5)]`}>
      {BLESSINGS.map((b, i) => (
        <span key={b} className="flex items-center gap-x-[clamp(4px,1.5vw,16px)] whitespace-nowrap">
          {i > 0 && (
            <span className="text-[0.6em] text-[#d6ad5c]" aria-hidden>
              ✦
            </span>
          )}
          <span className={i === 1 ? 'text-[1.12em] text-[#fbe5a6]' : undefined}>{b}</span>
        </span>
      ))}
    </div>
  );
}
