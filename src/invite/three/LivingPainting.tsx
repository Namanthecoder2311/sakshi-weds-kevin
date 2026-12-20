// The couple painting as a living 3D photo. Shows the plain image first (and as the
// fallback), then fades the animated WebGL version in on top once it is ready.
import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { ART } from '../config';
import { useText } from '../language';
import { webglAvailable } from './Opening3D';
import type { Living } from './living';

/** `start`: the painting may be set up now. `live`: it is uncovered, so let it move. */
export function LivingPainting({ className, start, live }: { className?: string; start: boolean; live: boolean }) {
  const { UI } = useText();
  const canvas = useRef<HTMLCanvasElement>(null);
  const [living, setLiving] = useState<Living | null>(null);

  useEffect(() => {
    // the motion here is slow and gentle, so it runs even when the system asks for reduced motion
    if (!start || !webglAvailable()) return;
    let made: Living | null = null;
    let cancelled = false;
    (async () => {
      try {
        const { createLiving } = await import('./living');
        if (cancelled || !canvas.current) return;
        made = await createLiving(canvas.current, ART.cover, '/art/cover-depth.png');
        if (cancelled) made.dispose();
        else setLiving(made);
      } catch {
        /* keep the still painting */
      }
    })();
    return () => {
      cancelled = true;
      made?.dispose();
      setLiving(null);
    };
  }, [start]);

  // it only draws while somebody can see it: not behind the doors, and not once it is scrolled away
  useEffect(() => {
    const el = canvas.current;
    if (!living || !live || !el) return;
    const io = new IntersectionObserver(([e]) => living.play(e.isIntersecting));
    io.observe(el);
    return () => {
      io.disconnect();
      living.play(false);
    };
  }, [living, live]);

  return (
    <div className={`relative ${className ?? ''}`}>
      <img src={ART.cover} alt={UI.aria.painting} className="absolute inset-0 h-full w-full object-cover object-[50%_72%]" />
      <motion.canvas
        ref={canvas}
        className="absolute inset-0 h-full w-full"
        initial={{ opacity: 0 }}
        animate={{ opacity: living ? 1 : 0 }}
        transition={{ duration: 1.2 }}
        aria-hidden
      />
    </div>
  );
}
