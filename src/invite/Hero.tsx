// Palace doors → painted couple → (on scroll) the painting shrinks into a palace-arch window
// and “The wedding of Sakshi with Kevin” writes itself in beneath it.
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion';
import { memo, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ART } from './config';
import { useText } from './language';
import { Birds, CoverPainting, InvitedFrame, SoftPainting, useImage } from './opening';
import { Loop } from './smooth';
import { Doors } from './doors';
import { Opening3D, webglAvailable } from './three/Opening3D';
import { LivingPainting } from './three/LivingPainting';
import { GoldSparkles, SkyBirds } from './ambient';
import { Flourish } from './ornaments';

/**
 * Size of the pinned stage. Measured from the stage itself (100svh) rather than the window, because a
 * phone's address bar sliding away changes the window's height mid-scroll and made everything jump.
 */
function useStage(ref: React.RefObject<HTMLDivElement | null>) {
  const [size, setSize] = useState({ w: window.innerWidth, h: window.innerHeight });
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () => setSize((s) => (s.w === el.clientWidth && s.h === el.clientHeight ? s : { w: el.clientWidth, h: el.clientHeight }));
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref]);
  return size;
}

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export const Hero = memo(function Hero({ skip, onOpen, autoOpen = false }: { skip: boolean; onOpen: () => void; autoOpen?: boolean }) {
  const { NAMES, UI } = useText();
  const ref = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const { w, h } = useStage(stage);
  const hasArt = useImage(ART.cover);
  const [opened, setOpened] = useState(skip);
  const [settled, setSettled] = useState(skip);
  // real-time 3D opening when the device supports it; the CSS doors are the fallback
  const [mode, setMode] = useState<'3d' | 'css'>(() => (!skip && webglAvailable() ? '3d' : 'css'));
  const [revealed, setRevealed] = useState(skip);
  // the painting's own 3D waits until the doors are built, so the two never compete
  const [doorsReady, setDoorsReady] = useState(false);
  const shown = mode === '3d' ? revealed : opened;
  const [scrolled, setScrolled] = useState(false);
  // after the auto-scroll ends: a sign that there is more below, until the guest scrolls on
  const [more, setMore] = useState(false);

  // 0 → 1 over the stage's pinned distance (the section is 260svh tall, the stage 100svh)
  const { scrollY } = useScroll();
  const scrollYProgress = useTransform(scrollY, (y) => Math.min(1, Math.max(0, y / (h * 1.6))));
  // k: 0 = full-screen painting, 1 = painting framed in the arch
  const k = useTransform(scrollYProgress, [0, 0.55], [0, 1], { clamp: true });
  const textIn = useTransform(scrollYProgress, [0.45, 0.85], [0, 1], { clamp: true });
  useMotionValueEvent(scrollYProgress, 'change', (v) => setScrolled(v > 0.02));

  // the frame the painting lives in: full stage (capped to a portrait column on wide screens) → arch window
  const stageW = Math.min(w, h * 0.68);
  const phone = w < 640;
  const archW = phone ? Math.min(w * 0.84, 400, h * 0.43) : Math.min(w * 0.8, 400, h * 0.4);
  const archH = archW * 1.28;
  // clear air between the arch and the names
  const namesGap = Math.min(52, Math.max(30, h * 0.055));
  // phones: the arch + names sit centred in the screen instead of leaving a blank band at the bottom
  const [namesH, setNamesH] = useState(0);
  const archTop = phone && namesH
    ? Math.max(h * 0.04, 24, (h - (archH + namesGap + namesH)) / 2)
    : Math.max(h * 0.06, 28);
  const box = (t: number) => ({
    left: lerp((w - stageW) / 2, (w - archW) / 2, t),
    top: lerp(0, archTop, t),
    width: lerp(stageW, archW, t),
    height: lerp(h, archH, t),
    radius: lerp(0, archW / 2, t),
  });
  const left = useTransform(k, (t) => box(t).left);
  const top = useTransform(k, (t) => box(t).top);
  const width = useTransform(k, (t) => box(t).width);
  const height = useTransform(k, (t) => box(t).height);
  const radius = useTransform(k, (t) => `${box(t).radius}px ${box(t).radius}px 14px 14px`);
  const frameO = useTransform(k, [0.75, 1], [0, 1]);
  const openingO = useTransform(k, [0, 0.3], [1, 0]);
  const bgBlurO = useTransform(k, [0, 0.6], [1, 0]);
  const textY = useTransform(textIn, [0, 1], [24, 0]);

  // The pinned stage is a full screen tall, but the arch + names end well above its bottom.
  // Pull the next section up into that empty space so the page flows straight on.
  const namesRef = useRef<HTMLDivElement>(null);
  const [gap, setGap] = useState(0);
  useLayoutEffect(() => {
    const el = namesRef.current;
    if (!el) return;
    const fit = () => {
      setNamesH(el.offsetHeight);
      setGap(Math.max(0, Math.round(h - (el.offsetTop + el.offsetHeight) - 28)));
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, [h, archH, archTop]);

  useEffect(() => {
    document.body.style.overflow = opened ? '' : 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [opened]);

  const open = () => {
    if (opened) return;
    // a little physical "crack" of the seal on phones that support it
    navigator.vibrate?.([18, 40, 60]);
    setOpened(true);
    onOpen();
    if (mode === 'css') setTimeout(() => setSettled(true), 3200);
  };
  // CSS doors: after the trailer, open by themselves too
  const openRef = useRef(open);
  openRef.current = open;
  useEffect(() => {
    if (!autoOpen || mode !== 'css') return;
    const t = window.setTimeout(() => openRef.current(), 2400);
    return () => clearTimeout(t);
  }, [autoOpen, mode]);
  // Always begin at the top (the full painting), even after a refresh.
  useLayoutEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  // Once the painting has settled, the page scrolls by itself: the painting glides into its arch with the
  // names beneath, rests there a moment, then carries on down the invitation card to its end.
  // Any real scroll by the guest (wheel, swipe, keys, scrollbar) takes over at once; a tap does not.
  useEffect(() => {
    if (!settled) return;
    let raf = 0;
    let timer = 0;
    let stopped = false;
    const stop = () => {
      stopped = true;
      cancelAnimationFrame(raf);
      clearTimeout(timer);
    };
    const keys = new Set(['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', ' ', 'Home', 'End']);
    const onKey = (e: KeyboardEvent) => keys.has(e.key) && stop();
    window.addEventListener('wheel', stop, { passive: true });
    window.addEventListener('touchmove', stop, { passive: true });
    window.addEventListener('keydown', onKey);

    const ease = (t: number) => 0.5 - Math.cos(Math.PI * t) / 2;
    const glide = (target: () => number, dur: number, rest = 0, next?: () => void) => {
      if (stopped) return;
      const from = window.scrollY;
      const to = Math.min(target(), document.documentElement.scrollHeight - window.innerHeight);
      if (to <= from + 4) return next?.();
      let t0 = 0;
      let last = from;
      const step = (now: number) => {
        if (stopped) return;
        // the page is somewhere we did not put it: the guest is dragging the scrollbar
        if (Math.abs(window.scrollY - last) > 4) return stop();
        t0 ||= now;
        const t = Math.min(1, (now - t0) / dur);
        window.scrollTo({ top: from + (to - from) * ease(t), behavior: 'instant' });
        last = window.scrollY;
        if (t < 1) raf = requestAnimationFrame(step);
        else if (next) timer = window.setTimeout(next, rest);
      };
      raf = requestAnimationFrame(step);
    };
    const card = () => document.getElementById('invitation')!.getBoundingClientRect();

    // two 4-second scrolls with a short rest at the names between them
    const toCardEnd = () => glide(() => card().bottom + window.scrollY - window.innerHeight + 92, 4000, 250, () => setMore(true));
    const toNames = () => glide(() => h * 1.6, 4000, 600, toCardEnd);
    timer = window.setTimeout(toNames, 1500);
    return () => {
      stop();
      window.removeEventListener('wheel', stop);
      window.removeEventListener('touchmove', stop);
      window.removeEventListener('keydown', onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [settled]);

  useEffect(() => {
    if (!more) return;
    const at = window.scrollY;
    const onScroll = () => Math.abs(window.scrollY - at) > 30 && setMore(false);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [more]);

  const onRevealed = () => {
    setRevealed(true);
    setTimeout(() => setSettled(true), 1400);
  };

  const line = (d: number) => ({ style: { opacity: textIn, y: textY }, transition: { delay: d } });

  return (
    <div ref={ref} className="relative" style={{ height: '260svh', marginBottom: -gap }}>
      {mode === '3d' && !revealed && <Opening3D onReady={() => setDoorsReady(true)} onOpen={open} onDone={onRevealed} onFail={() => setMode('css')} autoOpen={autoOpen} />}
      <div ref={stage} className="paper sticky top-0 h-[100svh] overflow-hidden">
        {/* wide screens: blurred painting fills the sides while it's full screen */}
        <motion.div className="absolute inset-0" style={{ opacity: bgBlurO }}>
          <SoftPainting className="absolute inset-0 scale-110" />
        </motion.div>

        {/* the painting itself */}
        <motion.div
          className="absolute overflow-hidden [contain:strict] shadow-[0_24px_60px_-20px_rgba(90,40,30,0.55)]"
          style={{ left, top, width, height, borderTopLeftRadius: radius, borderTopRightRadius: radius, borderRadius: radius }}
        >
          {/* camera push-in: the painting glides forward as the doors open */}
          <motion.div
            className="h-full w-full"
            initial={false}
            animate={{ scale: opened ? 1 : 1.32 }}
            transition={{ duration: skip ? 0 : 3, ease: [0.25, 0.1, 0.2, 1], delay: opened && !skip ? 0.5 : 0 }}
          >
            {hasArt ? (
              <LivingPainting className="h-full w-full" start={mode === 'css' || doorsReady} live={shown} />
            ) : (
              <CoverPainting className="h-full w-full" />
            )}
          </motion.div>
          {/* dim until the doors open */}
          {mode === 'css' && !skip && (
            <motion.div className="pointer-events-none absolute inset-0 bg-black" initial={false} animate={{ opacity: opened ? 0 : 0.45 }} transition={{ duration: 3, delay: opened ? 0.5 : 0 }} />
          )}
          {shown && (
            <>
              <SkyBirds />
              <GoldSparkles count={phone ? 12 : 22} />
            </>
          )}
          {/* the 1.mp4 opening, which fades out as the painting is framed */}
          <motion.div className="absolute inset-0" style={{ opacity: openingO }}>
            <motion.div
              className="absolute inset-x-0 top-[max(5.5svh,28px)] z-[1]"
              initial={false}
              animate={shown ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: -16, scale: 0.94 }}
              transition={{ duration: 1.2, delay: shown && !skip ? (mode === '3d' ? 0.2 : 2) : 0 }}
            >
              <Loop frames={[{ transform: 'none' }, { transform: 'translateY(-6px)' }, { transform: 'none' }]} ms={4500}>
                <InvitedFrame />
              </Loop>
            </motion.div>
            {mode === 'css' && <Doors open={opened} onOpen={open} skip={skip} />}
            {shown && !skip && <Birds />}
          </motion.div>
        </motion.div>

        {/* gold arch outline once framed */}
        <motion.div
          className="pointer-events-none absolute border-[1.5px] border-[#c9a24a]"
          style={{ left, top, width, height, borderRadius: radius, opacity: frameO, scale: 1.035 }}
        />


        {/* names appear beneath the arch */}
        <div ref={namesRef} className="absolute inset-x-0 px-6 text-center" style={{ top: archTop + archH + namesGap }}>
          <motion.p className={UI.lang === 'gu' ? 'font-display text-[clamp(1.25rem,5.4vw,1.6rem)] leading-snug font-bold text-[#7a5a32]' : 'caps-label text-[0.82rem]! text-[#7a5a32]'} {...line(0)}>
            {UI.weddingOf}
          </motion.p>
          <motion.h1
            className="mt-[clamp(12px,2svh,20px)] flex items-center justify-center gap-[clamp(16px,5vw,30px)] font-script text-[clamp(2.5rem,10.8vw,4.2rem)] leading-[1.15] text-[#9c1f45]"
            {...line(0.1)}
          >
            <span>{NAMES.first}</span>
            {UI.lang === 'gu' ? (
              <span className="text-[0.62em] [-webkit-text-stroke:0]">{UI.withFrame}</span>
            ) : (
              <span className="translate-y-[0.05em] bg-[linear-gradient(160deg,#d9ad55,#9a6c22_55%,#c99a3c)] bg-clip-text font-display text-[0.5em] font-bold text-transparent italic [-webkit-text-stroke:0]">
                {UI.withFrame}
              </span>
            )}
            <span>{NAMES.second}</span>
          </motion.h1>
          <motion.div style={{ opacity: textIn }}>
            <Flourish className="mx-auto mt-[clamp(16px,2.6svh,26px)] w-40" />
          </motion.div>
        </div>

        {/* scroll hint after the curtains open */}
        <motion.div
          className="pointer-events-none absolute inset-x-0 bottom-[3svh] z-[6] flex flex-col items-center text-white"
          initial={false}
          animate={{ opacity: settled && !scrolled ? 1 : 0, y: settled && !scrolled ? 0 : 14 }}
        >
          <p className="gu-label rounded-full bg-[#5b0d1f]/70 px-4 py-1.5 font-display text-[0.72rem] tracking-[0.4em] uppercase">{UI.scrollDown}</p>
          <Loop as="span" className="mt-1 block text-2xl drop-shadow" frames={[{ transform: 'none' }, { transform: 'translateY(8px)' }, { transform: 'none' }]} ms={1600}>
            ⌄
          </Loop>
        </motion.div>
      </div>

      <AnimatePresence>
        {more && (
          <motion.button
            className="fixed inset-x-0 bottom-[max(14px,env(safe-area-inset-bottom))] z-30 mx-auto flex w-fit items-center gap-2.5 rounded-full border border-[#e7c977] bg-[linear-gradient(180deg,#a3264c,#7d1734)] py-2.5 pr-3 pl-5 font-sans text-[0.95rem] font-semibold whitespace-nowrap text-[#fff1d0] shadow-[0_12px_28px_-8px_rgba(90,10,30,0.75)]"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            onClick={() => window.scrollBy({ top: window.innerHeight * 0.85, behavior: 'smooth' })}
          >
            {UI.scrollMore}
            <Loop
              as="span"
              className="grid h-7 w-7 place-items-center rounded-full bg-[#f3d98e] text-[#7d1734]"
              frames={[{ transform: 'none' }, { transform: 'translateY(5px)' }, { transform: 'none' }]}
              ms={1100}
              aria-hidden
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 4v15M5 12.5l7 7 7-7" />
              </svg>
            </Loop>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
});
