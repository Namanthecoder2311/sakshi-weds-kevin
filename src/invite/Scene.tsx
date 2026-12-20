// One painted scene: the picture from src/art/ when it is there, otherwise the drawn mountains.
import type { ReactNode } from 'react';
import { art, type ArtName } from './art';
import { Mountains } from './drawn';

/** The scene is as wide as the page, and wider than it on a phone, so the figures stay large. */
export function Scene({ name, label, seed, drawn, children, className = '', shape = 'aspect-[4/5]' }: { name: ArtName; label: string; seed: number; drawn?: ReactNode; children?: ReactNode; className?: string; shape?: string }) {
  const src = art(name);
  return (
    <div className={`pointer-events-none relative left-1/2 w-[max(100vw,min(160vw,78svh))] -translate-x-1/2 ${shape} ${className}`} role="img" aria-label={label}>
      {src ? (
        <img src={src} alt="" decoding="async" loading="lazy" className="absolute inset-0 h-full w-full object-cover object-top" />
      ) : (
        <Mountains seed={seed} className="absolute inset-0 h-full w-full">
          {drawn}
        </Mountains>
      )}
      {children}
    </div>
  );
}
