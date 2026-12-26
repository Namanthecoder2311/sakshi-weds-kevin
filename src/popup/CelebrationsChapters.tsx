// Sections 2 & 3: "Our Celebrations — A story in four chapters" +
// 4 scroll-scrubbed 3D hinged chapter book covers (`CHAPTER 1..4`) that physically swing open
// around their left spine as you scroll into view, followed by staggered detail reveals inside each chapter.
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { CHAPTERS, type ChapterItem } from './data';
import { HangingLantern } from './ornaments';

/** Custom storybook watercolor-style upper art composition tailored for each chapter. */
function ChapterSceneArtwork({
  id,
  photos,
}: {
  id: ChapterItem['id'];
  photos: { mehndi: string; haldi: string; sangeet: string; wedding: string };
}) {
  if (id === 'mehndi') {
    return (
      <div className="relative h-56 w-full overflow-hidden bg-gradient-to-b from-[#faf5f8] via-[#f9f1f5] to-[#fffafd] pt-6 sm:h-64">
        <img
          src={photos.mehndi}
          alt="Mehndi celebration"
          className="mx-auto h-full w-full object-cover object-center opacity-95"
          style={{ maskImage: 'radial-gradient(ellipse 76% 74% at 50% 56%, #000 50%, transparent 100%)' }}
        />
        <svg viewBox="0 0 360 80" className="pointer-events-none absolute inset-x-0 top-0 w-full" aria-hidden>
          {[34, 62, 298, 326].map((x) => (
            <g key={x}>
              <line x1={x} y1="0" x2={x} y2="62" stroke="#d99a28" strokeWidth="1.4" />
              {[14, 28, 42, 56].map((y) => (
                <circle key={y} cx={x} cy={y} r="6.5" fill="#f3b63a" stroke="#c88116" strokeWidth="0.7" />
              ))}
            </g>
          ))}
          <line x1="166" y1="0" x2="166" y2="34" stroke="#9e6d22" strokeWidth="1.1" />
          <line x1="194" y1="0" x2="194" y2="34" stroke="#9e6d22" strokeWidth="1.1" />
          <rect x="160" y="34" width="40" height="3.5" rx="1.5" fill="#9e6d22" />
          <ellipse cx="180" cy="24" rx="5.5" ry="9.5" fill="#7dc242" stroke="#3f731a" strokeWidth="0.8" />
          <circle cx="181" cy="14" r="4.2" fill="#88ce48" />
          <path d="M185 13 L189 14 L185 16 Z" fill="#dc3d3d" />
        </svg>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-b from-transparent to-[#fffbfd]" />
      </div>
    );
  }

  if (id === 'haldi') {
    return (
      <div className="relative h-56 w-full overflow-hidden bg-gradient-to-b from-[#fffaf0] via-[#fdf4dc] to-[#fffafd] sm:h-64">
        <img
          src={photos.haldi}
          alt="Haldi celebration"
          className="mx-auto h-full w-full object-cover object-top opacity-92"
          style={{ maskImage: 'radial-gradient(ellipse 80% 82% at 50% 52%, #000 54%, transparent 100%)' }}
        />
        <svg viewBox="0 0 360 90" className="pointer-events-none absolute inset-x-0 top-0 w-full" aria-hidden>
          {[75, 285].map((cx) => (
            <g key={cx}>
              <path d={`M${cx - 56} 46 Q${cx} 4 ${cx + 56} 46 Z`} fill="#f7ca48" stroke="#c78b18" strokeWidth="1.2" />
              <path d={`M${cx} 18 V46`} stroke="#d89b24" strokeWidth="1" opacity="0.7" />
              {[-40, -18, 4, 26, 44].map((dx) => (
                <circle key={dx} cx={cx + dx} cy="48" r="2.8" fill="#fff3c2" />
              ))}
            </g>
          ))}
          {[148, 172, 196, 214].map((x) => (
            <g key={x}>
              <line x1={x} y1="0" x2={x} y2="48" stroke="#d99a28" strokeWidth="1.2" />
              {[12, 24, 36].map((y) => (
                <circle key={y} cx={x} cy={y} r="5.5" fill="#f5b324" />
              ))}
            </g>
          ))}
        </svg>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-b from-transparent to-[#fffbfd]" />
      </div>
    );
  }

  if (id === 'sangeet') {
    return (
      <div className="relative h-56 w-full overflow-hidden bg-gradient-to-b from-[#f3ecf8] via-[#ede1f5] to-[#fffafd] sm:h-64">
        <img
          src={photos.sangeet}
          alt="Sangeet celebration"
          className="mx-auto h-full w-full object-cover object-center opacity-95"
          style={{ maskImage: 'radial-gradient(ellipse 84% 84% at 50% 50%, #000 58%, transparent 100%)' }}
        />
        <svg viewBox="0 0 360 90" className="pointer-events-none absolute inset-x-0 top-0 w-full" aria-hidden>
          <path d="M0 0 H360 L330 42 Q180 18 30 42 Z" fill="rgba(130, 74, 152, 0.25)" />
          {Array.from({ length: 11 }, (_, i) => {
            const x = 30 + i * 30;
            const len = 24 + (i % 3) * 14;
            return (
              <g key={x}>
                <line x1={x} y1="0" x2={x} y2={len} stroke="#d6b3e2" strokeWidth="0.9" />
                <circle cx={x} cy={len} r="2.8" fill="#fff5b8" />
              </g>
            );
          })}
        </svg>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-b from-transparent to-[#fffbfd]" />
      </div>
    );
  }

  return (
    <div className="relative h-56 w-full overflow-hidden bg-gradient-to-b from-[#fcf2f5] via-[#fae8ee] to-[#fffafd] sm:h-64">
      <img
        src={photos.wedding}
        alt="Wedding ceremony"
        className="mx-auto h-full w-full object-cover object-center opacity-95"
        style={{ maskImage: 'radial-gradient(ellipse 84% 86% at 50% 48%, #000 60%, transparent 100%)' }}
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-b from-transparent to-[#fffbfd]" />
    </div>
  );
}

function ChapterCard({
  chapter,
  photos,
}: {
  chapter: ChapterItem;
  photos: { mehndi: string; haldi: string; sangeet: string; wedding: string };
}) {
  const cardRef = useRef<HTMLDivElement>(null);

  // Scroll-scrubbed progress as the chapter card rises from the bottom to upper-middle of the screen
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start 94%', 'start 18%'],
  });

  // Cover physically folds open in 3D from 0deg -> -128deg right under the user's scroll!
  const coverRotateY = useTransform(scrollYProgress, [0.15, 0.84], [0, -128]);
  const coverOpacity = useTransform(scrollYProgress, [0.72, 0.96], [1, 0]);
  const innerPageRotateY = useTransform(scrollYProgress, [0.22, 0.88], [0, -112]);
  const innerPageOpacity = useTransform(scrollYProgress, [0.76, 0.98], [0.95, 0]);

  // Inside text lines rise cleanly into crisp focus once the book cover clears
  const artY = useTransform(scrollYProgress, [0.35, 0.95], [16, 0]);
  const contentOpacity = useTransform(scrollYProgress, [0.55, 0.96], [0, 1]);
  const contentY = useTransform(scrollYProgress, [0.55, 0.98], [16, 0]);

  return (
    <div ref={cardRef} className="relative mx-auto w-full max-w-[388px]">
      {/* Vine thread & numbered gold medallion */}
      <div className="flex flex-col items-center">
        <svg viewBox="0 0 40 54" className="h-12 w-10 text-[#6e5d53]" fill="none" aria-hidden>
          <path d="M20 0 C15 16 25 32 20 52" stroke="currentColor" strokeWidth="1.2" />
          <ellipse cx="14" cy="20" rx="4.5" ry="2" transform="rotate(-28 14 20)" fill="#899c62" />
          <ellipse cx="26" cy="34" rx="4.2" ry="1.9" transform="rotate(24 26 34)" fill="#d6b45a" />
        </svg>
        <div className="foil-shimmer -mt-1 grid h-10 w-10 place-items-center rounded-full border-2 border-[#e3ca8a] bg-[radial-gradient(circle_at_35%_30%,#dfc06e,#9d7420)] font-serif text-[1.05rem] font-semibold text-white shadow-md">
          {chapter.num}
        </div>
      </div>

      {/* 3D Scroll-Driven Folding Book Stage */}
      <div className="relative mt-4" style={{ perspective: '1600px' }}>
        {/* Inner Open Storybook Page Card */}
        <div className="relative overflow-hidden rounded-sm border border-[#e3cad4] bg-[#fffbfd] p-2 shadow-[0_24px_46px_-22px_rgba(88,36,58,0.34)]">
          {/* Simulated right stacked book pages thickness edge */}
          <div className="pointer-events-none absolute inset-y-1 right-0 w-1.5 border-l border-[#ead8df] bg-[repeating-linear-gradient(90deg,#f5ebf0_0px,#fff_2px)]" />

          <div className="relative overflow-hidden border border-[#dfc0ca] bg-[#fffdfe] pb-7 text-center">
            <motion.div style={{ y: artY }}>
              <ChapterSceneArtwork id={chapter.id} photos={photos} />
            </motion.div>

            <motion.div className="relative z-10 -mt-2 px-5" style={{ opacity: contentOpacity, y: contentY }}>
              <h3 className="font-script text-[2.7rem] leading-none text-[#8b1c4c] sm:text-[2.95rem]">
                {chapter.title}
              </h3>

              <div className="mx-auto my-2 flex w-36 items-center gap-2 text-[#c99542]">
                <span className="h-px flex-1 bg-[#d8bcc7]" />
                <span className="text-[0.65rem]">✦ ◆ ✦</span>
                <span className="h-px flex-1 bg-[#d8bcc7]" />
              </div>

              <p className="font-serif text-[0.95rem] font-medium tracking-[0.09em] text-[#544048]">
                {chapter.dateTime}
              </p>
              <p className="mt-1 font-serif text-[0.98rem] italic text-[#6e5660]">{chapter.venue}</p>
              <p className="mt-1 font-serif text-[0.96rem] text-[#57454d]">{chapter.tagline}</p>

              <a
                href={chapter.mapsQuery}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[#d6b7c4] bg-[#fbf6f9] px-5 py-1.5 font-sans text-[0.66rem] font-medium tracking-[0.18em] text-[#5c3645] shadow-xs transition hover:border-[#8b1c4c] hover:text-[#8b1c4c]"
              >
                <span>📍</span> VIEW ON MAP
              </a>
            </motion.div>
          </div>
        </div>

        {/* Turning White Paper Sheet Behind the Pink Book Cover (creates multi-page depth!) */}
        <motion.div
          className="pointer-events-none absolute inset-1 z-20 origin-left rounded-xs border border-[#ecd9e2] bg-gradient-to-r from-[#f8edf2] via-[#fffdfd] to-[#f4e5ec] shadow-xl"
          style={{
            rotateY: innerPageRotateY,
            opacity: innerPageOpacity,
            transformStyle: 'preserve-3d',
            backfaceVisibility: 'hidden',
          }}
          aria-hidden
        />

        {/* Hinged Embossed Pink Jharokha Book Cover Flap (swings left continuously with scroll) */}
        <motion.div
          className="pointer-events-none absolute inset-0 z-30 origin-left overflow-hidden rounded-sm border-2 border-[#dca9be] bg-gradient-to-br from-[#efd0dc] via-[#e3bacb] to-[#d49fb4] p-4 shadow-[12px_18px_36px_rgba(70,28,45,0.35)]"
          style={{
            rotateY: coverRotateY,
            opacity: coverOpacity,
            transformStyle: 'preserve-3d',
            backfaceVisibility: 'hidden',
          }}
          aria-hidden
        >
          <div className="flex h-full w-full flex-col items-center justify-center rounded-t-[140px] rounded-b-md border-2 border-[#f8e7ee]/85 bg-gradient-to-b from-[#fdf9fb] to-[#f7ecf1] p-6 text-center shadow-inner">
            <span className="font-sans text-[0.7rem] font-medium tracking-[0.24em] text-[#7c4d5e]">
              {chapter.chapterLabel}
            </span>
            <p className="mt-2 font-script text-[2.9rem] leading-none text-[#8b1c4c]">{chapter.title}</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export function CelebrationsChapters({
  introCoupleSrc,
  chapterPhotos,
}: {
  introCoupleSrc: string;
  chapterPhotos: { mehndi: string; haldi: string; sangeet: string; wedding: string };
}) {
  return (
    <section id="celebrations" className="relative overflow-hidden py-10 sm:py-16">
      <div className="pointer-events-none mx-auto flex max-w-[480px] justify-between px-4" aria-hidden>
        <HangingLantern className="w-10 opacity-90 sm:w-12" />
        <HangingLantern className="w-10 opacity-90 sm:w-12" />
      </div>

      <div className="mx-auto -mt-12 max-w-[540px] px-5 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="font-script text-[2.8rem] leading-none text-[#6e4635] sm:text-[3.2rem]"
        >
          Our Celebrations
        </motion.h2>
        <p className="mt-1 font-serif text-[1.06rem] italic text-[#7a616b]">A story in four chapters</p>

        {/* Framed Watercolor Couple Intro Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, rotateX: 12 }}
          whileInView={{ opacity: 1, scale: 1, rotateX: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.78, ease: [0.22, 0.8, 0.28, 1] }}
          className="relative mx-auto mt-6 max-w-[336px] border border-[#dcc2a8] bg-[#fffdfe] p-1.5 shadow-[0_20px_44px_-22px_rgba(90,45,60,0.3)]"
        >
          <img
            src={introCoupleSrc}
            alt="Arjun & Kiara storybook illustration"
            className="aspect-square w-full object-cover"
          />
        </motion.div>

        {/* 4 Scroll-Unfolding Chapter Pop-Up Cards */}
        <div className="mt-8 space-y-10 sm:space-y-12">
          {CHAPTERS.map((ch) => (
            <ChapterCard key={ch.id} chapter={ch} photos={chapterPhotos} />
          ))}
        </div>
      </div>
    </section>
  );
}
