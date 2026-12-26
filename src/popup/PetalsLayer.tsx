// Small magenta and gold petals drifting over the whole invitation.
const COLORS = ['#c0508f', '#b23c80', '#dcae4e', '#c86aa0'];

export function PetalsLayer({ count = 14 }: { count?: number }) {
  return (
    <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden" aria-hidden>
      {Array.from({ length: count }, (_, i) => {
        const size = 9 + (i % 3) * 2;
        const dur = 10 + (i % 5) * 1.8;
        return (
          <svg
            key={i}
            viewBox="0 0 10 16"
            className="petal absolute top-0"
            style={
              {
                left: `${(i * 37 + 6) % 97}%`,
                width: size * 0.72,
                height: size * 1.15,
                '--drift': `${(i % 2 ? 1 : -1) * (20 + (i % 4) * 14)}px`,
                animationDuration: `${dur}s`,
                animationDelay: `${-((i * 2.3) % dur)}s`,
              } as React.CSSProperties
            }
          >
            <path d="M5 0 C10 5 10 11 5 16 C0 11 0 5 5 0Z" fill={COLORS[i % 4]} opacity="0.82" />
            <path d="M5 2 V14" stroke="#fff" strokeWidth="0.5" opacity="0.4" />
          </svg>
        );
      })}
    </div>
  );
}
