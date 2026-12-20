// React wrapper for the 3D palace-door opening. Shows a gentle loading state while the
// scene is built, the "Open the invitation" call to action on top, then fades away.
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { ART, COUPLE } from '../config';
import { useText } from '../language';
import { SkSeal } from '../SkEmblem';
import type { Palace } from './palace';
import { Loop } from '../smooth';
import { Blessings, GuestPlaque } from '../GuestPlaque';

let webgl: boolean | undefined;
/** Asked once: every test makes a graphics context, and phones only allow a few of them. */
export function webglAvailable() {
  if (webgl !== undefined) return webgl;
  try {
    const c = document.createElement('canvas');
    const gl = (c.getContext('webgl2') ?? c.getContext('webgl')) as WebGLRenderingContext | null;
    webgl = !!gl;
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
  } catch {
    webgl = false;
  }
  return webgl;
}

export function Opening3D({ onReady, onOpen, onDone, onFail, autoOpen = false }: { onReady: () => void; onOpen: () => void; onDone: () => void; onFail: () => void; autoOpen?: boolean }) {
  const { UI } = useText();
  const canvas = useRef<HTMLCanvasElement>(null);
  const palace = useRef<Palace | null>(null);
  const [ready, setReady] = useState(false);
  const [opened, setOpened] = useState(false);
  const [leaving, setLeaving] = useState(false);
  // keep the latest callback without rebuilding the scene on every parent render
  const failRef = useRef(onFail);
  failRef.current = onFail;
  const readyRef = useRef(onReady);
  readyRef.current = onReady;

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        await document.fonts?.load?.('700 64px "Cormorant Garamond"');
        const { createPalace } = await import('./palace');
        if (cancelled || !canvas.current) return;
        const made = await createPalace(canvas.current, {
          cover: ART.cover,
          monogram: `${COUPLE.monogram[0]}${COUPLE.monogram[1]}`,
          onDone: () => setLeaving(true),
        });
        if (cancelled) return made.dispose();
        palace.current = made;
        setReady(true);
        readyRef.current();
      } catch {
        if (!cancelled) failRef.current();
      }
    })();
    return () => {
      cancelled = true;
      // stop drawing at once, but tidy up in a quiet moment rather than in the middle of the reveal
      const old = palace.current;
      palace.current = null;
      old?.stop();
      window.setTimeout(() => old?.dispose(), 600);
    };
  }, []);

  const open = () => {
    if (!ready || opened) return;
    setOpened(true);
    palace.current?.open();
    onOpen();
  };
  // after the trailer: a moment to take in the doors and blessings, then they open by themselves
  const openRef = useRef(open);
  openRef.current = open;
  useEffect(() => {
    if (!autoOpen || !ready) return;
    palace.current?.start();
    const t = window.setTimeout(() => openRef.current(), 2400);
    return () => clearTimeout(t);
  }, [autoOpen, ready]);

  return (
    <motion.div
      className="fixed inset-0 z-50 bg-[#140306]"
      initial={false}
      animate={{ opacity: leaving ? 0 : 1 }}
      transition={{ duration: 0.9, ease: 'easeInOut' }}
      onAnimationComplete={() => leaving && onDone()}
      onClick={open}
    >
      <canvas ref={canvas} className="absolute inset-0 h-full w-full" />

      {/* loading */}
      <AnimatePresence>
        {!ready && (
          <motion.div className="absolute inset-0 grid place-items-center bg-[#140306]" exit={{ opacity: 0, scale: 1.15 }} transition={{ duration: 0.35 }}>
            <Loop frames={[0.7, 1, 0.7].map((o) => ({ opacity: o, transform: `scale(${o === 1 ? 1.06 : 1})` }))} ms={1800}>
              <SkSeal className="w-28 drop-shadow-[0_10px_24px_rgba(0,0,0,0.6)]" />
            </Loop>
          </motion.div>
        )}
      </AnimatePresence>

      {/* call to action */}
      <AnimatePresence>
        {ready && !opened && (
          <motion.div className="pointer-events-none absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }}>
            <div className="absolute inset-x-0 top-[5svh] flex flex-col items-center px-6 text-center">
              <Blessings />
              <GuestPlaque />
            </div>
            <div className="absolute inset-x-0 bottom-[7svh] flex flex-col items-center">
              <Loop frames={[{ transform: 'none' }, { transform: 'translateY(-4px)' }, { transform: 'none' }]} ms={2200}>
                <button
                  aria-label={UI.openInvitation}
                  className="pointer-events-auto rounded-full bg-[#fffaf2]/95 px-7 py-2.5 gu-seal font-script text-[clamp(1.5rem,6vw,2rem)] leading-none text-[#4a1a24] shadow-[0_10px_30px_rgba(0,0,0,0.55)]"
                  onClick={open}
                >
                  {UI.openInvitation}
                </button>
              </Loop>
              {UI.tapSeal && <p className="mt-3 font-display text-[0.7rem] tracking-[0.4em] text-[#f3d98e]/85 uppercase">{UI.tapSeal}</p>}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
