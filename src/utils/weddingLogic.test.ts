import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_GUEST_LABEL,
  buildGuestInviteUrl,
  buildWhatsAppMessage,
  calculateCountdown,
  filterWishes,
  formatDateIndo,
  formatRelativeTimeId,
  generateIcsContent,
  isSafeHttpUrl,
  parseGuestListText,
  parseGuestNameFromSearch,
  summarizeWishes,
  validateWishInput,
} from './weddingLogic';
import type { RsvpWish, WeddingConfig } from '../types/wedding';

test('calculateCountdown returns exact days, hours, minutes, seconds for future timestamp', () => {
  const now = Date.parse('2027-04-20T06:00:00Z');
  const target = Date.parse('2027-04-22T09:15:30Z');
  const result = calculateCountdown(new Date(target).toISOString(), now);
  assert.deepEqual(result, { days: 2, hours: 3, minutes: 15, seconds: 30, isPast: false });
});

test('calculateCountdown clamps cleanly to zeros when target date has passed', () => {
  const now = Date.parse('2027-05-01T00:00:00Z');
  const result = calculateCountdown('2027-04-24T08:00:00+07:00', now);
  assert.deepEqual(result, { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true });
});

test('parseGuestNameFromSearch handles default, encoded names, and whitespace cleanup', () => {
  assert.deepEqual(parseGuestNameFromSearch(''), {
    guestName: DEFAULT_GUEST_LABEL,
    isPersonalized: false,
  });
  assert.deepEqual(parseGuestNameFromSearch('?to=Bapak+Budi+%20+Santoso'), {
    guestName: 'Bapak Budi Santoso',
    isPersonalized: true,
  });
  assert.deepEqual(parseGuestNameFromSearch('?kepada=Ibu%20Sari'), {
    guestName: 'Ibu Sari',
    isPersonalized: true,
  });
});

test('buildGuestInviteUrl strips internal flags and encodes guest parameter', () => {
  const url = buildGuestInviteUrl(
    'https://example.com/invite?autostart=1&mode=edit&to=Lama',
    'Dewi Lestari & Partner',
  );
  assert.equal(url, 'https://example.com/invite?to=Dewi+Lestari+%26+Partner');
});

test('parseGuestListText trims lines and removes case-insensitive duplicates', () => {
  const list = parseGuestListText('  Budi Santoso \n\nDewi Lestari\nbudi   santoso\nHendra Wijaya');
  assert.deepEqual(list, ['Budi Santoso', 'Dewi Lestari', 'Hendra Wijaya']);
});

test('validateWishInput rejects empty/short inputs and accepts valid submissions', () => {
  const invalid = validateWishInput({
    name: ' ',
    attendance: 'hadir',
    guestCount: 0,
    message: 'Hi',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.message);
  assert.ok(invalid.errors.guestCount);

  const valid = validateWishInput({
    name: 'Siti Aminah',
    attendance: 'hadir',
    guestCount: 2,
    message: 'Selamat menempuh hidup baru, semoga berbahagia selalu.',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});

  const declined = validateWishInput({
    name: 'Agus Salim',
    attendance: 'tidak_hadir',
    guestCount: 0,
    message: 'Mohon maaf tidak dapat hadir, doa terbaik untuk kalian.',
  });
  assert.equal(declined.valid, true);
});

test('summarizeWishes and filterWishes tally attendance and filter accurately', () => {
  const wishes: RsvpWish[] = [
    { id: '1', name: 'A', attendance: 'hadir', guestCount: 2, message: 'Selamat!', createdAtIso: '' },
    { id: '2', name: 'B', attendance: 'tidak_hadir', guestCount: 0, message: 'Maaf!', createdAtIso: '' },
    { id: '3', name: 'C', attendance: 'hadir', guestCount: 3, message: 'Bahagia!', createdAtIso: '' },
  ];
  assert.deepEqual(summarizeWishes(wishes), {
    total: 3,
    attendingCount: 2,
    totalGuests: 5,
    declinedCount: 1,
  });
  assert.equal(filterWishes(wishes, 'semua').length, 3);
  assert.equal(filterWishes(wishes, 'hadir').length, 2);
  assert.equal(filterWishes(wishes, 'tidak_hadir').length, 1);
});

test('formatRelativeTimeId formats seconds, minutes, hours, days in Indonesian', () => {
  const now = Date.parse('2027-01-10T12:00:00Z');
  assert.equal(formatRelativeTimeId('2027-01-10T11:59:40Z', now), 'Baru saja');
  assert.equal(formatRelativeTimeId('2027-01-10T11:45:00Z', now), '15 menit lalu');
  assert.equal(formatRelativeTimeId('2027-01-10T09:00:00Z', now), '3 jam lalu');
  assert.equal(formatRelativeTimeId('2027-01-08T12:00:00Z', now), '2 hari lalu');
});

test('formatDateIndo produces Indonesian date text', () => {
  assert.equal(formatDateIndo('2027-04-24T08:00:00+07:00'), 'Sabtu, 24 April 2027');
});

test('generateIcsContent escapes commas and emits valid VCALENDAR lines', () => {
  const sample = {
    weddingDateIso: '2027-04-24T08:00:00+07:00',
    bride: { shortName: 'Raras', fullName: 'Rarasati Putri' },
    groom: { shortName: 'Bagas', fullName: 'Bagaskara Putra' },
    akad: {
      title: 'Akad Nikah',
      dateIso: '2027-04-24T08:00:00+07:00',
      timeRange: '08.00 – 10.00 WIB',
      venueName: 'Pendopo Ndalem',
      address: 'Jl. Mawar No. 1, Yogyakarta',
    },
    resepsi: {
      title: 'Resepsi',
      timeRange: '11.00 – 14.00 WIB',
    },
  } as unknown as WeddingConfig;

  const ics = generateIcsContent(sample, new Date('2027-01-01T00:00:00Z'));
  assert.ok(ics.includes('BEGIN:VCALENDAR'));
  assert.ok(ics.includes('SUMMARY:Pernikahan Raras & Bagas'));
  assert.ok(ics.includes('LOCATION:Pendopo Ndalem\\, Jl. Mawar No. 1\\, Yogyakarta'));
  assert.ok(ics.includes('END:VCALENDAR'));
});

test('buildWhatsAppMessage includes recipient, couple, date, and URL', () => {
  const msg = buildWhatsAppMessage('Raras & Bagas', 'Ibu Sari', 'https://a.test/?to=Ibu+Sari', 'Sabtu, 24 April 2027');
  assert.ok(msg.includes('Kepada Yth. Ibu Sari'));
  assert.ok(msg.includes('Raras & Bagas'));
  assert.ok(msg.includes('https://a.test/?to=Ibu+Sari'));
});

test('isSafeHttpUrl rejects javascript: URLs and allows http/https', () => {
  assert.equal(isSafeHttpUrl('https://maps.google.com/?q=Jogja'), true);
  assert.equal(isSafeHttpUrl('javascript:alert(1)'), false);
  assert.equal(isSafeHttpUrl(''), false);
});
