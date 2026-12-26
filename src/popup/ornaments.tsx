// Bespoke storybook vector ornaments matching Video-20580.mp4:
// Hanging floral chandelier latkans, lantern sconce, pink-and-gold lotus motif,
// marigold-lotus vine horizontal divider, ornate scalloped album frame + tassels,
// jharokha countdown card with 3D digit flip & silk tassels, yellow marigold toran, and flying dove.
import { AnimatePresence, motion } from 'framer-motion';

export function VineLotusDivider({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 360 36" className={`mx-auto w-64 sm:w-72 ${className}`} fill="none" aria-hidden>
      {/* Delicate curving stems */}
      <path d="M18 18 C70 25 118 11 160 18" stroke="#9b7b65" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M342 18 C290 25 242 11 200 18" stroke="#9b7b65" strokeWidth="1.2" strokeLinecap="round" />
      {/* Tiny leaves & pink buds */}
      {[50, 82, 118, 242, 278, 310].map((x, i) => (
        <g key={x} transform={`translate(${x} ${i % 2 === 0 ? 15 : 21})`}>
          <ellipse cx="0" cy="-4" rx="5" ry="2.2" transform="rotate(-25)" fill="#8aa169" />
          <ellipse cx="4" cy="4" rx="4.5" ry="2" transform="rotate(28)" fill="#a5b884" />
        </g>
      ))}
      {/* Marigold blossoms flanking center */}
      {[128, 232].map((cx) => (
        <g key={cx} transform={`translate(${cx} 18)`}>
          <circle r="7.5" fill="#f3b63a" stroke="#b97b14" strokeWidth="0.9" />
          <circle r="4.5" fill="#ffd970" />
          <circle r="2" fill="#b35316" />
        </g>
      ))}
      {/* Small pink flowers on outer ends */}
      {[64, 296].map((cx) => (
        <g key={cx} transform={`translate(${cx} 17)`}>
          <circle r="4.8" fill="#e57ca0" />
          <circle r="2" fill="#ffdfea" />
        </g>
      ))}
      {/* Center 8-petal crimson-gold starburst lotus */}
      <g transform="translate(180 18)">
        {Array.from({ length: 8 }, (_, i) => (
          <path
            key={i}
            d="M0 -13 C3.2 -8 3.2 -3 0 0 C-3.2 -3 -3.2 -8 0 -13Z"
            transform={`rotate(${i * 45})`}
            fill={i % 2 === 0 ? '#bd2456' : '#dfa43a'}
            stroke="#7d1636"
            strokeWidth="0.6"
          />
        ))}
        <circle r="3.6" fill="#fff2cf" stroke="#a66f18" strokeWidth="1" />
      </g>
    </svg>
  );
}

export function LotusAccent({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 90 54" className={`mx-auto w-14 ${className}`} fill="none" aria-hidden>
      <path d="M45 8 C51 20 51 32 45 40 C39 32 39 20 45 8Z" fill="#f4b7cb" stroke="#b9587a" strokeWidth="1" />
      <path d="M45 40 C33 34 25 22 25 13 C34 15 41 24 45 40Z" fill="#f9d2df" stroke="#b9587a" strokeWidth="0.9" />
      <path d="M45 40 C57 34 65 22 65 13 C56 15 49 24 45 40Z" fill="#f9d2df" stroke="#b9587a" strokeWidth="0.9" />
      <path d="M45 41 C28 39 14 31 11 23 C22 23 34 29 45 41Z" fill="#fce4ec" stroke="#b9587a" strokeWidth="0.85" />
      <path d="M45 41 C62 39 76 31 79 23 C68 23 56 29 45 41Z" fill="#fce4ec" stroke="#b9587a" strokeWidth="0.85" />
      <path d="M36 43 C42 46 48 46 54 43" stroke="#d5a342" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function HangingLatkan({ className = '', tall = false }: { className?: string; tall?: boolean }) {
  return (
    <svg
      viewBox="0 0 56 130"
      className={`charm-sway pointer-events-none ${className}`}
      fill="none"
      aria-hidden
    >
      <line x1="28" y1="0" x2="28" y2={tall ? 26 : 16} stroke="#c89235" strokeWidth="1.4" />
      {/* Gold dome cap */}
      <path d="M12 42 C12 24 44 24 44 42 Z" fill="#fef2e4" stroke="#c88d2c" strokeWidth="1.4" />
      <path d="M28 24 C32 30 33 36 32 42 M28 24 C24 30 23 36 24 42" stroke="#df4d7b" strokeWidth="1.3" />
      <rect x="10" y="42" width="36" height="4.5" rx="2" fill="#e5b34c" />
      {/* Hanging pearl/floral strings */}
      {[-12, -4, 4, 12].map((dx, i) => {
        const len = i === 1 || i === 2 ? 104 : 88;
        return (
          <g key={dx}>
            <line x1={28 + dx} y1="46" x2={28 + dx} y2={len} stroke="#d49e38" strokeWidth="1" strokeDasharray="2 3" />
            <circle cx={28 + dx} cy={len - 18} r="2.8" fill="#ffd968" />
            <path d={`M${28 + dx} ${len} L${24 + dx} ${len + 14} H${32 + dx} Z`} fill="#db3a6e" />
          </g>
        );
      })}
    </svg>
  );
}

export function HangingLantern({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 86" className={`charm-sway pointer-events-none ${className}`} fill="none" aria-hidden>
      <line x1="24" y1="0" x2="24" y2="20" stroke="#a67525" strokeWidth="1.3" />
      <path d="M16 26 L24 19 L32 26 Z" fill="#d99d34" stroke="#8b5b14" strokeWidth="1" />
      <rect x="14" y="26" width="20" height="34" rx="4" fill="#ffe794" stroke="#b97b18" strokeWidth="1.6" />
      <rect x="18" y="30" width="12" height="26" rx="2" fill="#fff7d1" opacity="0.9" />
      <path d="M16 60 L24 68 L32 60 Z" fill="#c78822" stroke="#8b5b14" strokeWidth="1" />
      <circle cx="24" cy="72" r="2.5" fill="#d99d34" />
    </svg>
  );
}

/** Marigold garland toran with 3 floral chakri medallions, mango leaves & brass bells for the countdown. */
export function MarigoldToran({ className = '' }: { className?: string }) {
  const bells = [38, 66, 94, 122, 152, 268, 298, 326, 354, 382];
  return (
    <svg viewBox="0 0 420 118" className={`w-full overflow-visible ${className}`} fill="none" aria-hidden>
      {/* Draped marigold garland curves */}
      <path
        d="M28 36 Q118 86 210 30 Q302 86 392 36"
        stroke="#eaa31d"
        strokeWidth="16"
        strokeLinecap="round"
      />
      <path
        d="M28 36 Q118 86 210 30 Q302 86 392 36"
        stroke="#ffd046"
        strokeWidth="9"
        strokeDasharray="6 6"
        strokeLinecap="round"
      />

      {/* Mango leaves & mini hanging brass bells */}
      {bells.map((bx, i) => {
        const dy = bx < 210 ? Math.sin(((bx - 28) / 182) * Math.PI) * 32 : Math.sin(((bx - 210) / 182) * Math.PI) * 32;
        const y = 36 + dy;
        return (
          <g key={bx} transform={`translate(${bx} ${y})`}>
            {i % 2 === 0 ? (
              <path d="M0 4 C4 12 4 22 0 28 C-4 22 -4 12 0 4Z" fill="#77a84f" stroke="#4c782c" strokeWidth="0.8" />
            ) : (
              <g>
                <line x1="0" y1="3" x2="0" y2="11" stroke="#b37c1c" strokeWidth="1.1" />
                <path d="M-5 21 L-3 11 H3 L5 21 Z" fill="#e6b03d" stroke="#8a5a12" strokeWidth="0.8" />
                <circle cx="0" cy="22.5" r="1.5" fill="#9a6412" />
              </g>
            )}
          </g>
        );
      })}

      {/* 3 Floral Chakri Medallions + Tassels (Left, Center, Right) */}
      {[28, 210, 392].map((cx, idx) => (
        <g key={cx} transform={`translate(${cx} ${idx === 1 ? 30 : 36})`}>
          {/* Hanging pink/yellow flower tassel */}
          <path d="M-8 16 L0 36 L8 16 Z" fill="#e84b7d" stroke="#b52250" strokeWidth="0.8" />
          <path d="M-4 18 L0 34 L4 18 Z" fill="#ffbe4f" />
          {/* Floral medallion */}
          <circle r="17" fill="#fff6eb" stroke="#ce8f33" strokeWidth="1.4" />
          {Array.from({ length: 8 }, (_, k) => (
            <path
              key={k}
              d="M0 -14 C2.8 -9 2.8 -4 0 -1 C-2.8 -4 -2.8 -9 0 -14Z"
              transform={`rotate(${k * 45})`}
              fill={k % 2 === 0 ? '#ea5f2b' : '#f2b830'}
            />
          ))}
          <circle r="4" fill="#fff8de" stroke="#b8781b" strokeWidth="0.8" />
        </g>
      ))}
    </svg>
  );
}

/** Ornate Rajasthani Jharokha Card Frame with hanging silk tassels and 3D flip digits. */
export function JharokhaCountdownFrame({
  value,
  label,
  delayIndex = 0,
}: {
  value: string | number;
  label: string;
  delayIndex?: number;
}) {
  const formatted = String(value).padStart(2, '0');
  return (
    <div
      className="charm-sway relative flex flex-col items-center"
      style={{ animationDelay: `${delayIndex * 0.4}s` }}
    >
      {/* Top hanging wire hook */}
      <div className="h-5 w-px bg-[#b8862b]" />
      <span className="-mt-1 h-2 w-2 rounded-full border border-[#966618] bg-[#f8dc8a]" />

      {/* Jharokha Arch Card */}
      <div
        className="relative -mt-0.5 flex h-[96px] w-[72px] flex-col items-center justify-center rounded-t-[36px] rounded-b-md border-[3px] border-[#df9753] bg-gradient-to-b from-[#fffaf6] to-[#fdf3f7] p-1 shadow-[0_12px_22px_-12px_rgba(90,40,60,0.45)] sm:h-[108px] sm:w-[82px]"
        style={{ perspective: '420px' }}
      >
        {/* Outer floral border glaze */}
        <div className="pointer-events-none absolute inset-0 rounded-t-[33px] rounded-b-sm border border-[#e0577c]/75" />
        <div className="relative flex h-8 w-full items-center justify-center overflow-hidden">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={formatted}
              initial={{ y: -14, opacity: 0, rotateX: 55 }}
              animate={{ y: 0, opacity: 1, rotateX: 0 }}
              exit={{ y: 14, opacity: 0, rotateX: -55 }}
              transition={{ duration: 0.34, ease: [0.22, 0.8, 0.28, 1] }}
              className="block font-serif text-[1.65rem] leading-none font-semibold text-[#5a223b] sm:text-[1.85rem]"
            >
              {formatted}
            </motion.span>
          </AnimatePresence>
        </div>
        <span className="mt-1 font-sans text-[0.55rem] font-medium tracking-[0.16em] text-[#7a636d] uppercase">
          {label}
        </span>
      </div>

      {/* 3 Hanging Silk Tassels at the bottom */}
      <div className="-mt-0.5 flex gap-2.5">
        {['#d96b94', '#dfb13b', '#e68c82'].map((col, idx) => (
          <div key={idx} className="flex flex-col items-center">
            <span className="h-1.5 w-1.5 rounded-full bg-[#c99535]" />
            <div
              className="h-5 w-3"
              style={{
                background: col,
                clipPath: 'polygon(35% 0%, 65% 0%, 100% 100%, 0% 100%)',
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

/** Flying White Peace Dove carrying a mini blessing note with crimson ribbon. */
export function FlyingDove({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 56" className={className} fill="none" aria-hidden>
      {/* Back wing */}
      <path d="M36 22 C44 6 58 2 64 12 C56 18 46 24 38 28 Z" fill="#e6ecf5" stroke="#99aac4" strokeWidth="1" />
      {/* Dove body */}
      <path d="M18 32 C26 20 44 20 52 28 C48 38 30 42 18 36 C12 34 14 32 18 32 Z" fill="#ffffff" stroke="#8c9fb8" strokeWidth="1.1" />
      {/* Tail feathers */}
      <path d="M16 33 L4 28 L8 38 Z" fill="#f2f6fb" stroke="#8c9fb8" strokeWidth="1" />
      {/* Front wing up */}
      <path d="M32 24 C34 10 46 4 54 14 C48 22 40 26 32 28 Z" fill="#ffffff" stroke="#8c9fb8" strokeWidth="1.1" />
      {/* Eye & beak */}
      <circle cx="48" cy="25" r="1.2" fill="#2d3440" />
      <path d="M52 25 L59 26 L53 28 Z" fill="#e08950" />
      {/* Mini pink card held in beak */}
      <path d="M58 27 L67 24 L70 33 L61 36 Z" fill="#fcecf2" stroke="#c84b76" strokeWidth="1" />
      <circle cx="64" cy="30" r="1.6" fill="#c82d60" />
    </svg>
  );
}
