// Section 4: "Painted Moments — A few pages from our album"
// Auto-advancing & directional sliding ornate Rajasthani frame with hanging beaded tassel,
// animated caption crossfades, and 4 clickable miniature jharokha thumbnails.
import { AnimatePresence, motion } from 'framer-motion';
import { useCallback, useEffect, useState } from 'react';
import { ALBUM_MOMENTS } from './data';
import { VineLotusDivider } from './ornaments';

export function PaintedMoments({ photos }: { photos: string[] }) {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const [tick, setTick] = useState(0);

  const go = useCallback((nextIdx: number, direction: number) => {
    setDir(direction);
    setIndex((nextIdx + ALBUM_MOMENTS.length) % ALBUM_MOMENTS.length);
    setTick((t) => t + 1);
  }, []);

  useEffect(() => {
    const id = window.setInterval(() => {
      setDir(1);
      setIndex((i) => (i + 1) % ALBUM_MOMENTS.length);
    }, 3600);
    return () => clearInterval(id);
  }, [tick]);

  return (
    <section id="moments" className="relative overflow-hidden py-16 text-center sm:py-22">
      <div className="mx-auto max-w-[540px] px-4">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
        >
          <h2 className="font-script text-[2.95rem] leading-none text-[#8b1c4c] sm:text-[3.35rem]">
            Painted Moments
          </h2>
          <p className="mt-1 font-serif text-[1.05rem] italic text-[#6d5560]">A few pages from our album</p>
          <VineLotusDivider className="mt-2.5" />
        </motion.div>

        {/* Ornate Rajasthani Pink/Marigold Scalloped Frame + Directional Carousel */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.72, ease: [0.22, 0.8, 0.28, 1] }}
          className="relative mx-auto mt-7 max-w-[330px] sm:max-w-[360px]"
        >
          <div className="relative rounded-[28px] border-[5px] border-[#e7b5c8] bg-gradient-to-b from-[#f9dae6] via-[#f4c6d7] to-[#f9dae6] p-3.5 shadow-[0_22px_50px_-20px_rgba(95,28,58,0.38)]">
            <div className="pointer-events-none absolute inset-1 rounded-[22px] border border-[#c9963a]" />

            {['top-2 left-2', 'top-2 right-2', 'bottom-2 left-2', 'bottom-2 right-2'].map((pos, k) => (
              <span
                key={k}
                className={`pointer-events-none absolute ${pos} z-20 grid h-6 w-6 place-items-center rounded-full border border-[#b87b16] bg-[#f4be3b] text-[0.7rem] text-white shadow-xs`}
                aria-hidden
              >
                ✿
              </span>
            ))}

            <div
              className="pointer-events-none absolute -top-3.5 left-1/2 z-20 grid h-8 w-8 -translate-x-1/2 place-items-center rounded-full border-2 border-[#c88d2c] bg-[#fff5d4] text-sm text-[#bd2456] shadow-md"
              aria-hidden
            >
              ✸
            </div>
            <div
              className="pointer-events-none absolute -bottom-3.5 left-1/2 z-20 grid h-8 w-8 -translate-x-1/2 place-items-center rounded-full border-2 border-[#c88d2c] bg-[#fff5d4] text-sm text-[#bd2456] shadow-md"
              aria-hidden
            >
              ✸
            </div>

            {/* Inner Scalloped Photo Viewport with Page Slide Effect */}
            <div
              className="relative aspect-[3/4] w-full overflow-hidden rounded-[18px] border-2 border-[#cfa046] bg-[#fdf9fb]"
              style={{ perspective: '900px' }}
            >
              <AnimatePresence mode="popLayout" custom={dir}>
                <motion.img
                  key={index}
                  src={photos[index]}
                  alt={ALBUM_MOMENTS[index].caption}
                  className="h-full w-full object-cover"
                  custom={dir}
                  initial={{ x: dir > 0 ? 70 : -70, opacity: 0, rotateY: dir > 0 ? 12 : -12 }}
                  animate={{ x: 0, opacity: 1, rotateY: 0 }}
                  exit={{ x: dir > 0 ? -70 : 70, opacity: 0, rotateY: dir > 0 ? -12 : 12 }}
                  transition={{ duration: 0.55, ease: [0.22, 0.8, 0.28, 1] }}
                />
              </AnimatePresence>
            </div>
          </div>

          {/* Left & Right Circular Navigation Arrows */}
          <button
            type="button"
            onClick={() => go(index - 1, -1)}
            aria-label="Previous moment"
            className="absolute top-1/2 -left-4 z-30 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-[#d6bec8] bg-[#e9f2fb]/95 text-lg text-[#4c3440] shadow-md transition hover:border-[#8b1c4c] hover:bg-[#9b1b59] hover:text-white active:scale-95"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={() => go(index + 1, 1)}
            aria-label="Next moment"
            className="absolute top-1/2 -right-4 z-30 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-[#d6bec8] bg-[#e9f2fb]/95 text-lg text-[#4c3440] shadow-md transition hover:border-[#8b1c4c] hover:bg-[#9b1b59] hover:text-white active:scale-95"
          >
            ›
          </button>

          {/* Swaying Beaded Tassel Charm Under Bottom Center */}
          <svg viewBox="0 0 48 64" className="charm-sway mx-auto mt-1 h-14 w-11 drop-shadow-sm" aria-hidden>
            <line x1="24" y1="0" x2="24" y2="10" stroke="#c89235" strokeWidth="1.3" />
            <path d="M10 24 C10 12 38 12 38 24 Z" fill="#df4b7a" stroke="#b97f20" strokeWidth="1.1" />
            {[-9, -3, 3, 9].map((dx, k) => (
              <g key={dx}>
                <line
                  x1={24 + dx}
                  y1="24"
                  x2={24 + dx}
                  y2={46 + (k === 1 || k === 2 ? 8 : 0)}
                  stroke="#d5a13b"
                  strokeWidth="1.2"
                  strokeDasharray="2 2"
                />
                <circle cx={24 + dx} cy={47 + (k === 1 || k === 2 ? 8 : 0)} r="2.2" fill="#e5b83e" />
              </g>
            ))}
          </svg>
        </motion.div>

        {/* Animated Caption */}
        <div className="relative mt-1 h-7 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.p
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35 }}
              className="font-serif text-[1.08rem] italic text-[#5c4450]"
            >
              {ALBUM_MOMENTS[index].caption}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Pagination Dots */}
        <div className="mt-2 flex items-center justify-center gap-2">
          {ALBUM_MOMENTS.map((m, i) => (
            <button
              key={m.id}
              type="button"
              onClick={() => go(i, i >= index ? 1 : -1)}
              aria-label={`View ${m.caption}`}
              className={`h-1.5 rounded-full transition-all ${
                i === index ? 'w-5 bg-[#c9982d]' : 'w-1.5 bg-[#cdb8c0]'
              }`}
            />
          ))}
        </div>

        {/* 4 Clickable Jharokha Arch Miniatures */}
        <div className="mx-auto mt-6 grid max-w-[290px] grid-cols-4 gap-3">
          {ALBUM_MOMENTS.map((m, i) => (
            <button
              key={m.id}
              type="button"
              onClick={() => go(i, i >= index ? 1 : -1)}
              className={`overflow-hidden rounded-t-[26px] rounded-b-sm border-2 bg-white p-0.5 transition ${
                i === index
                  ? 'scale-105 border-[#9b1b59] shadow-md'
                  : 'border-[#e0c4ce] opacity-75 hover:opacity-100'
              }`}
            >
              <img src={photos[i]} alt={m.caption} className="aspect-[3/4] w-full rounded-t-[22px] object-cover" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
