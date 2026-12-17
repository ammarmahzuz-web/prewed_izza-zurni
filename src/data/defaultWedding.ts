import type { RsvpWish, WeddingConfig } from '../types/wedding';

export const STATIC_ART = {
  gebyokGate: '/src/assets/images/gebyok_carved_gate_1797481006689.jpg',
  jogloWide: '/src/assets/images/joglo_pendopo_wide_1797481005594.jpg',
  floralVignette: '/src/assets/images/floral_joglo_vignette_1797481008053.jpg',
  brideSample: '/src/assets/images/bride_portrait_sample_1797481008506.jpg',
  groomSample: '/src/assets/images/groom_portrait_sample_1797481007388.jpg',
  coupleCourtyardSample: '/src/assets/images/couple_courtyard_sample_1797481008550.jpg',
} as const;

export const AUDIO_SOURCES = {
  mp3: '/assets/audio/musik-jawa.mp3',
  ogg: '/assets/audio/musik-jawa.ogg',
  fallbackMp4: '/assets/aistudio/ssstik.io_1797480593848_989d3360.mp4',
} as const;

export const DEFAULT_WEDDING_CONFIG: WeddingConfig = {
  tagline: 'The Wedding of',
  weddingDateIso: '2027-04-24T08:00:00+07:00',
  city: 'Yogyakarta',
  greetingArabic: "Assalamu'alaikum Warahmatullahi Wabarakatuh",
  openingVerse:
    'Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan-pasangan dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya, dan dijadikan-Nya di antaramu rasa kasih dan sayang. Sesungguhnya pada yang demikian itu benar-benar terdapat tanda-tanda bagi kaum yang berfikir.',
  openingVerseSource: 'QS. Ar-Rum : 21',
  openingIntro:
    'Dengan memohon rahmat dan ridho Allah SWT, kami bermaksud menyelenggarakan upacara pernikahan putra-putri kami. Merupakan kehormatan apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu.',
  bride: {
    shortName: 'Raras',
    fullName: 'Rarasati Putri Wardhani',
    parents: 'Putri pertama dari Bapak Hendra Wardhani & Ibu Sri Wahyuni',
    origin: 'Yogyakarta',
    instagram: '@rarasati.pw',
    photoUrl: STATIC_ART.brideSample,
  },
  groom: {
    shortName: 'Bagas',
    fullName: 'Bagaskara Putra Pratama',
    parents: 'Putra kedua dari Bapak Bambang Pratama & Ibu Endang Lestari',
    origin: 'Surakarta',
    instagram: '@bagaskara.pp',
    photoUrl: STATIC_ART.groomSample,
  },
  coupleHeroPhotoUrl: STATIC_ART.coupleCourtyardSample,
  akad: {
    title: 'Akad Nikah',
    dateIso: '2027-04-24T08:00:00+07:00',
    timeRange: '08.00 – 10.00 WIB',
    venueName: 'Pendopo Ndalem Suryowijayan',
    address: 'Jl. Suryowijayan No. 28, Mantrijeron, Kota Yogyakarta, DI Yogyakarta',
    mapsUrl: 'https://maps.google.com/?q=Mantrijeron+Yogyakarta',
    note: 'Prosesi ijab kabul dilaksanakan secara khidmat bersama keluarga inti dan tamu undangan.',
  },
  resepsi: {
    title: 'Resepsi & Panggih',
    dateIso: '2027-04-24T11:00:00+07:00',
    timeRange: '11.00 – 14.00 WIB',
    venueName: 'Pendopo Ndalem Suryowijayan',
    address: 'Jl. Suryowijayan No. 28, Mantrijeron, Kota Yogyakarta, DI Yogyakarta',
    mapsUrl: 'https://maps.google.com/?q=Mantrijeron+Yogyakarta',
    note: 'Busana: Batik, kebaya, atau pakaian formal bernuansa gading, krem, dan cokelat lembut.',
  },
  stories: [
    {
      id: 'story-1',
      year: '2023',
      title: 'Awal Bertemu',
      body: 'Pertemuan sederhana di sebuah acara komunitas budaya di Yogyakarta menjadi awal percakapan hangat yang perlahan menumbuhkan rasa saling menghargai.',
    },
    {
      id: 'story-2',
      year: '2025',
      title: 'Lamaran',
      body: 'Dihadiri keluarga besar kedua belah pihak dalam suasana penuh syukur, kami mengikat janji untuk melangkah menuju ikatan yang lebih sakral.',
    },
    {
      id: 'story-3',
      year: '2027',
      title: 'Menuju Pelaminan',
      body: 'Dengan restu orang tua dan doa dari orang-orang tercinta, kami siap memulai lembaran baru dalam balutan adat serta kesederhanaan rumah tangga.',
    },
  ],
  gallery: [
    {
      id: 'gal-1',
      imageUrl: STATIC_ART.brideSample,
      caption: 'Foto contoh mempelai wanita — dapat diganti',
      placeholderLabel: 'Foto Prewedding 01',
    },
    {
      id: 'gal-2',
      imageUrl: STATIC_ART.groomSample,
      caption: 'Foto contoh mempelai pria — dapat diganti',
      placeholderLabel: 'Foto Prewedding 02',
    },
    {
      id: 'gal-3',
      imageUrl: STATIC_ART.coupleCourtyardSample,
      caption: 'Foto contoh bersama di pendopo — dapat diganti',
      placeholderLabel: 'Foto Bersama 03',
    },
    {
      id: 'gal-4',
      imageUrl: STATIC_ART.jogloWide,
      caption: 'Ilustrasi pendopo Joglo — dapat diganti foto lokasi',
      placeholderLabel: 'Foto Momen 04',
    },
    {
      id: 'gal-5',
      imageUrl: null,
      caption: 'Momen lamaran',
      placeholderLabel: 'Foto Menyusul 05',
    },
    {
      id: 'gal-6',
      imageUrl: null,
      caption: 'Potret keluarga',
      placeholderLabel: 'Foto Menyusul 06',
    },
  ],
  livestream: {
    enabled: true,
    platform: 'YouTube Live',
    dateLabel: 'Sabtu, 24 April 2027',
    timeLabel: 'Mulai pukul 08.00 WIB',
    url: '',
    note: 'Bagi kerabat yang berhalangan hadir secara langsung, prosesi akad nikah dan upacara panggih dapat diikuti melalui siaran langsung.',
  },
  giftIntro:
    'Doa restu Bapak/Ibu/Saudara/i merupakan karunia yang sangat berarti bagi kami. Namun apabila berkenan memberikan tanda kasih, dapat disampaikan melalui tautan rekening atau alamat berikut.',
  giftAccounts: [
    {
      id: 'gift-1',
      provider: 'Bank BCA',
      accountNumber: '1234 5678 90',
      accountHolder: 'a.n. Rarasati Putri Wardhani',
    },
    {
      id: 'gift-2',
      provider: 'Bank Mandiri',
      accountNumber: '1370 0098 7654 3',
      accountHolder: 'a.n. Bagaskara Putra Pratama',
    },
  ],
  giftAddress: {
    recipient: 'Rarasati Putri Wardhani',
    address: 'Jl. Suryowijayan No. 28, Mantrijeron, Yogyakarta 55143 (Contoh alamat — dapat diubah)',
  },
  closingMessage:
    'Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu. Atas perhatian dan kehadirannya, kami ucapkan terima kasih.',
  closingJavanese: 'Matur nuwun sanget awit rawuh saha donga pangestunipun.',
  brideFamilyLabel: 'Keluarga Bpk. Hendra Wardhani & Ibu Sri Wahyuni',
  groomFamilyLabel: 'Keluarga Bpk. Bambang Pratama & Ibu Endang Lestari',
  musicTitle: 'Kusumaning Ratri — Jawa Klasik',
  isSampleNoticeVisible: true,
};

export const INITIAL_SEED_WISHES: RsvpWish[] = [
  {
    id: 'seed-1',
    name: 'dr. Ratna Kusuma & Keluarga',
    attendance: 'hadir',
    guestCount: 2,
    message:
      'Sugeng mangayubagya Mbak Raras dan Mas Bagas. Semoga menjadi keluarga sakinah, mawaddah, warahmah, serta selalu rukun hingga akhir hayat.',
    createdAtIso: '2026-12-16T07:30:00Z',
  },
  {
    id: 'seed-2',
    name: 'Dimas Aditya',
    attendance: 'hadir',
    guestCount: 1,
    message:
      'Selamat menempuh hidup baru untuk sahabat terbaik! Semoga seluruh rangkaian acara berjalan lancar dan penuh berkah.',
    createdAtIso: '2026-12-15T14:15:00Z',
  },
  {
    id: 'seed-3',
    name: 'Ibu Wulan Nugroho',
    attendance: 'tidak_hadir',
    guestCount: 0,
    message:
      'Mohon maaf belum bisa hadir langsung karena sedang di luar kota. Doa terbaik dari jauh, semoga langgeng dan dilimpahi kebahagiaan.',
    createdAtIso: '2026-12-14T10:00:00Z',
  },
];

export const CHAPTERS = [
  { id: 'pembuka', index: '01', label: 'Pembuka' },
  { id: 'mempelai', index: '02', label: 'Mempelai' },
  { id: 'acara', index: '03', label: 'Acara' },
  { id: 'kisah', index: '04', label: 'Kisah' },
  { id: 'galeri', index: '05', label: 'Galeri' },
  { id: 'ucapan', index: '06', label: 'Ucapan' },
] as const;
