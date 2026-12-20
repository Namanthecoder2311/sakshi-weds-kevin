// The first screen and the flight behind it: the arch dissolves, the clouds part, the view climbs past the
// peaks into a starry sky, and the names rise from behind the mountain.
import { motion } from 'framer-motion';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { art } from './art';
import { Bell, Damru, GateArch, Mountains } from './drawn';
import { celebrateGateEnter, DiyaGlow, Tilt3D } from './effects';
import { GUEST } from './guest';
import { digits, useText, type Lang } from './language';

const EASE = [0.45, 0, 0.3, 1] as const;

/** Seconds after the tap. */
const FLIGHT = { gate: 1.9, climb: 2, climbFor: 3, gone: 4.5, end: 5.6 };

const PETALS = Array.from({ length: 24 }, (_, i) => ({
  left: 14 + ((i * 37) % 72),
  top: 24 + ((i * 23) % 52),
  x: (i % 2 ? 1 : -1) * (140 + ((i * 61) % 300)),
  y: -200 + ((i * 79) % 480),
  turn: (i % 2 ? 1 : -1) * (260 + i * 28),
  rx: 180 + (i % 4) * 90,
  ry: 140 + (i % 5) * 80,
  color: ['#d8315f', '#e86a92', '#f7b2c9', '#fff4f8'][i % 4],
}));

const PUFFS = [
  { x: -24, y: 6, s: 66 },
  { x: 22, y: -8, s: 60 },
  { x: -4, y: 20, s: 74 },
  { x: 32, y: 24, s: 58 },
  { x: -36, y: 28, s: 58 },
  { x: 4, y: -22, s: 54 },
  { x: -16, y: -16, s: 50 },
  { x: 18, y: 12, s: 64 },
];

function Gate() {
  const [wide, tall] = [art('gate'), art('gate-tall')];
  if (!wide && !tall)
    return (
      <>
        <Mountains seed={2} align="YMin" className="absolute inset-0 h-full w-full" />
        <span className="moon absolute top-[8%] right-[12%] h-12 w-12 sm:h-16 sm:w-16" aria-hidden />
      </>
    );
  return (
    <picture>
      {tall && <source media="(orientation: portrait)" srcSet={tall} />}
      <img src={wide ?? tall} alt="" className="absolute inset-0 h-full w-full object-cover" />
    </picture>
  );
}

/** `onEnter` runs on the tap itself (so the song may start), `onSky` when the names may rise, `onArrive` when the page may be scrolled. */
export function Opening({ lang, onLang, onEnter, onSky, onArrive }: { lang: Lang; onLang: (l: Lang) => void; onEnter: () => void; onSky: () => void; onArrive: () => void }) {
  const { NAMES, UI, WEDDING_DATE } = useText();
  const [away, setAway] = useState(false);
  const [gone, setGone] = useState(false);
  const steps = useRef({ onSky, onArrive });
  useEffect(() => {
    steps.current = { onSky, onArrive };
  }, [onSky, onArrive]);
  const peaks = art('peaks');

  useLayoutEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  useEffect(() => {
    if (!away) return;
    const sky = window.setTimeout(() => steps.current.onSky(), FLIGHT.gone * 1000);
    const end = window.setTimeout(() => {
      document.body.style.overflow = '';
      setGone(true);
      steps.current.onArrive();
    }, FLIGHT.end * 1000);
    return () => {
      clearTimeout(sky);
      clearTimeout(end);
    };
  }, [away]);

  if (gone) return null;
  const enter = () => {
    if (away) return;
    navigator.vibrate?.(24);
    celebrateGateEnter();
    setAway(true);
    onEnter();
  };

  return (
    <motion.div className="fixed inset-0 z-50 overflow-hidden" animate={{ opacity: away ? 0 : 1 }} transition={{ duration: 0.9, delay: away ? FLIGHT.gone : 0 }}>
      {/* the climb: a tall picture that slides down past the view */}
      <motion.div
        className="sky-climb absolute inset-x-0 bottom-0 h-[230svh]"
        initial={{ y: '0%', scale: 1.1 }}
        animate={away ? { y: '56%', scale: 1 } : undefined}
        transition={{ y: { duration: FLIGHT.climbFor, delay: FLIGHT.climb, ease: EASE }, scale: { duration: 2.4, ease: 'easeOut' } }}
        style={{ transformOrigin: '50% 85%' }}
      >
        <div className="stars absolute inset-x-0 top-0 h-1/2" />
        {peaks ? <img src={peaks} alt="" className="absolute inset-0 h-full w-full object-cover object-bottom" /> : <Mountains seed={4} align="YMin" className="absolute inset-x-0 bottom-0 h-[100svh] w-full" />}
      </motion.div>

      {/* the gate */}
      <motion.div
        className="sky-dawn absolute inset-0"
        animate={away ? { opacity: 0, scale: 1.35 } : undefined}
        transition={{ opacity: { duration: 1.1, delay: FLIGHT.gate - 1.1 }, scale: { duration: FLIGHT.gate + 0.3, ease: 'easeIn' } }}
      >
        <Gate />
        <DiyaGlow className="bottom-[16%] left-[21%] h-14 w-14 sm:bottom-[17%] sm:left-[37%] sm:h-16 sm:w-16" />
      </motion.div>

      {/* the clouds that part */}
      {away &&
        PUFFS.map((p, i) => (
          <motion.span
            key={i}
            className="puff pointer-events-none absolute top-1/2 left-1/2 rounded-full"
            style={{ width: `${p.s}vmax`, height: `${p.s * 0.62}vmax`, marginLeft: `${-p.s / 2}vmax`, marginTop: `${-p.s * 0.31}vmax` }}
            initial={{ opacity: 0, scale: 0.15, x: `${p.x * 0.2}vw`, y: `${p.y * 0.2}vh` }}
            animate={{ opacity: [0, 0.95, 0.8, 0], scale: [0.15, 0.8, 1.2, 1.8], x: `${p.x * 2}vw`, y: `${p.y * 1.4}vh` }}
            transition={{ duration: 2.5, delay: 0.3 + i * 0.05, ease: 'easeOut' }}
          />
        ))}
      {away &&
        PETALS.map((p, i) => (
          <motion.svg
            key={i}
            viewBox="0 0 12 16"
            className="pointer-events-none absolute w-3 sm:w-4"
            style={{ left: `${p.left}%`, top: `${p.top}%`, transformPerspective: 600 }}
            initial={{ opacity: 0, scale: 0.4 }}
            animate={{ opacity: [0, 1, 1, 0], scale: 1.35, x: p.x, y: p.y, rotate: p.turn, rotateX: p.rx, rotateY: p.ry }}
            transition={{ duration: 2.9, delay: 0.25 + (i % 6) * 0.07, ease: 'easeOut' }}
          >
            <path d="M6 0 C12 5 11 12 6 16 C1 12 0 5 6 0Z" fill={p.color} />
          </motion.svg>
        ))}

      {/* the arch with the names (3D interactive tilt + portal fly-through on tap) */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        style={{ transformPerspective: 1200 }}
        animate={away ? { opacity: 0, scale: 1.42, rotateX: 12 } : undefined}
        transition={{ duration: 1.15, delay: 0.4, ease: 'easeIn' }}
      >
        <Tilt3D maxTilt={5} glare={false} className="gate-arch relative h-[min(92svh,700px)] w-[min(92vw,430px)]">
          <GateArch className="absolute inset-0 h-full w-full" />
          <Bell className="bell-swing absolute top-[43cqw] left-[4.5%] w-5 sm:w-6" string={58} />
          <Bell className="bell-swing absolute top-[39.5cqw] left-[12.5%] w-4 sm:w-5" string={34} />
          <Bell className="bell-swing absolute top-[43cqw] right-[4.5%] w-5 sm:w-6" string={58} />
          <Bell className="bell-swing absolute top-[39.5cqw] right-[12.5%] w-4 sm:w-5" string={34} />
          <motion.div
            className="relative flex h-full flex-col items-center px-[10%] pt-[19%] pb-[4%] text-center"
            animate={away ? { opacity: 0 } : undefined}
            transition={{ duration: 0.5 }}
          >
            <Damru className="w-[clamp(2.4rem,6.5svh,3.5rem)]" />
            <h1 className="mt-[1.4svh] font-serif text-[clamp(2rem,6svh,3.2rem)] leading-[1.15] font-medium text-[#8c1c3f] italic">
              <span className="block">{NAMES.first}</span>
              <span className="my-[0.4svh] block text-[0.52em] font-normal text-[#6f6267]">{UI.weds}</span>
              <span className="block">{NAMES.second}</span>
            </h1>
            <span className="mt-[1.6svh] h-px w-1/2 bg-[#d8c9bd]" aria-hidden />
            <p className="gate-date mt-[1.2svh] font-serif leading-snug text-[#62555b]">
              <span className="block text-[0.95rem]">{UI.dateLabel}</span>
              <span className="block text-[1.6rem]">{digits(WEDDING_DATE.day, UI)}</span>
              <span className="block text-[1.1rem]">
                {WEDDING_DATE.month}
                {UI.monthComma} {digits(WEDDING_DATE.year, UI)}
              </span>
            </p>
            {GUEST && (
              <p className="mt-[1.2svh] font-serif text-[0.95rem] leading-snug text-[#62555b]">
                {UI.speciallyFor} <b className="block text-[1.1rem] font-semibold text-[#8c1c3f]">{GUEST}</b>
              </p>
            )}
            <div className="gate-buttons mt-auto flex flex-col items-center gap-[1.6svh] pt-2">
              <div className="flex rounded-full bg-white/80 p-1 font-sans text-[0.95rem] shadow-[0_6px_18px_-8px_rgba(90,50,110,0.5)] ring-1 ring-[#e3cf9d]">
                {(['en', 'gu'] as const).map((l) => (
                  <button
                    key={l}
                    lang={l}
                    onClick={() => onLang(l)}
                    aria-pressed={l === lang}
                    className={`min-h-9 rounded-full px-4 transition-colors ${l === lang ? 'bg-[#8c1c3f] text-white' : 'text-[#6d4a56]'}`}
                  >
                    {l === 'en' ? 'English' : 'ગુજરાતી'}
                  </button>
                ))}
              </div>
              <button
                onClick={enter}
                className="enter-button gold-shimmer min-h-12 rounded-full bg-[linear-gradient(180deg,#c8202f,#8d0f20)] px-8 font-body text-[1.15rem] font-semibold whitespace-nowrap text-[#fff4da] shadow-[0_12px_24px_-10px_rgba(120,10,30,0.85)] ring-2 ring-[#e8c470]"
              >
                <span className="mr-2 text-[0.7em] text-[#f3d488]" aria-hidden>
                  ✦
                </span>
                {UI.enter}
                <span className="ml-2 text-[0.7em] text-[#f3d488]" aria-hidden>
                  ✦
                </span>
              </button>
            </div>
          </motion.div>
        </Tilt3D>
      </motion.div>
    </motion.div>
  );
}
