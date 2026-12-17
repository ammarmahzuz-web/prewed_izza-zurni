import { ChevronDown } from 'lucide-react';
import { STATIC_ART } from '../data/defaultWedding';
import type { WeddingConfig } from '../types/wedding';
import { formatDateIndo } from '../utils/weddingLogic';
import {
  BatikDivider,
  GoldenButterfly,
  ScallopedCard,
  WayangGunungan,
  WhiteDove,
} from './Ornaments';

interface HeroSectionProps {
  config: WeddingConfig;
  guestName: string;
  isPersonalized: boolean;
}

export function HeroSection({ config, guestName, isPersonalized }: HeroSectionProps) {
  const dateLabel = formatDateIndo(config.weddingDateIso);

  return (
    <section
      id="pembuka"
      aria-label="Pembuka Undangan"
      className="bg-kawung-subtle relative flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden px-5 pb-36 pt-16 sm:px-8 sm:pb-40"
    >
      {/* Luminous Joglo pendopo backdrop behind the scalloped Javanese invitation card */}
      <div className="pointer-events-none absolute inset-x-0 top-0 bottom-16" aria-hidden="true">
        <img
          src={STATIC_ART.jogloWide}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-bottom opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#FAF6EE]/78 via-[#FAF6EE]/30 to-[#FAF6EE]" />
      </div>

      {/* Gliding doves & fluttering butterflies */}
      <div className="animate-dove-left pointer-events-none absolute left-6 top-16 z-10 sm:left-10">
        <WhiteDove className="h-7 w-11" />
      </div>
      <div className="animate-dove-right pointer-events-none absolute right-6 top-20 z-10 sm:right-10">
        <WhiteDove className="h-6 w-10" flipped />
      </div>
      <div className="animate-butterfly-a pointer-events-none absolute left-10 top-40 z-20">
        <GoldenButterfly className="h-6 w-7" />
      </div>
      <div className="animate-butterfly-b pointer-events-none absolute right-10 bottom-44 z-20">
        <GoldenButterfly className="h-5 w-6" />
      </div>

      {/* Ornate scalloped cream-and-gold invitation card (echoing the Javanese reference) */}
      <div className="animate-fade-rise relative z-10 w-full max-w-[360px] sm:max-w-[390px]">
        <ScallopedCard className="rounded-[24px] px-9 pb-14 pt-12 text-center sm:px-11 sm:pb-16 sm:pt-14">
          <WayangGunungan className="mx-auto mb-5 h-24 w-16 text-[#8F6F3D] sm:h-28 sm:w-20" />

          <p className="font-serif text-sm tracking-[0.22em] text-[#6B5542]">{config.tagline}</p>

          <h1 className="mt-2.5 font-serif text-5xl font-semibold italic leading-[1.06] tracking-tight text-[#2B1F16] sm:text-[3.4rem]">
            {config.bride.shortName} <span className="font-normal text-[#8F6F3D]">&amp;</span>{' '}
            {config.groom.shortName}
          </h1>

          <p className="mt-4 text-sm font-medium tracking-wide text-[#544132]">{dateLabel}</p>
          <p className="mt-1 text-xs text-[#6B5542]">{config.city}</p>

          <BatikDivider className="my-6" />

          <p className="text-xs text-[#6B5542]">Kepada Yth.</p>
          <p className="mt-1 font-serif text-2xl font-semibold text-[#2B1F16]">{guestName}</p>
        </ScallopedCard>

        {/* Symmetrical flanking solid Wayang Gunungan at the base corners of the card */}
        <WayangGunungan
          solid
          className="pointer-events-none absolute -bottom-4 -left-4 z-20 h-28 w-20 -rotate-12 text-[#7F643A] drop-shadow-[0_6px_14px_rgba(43,31,22,0.14)] sm:-left-7 sm:h-32 sm:w-24"
        />
        <WayangGunungan
          solid
          className="pointer-events-none absolute -bottom-4 -right-4 z-20 h-28 w-20 rotate-12 text-[#7F643A] drop-shadow-[0_6px_14px_rgba(43,31,22,0.14)] sm:-right-7 sm:h-32 sm:w-24"
        />
      </div>

      {/* Seamless watercolor floral & miniature Joglo garland along the bottom edge */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-36 overflow-hidden sm:h-40"
        aria-hidden="true"
      >
        <img
          src={STATIC_ART.floralVignette}
          alt=""
          referrerPolicy="no-referrer"
          className="floral-blend h-full w-full object-cover object-bottom"
        />
      </div>

      {/* Scroll cue & subtle sample-preview notice positioned in calm space above the florals */}
      <div className="relative z-20 mt-7 flex flex-col items-center text-center">
        <a
          href="#mempelai"
          className="inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap px-4 py-2 text-xs font-medium tracking-wide text-[#432B19] transition-colors hover:text-[#2B1F16]"
        >
          <span>Gulir ke Bawah</span>
          <ChevronDown className="animate-gentle-bob h-4 w-4" aria-hidden="true" />
        </a>
        {!isPersonalized && config.isSampleNoticeVisible && (
          <p className="mt-1 text-xs text-[#6B5542]">
            Tampilan contoh · Foto &amp; kata dapat diubah kapan saja
          </p>
        )}
      </div>
    </section>
  );
}
