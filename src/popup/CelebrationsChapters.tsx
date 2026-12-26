// "Our Celebrations": the couple's picture, then four little books on a growing vine. Each book opens
// as it scrolls up (left, right, left, right) onto a blank page that then fills with its picture and text.
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { CHAPTERS, type ChapterItem } from './data';
import { BlossomSpray, EmbossedCover, HangingLantern, MapPin, SmallRule } from './ornaments';
import { pill, reveal } from './reveal';

function Vine() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 92%', 'end 70%'] });
  return (
    <div ref={ref} className="mx-auto h-24 w-10">
    <svg viewBox="0 0 40 96" className="block h-full w-full" fill="none" aria-hidden>
      <motion.path d="M21 0 C15 18 28 30 24 50 C20 68 16 78 21 96" stroke="#5f5346" strokeWidth="1.3" style={{ pathLength: scrollYProgress }} />
      {[[22, 18, 20], [22, 40, 200], [23, 62, 10]].map(([x, y, a], i) => (
        <motion.path
          key={y}
          d="M0 0 C3 -4 9 -4 12 0 C9 3 3 3 0 0Z"
          transform={`translate(${x} ${y}) rotate(${a})`}
          fill={i === 1 ? '#b8a36a' : '#7d7a55'}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 + i * 0.15 }}
        />
      ))}
    </svg>
    </div>
  );
}

function ChapterBook({ chapter, art }: { chapter: ChapterItem; art: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const left = chapter.num % 2 === 1;
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 92%', 'start 30%'] });
  const cover = useTransform(scrollYProgress, [0, 0.88], [0, left ? -156 : 156]);
  const coverOpacity = useTransform(scrollYProgress, [0, 0.58, 0.88], [1, 1, 0]);
  const leaf = useTransform(scrollYProgress, [0.16, 1], [0, left ? -158 : 158]);
  const leafOpacity = useTransform(scrollYProgress, [0.16, 0.68, 1], [1, 1, 0]);
  const origin = left ? 'origin-left' : 'origin-right';

  return (
    <div>
      <Vine />
      <motion.div
        initial={{ opacity: 0, scale: 0.6 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.5 }}
        className="mx-auto grid h-11 w-11 place-items-center rounded-full border-[3px] border-white bg-[radial-gradient(circle_at_38%_30%,#c5a83e,#8d7315)] font-serif text-[1.15rem] font-semibold text-white shadow-[0_0_0_1px_#b89a55,0_4px_10px_rgba(90,60,40,0.25)]"
      >
        {chapter.num}
      </motion.div>

      <div ref={ref} className="relative mx-auto mt-6 w-[86%] max-w-[380px]" style={{ perspective: '1500px' }}>
        {/* stacked leaves under the page */}
        <div className={`absolute inset-y-0 rounded-[3px] border border-[#dccdd8] bg-[#fbf8fd] shadow-[0_16px_26px_-12px_rgba(110,60,100,0.4)] ${left ? '-right-[7px] left-0' : '-left-[7px] right-0'} top-1 -bottom-[6px]`} />
        <div className={`absolute inset-y-0 rounded-[3px] border border-[#e3d6df] bg-white ${left ? '-right-[4px] left-0' : '-left-[4px] right-0'} top-0.5 -bottom-[3px]`} />

        <div className="relative rounded-[3px] bg-[#fdfbff] p-[7px]">
          <div
            className={`pointer-events-none absolute inset-0 rounded-[3px] ${
              left
                ? 'bg-[linear-gradient(90deg,rgba(150,120,170,0.28),transparent_16%)]'
                : 'bg-[linear-gradient(270deg,rgba(150,120,170,0.28),transparent_16%)]'
            }`}
            aria-hidden
          />
          <div className="border border-[#d8bd93] px-3 pt-3 pb-8 text-center">
            <motion.img
              src={art}
              alt={`${chapter.title} celebration`}
              loading="lazy"
              className="aspect-[36/35] w-full object-cover"
              style={{ maskImage: 'linear-gradient(180deg,transparent,#000 5%,#000 82%,transparent),linear-gradient(90deg,transparent,#000 5%,#000 95%,transparent)', maskComposite: 'intersect' }}
              initial={{ opacity: 0, filter: 'blur(8px)' }}
              whileInView={{ opacity: 1, filter: 'blur(0px)' }}
              viewport={{ once: true, amount: 0.55 }}
              transition={{ duration: 1.1 }}
            />
            <motion.h3 {...reveal()} className="mt-4 font-script text-[2.5rem] leading-none text-[#7d1c48]">
              {chapter.title}
            </motion.h3>
            <motion.div {...reveal(0.08)}>
              <SmallRule className="mt-3 mb-2.5" />
            </motion.div>
            <motion.p {...reveal(0.12)} className="font-caps text-[0.88rem] tracking-[0.05em] text-[#5b4650]">
              {chapter.dateTime}
            </motion.p>
            <motion.p {...reveal(0.16)} className="mt-1.5 font-serif text-[1.04rem] italic text-[#4b3841]">
              {chapter.venue}
            </motion.p>
            <motion.p {...reveal(0.2)} className="mt-1 font-serif text-[1.04rem] text-[#4b3841]">
              {chapter.tagline}
            </motion.p>
            <motion.a {...reveal(0.24)} href={chapter.mapsQuery} target="_blank" rel="noreferrer" className={`${pill} mt-4`}>
              <MapPin /> VIEW ON MAP
            </motion.a>
          </div>
        </div>

        {/* one blank leaf and the embossed cover, both turning smoothly with scroll */}
        <motion.div
          className={`pointer-events-none absolute inset-0 z-10 rounded-[3px] border border-[#d8bd93] bg-gradient-to-b from-white to-[#f8f3fb] ${origin}`}
          style={{ rotateY: leaf, opacity: leafOpacity, backfaceVisibility: 'hidden' }}
          aria-hidden
        />
        <motion.div
          className={`pointer-events-none absolute inset-0 z-20 ${origin}`}
          style={{ rotateY: cover, opacity: coverOpacity, transformStyle: 'preserve-3d' }}
          aria-hidden
        >
          <div className="absolute inset-0 overflow-hidden rounded-[3px] shadow-[0_14px_26px_rgba(110,50,90,0.3)] [backface-visibility:hidden]">
            <EmbossedCover>
              <div className="absolute inset-x-0 top-[55%] text-center">
                <p className="font-caps text-[0.86rem] tracking-[0.2em] text-[#8a6f7c]">{chapter.chapterLabel}</p>
                <p className="mt-2 font-script text-[2.6rem] leading-none text-[#94205a]">{chapter.title}</p>
              </div>
            </EmbossedCover>
          </div>
          <div className="absolute inset-0 overflow-hidden rounded-[3px] [transform:rotateY(180deg)] [backface-visibility:hidden]">
            <EmbossedCover />
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export function CelebrationsChapters({
  introCoupleSrc,
  chapterArt,
}: {
  introCoupleSrc: string;
  chapterArt: Record<ChapterItem['id'], string>;
}) {
  return (
    <section id="celebrations" className="relative overflow-clip pt-14 pb-10">
      <div className="relative mx-auto max-w-[520px] text-center">
        <HangingLantern className="absolute -top-14 left-[4%] w-9" />
        <HangingLantern className="absolute -top-14 right-[4%] w-9" />

        <motion.h2 {...reveal()} className="font-script text-[2.7rem] leading-none text-[#7a5a2c]">
          Our Celebrations
        </motion.h2>
        <motion.p {...reveal(0.1)} className="mt-3 font-serif text-[1.1rem] italic text-[#5b4650]">
          A story in four chapters
        </motion.p>

        <motion.div {...reveal(0.1)} className="relative mx-auto mt-5 w-[84%] max-w-[380px]">
          <div className="border border-[#d8bd93] bg-[#fdfbfd] p-[5px] shadow-[0_14px_24px_-12px_rgba(110,60,100,0.4)]">
            <div className="border border-[#ead9c2]">
              <img src={introCoupleSrc} alt="Illustration of the couple" className="aspect-[1/1.02] w-full object-cover mix-blend-multiply" />
            </div>
          </div>
          <BlossomSpray className="absolute -top-3 -left-5 w-32" />
          <BlossomSpray className="absolute -bottom-6 -left-6 w-20 -scale-y-100" />
        </motion.div>

        {CHAPTERS.map((ch) => (
          <ChapterBook key={ch.id} chapter={ch} art={chapterArt[ch.id]} />
        ))}
      </div>
    </section>
  );
}
