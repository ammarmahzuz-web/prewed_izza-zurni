import { useState, type ReactNode } from 'react';
import { STATIC_ART } from '../data/defaultWedding';

export function WayangGunungan({
  className = 'w-14 h-20 text-[#9B7B47]',
  solid = false,
}: {
  className?: string;
  solid?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 120 176"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer Kayon silhouette */}
      <path
        d="M60 6C60 6 44 26 30 48C17 69 9 91 9 111C9 125 16 136 25 142L21 151H99L95 142C104 136 111 125 111 111C111 91 103 69 90 48C76 26 60 6 60 6Z"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
        fill={solid ? '#FAF6EE' : 'currentColor'}
        fillOpacity={solid ? '0.98' : '0.06'}
      />
      {/* Inner double contour */}
      <path
        d="M60 15C52 26 42 40 34 54C23 73 16 93 16 110C16 122 22 131 31 136H89C98 131 104 122 104 110C104 93 97 73 86 54C78 40 68 26 60 15Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {/* Stepped throne pedestal (gapura base) */}
      <rect x="29" y="124" width="62" height="12" rx="1" stroke="currentColor" strokeWidth="1.3" />
      <rect x="37" y="109" width="46" height="15" rx="1" stroke="currentColor" strokeWidth="1.3" />
      <path d="M53 124V115.5C53 112.8 56.1 111 60 111C63.9 111 67 112.8 67 115.5V124" stroke="currentColor" strokeWidth="1.3" />
      <line x1="60" y1="111" x2="60" y2="124" stroke="currentColor" strokeWidth="1" />
      <line x1="39" y1="124" x2="39" y2="136" stroke="currentColor" strokeWidth="1" />
      <line x1="49" y1="124" x2="49" y2="136" stroke="currentColor" strokeWidth="1" />
      <line x1="71" y1="124" x2="71" y2="136" stroke="currentColor" strokeWidth="1" />
      <line x1="81" y1="124" x2="81" y2="136" stroke="currentColor" strokeWidth="1" />
      {/* Base trim & central wooden stem (gapit) */}
      <rect x="24" y="142" width="72" height="5" stroke="currentColor" strokeWidth="1.2" />
      <line x1="60" y1="151" x2="60" y2="171" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" />
      <line x1="50" y1="156" x2="70" y2="156" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />

      {/* Central Kalpataru trunk */}
      <path d="M60 109V31" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
      {/* Crown lotus */}
      <path
        d="M60 22C64 28 64 36 60 41C56 36 56 28 60 22Z"
        stroke="currentColor"
        strokeWidth="1.2"
        fill="currentColor"
        fillOpacity="0.18"
      />
      {/* Symmetrical spiraling ukel branches — upper */}
      <path
        d="M60 48C51 44 43 47 41 55C40 60 44 63 48 61C51 59 50 55 47 55"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M60 48C69 44 77 47 79 55C80 60 76 63 72 61C69 59 70 55 73 55"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {/* Symmetrical spiraling ukel branches — mid */}
      <path
        d="M60 70C46 64 31 70 28 82C26 89 32 94 38 91C42 89 42 83 37 82C34 81 32 84 34 86"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M60 70C74 64 89 70 92 82C94 89 88 94 82 91C78 89 78 83 83 82C86 81 88 84 86 86"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Symmetrical spiraling ukel branches — lower */}
      <path
        d="M60 91C47 89 33 94 25 104C21 110 24 117 30 116C34 115 35 111 32 109"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M60 91C73 89 87 94 95 104C99 110 96 117 90 116C86 115 85 111 88 109"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {/* Central diamond Kala medallion */}
      <path
        d="M60 69L69 78L60 87L51 78L60 69Z"
        stroke="currentColor"
        strokeWidth="1.4"
        fill="#FAF6EE"
      />
      <circle cx="60" cy="78" r="2.8" fill="currentColor" />
      {/* Accent seeds (cecek) */}
      <circle cx="48" cy="39" r="1.4" fill="currentColor" />
      <circle cx="72" cy="39" r="1.4" fill="currentColor" />
      <circle cx="38" cy="65" r="1.4" fill="currentColor" />
      <circle cx="82" cy="65" r="1.4" fill="currentColor" />
      <circle cx="46" cy="99" r="1.4" fill="currentColor" />
      <circle cx="74" cy="99" r="1.4" fill="currentColor" />
    </svg>
  );
}

export function BatikDivider({ className = 'my-6' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span className="h-px w-14 bg-[#A6895B]/50 sm:w-20" />
      <svg viewBox="0 0 28 28" className="h-4 w-4 text-[#9B7B47]" fill="none">
        <path d="M14 2L19 14L14 26L9 14L14 2Z" stroke="currentColor" strokeWidth="1.1" />
        <path d="M2 14L14 9L26 14L14 19L2 14Z" stroke="currentColor" strokeWidth="1.1" />
        <circle cx="14" cy="14" r="2" fill="currentColor" />
      </svg>
      <span className="h-px w-14 bg-[#A6895B]/50 sm:w-20" />
    </div>
  );
}

export function MelatiSprig({ className = 'w-12 h-5 text-[#9B7B47]' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 24" fill="none" className={className} aria-hidden="true">
      <path d="M6 12C15 12 21 6 32 6C43 6 49 12 58 12" stroke="currentColor" strokeWidth="1.1" />
      <path d="M12 16C19 16 24 11 32 11C40 11 45 16 52 16" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.6" />
      <circle cx="32" cy="6" r="2.6" fill="#FAF6EE" stroke="currentColor" strokeWidth="1.1" />
      <circle cx="21" cy="9" r="1.8" fill="currentColor" fillOpacity="0.7" />
      <circle cx="43" cy="9" r="1.8" fill="currentColor" fillOpacity="0.7" />
      <circle cx="32" cy="15" r="1.5" fill="currentColor" />
    </svg>
  );
}

export function GoldenButterfly({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 32" fill="none" className={className} aria-hidden="true">
      <g className="animate-wing">
        <path
          d="M20 15C16 7 6 3 4 10C2 16 10 19 16 18C10 20 7 26 12 28C16 29 19 23 20 19Z"
          fill="#D9C193"
          fillOpacity="0.88"
          stroke="#8C6D3F"
          strokeWidth="0.9"
        />
        <path
          d="M20 15C24 7 34 3 36 10C38 16 30 19 24 18C30 20 33 26 28 28C24 29 21 23 20 19Z"
          fill="#D9C193"
          fillOpacity="0.88"
          stroke="#8C6D3F"
          strokeWidth="0.9"
        />
        <ellipse cx="20" cy="17" rx="1.1" ry="5.5" fill="#5C3D26" />
      </g>
    </svg>
  );
}

export function WhiteDove({ className = 'w-12 h-8', flipped = false }: { className?: string; flipped?: boolean }) {
  return (
    <svg
      viewBox="0 0 64 40"
      fill="none"
      className={`${className} ${flipped ? '-scale-x-100' : ''}`}
      aria-hidden="true"
    >
      <path
        d="M52 17C46 16 42 18 37 21C33 13 24 6 12 4C18 11 22 17 24 23C17 22 10 23 5 26C13 27 20 27 27 27C22 31 17 34 11 36C21 35 30 32 37 26C42 25 47 23 52 20L58 19L52 17Z"
        fill="#FFFDF9"
        fillOpacity="0.92"
        stroke="#B8A37E"
        strokeWidth="0.7"
      />
    </svg>
  );
}

/**
 * Ornate Javanese scalloped palace-frame ivory card inspired by classic Keraton stationery.
 * Uses pure inline SVG double-line hairline border behind responsive content.
 */
export function ScallopedCard({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`relative ${className}`}>
      <svg
        viewBox="0 0 360 540"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full sm:drop-shadow-[0_18px_38px_rgba(58,39,24,0.14)]"
        aria-hidden="true"
      >
        <path
          d="M72 8 H288 C288 32 308 50 336 50 V490 C308 490 288 508 288 532 H72 C72 508 52 490 24 490 V50 C52 50 72 32 72 8 Z"
          fill="#FAF6EE"
          fillOpacity="0.96"
          stroke="#9B7B47"
          strokeWidth="1.6"
        />
        <path
          d="M78 16 H282 C282 37 300 56 327 56 V484 C300 484 282 503 282 524 H78 C78 503 60 484 33 484 V56 C60 56 78 37 78 16 Z"
          fill="none"
          stroke="#BFA374"
          strokeWidth="0.9"
        />
        {/* Corner rosette accents */}
        <circle cx="44" cy="40" r="2.2" fill="#A6895B" />
        <circle cx="316" cy="40" r="2.2" fill="#A6895B" />
        <circle cx="44" cy="500" r="2.2" fill="#A6895B" />
        <circle cx="316" cy="500" r="2.2" fill="#A6895B" />
      </svg>
      <div className="relative z-10">{children}</div>
    </div>
  );
}

/**
 * Soft arched heirloom stationery card with double antique-gold hairline and optional
 * watercolor floral-and-Joglo vignette melted into the warm ivory paper.
 */
export function ArchedCard({
  children,
  showFloralBase = false,
  className = '',
}: {
  children: ReactNode;
  showFloralBase?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`card-arch-radius relative overflow-hidden border border-[#A6895B]/55 bg-[#FAF6EE] p-3 shadow-[0_12px_36px_rgba(67,43,25,0.06)] ${className}`}
    >
      <div className="card-arch-radius relative overflow-hidden border border-[#C6AC80]/55 bg-[#FAF6EE]">
        <div className={`relative z-10 px-6 pt-12 sm:px-9 sm:pt-14 ${showFloralBase ? 'pb-4' : 'pb-12'}`}>
          {children}
        </div>
        {showFloralBase && (
          <div className="pointer-events-none relative -mt-2 h-32 w-full overflow-hidden sm:h-40" aria-hidden="true">
            <img
              src={STATIC_ART.floralVignette}
              alt=""
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="floral-blend h-full w-full object-cover object-bottom"
            />
          </div>
        )}
      </div>
    </div>
  );
}

export function ResilientImage({
  src,
  alt,
  fallbackLabel,
  className = '',
  loading = 'lazy',
}: {
  src: string;
  alt: string;
  fallbackLabel?: string;
  className?: string;
  loading?: 'eager' | 'lazy';
}) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#EFE7D8] p-6 text-center text-[#6B5542] ${className}`}
      >
        <WayangGunungan className="mb-3 h-12 w-9 text-[#A6895B]/75" />
        <span className="font-serif text-base italic">{fallbackLabel ?? alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export function PortraitArchFrame({
  src,
  alt,
  fallbackLabel,
  className = 'h-72 w-56 sm:h-80 sm:w-64',
  imageClassName = 'object-top',
}: {
  src: string;
  alt: string;
  fallbackLabel: string;
  className?: string;
  imageClassName?: string;
}) {
  return (
    <div className={`portrait-arch-clip relative mx-auto border border-[#A6895B]/70 bg-[#F4EDE0] p-2 ${className}`}>
      <div className="portrait-arch-clip h-full w-full overflow-hidden border border-[#C6AC80]/60 bg-[#EAE0CE]">
        <ResilientImage
          src={src}
          alt={alt}
          fallbackLabel={fallbackLabel}
          className={`h-full w-full object-cover ${imageClassName}`}
        />
      </div>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-2 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 border border-[#9B7B47] bg-[#FAF6EE]"
      />
    </div>
  );
}
