// Sakshi & Kevin — Udaipur Palace & Floral Swing Wedding Invitation
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { NAV_SECTIONS } from './invite/data';
import { CelebrationsMandap } from './invite/CelebrationsMandap';
import { Doors } from './invite/Doors';
import { DressCodeSwatches } from './invite/DressCodeSwatches';
import { FooterGarden } from './invite/FooterGarden';
import { HeroSwing } from './invite/HeroSwing';
import { InvitationScroll } from './invite/InvitationScroll';
import { LittleMoments } from './invite/LittleMoments';
import { ReplyEnvelope } from './invite/ReplyEnvelope';
import { SaveDateCalendar } from './invite/SaveDateCalendar';
import { VenueUdaipur } from './invite/VenueUdaipur';

import doorLeft from './assets/tara-veer/door-left.webp';
import doorRight from './assets/tara-veer/door-right.webp';
import gardenFooter from './assets/tara-veer/garden-footer.webp';
import garlandReveal from './assets/tara-veer/garland-reveal.webp';
import momentHair from './assets/tara-veer/moment-hair.webp';
import momentKnot from './assets/tara-veer/moment-knot.webp';
import momentMehndi from './assets/tara-veer/moment-mehndi.webp';
import swingHero from './assets/tara-veer/swing-hero.webp';
import swingWide from './assets/tara-veer/swing-wide.webp';
import udaipurPalace from './assets/tara-veer/udaipur-palace.webp';
import venueUdaipur from './assets/tara-veer/venue-udaipur.webp';

const MUSIC_SRC = '/vela-milan-ni-5.mp3';

export default function App() {
  const skip = new URLSearchParams(location.search).has('open');
  const [opened, setOpened] = useState(skip);
  const [menuOpen, setMenuOpen] = useState(false);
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

  const jumpTo = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main className="paper-grain relative min-h-[100svh] overflow-x-clip">
      {!skip && (
        <Doors
          doorLeftSrc={doorLeft}
          doorRightSrc={doorRight}
          garlandSrc={garlandReveal}
          onStart={startMusic}
          onOpened={() => setOpened(true)}
        />
      )}

      <HeroSwing portraitSrc={swingHero} wideSrc={swingWide} revealed={opened} />
      <InvitationScroll />
      <SaveDateCalendar palaceSrc={udaipurPalace} />
      <CelebrationsMandap />
      <LittleMoments photos={{ mehndi: momentMehndi, hair: momentHair, knot: momentKnot }} />
      <DressCodeSwatches />
      <VenueUdaipur palaceSrc={venueUdaipur} />
      <ReplyEnvelope />
      <FooterGarden gardenBorderSrc={gardenFooter} />

      {hasMusic && <audio ref={audioRef} src={MUSIC_SRC} loop preload="auto" />}

      {/* Persistent Floating Bottom Controls (shown once doors open) */}
      {opened && (
        <>
          {hasMusic && (
            <button
              type="button"
              onClick={toggleMusic}
              aria-label={playing ? 'Pause music' : 'Play music'}
              className="fixed bottom-4 left-4 z-40 grid h-11 w-11 place-items-center rounded-full border border-[#e3d9c6] bg-white/90 text-[#423f37] shadow-[0_6px_18px_rgba(40,35,25,0.18)] backdrop-blur-sm transition hover:scale-105"
            >
              {playing && <span className="music-halo pointer-events-none absolute inset-0 rounded-full" aria-hidden />}
              <span className="text-lg">{playing ? '♫' : '♪'}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Open section menu"
            aria-expanded={menuOpen}
            className="fixed right-4 bottom-4 z-40 grid h-11 w-11 place-items-center rounded-full border border-[#e3d9c6] bg-white/90 text-[#423f37] shadow-[0_6px_18px_rgba(40,35,25,0.18)] backdrop-blur-sm transition hover:scale-105"
          >
            <span className="flex flex-col gap-1" aria-hidden>
              <span className="block h-[1.5px] w-4 bg-current" />
              <span className="block h-[1.5px] w-4 bg-current" />
              <span className="block h-[1.5px] w-4 bg-current" />
            </span>
          </button>

          <AnimatePresence>
            {menuOpen && (
              <motion.nav
                aria-label="Invitation sections"
                className="fixed right-4 bottom-18 z-40 w-56 rounded-2xl border border-[#e5dac2] bg-[#fcfaf4]/95 p-2 shadow-[0_18px_40px_rgba(35,30,20,0.22)] backdrop-blur-md"
                initial={{ opacity: 0, y: 12, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.96 }}
              >
                {NAV_SECTIONS.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => jumpTo(s.id)}
                    className="block w-full rounded-xl px-3.5 py-2 text-left font-serif text-[1.04rem] text-[#3a3832] transition hover:bg-[#f2ebdc] hover:text-[#9e2152]"
                  >
                    {s.label}
                  </button>
                ))}
              </motion.nav>
            )}
          </AnimatePresence>
        </>
      )}
    </main>
  );
}
