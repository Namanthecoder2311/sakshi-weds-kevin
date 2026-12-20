// The page scrolls by itself at a reading pace, until the guest touches it.
import { useCallback, useEffect, useRef } from 'react';

/** Screens per second. */
const PACE = 0.15;
const HANDS_ON = ['wheel', 'touchstart', 'pointerdown', 'keydown'] as const;

export function useAutoScroll() {
  const stop = useRef<(() => void) | undefined>(undefined);
  useEffect(() => () => stop.current?.(), []);

  return useCallback((wait: number) => {
    stop.current?.();
    let frame = 0;
    let last = 0;
    let at = 0;
    const halt = () => {
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      HANDS_ON.forEach((e) => window.removeEventListener(e, halt));
    };
    const step = (t: number) => {
      // a slow frame must not turn into a jump
      at += Math.min(50, t - last) * 0.001 * PACE * window.innerHeight;
      last = t;
      window.scrollTo({ top: at, behavior: 'instant' });
      if (at >= document.documentElement.scrollHeight - window.innerHeight) return halt();
      frame = requestAnimationFrame(step);
    };
    const timer = window.setTimeout(() => {
      at = window.scrollY;
      last = performance.now();
      frame = requestAnimationFrame(step);
    }, wait);
    HANDS_ON.forEach((e) => window.addEventListener(e, halt, { passive: true }));
    stop.current = halt;
  }, []);
}
