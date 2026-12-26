// "Painted Moments": album pictures in an embroidered frame, with animated arrow highlights, 3D slide turn, dots & thumbnails.
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { ALBUM_MOMENTS } from './data';
import { EmbroideredFrame, HangingLatkan, JharokhaThumb, VineLotusDivider } from './ornaments';
import { reveal } from './reveal';

export function PaintedMoments({ photos }: { photos: string[] }) {
  const n = ALBUM_MOMENTS.length;
  const [[index, dir], setView] = useState<[number, number]>([0, 1]);
  const [pulseDir, setPulseDir] = useState<-1 | 1 | null>(null);

  useEffect(() => {
    const id = window.setTimeout(() => {
      setPulseDir(1);
      setView(([i]) => [(i + 1) % n, 1]);
    }, 3900);
    return () => clearTimeout(id);
  }, [index, n]);

  useEffect(() => {
    if (pulseDir === null) return;
    const t = window.setTimeout(() => setPulseDir(null), 550);
    return () => clearTimeout(t);
  }, [pulseDir]);

  const step = (k: -1 | 1) => {
    setPulseDir(k);
    setView(([i]) => [(i + k + n) % n, k]);
  };
  const caption = ALBUM_MOMENTS[index].caption;
  const arrowBase =
    'absolute top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border shadow-[0_3px_10px_rgba(90,50,75,0.2)] transition-colors duration-200 sm:hover:bg-[#8a0b55] sm:hover:text-white';

  return (
    <section id="moments" className="relative overflow-clip py-14 text-center">
      <div className="mx-auto max-w-[460px]">
        <motion.h2 {...reveal()} className="font-script text-[2.9rem] leading-none text-[#a0306a]">
          Painted Moments
        </motion.h2>
        <motion.p {...reveal(0.08)} className="mt-3 font-serif text-[1.1rem] italic text-[#5b4650]">
          A few pages from our album
        </motion.p>
        <motion.div {...reveal(0.14)}>
          <VineLotusDivider className="mt-3" />
        </motion.div>

        <motion.div {...reveal(0.1)} className="relative mx-auto mt-6 w-[84%] max-w-[370px]" style={{ perspective: '1200px' }}>
          <div role="img" aria-label={caption}>
            <EmbroideredFrame>
              <AnimatePresence initial={false} mode="sync">
                <motion.image
                  key={index}
                  href={photos[index]}
                  width="360"
                  height="478"
                  preserveAspectRatio="xMidYMid slice"
                  initial={{ opacity: 0, x: dir * 75, scale: 0.94 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: dir * -75, scale: 0.95 }}
                  transition={{ duration: 0.62, ease: [0.22, 0.8, 0.28, 1] }}
                />
              </AnimatePresence>
            </EmbroideredFrame>
          </div>
          {([-1, 1] as const).map((k) => {
            const active = pulseDir === k;
            return (
              <button
                key={k}
                type="button"
                onClick={() => step(k)}
                aria-label={k < 0 ? 'Previous picture' : 'Next picture'}
                className={`${arrowBase} ${k < 0 ? '-left-4' : '-right-4'} ${
                  active
                    ? 'border-[#8a0b55] bg-[#8a0b55] text-white'
                    : 'border-[#dccbd6] bg-white/95 text-[#6b4557]'
                }`}
              >
                <svg viewBox="0 0 12 12" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
                  <path d={k < 0 ? 'M8 1.5 L3.5 6 L8 10.5' : 'M4 1.5 L8.5 6 L4 10.5'} />
                </svg>
              </button>
            );
          })}
        </motion.div>
        <HangingLatkan className="mx-auto -mt-2 w-12" cord={14} />

        <div className="mt-3 h-7">
          <AnimatePresence mode="wait">
            <motion.p
              key={index}
              initial={{ opacity: 0, y: 6, filter: 'blur(4px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -6, filter: 'blur(4px)' }}
              transition={{ duration: 0.3 }}
              className="font-serif text-[1.16rem] italic text-[#6b5058]"
            >
              {caption}
            </motion.p>
          </AnimatePresence>
        </div>

        <div className="mt-2 flex justify-center">
          {ALBUM_MOMENTS.map((m, i) => (
            <button key={m.id} type="button" onClick={() => setView([i, i < index ? -1 : 1])} aria-label={`Show ${m.caption}`} className="px-1.5 py-2.5">
              <span className={`block h-1.5 rounded-full transition-all ${i === index ? 'w-6 bg-[#a8871f]' : 'w-1.5 bg-[#cdbccb]'}`} />
            </button>
          ))}
        </div>

        <div className="mx-auto mt-4 grid w-[78%] max-w-[330px] grid-cols-4 gap-4">
          {ALBUM_MOMENTS.map((m, i) => (
            <button key={m.id} type="button" onClick={() => setView([i, i < index ? -1 : 1])} aria-label={`Show ${m.caption}`}>
              <JharokhaThumb src={photos[i]} active={i === index} />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
