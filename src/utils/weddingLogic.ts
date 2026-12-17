import type {
  AttendanceStatus,
  CountdownParts,
  RsvpWish,
  WeddingConfig,
  WishFilter,
  WishSummary,
  WishValidationResult,
} from '../types/wedding';

export const DEFAULT_GUEST_LABEL = 'Bapak/Ibu/Saudara/i';
export const MAX_WISH_NAME_LENGTH = 80;
export const MAX_WISH_MESSAGE_LENGTH = 350;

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
  const dayName = INDONESIAN_DAYS[date.getDay()];
  const dayNum = date.getDate();
  const monthName = INDONESIAN_MONTHS[date.getMonth()];
  const year = date.getFullYear();
  return `${dayName}, ${dayNum} ${monthName} ${year}`;
}

export function parseGuestNameFromSearch(search: string): {
  guestName: string;
  isPersonalized: boolean;
} {
  const params = new URLSearchParams(search);
  const raw = params.get('to') ?? params.get('kepada') ?? params.get('tamu') ?? '';
  const cleaned = raw.replace(/\s+/g, ' ').trim().slice(0, MAX_WISH_NAME_LENGTH);
  if (!cleaned) {
    return { guestName: DEFAULT_GUEST_LABEL, isPersonalized: false };
  }
  return { guestName: cleaned, isPersonalized: true };
}

export function buildGuestInviteUrl(baseUrl: string, guestName: string): string {
  const trimmed = guestName.replace(/\s+/g, ' ').trim();
  const url = new URL(baseUrl);
  url.searchParams.delete('autostart');
  url.searchParams.delete('mode');
  if (trimmed) {
    url.searchParams.set('to', trimmed);
  } else {
    url.searchParams.delete('to');
  }
  return url.toString();
}

export function buildWhatsAppMessage(
  coupleTitle: string,
  guestName: string,
  inviteUrl: string,
  eventDateLabel: string,
): string {
  const recipient = guestName.trim() || DEFAULT_GUEST_LABEL;
  return [
    `Kepada Yth. ${recipient},`,
    '',
    'Assalamu’alaikum Warahmatullahi Wabarakatuh.',
    `Dengan penuh rasa syukur, kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara pernikahan ${coupleTitle} pada ${eventDateLabel}.`,
    '',
    `Silakan membuka undangan digital melalui tautan berikut:`,
    inviteUrl,
    '',
    'Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila berkenan hadir serta memberikan doa restu. Matur nuwun.',
  ].join('\n');
}

export function parseGuestListText(raw: string): string[] {
  const seen = new Set<string>();
  const results: string[] = [];
  for (const line of raw.split(/\r?\n/)) {
    const cleaned = line.replace(/\s+/g, ' ').trim();
    if (!cleaned) continue;
    const key = cleaned.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    results.push(cleaned);
  }
  return results;
}

export function validateWishInput(input: {
  name: string;
  attendance: AttendanceStatus;
  guestCount: number;
  message: string;
}): WishValidationResult {
  const errors: WishValidationResult['errors'] = {};
  const trimmedName = input.name.trim();
  const trimmedMessage = input.message.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Mohon tuliskan nama lengkap Anda (minimal 2 karakter).';
  } else if (trimmedName.length > MAX_WISH_NAME_LENGTH) {
    errors.name = `Nama maksimal ${MAX_WISH_NAME_LENGTH} karakter.`;
  }

  if (trimmedMessage.length < 5) {
    errors.message = 'Mohon tuliskan ucapan atau doa restu (minimal 5 karakter).';
  } else if (trimmedMessage.length > MAX_WISH_MESSAGE_LENGTH) {
    errors.message = `Ucapan maksimal ${MAX_WISH_MESSAGE_LENGTH} karakter.`;
  }

  if (input.attendance === 'hadir') {
    if (!Number.isInteger(input.guestCount) || input.guestCount < 1 || input.guestCount > 10) {
      errors.guestCount = 'Jumlah tamu harus antara 1 sampai 10 orang.';
    }
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function summarizeWishes(wishes: readonly RsvpWish[]): WishSummary {
  let attendingCount = 0;
  let totalGuests = 0;
  let declinedCount = 0;

  for (const wish of wishes) {
    if (wish.attendance === 'hadir') {
      attendingCount += 1;
      totalGuests += Math.max(1, wish.guestCount);
    } else {
      declinedCount += 1;
    }
  }

  return {
    total: wishes.length,
    attendingCount,
    totalGuests,
    declinedCount,
  };
}

export function filterWishes(wishes: readonly RsvpWish[], filter: WishFilter): RsvpWish[] {
  if (filter === 'semua') return [...wishes];
  return wishes.filter((wish) => wish.attendance === filter);
}

export function formatRelativeTimeId(isoDate: string, nowMs: number): string {
  const ts = Date.parse(isoDate);
  if (!Number.isFinite(ts)) return '';
  const diffSec = Math.max(0, Math.floor((nowMs - ts) / 1000));
  if (diffSec < 60) return 'Baru saja';
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin} menit lalu`;
  const diffHour = Math.floor(diffMin / 60);
  if (diffHour < 24) return `${diffHour} jam lalu`;
  const diffDay = Math.floor(diffHour / 24);
  if (diffDay < 14) return `${diffDay} hari lalu`;
  const date = new Date(ts);
  return `${date.getDate()} ${INDONESIAN_MONTHS[date.getMonth()]} ${date.getFullYear()}`;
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
  const end = new Date(safeStart.getTime() + 6 * 60 * 60 * 1000);
  const location = `${config.akad.venueName}, ${config.akad.address}`;
  const description = [
    `Pernikahan ${config.bride.fullName} & ${config.groom.fullName}`,
    `${config.akad.title}: ${config.akad.timeRange}`,
    `${config.resepsi.title}: ${config.resepsi.timeRange}`,
    `Lokasi: ${location}`,
  ].join('\n');

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Undangan Pernikahan Adat Jawa//ID',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:wedding-${safeStart.getTime()}@undangan-jawa.local`,
    `DTSTAMP:${toIcsUtcStamp(now)}`,
    `DTSTART:${toIcsUtcStamp(safeStart)}`,
    `DTEND:${toIcsUtcStamp(end)}`,
    `SUMMARY:${escapeIcsText(`Pernikahan ${couple}`)}`,
    `LOCATION:${escapeIcsText(location)}`,
    `DESCRIPTION:${escapeIcsText(description)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  return lines.join('\r\n');
}

export function normalizeDateForInput(dateIso: string): string {
  const parsed = new Date(dateIso);
  if (Number.isNaN(parsed.getTime())) return '2027-04-24T08:00';
  return (
    `${parsed.getFullYear()}-${padTwo(parsed.getMonth() + 1)}-${padTwo(parsed.getDate())}` +
    `T${padTwo(parsed.getHours())}:${padTwo(parsed.getMinutes())}`
  );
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
