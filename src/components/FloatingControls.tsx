import {
  Calendar,
  Disc3,
  Heart,
  Home,
  Images,
  MessageSquareHeart,
  SlidersHorizontal,
  VolumeX,
} from 'lucide-react';
import type { EditorTab } from '../types/wedding';

interface FloatingControlsProps {
  visible: boolean;
  isPlaying: boolean;
  isPersonalized: boolean;
  activeChapterId: string;
  onToggleMusic: () => void;
  onOpenEditor: (tab: EditorTab) => void;
}

const MOBILE_NAV = [
  { id: 'pembuka', label: 'Pembuka', icon: Home },
  { id: 'mempelai', label: 'Mempelai', icon: Heart },
  { id: 'acara', label: 'Acara', icon: Calendar },
  { id: 'galeri', label: 'Galeri', icon: Images },
  { id: 'ucapan', label: 'Ucapan', icon: MessageSquareHeart },
] as const;

export function FloatingControls({
  visible,
  isPlaying,
  isPersonalized,
  activeChapterId,
  onToggleMusic,
  onOpenEditor,
}: FloatingControlsProps) {
  if (!visible) return null;

  return (
    <>
      {/* Discrete customization button (hidden on personalized guest invite links) */}
      {!isPersonalized && (
        <button
          type="button"
          onClick={() => onOpenEditor('mempelai')}
          className="fixed right-3.5 top-3.5 z-30 inline-flex min-h-[40px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border border-[#9B7B47]/70 bg-[#FAF6EE]/95 px-4 py-2 text-xs font-medium text-[#432B19] shadow-[0_8px_24px_rgba(43,31,22,0.14)] backdrop-blur-xs transition-colors hover:bg-[#EFE7D8] lg:bottom-6 lg:right-21 lg:top-auto lg:min-h-[48px]"
        >
          <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Sesuaikan</span>
        </button>
      )}

      {/* Floating circular music disc toggle (matching classic Indonesian digital invitations) */}
      <button
        type="button"
        onClick={onToggleMusic}
        aria-label={isPlaying ? 'Jeda musik pengiring' : 'Putar musik pengiring'}
        aria-pressed={isPlaying}
        className="fixed bottom-18 right-4 z-30 inline-flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-[#A6895B]/75 bg-[#FAF6EE]/95 text-[#5C3D26] shadow-[0_8px_24px_rgba(43,31,22,0.18)] backdrop-blur-xs transition-colors hover:bg-[#5C3D26] hover:text-[#FAF6EE] lg:bottom-6 lg:right-6"
      >
        {isPlaying ? (
          <Disc3 className="animate-disc-spin h-5 w-5" aria-hidden="true" />
        ) : (
          <VolumeX className="h-5 w-5" aria-hidden="true" />
        )}
      </button>

      {/* Slim mobile bottom navigation bar (56px height, well under the 15% sticky cap) */}
      <nav
        aria-label="Navigasi cepat undangan"
        className="fixed inset-x-0 bottom-0 z-30 flex h-14 items-center justify-around border-t border-[#A6895B]/35 bg-[#FAF6EE]/96 px-1 backdrop-blur-xs lg:hidden"
      >
        {MOBILE_NAV.map((item) => {
          const Icon = item.icon;
          const isActive = activeChapterId === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={isActive ? 'true' : undefined}
              className={`flex min-h-[44px] min-w-[54px] flex-col items-center justify-center gap-0.5 rounded px-1 text-[11px] transition-colors ${
                isActive ? 'font-semibold text-[#5C3D26]' : 'text-[#6B5542] hover:text-[#2B1F16]'
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="whitespace-nowrap leading-none">{item.label}</span>
            </a>
          );
        })}
      </nav>
    </>
  );
}
