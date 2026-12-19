// Building blocks that keep the page smooth. Endless animations run on the browser's compositor (so they
// cost the page nothing) and pause while their part of the page is off screen.
import { createElement, useEffect, useRef, type CSSProperties, type ReactNode } from 'react';

type Frame = { transform?: string; opacity?: number; offset?: number };

const running = new WeakMap<Element, Set<Animation>>();
let seen: IntersectionObserver | undefined;

/** Plays `anim` only while `box` is on (or just off) the screen. */
function playWhileSeen(box: Element, anim: Animation) {
  seen ??= new IntersectionObserver(
    (entries) => entries.forEach((e) => running.get(e.target)?.forEach((a) => (e.isIntersecting ? a.play() : a.pause()))),
    { rootMargin: '80px' },
  );
  const set = running.get(box) ?? new Set<Animation>();
  set.add(anim);
  running.set(box, set);
  anim.pause();
  // observing afresh reports the current state straight away
  seen.unobserve(box);
  seen.observe(box);
  return () => {
    anim.cancel();
    set.delete(anim);
    if (set.size) return;
    running.delete(box);
    seen!.unobserve(box);
  };
}

const EASE = { linear: 'linear', inOut: 'cubic-bezier(0.42,0,0.58,1)', out: 'cubic-bezier(0,0,0.58,1)' };

/** An endless animation of transform / opacity. `rest` is a pause (ms) before each repeat. */
export function Loop({
  as = 'div',
  frames,
  ms,
  delay = 0,
  rest = 0,
  ease = 'inOut',
  children,
  ...props
}: {
  as?: 'div' | 'span' | 'p';
  frames: Frame[];
  ms: number;
  delay?: number;
  rest?: number;
  ease?: keyof typeof EASE;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  'aria-hidden'?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el?.animate || !el.parentElement) return;
    const share = ms / (ms + rest);
    const keys: Keyframe[] = frames.map((f, i) => ({ ...f, offset: (f.offset ?? i / (frames.length - 1)) * share, easing: EASE[ease] }));
    if (rest) keys.push({ ...frames[frames.length - 1], offset: 1 });
    const anim = el.animate(keys, { duration: ms + rest, delay, iterations: Infinity, fill: 'backwards' });
    // watch the parent: the moving element itself may start outside the screen
    return playWhileSeen(el.parentElement, anim);
    // the animation is fixed for the life of the element
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return createElement(as, { ref, ...props }, children);
}

let arriving: IntersectionObserver | undefined;

/** Fades and rises into place the first time it is scrolled to. */
export function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    arriving ??= new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          (e.target as HTMLElement).dataset.in = '';
          arriving!.unobserve(e.target);
        }),
      { rootMargin: '-70px' },
    );
    arriving.observe(el);
    return () => arriving!.unobserve(el);
  }, []);
  return (
    <div ref={ref} className={`reveal ${className}`} style={delay ? { transitionDelay: `${delay}s` } : undefined}>
      {children}
    </div>
  );
}

/** Calls `go` once when the element is close to the screen and the guest has stopped scrolling for a moment. */
export function whenNearAndStill(el: Element, go: () => void, margin = '600px') {
  let timer = 0;
  let near = false;
  const stop = () => {
    clearTimeout(timer);
    io.disconnect();
    window.removeEventListener('scroll', arm);
  };
  const arm = () => {
    clearTimeout(timer);
    if (!near) return;
    timer = window.setTimeout(() => {
      stop();
      go();
    }, 260);
  };
  const io = new IntersectionObserver(
    ([e]) => {
      near = e.isIntersecting;
      arm();
    },
    { rootMargin: margin },
  );
  io.observe(el);
  window.addEventListener('scroll', arm, { passive: true });
  return stop;
}
