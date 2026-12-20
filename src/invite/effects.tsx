// Reusable 3D motion wrappers, sacred light halos, diya flicker, and RSVP celebratory burst.
import confetti from 'canvas-confetti';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';
import type { CSSProperties, ReactNode } from 'react';

/** Interactive 3D perspective card tilt with subtle moving golden foil sheen on pointer hover. */
export function Tilt3D({
  children,
  className = '',
  maxTilt = 7,
  glare = true,
}: {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  glare?: boolean;
}) {
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const gx = useMotionValue(50);
  const gy = useMotionValue(50);
  const go = useMotionValue(0);

  const rotateX = useSpring(rx, { stiffness: 210, damping: 24, mass: 0.6 });
  const rotateY = useSpring(ry, { stiffness: 210, damping: 24, mass: 0.6 });
  const glareOpacity = useSpring(go, { stiffness: 180, damping: 26 });
  const glareBg = useMotionTemplate`radial-gradient(circle at ${gx}% ${gy}%, rgba(255, 244, 198, 0.34), rgba(255, 215, 130, 0.08) 42%, transparent 68%)`;

  return (
    <motion.div
      className={`relative [transform-style:preserve-3d] ${className}`}
      style={{ transformPerspective: 1000, rotateX, rotateY }}
      onPointerMove={(e) => {
        if (e.pointerType === 'touch') return;
        const r = e.currentTarget.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        rx.set((0.5 - py) * maxTilt * 2);
        ry.set((px - 0.5) * maxTilt * 2);
        gx.set(px * 100);
        gy.set(py * 100);
        go.set(1);
      }}
      onPointerLeave={() => {
        rx.set(0);
        ry.set(0);
        go.set(0);
      }}
    >
      {children}
      {glare && (
        <motion.span
          className="pointer-events-none absolute inset-0 rounded-2xl mix-blend-screen"
          style={{ background: glareBg, opacity: glareOpacity }}
          aria-hidden
        />
      )}
    </motion.div>
  );
}

/** 3D perspective unfold entrance as a section scrolls into view. */
export function Unfold3D({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 42, rotateX: 16, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.95, delay, ease: [0.22, 0.8, 0.28, 1] }}
      style={{ transformPerspective: 1100, transformOrigin: '50% 80%' }}
    >
      {children}
    </motion.div>
  );
}

/** Breathing golden-violet sacred mandala aura behind deities or sacred emblems. */
export function SacredAura({ className = '', rays = false }: { className?: string; rays?: boolean }) {
  return (
    <div className={`pointer-events-none absolute ${className}`} aria-hidden>
      <div className="sacred-halo absolute inset-0 rounded-full" />
      {rays && <div className="sacred-rays absolute inset-[8%] rounded-full" />}
    </div>
  );
}

/** Organic warm flickering diya flame glow overlaid onto painted lamps. */
export function DiyaGlow({ className = '', style }: { className?: string; style?: CSSProperties }) {
  return <span className={`diya-flicker pointer-events-none absolute rounded-full ${className}`} style={style} aria-hidden />;
}

/** Celebratory golden & rose confetti shower when RSVP is submitted. */
export function celebrateRsvp() {
  try {
    const colors = ['#f3c65d', '#fff0b4', '#d8315f', '#f4a2c0', '#8d2f9e'];
    void confetti({
      particleCount: 55,
      spread: 70,
      origin: { y: 0.72 },
      colors,
      ticks: 220,
      scalar: 0.95,
    });
    window.setTimeout(() => {
      void confetti({
        particleCount: 35,
        angle: 60,
        spread: 55,
        origin: { x: 0.15, y: 0.75 },
        colors,
      });
      void confetti({
        particleCount: 35,
        angle: 120,
        spread: 55,
        origin: { x: 0.85, y: 0.75 },
        colors,
      });
    }, 180);
  } catch {
    /* ignore in headless */
  }
}

/** Celebratory gold & pink blossom burst on "Tap to Enter". */
export function celebrateGateEnter() {
  try {
    void confetti({
      particleCount: 48,
      spread: 85,
      startVelocity: 34,
      origin: { y: 0.78 },
      colors: ['#f3c65d', '#ffe89c', '#e86a92', '#ffffff'],
      ticks: 180,
      scalar: 0.85,
    });
  } catch {
    /* ignore */
  }
}
