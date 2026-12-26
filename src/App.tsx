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
import coupleIntro from './assets/popup-book/couple-intro.webp';
import sunsetHorizon from './assets/popup-book/sunset-horizon.webp';
import momentHair from './assets/tara-veer/moment-hair.webp';
import momentKnot from './assets/tara-veer/moment-knot.webp';
import momentMehndi from './assets/tara-veer/moment-mehndi.webp';
import swingHero from './assets/tara-veer/swing-hero.webp';
import venueUdaipur from './assets/tara-veer/venue-udaipur.webp';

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
      {opened && <PetalsLayer count={18} />}

      <FormalInvitation palaceHorizonSrc={sunsetHorizon} />

      <CelebrationsChapters
        introCoupleSrc={coupleIntro}
        chapterPhotos={{
          mehndi: momentMehndi,
          haldi: coupleIntro,
          sangeet: swingHero,
          wedding: momentKnot,
        }}
      />

      <PaintedMoments photos={[coupleIntro, venueUdaipur, momentHair, momentKnot]} />

      <RsvpStorybook />

      <CountdownBlessings sunsetHorizonSrc={sunsetHorizon} />

      {hasMusic && <audio ref={audioRef} src={MUSIC_SRC} loop preload="auto" />}

      {/* Persistent Floating Bottom-Right Music Toggle */}
      {opened && hasMusic && (
        <button
          type="button"
          onClick={toggleMusic}
          aria-label={playing ? 'Pause music' : 'Play music'}
          className="fixed right-4 bottom-4 z-40 grid h-11 w-11 place-items-center rounded-full border border-[#d9c4cf] bg-white/88 text-[#6e2446] shadow-[0_6px_18px_rgba(60,20,40,0.2)] backdrop-blur-sm transition hover:scale-105"
        >
          {playing && <span className="music-pulse pointer-events-none absolute inset-0 rounded-full" aria-hidden />}
          <span className="text-lg">{playing ? '♫' : '♪'}</span>
        </button>
      )}
    </main>
  );
}
