import type { CountdownParts, WeddingConfig } from '../types/wedding';

export const DEFAULT_GUEST_LABEL = 'Bapak/Ibu/Saudara/i';
const MAX_GUEST_NAME_LENGTH = 80;

const INDONESIAN_DAYS = [
  'Minggu',
  'Senin',
  'Selasa',
  'Rabu',
  'Kamis',
  'Jumat',
  'Sabtu',
];

const INDONESIAN_MONTHS = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
];

export function padTwo(value: number): string {
  const safe = Math.max(0, Math.floor(Number.isFinite(value) ? value : 0));
  return String(safe).padStart(2, '0');
}

export function calculateCountdown(targetIso: string, nowMs: number): CountdownParts {
  const targetMs = Date.parse(targetIso);
  if (!Number.isFinite(targetMs) || !Number.isFinite(nowMs) || targetMs <= nowMs) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }
  const diffSeconds = Math.floor((targetMs - nowMs) / 1000);
  const days = Math.floor(diffSeconds / 86400);
  const hours = Math.floor((diffSeconds % 86400) / 3600);
  const minutes = Math.floor((diffSeconds % 3600) / 60);
  const seconds = diffSeconds % 60;
  return { days, hours, minutes, seconds, isPast: false };
}

export function formatDateIndo(dateIso: string): string {
  const date = new Date(dateIso);
  if (Number.isNaN(date.getTime())) {
    return 'Tanggal menyusul';
  }
  // Format consistently in Asia/Jakarta (WIB, UTC+7) so the day matches the Indonesian event date.
  const wibDate = new Date(date.getTime() + 7 * 60 * 60 * 1000);
  const dayName = INDONESIAN_DAYS[wibDate.getUTCDay()];
  const dayNum = wibDate.getUTCDate();
  const monthName = INDONESIAN_MONTHS[wibDate.getUTCMonth()];
  const year = wibDate.getUTCFullYear();
  return `${dayName}, ${dayNum} ${monthName} ${year}`;
}

export function parseGuestNameFromSearch(search: string): {
  guestName: string;
  isPersonalized: boolean;
} {
  const params = new URLSearchParams(search);
  const raw = params.get('to') ?? params.get('kepada') ?? params.get('tamu') ?? '';
  const cleaned = raw.replace(/\s+/g, ' ').trim().slice(0, MAX_GUEST_NAME_LENGTH);
  if (!cleaned) {
    return { guestName: DEFAULT_GUEST_LABEL, isPersonalized: false };
  }
  return { guestName: cleaned, isPersonalized: true };
}

function escapeIcsText(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/\r?\n/g, '\\n')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;');
}

function toIcsUtcStamp(date: Date): string {
  return (
    date.getUTCFullYear() +
    padTwo(date.getUTCMonth() + 1) +
    padTwo(date.getUTCDate()) +
    'T' +
    padTwo(date.getUTCHours()) +
    padTwo(date.getUTCMinutes()) +
    padTwo(date.getUTCSeconds()) +
    'Z'
  );
}

export function generateIcsContent(config: WeddingConfig, now: Date = new Date()): string {
  const couple = `${config.bride.shortName} & ${config.groom.shortName}`;
  const start = new Date(config.akad.dateIso);
  const safeStart = Number.isNaN(start.getTime()) ? new Date(config.weddingDateIso) : start;
  const end = new Date(safeStart.getTime() + 3 * 60 * 60 * 1000);
  const location = `${config.akad.venueName}, ${config.akad.address}`;
  const description = [
    `Akad Nikah ${config.bride.fullName} & ${config.groom.fullName}`,
    `${config.akad.title}: ${config.akad.timeRange}`,
    `Lokasi: ${location}`,
    `Peta: ${config.akad.mapsUrl}`,
  ].join('\n');

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Undangan Pernikahan Adat Jawa//ID',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:akad-${safeStart.getTime()}@undangan-jawa.local`,
    `DTSTAMP:${toIcsUtcStamp(now)}`,
    `DTSTART:${toIcsUtcStamp(safeStart)}`,
    `DTEND:${toIcsUtcStamp(end)}`,
    `SUMMARY:${escapeIcsText(`Akad Nikah ${couple}`)}`,
    `LOCATION:${escapeIcsText(location)}`,
    `DESCRIPTION:${escapeIcsText(description)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  return lines.join('\r\n');
}

export function isSafeHttpUrl(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}
