import { useEffect, useRef, useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Copy,
  ExternalLink,
  Gift,
  ImagePlus,
  Video,
  X,
} from 'lucide-react';
import type { EditorTab, GallerySlot, WeddingConfig } from '../types/wedding';
import { copyTextToClipboard } from '../utils/storage';
import { isSafeHttpUrl, padTwo } from '../utils/weddingLogic';
import { BatikDivider, MelatiSprig, ResilientImage, WayangGunungan } from './Ornaments';

interface GalleryAndGiftSectionProps {
  config: WeddingConfig;
  isPersonalized: boolean;
  onOpenEditor: (tab: EditorTab) => void;
}

export function GalleryAndGiftSection({
  config,
  isPersonalized,
  onOpenEditor,
}: GalleryAndGiftSectionProps) {
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);
  const [giftOpen, setGiftOpen] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [streamNotice, setStreamNotice] = useState(false);
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  const filledPhotos = config.gallery
    .map((slot, idx) => ({ slot, originalIndex: idx }))
    .filter((entry): entry is { slot: GallerySlot & { imageUrl: string }; originalIndex: number } =>
      Boolean(entry.slot.imageUrl),
    );

  const activeFilledPos =
    activePhotoIndex === null
      ? -1
      : filledPhotos.findIndex((entry) => entry.originalIndex === activePhotoIndex);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (activeFilledPos >= 0 && !dialog.open) {
      dialog.showModal();
    } else if (activeFilledPos < 0 && dialog.open) {
      dialog.close();
    }
  }, [activeFilledPos]);

  useEffect(() => {
    if (activeFilledPos < 0 || filledPhotos.length <= 1) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') {
        const next = filledPhotos[(activeFilledPos + 1) % filledPhotos.length];
        setActivePhotoIndex(next.originalIndex);
      } else if (event.key === 'ArrowLeft') {
        const prev = filledPhotos[(activeFilledPos - 1 + filledPhotos.length) % filledPhotos.length];
        setActivePhotoIndex(prev.originalIndex);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeFilledPos, filledPhotos]);

  const handleCopy = async (id: string, value: string) => {
    const ok = await copyTextToClipboard(value);
    if (ok) {
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2400);
    }
  };

  const activeEntry = activeFilledPos >= 0 ? filledPhotos[activeFilledPos] : null;
  const visibleGallery = isPersonalized
    ? config.gallery.filter((item) => Boolean(item.imageUrl))
    : config.gallery;

  return (
    <>
      {/* 1. Galeri Foto */}
      <section
        id="galeri"
        aria-labelledby="heading-galeri"
        className="bg-kawung-subtle border-t border-[#A6895B]/25 px-5 py-16 text-center sm:px-10 sm:py-20"
      >
        <div className="mx-auto max-w-md">
          <MelatiSprig className="mx-auto mb-3 h-5 w-14 text-[#8F6F3D]" />
          <p className="font-serif text-sm tracking-[0.2em] text-[#6B5542]">Momen Berharga</p>
          <h2
            id="heading-galeri"
            className="mt-1 font-serif text-4xl font-semibold italic text-[#2B1F16] sm:text-5xl"
          >
            Galeri Foto
          </h2>
          {!isPersonalized && (
            <p className="mt-2.5 text-xs leading-relaxed text-[#6B5542]">
              Menampilkan foto contoh bernuansa adat Jawa. Klik ruang kosong atau menu Sesuaikan untuk mengganti dengan foto asli Anda.
            </p>
          )}

          <div className="mt-10 grid grid-cols-2 gap-3.5 text-left sm:gap-4">
            {visibleGallery.map((slot) => {
              const slotIndex = config.gallery.findIndex((g) => g.id === slot.id);
              const isWide = slotIndex === 2 || slotIndex === 3;
              if (slot.imageUrl) {
                return (
                  <figure
                    key={slot.id}
                    className={isWide ? 'col-span-2' : 'col-span-1'}
                  >
                    <button
                      type="button"
                      onClick={() => setActivePhotoIndex(slotIndex)}
                      aria-label={`Lihat foto ${padTwo(slotIndex + 1)}: ${slot.caption}`}
                      className={`group block w-full cursor-pointer overflow-hidden rounded-lg border border-[#A6895B]/45 bg-[#EFE7D8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C3D26] ${
                        slotIndex === 3 ? 'aspect-[16/10]' : slotIndex === 2 ? 'aspect-[4/3]' : 'aspect-[3/4]'
                      }`}
                    >
                      <ResilientImage
                        src={slot.imageUrl}
                        alt={slot.caption}
                        fallbackLabel={slot.placeholderLabel}
                        className={`h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] ${
                          isWide ? 'object-center' : 'object-top'
                        }`}
                      />
                    </button>
                    <figcaption className="mt-1.5 font-serif text-xs italic text-[#6B5542]">
                      {padTwo(slotIndex + 1)} <span aria-hidden="true">·</span> {slot.caption}
                    </figcaption>
                  </figure>
                );
              }

              return (
                <div key={slot.id} className="col-span-1">
                  <button
                    type="button"
                    onClick={() => onOpenEditor('foto')}
                    aria-label={`Unggah foto untuk ${slot.placeholderLabel}`}
                    className="flex aspect-[3/4] w-full cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed border-[#A6895B]/65 bg-[#F4EDE0]/85 p-4 text-center text-[#6B5542] transition-colors duration-200 hover:border-[#5C3D26] hover:bg-[#EFE7D8] hover:text-[#432B19]"
                  >
                    <WayangGunungan className="mb-3 h-10 w-7 text-[#A6895B]/75" />
                    <span className="font-serif text-base font-semibold italic text-[#432B19]">
                      {slot.placeholderLabel}
                    </span>
                    <span className="mt-1 text-xs text-[#6B5542]">{slot.caption}</span>
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-[#5C3D26]">
                      <ImagePlus className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Isi Foto</span>
                    </span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Accessible Fullscreen Gallery Lightbox */}
      <dialog
        ref={dialogRef}
        aria-label="Pratinjau foto galeri"
        onCancel={(event) => {
          event.preventDefault();
          setActivePhotoIndex(null);
        }}
        onClick={(event) => {
          if (event.target === dialogRef.current) {
            setActivePhotoIndex(null);
          }
        }}
        className="m-auto w-[min(94vw,840px)] max-w-none overflow-hidden rounded-xl border border-[#A6895B]/50 bg-[#231810] p-0 text-[#FAF6EE] shadow-2xl"
      >
        {activeEntry && (
          <div className="flex flex-col">
            <div className="flex items-center justify-between border-b border-[#FAF6EE]/15 px-5 py-3.5">
              <p className="text-xs text-[#E8DEC9] tabular-nums">
                {padTwo(activeFilledPos + 1)} / {padTwo(filledPhotos.length)}{' '}
                <span aria-hidden="true">·</span> {activeEntry.slot.caption}
              </p>
              <button
                type="button"
                onClick={() => setActivePhotoIndex(null)}
                aria-label="Tutup pratinjau foto"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-md text-[#FAF6EE] transition-colors hover:bg-[#FAF6EE]/10"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="relative flex max-h-[72dvh] items-center justify-center bg-[#1A120C] p-4">
              <img
                src={activeEntry.slot.imageUrl}
                alt={activeEntry.slot.caption}
                referrerPolicy="no-referrer"
                className="max-h-[66dvh] w-auto rounded-md object-contain"
              />
              {filledPhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      const prev =
                        filledPhotos[(activeFilledPos - 1 + filledPhotos.length) % filledPhotos.length];
                      setActivePhotoIndex(prev.originalIndex);
                    }}
                    aria-label="Foto sebelumnya"
                    className="absolute left-3 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-[#231810]/80 text-[#FAF6EE] transition-colors hover:bg-[#5C3D26]"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const next = filledPhotos[(activeFilledPos + 1) % filledPhotos.length];
                      setActivePhotoIndex(next.originalIndex);
                    }}
                    aria-label="Foto berikutnya"
                    className="absolute right-3 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-[#231810]/80 text-[#FAF6EE] transition-colors hover:bg-[#5C3D26]"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </dialog>

      {/* 2. Live Streaming & Wedding Gift */}
      <section
        aria-label="Siaran Langsung dan Tanda Kasih"
        className="border-t border-[#A6895B]/25 bg-[#F4EDE0] px-6 py-16 text-center sm:px-10 sm:py-20"
      >
        <div className="mx-auto max-w-md space-y-16">
          {config.livestream.enabled && (
            <div>
              <Video className="mx-auto mb-3 h-5 w-5 text-[#8F6F3D]" aria-hidden="true" />
              <h2 className="font-serif text-3xl font-semibold italic text-[#2B1F16] sm:text-4xl">
                Siaran Langsung
              </h2>
              <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-[#544132]">
                {config.livestream.note}
              </p>
              <p className="mt-4 text-xs font-medium text-[#432B19]">
                {config.livestream.platform} <span aria-hidden="true">·</span>{' '}
                {config.livestream.dateLabel} <span aria-hidden="true">·</span>{' '}
                {config.livestream.timeLabel}
              </p>
              <div className="mt-5">
                {isSafeHttpUrl(config.livestream.url) ? (
                  <a
                    href={config.livestream.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center justify-center gap-2 whitespace-nowrap rounded-md border border-[#5C3D26] px-5 py-2.5 text-xs font-medium tracking-wide text-[#5C3D26] transition-colors hover:bg-[#5C3D26] hover:text-[#FAF6EE]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Tonton Siaran</span>
                  </a>
                ) : (
                  <div className="flex flex-col items-center">
                    <button
                      type="button"
                      onClick={() => setStreamNotice((prev) => !prev)}
                      className="inline-flex min-h-[42px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-md border border-[#9B7B47]/70 px-5 py-2.5 text-xs font-medium tracking-wide text-[#432B19] transition-colors hover:bg-[#EAE0CE]"
                    >
                      <span>Tonton Siaran</span>
                    </button>
                    {streamNotice && (
                      <p className="mt-2.5 max-w-xs text-xs text-[#6B5542]">
                        Tautan siaran langsung belum diisi. Tambahkan melalui menu{' '}
                        <button
                          type="button"
                          onClick={() => onOpenEditor('acara')}
                          className="cursor-pointer font-medium text-[#5C3D26] underline underline-offset-2"
                        >
                          Sesuaikan
                        </button>
                        .
                      </p>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}

          <BatikDivider className="my-0" />

          {/* Wedding Gift */}
          <div>
            <Gift className="mx-auto mb-3 h-5 w-5 text-[#8F6F3D]" aria-hidden="true" />
            <h2 className="font-serif text-3xl font-semibold italic text-[#2B1F16] sm:text-4xl">
              Tanda Kasih
            </h2>
            <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-[#544132]">
              {config.giftIntro}
            </p>

            <button
              type="button"
              aria-expanded={giftOpen}
              aria-controls="wedding-gift-panel"
              onClick={() => setGiftOpen((prev) => !prev)}
              className="mt-6 inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#5C3D26] px-6 py-2.5 text-xs font-medium tracking-wide text-[#FAF6EE] transition-colors duration-200 hover:bg-[#432B19]"
            >
              <span>{giftOpen ? 'Sembunyikan Tanda Kasih' : 'Kirim Tanda Kasih'}</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${giftOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>

            {giftOpen && (
              <div
                id="wedding-gift-panel"
                className="animate-fade-rise mt-8 divide-y divide-[#A6895B]/35 border-y border-[#A6895B]/35 text-left"
              >
                {config.giftAccounts.map((account) => {
                  const isCopied = copiedId === account.id;
                  const cleanDigits = account.accountNumber.replace(/\s+/g, '');
                  return (
                    <div
                      key={account.id}
                      className="flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-semibold tracking-wide text-[#6B5542]">
                          {account.provider}
                        </p>
                        <p className="mt-0.5 font-serif text-2xl font-semibold text-[#2B1F16] tabular-nums">
                          {account.accountNumber}
                        </p>
                        <p className="text-xs text-[#544132]">{account.accountHolder}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopy(account.id, cleanDigits)}
                        aria-label={`Salin nomor ${account.provider}`}
                        className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center justify-center gap-1.5 self-start whitespace-nowrap rounded-md border border-[#9B7B47]/65 px-4 py-2 text-xs font-medium text-[#432B19] transition-colors hover:bg-[#EFE7D8] sm:self-center"
                      >
                        {isCopied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#2F5D3A]" aria-hidden="true" />
                            <span className="text-[#2F5D3A]">Tersalin</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Salin Nomor</span>
                          </>
                        )}
                      </button>
                    </div>
                  );
                })}

                <div className="flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold tracking-wide text-[#6B5542]">Kirim Kado</p>
                    <p className="mt-0.5 text-sm font-semibold text-[#2B1F16]">
                      {config.giftAddress.recipient}
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#544132]">
                      {config.giftAddress.address}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(
                        'gift-address',
                        `${config.giftAddress.recipient} — ${config.giftAddress.address}`,
                      )
                    }
                    aria-label="Salin alamat kirim kado"
                    className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center justify-center gap-1.5 self-start whitespace-nowrap rounded-md border border-[#9B7B47]/65 px-4 py-2 text-xs font-medium text-[#432B19] transition-colors hover:bg-[#EFE7D8] sm:self-center"
                  >
                    {copiedId === 'gift-address' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#2F5D3A]" aria-hidden="true" />
                        <span className="text-[#2F5D3A]">Tersalin</span>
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
            )}
          </div>
        </div>
      </section>
    </>
  );
}
