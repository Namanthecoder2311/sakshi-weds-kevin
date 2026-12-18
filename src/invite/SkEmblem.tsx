// The couple's SK logo as vector art: the full emblem, and a round gold-rimmed seal for the doors.
import { useId } from 'react';
import { SEAL_R, SK_COLORS, SK_LEAVES, SK_MONO, SK_SWIRLS, SK_VIEW, SK_WREATH } from './skLogo';

/** The logo exactly as designed: magenta monogram, white leaf wreath and swirls (transparent background). */
export function SkLogo({ className, swirls = true, sky = false }: { className?: string; swirls?: boolean; sky?: boolean }) {
  const id = useId();
  return (
    <svg viewBox={`0 0 ${SK_VIEW.w} ${SK_VIEW.h}`} className={className} role="img" aria-label="Sakshi and Kevin monogram">
      {sky && (
        <>
          <defs>
            <linearGradient id={`${id}s`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={SK_COLORS.skyTop} />
              <stop offset="1" stopColor={SK_COLORS.skyBottom} />
            </linearGradient>
          </defs>
          <rect width={SK_VIEW.w} height={SK_VIEW.h} fill={`url(#${id}s)`} />
        </>
      )}
      <path d={SK_LEAVES} fill={SK_COLORS.leaves} fillRule="evenodd" />
      {swirls && <path d={SK_SWIRLS} fill={SK_COLORS.leaves} fillRule="evenodd" />}
      <path d={SK_MONO} fill={SK_COLORS.mono} fillRule="evenodd" />
    </svg>
  );
}

const BEZEL = 40;

/**
 * The door seal: the SK logo on its own sky, set in a polished gold bezel.
 * `half` shows just the left or right half (each half rides on its own door).
 */
export function SkSeal({ className, half }: { className?: string; half?: 'left' | 'right' }) {
  const id = useId();
  const { cx, cy } = SK_WREATH;
  const R = SEAL_R + BEZEL;
  const box = `${cx - R} ${cy - R} ${R * 2} ${R * 2}`;
  // the bezel: a gently scalloped gold ring
  const n = 36;
  const scallop = Array.from({ length: n * 2 }, (_, i) => {
    const a = (i / (n * 2)) * Math.PI * 2;
    const r = i % 2 ? R - 7 : R;
    return `${cx + Math.cos(a) * r},${cy + Math.sin(a) * r}`;
  }).join(' ');
  return (
    <svg viewBox={box} className={className} role="img" aria-label="Sakshi and Kevin seal">
      <defs>
        <radialGradient id={`${id}g`} cx="34%" cy="28%" r="85%">
          <stop offset="0" stopColor="#fff4c8" />
          <stop offset="0.35" stopColor="#e9c35a" />
          <stop offset="0.75" stopColor="#b8861c" />
          <stop offset="1" stopColor="#7f5a0c" />
        </radialGradient>
        <linearGradient id={`${id}r`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7f5a0c" />
          <stop offset="0.5" stopColor="#fff0c0" />
          <stop offset="1" stopColor="#8a6420" />
        </linearGradient>
        <linearGradient id={`${id}s`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={SK_COLORS.skyTop} />
          <stop offset="1" stopColor={SK_COLORS.skyBottom} />
        </linearGradient>
        <radialGradient id={`${id}v`} cx="50%" cy="50%" r="50%">
          <stop offset="0.8" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#3a2a10" stopOpacity="0.28" />
        </radialGradient>
        <clipPath id={`${id}c`}>
          <circle cx={cx} cy={cy} r={SEAL_R} />
        </clipPath>
        {half && (
          <clipPath id={`${id}h`}>
            <rect x={half === 'left' ? cx - R - 2 : cx} y={cy - R - 2} width={R + 2} height={R * 2 + 4} />
          </clipPath>
        )}
      </defs>
      <g clipPath={half ? `url(#${id}h)` : undefined}>
        <polygon points={scallop} fill={`url(#${id}g)`} />
        <circle cx={cx} cy={cy} r={R - 16} fill="none" stroke={`url(#${id}r)`} strokeWidth="5" opacity="0.8" />
        <circle cx={cx} cy={cy} r={SEAL_R + 3} fill="#6b4a0c" opacity="0.55" />
        <circle cx={cx} cy={cy} r={SEAL_R} fill={`url(#${id}s)`} />
        <g clipPath={`url(#${id}c)`}>
          <path d={SK_LEAVES} fill={SK_COLORS.leaves} fillRule="evenodd" />
          <path d={SK_MONO} fill={SK_COLORS.mono} fillRule="evenodd" />
        </g>
        {/* soft inner shadow so the enamel sits inside the gold */}
        <circle cx={cx} cy={cy} r={SEAL_R} fill={`url(#${id}v)`} />
        <path
          d={`M${cx - SEAL_R * 0.78} ${cy - SEAL_R * 0.52} A${SEAL_R * 1.02} ${SEAL_R * 1.02} 0 0 1 ${cx + SEAL_R * 0.1} ${cy - SEAL_R * 0.99}`}
          stroke="#fff"
          strokeOpacity="0.35"
          strokeWidth="10"
          strokeLinecap="round"
          fill="none"
        />
      </g>
    </svg>
  );
}

/**
 * A light medallion for over the painting: the SK logo on its own soft sky, framed by
 * two fine gold rings (no heavy bezel), so it reads cleanly against clouds and palace.
 */
export function SkMedallion({ className }: { className?: string }) {
  const id = useId();
  const { cx, cy } = SK_WREATH;
  const R = SEAL_R + 22;
  return (
    <svg viewBox={`${cx - R} ${cy - R} ${R * 2} ${R * 2}`} className={className} role="img" aria-label="Sakshi and Kevin monogram">
      <defs>
        <linearGradient id={`${id}s`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#b9c4e6" />
          <stop offset="1" stopColor="#d3dcef" />
        </linearGradient>
        <linearGradient id={`${id}g`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f6dc8e" />
          <stop offset="0.45" stopColor="#b8862a" />
          <stop offset="0.7" stopColor="#f1d27e" />
          <stop offset="1" stopColor="#9a6c22" />
        </linearGradient>
        <radialGradient id={`${id}v`} cx="50%" cy="50%" r="50%">
          <stop offset="0.82" stopColor="#2a2350" stopOpacity="0" />
          <stop offset="1" stopColor="#2a2350" stopOpacity="0.16" />
        </radialGradient>
        <clipPath id={`${id}c`}>
          <circle cx={cx} cy={cy} r={SEAL_R} />
        </clipPath>
      </defs>
      <circle cx={cx} cy={cy} r={R - 3} fill="none" stroke={`url(#${id}g)`} strokeWidth="5" />
      <circle cx={cx} cy={cy} r={SEAL_R + 8} fill="none" stroke={`url(#${id}g)`} strokeWidth="9" />
      <circle cx={cx} cy={cy} r={SEAL_R} fill={`url(#${id}s)`} />
      <g clipPath={`url(#${id}c)`}>
        <path d={SK_LEAVES} fill={SK_COLORS.leaves} fillRule="evenodd" />
        <path d={SK_MONO} fill={SK_COLORS.mono} fillRule="evenodd" />
      </g>
      <circle cx={cx} cy={cy} r={SEAL_R} fill={`url(#${id}v)`} />
    </svg>
  );
}
