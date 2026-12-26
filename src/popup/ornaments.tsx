// Drawn ornaments of the storybook invitation: the inlaid pink-and-gold arches, umbrella lamps,
// marigold toran, countdown jharokhas, vine divider, lotus, doves and the banner they carry.
import { AnimatePresence, motion } from 'framer-motion';
import { useId, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react';

const ROSE = '#c2356b';
const GOLD = '#c8952f';

interface Pt {
  x: number;
  y: number;
  a: number;
}

/** Evenly spaced points (with direction) along an SVG path. */
function pointsAlong(d: string, gap: number): Pt[] {
  const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  p.setAttribute('d', d);
  const len = p.getTotalLength();
  const n = Math.max(1, Math.round(len / gap));
  return Array.from({ length: n }, (_, i) => {
    const at = ((i + 0.5) / n) * len;
    const q = p.getPointAtLength(at);
    const r = p.getPointAtLength(Math.min(len, at + 0.5));
    return { x: q.x, y: q.y, a: (Math.atan2(r.y - q.y, r.x - q.x) * 180) / Math.PI };
  });
}

/** A pink band with gold beaded edges, inlaid with small tulips. */
function InlaidBand({
  d,
  width,
  gap,
  petal,
}: {
  d: string;
  width: number;
  gap: number;
  petal: number;
}) {
  const pts = useMemo(() => pointsAlong(d, gap), [d, gap]);
  return (
    <g fill="none" strokeLinejoin="round">
      <path d={d} stroke={GOLD} strokeWidth={width} />
      <path d={d} stroke="#fff3df" strokeWidth={width - 1.4} />
      <path d={d} stroke="#d9a548" strokeWidth={width - 2.6} />
      <path d={d} stroke="#f9d5de" strokeWidth={width - 3.8} />
      {pts.map((p, i) => (
        <g key={i} transform={`translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${(p.a + 90).toFixed(1)}) scale(${petal})`}>
          <path d="M0 5 C-3 2 -3 -2 0 -5 C3 -2 3 2 0 5Z" fill={i % 2 ? '#e79a2d' : ROSE} />
          <path d="M-0.6 5 C-5.5 4 -6 0 -4.6 -3 C-2.6 -1 -1 2 -0.6 5Z" fill={i % 2 ? '#f2bb55' : '#e0628d'} />
          <path d="M0.6 5 C5.5 4 6 0 4.6 -3 C2.6 -1 1 2 0.6 5Z" fill={i % 2 ? '#f2bb55' : '#e0628d'} />
        </g>
      ))}
    </g>
  );
}

/** Closed outline with a pointed, scalloped head and foot, for any width and height. */
function mehrabPath(w: number, h: number, inset: number) {
  const c = w / 2;
  const s = c - inset;
  const head = (f: (y: number) => number, dir: 1 | -1) => {
    // from the left side up/over the point to the right side (dir 1) or back (dir -1)
    const k = dir;
    return [
      `C ${c - k * s} ${f(92)} ${c - k * s * 0.86} ${f(76)} ${c - k * s * 0.68} ${f(73)}`,
      `C ${c - k * s * 0.66} ${f(50)} ${c - k * s * 0.52} ${f(38)} ${c - k * s * 0.34} ${f(38)}`,
      `C ${c - k * s * 0.18} ${f(33)} ${c - k * s * 0.05} ${f(22)} ${c} ${f(0)}`,
      `C ${c + k * s * 0.05} ${f(22)} ${c + k * s * 0.18} ${f(33)} ${c + k * s * 0.34} ${f(38)}`,
      `C ${c + k * s * 0.52} ${f(38)} ${c + k * s * 0.66} ${f(50)} ${c + k * s * 0.68} ${f(73)}`,
      `C ${c + k * s * 0.86} ${f(76)} ${c + k * s} ${f(92)} ${c + k * s} ${f(128)}`,
    ].join(' ');
  };
  const top = (y: number) => inset + y;
  const bot = (y: number) => h - inset - y;
  return `M ${c - s} ${top(128)} ${head(top, 1)} L ${c + s} ${bot(128)} ${head(bot, -1)} Z`;
}

/** The tall arched frame around the formal invitation; follows the height of its text. */
export function MehrabFrame({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState<{ w: number; h: number } | null>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const read = () => setBox({ w: el.offsetWidth, h: el.offsetHeight });
    read();
    const ro = new ResizeObserver(read);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const d = box ? mehrabPath(box.w, box.h, 8) : '';
  return (
    <div ref={ref} className="relative">
      {box && (
        <svg
          viewBox={`0 0 ${box.w} ${box.h}`}
          className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
          aria-hidden
        >
          <path d={d} fill="rgba(253,251,255,0.93)" />
          <InlaidBand d={d} width={11} gap={13} petal={0.5} />
          <g transform={`translate(${box.w / 2} 6)`} fill="#d9a43c" stroke="#94661a" strokeWidth="0.7">
            <path d="M-6 2 H6 L4 -2 H-4 Z" />
            <ellipse cy="-7" rx="5.5" ry="5" />
            <ellipse cy="-14" rx="3.2" ry="3" />
            <path d="M-1.6 -16 L0 -27 L1.6 -16 Z" />
          </g>
        </svg>
      )}
      <div className="relative">{children}</div>
    </div>
  );
}

/** Six-petalled marigold used on frames and garlands. */
function Marigold({ r = 10, fill = '#eda323' }: { r?: number; fill?: string }) {
  return (
    <g>
      {Array.from({ length: 8 }, (_, i) => (
        <ellipse
          key={i}
          cx="0"
          cy={-r * 0.62}
          rx={r * 0.34}
          ry={r * 0.46}
          fill={fill}
          stroke="#b26c10"
          strokeWidth={r * 0.05}
          transform={`rotate(${i * 45})`}
        />
      ))}
      <circle r={r * 0.34} fill="#ffe08a" stroke="#b26c10" strokeWidth={r * 0.06} />
      <circle r={r * 0.14} fill="#b4551a" />
    </g>
  );
}

/** Pointed gold star-flower with a pearl. */
function StarFlower({ r = 14, tone = '#e2b04a', alt = '#b5304f' }: { r?: number; tone?: string; alt?: string }) {
  return (
    <g>
      {Array.from({ length: 16 }, (_, i) => (
        <path
          key={i}
          d={`M0 0 C${r * 0.24} ${-r * 0.35} ${r * 0.2} ${-r * 0.7} 0 ${-r * (i % 2 ? 0.72 : 1)} C${-r * 0.2} ${-r * 0.7} ${-r * 0.24} ${-r * 0.35} 0 0Z`}
          transform={`rotate(${i * 22.5})`}
          fill={i % 2 ? alt : tone}
          stroke="#8a5a14"
          strokeWidth={r * 0.035}
        />
      ))}
      <circle r={r * 0.24} fill="#fffaf0" stroke="#a87420" strokeWidth={r * 0.07} />
    </g>
  );
}

const PHOTO_W = 360;
const PHOTO_H = 478;
const photoPath = (() => {
  const w = PHOTO_W;
  const h = PHOTO_H;
  const c = w / 2;
  const i = 15;
  const half = (f: (y: number) => number, k: 1 | -1) =>
    [
      `C ${c - k * (c - i)} ${f(84)} ${c - k * (c - i - 4)} ${f(74)} ${c - k * (c - i - 15)} ${f(68)}`,
      `C ${c - k * (c - i - 17)} ${f(46)} ${c - k * (c - i - 34)} ${f(30)} ${c - k * (c - i - 58)} ${f(29)}`,
      `C ${c - k * 78} ${f(16)} ${c - k * 48} ${f(18)} ${c - k * 30} ${f(17)}`,
      `C ${c - k * 14} ${f(16)} ${c - k * 5} ${f(9)} ${c} ${f(0)}`,
      `C ${c + k * 5} ${f(9)} ${c + k * 14} ${f(16)} ${c + k * 30} ${f(17)}`,
      `C ${c + k * 48} ${f(18)} ${c + k * 78} ${f(16)} ${c + k * (c - i - 58)} ${f(29)}`,
      `C ${c + k * (c - i - 34)} ${f(30)} ${c + k * (c - i - 17)} ${f(46)} ${c + k * (c - i - 15)} ${f(68)}`,
      `C ${c + k * (c - i - 4)} ${f(74)} ${c + k * (c - i)} ${f(84)} ${c + k * (c - i)} ${f(102)}`,
    ].join(' ');
  return `M ${i} ${8 + 102} ${half((y) => 8 + y, 1)} L ${w - i} ${h - 8 - 102} ${half((y) => h - 8 - y, -1)} Z`;
})();

/** Embroidered frame around the album picture (overlay border sits crisply above hardware-accelerated photos). */
export function EmbroideredFrame({ children }: { children: ReactNode }) {
  const id = useId().replace(/:/g, '');
  return (
    <div className="relative w-full" style={{ aspectRatio: `${PHOTO_W} / ${PHOTO_H}` }}>
      <svg
        viewBox={`0 0 ${PHOTO_W} ${PHOTO_H}`}
        className="block h-full w-full overflow-visible"
      >
        <defs>
          <clipPath id={`clip-${id}`}>
            <path d={photoPath} />
          </clipPath>
        </defs>
        <path d={photoPath} fill="#f6eef4" />
        <g clipPath={`url(#clip-${id})`}>{children}</g>
        <InlaidBand d={photoPath} width={31} gap={27} petal={1.45} />
        {[
          [46, 60],
          [PHOTO_W - 46, 60],
          [46, PHOTO_H - 60],
          [PHOTO_W - 46, PHOTO_H - 60],
        ].map(([x, y]) => (
          <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
            {[20, 110, 200, 290].map((a) => (
              <path key={a} d="M0 0 C7 -8 7 -18 0 -26 C-7 -18 -7 -8 0 0Z" fill="#7f8b4c" stroke="#59642e" strokeWidth="0.6" transform={`rotate(${a})`} />
            ))}
            <Marigold r={21} />
          </g>
        ))}
        <g transform={`translate(${PHOTO_W / 2} 30)`}>
          <StarFlower r={25} alt="#f4cf7c" />
        </g>
        <g transform={`translate(${PHOTO_W / 2} ${PHOTO_H - 30})`}>
          <StarFlower r={25} alt="#f4cf7c" />
        </g>
      </svg>
    </div>
  );
}

const THUMB = 'M7 116 V46 C7 32 14 28 22 26 C23 17 32 14 38 12 C43 10 45 7 46 3 C47 7 49 10 54 12 C60 14 69 17 70 26 C78 28 85 32 85 46 V116 Z';

/** Small jharokha window used to choose an album picture. */
export function JharokhaThumb({ src, active }: { src: string; active: boolean }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 92 122" className={`block w-full overflow-visible transition-opacity duration-300 ${active ? '' : 'opacity-55'}`} aria-hidden>
      <defs>
        <clipPath id={`t-${id}`}>
          <path d={THUMB} />
        </clipPath>
      </defs>
      <image href={src} width="92" height="122" preserveAspectRatio="xMidYMid slice" clipPath={`url(#t-${id})`} />
      <InlaidBand d={THUMB} width={active ? 9 : 7} gap={11} petal={0.42} />
    </svg>
  );
}

const JHAROKHA = 'M9 112 V48 C9 38 14 33 21 31 C21 23 28 18 35 17 C41 15 45 11 47 5 C49 11 53 15 59 17 C66 18 73 23 73 31 C80 33 85 38 85 48 V112 Z';

function SilkTassel({ x, y, color }: { x: number; y: number; color: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <line y2="7" stroke={GOLD} strokeWidth="1.2" />
      <circle cy="8" r="2.4" fill="#e7b644" stroke="#97681b" strokeWidth="0.5" />
      <path d="M-2.4 11 H2.4 C4 18 8 24 9.5 31 Q0 35 -9.5 31 C-8 24 -4 18 -2.4 11Z" fill={color} />
      {[-6, -3, 0, 3, 6].map((dx) => (
        <line key={dx} x1={dx * 0.25} y1="13" x2={dx} y2="32" stroke="rgba(255,255,255,0.45)" strokeWidth="0.7" />
      ))}
    </g>
  );
}

/** Hanging countdown window. The two middle ones hang lower, as on a real toran. */
export function JharokhaCountdownFrame({
  value,
  label,
  delayIndex = 0,
}: {
  value: number;
  label: string;
  delayIndex?: number;
}) {
  const text = String(value).padStart(2, '0');
  const low = delayIndex === 1 || delayIndex === 2;
  return (
    <div
      className="charm-sway relative w-full"
      style={{ animationDelay: `${delayIndex * -1.1}s`, marginTop: low ? '15%' : 0 }}
    >
      <svg viewBox="0 -26 94 176" className="block w-full overflow-visible" aria-hidden>
        <path d="M47 -26 C41 -20 53 -14 47 -8 C43 -4 47 0 47 5" fill="none" stroke={GOLD} strokeWidth="1.5" />
        {(['#d8579a', '#e4b92e', '#ee8f78'] as const).map((c, i) => (
          <SilkTassel key={c} x={19 + i * 28} y={114} color={c} />
        ))}
        <path d={JHAROKHA} fill="#fbfaff" />
        <InlaidBand d={JHAROKHA} width={12} gap={12} petal={0.62} />
      </svg>
      <div className="absolute inset-x-0 top-[35%] flex flex-col items-center">
        <span className="relative block h-7 w-full overflow-hidden" style={{ perspective: '240px' }}>
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={text}
              initial={{ rotateX: -70, y: '-100%', opacity: 0 }}
              animate={{ rotateX: 0, y: 0, opacity: 1 }}
              exit={{ rotateX: 70, y: '100%', opacity: 0 }}
              transition={{ duration: 0.26, ease: [0.22, 0.8, 0.28, 1] }}
              className="absolute inset-0 text-center font-serif text-[1.6rem] leading-7 font-semibold text-[#5a1738] lining-nums"
              style={{ backfaceVisibility: 'hidden', transformOrigin: '50% 50%' }}
            >
              {text}
            </motion.span>
          </AnimatePresence>
        </span>
        <span className="font-caps text-[0.46rem] tracking-[0.11em] text-[#7a636d]">{label}</span>
      </div>
    </div>
  );
}

/** Marigold rope with three flower medallions, mango leaves and brass bells. */
export function MarigoldToran({ className = '' }: { className?: string }) {
  const y = (x: number) => {
    const t = x <= 210 ? (x - 26) / 184 : (x - 210) / 184;
    return 30 + 4 * 42 * t * (1 - t);
  };
  const rope = Array.from({ length: 66 }, (_, i) => 30 + i * 5.55).filter((x) => x < 392);
  const hung = [52, 72, 92, 113, 134, 154, 174, 246, 266, 286, 307, 328, 348, 368];
  return (
    <svg viewBox="0 0 420 112" className={`block w-full overflow-visible ${className}`} fill="none" aria-hidden>
      {hung.map((x, i) => (
        <g key={x} transform={`translate(${x} ${y(x) + 4})`}>
          {i % 2 === 0 ? (
            <path d="M0 0 C8 9 7 20 0 30 C-7 20 -8 9 0 0Z" fill="#8fbf5a" stroke="#56842f" strokeWidth="0.8" />
          ) : (
            <g>
              <line y2="12" stroke="#b37c1c" strokeWidth="1.1" />
              <path d="M-7 25 C-4 22 -5 12 0 11 C5 12 4 22 7 25Z" fill="#e3b04a" stroke="#8a5a12" strokeWidth="0.8" />
              <circle cy="27" r="1.9" fill="#a06d16" />
            </g>
          )}
        </g>
      ))}
      {rope.map((x, i) => (
        <g key={x} transform={`translate(${x.toFixed(1)} ${y(x).toFixed(1)}) rotate(${i * 37})`}>
          <path
            d="M0 -9 C4 -9 5 -6 8 -5 C10 -2 8 0 9 3 C8 7 5 6 3 9 C-1 10 -3 8 -6 7 C-9 5 -8 2 -9 -1 C-9 -5 -5 -5 -4 -8 C-2 -10 -1 -9 0 -9Z"
            fill={['#f0a31c', '#f6b930', '#e58f17'][i % 3]}
            stroke="#c97a12"
            strokeWidth="0.5"
          />
          <circle r="2.6" fill="#ffd45c" />
        </g>
      ))}
      {[22, 210, 398].map((cx) => (
        <g key={cx} transform={`translate(${cx} 28)`}>
          <path d="M0 -17 V-26" stroke={GOLD} strokeWidth="1.4" />
          <circle cy="-24" r="3" stroke={GOLD} strokeWidth="1.2" />
          <line y1="16" y2="26" stroke={GOLD} strokeWidth="1.2" />
          <path d="M-9 44 C-8 32 -4 26 0 25 C4 26 8 32 9 44 C5 41 3 47 0 43 C-3 47 -5 41 -9 44Z" fill="#e25a3c" stroke="#a83a26" strokeWidth="0.6" />
          <path d="M-5 47 L0 66 L5 47Z" fill="#f0b63a" />
          <circle r="18" fill="#fff8ec" stroke="#cf9a3c" strokeWidth="1.8" />
          <StarFlower r={15} tone="#ea7a35" alt="#d3493f" />
        </g>
      ))}
    </svg>
  );
}

/** Embroidered vine with a star flower in the middle. */
export function VineLotusDivider({ className = '' }: { className?: string }) {
  const side = (
    <g>
      <path d="M22 0 C52 -14 70 14 98 0 S146 -10 166 2" stroke="#8f7a62" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M166 2 C174 6 176 -4 169 -5" stroke="#8f7a62" strokeWidth="1.2" strokeLinecap="round" />
      {[34, 50, 98, 116, 134, 150].map((x, i) => (
        <path
          key={x}
          d="M0 0 C5 -3 10 -3 14 0 C10 4 5 4 0 0Z"
          transform={`translate(${x} ${i % 2 ? 3 : -3}) rotate(${i % 2 ? 48 : -52})`}
          fill={i % 3 === 1 ? '#aab58a' : '#8b9b68'}
        />
      ))}
      {[42, 108, 142, 160].map((x, i) => (
        <g key={x} transform={`translate(${x} ${i % 2 ? -7 : 8}) rotate(${i % 2 ? 0 : 180})`}>
          <path d="M0 3 C-5 0 -4 -5 -3 -7 L0 -3 L3 -7 C4 -5 5 0 0 3Z" fill={i % 2 ? '#e2608b' : '#e98fab'} />
        </g>
      ))}
      <g transform="translate(76 0)">
        <Marigold r={12} />
      </g>
    </g>
  );
  return (
    <svg viewBox="0 0 360 42" className={`mx-auto block w-[17rem] ${className}`} fill="none" aria-hidden>
      <g transform="translate(180 21)">
        {side}
        <g transform="scale(-1 1)">{side}</g>
        <StarFlower r={18} tone="#d9793a" alt="#b32c50" />
      </g>
    </svg>
  );
}

/** Fine-line lotus with a gold drop. */
export function LotusAccent({ className = '' }: { className?: string }) {
  const petal = 'M0 0 C-9 -10 -8 -24 0 -36 C8 -24 9 -10 0 0Z';
  return (
    <svg viewBox="-48 -58 96 64" className={`mx-auto block w-[4.4rem] ${className}`} fill="none" aria-hidden>
      {[-78, 78, -52, 52, -26, 26, 0].map((a, i) => (
        <path
          key={a}
          d={petal}
          transform={`rotate(${a}) scale(${[0.98, 0.98, 1, 1, 1.02, 1.02, 1.06][i]})`}
          fill={['#fbe9f0', '#fbe9f0', '#f6d3e0', '#f6d3e0', '#efb9cd', '#efb9cd', '#f8dbe6'][i]}
          stroke="#c08a5a"
          strokeWidth="0.9"
        />
      ))}
      <path d="M0 -44 C-3.4 -49 -2 -52 0 -56 C2 -52 3.4 -49 0 -44Z" stroke={GOLD} strokeWidth="1" />
      <path d="M-24 3 C-12 7 12 7 24 3" stroke={GOLD} strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  );
}

/** Painted umbrella lamp with strings of golden leaves. */
export function HangingLatkan({ className = '', cord = 60 }: { className?: string; cord?: number }) {
  return (
    <svg viewBox={`0 ${-cord} 100 ${190 + cord}`} className={`charm-sway pointer-events-none block ${className}`} fill="none" aria-hidden>
      <line x1="50" y1={-cord} x2="50" y2="6" stroke={GOLD} strokeWidth="2" strokeDasharray="3 1.6" />
      <path d="M50 16 C42 12 42 5 45 2 L50 8 L55 2 C58 5 58 12 50 16Z" fill="#e2608b" stroke="#a3345b" strokeWidth="0.8" />
      <path d="M4 62 C4 30 26 15 50 15 C74 15 96 30 96 62Z" fill="#fbe3ea" stroke="#b9704a" strokeWidth="1.4" />
      <path d="M9 45 C28 36 72 36 91 45" stroke="#d9a03a" strokeWidth="1.4" />
      {[-34, -17, 0, 17, 34].map((dx, i) => (
        <g key={dx} transform={`translate(${50 + dx} ${29 + Math.abs(dx) * 0.16}) scale(0.62)`}>
          {i % 2 ? <Marigold r={9} /> : <StarFlower r={9} tone="#e2608b" alt="#f3bb45" />}
        </g>
      ))}
      {Array.from({ length: 9 }, (_, i) => (
        <path key={i} d={`M${7 + i * 9.6} 60 q4.8 -13 9.6 0Z`} fill={i % 2 ? '#e8a531' : '#cf3f6f'} stroke="#8f4a24" strokeWidth="0.5" />
      ))}
      <path d="M3 62 H97" stroke="#a3602c" strokeWidth="3" />
      {[9, 23, 37, 50, 63, 77, 91].map((x, i) => {
        const n = [3, 5, 4, 0, 4, 5, 3][i];
        return (
          <g key={x}>
            <line x1={x} y1="63" x2={x} y2={70 + n * 15} stroke="#caa23c" strokeWidth="1" />
            {Array.from({ length: n }, (_, k) => (
              <g key={k} transform={`translate(${x} ${70 + k * 15})`}>
                <path d="M0 0 C-7 3 -8 9 -5 13 C-1 10 0 5 0 0Z" fill="#dfb52f" />
                <path d="M0 0 C7 3 8 9 5 13 C1 10 0 5 0 0Z" fill="#efcb55" />
              </g>
            ))}
            {n > 0 && <path d={`M${x} ${70 + n * 15} l-3.2 8 q3.2 3 6.4 0Z`} fill="#de4f80" />}
          </g>
        );
      })}
      <line x1="50" y1="63" x2="50" y2="112" stroke="#caa23c" strokeWidth="1.2" />
      {[74, 86, 98].map((yy) => (
        <circle key={yy} cx="50" cy={yy} r="3.6" fill="#efc04a" stroke="#a5761c" strokeWidth="0.6" />
      ))}
      <path d="M50 108 C40 112 40 126 37 138 H63 C60 126 60 112 50 108Z" fill="#ee92b4" stroke="#b74773" strokeWidth="1" />
      <path d="M36 138 H64" stroke="#d9a03a" strokeWidth="3" />
      {[41, 50, 59].map((x) => (
        <g key={x}>
          <line x1={x} y1="140" x2={x} y2="154" stroke="#caa23c" strokeWidth="1" />
          <circle cx={x} cy="157" r="3" fill="#efc04a" />
        </g>
      ))}
    </svg>
  );
}

export function HangingLantern({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 104" className={`charm-sway pointer-events-none block ${className}`} fill="none" aria-hidden>
      <line x1="24" y1="0" x2="24" y2="32" stroke="#a67525" strokeWidth="1.4" />
      <path d="M9 48 C10 38 18 36 24 30 C30 36 38 38 39 48Z" fill="#d9a03a" stroke="#8b5b14" strokeWidth="1" />
      <path d="M10 48 H38 L35 82 H13Z" fill="#ffe9a3" stroke="#b97b18" strokeWidth="1.6" />
      <path d="M18 82 V58 Q24 49 30 58 V82Z" fill="#fff9dc" stroke="#c9952f" strokeWidth="1" />
      <path d="M24 64 C27 69 27 74 24 76 C21 74 21 69 24 64Z" fill="#f59b2e" />
      <path d="M10 82 H38 L33 90 H15Z" fill="#c78822" stroke="#8b5b14" strokeWidth="1" />
      <circle cx="24" cy="95" r="3" fill="#d99d34" />
    </svg>
  );
}

/** White paper dove with blush wings. */
export function FlyingDove({ className = '', flap = false }: { className?: string; flap?: boolean }) {
  return (
    <svg viewBox="0 0 96 80" className={className} fill="none" aria-hidden>
      <g className={flap ? 'dove-wing' : undefined} style={{ transformOrigin: '46px 44px' }}>
        <path d="M48 46 C48 28 58 12 78 4 C76 12 79 15 77 21 C80 25 75 29 75 33 C74 39 66 44 58 48Z" fill="#f3b9c0" stroke="#d58e98" strokeWidth="0.9" />
        <path d="M54 42 C58 30 66 20 76 13 M58 44 C64 35 69 30 76 24" stroke="#fff" strokeWidth="1.1" opacity="0.8" />
      </g>
      <path d="M8 60 C18 58 26 56 32 52 L36 60 C28 68 18 70 6 70 C10 67 9 63 8 60Z" fill="#fbf3f1" stroke="#cdb9b8" strokeWidth="0.9" />
      <path d="M28 56 C34 44 52 38 66 42 C69 34 80 33 84 40 C84 44 82 46 80 48 C76 62 56 72 34 64 C28 62 26 60 28 56Z" fill="#fffaf8" stroke="#cdb9b8" strokeWidth="1" />
      <g className={flap ? 'dove-wing' : undefined} style={{ transformOrigin: '52px 52px' }}>
        <path d="M58 52 C50 34 38 20 18 14 C20 21 17 24 20 29 C17 33 23 37 24 41 C28 50 42 56 54 56Z" fill="#fde9e6" stroke="#d9b3b2" strokeWidth="0.9" />
        <path d="M50 48 C42 36 34 28 24 22 M46 50 C38 43 32 39 25 35" stroke="#f0b5bd" strokeWidth="1.4" />
      </g>
      <path d="M84 40 L91 43 L83 45Z" fill="#d69a4c" />
      <circle cx="78" cy="40" r="1.4" fill="#4a2c36" />
    </svg>
  );
}

/** Cloth banner with gold swags, held up by two doves. */
export function DoveBanner({ children, show }: { children: ReactNode; show: boolean }) {
  return (
    <div className="relative mx-auto w-full">
      <svg viewBox="0 0 400 128" className="block w-full overflow-visible drop-shadow-[0_8px_12px_rgba(90,40,50,0.28)]" fill="none" aria-hidden>
        <defs>
          <linearGradient id="cloth" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fffdfd" />
            <stop offset="1" stopColor="#f6ecf4" />
          </linearGradient>
          <linearGradient id="swag" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#c99a56" />
            <stop offset="0.5" stopColor="#f6e0b6" />
            <stop offset="1" stopColor="#c08d48" />
          </linearGradient>
        </defs>
        {[1, -1].map((k) => (
          <g key={k} transform={k === 1 ? undefined : 'translate(400 0) scale(-1 1)'}>
            <path d="M62 24 C54 48 44 64 26 78 C32 80 32 85 38 84 C40 92 48 90 50 96 C58 94 60 102 68 98 C66 74 70 50 72 28Z" fill="url(#swag)" stroke="#a97838" strokeWidth="0.8" />
            <path d="M64 32 C60 54 52 74 40 84 M68 34 C66 60 60 80 51 95" stroke="#a97838" strokeWidth="0.8" opacity="0.7" />
          </g>
        ))}
        <path d="M62 24 Q200 50 338 24 C333 48 332 74 334 98 Q200 126 66 98 C68 74 67 48 62 24Z" fill="url(#cloth)" stroke="#c99a4c" strokeWidth="1.6" />
        <path d="M67 31 Q200 56 333 31 M70 92 Q200 119 330 92" stroke="#dcb673" strokeWidth="1" />
      </svg>
      <motion.div
        className="absolute top-[-14%] left-[-1%] w-[19%]"
        animate={show ? { x: 0, y: [0, -4, 0] } : { x: -60, y: -30 }}
        transition={{ y: { duration: 2.6, repeat: Infinity, ease: 'easeInOut' }, x: { duration: 0.9 } }}
      >
        <FlyingDove flap />
      </motion.div>
      <motion.div
        className="absolute top-[-14%] right-[-1%] w-[19%]"
        animate={show ? { x: 0, y: [0, -4, 0] } : { x: 60, y: -30 }}
        transition={{ y: { duration: 2.6, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }, x: { duration: 0.9 } }}
      >
        <div className="-scale-x-100">
          <FlyingDove flap />
        </div>
      </motion.div>
      <div className="absolute inset-x-[17%] top-[31%] bottom-[12%] grid place-items-center">{children}</div>
    </div>
  );
}

/** Spray of pink blossoms for the corners of the couple's picture. */
export function BlossomSpray({ className = '' }: { className?: string }) {
  const f = [
    [22, 24, 1.15], [46, 14, 0.9], [16, 50, 0.95], [70, 22, 0.7], [42, 38, 0.8], [30, 74, 0.62], [92, 12, 0.5],
  ];
  return (
    <svg viewBox="0 0 120 104" className={`pointer-events-none ${className}`} fill="none" aria-hidden>
      <path d="M2 6 C30 14 70 10 112 16 M4 8 C16 36 20 66 34 96" stroke="#8b7a55" strokeWidth="1.2" />
      {[[60, 8, 70], [82, 26, 110], [104, 20, 95], [12, 66, 170], [38, 88, 160], [26, 88, 200], [54, 30, 130], [34, 56, 150]].map(([x, y, a]) => (
        <path key={`${x}${y}`} d="M0 0 C6 -5 6 -13 0 -19 C-6 -13 -6 -5 0 0Z" transform={`translate(${x} ${y}) rotate(${a})`} fill="#93a56a" opacity="0.85" />
      ))}
      {f.map(([x, y, s], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${s}) rotate(${i * 23})`}>
          {[0, 72, 144, 216, 288].map((a) => (
            <path key={a} d="M0 0 C-9 -4 -9 -15 0 -16 C9 -15 9 -4 0 0Z" transform={`rotate(${a})`} fill={i % 2 ? '#ea88a8' : '#de5f8b'} stroke="#c24a77" strokeWidth="0.5" opacity="0.92" />
          ))}
          <circle r="2.8" fill="#f6cf62" />
        </g>
      ))}
    </svg>
  );
}

/** Mustard in flower, for the lower corners of the invitation. */
export function MustardField({ className = '' }: { className?: string }) {
  const stems = [[18, 40], [40, 12], [58, 52], [80, 30], [102, 66], [30, 78], [70, 86], [122, 96]];
  return (
    <svg viewBox="0 0 150 200" className={`pointer-events-none ${className}`} fill="none" aria-hidden>
      {[[0, 200, -8], [34, 204, 12], [66, 206, -16], [96, 206, 22], [120, 206, 40]].map(([x, y, a]) => (
        <path key={x} d="M0 0 C-22 -24 -20 -62 4 -92 C22 -60 22 -24 0 0Z" transform={`translate(${x} ${y}) rotate(${a})`} fill="#8fae5d" stroke="#6f8d42" strokeWidth="0.8" opacity="0.9" />
      ))}
      {stems.map(([x, y], i) => (
        <g key={i}>
          <path d={`M${x} ${y} Q${x - 6} ${(y + 200) / 2} ${x - 10} 200`} stroke="#7f9a4c" strokeWidth="1.8" />
          {Array.from({ length: 15 }, (_, k) => {
            const t = k / 15;
            const dx = Math.sin(k * 2.4 + i) * (3 + t * 13);
            return (
              <circle key={k} cx={x + dx} cy={y + t * 38} r={2.4 + (k % 3)} fill={['#f3cf2f', '#f8de56', '#e6b91d'][k % 3]} />
            );
          })}
        </g>
      ))}
    </svg>
  );
}

/** Triangular festive bunting garland above the marigold toran. */
export function FestiveBunting({ className = '' }: { className?: string }) {
  const flags = Array.from({ length: 13 }, (_, i) => 16 + i * 32.3);
  return (
    <svg viewBox="0 0 420 28" className={`block w-full overflow-visible ${className}`} fill="none" aria-hidden>
      <path d="M0 4 Q210 15 420 4" stroke="#b98a3f" strokeWidth="1" opacity="0.85" />
      {flags.map((x, i) => {
        const t = x / 420;
        const y = 4 + 4 * 5.5 * t * (1 - t);
        return (
          <path
            key={x}
            d={`M${x - 7} ${y} L${x + 7} ${y + 0.5} L${x} ${y + 13} Z`}
            fill={['#e89f42', '#d77292', '#8fae5a', '#f2cf6c'][i % 4]}
            stroke="#c68e3a"
            strokeWidth="0.6"
            opacity="0.88"
          />
        );
      })}
    </svg>
  );
}

/** Blossom arch pressed into the pink chapter covers. */
export function EmbossedCover({ children }: { children?: ReactNode }) {
  const spots = [
    [30, 40, 1.05], [78, 26, 0.8], [330, 40, 1.05], [282, 26, 0.8], [180, 26, 1.1], [128, 48, 0.65], [232, 48, 0.65],
    [26, 118, 0.85], [334, 118, 0.85], [58, 82, 0.68], [302, 82, 0.68], [24, 208, 0.98], [336, 208, 0.98],
    [26, 300, 0.8], [334, 300, 0.8], [24, 392, 0.98], [336, 392, 0.98], [26, 480, 0.8], [334, 480, 0.8],
  ];
  return (
    <div className="absolute inset-0 bg-[linear-gradient(135deg,#f5d6e4,#ebbad4_55%,#dfa7c6)]">
      <svg viewBox="0 0 360 540" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" fill="none" aria-hidden>
        <rect x="6" y="6" width="348" height="528" stroke="#d8a453" strokeWidth="1.8" />
        <rect x="11" y="11" width="338" height="518" stroke="#f9e6f0" strokeWidth="1.2" />
        <path d="M26 520 C20 340 24 140 50 42 M334 520 C340 340 336 140 310 42" stroke="#c8926d" strokeWidth="1.1" opacity="0.65" />
        {spots.map(([x, y, s], i) => (
          <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
            {[25, 95, 165, 235, 305].map((a) => (
              <path key={a} d="M0 -8 C9 -14 9 -26 0 -34 C-9 -26 -9 -14 0 -8Z" transform={`rotate(${a})`} fill="#8b9c64" opacity="0.55" />
            ))}
            {[0, 60, 120, 180, 240, 300].map((a) => (
              <path key={a} d="M0 0 C-7 -4 -7 -13 0 -15 C7 -13 7 -4 0 0Z" transform={`rotate(${a})`} fill={i % 3 ? '#f7d5e4' : '#e089ad'} stroke="#b96d93" strokeWidth="0.8" />
            ))}
            <circle r="3.8" fill="#ebb64c" />
          </g>
        ))}
        <path
          d="M52 541 V250 C52 214 72 206 92 200 C92 176 112 164 132 160 C154 156 172 140 180 108 C188 140 206 156 228 160 C248 164 268 176 268 200 C288 206 308 214 308 250 V541 Z"
          fill="#fcf9ff"
          stroke="#d6a45c"
          strokeWidth="2.4"
        />
        <path
          d="M60 541 V254 C60 224 78 214 99 208 C99 184 118 172 136 168 C158 164 173 148 180 126 C187 148 202 164 224 168 C242 172 261 184 261 208 C282 214 300 224 300 254 V541"
          stroke="#eec0d3"
          strokeWidth="1.4"
        />
      </svg>
      {children}
    </div>
  );
}

export function MapPin() {
  return (
    <svg viewBox="0 0 16 20" className="h-3.5 w-3" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <path d="M8 18.5 C3 12.5 1.4 10 1.4 7.3 A6.6 6.6 0 0 1 14.6 7.3 C14.6 10 13 12.5 8 18.5Z" />
      <circle cx="8" cy="7.4" r="2.4" />
    </svg>
  );
}

export function SmallRule({ className = '' }: { className?: string }) {
  return (
    <div className={`mx-auto flex w-32 items-center gap-1.5 text-[#8d6b2c] ${className}`} aria-hidden>
      <span className="h-px flex-1 bg-[#c7a9a4]" />
      <span className="h-[3px] w-[3px] rounded-full bg-current" />
      <span className="h-[7px] w-[7px] rotate-45 bg-current" />
      <span className="h-[3px] w-[3px] rounded-full bg-current" />
      <span className="h-px flex-1 bg-[#c7a9a4]" />
    </div>
  );
}
