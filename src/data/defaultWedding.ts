import type { WeddingConfig } from '../types/wedding';

export const STATIC_ART = {
  gebyokGate: '/src/assets/images/gebyok_carved_gate_1797481006689.jpg',
  jogloWide: '/src/assets/images/joglo_pendopo_wide_1797481005594.jpg',
  floralVignette: '/src/assets/images/floral_joglo_vignette_1797481008053.jpg',
  brideCartoon: '/src/assets/images/cartoon_bride_jawa_1797577013892.jpg',
  groomCartoon: '/src/assets/images/cartoon_groom_tan_1797734937433.jpg',
  coupleCartoon: '/src/assets/images/cartoon_couple_tan_1797734937367.jpg',
} as const;

export const AUDIO_SOURCES = {
  mp3: '/assets/audio/musik-jawa.mp3',
  ogg: '/assets/audio/musik-jawa.ogg',
  fallbackMp4: '/assets/aistudio/ssstik.io_1797480593848_989d3360.mp4',
} as const;

export const WEDDING_CONFIG: WeddingConfig = {
  tagline: 'The Wedding of',
  weddingDateIso: '2026-12-27T08:00:00+07:00',
  city: 'Rejodadi',
  greetingArabic: "Assalamu'alaikum Warahmatullahi Wabarakatuh",
  openingVerse:
    'Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan-pasangan dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya, dan dijadikan-Nya di antaramu rasa kasih dan sayang. Sesungguhnya pada yang demikian itu benar-benar terdapat tanda-tanda bagi kaum yang berfikir.',
  openingVerseSource: 'QS. Ar-Rum : 21',
  openingIntro:
    'Dengan memohon rahmat dan ridho Allah SWT, kami bermaksud menyelenggarakan akad nikah putra-putri kami. Merupakan kehormatan apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu.',
  bride: {
    shortName: 'Izza',
    fullName: 'Batrisyia Izzati',
    parents: 'Putri dari Bapak Sutikno Arya Bowo & Ibu Mapriyatun',
    instagram: '@izaaaaaaaaaaaa_a',
    instagramUrl: 'https://www.instagram.com/izaaaaaaaaaaaa_a?jplx=MWhuNms2d2R3OHRp',
    photoUrl: STATIC_ART.brideCartoon,
  },
  groom: {
    shortName: 'Agung',
    fullName: 'Zurni Agung Al Rizki',
    parents: 'Putra dari Bapak Achmad Sobir & Ibu Atin Suryati',
    instagram: '@sht_agung22',
    instagramUrl: 'https://www.instagram.com/sht_agung22?hvrq=amo5dHp5ZmFhMXpm',
    photoUrl: STATIC_ART.groomCartoon,
  },
  coupleHeroPhotoUrl: STATIC_ART.coupleCartoon,
  akad: {
    title: 'Akad Nikah',
    dateIso: '2026-12-27T08:00:00+07:00',
    timeRange: '08.00 WIB – Selesai',
    venueName: 'Rumah Bapak Sutikno',
    address: 'Jl. Nasional 3, Dusun Bakung, Rejodadi',
    mapsUrl: 'https://maps.app.goo.gl/m7WucPfHEfDWkhqb6',
    note: 'Prosesi ijab kabul dilaksanakan secara khidmat bersama keluarga dan tamu undangan.',
  },
  stories: [
    {
      id: 'story-1',
      year: 'Awal',
      title: 'Pertemuan Pertama',
      body: 'Berawal dari perkenalan sederhana yang membawa percakapan hangat, perlahan tumbuh rasa saling percaya dan keinginan untuk saling menjaga.',
    },
    {
      id: 'story-2',
      year: 'Khitbah',
      title: 'Lamaran',
      body: 'Dihadiri keluarga besar kedua belah pihak dalam suasana penuh syukur, kami memantapkan niat untuk melangkah menuju ikatan yang lebih sakral.',
    },
    {
      id: 'story-3',
      year: 'Desember 2026',
      title: 'Akad Nikah',
      body: 'Dengan restu kedua orang tua dan doa dari orang-orang tercinta, kami siap memulai lembaran baru membina rumah tangga yang sakinah, mawaddah, dan warahmah.',
    },
  ],
  giftIntro:
    'Doa restu Bapak/Ibu/Saudara/i merupakan karunia yang sangat berarti bagi kami. Namun apabila berkenan memberikan tanda kasih, dapat dikirimkan melalui rekening atau alamat berikut.',
  giftAccounts: [
    {
      id: 'dana-izza',
      provider: 'DANA',
      accountNumber: '088227796422',
      accountHolder: 'a.n. Izza',
    },
    {
      id: 'bri-agung',
      provider: 'Bank BRI',
      accountNumber: '678001017438535',
      accountHolder: 'a.n. Zurni Agung Al Rizki',
    },
  ],
  giftAddress: {
    recipient: 'Batrisyia Izzati',
    address: 'Rumah Bapak Sutikno, Jl. Nasional 3, Dusun Bakung, Rejodadi',
  },
  closingMessage:
    'Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu. Atas perhatian dan kehadirannya, kami ucapkan terima kasih.',
  closingJavanese: 'Matur nuwun sanget awit rawuh saha donga pangestunipun.',
  brideFamilyLabel: 'Keluarga Bpk. Sutikno Arya Bowo & Ibu Mapriyatun',
  groomFamilyLabel: 'Keluarga Bpk. Achmad Sobir & Ibu Atin Suryati',
  musicTitle: 'Kusumaning Ratri — Jawa Klasik',
};

export const CHAPTERS = [
  { id: 'pembuka', index: '01', label: 'Pembuka' },
  { id: 'mempelai', index: '02', label: 'Mempelai' },
  { id: 'acara', index: '03', label: 'Akad' },
  { id: 'kisah', index: '04', label: 'Kisah' },
  { id: 'kado', index: '05', label: 'Kado' },
] as const;
