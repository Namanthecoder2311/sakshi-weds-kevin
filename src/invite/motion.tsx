// Reusable motion helpers and subtle drifting petal particles for the Sakshi & Kevin invitation.
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import type { ReactNode } from 'react';

export function FadeRise({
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
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 0.8, 0.28, 1] }}
    >
      {children}
    </motion.div>
  );
}

/** Gentle drifting rose & jasmine petals across the hero / footer. */
export function FloatingPetals({ count = 14, className = '' }: { count?: number; className?: string }) {
  const petals = Array.from({ length: count }, (_, i) => ({
    left: `${(i * 19 + 6) % 92}%`,
    delay: `${(i * 0.75) % 6}s`,
    dur: `${6 + (i % 4) * 1.6}s`,
    dx: `${(i % 2 ? 1 : -1) * (18 + (i % 5) * 10)}px`,
    color: ['#e85b86', '#f79ab6', '#fff5f8', '#f2729a'][i % 4],
    size: 10 + (i % 3) * 4,
  }));

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      {petals.map((p, i) => (
        <motion.svg
          key={i}
          viewBox="0 0 12 16"
          className="absolute -top-6"
          style={{ left: p.left, width: p.size }}
          animate={{
            y: ['0vh', '105vh'],
            x: ['0px', p.dx],
            rotate: [0, 320],
            rotateX: [0, 180],
            opacity: [0, 0.85, 0.85, 0],
          }}
          transition={{
            duration: parseFloat(p.dur),
            delay: parseFloat(p.delay),
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          <path d="M6 0 C12 5 11 12 6 16 C1 12 0 5 6 0Z" fill={p.color} />
        </motion.svg>
      ))}
    </div>
  );
}

export function celebrateJoy() {
  try {
    void confetti({
      particleCount: 52,
      spread: 74,
      origin: { y: 0.74 },
      colors: ['#9e2152', '#f39ab8', '#e5b04a', '#1a9566', '#fff5f8'],
      ticks: 190,
      scalar: 0.9,
    });
  } catch {
    /* ignore */
  }
}
