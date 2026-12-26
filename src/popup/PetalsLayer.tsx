// Falling ambient blush-pink and marigold paper petals across the storybook invitation.
import { useMemo } from 'react';

interface PetalSpec {
  left: number;
  delay: number;
  dur: number;
  size: number;
  drift: number;
  color: string;
}

export function PetalsLayer({ count = 18 }: { count?: number }) {
  const petals = useMemo<PetalSpec[]>(
    () =>
      Array.from({ length: count }, (_, i) => ({
        left: (i * 19 + 7) % 94,
        delay: -((i * 1.35) % 10),
        dur: 7.5 + (i % 5) * 1.4,
        size: 8 + (i % 4) * 3,
        drift: ((i % 2 === 0 ? 1 : -1) * (18 + (i % 4) * 12)),
        color: i % 4 === 2 ? '#e4b343' : i % 3 === 0 ? '#dc6c95' : '#eda0bc',
      })),
    [count],
  );

  return (
    <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden" aria-hidden>
      {petals.map((p, idx) => (
        <span
          key={idx}
          className="absolute -top-6 block rounded-[60%_40%_65%_35%] opacity-75"
          style={
            {
              left: `${p.left}%`,
              width: `${p.size}px`,
              height: `${p.size * 0.65}px`,
              background: `linear-gradient(135deg, ${p.color}, rgba(255,245,250,0.85))`,
              '--drift': `${p.drift}px`,
              animation: `paper-petal-fall ${p.dur}s linear ${p.delay}s infinite`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
