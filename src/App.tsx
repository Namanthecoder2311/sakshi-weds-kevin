import { AnimatePresence, motion } from 'framer-motion';
import { Fragment, useCallback, useEffect, useRef, useState } from 'react';
import { Hero } from './invite/Hero';
import { Divider, Families, ThankYou, Venue, WeddingDay, Welcome } from './invite/Sections';
import { Gallery } from './invite/Gallery';
import { HoneymoonFund, SaveTheDate } from './invite/Celebrate';
import { Trailer } from './invite/Trailer';
import { INTRO_TUNE, LAYOUT, MUSIC } from './invite/config';
import { Language, TEXT, type Lang } from './invite/language';

/** The sections between the main card and the Honeymoon Fund, in the order LAYOUT.order gives. */
const SECTIONS = {
  saveTheDate: <SaveTheDate />,
  families: <Welcome />,
  wedding: <WeddingDay />,
  venue: <Venue />,
  moments: <Gallery />,
};

const MUSIC_VOLUME = 0.72;

/** Falling petals over the whole page. */
const PETALS = (
  <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden" aria-hidden>
    {Array.from({ length: 14 }, (_, i) => (
      <span
        key={i}
        className="petal"
        style={{
          left: `${(i * 7.3 + 3) % 100}%`,
          animationDuration: `${13 + (i % 6) * 2.5}s`,
          animationDelay: `${-i * 2}s`,
          ['--drift' as string]: `${(i % 2 ? 1 : -1) * (30 + (i % 5) * 18)}px`,
          ['--spin' as string]: `${(i % 2 ? 1 : -1) * (300 + i * 20)}deg`,
        }}
      >
        <svg viewBox="0 0 12 16" style={{ width: 8 + (i % 3) * 3 }}>
          <path d="M6 0 C12 5 11 12 6 16 C1 12 0 5 6 0Z" fill={['#e98aa5', '#f4b6c8', '#f08fb0', '#f8cdd8'][i % 4]} />
        </svg>
      </span>
    ))}
  </div>
);

/** Everything below the opening. Made once, so music and label changes in App never redraw it mid-scroll. */
const PAGE = (
  <>
    {/* rises into the space under the names (sits above the pinned hero stage) */}
    <div id="invitation" className="relative z-[1] pt-8">
      <Families />
    </div>
    {LAYOUT.order.map((id) => (
      <Fragment key={id}>
        <Divider />
        {SECTIONS[id]}
      </Fragment>
    ))}
    <Divider />
    <HoneymoonFund />
    <ThankYou />
    {PETALS}
  </>
);

export default function App() {
  // `?open` skips the curtains (handy for re-visits and previews)
  const skip = typeof location !== 'undefined' && new URLSearchParams(location.search).has('open');
  const audio = useRef<HTMLAudioElement>(null); // song 2: plays from the click on the play button
  const intro = useRef<HTMLAudioElement>(null); // song 1: the starting tune, from the language button until the play button
  const [playing, setPlaying] = useState(false);
  const [hasMusic, setHasMusic] = useState(false);
  const [nowPlaying, setNowPlaying] = useState(false);
  // the movie-trailer intro plays first; "Play the trailer" goes straight to the doors
  const [trailerDone, setTrailerDone] = useState(skip);

  // only show the music button when a song has actually been added
  useEffect(() => {
    if (!MUSIC) return;
    fetch(MUSIC, { method: 'HEAD' })
      .then((r) => setHasMusic(r.ok && (r.headers.get('content-type') ?? '').startsWith('audio')))
      .catch(() => {});
  }, []);

  // soft fades between the two songs
  const fadeTo = (a: HTMLAudioElement, target: number, ms: number, done?: () => void) => {
    // a timer rather than animation frames, so the fade still finishes if the tab is in the background
    const start = a.volume;
    const t0 = performance.now();
    const id = window.setInterval(() => {
      const k = Math.min(1, (performance.now() - t0) / ms);
      a.volume = start + (target - start) * k;
      if (k < 1) return;
      clearInterval(id);
      done?.();
    }, 40);
  };

  // chosen on the first screen; everything below reads its words in this language
  const [lang, setLang] = useState<Lang>('en');
  const { UI } = TEXT[lang];
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = UI.tabTitle;
  }, [lang, UI]);

  // the language button: song 1 swells in
  const beginIntro = (chosen: Lang) => {
    setLang(chosen);
    const t = intro.current;
    if (!t) return;
    t.volume = 0;
    void t
      .play()
      .then(() => fadeTo(t, 0.85, 1200))
      .catch(() => {});
  };

  // “Play the trailer” (or “Skip intro”): song 1 fades away and song 2 starts right on the click
  const startMusic = () => {
    const t = intro.current;
    if (t && !t.paused) fadeTo(t, 0, 900, () => t.pause());
    const a = audio.current;
    if (!hasMusic || !a || !a.paused) return;
    a.volume = 0;
    void a
      .play()
      .then(() => {
        setPlaying(true);
        fadeTo(a, MUSIC_VOLUME, 900);
      })
      .catch(() => {});
  };

  // the doors open: the song is already playing, so just slide in a little “now playing” label
  const onDoors = () => {
    startMusic(); // only does anything if the song could not start on the click
    if (!hasMusic) return;
    window.setTimeout(() => setNowPlaying(true), 1800);
    window.setTimeout(() => setNowPlaying(false), 7000);
  };
  // one lasting function for the opening, so it is not redrawn each time the music state changes
  const doors = useRef(onDoors);
  doors.current = onDoors;
  const openDoors = useCallback(() => doors.current(), []);
  const toggle = () => {
    const a = audio.current;
    if (!a) return;
    if (a.paused)
      void a.play().then(() => {
        setPlaying(true);
        fadeTo(a, MUSIC_VOLUME, 1200);
      });
    else {
      a.pause();
      setPlaying(false);
    }
  };

  return (
    <Language.Provider value={lang}>
    <main className="paper overflow-x-clip" lang={lang}>
      {!skip && (
        <Trailer
          onBegin={beginIntro}
          onPlay={() => {
            startMusic();
            // the doors open by themselves next
            setTrailerDone(true);
          }}
        />
      )}
      <Hero skip={skip} onOpen={openDoors} autoOpen={trailerDone && !skip} />
      {PAGE}
      {INTRO_TUNE && !skip && <audio ref={intro} src={INTRO_TUNE} preload="auto" />}
      {hasMusic && (
        <>
          <audio ref={audio} src={MUSIC} loop preload="auto" />
          <AnimatePresence>
            {nowPlaying && (
              <motion.div
                className="fixed right-[4.25rem] bottom-[1.15rem] z-40 flex items-center gap-2 rounded-full border border-[#e7c977]/70 bg-white/95 py-1.5 pr-4 pl-3 font-sans text-[0.85rem] text-[#4a2230] shadow-lg"
                initial={{ opacity: 0, x: 24, scale: 0.9 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 16 }}
                transition={{ type: 'spring', stiffness: 220, damping: 20 }}
              >
                <span className="text-[#b8893a]">♪</span>
                <span>
                  {UI.nowPlaying} · <b className="font-semibold text-[#9c1f45]">{UI.songTitle}</b>
                </span>
              </motion.div>
            )}
          </AnimatePresence>
          <button
            onClick={toggle}
            aria-label={playing ? UI.aria.pauseMusic : UI.aria.playMusic}
            className="fixed right-4 bottom-4 z-40 grid h-11 w-11 place-items-center rounded-full border border-[#e7c977]/70 bg-white/95 text-[#9c1f45] shadow-lg"
          >
            {playing && <span className="music-halo pointer-events-none absolute inset-0 rounded-full" aria-hidden />}
            {playing ? (
              <span className="flex h-4 items-end gap-[3px]" aria-hidden>
                {[0, 1, 2, 3].map((i) => (
                  <span key={i} className="eq-bar h-full w-[3px] rounded-full bg-[#9c1f45]" />
                ))}
              </span>
            ) : (
              <span className="text-lg">♪</span>
            )}
          </button>
        </>
      )}
    </main>
    </Language.Provider>
  );
}
