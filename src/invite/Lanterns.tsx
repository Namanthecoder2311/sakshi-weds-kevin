// Wish-lantern finale: the guest releases a glowing sky lantern with their name on it;
// smaller lanterns drift up around it and gold fireworks burst when it reaches the sky.
import confetti from 'canvas-confetti';
import { AnimatePresence, motion } from 'framer-motion';
import { useId, useState, type RefObject } from 'react';
import { useText } from './language';
import { GUEST } from './guest';
import { Loop } from './smooth';

function Lantern({ className = '', glow = true }: { className?: string; glow?: boolean }) {
  const id = useId();
  return (
    <svg
      viewBox="0 0 60 84"
      className={className}
      style={glow ? { filter: 'drop-shadow(0 0 14px rgba(255,170,70,0.95)) drop-shadow(0 0 34px rgba(255,120,40,0.55))' } : undefined}
      aria-hidden
    >
      <defs>
        <radialGradient id={`${id}g`} cx="50%" cy="68%" r="70%">
          <stop offset="0" stopColor="#fff6cf" />
          <stop offset="0.38" stopColor="#ffc15a" />
          <stop offset="0.8" stopColor="#f07a2e" />
          <stop offset="1" stopColor="#c84a1e" />
        </radialGradient>
      </defs>
      {/* paper body */}
      <path d="M15 6 Q30 1 45 6 L54 66 Q30 75 6 66 Z" fill={`url(#${id}g)`} />
      {/* paper ribs */}
      <path d="M22 5 L17 70 M38 5 L43 70 M30 3 V73" stroke="#e8743a" strokeWidth="0.8" opacity="0.45" fill="none" />
      <path d="M15 6 Q30 1 45 6" stroke="#a8461f" strokeWidth="1.6" fill="none" />
      {/* bamboo ring + flame */}
      <ellipse cx="30" cy="67" rx="24" ry="4.2" fill="none" stroke="#8a3a17" strokeWidth="1.6" />
      <path d="M30 72 C34 77 33 81 30 83 C27 81 26 77 30 72Z" fill="#ffd36b" />
      <ellipse cx="30" cy="56" rx="7" ry="10" fill="#fffbe6" opacity="0.55" />
    </svg>
  );
}

const BACKGROUND = Array.from({ length: 9 }, (_, i) => ({
  left: 6 + ((i * 37) % 88),
  size: 20 + ((i * 7) % 16),
  delay: (i % 5) * 0.2,
  dur: 4.6 + (i % 4) * 0.8,
  sway: (i % 2 ? 1 : -1) * (10 + (i % 3) * 8),
}));

function fireworks() {
  const colors = ['#f6d27a', '#ffe9a8', '#f4b6c8', '#e98aa5', '#ffffff'];
  [0.28, 0.5, 0.72, 0.4, 0.62].forEach((x, k) => {
    window.setTimeout(() => {
      confetti({
        particleCount: 70,
        spread: 360,
        startVelocity: 26,
        gravity: 0.55,
        ticks: 140,
        scalar: 0.85,
        shapes: ['circle'],
        origin: { x, y: 0.18 + (k % 2) * 0.08 },
        colors,
        disableForReducedMotion: false,
      });
    }, k * 260);
  });
}

/** One tap: `from` is how far the bottom of the screen was above the bottom of the section (px). */
type Launch = { id: number; from: number };

/** Lanterns rising inside a positioned parent (the Thank-You section), from the bottom edge of the screen. */
export function WishLanterns({ launches }: { launches: Launch[] }) {
  const label = useText().LANTERN.from(GUEST);
  // rise distance in pixels (viewport units don't interpolate in the animation library)
  const H = typeof window === 'undefined' ? 800 : window.innerHeight;
  return (
    <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden" aria-hidden>
      {launches.map(({ id, from }) => (
        <div key={id} className="absolute inset-x-0 top-0" style={{ bottom: from }}>
          {/* the guest's own lantern */}
          <motion.div
            className="absolute bottom-4 left-1/2 flex -translate-x-1/2 flex-col items-center"
            initial={{ y: 0, opacity: 0, scale: 1 }}
            animate={{ y: -H * 0.78, opacity: [0, 1, 1, 0.85], scale: [0.9, 1, 0.85, 0.7, 0.55], x: [0, 14, -10, 8, 0] }}
            transition={{ duration: 4.4, ease: [0.25, 0.45, 0.45, 1], opacity: { duration: 4.4, times: [0, 0.05, 0.75, 1] } }}
            onAnimationComplete={fireworks}
          >
            <Lantern className="w-[clamp(64px,18vw,86px)]" />
            <p className="mt-1 rounded-full bg-[#3a0714]/55 px-3 py-0.5 font-script text-[1.35rem] whitespace-nowrap text-[#fff1d0] [text-shadow:0_0_10px_rgba(255,180,80,0.9)]">
              {label}
            </p>
          </motion.div>
          {/* a sky full of companions */}
          {BACKGROUND.map((b, k) => (
            <motion.div
              key={k}
              className="absolute bottom-0"
              style={{ left: `${b.left}%` }}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: -H * 1.02, opacity: [0, 0.9, 0.9, 0], x: [0, b.sway, -b.sway / 2, b.sway / 3] }}
              transition={{ duration: b.dur, delay: b.delay, ease: 'easeOut', opacity: { duration: b.dur, delay: b.delay, times: [0, 0.07, 0.7, 1] } }}
            >
              <div style={{ width: b.size }}>
                <Lantern className="w-full opacity-90" glow={k % 2 === 0} />
              </div>
            </motion.div>
          ))}
        </div>
      ))}
    </div>
  );
}

/** Button + thank-you line; the lanterns themselves render through WishLanterns. */
export function LanternButton({ onLaunch, launched }: { onLaunch: () => void; launched: boolean }) {
  const { LANTERN } = useText();
  return (
    <div className="mt-5 flex flex-col items-center">
      <Loop frames={[1, 1.04, 1].map((s) => ({ transform: `scale(${s})` }))} ms={2400}>
        <button
          onClick={onLaunch}
          className="rounded-full bg-[linear-gradient(110deg,#d9531f,#f39a3d_50%,#e46a2a)] px-6 py-3 font-sans text-[0.98rem] font-semibold text-white shadow-[0_12px_30px_-8px_rgba(226,87,43,0.85)] ring-2 ring-[#ffd28a]/60 transition-transform active:scale-95"
        >
          🏮 {launched ? LANTERN.releaseAgain : LANTERN.release}
        </button>
      </Loop>
      <AnimatePresence>
        {launched && (
          <motion.p
            className="mt-3 max-w-[300px] rounded-2xl bg-[#fffaf4]/92 px-4 py-2 text-center font-display text-[1.05rem] leading-snug font-semibold text-[#9c1f45] italic shadow-sm"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ delay: 1, duration: 0.5 }}
          >
            ✨ {LANTERN.onTheWay}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

/** Small hook so the section can own the state. */
export function useLanterns(section: RefObject<HTMLElement | null>) {
  const [launches, setLaunches] = useState<Launch[]>([]);
  const launch = () => {
    const id = Date.now();
    // the section is taller than the screen: start where the guest is looking, not below it
    const from = Math.max(0, (section.current?.getBoundingClientRect().bottom ?? 0) - window.innerHeight);
    setLaunches((l) => [...l.slice(-2), { id, from }]);
    window.setTimeout(() => setLaunches((l) => l.filter((x) => x.id !== id)), 12000);
  };
  return { launches, launch, launched: launches.length > 0 };
}
