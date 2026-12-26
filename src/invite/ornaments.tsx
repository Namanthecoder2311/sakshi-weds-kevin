// Painterly & vector ornaments matching the Udaipur palace wedding invitation video:
// Kundan flower medallion, jewelry door clasp bars, twin scroll rods, ornate mandap canopy,
// delicate watercolor rose-and-parakeet corner vines, event line icons, sketched heart, and stamp.
import claspLeftSrc from '../assets/tara-veer/clasp-left.webp';
import claspRightSrc from '../assets/tara-veer/clasp-right.webp';
import cornerVineSrc from '../assets/tara-veer/corner-vine.webp';
import kundanClaspSrc from '../assets/tara-veer/kundan-clasp.webp';
import kundanLotusSrc from '../assets/tara-veer/kundan-lotus.webp';
import mandapCanopySrc from '../assets/tara-veer/mandap-canopy.webp';

export function GaneshMark({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 80 64"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {/* Crown */}
      <path d="M32 18 L36 10 L40 6 L44 10 L48 18 Z" />
      <circle cx="40" cy="4.2" r="1.7" fill="currentColor" stroke="none" />
      {/* Ears */}
      <path d="M27 21 C17 17 11 23 14 31 C16 37 22 39 27 35" />
      <path d="M53 21 C63 17 69 23 66 31 C64 37 58 39 53 35" />
      {/* Head & curved trunk */}
      <path d="M28 22 C28 16 52 16 52 22 C53 28 50 35 45 38 C42 40 39 46 41 51 C43 55 48 54 48 50 C48 47 45 46 44 48" />
      <path d="M34 38 C32 45 34 55 42 57" />
      {/* Tilak & eyes */}
      <path d="M40 20 V26" strokeWidth="1.5" />
      <path d="M33 27 Q35 25 37 27 M43 27 Q45 25 47 27" strokeWidth="1.4" />
    </svg>
  );
}

/** 3D Kundan & seed-pearl pink enamel lotus medallion with crimson cabochon ruby center. */
export function LotusMedallion({ className = '', size = 80 }: { className?: string; size?: number }) {
  return (
    <img
      src={kundanLotusSrc}
      alt=""
      width={size}
      height={size}
      draggable={false}
      style={{ width: size, height: size }}
      className={`select-none object-contain ${className}`}
      aria-hidden
    />
  );
}

/** Full unified Kundan peacock & filigree door clasp bar for closed state. */
export function ClaspFullBar({ className = '' }: { className?: string }) {
  return (
    <img
      src={kundanClaspSrc}
      alt=""
      draggable={false}
      className={`h-auto w-full select-none object-contain ${className}`}
      aria-hidden
    />
  );
}

/** Left or right half of the Kundan jewelry clasp bar attached to each hinged door. */
export function ClaspBar({ side, className = '' }: { side: 'left' | 'right'; className?: string }) {
  return (
    <img
      src={side === 'left' ? claspLeftSrc : claspRightSrc}
      alt=""
      draggable={false}
      className={`h-auto w-full select-none object-contain ${className}`}
      aria-hidden
    />
  );
}

/** Twin golden cylindrical scroll rod with turned gold finials and optional center kundan flower. */
export function ScrollRod({ className = '', withFlower = false }: { className?: string; withFlower?: boolean }) {
  return (
    <div className={`relative w-full ${className}`} aria-hidden>
      <svg viewBox="0 0 640 44" className="w-full overflow-visible drop-shadow-[0_6px_12px_rgba(80,55,20,0.28)]">
        <defs>
          <linearGradient id="rodGradTwin" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fff3c4" />
            <stop offset="28%" stopColor="#e5b04a" />
            <stop offset="72%" stopColor="#b0731b" />
            <stop offset="100%" stopColor="#77480a" />
          </linearGradient>
          <radialGradient id="knobGradTwin" cx="35%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#fff6d0" />
            <stop offset="45%" stopColor="#dfa43a" />
            <stop offset="100%" stopColor="#764709" />
          </radialGradient>
        </defs>
        {/* Twin golden scroll bars */}
        <rect x="26" y="10" width="588" height="10.5" rx="3" fill="url(#rodGradTwin)" stroke="#7a4c10" strokeWidth="1" />
        <rect x="26" y="23.5" width="588" height="10.5" rx="3" fill="url(#rodGradTwin)" stroke="#7a4c10" strokeWidth="1" />
        <rect x="34" y="12.5" width="572" height="2.4" rx="1.2" fill="#fff8da" opacity="0.72" />
        {/* Finials */}
        <rect x="22" y="8" width="8" height="28" rx="3" fill="url(#rodGradTwin)" stroke="#7a4c10" strokeWidth="1.1" />
        <circle cx="13" cy="22" r="10.5" fill="url(#knobGradTwin)" stroke="#7a4c10" strokeWidth="1.1" />
        <rect x="610" y="8" width="8" height="28" rx="3" fill="url(#rodGradTwin)" stroke="#7a4c10" strokeWidth="1.1" />
        <circle cx="627" cy="22" r="10.5" fill="url(#knobGradTwin)" stroke="#7a4c10" strokeWidth="1.1" />
      </svg>
      {withFlower && (
        <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <LotusMedallion size={52} className="drop-shadow-[0_4px_8px_rgba(70,30,15,0.38)]" />
        </div>
      )}
    </div>
  );
}

/** Delicate painted watercolor rose, olive-sage leaves & tiny parakeet corner sprig. */
export function FloralCorner({
  flipX = false,
  flipY = false,
  className = '',
}: {
  flipX?: boolean;
  flipY?: boolean;
  className?: string;
}) {
  const tx = flipX ? 'scaleX(-1)' : '';
  const ty = flipY ? 'scaleY(-1)' : '';
  const transform = [tx, ty].filter(Boolean).join(' ') || undefined;
  return (
    <img
      src={cornerVineSrc}
      alt=""
      draggable={false}
      style={transform ? { transform } : undefined}
      className={`h-auto select-none object-contain ${className}`}
      aria-hidden
    />
  );
}

/** Ornate Rajasthani Jharokha Mandap Pavilion Roof with painted pink/cream domes, parakeets & beaded toran. */
export function MandapCrown({ className = '' }: { className?: string }) {
  return (
    <img
      src={mandapCanopySrc}
      alt=""
      draggable={false}
      className={`h-auto w-full select-none object-contain drop-shadow-[0_8px_14px_rgba(8,40,46,0.28)] ${className}`}
      aria-hidden
    />
  );
}

/** Tiny monochrome line icons inside the opened celebration cards. */
export function EventIcon({
  type,
  className = 'w-7 h-7',
}: {
  type: 'mehndi' | 'sangeet' | 'haldi' | 'pheras';
  className?: string;
}) {
  if (type === 'mehndi') {
    return (
      <svg viewBox="0 0 36 36" className={className} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M18 30 V10 M18 10 C12 10 9 16 11 22 C13 26 18 27 18 27 C18 27 23 26 25 22 C27 16 24 10 18 10Z" />
        <path d="M12 18 L18 14 L24 18 M13 22 L18 19 L23 22" />
        <circle cx="18" cy="7" r="1.4" fill="currentColor" />
      </svg>
    );
  }
  if (type === 'sangeet') {
    return (
      <svg viewBox="0 0 40 32" className={className} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M13 6 C9 6 8 12 7 18 L5 22 H21 L19 18 C18 12 17 6 13 6Z" />
        <circle cx="13" cy="24" r="1.7" />
        <path d="M27 6 C23 6 22 12 21 18 L19 22 H35 L33 18 C32 12 31 6 27 6Z" />
        <circle cx="27" cy="24" r="1.7" />
        <path d="M13 6 V3 M27 6 V3 M10 3 H30" />
      </svg>
    );
  }
  if (type === 'haldi') {
    return (
      <svg viewBox="0 0 36 36" className={className} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M18 7 C22 13 22 20 18 25 C14 20 14 13 18 7Z" />
        <path d="M18 25 C12 24 8 19 9 12 C14 14 17 19 18 25Z" />
        <path d="M18 25 C24 24 28 19 27 12 C22 14 19 19 18 25Z" />
        <path d="M10 27 H26" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 36 36" className={className} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M18 5 C21 10 24 14 22 20 C20 23 16 23 14 20 C12 14 15 10 18 5Z" />
      <path d="M18 12 C19.5 15 20 18 18 20 C16 18 16.5 15 18 12Z" />
      <path d="M9 24 H27 L24 30 H12 Z" />
    </svg>
  );
}

/** Organic hand-sketched double-stroke charcoal/plum heart circling day 22 on the calendar. */
export function DrawnHeart({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 52" className={className} fill="none" aria-hidden>
      <path
        d="M30 45 C20 37 7 27 7 15.5 C7 8.5 13 4.5 19.5 5 C24.5 5.3 27.8 8.4 30 12 C32.3 8.2 35.8 5 41 5 C47.5 5 53 9 53 16 C53 27.5 39 37 30 45 Z"
        fill="rgba(235, 160, 185, 0.24)"
        stroke="#633240"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M31 43 C21 35.5 9.5 26 9.2 16 C9 10 14 6.8 19.8 7 C24.5 7.2 27.5 10 29.5 13"
        stroke="#7a2c44"
        strokeWidth="1.15"
        strokeLinecap="round"
        opacity="0.72"
      />
    </svg>
  );
}

/** Perforated pink Udaipur palace postage stamp matching the opened airmail RSVP card. */
export function PalaceStamp({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 68 78" className={className} aria-hidden>
      {/* Scalloped postage edge */}
      <rect x="3" y="3" width="62" height="72" rx="2" fill="#d94e7c" />
      <rect x="7" y="7" width="54" height="64" fill="#fbe8ef" stroke="#b93e69" strokeWidth="1" />
      {/* Mini chhatri pavilion silhouette */}
      <path d="M34 17 L34 21 M34 21 C24 23 20 29 20 35 H48 C48 29 44 23 34 21 Z" fill="#f3a6bf" stroke="#9e2152" strokeWidth="1.1" />
      <rect x="19" y="35" width="30" height="3" fill="#e67aa0" />
      <path d="M22 38 V52 M30 38 V52 M38 38 V52 M46 38 V52" stroke="#9e2152" strokeWidth="1.4" />
      <path d="M22 44 Q26 40 30 44 M38 44 Q42 40 46 44" fill="none" stroke="#9e2152" strokeWidth="1.1" />
      <path d="M16 53 H52" stroke="#9e2152" strokeWidth="1.2" />
      {/* Tiny water ripples */}
      <path d="M18 59 H50 M22 63 H46 M26 67 H42" stroke="#d94e7c" strokeWidth="1.1" opacity="0.65" />
    </svg>
  );
}
