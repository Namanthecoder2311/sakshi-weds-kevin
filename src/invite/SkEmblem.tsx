// The couple's SK logo as vector art: the full emblem, and a round gold-rimmed seal for the doors.
import { useId } from 'react';
import { useText } from './language';
import { SEAL, SEAL_R, SK_COLORS, SK_LEAVES, SK_MONO, SK_SWIRLS, SK_VIEW, SK_WREATH } from './skLogo';

/** The logo exactly as designed: magenta monogram, white leaf wreath and swirls (transparent background). */
export function SkLogo({ className, swirls = true, sky = false }: { className?: string; swirls?: boolean; sky?: boolean }) {
  const { UI } = useText();
  const id = useId();
  return (
    <svg viewBox={`0 0 ${SK_VIEW.w} ${SK_VIEW.h}`} className={className} role="img" aria-label={UI.aria.logo}>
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

const BEZEL = 34;
const about = (scale: number) => `translate(${SK_WREATH.cx} ${SK_WREATH.cy}) scale(${scale}) translate(${-SK_WREATH.cx} ${-SK_WREATH.cy})`;

/** The enamel of the seal: maroon monogram on light gold, the logo's leaves in gold on a maroon band. */
function Enamel({ id }: { id: string }) {
  const { cx, cy } = SK_WREATH;
  const C = SEAL.colors;
  return (
    <>
      <defs>
        <radialGradient id={`${id}iv`} cx="50%" cy="38%" r="62%">
          <stop offset="0" stopColor={C.heartTop} />
          <stop offset="1" stopColor={C.heartBottom} />
        </radialGradient>
        <clipPath id={`${id}t`}>
          <rect x={cx} y={cy} width="400" height="400" />
        </clipPath>
      </defs>
      <circle cx={cx} cy={cy} r={SEAL.r} fill={C.band} />
      <path d={SK_LEAVES} fill={C.leaf} fillRule="evenodd" transform={about(SEAL.leafScale)} />
      <circle cx={cx} cy={cy} r={SEAL.heart + 7} fill={C.rim} />
      <circle cx={cx} cy={cy} r={SEAL.heart} fill={`url(#${id}iv)`} />
      <g transform={about(SEAL.monoScale)}>
        {/* a light-gold edge keeps the S's long tail clear where it crosses the band */}
        <path d={SK_MONO} fill="none" stroke={C.heartBottom} strokeWidth="11" strokeLinejoin="round" clipPath={`url(#${id}t)`} />
        <path d={SK_MONO} fill={C.mono} fillRule="evenodd" />
      </g>
    </>
  );
}

/**
 * The door seal: the jewelled SK enamel set in a beaded gold bezel.
 * `half` shows just the left or right half (each half rides on its own door).
 */
export function SkSeal({ className, half }: { className?: string; half?: 'left' | 'right' }) {
  const { UI } = useText();
  const id = useId();
  const { cx, cy } = SK_WREATH;
  const R = SEAL.r + BEZEL;
  const beads = 60;
  return (
    <svg viewBox={`${cx - R} ${cy - R} ${R * 2} ${R * 2}`} className={className} role="img" aria-label={UI.aria.seal}>
      <defs>
        <radialGradient id={`${id}g`} cx="34%" cy="28%" r="85%">
          <stop offset="0" stopColor="#fff4c8" />
          <stop offset="0.35" stopColor="#e9c35a" />
          <stop offset="0.75" stopColor="#b8861c" />
          <stop offset="1" stopColor="#7f5a0c" />
        </radialGradient>
        {half && (
          <clipPath id={`${id}h`}>
            <rect x={half === 'left' ? cx - R - 2 : cx} y={cy - R - 2} width={R + 2} height={R * 2 + 4} />
          </clipPath>
        )}
      </defs>
      <g clipPath={half ? `url(#${id}h)` : undefined}>
        <circle cx={cx} cy={cy} r={R} fill={`url(#${id}g)`} />
        {Array.from({ length: beads }, (_, i) => {
          const a = (i / beads) * Math.PI * 2;
          return <circle key={i} cx={cx + Math.cos(a) * (R - BEZEL / 2)} cy={cy + Math.sin(a) * (R - BEZEL / 2)} r="9" fill="#ffe9a8" stroke="#8a6115" strokeWidth="2" />;
        })}
        <Enamel id={id} />
      </g>
    </svg>
  );
}

/**
 * A light medallion for over the painting: the SK logo on its own soft sky, framed by
 * two fine gold rings (no heavy bezel), so it reads cleanly against clouds and palace.
 */
export function SkMedallion({ className }: { className?: string }) {
  const { UI } = useText();
  const id = useId();
  const { cx, cy } = SK_WREATH;
  const R = SEAL_R + 22;
  return (
    <svg viewBox={`${cx - R} ${cy - R} ${R * 2} ${R * 2}`} className={className} role="img" aria-label={UI.aria.logo}>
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
