import { useState, type FormEvent } from 'react';
import { Check, Send } from 'lucide-react';
import { STATIC_ART } from '../data/defaultWedding';
import type {
  AttendanceStatus,
  EditorTab,
  RsvpWish,
  WeddingConfig,
  WishFilter,
  WishValidationResult,
} from '../types/wedding';
import {
  MAX_WISH_MESSAGE_LENGTH,
  MAX_WISH_NAME_LENGTH,
  filterWishes,
  formatRelativeTimeId,
  summarizeWishes,
  validateWishInput,
} from '../utils/weddingLogic';
import { BatikDivider, MelatiSprig, PortraitArchFrame, WayangGunungan } from './Ornaments';

interface RsvpSectionProps {
  config: WeddingConfig;
  wishes: RsvpWish[];
  defaultGuestName: string;
  isPersonalized: boolean;
  onAddWish: (wish: Omit<RsvpWish, 'id' | 'createdAtIso'>) => void;
  onOpenEditor: (tab: EditorTab) => void;
}

export function RsvpSection({
  config,
  wishes,
  defaultGuestName,
  isPersonalized,
  onAddWish,
  onOpenEditor,
}: RsvpSectionProps) {
  const [name, setName] = useState(isPersonalized ? defaultGuestName : '');
  const [attendance, setAttendance] = useState<AttendanceStatus>('hadir');
  const [guestCount, setGuestCount] = useState(1);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<WishValidationResult['errors']>({});
  const [submittedNotice, setSubmittedNotice] = useState(false);
  const [filter, setFilter] = useState<WishFilter>('semua');

  const summary = summarizeWishes(wishes);
  const visibleWishes = filterWishes(wishes, filter);
  const nowMs = Date.now();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateWishInput({
      name,
      attendance,
      guestCount: attendance === 'hadir' ? guestCount : 0,
      message,
    });

    if (!validation.valid) {
      setErrors(validation.errors);
      setSubmittedNotice(false);
      return;
    }

    onAddWish({
      name: name.trim(),
      attendance,
      guestCount: attendance === 'hadir' ? guestCount : 0,
      message: message.trim(),
    });

    setName(isPersonalized ? defaultGuestName : '');
    setAttendance('hadir');
    setGuestCount(1);
    setMessage('');
    setErrors({});
    setFilter('semua');
    setSubmittedNotice(true);
    window.setTimeout(() => setSubmittedNotice(false), 4500);
  };

  return (
    <>
      <section
        id="ucapan"
        aria-labelledby="heading-ucapan"
        className="bg-kawung-subtle border-t border-[#A6895B]/25 px-6 py-16 sm:px-10 sm:py-20"
      >
        <div className="mx-auto max-w-md">
          <div className="text-center">
            <MelatiSprig className="mx-auto mb-3 h-5 w-14 text-[#8F6F3D]" />
            <p className="font-serif text-sm tracking-[0.2em] text-[#6B5542]">RSVP &amp; Buku Tamu</p>
            <h2
              id="heading-ucapan"
              className="mt-1 font-serif text-4xl font-semibold italic text-[#2B1F16] sm:text-5xl"
            >
              Ucapan &amp; Doa
            </h2>
            <p className="mx-auto mt-2.5 max-w-sm text-sm leading-relaxed text-[#544132]">
              Konfirmasikan kehadiran Anda serta kirimkan ucapan harapan dan doa bagi kedua mempelai.
            </p>
          </div>

          {/* Attendance tally strip (clean hairline division, zero pill capsules) */}
          <div className="mt-8 grid grid-cols-2 divide-x divide-[#A6895B]/40 rounded-lg border border-[#A6895B]/45 bg-[#FAF6EE] py-4 text-center">
            <div className="px-4">
              <p
                data-testid="rsvp-hadir-count"
                className="font-serif text-3xl font-semibold leading-none text-[#2F5D3A] tabular-nums"
              >
                {summary.attendingCount}
              </p>
              <p className="mt-1.5 text-xs font-medium text-[#2F5D3A]">Hadir</p>
              <p className="mt-0.5 text-xs text-[#6B5542] tabular-nums">
                {summary.totalGuests} tamu
              </p>
            </div>
            <div className="px-4">
              <p
                data-testid="rsvp-tidak-hadir-count"
                className="font-serif text-3xl font-semibold leading-none text-[#8B2E2E] tabular-nums"
              >
                {summary.declinedCount}
              </p>
              <p className="mt-1.5 text-xs font-medium text-[#8B2E2E]">Tidak Hadir</p>
              <p className="mt-0.5 text-xs text-[#6B5542] tabular-nums">
                {summary.total} total ucapan
              </p>
            </div>
          </div>

          {/* Validated RSVP & Wish form */}
          <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-4">
            <div>
              <label htmlFor="wish-name" className="block text-xs font-medium text-[#432B19]">
                Nama Lengkap
              </label>
              <input
                id="wish-name"
                type="text"
                value={name}
                maxLength={MAX_WISH_NAME_LENGTH}
                onChange={(event) => {
                  setName(event.target.value);
                  if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                }}
                placeholder="Contoh: Siti Aminah"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'wish-name-error' : undefined}
                className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#A6895B]/60 bg-[#FAF6EE] px-3.5 py-2.5 text-sm text-[#2B1F16] placeholder:text-[#6B5542]/65 focus:border-[#5C3D26] focus:outline-none"
              />
              {errors.name && (
                <p id="wish-name-error" role="alert" className="mt-1 text-xs text-[#8B2E2E]">
                  {errors.name}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="wish-attendance" className="block text-xs font-medium text-[#432B19]">
                  Konfirmasi Kehadiran
                </label>
                <select
                  id="wish-attendance"
                  value={attendance}
                  onChange={(event) => setAttendance(event.target.value as AttendanceStatus)}
                  className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#A6895B]/60 bg-[#FAF6EE] px-3 py-2.5 text-sm text-[#2B1F16] focus:border-[#5C3D26] focus:outline-none"
                >
                  <option value="hadir">InsyaAllah Hadir</option>
                  <option value="tidak_hadir">Berhalangan Hadir</option>
                </select>
              </div>

              <div>
                <label htmlFor="wish-guests" className="block text-xs font-medium text-[#432B19]">
                  Jumlah Tamu
                </label>
                <select
                  id="wish-guests"
                  value={guestCount}
                  disabled={attendance === 'tidak_hadir'}
                  onChange={(event) => setGuestCount(Number(event.target.value))}
                  className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#A6895B]/60 bg-[#FAF6EE] px-3 py-2.5 text-sm text-[#2B1F16] focus:border-[#5C3D26] focus:outline-none disabled:cursor-not-allowed disabled:opacity-55"
                >
                  {[1, 2, 3, 4, 5].map((count) => (
                    <option key={count} value={count}>
                      {count} orang
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="wish-message" className="block text-xs font-medium text-[#432B19]">
                  Tulis Ucapan &amp; Doa
                </label>
                <span className="text-xs text-[#6B5542] tabular-nums">
                  {message.length} / {MAX_WISH_MESSAGE_LENGTH}
                </span>
              </div>
              <textarea
                id="wish-message"
                rows={4}
                value={message}
                maxLength={MAX_WISH_MESSAGE_LENGTH}
                onChange={(event) => {
                  setMessage(event.target.value);
                  if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                }}
                placeholder="Tuliskan ucapan selamat dan doa terbaik untuk kedua mempelai..."
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'wish-message-error' : undefined}
                className="mt-1.5 w-full resize-y rounded-md border border-[#A6895B]/60 bg-[#FAF6EE] px-3.5 py-2.5 text-sm leading-relaxed text-[#2B1F16] placeholder:text-[#6B5542]/65 focus:border-[#5C3D26] focus:outline-none"
              />
              {errors.message && (
                <p id="wish-message-error" role="alert" className="mt-1 text-xs text-[#8B2E2E]">
                  {errors.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#5C3D26] px-6 py-3 text-sm font-medium tracking-wide text-[#FAF6EE] transition-colors duration-200 hover:bg-[#432B19]"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>Kirim Ucapan</span>
            </button>

            {submittedNotice && (
              <p
                role="status"
                className="flex items-center justify-center gap-1.5 text-xs font-medium text-[#2F5D3A]"
              >
                <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Terima kasih, ucapan dan konfirmasi kehadiran Anda telah tersimpan.</span>
              </p>
            )}
          </form>

          {/* Interactive filter bar (clean segmented control) */}
          <div className="mt-12 flex items-center justify-between border-b border-[#A6895B]/35 pb-3">
            <h3 className="font-serif text-2xl font-semibold text-[#2B1F16]">Daftar Ucapan</h3>
            <div className="flex items-center gap-1 rounded-md bg-[#EFE7D8] p-1" role="group" aria-label="Filter ucapan">
              {(
                [
                  { id: 'semua', label: 'Semua' },
                  { id: 'hadir', label: 'Hadir' },
                  { id: 'tidak_hadir', label: 'Tidak Hadir' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={filter === tab.id}
                  onClick={() => setFilter(tab.id)}
                  className={`cursor-pointer whitespace-nowrap rounded px-2.5 py-1.5 text-xs font-medium ${
                    filter === tab.id
                      ? 'bg-[#FAF6EE] text-[#2B1F16] shadow-2xs'
                      : 'text-[#6B5542] hover:text-[#2B1F16]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Wishes list */}
          {visibleWishes.length === 0 ? (
            <p className="py-10 text-center text-sm text-[#6B5542]">
              Belum ada ucapan pada kategori ini.
            </p>
          ) : (
            <ul data-testid="wishes-list" className="divide-y divide-[#A6895B]/25">
              {visibleWishes.map((wish) => {
                const isAttending = wish.attendance === 'hadir';
                return (
                  <li key={wish.id} className="py-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                      <p className="font-serif text-xl font-semibold text-[#2B1F16]">{wish.name}</p>
                      <p className="text-xs text-[#6B5542]">
                        <span className={isAttending ? 'font-medium text-[#2F5D3A]' : 'font-medium text-[#8B2E2E]'}>
                          {isAttending ? 'Hadir' : 'Tidak Hadir'}
                        </span>
                        {isAttending && (
                          <>
                            {' '}
                            <span aria-hidden="true">·</span> {wish.guestCount} tamu
                          </>
                        )}
                        {wish.createdAtIso && (
                          <>
                            {' '}
                            <span aria-hidden="true">·</span>{' '}
                            {formatRelativeTimeId(wish.createdAtIso, nowMs)}
                          </>
                        )}
                      </p>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#544132]">{wish.message}</p>
                  </li>
                );
              })}
            </ul>
          )}

          <p className="mt-4 text-center text-xs text-[#6B5542]">
            Ucapan tersimpan di perangkat ini sebagai pratinjau undangan.
          </p>
        </div>
      </section>

      {/* Closing Section & Footer */}
      <footer className="relative overflow-hidden border-t border-[#A6895B]/25 bg-[#F4EDE0] px-6 pb-28 pt-16 text-center sm:px-10 lg:pb-20">
        <div className="relative z-10 mx-auto max-w-md">
          <PortraitArchFrame
            src={config.coupleHeroPhotoUrl}
            alt={`Potret penutup ${config.bride.shortName} dan ${config.groom.shortName}`}
            fallbackLabel={`${config.bride.shortName} & ${config.groom.shortName}`}
            className="h-64 w-52 sm:h-72 sm:w-56"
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

          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-[#A6895B]/30 pt-5 text-xs text-[#6B5542]">
            <button
              type="button"
              onClick={() => onOpenEditor('mempelai')}
              className="cursor-pointer underline-offset-4 transition-colors hover:text-[#2B1F16] hover:underline"
            >
              Ubah Teks &amp; Foto
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => onOpenEditor('tamu')}
              className="cursor-pointer underline-offset-4 transition-colors hover:text-[#2B1F16] hover:underline"
            >
              Buat Link Tamu
            </button>
          </div>
        </div>

        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-32 overflow-hidden opacity-80 sm:h-36"
          aria-hidden="true"
        >
          <img
            src={STATIC_ART.floralVignette}
            alt=""
            referrerPolicy="no-referrer"
            className="floral-blend h-full w-full object-cover object-bottom"
          />
        </div>
      </footer>
    </>
  );
}
