/** Text comes into focus as it scrolls into view. */
export const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 14, filter: 'blur(4px)' },
  whileInView: { opacity: 1, y: 0, filter: 'blur(0px)' },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.75, delay, ease: [0.22, 0.8, 0.28, 1] as const },
});

export const pill =
  'inline-flex items-center gap-2 rounded-full border border-[#d8c9cf] bg-white/85 px-5 py-2 font-caps text-[0.66rem] tracking-[0.17em] text-[#4f3a44] shadow-[0_2px_6px_rgba(110,70,95,0.14)] transition hover:border-[#94205a] hover:text-[#94205a]';
