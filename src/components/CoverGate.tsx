import { MailOpen, Music } from 'lucide-react';
import { STATIC_ART } from '../data/defaultWedding';
import type { GateState, WeddingConfig } from '../types/wedding';
import { formatDateIndo } from '../utils/weddingLogic';
import { BatikDivider, GoldenButterfly, WayangGunungan, WhiteDove } from './Ornaments';

interface CoverGateProps {
  config: WeddingConfig;
  guestName: string;
  gateState: GateState;
  onOpen: () => void;
}

export function CoverGate({ config, guestName, gateState, onOpen }: CoverGateProps) {
  if (gateState === 'open') return null;
  const isOpening = gateState === 'opening';
  const dateLabel = formatDateIndo(config.weddingDateIso);

  return (
    <div
      data-testid="cover-gate"
      data-state={gateState}
      className={`gebyok-perspective fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#F7F2E8] ${
        isOpening ? 'gebyok-open pointer-events-none' : ''
      }`}
      aria-label="Sampul Undangan Pernikahan"
    >
      {/* Glowing Joglo sanctuary revealed as the Gebyok double doors swing open */}
      <div className="gebyok-backdrop absolute inset-0 bg-[#F8F4EC]">
        <img
          src={STATIC_ART.jogloWide}
          alt=""
          decoding="async"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#FAF6EE]/40 via-transparent to-[#2B1F16]/30" />
        {isOpening && (
          <>
            <div className="animate-dove-left pointer-events-none absolute left-[18%] top-[28%]">
              <WhiteDove className="h-9 w-14" />
            </div>
            <div className="animate-dove-right pointer-events-none absolute right-[18%] top-[24%] hidden sm:block">
              <WhiteDove className="h-8 w-12" flipped />
            </div>
          </>
        )}
      </div>

      {/* Hinged 3D Carved Javanese Gebyok Double Doors */}
      <div className="pointer-events-none absolute inset-0 flex">
        <div
          className={`gebyok-wing gebyok-wing-left bg-kawung-linen relative h-full w-1/2 overflow-hidden ${
            isOpening ? 'border-r border-[#8A6D43]/40' : ''
          }`}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#EDE3D0]/70 via-[#F4EDE0]/20 to-transparent" />
          <img
            src={STATIC_ART.gebyokGate}
            alt=""
            decoding="sync"
            fetchPriority="high"
            referrerPolicy="no-referrer"
            className="gebyok-artwork-left"
          />
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#F4EDE0] to-transparent" />
        </div>

        <div
          className={`gebyok-wing gebyok-wing-right bg-kawung-linen relative h-full w-1/2 overflow-hidden ${
            isOpening ? 'border-l border-[#8A6D43]/40' : ''
          }`}
        >
          <div className="absolute inset-0 bg-gradient-to-l from-[#EDE3D0]/70 via-[#F4EDE0]/20 to-transparent" />
          <img
            src={STATIC_ART.gebyokGate}
            alt=""
            decoding="sync"
            fetchPriority="high"
            referrerPolicy="no-referrer"
            className="gebyok-artwork-right"
          />
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#F4EDE0] to-transparent" />
        </div>
      </div>

      {/* Subtle fluttering golden butterflies */}
      <div
        className={`animate-butterfly-a pointer-events-none absolute left-[14%] top-[22%] transition-opacity duration-500 ${
          isOpening ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <GoldenButterfly className="h-7 w-8" />
      </div>
      <div
        className={`animate-butterfly-b pointer-events-none absolute right-[14%] top-[30%] hidden transition-opacity duration-500 sm:block ${
          isOpening ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <GoldenButterfly className="h-6 w-7" />
      </div>

      {/* Centered Heirloom Ivory Cover Plaque */}
      <div className="gebyok-plaque relative z-20 mx-4 mt-14 w-full max-w-[292px] rounded-t-[136px] rounded-b-[24px] border border-[#9B7B47]/75 bg-[#FAF6EE]/96 p-2 text-center shadow-[0_24px_64px_rgba(43,31,22,0.22)] sm:mt-16 sm:max-w-[356px] sm:rounded-t-[152px] sm:bg-[#FAF6EE]/93 sm:p-2.5 sm:backdrop-blur-xs">
        <div className="rounded-t-[128px] rounded-b-[18px] border border-[#C6AC80]/70 px-6 pb-6 pt-7 sm:rounded-t-[144px] sm:px-8 sm:pb-7 sm:pt-9">
          <WayangGunungan className="mx-auto mb-3 h-14 w-10 text-[#8F6F3D] sm:mb-4 sm:h-16 sm:w-12" />

          <p className="font-serif text-xs tracking-[0.22em] text-[#6B5542] sm:text-sm">{config.tagline}</p>

          <h1 className="mt-1.5 font-serif text-[2.15rem] font-semibold italic leading-[1.08] tracking-tight text-[#2B1F16] sm:mt-2 sm:text-5xl">
            {config.bride.shortName} <span className="font-normal text-[#8F6F3D]">&amp;</span>{' '}
            {config.groom.shortName}
          </h1>

          <p className="mt-2.5 text-xs font-medium tracking-wide text-[#544132] sm:mt-3 sm:text-sm">{dateLabel}</p>

          <BatikDivider className="my-4" />

          <p className="text-xs text-[#6B5542]">Kepada Yth.</p>
          <p
            data-testid="cover-guest-name"
            className="mt-1 font-serif text-2xl font-semibold leading-snug text-[#2B1F16]"
          >
            {guestName}
          </p>
          <p className="mt-1 text-xs text-[#6B5542]">di Tempat</p>

          <button
            type="button"
            onClick={onOpen}
            className="mt-6 inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2.5 whitespace-nowrap rounded-md bg-[#5C3D26] px-6 py-3 text-sm font-medium tracking-wide text-[#FAF6EE] transition-colors duration-200 hover:bg-[#432B19] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C3D26]"
          >
            <MailOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Buka Undangan</span>
          </button>

          <p className="mt-3.5 inline-flex items-center justify-center gap-1.5 text-xs text-[#6B5542]">
            <Music className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate max-w-[240px]">{config.musicTitle}</span>
          </p>
        </div>
      </div>
    </div>
  );
}
