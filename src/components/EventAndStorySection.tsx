import { useEffect, useState } from 'react';
import { CalendarPlus, Check, Copy, Instagram, MapPin } from 'lucide-react';
import type { EventDetail, WeddingConfig } from '../types/wedding';
import {
  calculateCountdown,
  formatDateIndo,
  generateIcsContent,
  isSafeHttpUrl,
  padTwo,
} from '../utils/weddingLogic';
import { copyTextToClipboard, downloadIcsFile } from '../utils/storage';
import {
  ArchedCard,
  BatikDivider,
  MelatiSprig,
  PortraitArchFrame,
  ResilientImage,
  WayangGunungan,
} from './Ornaments';

interface EventAndStorySectionProps {
  config: WeddingConfig;
}

function EventCard({ event }: { event: EventDetail }) {
  const [copied, setCopied] = useState(false);
  const formattedDate = formatDateIndo(event.dateIso);
  const fullLocation = `${event.venueName}, ${event.address}`;

  const handleCopyAddress = async () => {
    const ok = await copyTextToClipboard(fullLocation);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <ArchedCard showFloralBase>
      <div className="text-center">
        <MelatiSprig className="mx-auto mb-3 h-5 w-14 text-[#8F6F3D]" />
        <h3 className="font-serif text-3xl font-semibold italic text-[#2B1F16] sm:text-4xl">
          {event.title}
        </h3>
        <BatikDivider className="my-4" />

        <p className="font-serif text-xl font-semibold text-[#2B1F16]">{formattedDate}</p>
        <p className="mt-1 text-sm font-medium text-[#544132] tabular-nums">{event.timeRange}</p>

        <div className="mt-5 space-y-1">
          <p className="text-sm font-semibold text-[#2B1F16]">{event.venueName}</p>
          <p className="mx-auto max-w-xs text-sm leading-relaxed text-[#544132]">{event.address}</p>
        </div>

        {event.note && (
          <p className="mx-auto mt-4 max-w-xs text-xs leading-relaxed text-[#6B5542]">{event.note}</p>
        )}

        <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
          {isSafeHttpUrl(event.mapsUrl) && (
            <a
              href={event.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#5C3D26] px-5 py-2.5 text-xs font-medium tracking-wide text-[#FAF6EE] transition-colors duration-200 hover:bg-[#432B19]"
            >
              <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Petunjuk Arah</span>
            </a>
          )}
          <button
            type="button"
            onClick={handleCopyAddress}
            aria-label={`Salin alamat ${event.title}`}
            className="inline-flex min-h-[42px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-md border border-[#9B7B47]/65 bg-transparent px-4 py-2.5 text-xs font-medium tracking-wide text-[#432B19] transition-colors duration-200 hover:bg-[#EFE7D8]"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#2F5D3A]" aria-hidden="true" />
                <span className="text-[#2F5D3A]">Alamat Tersalin</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Salin Alamat</span>
              </>
            )}
          </button>
        </div>
      </div>
    </ArchedCard>
  );
}

export function EventAndStorySection({ config }: EventAndStorySectionProps) {
  const [nowMs, setNowMs] = useState(() => Date.now());
  const [calendarSaved, setCalendarSaved] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const countdown = calculateCountdown(config.weddingDateIso, nowMs);
  const coupleSlug = `${config.bride.shortName}-${config.groom.shortName}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-');

  const handleSaveCalendar = () => {
    const ics = generateIcsContent(config);
    downloadIcsFile(`undangan-${coupleSlug}.ics`, ics);
    setCalendarSaved(true);
    window.setTimeout(() => setCalendarSaved(false), 3000);
  };

  const countdownItems = [
    { label: 'Hari', value: String(countdown.days) },
    { label: 'Jam', value: padTwo(countdown.hours) },
    { label: 'Menit', value: padTwo(countdown.minutes) },
    { label: 'Detik', value: padTwo(countdown.seconds) },
  ];

  return (
    <>
      {/* 1. Sacred Verse & Opening Greeting */}
      <section aria-label="Ayat Suci dan Doa" className="bg-kawung-subtle px-5 py-16 sm:px-10 sm:py-20">
        <div className="mx-auto max-w-md">
          <ArchedCard showFloralBase>
            <div className="text-center">
              <MelatiSprig className="mx-auto mb-4 h-5 w-14 text-[#8F6F3D]" />
              <p className="font-serif text-lg italic text-[#432B19] sm:text-xl">
                {config.greetingArabic}
              </p>
              <BatikDivider className="my-5" />
              <blockquote className="font-serif text-base italic leading-[1.85] text-[#2B1F16] sm:text-lg">
                &ldquo;{config.openingVerse}&rdquo;
              </blockquote>
              <p className="mt-4 text-xs font-medium tracking-wide text-[#6B5542]">
                {config.openingVerseSource}
              </p>
            </div>
          </ArchedCard>
        </div>
      </section>

      {/* 2. Bride & Groom */}
      <section
        id="mempelai"
        aria-labelledby="heading-mempelai"
        className="section-lazy border-t border-[#A6895B]/25 bg-[#F4EDE0] px-6 py-16 text-center sm:px-10 sm:py-20"
      >
        <div className="mx-auto max-w-md">
          <WayangGunungan className="mx-auto mb-3 h-12 w-9 text-[#8F6F3D]" />
          <p className="font-serif text-sm tracking-[0.2em] text-[#6B5542]">Calon Pengantin</p>
          <h2
            id="heading-mempelai"
            className="mt-1 font-serif text-4xl font-semibold italic text-[#2B1F16] sm:text-5xl"
          >
            Mempelai
          </h2>
          <p className="mx-auto mt-4 max-w-sm text-sm leading-relaxed text-[#544132]">
            {config.openingIntro}
          </p>

          {/* Bride */}
          <div className="mt-12">
            <PortraitArchFrame
              src={config.bride.photoUrl}
              alt={`Ilustrasi kartun ${config.bride.fullName}`}
              fallbackLabel={config.bride.fullName}
              imageClassName="object-top origin-[39%_22%] scale-[1.44] translate-x-[11%] translate-y-[1%]"
            />
            <h3 className="mt-6 font-serif text-3xl font-semibold italic text-[#2B1F16]">
              {config.bride.fullName}
            </h3>
            <p className="mx-auto mt-2 max-w-xs text-balance text-sm leading-relaxed text-[#544132]">
              {config.bride.parents}
            </p>
            {config.bride.origin && (
              <p className="mt-1 text-xs text-[#6B5542]">{config.bride.origin}</p>
            )}
            {config.bride.instagram && isSafeHttpUrl(config.bride.instagramUrl) && (
              <a
                href={config.bride.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1.5 inline-flex min-h-[36px] items-center gap-1.5 text-xs font-medium text-[#5C3D26] underline decoration-[#A6895B]/70 underline-offset-4 transition-colors hover:text-[#2B1F16]"
              >
                <Instagram className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{config.bride.instagram}</span>
              </a>
            )}
          </div>

          {/* Ampersand separator */}
          <div className="my-10 flex items-center justify-center gap-4" aria-hidden="true">
            <span className="h-px w-16 bg-[#A6895B]/50" />
            <span className="font-serif text-4xl italic text-[#8F6F3D]">&amp;</span>
            <span className="h-px w-16 bg-[#A6895B]/50" />
          </div>

          {/* Groom */}
          <div>
            <PortraitArchFrame
              src={config.groom.photoUrl}
              alt={`Ilustrasi kartun ${config.groom.fullName}`}
              fallbackLabel={config.groom.fullName}
              imageClassName="object-[50%_12%] scale-[1.04]"
            />
            <h3 className="mt-6 font-serif text-3xl font-semibold italic text-[#2B1F16]">
              {config.groom.fullName}
            </h3>
            <p className="mx-auto mt-2 max-w-xs text-balance text-sm leading-relaxed text-[#544132]">
              {config.groom.parents}
            </p>
            {config.groom.origin && (
              <p className="mt-1 text-xs text-[#6B5542]">{config.groom.origin}</p>
            )}
            {config.groom.instagram && isSafeHttpUrl(config.groom.instagramUrl) && (
              <a
                href={config.groom.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1.5 inline-flex min-h-[36px] items-center gap-1.5 text-xs font-medium text-[#5C3D26] underline decoration-[#A6895B]/70 underline-offset-4 transition-colors hover:text-[#2B1F16]"
              >
                <Instagram className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{config.groom.instagram}</span>
              </a>
            )}
          </div>
        </div>
      </section>

      {/* 3. Save The Date Countdown & Akad Nikah Card */}
      <section
        id="acara"
        aria-labelledby="heading-acara"
        className="bg-kawung-subtle section-lazy border-t border-[#A6895B]/25 px-5 py-16 sm:px-10 sm:py-20"
      >
        <div className="mx-auto max-w-md text-center">
          {/* Featured cartoon couple illustration */}
          <div className="mb-10 overflow-hidden rounded-t-[140px] rounded-b-[20px] border border-[#A6895B]/55 bg-[#EFE7D8] p-2">
            <div className="aspect-[4/3] overflow-hidden rounded-t-[132px] rounded-b-[14px]">
              <ResilientImage
                src={config.coupleHeroPhotoUrl}
                alt={`Ilustrasi kartun ${config.bride.shortName} dan ${config.groom.shortName}`}
                fallbackLabel={`${config.bride.shortName} & ${config.groom.shortName}`}
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>

          <p className="font-serif text-sm tracking-[0.2em] text-[#6B5542]">Save the Date</p>
          <h2
            id="heading-acara"
            className="mt-1 font-serif text-4xl font-semibold italic text-[#2B1F16] sm:text-5xl"
          >
            Menuju Hari Bahagia
          </h2>
          <p className="mt-2 text-sm text-[#544132]">
            {formatDateIndo(config.weddingDateIso)}
          </p>

          {countdown.isPast ? (
            <p className="mt-6 border-y border-[#A6895B]/40 py-4 font-serif text-xl italic text-[#432B19]">
              Hari bahagia telah tiba. Terima kasih atas doa restu Anda.
            </p>
          ) : (
            <div
              data-testid="countdown-grid"
              className="mt-6 grid grid-cols-4 gap-2.5 sm:gap-3"
              aria-label="Hitung mundur menuju hari pernikahan"
            >
              {countdownItems.map((item) => (
                <div
                  key={item.label}
                  className="rounded-md border border-[#A6895B]/50 bg-[#FAF6EE] px-2 py-3.5 text-center"
                >
                  <p className="font-serif text-3xl font-semibold leading-none text-[#432B19] tabular-nums sm:text-4xl">
                    {item.value}
                  </p>
                  <p className="mt-1.5 text-xs text-[#6B5542]">{item.label}</p>
                </div>
              ))}
            </div>
          )}

          <button
            type="button"
            onClick={handleSaveCalendar}
            className="mt-6 inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#5C3D26] px-6 py-2.5 text-xs font-medium tracking-wide text-[#FAF6EE] transition-colors duration-200 hover:bg-[#432B19]"
          >
            {calendarSaved ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>File Kalender Diunduh</span>
              </>
            ) : (
              <>
                <CalendarPlus className="h-4 w-4" aria-hidden="true" />
                <span>Simpan ke Kalender</span>
              </>
            )}
          </button>

          <div className="mt-14">
            <EventCard event={config.akad} />
          </div>
        </div>
      </section>

      {/* 4. Love Story Timeline */}
      <section
        id="kisah"
        aria-labelledby="heading-kisah"
        className="section-lazy border-t border-[#A6895B]/25 bg-[#F4EDE0] px-6 py-16 text-center sm:px-10 sm:py-20"
      >
        <div className="mx-auto max-w-md">
          <MelatiSprig className="mx-auto mb-3 h-5 w-14 text-[#8F6F3D]" />
          <p className="font-serif text-sm tracking-[0.2em] text-[#6B5542]">Perjalanan Kami</p>
          <h2
            id="heading-kisah"
            className="mt-1 font-serif text-4xl font-semibold italic text-[#2B1F16] sm:text-5xl"
          >
            Kisah Cinta
          </h2>

          <ol className="mt-10 divide-y divide-[#A6895B]/30 border-y border-[#A6895B]/30 text-left">
            {config.stories.map((chapter, idx) => (
              <li key={chapter.id} className="py-7">
                <p className="text-xs font-medium tracking-wide text-[#6B5542] tabular-nums">
                  {padTwo(idx + 1)} <span aria-hidden="true">·</span> {chapter.year}
                </p>
                <h3 className="mt-1 font-serif text-2xl font-semibold text-[#2B1F16]">
                  {chapter.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#544132]">{chapter.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
