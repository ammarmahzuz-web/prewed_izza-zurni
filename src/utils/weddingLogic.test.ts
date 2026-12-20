import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_GUEST_LABEL,
  calculateCountdown,
  formatDateIndo,
  generateIcsContent,
  isSafeHttpUrl,
  padTwo,
  parseGuestNameFromSearch,
} from './weddingLogic';
import type { WeddingConfig } from '../types/wedding';

test('formatDateIndo formats 2026-12-27T08:00:00+07:00 as Minggu, 27 Desember 2026 regardless of host TZ', () => {
  assert.equal(formatDateIndo('2026-12-27T08:00:00+07:00'), 'Minggu, 27 Desember 2026');
  assert.equal(formatDateIndo('invalid-date'), 'Tanggal menyusul');
});

test('calculateCountdown returns exact remaining time for Izza & Agung date', () => {
  const now = Date.parse('2026-12-25T01:00:00Z'); // 08:00 WIB on 25 Dec
  const result = calculateCountdown('2026-12-27T08:00:00+07:00', now);
  assert.deepEqual(result, { days: 2, hours: 0, minutes: 0, seconds: 0, isPast: false });
});

test('calculateCountdown clamps to zeros once the date has passed', () => {
  const now = Date.parse('2026-12-28T00:00:00Z');
  const result = calculateCountdown('2026-12-27T08:00:00+07:00', now);
  assert.deepEqual(result, { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true });
});

test('parseGuestNameFromSearch handles default, encoded names, and whitespace cleanup', () => {
  assert.deepEqual(parseGuestNameFromSearch(''), {
    guestName: DEFAULT_GUEST_LABEL,
    isPersonalized: false,
  });
  assert.deepEqual(parseGuestNameFromSearch('?to=Bapak+Ahmad+%20+Fauzi'), {
    guestName: 'Bapak Ahmad Fauzi',
    isPersonalized: true,
  });
  assert.deepEqual(parseGuestNameFromSearch('?kepada=Ibu%20Sari'), {
    guestName: 'Ibu Sari',
    isPersonalized: true,
  });
});

test('generateIcsContent outputs Akad-only VCALENDAR for Izza & Agung without Resepsi', () => {
  const sample = {
    weddingDateIso: '2026-12-27T08:00:00+07:00',
    bride: { shortName: 'Izza', fullName: 'Batrisyia Izzati' },
    groom: { shortName: 'Agung', fullName: 'Zurni Agung Al Rizki' },
    akad: {
      title: 'Akad Nikah',
      dateIso: '2026-12-27T08:00:00+07:00',
      timeRange: '08.00 WIB – Selesai',
      venueName: 'Rumah Bapak Sutikno',
      address: 'Jl. Nasional 3, Dusun Bakung, Rejodadi',
      mapsUrl: 'https://maps.app.goo.gl/m7WucPfHEfDWkhqb6',
    },
  } as unknown as WeddingConfig;

  const ics = generateIcsContent(sample, new Date('2026-12-18T00:00:00Z'));
  assert.ok(ics.includes('BEGIN:VCALENDAR'));
  assert.ok(ics.includes('SUMMARY:Akad Nikah Izza & Agung'));
  assert.ok(ics.includes('LOCATION:Rumah Bapak Sutikno\\, Jl. Nasional 3\\, Dusun Bakung\\, Rejodadi'));
  assert.ok(ics.includes('https://maps.app.goo.gl/m7WucPfHEfDWkhqb6'));
  assert.equal(ics.toLowerCase().includes('resepsi'), false);
  assert.ok(ics.includes('END:VCALENDAR'));
});

test('isSafeHttpUrl allows the couple Maps & Instagram URLs and rejects javascript URLs', () => {
  assert.equal(isSafeHttpUrl('https://maps.app.goo.gl/m7WucPfHEfDWkhqb6'), true);
  assert.equal(
    isSafeHttpUrl('https://www.instagram.com/izaaaaaaaaaaaa_a?jplx=MWhuNms2d2R3OHRp'),
    true,
  );
  assert.equal(
    isSafeHttpUrl('https://www.instagram.com/sht_agung22?hvrq=amo5dHp5ZmFhMXpm'),
    true,
  );
  assert.equal(isSafeHttpUrl('javascript:alert(1)'), false);
  assert.equal(isSafeHttpUrl(''), false);
});

test('padTwo pads single-digit numbers cleanly', () => {
  assert.equal(padTwo(7), '07');
  assert.equal(padTwo(12), '12');
  assert.equal(padTwo(-3), '00');
});
