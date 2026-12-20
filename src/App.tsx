import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useAutoScroll } from './invite/autoScroll';
import { MUSIC } from './invite/config';
import { Gold } from './invite/drawn';
import { Language, TEXT, type Lang } from './invite/language';
import { Opening } from './invite/Opening';
import { Card, Celebrations, Closing, Countdown, Families, Feet, Glimpse, Hands, Meet, Reply, Shivling, Sky, Temple, Venue } from './invite/Story';

const MUSIC_VOLUME = 0.72;

/** Everything under the sky. Made once, so music and label changes in App never redraw it mid-scroll. */
const PAGE = (
  <>
    <div className="bg-linear-to-b from-[#b79ae0] to-[#8c74cc]">
      <Card />
      <Temple />
      <Celebrations />
    </div>
    <div className="bg-linear-to-b from-[#8c74cc] to-[#efd0d6]">
      <Shivling />
    </div>
    <div className="bg-linear-to-b from-[#efd0d6] to-[#e9d3ec]">
      <Meet />
      <Hands />
      <Glimpse />
    </div>
    <div className="bg-linear-to-b from-[#e9d3ec] to-[#d0c0f2]">
      <Families />
    </div>
    <div className="bg-linear-to-b from-[#d0c0f2] to-[#c3b6ee]">
      <Venue />
      <Feet />
    </div>
    <div className="bg-linear-to-b from-[#c3b6ee] to-[#e3cdf0]">
      <Reply />
      <Countdown />
      <Closing />
    </div>
  </>
);

/** A little drifting snow over the whole page. */
const SNOW = (
  <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden" aria-hidden>
    {Array.from({ length: 16 }, (_, i) => (
      <span
        key={i}
        className="snow"
        style={{ left: `${(i * 6.4 + 3) % 100}%`, width: 3 + (i % 3) * 1.5, height: 3 + (i % 3) * 1.5, animationDuration: `${14 + (i % 6) * 3}s`, animationDelay: `${-i * 2.3}s`, ['--drift' as string]: `${(i % 2 ? 1 : -1) * (24 + (i % 5) * 16)}px` }}
      />
    ))}
  </div>
);

export default function App() {
  // `?open` skips the first screen (handy for re-visits and previews); `&gu` opens the Gujarati one
  const query = new URLSearchParams(location.search);
  const skip = query.has('open');
  const [lang, setLang] = useState<Lang>(skip && query.has('gu') ? 'gu' : 'en');
  const [rise, setRise] = useState(skip);
  const audio = useRef<HTMLAudioElement>(null);
  const fading = useRef(0);
  const [playing, setPlaying] = useState(false);
  const [hasMusic, setHasMusic] = useState(false);
  const [nowPlaying, setNowPlaying] = useState(false);
  const autoScroll = useAutoScroll();
  const { UI } = TEXT[lang];

  // only show the music button when a song has actually been added
  useEffect(() => {
    fetch(MUSIC, { method: 'HEAD' })
      .then((r) => setHasMusic(r.ok && (r.headers.get('content-type') ?? '').startsWith('audio')))
      .catch(() => {});
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = UI.tabTitle;
  }, [lang, UI]);

  // always begin at the top, even after a refresh
  useLayoutEffect(() => {
    history.scrollRestoration = 'manual';
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const play = (ms: number) => {
    const a = audio.current;
    if (!a) return;
    a.volume = 0;
    void a
      .play()
      .then(() => {
        setPlaying(true);
        // a timer rather than animation frames, so the fade still finishes if the tab is in the background
        const t0 = performance.now();
        clearInterval(fading.current);
        fading.current = window.setInterval(() => {
          const k = Math.min(1, (performance.now() - t0) / ms);
          a.volume = MUSIC_VOLUME * k;
          if (k === 1) clearInterval(fading.current);
        }, 40);
      })
      .catch(() => {});
  };

  const toggle = () => {
    const a = audio.current;
    if (!a) return;
    if (a.paused) return play(1200);
    clearInterval(fading.current);
    a.pause();
    setPlaying(false);
  };

  const arrive = () => {
    // the names need a moment to settle first
    autoScroll(2600);
    if (audio.current?.paused !== false) return;
    setNowPlaying(true);
    window.setTimeout(() => setNowPlaying(false), 5200);
  };

  return (
    <Language.Provider value={lang}>
      <main className="overflow-x-clip" lang={lang}>
        <Gold />
        {!skip && <Opening lang={lang} onLang={setLang} onEnter={() => play(1500)} onSky={() => setRise(true)} onArrive={arrive} />}
        <Sky rise={rise} />
        {PAGE}
        {SNOW}
        {hasMusic && (
          <>
            <audio ref={audio} src={MUSIC} loop preload="auto" />
            <AnimatePresence>
              {nowPlaying && (
                <motion.div
                  className="fixed right-[4.25rem] bottom-[1.15rem] z-40 flex items-center gap-2 rounded-full border border-[#e7c977]/70 bg-white/95 py-1.5 pr-4 pl-3 font-sans text-[0.9rem] text-[#30325f] shadow-lg"
                  initial={{ opacity: 0, x: 24, scale: 0.9 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 16 }}
                  transition={{ type: 'spring', stiffness: 220, damping: 20 }}
                >
                  <span className="text-[#a06a14]" aria-hidden>
                    ♪
                  </span>
                  <span>
                    {UI.nowPlaying} · <b className="font-semibold text-[#1f2ba8]">{UI.songTitle}</b>
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
            <button onClick={toggle} aria-label={playing ? UI.aria.pauseMusic : UI.aria.playMusic} className="fixed right-4 bottom-4 z-40 grid h-11 w-11 place-items-center rounded-full border border-[#e7c977]/70 bg-white/95 text-[#1f2ba8] shadow-lg">
              {playing && <span className="music-halo pointer-events-none absolute inset-0 rounded-full" aria-hidden />}
              {playing ? (
                <span className="flex h-4 items-end gap-[3px]" aria-hidden>
                  {[0, 1, 2, 3].map((i) => (
                    <span key={i} className="eq-bar h-full w-[3px] rounded-full bg-[#1f2ba8]" />
                  ))}
                </span>
              ) : (
                <span className="text-lg" aria-hidden>
                  ♪
                </span>
              )}
            </button>
          </>
        )}
      </main>
    </Language.Provider>
  );
}
