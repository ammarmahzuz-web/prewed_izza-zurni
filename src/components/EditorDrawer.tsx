import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import { Check, Copy, ImagePlus, RotateCcw, X } from 'lucide-react';
import { DEFAULT_WEDDING_CONFIG } from '../data/defaultWedding';
import type { EditorTab, WeddingConfig } from '../types/wedding';
import { compressImageFile, copyTextToClipboard } from '../utils/storage';
import {
  buildGuestInviteUrl,
  buildWhatsAppMessage,
  formatDateIndo,
  normalizeDateForInput,
  parseGuestListText,
} from '../utils/weddingLogic';
import { ResilientImage } from './Ornaments';

interface EditorDrawerProps {
  isOpen: boolean;
  activeTab: EditorTab;
  config: WeddingConfig;
  storageWarning: string | null;
  onChangeTab: (tab: EditorTab) => void;
  onUpdateConfig: (updater: (prev: WeddingConfig) => WeddingConfig) => void;
  onResetConfig: () => void;
  onClose: () => void;
}

const TABS: { id: EditorTab; label: string }[] = [
  { id: 'mempelai', label: 'Mempelai' },
  { id: 'acara', label: 'Acara & Kata' },
  { id: 'foto', label: 'Foto' },
  { id: 'tamu', label: 'Link Tamu & Kado' },
];

export function EditorDrawer({
  isOpen,
  activeTab,
  config,
  storageWarning,
  onChangeTab,
  onUpdateConfig,
  onResetConfig,
  onClose,
}: EditorDrawerProps) {
  const [guestDraft, setGuestDraft] = useState('Bapak Budi Santoso\nIbu Sari Wijaya');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    closeButtonRef.current?.focus();
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const coupleTitle = `${config.bride.shortName} & ${config.groom.shortName}`;
  const dateLabel = formatDateIndo(config.weddingDateIso);
  const baseUrl =
    typeof window !== 'undefined' ? window.location.href : 'https://example.com/';
  const guestList = parseGuestListText(guestDraft);

  const handleCopy = async (key: string, text: string) => {
    const ok = await copyTextToClipboard(text);
    if (ok) {
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 2200);
    }
  };

  const handlePhotoUpload = async (
    event: ChangeEvent<HTMLInputElement>,
    applyUrl: (dataUrl: string) => void,
  ) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    setUploadError(null);
    if (!file.type.startsWith('image/')) {
      setUploadError('Mohon pilih file gambar (JPG, PNG, atau WebP).');
      return;
    }
    try {
      const compressed = await compressImageFile(file, 900, 0.8);
      applyUrl(compressed);
    } catch (error) {
      setUploadError(error instanceof Error ? error.message : 'Gagal memproses foto.');
    }
  };

  const handleWeddingDateChange = (localValue: string) => {
    if (!localValue) return;
    const iso = `${localValue}:00+07:00`;
    onUpdateConfig((prev) => ({
      ...prev,
      weddingDateIso: iso,
      akad: { ...prev.akad, dateIso: iso },
      resepsi: { ...prev.resepsi, dateIso: iso },
      livestream: { ...prev.livestream, dateLabel: formatDateIndo(iso) },
    }));
  };

  const fieldClass =
    'mt-1 min-h-[42px] w-full rounded-md border border-[#A6895B]/55 bg-[#FAF6EE] px-3 py-2 text-sm text-[#2B1F16] focus:border-[#5C3D26] focus:outline-none';
  const labelClass = 'block text-xs font-medium text-[#432B19]';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="editor-drawer-title"
      className="fixed inset-0 z-50 flex justify-end bg-[#1F150E]/60 backdrop-blur-[2px]"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="flex h-full w-full max-w-lg flex-col border-l border-[#A6895B]/45 bg-[#F4EDE0] text-[#2B1F16] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#A6895B]/35 bg-[#FAF6EE] px-5 py-4">
          <div>
            <h2 id="editor-drawer-title" className="font-serif text-2xl font-semibold text-[#2B1F16]">
              Sesuaikan Undangan
            </h2>
            <p className="text-xs text-[#6B5542]">
              Perubahan langsung tampil dan tersimpan otomatis di browser ini.
            </p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Tutup panel sesuaikan"
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-md text-[#432B19] transition-colors hover:bg-[#EFE7D8]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 overflow-x-auto border-b border-[#A6895B]/35 bg-[#FAF6EE] px-4 py-2" role="tablist">
          {TABS.map((tab) => {
            const selected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => onChangeTab(tab.id)}
                className={`min-h-[38px] shrink-0 cursor-pointer whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium ${
                  selected
                    ? 'bg-[#5C3D26] text-[#FAF6EE]'
                    : 'text-[#432B19] hover:bg-[#EFE7D8] hover:text-[#2B1F16]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto px-5 py-5">
          {storageWarning && (
            <p role="alert" className="mb-4 rounded-md border border-[#8B2E2E]/40 bg-[#FAF6EE] px-3 py-2 text-xs text-[#8B2E2E]">
              {storageWarning}
            </p>
          )}

          {activeTab === 'mempelai' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="ed-date" className={labelClass}>
                    Tanggal &amp; Jam Akad
                  </label>
                  <input
                    id="ed-date"
                    type="datetime-local"
                    value={normalizeDateForInput(config.weddingDateIso)}
                    onChange={(event) => handleWeddingDateChange(event.target.value)}
                    className={fieldClass}
                  />
                </div>
                <div>
                  <label htmlFor="ed-city" className={labelClass}>
                    Kota Acara
                  </label>
                  <input
                    id="ed-city"
                    type="text"
                    value={config.city}
                    onChange={(event) =>
                      onUpdateConfig((prev) => ({ ...prev, city: event.target.value }))
                    }
                    className={fieldClass}
                  />
                </div>
              </div>

              <fieldset className="space-y-3 border-t border-[#A6895B]/30 pt-4">
                <legend className="font-serif text-xl font-semibold text-[#2B1F16]">
                  Mempelai Wanita
                </legend>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label htmlFor="ed-bride-short" className={labelClass}>
                      Nama Panggilan
                    </label>
                    <input
                      id="ed-bride-short"
                      type="text"
                      value={config.bride.shortName}
                      onChange={(event) =>
                        onUpdateConfig((prev) => ({
                          ...prev,
                          bride: { ...prev.bride, shortName: event.target.value },
                        }))
                      }
                      className={fieldClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="ed-bride-ig" className={labelClass}>
                      Instagram (opsional)
                    </label>
                    <input
                      id="ed-bride-ig"
                      type="text"
                      value={config.bride.instagram}
                      onChange={(event) =>
                        onUpdateConfig((prev) => ({
                          ...prev,
                          bride: { ...prev.bride, instagram: event.target.value },
                        }))
                      }
                      className={fieldClass}
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="ed-bride-full" className={labelClass}>
                    Nama Lengkap
                  </label>
                  <input
                    id="ed-bride-full"
                    type="text"
                    value={config.bride.fullName}
                    onChange={(event) =>
                      onUpdateConfig((prev) => ({
                        ...prev,
                        bride: { ...prev.bride, fullName: event.target.value },
                      }))
                    }
                    className={fieldClass}
                  />
                </div>
                <div>
                  <label htmlFor="ed-bride-parents" className={labelClass}>
                    Keterangan Orang Tua
                  </label>
                  <input
                    id="ed-bride-parents"
                    type="text"
                    value={config.bride.parents}
                    onChange={(event) =>
                      onUpdateConfig((prev) => ({
                        ...prev,
                        bride: { ...prev.bride, parents: event.target.value },
                      }))
                    }
                    className={fieldClass}
                  />
                </div>
              </fieldset>

              <fieldset className="space-y-3 border-t border-[#A6895B]/30 pt-4">
                <legend className="font-serif text-xl font-semibold text-[#2B1F16]">
                  Mempelai Pria
                </legend>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label htmlFor="ed-groom-short" className={labelClass}>
                      Nama Panggilan
                    </label>
                    <input
                      id="ed-groom-short"
                      type="text"
                      value={config.groom.shortName}
                      onChange={(event) =>
                        onUpdateConfig((prev) => ({
                          ...prev,
                          groom: { ...prev.groom, shortName: event.target.value },
                        }))
                      }
                      className={fieldClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="ed-groom-ig" className={labelClass}>
                      Instagram (opsional)
                    </label>
                    <input
                      id="ed-groom-ig"
                      type="text"
                      value={config.groom.instagram}
                      onChange={(event) =>
                        onUpdateConfig((prev) => ({
                          ...prev,
                          groom: { ...prev.groom, instagram: event.target.value },
                        }))
                      }
                      className={fieldClass}
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="ed-groom-full" className={labelClass}>
                    Nama Lengkap
                  </label>
                  <input
                    id="ed-groom-full"
                    type="text"
                    value={config.groom.fullName}
                    onChange={(event) =>
                      onUpdateConfig((prev) => ({
                        ...prev,
                        groom: { ...prev.groom, fullName: event.target.value },
                      }))
                    }
                    className={fieldClass}
                  />
                </div>
                <div>
                  <label htmlFor="ed-groom-parents" className={labelClass}>
                    Keterangan Orang Tua
                  </label>
                  <input
                    id="ed-groom-parents"
                    type="text"
                    value={config.groom.parents}
                    onChange={(event) =>
                      onUpdateConfig((prev) => ({
                        ...prev,
                        groom: { ...prev.groom, parents: event.target.value },
                      }))
                    }
                    className={fieldClass}
                  />
                </div>
              </fieldset>
            </div>
          )}

          {activeTab === 'acara' && (
            <div className="space-y-6">
              <div className="space-y-3">
                <h3 className="font-serif text-xl font-semibold text-[#2B1F16]">Kata Pembuka &amp; Ayat</h3>
                <div>
                  <label htmlFor="ed-greeting" className={labelClass}>
                    Salam Pembuka
                  </label>
                  <input
                    id="ed-greeting"
                    type="text"
                    value={config.greetingArabic}
                    onChange={(event) =>
                      onUpdateConfig((prev) => ({ ...prev, greetingArabic: event.target.value }))
                    }
                    className={fieldClass}
                  />
                </div>
                <div>
                  <label htmlFor="ed-verse" className={labelClass}>
                    Kutipan Ayat / Doa
                  </label>
                  <textarea
                    id="ed-verse"
                    rows={3}
                    value={config.openingVerse}
                    onChange={(event) =>
                      onUpdateConfig((prev) => ({ ...prev, openingVerse: event.target.value }))
                    }
                    className={fieldClass}
                  />
                </div>
                <div>
                  <label htmlFor="ed-intro" className={labelClass}>
                    Kalimat Pengantar Undangan
                  </label>
                  <textarea
                    id="ed-intro"
                    rows={2}
                    value={config.openingIntro}
                    onChange={(event) =>
                      onUpdateConfig((prev) => ({ ...prev, openingIntro: event.target.value }))
                    }
                    className={fieldClass}
                  />
                </div>
              </div>

              <div className="space-y-3 border-t border-[#A6895B]/30 pt-4">
                <h3 className="font-serif text-xl font-semibold text-[#2B1F16]">Akad Nikah</h3>
                <div>
                  <label htmlFor="ed-akad-time" className={labelClass}>
                    Waktu
                  </label>
                  <input
                    id="ed-akad-time"
                    type="text"
                    value={config.akad.timeRange}
                    onChange={(event) =>
                      onUpdateConfig((prev) => ({
                        ...prev,
                        akad: { ...prev.akad, timeRange: event.target.value },
                      }))
                    }
                    className={fieldClass}
                  />
                </div>
                <div>
                  <label htmlFor="ed-akad-venue" className={labelClass}>
                    Nama Tempat
                  </label>
                  <input
                    id="ed-akad-venue"
                    type="text"
                    value={config.akad.venueName}
                    onChange={(event) =>
                      onUpdateConfig((prev) => ({
                        ...prev,
                        akad: { ...prev.akad, venueName: event.target.value },
                      }))
                    }
                    className={fieldClass}
                  />
                </div>
                <div>
                  <label htmlFor="ed-akad-address" className={labelClass}>
                    Alamat Lengkap
                  </label>
                  <textarea
                    id="ed-akad-address"
                    rows={2}
                    value={config.akad.address}
                    onChange={(event) =>
                      onUpdateConfig((prev) => ({
                        ...prev,
                        akad: { ...prev.akad, address: event.target.value },
                      }))
                    }
                    className={fieldClass}
                  />
                </div>
                <div>
                  <label htmlFor="ed-akad-maps" className={labelClass}>
                    Tautan Google Maps
                  </label>
                  <input
                    id="ed-akad-maps"
                    type="url"
                    value={config.akad.mapsUrl}
                    onChange={(event) =>
                      onUpdateConfig((prev) => ({
                        ...prev,
                        akad: { ...prev.akad, mapsUrl: event.target.value },
                      }))
                    }
                    className={fieldClass}
                  />
                </div>
              </div>

              <div className="space-y-3 border-t border-[#A6895B]/30 pt-4">
                <h3 className="font-serif text-xl font-semibold text-[#2B1F16]">Resepsi</h3>
                <div>
                  <label htmlFor="ed-resepsi-time" className={labelClass}>
                    Waktu
                  </label>
                  <input
                    id="ed-resepsi-time"
                    type="text"
                    value={config.resepsi.timeRange}
                    onChange={(event) =>
                      onUpdateConfig((prev) => ({
                        ...prev,
                        resepsi: { ...prev.resepsi, timeRange: event.target.value },
                      }))
                    }
                    className={fieldClass}
                  />
                </div>
                <div>
                  <label htmlFor="ed-resepsi-venue" className={labelClass}>
                    Nama Tempat
                  </label>
                  <input
                    id="ed-resepsi-venue"
                    type="text"
                    value={config.resepsi.venueName}
                    onChange={(event) =>
                      onUpdateConfig((prev) => ({
                        ...prev,
                        resepsi: { ...prev.resepsi, venueName: event.target.value },
                      }))
                    }
                    className={fieldClass}
                  />
                </div>
                <div>
                  <label htmlFor="ed-resepsi-address" className={labelClass}>
                    Alamat Lengkap
                  </label>
                  <textarea
                    id="ed-resepsi-address"
                    rows={2}
                    value={config.resepsi.address}
                    onChange={(event) =>
                      onUpdateConfig((prev) => ({
                        ...prev,
                        resepsi: { ...prev.resepsi, address: event.target.value },
                      }))
                    }
                    className={fieldClass}
                  />
                </div>
              </div>

              <div className="space-y-3 border-t border-[#A6895B]/30 pt-4">
                <h3 className="font-serif text-xl font-semibold text-[#2B1F16]">Siaran Langsung &amp; Penutup</h3>
                <div>
                  <label htmlFor="ed-stream-url" className={labelClass}>
                    Tautan Live Streaming (YouTube / Instagram)
                  </label>
                  <input
                    id="ed-stream-url"
                    type="url"
                    placeholder="https://youtube.com/live/..."
                    value={config.livestream.url}
                    onChange={(event) =>
                      onUpdateConfig((prev) => ({
                        ...prev,
                        livestream: { ...prev.livestream, url: event.target.value },
                      }))
                    }
                    className={fieldClass}
                  />
                </div>
                <div>
                  <label htmlFor="ed-closing" className={labelClass}>
                    Ucapan Penutup
                  </label>
                  <textarea
                    id="ed-closing"
                    rows={2}
                    value={config.closingMessage}
                    onChange={(event) =>
                      onUpdateConfig((prev) => ({ ...prev, closingMessage: event.target.value }))
                    }
                    className={fieldClass}
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'foto' && (
            <div className="space-y-5">
              <p className="text-xs leading-relaxed text-[#544132]">
                Unggah foto dari perangkat Anda untuk mengganti foto contoh. Gambar otomatis disesuaikan ukurannya agar undangan tetap ringan.
              </p>
              {uploadError && (
                <p role="alert" className="text-xs font-medium text-[#8B2E2E]">
                  {uploadError}
                </p>
              )}

              {[
                {
                  id: 'photo-bride',
                  label: 'Foto Mempelai Wanita',
                  url: config.bride.photoUrl,
                  onApply: (dataUrl: string) =>
                    onUpdateConfig((prev) => ({
                      ...prev,
                      bride: { ...prev.bride, photoUrl: dataUrl },
                    })),
                  onReset: () =>
                    onUpdateConfig((prev) => ({
                      ...prev,
                      bride: { ...prev.bride, photoUrl: DEFAULT_WEDDING_CONFIG.bride.photoUrl },
                    })),
                },
                {
                  id: 'photo-groom',
                  label: 'Foto Mempelai Pria',
                  url: config.groom.photoUrl,
                  onApply: (dataUrl: string) =>
                    onUpdateConfig((prev) => ({
                      ...prev,
                      groom: { ...prev.groom, photoUrl: dataUrl },
                    })),
                  onReset: () =>
                    onUpdateConfig((prev) => ({
                      ...prev,
                      groom: { ...prev.groom, photoUrl: DEFAULT_WEDDING_CONFIG.groom.photoUrl },
                    })),
                },
                {
                  id: 'photo-couple',
                  label: 'Foto Utama Bersama (Save the Date & Penutup)',
                  url: config.coupleHeroPhotoUrl,
                  onApply: (dataUrl: string) =>
                    onUpdateConfig((prev) => ({ ...prev, coupleHeroPhotoUrl: dataUrl })),
                  onReset: () =>
                    onUpdateConfig((prev) => ({
                      ...prev,
                      coupleHeroPhotoUrl: DEFAULT_WEDDING_CONFIG.coupleHeroPhotoUrl,
                    })),
                },
                ...config.gallery.map((slot, index) => ({
                  id: `photo-${slot.id}`,
                  label: `Galeri 0${index + 1} — ${slot.placeholderLabel}`,
                  url: slot.imageUrl,
                  onApply: (dataUrl: string) =>
                    onUpdateConfig((prev) => ({
                      ...prev,
                      gallery: prev.gallery.map((item) =>
                        item.id === slot.id
                          ? { ...item, imageUrl: dataUrl, caption: `Momen ${coupleTitle}` }
                          : item,
                      ),
                    })),
                  onReset: () =>
                    onUpdateConfig((prev) => ({
                      ...prev,
                      gallery: prev.gallery.map((item, idx) =>
                        item.id === slot.id ? DEFAULT_WEDDING_CONFIG.gallery[idx] : item,
                      ),
                    })),
                })),
              ].map((entry) => (
                <div
                  key={entry.id}
                  className="flex items-center gap-4 border-b border-[#A6895B]/25 pb-4"
                >
                  <div className="h-16 w-14 shrink-0 overflow-hidden rounded-md border border-[#A6895B]/50 bg-[#EFE7D8]">
                    {entry.url ? (
                      <ResilientImage
                        src={entry.url}
                        alt={entry.label}
                        className="h-full w-full object-cover object-top"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-[#6B5542]">
                        <ImagePlus className="h-4 w-4" aria-hidden="true" />
                      </div>
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-semibold text-[#2B1F16]">{entry.label}</p>
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      <label
                        htmlFor={entry.id}
                        className="inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-md bg-[#5C3D26] px-3 py-1.5 text-xs font-medium text-[#FAF6EE] transition-colors hover:bg-[#432B19]"
                      >
                        <ImagePlus className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Pilih Foto</span>
                      </label>
                      <input
                        id={entry.id}
                        type="file"
                        accept="image/*"
                        className="sr-only"
                        onChange={(event) => handlePhotoUpload(event, entry.onApply)}
                      />
                      <button
                        type="button"
                        onClick={entry.onReset}
                        className="inline-flex min-h-[34px] cursor-pointer items-center gap-1 rounded-md border border-[#9B7B47]/60 px-2.5 py-1.5 text-xs text-[#544132] transition-colors hover:bg-[#EFE7D8]"
                      >
                        <span>Reset</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'tamu' && (
            <div className="space-y-6">
              <div>
                <h3 className="font-serif text-xl font-semibold text-[#2B1F16]">
                  Generator Link Tamu Khusus
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#544132]">
                  Tuliskan nama tamu (satu nama per baris) untuk membuat tautan personal dan teks ucapan siap kirim ke WhatsApp.
                </p>
                <label htmlFor="ed-guest-list" className={`${labelClass} mt-3`}>
                  Daftar Nama Tamu
                </label>
                <textarea
                  id="ed-guest-list"
                  rows={4}
                  value={guestDraft}
                  onChange={(event) => setGuestDraft(event.target.value)}
                  placeholder="Bapak Budi Santoso&#10;Dewi Lestari &amp; Partner"
                  className={fieldClass}
                />

                {guestList.length > 0 && (
                  <ul className="mt-4 divide-y divide-[#A6895B]/30 border-y border-[#A6895B]/30">
                    {guestList.map((guest) => {
                      const inviteUrl = buildGuestInviteUrl(baseUrl, guest);
                      const waText = buildWhatsAppMessage(coupleTitle, guest, inviteUrl, dateLabel);
                      return (
                        <li key={guest} className="py-3">
                          <p className="text-sm font-semibold text-[#2B1F16]">{guest}</p>
                          <p className="mt-0.5 truncate text-xs text-[#6B5542]">{inviteUrl}</p>
                          <div className="mt-2 flex flex-wrap gap-2">
                            <button
                              type="button"
                              onClick={() => handleCopy(`link-${guest}`, inviteUrl)}
                              className="inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-md border border-[#9B7B47]/65 px-3 py-1 text-xs font-medium text-[#432B19] hover:bg-[#EFE7D8]"
                            >
                              {copiedKey === `link-${guest}` ? (
                                <>
                                  <Check className="h-3.5 w-3.5 text-[#2F5D3A]" aria-hidden="true" />
                                  <span className="text-[#2F5D3A]">Link Tersalin</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                                  <span>Salin Link</span>
                                </>
                              )}
                            </button>
                            <button
                              type="button"
                              onClick={() => handleCopy(`wa-${guest}`, waText)}
                              className="inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-md bg-[#5C3D26] px-3 py-1 text-xs font-medium text-[#FAF6EE] hover:bg-[#432B19]"
                            >
                              {copiedKey === `wa-${guest}` ? (
                                <>
                                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                                  <span>Pesan Tersalin</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                                  <span>Salin Teks WA</span>
                                </>
                              )}
                            </button>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>

              <div className="space-y-3 border-t border-[#A6895B]/30 pt-4">
                <h3 className="font-serif text-xl font-semibold text-[#2B1F16]">
                  Rekening Tanda Kasih
                </h3>
                {config.giftAccounts.map((acc, idx) => (
                  <div key={acc.id} className="space-y-2 border-b border-[#A6895B]/20 pb-3">
                    <div className="grid grid-cols-2 gap-2.5">
                      <div>
                        <label htmlFor={`ed-bank-${acc.id}`} className={labelClass}>
                          Bank / E-Wallet {idx + 1}
                        </label>
                        <input
                          id={`ed-bank-${acc.id}`}
                          type="text"
                          value={acc.provider}
                          onChange={(event) =>
                            onUpdateConfig((prev) => ({
                              ...prev,
                              giftAccounts: prev.giftAccounts.map((item) =>
                                item.id === acc.id ? { ...item, provider: event.target.value } : item,
                              ),
                            }))
                          }
                          className={fieldClass}
                        />
                      </div>
                      <div>
                        <label htmlFor={`ed-num-${acc.id}`} className={labelClass}>
                          Nomor Rekening
                        </label>
                        <input
                          id={`ed-num-${acc.id}`}
                          type="text"
                          value={acc.accountNumber}
                          onChange={(event) =>
                            onUpdateConfig((prev) => ({
                              ...prev,
                              giftAccounts: prev.giftAccounts.map((item) =>
                                item.id === acc.id
                                  ? { ...item, accountNumber: event.target.value }
                                  : item,
                              ),
                            }))
                          }
                          className={fieldClass}
                        />
                      </div>
                    </div>
                    <div>
                      <label htmlFor={`ed-holder-${acc.id}`} className={labelClass}>
                        Atas Nama
                      </label>
                      <input
                        id={`ed-holder-${acc.id}`}
                        type="text"
                        value={acc.accountHolder}
                        onChange={(event) =>
                          onUpdateConfig((prev) => ({
                            ...prev,
                            giftAccounts: prev.giftAccounts.map((item) =>
                              item.id === acc.id
                                ? { ...item, accountHolder: event.target.value }
                                : item,
                            ),
                          }))
                        }
                        className={fieldClass}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between gap-3 border-t border-[#A6895B]/35 bg-[#FAF6EE] px-5 py-3.5">
          {confirmReset ? (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onResetConfig();
                  setConfirmReset(false);
                }}
                className="min-h-[38px] cursor-pointer rounded-md bg-[#8B2E2E] px-3 py-1.5 text-xs font-medium text-[#FAF6EE] hover:bg-[#6E2323]"
              >
                Ya, Reset Contoh
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="min-h-[38px] cursor-pointer rounded-md px-2.5 py-1.5 text-xs text-[#544132] hover:bg-[#EFE7D8]"
              >
                Batal
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs text-[#6B5542] transition-colors hover:bg-[#EFE7D8] hover:text-[#2B1F16]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset Contoh</span>
            </button>
          )}

          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] cursor-pointer rounded-md bg-[#5C3D26] px-5 py-2 text-xs font-medium text-[#FAF6EE] transition-colors hover:bg-[#432B19]"
          >
            Selesai
          </button>
        </div>
      </div>
    </div>
  );
}
