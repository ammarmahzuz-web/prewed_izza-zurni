import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CoverGate } from './components/CoverGate';
import { DesktopStage } from './components/DesktopStage';
import { EditorDrawer } from './components/EditorDrawer';
import { EventAndStorySection } from './components/EventAndStorySection';
import { FloatingControls } from './components/FloatingControls';
import { GalleryAndGiftSection } from './components/GalleryAndGiftSection';
import { HeroSection } from './components/HeroSection';
import { RsvpSection } from './components/RsvpSection';
import {
  AUDIO_SOURCES,
  CHAPTERS,
  DEFAULT_WEDDING_CONFIG,
  INITIAL_SEED_WISHES,
} from './data/defaultWedding';
import type { EditorTab, GateState, RsvpWish, WeddingConfig } from './types/wedding';
import {
  clearWeddingConfig,
  loadWeddingConfig,
  loadWishes,
  saveWeddingConfig,
  saveWishes,
} from './utils/storage';
import { parseGuestNameFromSearch } from './utils/weddingLogic';

const GATE_ANIMATION_MS = 1650;

export default function App() {
  const initialParams = useMemo(() => {
    const search = typeof window !== 'undefined' ? window.location.search : '';
    const params = new URLSearchParams(search);
    const { guestName, isPersonalized } = parseGuestNameFromSearch(search);
    return {
      guestName,
      isPersonalized,
      autostart: params.get('autostart') === '1',
      openEditorOnLoad: params.get('mode') === 'edit',
    };
  }, []);

  const [config, setConfig] = useState<WeddingConfig>(() =>
    loadWeddingConfig(DEFAULT_WEDDING_CONFIG),
  );
  const [wishes, setWishes] = useState<RsvpWish[]>(() => loadWishes(INITIAL_SEED_WISHES));
  const [gateState, setGateState] = useState<GateState>(() =>
    initialParams.autostart || initialParams.openEditorOnLoad ? 'open' : 'closed',
  );
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeChapterId, setActiveChapterId] = useState<string>('pembuka');
  const [editorOpen, setEditorOpen] = useState<boolean>(initialParams.openEditorOnLoad);
  const [editorTab, setEditorTab] = useState<EditorTab>('mempelai');
  const [storageWarning, setStorageWarning] = useState<string | null>(null);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeTimerRef = useRef<number | null>(null);

  // Sync page title with couple names
  useEffect(() => {
    document.title = `Undangan Pernikahan Adat Jawa — ${config.bride.shortName} & ${config.groom.shortName}`;
  }, [config.bride.shortName, config.groom.shortName]);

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

  // Cleanup fade timer on unmount
  useEffect(() => {
    return () => {
      if (fadeTimerRef.current !== null) {
        window.clearInterval(fadeTimerRef.current);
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
    window.setTimeout(() => {
      setGateState('open');
    }, GATE_ANIMATION_MS);
  }, [gateState, startMusicWithFade]);

  const handleUpdateConfig = useCallback((updater: (prev: WeddingConfig) => WeddingConfig) => {
    setConfig((prev) => {
      const next = updater(prev);
      const saved = saveWeddingConfig(next);
      setStorageWarning(
        saved
          ? null
          : 'Ruang penyimpanan browser penuh. Gunakan foto dengan ukuran lebih kecil agar perubahan tersimpan.',
      );
      return next;
    });
  }, []);

  const handleResetConfig = useCallback(() => {
    clearWeddingConfig();
    setConfig(DEFAULT_WEDDING_CONFIG);
    setStorageWarning(null);
  }, []);

  const handleAddWish = useCallback((entry: Omit<RsvpWish, 'id' | 'createdAtIso'>) => {
    const created: RsvpWish = {
      ...entry,
      id: `wish-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      createdAtIso: new Date().toISOString(),
    };
    setWishes((prev) => {
      const next = [created, ...prev];
      saveWishes(next);
      return next;
    });
  }, []);

  const handleOpenEditor = useCallback((tab: EditorTab) => {
    setEditorTab(tab);
    setEditorOpen(true);
  }, []);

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

      {/* 3D Carved Javanese Gebyok Entrance Gate */}
      <CoverGate
        config={config}
        guestName={initialParams.guestName}
        gateState={gateState}
        onOpen={handleOpenInvitation}
      />

      {/* Responsive Widescreen Split-Stage (Desktop) + Full-Bleed Folio (Mobile) */}
      <div
        aria-hidden={gateState !== 'open'}
        className="flex min-h-screen w-full flex-col lg:flex-row"
      >
        <DesktopStage config={config} activeChapterId={activeChapterId} />

        <main className="w-full min-w-0 lg:w-[46%] xl:w-[42%]">
          <HeroSection
            config={config}
            guestName={initialParams.guestName}
            isPersonalized={initialParams.isPersonalized}
          />
          <EventAndStorySection config={config} />
          <GalleryAndGiftSection
            config={config}
            isPersonalized={initialParams.isPersonalized}
            onOpenEditor={handleOpenEditor}
          />
          <RsvpSection
            config={config}
            wishes={wishes}
            defaultGuestName={initialParams.guestName}
            isPersonalized={initialParams.isPersonalized}
            onAddWish={handleAddWish}
            onOpenEditor={handleOpenEditor}
          />
        </main>
      </div>

      {/* Floating music disc toggle, discrete edit button, and slim mobile nav */}
      <FloatingControls
        visible={gateState === 'open'}
        isPlaying={isPlaying}
        isPersonalized={initialParams.isPersonalized}
        activeChapterId={activeChapterId}
        onToggleMusic={handleToggleMusic}
        onOpenEditor={handleOpenEditor}
      />

      {/* Slide-over Customization & Guest Link Generator Drawer */}
      <EditorDrawer
        isOpen={editorOpen}
        activeTab={editorTab}
        config={config}
        storageWarning={storageWarning}
        onChangeTab={setEditorTab}
        onUpdateConfig={handleUpdateConfig}
        onResetConfig={handleResetConfig}
        onClose={() => setEditorOpen(false)}
      />
    </div>
  );
}
