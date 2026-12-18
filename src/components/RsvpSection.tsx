import { STATIC_ART } from '../data/defaultWedding';
import type { WeddingConfig } from '../types/wedding';
import { BatikDivider, PortraitArchFrame, WayangGunungan } from './Ornaments';

interface RsvpSectionProps {
  config: WeddingConfig;
}

export function RsvpSection({ config }: RsvpSectionProps) {
  return (
    <footer
      id="penutup"
      className="section-lazy relative overflow-hidden border-t border-[#A6895B]/25 bg-[#F4EDE0] px-6 pb-28 pt-16 text-center sm:px-10 lg:pb-20"
    >
      <div className="relative z-10 mx-auto max-w-md">
        <PortraitArchFrame
          src={config.coupleHeroPhotoUrl}
          alt={`Ilustrasi kartun ${config.bride.shortName} dan ${config.groom.shortName}`}
          fallbackLabel={`${config.bride.shortName} & ${config.groom.shortName}`}
          className="h-64 w-52 sm:h-72 sm:w-56"
          imageClassName="object-[50%_38%] scale-[1.12]"
        />

          <p className="mx-auto mt-8 max-w-sm text-sm leading-relaxed text-[#544132]">
            {config.closingMessage}
          </p>
          <p className="mt-3 font-serif text-lg italic text-[#432B19]">{config.closingJavanese}</p>
          <p className="mt-4 font-serif text-base italic text-[#544132]">
            Wassalamu&apos;alaikum Warahmatullahi Wabarakatuh
          </p>

          <BatikDivider className="my-6" />

          <p className="text-xs tracking-wide text-[#6B5542]">Kami yang berbahagia</p>
          <p className="mt-1.5 font-serif text-4xl font-semibold italic text-[#2B1F16]">
            {config.bride.shortName} <span className="font-normal text-[#8F6F3D]">&amp;</span>{' '}
            {config.groom.shortName}
          </p>

          <div className="mt-5 grid grid-cols-1 gap-3 text-xs leading-relaxed text-[#544132] sm:grid-cols-2">
            <p>{config.brideFamilyLabel}</p>
            <p>{config.groomFamilyLabel}</p>
          </div>

          <WayangGunungan className="mx-auto mt-8 h-12 w-9 text-[#8F6F3D]/80" />
        </div>

        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-32 overflow-hidden opacity-80 sm:h-36"
          aria-hidden="true"
        >
          <img
            src={STATIC_ART.floralVignette}
            alt=""
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            className="floral-blend h-full w-full object-cover object-bottom"
          />
        </div>
      </footer>
  );
}
