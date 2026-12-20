// Everything that is drawn in code: the gold ornaments and frames, and the mountain scene that stands in
// for a painting until its picture is in src/art/.
import { useId, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react';

/** One set of gradients for all the ornaments (placed once, at the top of the page). */
export function Gold() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden>
      <defs>
        <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#a86f1a" />
          <stop offset="0.3" stopColor="#f0c65c" />
          <stop offset="0.5" stopColor="#fff0b4" />
          <stop offset="0.7" stopColor="#dda539" />
          <stop offset="1" stopColor="#96600f" />
        </linearGradient>
        <linearGradient id="goldDown" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe9a0" />
          <stop offset="0.5" stopColor="#dba23a" />
          <stop offset="1" stopColor="#94600f" />
        </linearGradient>
        <radialGradient id="cardPaper" cx="0.5" cy="0.4" r="0.75">
          <stop offset="0" stopColor="#fffdf0" />
          <stop offset="0.55" stopColor="#fdf2cc" />
          <stop offset="1" stopColor="#f0cf83" />
        </radialGradient>
        <linearGradient id="ribbon" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e2352c" />
          <stop offset="1" stopColor="#8e0f14" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/* ───────── small ornaments ───────── */
export function Trishul({ className = '', ribbon = true }: { className?: string; ribbon?: boolean }) {
  return (
    <svg viewBox="0 0 80 130" className={className} aria-hidden>
      <g fill="url(#gold)" stroke="#7d4f0c" strokeWidth="0.8" strokeLinejoin="round">
        <path d="M40 2 C45 18 46 26 43 38 L43 62 H37 L37 38 C34 26 35 18 40 2Z" />
        <path d="M10 12 C20 18 18 30 18 40 C18 52 28 58 40 58 C52 58 62 52 62 40 C62 30 60 18 70 12 C76 24 74 36 72 46 C68 62 54 68 40 68 C26 68 12 62 8 46 C6 36 4 24 10 12Z" />
        <rect x="37" y="66" width="6" height="62" rx="2.5" />
        <path d="M22 76 C28 80 34 81 40 81 C46 81 52 80 58 76 L58 98 C52 94 46 93 40 93 C34 93 28 94 22 98Z" />
      </g>
      <path d="M22 76 L22 98 M58 76 L58 98" stroke="#fff0b4" strokeWidth="3" strokeLinecap="round" />
      {ribbon && (
        <g fill="url(#ribbon)">
          <path d="M42 84 C56 88 62 98 78 96 C70 104 60 104 54 102 C58 108 64 110 68 118 C56 116 46 104 42 94Z" />
          <path d="M38 82 H44 V92 H38Z" />
        </g>
      )}
    </svg>
  );
}

export function Damru({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 60" className={className} aria-hidden>
      <g transform="rotate(-14 40 30)">
        <path d="M14 10 C26 22 54 22 66 10 V50 C54 38 26 38 14 50Z" fill="#b0692a" stroke="#6b3510" />
        <path d="M14 10 L66 50 M14 50 L66 10 M28 18 L52 42 M28 42 L52 18" stroke="#f5dca2" strokeWidth="1.2" />
        <ellipse cx="14" cy="30" rx="5" ry="20.5" fill="#f6e3bd" stroke="#8a5218" strokeWidth="2" />
        <ellipse cx="66" cy="30" rx="5" ry="20.5" fill="#e6c48c" stroke="#8a5218" strokeWidth="2" />
        <rect x="36.5" y="18" width="7" height="24" rx="3" fill="url(#gold)" />
        <path d="M40 18 C46 6 58 4 62 2 M40 42 C34 54 24 56 18 58" fill="none" stroke="#8a5218" strokeWidth="1.6" />
        <circle cx="62" cy="2" r="2.6" fill="#8a5218" />
        <circle cx="18" cy="58" r="2.6" fill="#8a5218" />
      </g>
    </svg>
  );
}

/** A temple bell on its string. `string` is the length above it. */
export function Ganesh({ label, className = '' }: { label: string; className?: string }) {
  return (
    <svg viewBox="0 0 120 150" role="img" aria-label={label} className={className} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
      <path d="M60 4 V12" strokeWidth="2.6" />
      <circle cx="60" cy="14" r="2.6" fill="currentColor" stroke="none" />
      <path d="M49 30 C50 24 55 20 60 18 C65 20 70 24 71 30Z" fill="currentColor" stroke="none" />
      <path d="M44 36 H76" strokeWidth="3.2" />
      <path d="M42 42 C26 36 13 46 15 60 C17 74 29 79 38 72" strokeWidth="4" />
      <path d="M35 51 C28 49 23 54 25 61 C26 66 31 68 35 66" strokeWidth="1.8" />
      <path d="M78 42 C94 36 107 46 105 60 C103 74 91 79 82 72" strokeWidth="4" />
      <path d="M85 51 C92 49 97 54 95 61 C94 66 89 68 85 66" strokeWidth="1.8" />
      <path d="M60 41 C56 46 56 50 60 54 C64 50 64 46 60 41Z" fill="currentColor" stroke="none" />
      <path d="M44 60 C47 56 52 56 54 60 M66 60 C68 56 73 56 76 60" strokeWidth="2.4" />
      <path d="M52 64 C50 84 46 92 50 103 C55 116 74 115 76 102 C77 93 67 90 65 97" strokeWidth="5.4" />
      <path d="M68 64 C69 74 66 82 64 86" strokeWidth="3" />
      <path d="M71 74 C76 78 82 78 85 75" strokeWidth="3" />
      <path d="M47 75 C44 78 40 78 38 77" strokeWidth="2.4" />
      <path d="M36 84 C20 96 21 120 40 128 C54 134 72 134 84 126 C100 116 98 96 84 85" strokeWidth="4" />
      <path d="M24 136 C40 146 80 146 96 136" strokeWidth="3" />
      <circle cx="60" cy="124" r="1.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function Bell({ className = '', string = 40, pale = false }: { className?: string; string?: number; pale?: boolean }) {
  const fill = pale ? 'rgba(255,255,255,0.4)' : 'url(#gold)';
  return (
    <svg viewBox={`0 0 40 ${string + 46}`} className={className} aria-hidden>
      <path d={`M20 0 V${string}`} stroke={pale ? 'rgba(255,255,255,0.6)' : '#b98a35'} strokeWidth="1.2" />
      <g transform={`translate(0 ${string})`} fill={fill} stroke={pale ? 'none' : '#7d4f0c'} strokeWidth="0.8">
        <circle cx="20" cy="3" r="3" />
        <path d="M20 5 C30 5 30 14 31 22 C32 29 35 31 37 35 H3 C5 31 8 29 9 22 C10 14 10 5 20 5Z" />
        <rect x="2" y="34" width="36" height="3.4" rx="1.7" />
        <circle cx="20" cy="41" r="4" />
      </g>
    </svg>
  );
}

export function Lotus({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 44" className={className} fill="none" stroke="#c08f3a" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" aria-hidden>
      <path d="M0 26 H48 M172 26 H220" strokeWidth="1" />
      <path d="M110 5 C117 13 117 25 110 33 C103 25 103 13 110 5Z M110 33 C100 31 94 23 96 12 C104 15 109 22 110 33Z M110 33 C120 31 126 23 124 12 C116 15 111 22 110 33Z M110 34 C98 37 87 32 83 22 C94 20 104 25 110 34Z M110 34 C122 37 133 32 137 22 C126 20 116 25 110 34Z" fill="rgba(240,198,92,0.2)" />
      <g fill="rgba(192,143,58,0.75)" stroke="none">
        {[0, 1].map((m) => (
          <g key={m} transform={m ? 'translate(220 0) scale(-1 1)' : undefined}>
            <path d="M76 27 C70 18 62 17 57 18 C61 25 68 28 76 27Z M70 29 C63 28 57 31 54 36 C62 37 68 34 70 29Z M62 25 C57 18 51 18 47 20 C51 25 56 27 62 25Z" />
          </g>
        ))}
      </g>
    </svg>
  );
}

export function StarLine({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center ${className}`} aria-hidden>
      <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#c9973b]" />
      <svg viewBox="0 0 24 24" className="mx-1 w-5">
        <path d="M12 0 C13 8 16 11 24 12 C16 13 13 16 12 24 C11 16 8 13 0 12 C8 11 11 8 12 0Z" fill="#c9973b" />
      </svg>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#c9973b]" />
    </div>
  );
}

function Blossoms({ className = '' }: { className?: string }) {
  const flower = (x: number, y: number, r: number) => (
    <g key={`${x}`} transform={`translate(${x} ${y})`}>
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse key={a} rx={r * 0.42} ry={r * 0.72} cy={-r * 0.62} transform={`rotate(${a})`} fill="#b68ad8" stroke="#8d5fb6" strokeWidth="0.7" />
      ))}
      <circle r={r * 0.22} fill="#f0c65c" />
    </g>
  );
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden>
      <path d="M12 112 C22 70 54 34 112 12" fill="none" stroke="#b08a5a" strokeWidth="1.4" />
      {[[26, 84, -60], [40, 62, 10], [62, 42, -40], [84, 26, 20], [100, 18, -20], [18, 98, 20]].map(([x, y, a]) => (
        <path key={x} d="M0 0 C6 -10 5 -18 0 -24 C-5 -18 -6 -10 0 0Z" transform={`translate(${x} ${y}) rotate(${a})`} fill="#b39bb0" stroke="#947a93" strokeWidth="0.6" />
      ))}
      {flower(50, 50, 18)}
      {flower(30, 76, 11)}
      {flower(76, 32, 12)}
    </svg>
  );
}

/* ───────── frames that fit whatever is inside them ───────── */
function useBox() {
  const ref = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState<[number, number] | null>(null);
  useLayoutEffect(() => {
    const el = ref.current!;
    const fit = () => setBox([el.offsetWidth, el.offsetHeight]);
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, box] as const;
}

/** A rounded rectangle whose whole edge is made of soft outward curves, meeting in little points. */
function scallops(w: number, h: number) {
  const r = Math.min(w, h) * 0.3;
  const corner = (Math.PI / 2) * r;
  const sides = [w - 2 * r, corner, h - 2 * r, corner, w - 2 * r, corner, h - 2 * r, corner];
  const around = sides.reduce((a, b) => a + b, 0);
  const at = (d: number): [number, number] => {
    let i = 0;
    while (i < 7 && d > sides[i]) d -= sides[i++];
    const t = (i % 2 ? d / r : 0) - Math.PI / 2 + ((i - 1) / 2) * (Math.PI / 2);
    if (i === 0) return [r + d, 0];
    if (i === 2) return [w, r + d];
    if (i === 4) return [w - r - d, h];
    if (i === 6) return [0, h - r - d];
    const c = [[w - r, r], [w - r, h - r], [r, h - r], [r, r]][(i - 1) / 2];
    return [c[0] + r * Math.cos(t), c[1] + r * Math.sin(t)];
  };
  // an even number of curves, with a point exactly in the middle of the top and of the bottom
  const n = Math.max(10, Math.round(around / (Math.min(w, 700) * 0.23) / 2) * 2);
  const start = sides[0] / 2;
  let d = '';
  for (let k = 0; k <= n; k++) {
    const [x, y] = at((start + (k * around) / n) % around);
    const a = (around / n) * 0.62;
    d += k ? `A${a} ${a} 0 0 1 ${x} ${y}` : `M${x} ${y}`;
  }
  return `${d}Z`;
}

export function FlowerFrame({ children, className = '' }: { children: ReactNode; className?: string }) {
  const [ref, box] = useBox();
  const path = useMemo(() => box && scallops(...box), [box]);
  return (
    <div ref={ref} className={`relative ${className}`}>
      {box && (
        <svg width={box[0]} height={box[1]} className="pointer-events-none absolute inset-0 overflow-visible drop-shadow-[0_14px_24px_rgba(120,80,130,0.18)]" aria-hidden>
          <path d={path!} fill="#fffaf2" fillOpacity="0.82" stroke="#a8752a" strokeWidth="6" strokeLinejoin="round" />
          <path d={path!} fill="none" stroke="#f3d488" strokeWidth="2.6" strokeLinejoin="round" />
        </svg>
      )}
      <Blossoms className="pointer-events-none absolute top-[2%] left-[1%] w-[clamp(64px,17%,120px)]" />
      <Blossoms className="pointer-events-none absolute top-[2%] right-[1%] w-[clamp(64px,17%,120px)] -scale-x-100" />
      <Blossoms className="pointer-events-none absolute bottom-[2%] left-[1%] w-[clamp(64px,17%,120px)] -scale-y-100" />
      <Blossoms className="pointer-events-none absolute right-[1%] bottom-[2%] w-[clamp(64px,17%,120px)] -scale-100" />
      <Trishul className="pointer-events-none absolute top-0 left-1/2 w-11 -translate-x-1/2 -translate-y-[58%] sm:w-14" />
      <div className="relative">{children}</div>
    </div>
  );
}

/** The plaque round the reply form: rounded ears at the corners, a soft wave along the top and bottom. */
export function Plaque({ children, className = '' }: { children: ReactNode; className?: string }) {
  const [ref, box] = useBox();
  const path = useMemo(() => {
    if (!box) return '';
    const [w, h] = box, c = Math.min(44, w * 0.1), m = w / 2;
    const top = `M0 ${c * 2} C0 ${c} ${c * 0.7} ${c * 0.75} ${c * 1.3} ${c * 0.7} C${c * 1.6} ${c * 0.1} ${c * 2.6} 0 ${c * 3.2} ${c * 0.1} C${m * 0.72} ${c * 0.4} ${m * 0.8} ${c * 0.7} ${m} ${c * 0.7} C${w - m * 0.8} ${c * 0.7} ${w - m * 0.72} ${c * 0.4} ${w - c * 3.2} ${c * 0.1} C${w - c * 2.6} 0 ${w - c * 1.6} ${c * 0.1} ${w - c * 1.3} ${c * 0.7} C${w - c * 0.7} ${c * 0.75} ${w} ${c} ${w} ${c * 2}`;
    const H = h;
    return `${top} V${H - c * 2} C${w} ${H - c} ${w - c * 0.7} ${H - c * 0.75} ${w - c * 1.3} ${H - c * 0.7} C${w - c * 1.6} ${H - c * 0.1} ${w - c * 2.6} ${H} ${w - c * 3.2} ${H - c * 0.1} C${w - m * 0.72} ${H - c * 0.4} ${w - m * 0.8} ${H - c * 0.5} ${m} ${H - c * 0.5} C${m * 0.8} ${H - c * 0.5} ${m * 0.72} ${H - c * 0.4} ${c * 3.2} ${H - c * 0.1} C${c * 2.6} ${H} ${c * 1.6} ${H - c * 0.1} ${c * 1.3} ${H - c * 0.7} C${c * 0.7} ${H - c * 0.75} 0 ${H - c} 0 ${H - c * 2}Z`;
  }, [box]);
  return (
    <div ref={ref} className={`relative ${className}`}>
      {box && (
        <svg width={box[0]} height={box[1]} className="pointer-events-none absolute inset-0 overflow-visible drop-shadow-[0_18px_30px_rgba(110,70,140,0.25)]" aria-hidden>
          <path d={path} fill="#fffefb" stroke="url(#gold)" strokeWidth="4" strokeLinejoin="round" />
        </svg>
      )}
      <Trishul className="pointer-events-none absolute top-5 left-1/2 w-14 -translate-x-1/2 -translate-y-[78%] sm:w-16" />
      <Bell string={10} className="bell-swing pointer-events-none absolute top-full left-1/2 -mt-4 w-9 -translate-x-1/2" />
      <div className="relative">{children}</div>
    </div>
  );
}

/* ───────── the golden card of one celebration ───────── */
const HALF = 'C156 30 190 34 207 54 C232 52 248 70 247 95 C272 98 290 114 290 140 V318 C290 342 276 354 260 357 C258 386 240 398 217 398 C204 422 176 434 150 436';
const mirror = (d: string) => {
  // the left half is the right one seen in a mirror, walked back up
  const nums = [...d.matchAll(/([CV])([^CV]+)/g)].map((m) => [m[1], m[2].trim().split(/\s+/).map(Number)] as const);
  let x = 150, y = 4;
  const steps = nums.map(([c, n]) => {
    const from = [x, y];
    if (c === 'V') y = n[0];
    else [x, y] = [n[4], n[5]];
    return { c, n, from };
  });
  return steps.reverse().map(({ c, n, from }) => (c === 'V' ? `V${from[1]}` : `C${300 - n[2]} ${n[3]} ${300 - n[0]} ${n[1]} ${300 - from[0]} ${from[1]}`)).join(' ');
};
const CARD = `M150 4 ${HALF} ${mirror(HALF)}Z`;

export function GoldCard({ children }: { children: ReactNode }) {
  return (
    <div className="relative aspect-[300/440] w-full">
      <svg viewBox="0 0 300 440" className="absolute inset-0 h-full w-full overflow-visible drop-shadow-[0_18px_22px_rgba(70,40,110,0.4)]" aria-hidden>
        <path d={CARD} fill="url(#cardPaper)" stroke="#94600f" strokeWidth="11" strokeLinejoin="round" />
        <path d={CARD} fill="none" stroke="url(#goldDown)" strokeWidth="7.5" strokeLinejoin="round" />
        <path d={CARD} fill="none" stroke="#fff3c0" strokeWidth="1.4" strokeLinejoin="round" />
        {/* the little mountain along the bottom */}
        <g opacity="0.75">
          <path d="M52 372 L86 344 L104 354 L128 322 L150 300 L170 326 L192 350 L212 340 L246 372 C228 384 196 392 150 394 C104 392 72 384 52 372Z" fill="#d8ad62" opacity="0.55" />
          <path d="M150 300 L128 322 L104 354 L118 350 L130 334 L138 344 L148 322 L158 346 L168 336 L182 352 L192 350 L170 326Z" fill="#fff8e2" />
          <path d="M150 300 L156 330 L150 352 L164 374 L196 372 L192 350 L170 326Z M86 344 L92 360 L86 376 L112 378 L104 354Z M212 340 L210 356 L218 372 L246 372Z" fill="#b5803a" opacity="0.38" />
        </g>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center px-[15%] pt-[12%] text-center">{children}</div>
    </div>
  );
}

/* ───────── arches ───────── */
/** The arch on the first screen. Its top keeps its shape whatever the height; its foot melts into the mist. */
export function GateArch({ className = '' }: { className?: string }) {
  const [ref, box] = useBox();
  const path = (m: number) => {
    const [w, h] = box!;
    const k = (w - 2 * m) / 300;
    const at = (x: number, y: number) => `${(m + x * k).toFixed(1)} ${(m * 1.5 + y * k).toFixed(1)}`;
    const c = (...n: number[]) => `C${at(n[0], n[1])} ${at(n[2], n[3])} ${at(n[4], n[5])}`;
    return `M${at(0, 0).split(' ')[0]} ${h} L${at(0, 168)} ${c(0, 138, 22, 118, 50, 114)} ${c(50, 88, 72, 70, 100, 70)} ${c(108, 42, 140, 38, 150, 4)} ${c(160, 38, 192, 42, 200, 70)} ${c(228, 70, 250, 88, 250, 114)} ${c(278, 118, 300, 138, 300, 168)} V${h}`;
  };
  return (
    <div ref={ref} className={`fade-foot ${className}`} aria-hidden>
      {box && (
        <svg width={box[0]} height={box[1]} className="absolute inset-0 overflow-visible">
          <path d={path(3)} fill="#fffaf6" fillOpacity="0.9" stroke="url(#gold)" strokeWidth="3.5" strokeLinejoin="round" />
          <path d={path(11)} fill="none" stroke="#dcbf7a" strokeWidth="1" strokeLinejoin="round" />
        </svg>
      )}
    </div>
  );
}

/** The top of the invitation card: golden peaks under a crescent moon. */
export function MountainArch({ className = '' }: { className?: string }) {
  const curve = 'M6 320 V268 C6 214 46 186 96 180 C122 138 168 118 214 124 L250 96 L286 118 L330 66 L360 92 L400 34 L440 92 L470 66 L514 118 L550 96 L586 124 C632 118 678 138 704 180 C754 186 794 214 794 268 V320';
  return (
    <svg viewBox="0 0 800 320" className={`overflow-visible ${className}`} aria-hidden>
      <path d={`${curve}Z`} fill="#9a80d4" fillOpacity="0.92" />
      <g fill="url(#goldDown)">
        <path d="M400 34 L360 92 L330 66 L286 118 L250 96 L214 124 C240 132 258 150 286 158 L318 122 L334 148 L362 112 L380 150 L400 84 L420 150 L438 112 L466 148 L482 122 L514 158 C542 150 560 132 586 124 L550 96 L514 118 L470 66 L440 92Z" opacity="0.92" />
      </g>
      <path d="M400 34 L392 70 L400 84 L412 62Z M330 66 L322 100 L334 112Z M470 66 L466 98 L482 116Z M250 96 L250 120 L262 130Z M550 96 L546 120 L560 126Z" fill="#fff6d2" opacity="0.85" />
      <path d={curve} fill="none" stroke="url(#gold)" strokeWidth="7" strokeLinejoin="round" />
      <path d="M374 -30 A34 34 0 1 0 426 -30 A28.5 28.5 0 1 1 374 -30Z" fill="url(#gold)" stroke="#a86f1a" strokeWidth="0.8" />
    </svg>
  );
}

/* ───────── the stand-in scene ───────── */
/** A ridge of peaks, always the same for the same seed. */
function ridge(seed: number, base: number, height: number, n: number) {
  const rnd = (k: number) => { const v = Math.sin(seed * 91.7 + k * 47.3) * 43758.5; return v - Math.floor(v); };
  const pts: [number, number][] = [];
  for (let k = 0; k <= n; k++) pts.push([(k / n) * 1000, base - height * (k % 2 ? 0.55 + rnd(k) * 0.45 : 0.1 + rnd(k) * 0.3)]);
  return pts;
}
const line = (p: [number, number][]) => p.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(0)} ${y.toFixed(0)}`).join('');

/** Snowy ridges over mist, see-through above the peaks. `extra` draws something in front (in a 1000 × 1250 box). */
export function Mountains({ seed = 1, className = '', align = 'YMax', children }: { seed?: number; className?: string; align?: 'YMin' | 'YMax'; children?: ReactNode }) {
  const id = useId();
  const layers = [
    { p: ridge(seed, 560, 420, 7), c: ['#eef1ff', '#8fa0d8'] },
    { p: ridge(seed + 3, 760, 330, 8), c: ['#dfe2fb', '#7a84c4'] },
    { p: ridge(seed + 7, 960, 240, 7), c: ['#c9b9e8', '#6c66ac'] },
  ];
  return (
    <svg viewBox="0 0 1000 1250" preserveAspectRatio={`xMid${align} slice`} className={className} aria-hidden>
      <defs>
        {layers.map((l, i) => (
          <linearGradient key={i} id={`${id}${i}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={l.c[0]} />
            <stop offset="1" stopColor={l.c[1]} />
          </linearGradient>
        ))}
        <linearGradient id={`${id}mist`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f5ddec" stopOpacity="0" />
          <stop offset="0.55" stopColor="#f5ddec" stopOpacity="0.7" />
          <stop offset="1" stopColor="#f5ddec" stopOpacity="0" />
        </linearGradient>
      </defs>
      {layers.map(({ p }, i) => (
        <g key={i}>
          <path d={`${line(p)} V1250 H0Z`} fill={`url(#${id}${i})`} />
          {p.map(([x, y], k) =>
            k % 2 ? (
              <g key={k}>
                <path d={`M${x} ${y} L${x - 46} ${y + 84} L${x - 18} ${y + 66} L${x - 4} ${y + 104} L${x + 14} ${y + 62} L${x + 42} ${y + 88}Z`} fill="#fff" opacity={0.95 - i * 0.25} />
                <path d={`M${x} ${y} L${x + 12} ${y + 70} L${x - 8} ${y + 190} L${x + 96} ${y + 190}Z`} fill="#3f4a92" opacity="0.16" />
              </g>
            ) : null,
          )}
          <rect y={430 + i * 200} width="1000" height="330" fill={`url(#${id}mist)`} />
        </g>
      ))}
      <rect y="980" width="1000" height="330" fill={`url(#${id}mist)`} />
      {children}
    </svg>
  );
}

/** Simple shapes for the stand-ins, in the same 1000 × 1250 box. */
export const TEMPLE = (
  <g stroke="#8a5a2c" strokeWidth="3" strokeLinejoin="round">
    <path d="M420 900 V690 C430 560 462 470 500 400 C538 470 570 560 580 690 V900Z" fill="#e9b978" />
    <path d="M462 420 H538 L548 446 H452Z" fill="#f7d79b" />
    <path d="M360 760 L500 660 L640 760Z" fill="#f2cd92" />
    <path d="M376 760 H624 V930 H376Z" fill="#dda865" />
    <path d="M462 930 V826 C462 780 538 780 538 826 V930Z" fill="#fff0b0" />
    <path d="M330 930 H670 V956 H330Z M300 956 H700 V984 H300Z" fill="#c9955a" />
    <path d="M500 400 V330" strokeWidth="5" />
    <path d="M500 332 L552 350 L500 368Z" fill="#e2502c" stroke="none" />
    <g fill="#fff2b8" stroke="none">
      {[404, 436, 566, 598].map((x) => (
        <circle key={x} cx={x} cy="860" r="9" />
      ))}
    </g>
  </g>
);
export const SHIVLING = (
  <g strokeLinejoin="round">
    <path d="M60 1250 C110 1060 220 1000 340 990 H660 C790 1000 890 1060 940 1250Z" fill="#8d7c8e" stroke="#5e5166" strokeWidth="4" />
    <path d="M472 1010 C440 1090 452 1170 430 1250 H560 C548 1170 548 1090 528 1010Z" fill="#eef4ff" opacity="0.85" />
    <g stroke="#4b4452" strokeWidth="4">
      <path d="M420 990 C440 950 440 930 400 900 H600 C560 930 560 950 580 990Z" fill="#7a7280" />
      <path d="M330 860 H690 L760 876 L690 898 C640 916 380 916 330 890Z" fill="#8f8794" />
      <path d="M420 862 V690 C420 590 580 590 580 690 V862Z" fill="#625a68" />
    </g>
    <path d="M446 716 H554 M446 738 H554 M446 760 H554" stroke="#fff" strokeWidth="9" strokeLinecap="round" />
    <circle cx="500" cy="738" r="11" fill="#d2221f" />
  </g>
);
