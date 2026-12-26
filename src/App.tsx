// Arjun & Kiara — 3D Pop-Up Velvet Storybook Wedding Invitation
import { useEffect, useRef, useState } from 'react';
import { CelebrationsChapters } from './popup/CelebrationsChapters';
import { CountdownBlessings } from './popup/CountdownBlessings';
import { FormalInvitation } from './popup/FormalInvitation';
import { PaintedMoments } from './popup/PaintedMoments';
import { PetalsLayer } from './popup/PetalsLayer';
import { RsvpStorybook } from './popup/RsvpStorybook';
import { StorybookOpening } from './popup/StorybookOpening';

import bookClosed from './assets/popup-book/book-closed.webp';
import bookDiorama from './assets/popup-book/book-diorama.webp';
import ch1Mehndi from './assets/popup-book/ch1-mehndi.webp';
import ch2Haldi from './assets/popup-book/ch2-haldi.webp';
import ch3Sangeet from './assets/popup-book/ch3-sangeet.webp';
import ch4Wedding from './assets/popup-book/ch4-wedding.webp';
import coupleIntro from './assets/popup-book/couple-intro.webp';
import duskSky from './assets/popup-book/dusk-sky.webp';
import moment1 from './assets/popup-book/moment-1.webp';
import moment2 from './assets/popup-book/moment-2.webp';
import moment3 from './assets/popup-book/moment-3.webp';
import moment4 from './assets/popup-book/moment-4.webp';
import sunsetHorizon from './assets/popup-book/sunset-horizon.webp';

const MUSIC_SRC = '/vela-milan-ni-5.mp3';

export default function App() {
  const skip = new URLSearchParams(location.search).has('open');
  const [opened, setOpened] = useState(skip);
  const [playing, setPlaying] = useState(false);
  const [hasMusic, setHasMusic] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    fetch(MUSIC_SRC, { method: 'HEAD' })
      .then((r) => setHasMusic(r.ok && (r.headers.get('content-type') ?? '').startsWith('audio')))
      .catch(() => {});
  }, []);

  const startMusic = () => {
    const a = audioRef.current;
    if (!a || !hasMusic) return;
    a.volume = 0.65;
    void a
      .play()
      .then(() => setPlaying(true))
      .catch(() => {});
  };

  const toggleMusic = () => {
    const a = audioRef.current;
    if (!a) return;
    if (a.paused) {
      startMusic();
    } else {
      a.pause();
      setPlaying(false);
    }
  };

  return (
    <main className="storybook-paper relative min-h-[100svh] overflow-x-clip">
      <StorybookOpening
        closedSrc={bookClosed}
        dioramaSrc={bookDiorama}
        opened={opened}
        onStartMusic={startMusic}
        onOpened={() => setOpened(true)}
      />

      {/* Falling blush & marigold paper petals across the storybook */}
      {opened && <PetalsLayer count={14} />}

      <FormalInvitation palaceSrc={sunsetHorizon} />

      <CelebrationsChapters
        introCoupleSrc={coupleIntro}
        chapterArt={{
          mehndi: ch1Mehndi,
          haldi: ch2Haldi,
          sangeet: ch3Sangeet,
          wedding: ch4Wedding,
        }}
      />

      <PaintedMoments photos={[moment1, moment2, moment3, moment4]} />

      <RsvpStorybook />

      <CountdownBlessings skySrc={duskSky} />

      {hasMusic && <audio ref={audioRef} src={MUSIC_SRC} loop preload="auto" />}

      {/* Persistent Floating Bottom-Right Music Toggle */}
      {opened && hasMusic && (
        <button
          type="button"
          onClick={toggleMusic}
          aria-label={playing ? 'Pause music' : 'Play music'}
          className="fixed right-4 bottom-7 z-40 grid h-[52px] w-[52px] place-items-center rounded-full border border-[#e2d3e0] bg-[#f6ecf6]/90 text-[#6e2446] shadow-[0_3px_10px_rgba(80,40,70,0.16)]"
        >
          {playing && <span className="music-pulse pointer-events-none absolute inset-0 rounded-full" aria-hidden />}
          <svg viewBox="0 0 20 20" className={`h-5 w-5 ${playing ? '' : 'opacity-45'}`} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden>
            <path d="M7.5 15 V4.5 L17 2.5 V13" />
            <circle cx="5" cy="15" r="2.5" />
            <circle cx="14.5" cy="13" r="2.5" />
          </svg>
        </button>
      )}
    </main>
  );
}
