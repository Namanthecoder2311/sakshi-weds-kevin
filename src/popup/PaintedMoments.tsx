// Section 4: "Painted Moments — A few pages from our album"
// Ornate pink & marigold Rajasthani scalloped picture frame with hanging beaded tassel,
// left/right arrows, captions, progress pills, and 4 clickable miniature jharokha thumbnails.
import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { ALBUM_MOMENTS } from './data';
import { VineLotusDivider } from './ornaments';

export function PaintedMoments({ photos }: { photos: string[] }) {
  const [index, setIndex] = useState(0);

  const prev = () => setIndex((i) => (i - 1 + ALBUM_MOMENTS.length) % ALBUM_MOMENTS.length);
  const next = () => setIndex((i) => (i + 1) % ALBUM_MOMENTS.length);

  return (
    <section id="moments" className="relative overflow-hidden py-16 text-center sm:py-22">
      <div className="mx-auto max-w-[540px] px-4">
        <h2 className="font-script text-[2.95rem] leading-none text-[#8b1c4c] sm:text-[3.35rem]">
          Painted Moments
        </h2>
        <p className="mt-1 font-serif text-[1.05rem] italic text-[#6d5560]">A few pages from our album</p>
        <VineLotusDivider className="mt-2.5" />

        {/* Ornate Rajasthani Pink/Marigold Scalloped Frame + Side Nav Arrows */}
        <div className="relative mx-auto mt-7 max-w-[330px] sm:max-w-[360px]">
          <div className="relative rounded-[28px] border-[5px] border-[#e7b5c8] bg-gradient-to-b from-[#f9dae6] via-[#f4c6d7] to-[#f9dae6] p-3.5 shadow-[0_22px_50px_-20px_rgba(95,28,58,0.38)]">
            {/* Gold outer & inner scalloped border trim */}
            <div className="pointer-events-none absolute inset-1 rounded-[22px] border border-[#c9963a]" />

            {/* Decorative Corner Marigold Florets & Jewels */}
            {[
              'top-2 left-2',
              'top-2 right-2',
              'bottom-2 left-2',
              'bottom-2 right-2',
            ].map((pos, k) => (
              <span
                key={k}
                className={`pointer-events-none absolute ${pos} z-20 grid h-6 w-6 place-items-center rounded-full border border-[#b87b16] bg-[#f4be3b] text-[0.7rem] text-white shadow-xs`}
                aria-hidden
              >
                ✿
              </span>
            ))}

            {/* Top Center & Bottom Center Starburst Jewels */}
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

            {/* Inner Scalloped Photo Viewport */}
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[18px] border-2 border-[#cfa046] bg-[#fdf9fb]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={index}
                  src={photos[index]}
                  alt={ALBUM_MOMENTS[index].caption}
                  className="h-full w-full object-cover"
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.45, ease: [0.22, 0.8, 0.28, 1] }}
                />
              </AnimatePresence>
            </div>
          </div>

          {/* Left & Right Circular Navigation Arrows */}
          <button
            type="button"
            onClick={prev}
            aria-label="Previous moment"
            className="absolute top-1/2 -left-4 z-30 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-[#d6bec8] bg-[#e9f2fb]/95 text-lg text-[#4c3440] shadow-md transition hover:border-[#8b1c4c] hover:bg-[#9b1b59] hover:text-white"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next moment"
            className="absolute top-1/2 -right-4 z-30 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-[#d6bec8] bg-[#e9f2fb]/95 text-lg text-[#4c3440] shadow-md transition hover:border-[#8b1c4c] hover:bg-[#9b1b59] hover:text-white"
          >
            ›
          </button>

          {/* Hanging Jeweled Tassel Charm Under Bottom Center */}
          <svg viewBox="0 0 48 64" className="mx-auto mt-1 h-14 w-11 drop-shadow-sm" aria-hidden>
            <line x1="24" y1="0" x2="24" y2="10" stroke="#c89235" strokeWidth="1.3" />
            <path d="M10 24 C10 12 38 12 38 24 Z" fill="#df4b7a" stroke="#b97f20" strokeWidth="1.1" />
            {[-9, -3, 3, 9].map((dx, k) => (
              <g key={dx}>
                <line x1={24 + dx} y1="24" x2={24 + dx} y2={46 + (k === 1 || k === 2 ? 8 : 0)} stroke="#d5a13b" strokeWidth="1.2" strokeDasharray="2 2" />
                <circle cx={24 + dx} cy={47 + (k === 1 || k === 2 ? 8 : 0)} r="2.2" fill="#e5b83e" />
              </g>
            ))}
          </svg>
        </div>

        {/* Active Caption & Progress Indicator Pills */}
        <p className="mt-1 font-serif text-[1.08rem] italic text-[#5c4450]">
          {ALBUM_MOMENTS[index].caption}
        </p>

        <div className="mt-2.5 flex items-center justify-center gap-2">
          {ALBUM_MOMENTS.map((m, i) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setIndex(i)}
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
              onClick={() => setIndex(i)}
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
