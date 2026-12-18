import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CoverGate } from './components/CoverGate';
import { DesktopStage } from './components/DesktopStage';
import { EventAndStorySection } from './components/EventAndStorySection';
import { FloatingControls } from './components/FloatingControls';
import { GalleryAndGiftSection } from './components/GalleryAndGiftSection';
import { HeroSection } from './components/HeroSection';
import { RsvpSection } from './components/RsvpSection';
import { AUDIO_SOURCES, CHAPTERS, WEDDING_CONFIG } from './data/defaultWedding';
import type { GateState } from './types/wedding';
import { parseGuestNameFromSearch } from './utils/weddingLogic';

export default function App() {
  const initialParams = useMemo(() => {
    const search = typeof window !== 'undefined' ? window.location.search : '';
    const params = new URLSearchParams(search);
    const { guestName } = parseGuestNameFromSearch(search);
    return {
      guestName,
      autostart: params.get('autostart') === '1',
    };
  }, []);

  const [gateState, setGateState] = useState<GateState>(() =>
    initialParams.autostart ? 'open' : 'closed',
  );
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeChapterId, setActiveChapterId] = useState<string>('pembuka');

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeTimerRef = useRef<number | null>(null);
  const gateTimerRef = useRef<number | null>(null);

  // Sync page title with couple names
  useEffect(() => {
    document.title = `Undangan Pernikahan — ${WEDDING_CONFIG.bride.shortName} & ${WEDDING_CONFIG.groom.shortName}`;
  }, []);

  // Lock body scroll while Gebyok gate covers the viewport
  useEffect(() => {
    if (gateState === 'open') {
      document.body.classList.remove('overflow-hidden');
    } else {
      document.body.classList.add('overflow-hidden');
    }
    return () => {
      document.body.classList.remove('overflow-hidden');
    };
  }, [gateState]);

  // Observe visible section for desktop chapter nav & mobile bottom nav
  useEffect(() => {
    if (gateState !== 'open' || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveChapterId(visible[0].target.id);
        }
      },
      { rootMargin: '-28% 0px -52% 0px', threshold: [0.1, 0.35, 0.6] },
    );

    for (const chapter of CHAPTERS) {
      const el = document.getElementById(chapter.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [gateState]);

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      if (fadeTimerRef.current !== null) {
        window.clearInterval(fadeTimerRef.current);
      }
      if (gateTimerRef.current !== null) {
        window.clearTimeout(gateTimerRef.current);
      }
    };
  }, []);

  const startMusicWithFade = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (fadeTimerRef.current !== null) {
      window.clearInterval(fadeTimerRef.current);
      fadeTimerRef.current = null;
    }
    audio.volume = 0.08;
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          setIsPlaying(true);
          let current = 0.08;
          fadeTimerRef.current = window.setInterval(() => {
            current = Math.min(0.72, current + 0.06);
            audio.volume = current;
            if (current >= 0.72 && fadeTimerRef.current !== null) {
              window.clearInterval(fadeTimerRef.current);
              fadeTimerRef.current = null;
            }
          }, 90);
        })
        .catch(() => {
          setIsPlaying(false);
        });
    } else {
      audio.volume = 0.72;
      setIsPlaying(true);
    }
  }, []);

  const handleToggleMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying || !audio.paused) {
      audio.pause();
      setIsPlaying(false);
    } else {
      startMusicWithFade();
    }
  }, [isPlaying, startMusicWithFade]);

  const handleOpenInvitation = useCallback(() => {
    if (gateState !== 'closed') return;
    startMusicWithFade();
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setGateState('open');
      return;
    }
    setGateState('opening');
    const durationMs = window.innerWidth < 768 ? 1150 : 1550;
    gateTimerRef.current = window.setTimeout(() => {
      setGateState('open');
      gateTimerRef.current = null;
    }, durationMs);
  }, [gateState, startMusicWithFade]);

  return (
    <div className="min-h-screen bg-[#FAF6EE] text-[#2B1F16]">
      {/* Authentic Javanese wedding accompaniment audio extracted from the reference */}
      <audio
        ref={audioRef}
        loop
        preload="metadata"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      >
        <source src={AUDIO_SOURCES.ogg} type="audio/ogg" />
        <source src={AUDIO_SOURCES.mp3} type="audio/mpeg" />
        <source src={AUDIO_SOURCES.fallbackMp4} type="audio/mp4" />
      </audio>

      {/* Carved Javanese Gebyok Entrance Gate */}
      <CoverGate
        config={WEDDING_CONFIG}
        guestName={initialParams.guestName}
        gateState={gateState}
        onOpen={handleOpenInvitation}
      />

      {/* Responsive Widescreen Split-Stage (Desktop) + Full-Bleed Folio (Mobile) */}
      <div
        aria-hidden={gateState !== 'open'}
        className={`flex min-h-screen w-full flex-col lg:flex-row ${
          gateState !== 'open' ? 'paused-ambient' : ''
        }`}
      >
        <DesktopStage config={WEDDING_CONFIG} activeChapterId={activeChapterId} />

        <main className="w-full min-w-0 lg:w-[46%] xl:w-[42%]">
          <HeroSection config={WEDDING_CONFIG} guestName={initialParams.guestName} />
          <EventAndStorySection config={WEDDING_CONFIG} />
          <GalleryAndGiftSection config={WEDDING_CONFIG} />
          <RsvpSection config={WEDDING_CONFIG} />
        </main>
      </div>

      {/* Floating music disc toggle and slim mobile nav */}
      <FloatingControls
        visible={gateState === 'open'}
        isPlaying={isPlaying}
        activeChapterId={activeChapterId}
        onToggleMusic={handleToggleMusic}
      />
    </div>
  );
}
