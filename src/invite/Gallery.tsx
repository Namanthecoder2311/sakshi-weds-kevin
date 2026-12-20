// "Our Moments": a cinematic 3D coverflow of the couple's photos — swipe / drag or let it glide,
// slow Ken Burns zoom on the photo in front, glossy reflection, tap for a full-screen view.
import { AnimatePresence, motion, useInView, type PanInfo } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { digits, useText } from './language';
import { Reveal } from './smooth';

const wrap = (i: number, n: number) => ((i % n) + n) % n;

export function Gallery() {
  const { MOMENTS, PHOTOS, UI } = useText();
  const n = PHOTOS.length;
  const [idx, setIdx] = useState(0);
  const [open, setOpen] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const resume = useRef<number | undefined>(undefined);
  const section = useRef<HTMLElement>(null);
  const onScreen = useInView(section);

  // glide to the next photo on its own; pause briefly after the viewer interacts
  useEffect(() => {
    if (!onScreen || paused || open !== null || n < 2) return;
    const t = window.setInterval(() => setIdx((i) => wrap(i + 1, n)), 4200);
    return () => window.clearInterval(t);
  }, [onScreen, paused, open, n]);

  const nudge = (d: number) => {
    setIdx((i) => wrap(i + d, n));
    setPaused(true);
    window.clearTimeout(resume.current);
    resume.current = window.setTimeout(() => setPaused(false), 7000);
  };

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -40 || info.velocity.x < -400) nudge(1);
    else if (info.offset.x > 40 || info.velocity.x > 400) nudge(-1);
  };

  if (!n) return null;

  return (
    <section ref={section} className="overflow-hidden pt-4 pb-10">
      <Reveal className="px-6 text-center">
        {MOMENTS.eyebrow && <p className="caps-label text-[#8c6a3a]">{MOMENTS.eyebrow}</p>}
        <h2 className="mt-1 font-script text-[clamp(2.5rem,10.5vw,3.8rem)] leading-[1.12] text-[#4a2230]">{MOMENTS.title}</h2>
        <p className="mt-1 font-serif font-medium text-[1.02rem] text-[#5f4045] italic [text-wrap:balance]">{MOMENTS.sub}</p>
      </Reveal>

      {/* 3D stage */}
      <motion.div
        className="relative mx-auto mt-10 h-[min(118vw,560px)] w-full max-w-3xl cursor-grab touch-pan-y active:cursor-grabbing"
        style={{ perspective: 1100 }}
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.18}
        onDragEnd={onDragEnd}
        onHoverStart={() => setPaused(true)}
        onHoverEnd={() => setPaused(false)}
      >
        {PHOTOS.map((p, i) => {
          let off = i - idx;
          if (off > n / 2) off -= n;
          if (off < -n / 2) off += n;
          const a = Math.abs(off);
          const active = off === 0;
          return (
            <button
              key={p.src}
              className="photo-card absolute top-0 left-1/2 w-[min(64vw,330px)] -translate-x-1/2"
              style={{
                zIndex: 10 - a,
                transform: `translate3d(${off * 58}%, 0, ${-a * 120}px) scale(${1 - a * 0.16}) rotateY(${off * -38}deg)`,
                opacity: a > 2 ? 0 : 1,
                visibility: a > 2 ? 'hidden' : 'visible',
              }}
              onClick={() => (active ? setOpen(i) : nudge(off))}
              aria-label={`${active ? UI.aria.viewPhoto : UI.aria.showPhoto}: ${p.caption}`}
            >
              <div className="relative rounded-[1.4rem] bg-gradient-to-b from-[#f3dfae] via-[#d6ad5c] to-[#b8893a] p-[5px] shadow-[0_40px_60px_-30px_rgba(60,20,10,0.7)]">
                <div className="relative aspect-[3/4] overflow-hidden rounded-[1.1rem] bg-[#e9dcc6]">
                  <img
                    src={p.src}
                    alt={p.caption}
                    draggable={false}
                    decoding="async"
                    className="h-full w-full object-cover"
                    style={{ objectPosition: p.pos, transform: `scale(${active ? 1.14 : 1.02})`, transition: active ? 'transform 7s linear' : 'transform 0.6s ease' }}
                  />
                  {active && onScreen && <div className="photo-sweep pointer-events-none absolute inset-0" />}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/45 to-transparent" />
                  <AnimatePresence>
                    {active && (
                      <motion.p
                        className="absolute inset-x-0 bottom-3 text-center font-script text-[clamp(1.6rem,7vw,2.2rem)] text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.6)]"
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.6, delay: 0.25 }}
                      >
                        {p.caption}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
                {/* the further back, the darker */}
                <div className="pointer-events-none absolute inset-0 rounded-[1.4rem] bg-black transition-opacity duration-700" style={{ opacity: Math.min(0.5, a * 0.25) }} />
              </div>
              {/* its reflection on the floor: a still picture, so the moving photo is never drawn twice */}
              {a < 2 && (
                <div className="photo-floor pointer-events-none absolute inset-x-0 top-[calc(100%+10px)] aspect-[3/1.1] overflow-hidden rounded-t-[1.4rem] bg-[#b8893a] px-[5px] pt-[5px]" aria-hidden>
                  <div className="h-full overflow-hidden rounded-t-[1.1rem]">
                    <img src={p.src} alt="" draggable={false} decoding="async" className="aspect-[3/4] w-full -scale-y-100 object-cover" style={{ objectPosition: p.pos }} />
                  </div>
                </div>
              )}
            </button>
          );
        })}
      </motion.div>

      {/* progress dots */}
      <div className="mt-6 flex justify-center gap-2">
        {PHOTOS.map((p, i) => (
          <button
            key={p.src}
            onClick={() => nudge(i - idx)}
            aria-label={`${UI.aria.goToPhoto} ${digits(i + 1, UI)}`}
            className={`h-2 rounded-full transition-all duration-500 ${i === idx ? 'w-7 bg-[#9c1f45]' : 'w-2 bg-[#d9c4b8]'}`}
          />
        ))}
      </div>

      {/* full-screen viewer */}
      <AnimatePresence>
        {open !== null && (
          <motion.div
            className="fixed inset-0 z-[60] flex items-center justify-center bg-[#140306]/95 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
          >
            <motion.img
              key={open}
              src={PHOTOS[open].src}
              alt={PHOTOS[open].caption}
              className="max-h-[82svh] max-w-full rounded-2xl border-[3px] border-[#d6ad5c] object-contain shadow-[0_30px_80px_rgba(0,0,0,0.6)]"
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 140, damping: 18 }}
              onClick={(e) => e.stopPropagation()}
            />
            <p className="gu-viewer absolute bottom-[5svh] font-script text-3xl text-[#f3d98e]">{PHOTOS[open].caption}</p>
            {n > 1 && (
              <>
                <button
                  className="absolute top-1/2 left-3 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/15 text-2xl text-white"
                  onClick={(e) => {
                    e.stopPropagation();
                    setOpen((o) => wrap((o ?? 0) - 1, n));
                  }}
                  aria-label={UI.aria.previousPhoto}
                >
                  ‹
                </button>
                <button
                  className="absolute top-1/2 right-3 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/15 text-2xl text-white"
                  onClick={(e) => {
                    e.stopPropagation();
                    setOpen((o) => wrap((o ?? 0) + 1, n));
                  }}
                  aria-label={UI.aria.nextPhoto}
                >
                  ›
                </button>
              </>
            )}
            <button className="absolute top-4 right-4 grid h-10 w-10 place-items-center rounded-full bg-white/15 text-xl text-white" aria-label={UI.aria.close} onClick={() => setOpen(null)}>
              ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
