// Crisp vector ornaments matching the Rajasthani palace & floral invitation video:
// Ganesh emblem, jeweled pink-gem lotus clasp, scroll rods, jharokha mandap crown,
// floral vine corners, event icons, hand-drawn calendar heart, and postage stamp.

export function GaneshMark({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 64" className={className} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {/* Crown */}
      <path d="M32 18 L36 10 L40 6 L44 10 L48 18 Z" />
      <circle cx="40" cy="4.5" r="1.8" fill="currentColor" stroke="none" />
      {/* Ears */}
      <path d="M27 21 C17 17 11 23 14 31 C16 37 22 39 27 35" />
      <path d="M53 21 C63 17 69 23 66 31 C64 37 58 39 53 35" />
      {/* Head & curved trunk */}
      <path d="M28 22 C28 16 52 16 52 22 C53 28 50 35 45 38 C42 40 39 46 41 51 C43 55 48 54 48 50 C48 47 45 46 44 48" />
      <path d="M34 38 C32 45 34 55 42 57" />
      {/* Tilak & eyes */}
      <path d="M40 20 V26" strokeWidth="1.6" />
      <path d="M33 27 Q35 25 37 27 M43 27 Q45 25 47 27" strokeWidth="1.5" />
    </svg>
  );
}

/** Ornate jewelled lotus flower medallion (pink petals, ruby center, antique gold filigree). */
export function LotusMedallion({ className = '', size = 80 }: { className?: string; size?: number }) {
  const petals = Array.from({ length: 8 }, (_, i) => i * 45);
  return (
    <svg viewBox="0 0 120 120" width={size} height={size} className={className} aria-hidden>
      <defs>
        <radialGradient id="rubyGem" cx="40%" cy="35%" r="60%">
          <stop offset="0%" stopColor="#ff5f88" />
          <stop offset="45%" stopColor="#c4123d" />
          <stop offset="100%" stopColor="#6a051d" />
        </radialGradient>
        <linearGradient id="petalPink" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffd7e6" />
          <stop offset="55%" stopColor="#ef8bb0" />
          <stop offset="100%" stopColor="#c84c7b" />
        </linearGradient>
        <linearGradient id="antiqueGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff0b6" />
          <stop offset="35%" stopColor="#e2aa44" />
          <stop offset="75%" stopColor="#b0751b" />
          <stop offset="100%" stopColor="#774b0c" />
        </linearGradient>
      </defs>
      {/* Outer gold bead halo */}
      <circle cx="60" cy="60" r="54" fill="url(#antiqueGold)" stroke="#7b4f10" strokeWidth="1.5" opacity="0.22" />
      {petals.map((a) => (
        <g key={a} transform={`translate(60 60) rotate(${a})`}>
          {/* Outer gold filigree tip */}
          <path d="M0 -54 C9 -42 9 -30 0 -22 C-9 -30 -9 -42 0 -54Z" fill="url(#antiqueGold)" stroke="#7d4f12" strokeWidth="1.2" />
          {/* Pink enamel lotus petal */}
          <path d="M0 -46 C7 -36 7 -24 0 -17 C-7 -24 -7 -36 0 -46Z" fill="url(#petalPink)" stroke="#a35e18" strokeWidth="1.2" />
          {/* Small pearl bead */}
          <circle cx="0" cy="-49" r="2.2" fill="#fff7e2" stroke="#8a5a14" strokeWidth="0.6" />
        </g>
      ))}
      {/* Inner gold bezel & pearl ring */}
      <circle cx="60" cy="60" r="21" fill="url(#antiqueGold)" stroke="#6f430b" strokeWidth="1.5" />
      {Array.from({ length: 12 }, (_, i) => {
        const rad = (i * 30 * Math.PI) / 180;
        return <circle key={i} cx={60 + 17.5 * Math.cos(rad)} cy={60 + 17.5 * Math.sin(rad)} r="1.8" fill="#fff7e5" />;
      })}
      {/* Center ruby cabochon */}
      <circle cx="60" cy="60" r="12.5" fill="url(#rubyGem)" stroke="#8b5912" strokeWidth="1.8" />
      <ellipse cx="56" cy="55.5" rx="4" ry="2.2" transform="rotate(-30 56 55.5)" fill="rgba(255,255,255,0.55)" />
    </svg>
  );
}

/** Left & right ornate peacock-and-filigree golden clasp bars that sit on the doors. */
export function ClaspBar({ side, className = '' }: { side: 'left' | 'right'; className?: string }) {
  return (
    <svg
      viewBox="0 0 180 80"
      className={`${side === 'right' ? '-scale-x-100' : ''} ${className}`}
      aria-hidden
    >
      <defs>
        <linearGradient id="claspGold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff0b6" />
          <stop offset="40%" stopColor="#dfa43b" />
          <stop offset="80%" stopColor="#9f6514" />
          <stop offset="100%" stopColor="#6f4109" />
        </linearGradient>
      </defs>
      {/* Horizontal engraved bolt rod */}
      <rect x="14" y="35" width="166" height="10" rx="5" fill="url(#claspGold)" stroke="#6f4109" strokeWidth="1.4" />
      <rect x="28" y="38" width="140" height="3.2" rx="1.5" fill="#fff4c8" opacity="0.7" />
      {/* End finial */}
      <circle cx="14" cy="40" r="8" fill="url(#claspGold)" stroke="#6f4109" strokeWidth="1.4" />
      <path d="M2 40 L9 34 V46 Z" fill="url(#claspGold)" stroke="#6f4109" strokeWidth="1.1" />
      {/* Vertical bracket collar */}
      <rect x="26" y="21" width="9" height="38" rx="4" fill="url(#claspGold)" stroke="#6f4109" strokeWidth="1.3" />
      {/* Filigree crest & peacock curves */}
      <path
        d="M36 35 C52 18 76 16 96 26 C108 16 124 10 132 18 C136 22 132 30 144 35 Z"
        fill="url(#claspGold)"
        stroke="#6f4109"
        strokeWidth="1.4"
      />
      <path
        d="M36 45 C54 62 82 64 110 52 C126 58 142 54 156 45 Z"
        fill="url(#claspGold)"
        stroke="#6f4109"
        strokeWidth="1.4"
      />
      {/* Tiny ruby accents */}
      <circle cx="62" cy="30" r="2.6" fill="#c4123d" />
      <circle cx="84" cy="27" r="3" fill="#c4123d" />
      <circle cx="116" cy="24" r="2.4" fill="#c4123d" />
      <circle cx="72" cy="51" r="2.8" fill="#c4123d" />
      <circle cx="102" cy="50" r="2.5" fill="#c4123d" />
    </svg>
  );
}

/** Golden scroll rod with turned wooden-gold finials. */
export function ScrollRod({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 640 44" className={`w-full overflow-visible drop-shadow-[0_6px_10px_rgba(80,55,20,0.28)] ${className}`} aria-hidden>
      <defs>
        <linearGradient id="rodGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff0b6" />
          <stop offset="28%" stopColor="#e5b04a" />
          <stop offset="68%" stopColor="#b0731b" />
          <stop offset="100%" stopColor="#77480a" />
        </linearGradient>
        <radialGradient id="knobGrad" cx="35%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#fff4c4" />
          <stop offset="45%" stopColor="#dfa43a" />
          <stop offset="100%" stopColor="#764709" />
        </radialGradient>
      </defs>
      <rect x="28" y="14" width="584" height="16" rx="4" fill="url(#rodGrad)" stroke="#7a4c10" strokeWidth="1.2" />
      <rect x="34" y="17" width="572" height="3.5" rx="1.7" fill="#fff8d6" opacity="0.72" />
      {/* Left finial */}
      <rect x="24" y="10" width="8" height="24" rx="2.5" fill="url(#rodGrad)" stroke="#7a4c10" strokeWidth="1.2" />
      <circle cx="15" cy="22" r="13" fill="url(#knobGrad)" stroke="#7a4c10" strokeWidth="1.2" />
      {/* Right finial */}
      <rect x="608" y="10" width="8" height="24" rx="2.5" fill="url(#rodGrad)" stroke="#7a4c10" strokeWidth="1.2" />
      <circle cx="625" cy="22" r="13" fill="url(#knobGrad)" stroke="#7a4c10" strokeWidth="1.2" />
    </svg>
  );
}

/** Delicate painted rose, leaves & green parakeet corner sprig. */
export function FloralCorner({ flipX = false, flipY = false, className = '' }: { flipX?: boolean; flipY?: boolean; className?: string }) {
  const tx = flipX ? 'scale(-1,1)' : '';
  const ty = flipY ? 'scale(1,-1)' : '';
  const transform = [tx, ty].filter(Boolean).join(' ') || undefined;
  return (
    <svg viewBox="0 0 140 140" className={className} style={transform ? { transform } : undefined} aria-hidden>
      {/* Curving gold-olive vine */}
      <path d="M12 122 C16 74 34 36 116 14" fill="none" stroke="#859a54" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M26 78 C46 72 64 56 76 38" fill="none" stroke="#859a54" strokeWidth="1.6" strokeLinecap="round" />
      {/* Leaves */}
      {[
        [18, 96, -35], [28, 72, -10], [42, 54, 15], [64, 34, 40], [88, 22, 65],
        [40, 82, 50], [58, 62, 70], [96, 36, 105],
      ].map(([x, y, a], i) => (
        <path
          key={i}
          d="M0 0 C6 -8 5 -18 0 -24 C-5 -18 -6 -8 0 0Z"
          transform={`translate(${x} ${y}) rotate(${a})`}
          fill={i % 2 ? '#78a048' : '#96b863'}
          stroke="#4e6c2c"
          strokeWidth="0.8"
        />
      ))}
      {/* Green Parakeet */}
      <g transform="translate(36 42) rotate(-25)">
        <ellipse cx="0" cy="0" rx="10" ry="18" fill="#70b93d" stroke="#3c731c" strokeWidth="1" />
        <path d="M-4 14 L-12 36 L-2 18 Z" fill="#4f9926" />
        <circle cx="2" cy="-16" r="7.5" fill="#7cc544" stroke="#3c731c" strokeWidth="0.9" />
        <path d="M8 -18 C14 -17 15 -12 9 -11 Z" fill="#de3d3d" />
        <circle cx="4" cy="-17" r="1.4" fill="#1c2210" />
        <path d="M-4 -10 Q2 -7 8 -10" fill="none" stroke="#c82848" strokeWidth="1.5" />
      </g>
      {/* Roses */}
      {[
        [24, 52, 13], [58, 22, 11], [22, 92, 9],
      ].map(([cx, cy, r], i) => (
        <g key={i} transform={`translate(${cx} ${cy})`}>
          <circle r={r} fill="#df3d6e" stroke="#991a42" strokeWidth="1" />
          <circle r={r * 0.72} fill="#f47298" />
          <circle r={r * 0.44} fill="#c41e52" />
          <circle cx={-r * 0.15} cy={-r * 0.15} r={r * 0.2} fill="#ffbad0" />
        </g>
      ))}
    </svg>
  );
}

/** Ornate Rajasthani Jharokha Mandap Pavilion Roof with pink striped dome, two cream domes, parakeets & toran fringe. */
export function MandapCrown({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 560 155" className={`w-full overflow-visible drop-shadow-[0_10px_18px_rgba(12,48,54,0.3)] ${className}`} aria-hidden>
      <defs>
        <linearGradient id="domePink" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ff92b0" />
          <stop offset="55%" stopColor="#e24372" />
          <stop offset="100%" stopColor="#9c1840" />
        </linearGradient>
        <linearGradient id="domeCream" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fffef8" />
          <stop offset="65%" stopColor="#f4e6cf" />
          <stop offset="100%" stopColor="#d8ba93" />
        </linearGradient>
        <linearGradient id="chhatriGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff1ba" />
          <stop offset="45%" stopColor="#dfa43a" />
          <stop offset="100%" stopColor="#915c10" />
        </linearGradient>
      </defs>

      {/* Left & Right small parakeets */}
      {[0, 1].map((side) => (
        <g key={side} transform={side ? 'translate(560 0) scale(-1 1)' : undefined}>
          <g transform="translate(178 68) rotate(-18)">
            <ellipse cx="0" cy="0" rx="8" ry="15" fill="#6bb936" stroke="#366b18" strokeWidth="1" />
            <path d="M-3 12 L-14 34 L1 16 Z" fill="#4f9926" />
            <circle cx="3" cy="-14" r="6" fill="#7ec944" />
            <path d="M8 -15 C13 -14 13 -10 8 -9 Z" fill="#de3d3d" />
            <circle cx="4" cy="-15" r="1.2" fill="#18200c" />
          </g>
        </g>
      ))}

      {/* Side cream domes */}
      {[108, 452].map((cx) => (
        <g key={cx}>
          {/* Kalash spire */}
          <path d={`M${cx} 42 V58`} stroke="#915c10" strokeWidth="2.5" />
          <circle cx={cx} cy="52" r="4.5" fill="url(#chhatriGold)" stroke="#7a4c0e" strokeWidth="1" />
          <circle cx={cx} cy="44" r="2.5" fill="url(#chhatriGold)" />
          {/* Onion dome */}
          <path
            d={`M${cx} 57 C${cx + 34} 64 ${cx + 48} 82 ${cx + 46} 102 H${cx - 46} C${cx - 48} 82 ${cx - 34} 64 ${cx} 57 Z`}
            fill="url(#domeCream)"
            stroke="#c28e34"
            strokeWidth="1.8"
          />
          {[-20, 0, 20].map((dx) => (
            <path key={dx} d={`M${cx} 58 Q${cx + dx * 1.15} 80 ${cx + dx} 102`} fill="none" stroke="#d8ad66" strokeWidth="1.2" opacity="0.7" />
          ))}
        </g>
      ))}

      {/* Central grand pink-striped lotus dome */}
      <g>
        <path d="M280 6 V32" stroke="#915c10" strokeWidth="3" />
        <circle cx="280" cy="24" r="6" fill="url(#chhatriGold)" stroke="#7a4c0e" strokeWidth="1.2" />
        <circle cx="280" cy="14" r="3.5" fill="url(#chhatriGold)" />
        <path
          d="M280 30 C338 40 368 68 364 102 H196 C192 68 222 40 280 30 Z"
          fill="url(#domePink)"
          stroke="#a46a18"
          strokeWidth="2"
        />
        {[-52, -26, 0, 26, 52].map((dx) => (
          <path key={dx} d={`M280 31 Q${280 + dx * 1.2} 66 ${280 + dx} 102`} fill="none" stroke="#ffcee0" strokeWidth="1.5" opacity="0.6" />
        ))}
        {/* Gold lotus petal collar */}
        <path d="M250 38 Q280 48 310 38 Q295 30 280 28 Q265 30 250 38 Z" fill="url(#chhatriGold)" stroke="#7a4c0e" strokeWidth="1.2" />
      </g>

      {/* Ornate horizontal palace cornice & scalloped pink-gold toran fringe */}
      <rect x="24" y="100" width="512" height="12" rx="4" fill="url(#chhatriGold)" stroke="#7a4c0e" strokeWidth="1.5" />
      <rect x="12" y="109" width="536" height="8" rx="3" fill="#fff6db" stroke="#b98224" strokeWidth="1.3" />
      {/* Scalloped velvet toran arches along the eaves */}
      {Array.from({ length: 12 }, (_, i) => {
        const x0 = 44 + i * 39.3;
        const x1 = x0 + 39.3;
        const xm = (x0 + x1) / 2;
        return (
          <g key={i}>
            <path
              d={`M${x0} 117 Q${xm} 142 ${x1} 117 Z`}
              fill="#d22255"
              stroke="#f4ca68"
              strokeWidth="2.2"
            />
            <circle cx={xm} cy="133" r="2.2" fill="#ffeaa2" />
            <circle cx={x0} cy="122" r="1.8" fill="#ffeaa2" />
          </g>
        );
      })}
    </svg>
  );
}

/** Tiny monochrome line icons inside the opened celebration cards. */
export function EventIcon({ type, className = 'w-7 h-7' }: { type: 'mehndi' | 'sangeet' | 'haldi' | 'pheras'; className?: string }) {
  if (type === 'mehndi') {
    return (
      <svg viewBox="0 0 36 36" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M18 30 V10 M18 10 C12 10 9 16 11 22 C13 26 18 27 18 27 C18 27 23 26 25 22 C27 16 24 10 18 10Z" />
        <path d="M12 18 L18 14 L24 18 M13 22 L18 19 L23 22" />
        <circle cx="18" cy="7" r="1.5" fill="currentColor" />
      </svg>
    );
  }
  if (type === 'sangeet') {
    return (
      <svg viewBox="0 0 40 32" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M13 6 C9 6 8 12 7 18 L5 22 H21 L19 18 C18 12 17 6 13 6Z" />
        <circle cx="13" cy="24" r="1.8" />
        <path d="M27 6 C23 6 22 12 21 18 L19 22 H35 L33 18 C32 12 31 6 27 6Z" />
        <circle cx="27" cy="24" r="1.8" />
        <path d="M13 6 V3 M27 6 V3 M10 3 H30" />
      </svg>
    );
  }
  if (type === 'haldi') {
    return (
      <svg viewBox="0 0 36 36" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M18 7 C22 13 22 20 18 25 C14 20 14 13 18 7Z" />
        <path d="M18 25 C12 24 8 19 9 12 C14 14 17 19 18 25Z" />
        <path d="M18 25 C24 24 28 19 27 12 C22 14 19 19 18 25Z" />
        <path d="M10 27 H26" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 36 36" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M18 5 C21 10 24 14 22 20 C20 23 16 23 14 20 C12 14 15 10 18 5Z" />
      <path d="M18 12 C19.5 15 20 18 18 20 C16 18 16.5 15 18 12Z" />
      <path d="M9 24 H27 L24 30 H12 Z" />
    </svg>
  );
}

/** Blush-pink hand-drawn heart circling day 22 on the calendar. */
export function DrawnHeart({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 54 48" className={className} fill="none" aria-hidden>
      <path
        d="M27 42 C18 35 6 26 6 15 C6 8 12 4 18 4 C22.5 4 25.5 7 27 10.5 C28.5 7 31.5 4 36 4 C42 4 48 8 48 15 C48 26 36 35 27 42 Z"
        fill="rgba(232, 134, 168, 0.22)"
        stroke="#8d294d"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M26.5 40 C17 33 8 24 8.5 15.5 C9 9.5 14 6 18.5 6"
        stroke="#d8688e"
        strokeWidth="1.1"
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  );
}

/** Tiny perforated pink palace postage stamp for the RSVP letter card. */
export function PalaceStamp({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 56" className={className} aria-hidden>
      <rect x="2" y="2" width="60" height="52" rx="2" fill="#f7b7cd" stroke="#fff" strokeWidth="2.5" strokeDasharray="3 3" />
      <rect x="7" y="7" width="50" height="42" fill="#fbe0ea" stroke="#b93e69" strokeWidth="1" />
      {/* Mini palace silhouette */}
      <path d="M16 42 V28 H22 V23 L26 20 L30 23 V28 H34 V22 L38 18 L42 22 V28 H48 V42 Z" fill="#d9678f" />
      <path d="M27 42 V33 C27 30 37 30 37 33 V42 Z" fill="#fff4f7" />
    </svg>
  );
}
