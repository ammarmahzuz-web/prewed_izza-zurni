import { CHAPTERS, STATIC_ART } from '../data/defaultWedding';
import type { WeddingConfig } from '../types/wedding';
import { formatDateIndo } from '../utils/weddingLogic';
import { GoldenButterfly, WayangGunungan, WhiteDove } from './Ornaments';

interface DesktopStageProps {
  config: WeddingConfig;
  activeChapterId: string;
}

export function DesktopStage({ config, activeChapterId }: DesktopStageProps) {
  const dateLabel = formatDateIndo(config.weddingDateIso);

  return (
    <aside
      aria-label="Ilustrasi Pendopo Joglo dan Navigasi Bab"
      className="relative hidden overflow-hidden border-r border-[#A6895B]/30 bg-[#F4EDE0] lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-[54%] lg:flex-col lg:justify-between xl:w-[58%]"
    >
      {/* Full-bleed panoramic Joglo pendopo illustration */}
      <div className="absolute inset-0">
        <img
          src={STATIC_ART.jogloWide}
          alt="Ilustrasi pendopo Joglo adat Jawa bernuansa gading dan emas"
          decoding="async"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center"
        />
        <div className="scrim-stage-bottom absolute inset-0" />
        {/* Delicate archival inner frame line */}
        <div className="pointer-events-none absolute inset-6 border border-[#A6895B]/35" />
      </div>

      {/* Subtle ambient doves & butterflies */}
      <div className="animate-dove-left pointer-events-none absolute left-[16%] top-[24%] z-10">
        <WhiteDove className="h-8 w-12" />
      </div>
      <div className="animate-dove-right pointer-events-none absolute right-[14%] top-[20%] z-10">
        <WhiteDove className="h-7 w-11" flipped />
      </div>
      <div className="animate-butterfly-a pointer-events-none absolute left-[28%] top-[40%] z-10">
        <GoldenButterfly className="h-6 w-7" />
      </div>
      <div className="animate-butterfly-b pointer-events-none absolute right-[24%] top-[46%] z-10">
        <GoldenButterfly className="h-5 w-6" />
      </div>

      {/* Top quiet emblem */}
      <div className="relative z-10 flex items-center justify-between px-12 pt-11">
        <div className="flex items-center gap-3 text-[#432B19]">
          <WayangGunungan className="h-10 w-7 text-[#7F643A]" />
          <span className="font-serif text-lg font-semibold tracking-wide whitespace-nowrap">
            {config.bride.shortName} &amp; {config.groom.shortName}
          </span>
        </div>
        <p className="text-xs font-medium tracking-wide text-[#544132] whitespace-nowrap">
          Adat Jawa Klasik · {config.city}
        </p>
      </div>

      {/* Bottom editorial lockup & chapter index over measured dark scrim */}
      <div className="relative z-10 px-12 pb-11 text-[#FAF6EE]">
        <p className="font-serif text-sm tracking-[0.22em] text-[#E8DEC9]">{config.tagline}</p>
        <p className="mt-1.5 font-serif text-5xl font-semibold italic leading-none tracking-tight text-[#FAF6EE] xl:text-6xl">
          {config.bride.shortName} <span className="font-normal text-[#D9C193]">&amp;</span>{' '}
          {config.groom.shortName}
        </p>
        <p className="mt-3 text-sm tracking-wide text-[#EFE6D5]">
          {dateLabel} <span aria-hidden="true">·</span> {config.city}
        </p>

        <nav
          aria-label="Navigasi bagian undangan"
          className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#E8DEC9]/30 pt-4"
        >
          {CHAPTERS.map((chapter) => {
            const isActive = chapter.id === activeChapterId;
            return (
              <a
                key={chapter.id}
                href={`#${chapter.id}`}
                aria-current={isActive ? 'true' : undefined}
                className={`inline-flex items-center gap-1.5 whitespace-nowrap border-b pb-0.5 text-xs tracking-wide transition-colors duration-200 ${
                  isActive
                    ? 'border-[#E8DEC9] font-semibold text-[#FAF6EE]'
                    : 'border-transparent text-[#E8DEC9]/80 hover:border-[#E8DEC9]/60 hover:text-[#FAF6EE]'
                }`}
              >
                <span className="tabular-nums opacity-75">{chapter.index}</span>
                <span>{chapter.label}</span>
              </a>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
