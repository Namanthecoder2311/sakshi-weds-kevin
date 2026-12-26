/** Smooth GPU-composited entrance as elements scroll into view (zero filter-blur jank). */
export const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 14 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.16 },
  transition: { duration: 0.62, delay, ease: [0.22, 1, 0.36, 1] as const },
});

export const pill =
  'inline-flex items-center gap-2 rounded-full border border-[#d8c9cf] bg-white/88 px-5 py-2 font-caps text-[0.66rem] tracking-[0.17em] text-[#4f3a44] shadow-[0_2px_6px_rgba(110,70,95,0.14)] transition hover:border-[#94205a] hover:text-[#94205a]';
