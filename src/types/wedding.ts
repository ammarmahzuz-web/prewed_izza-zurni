export type AttendanceStatus = 'hadir' | 'tidak_hadir';
export type WishFilter = 'semua' | AttendanceStatus;
export type GateState = 'closed' | 'opening' | 'open';

export interface PersonProfile {
  shortName: string;
  fullName: string;
  parents: string;
  origin: string;
  instagram: string;
  photoUrl: string;
}

export interface EventDetail {
  title: string;
  dateIso: string;
  timeRange: string;
  venueName: string;
  address: string;
  mapsUrl: string;
  note: string;
}

export interface StoryChapter {
  id: string;
  year: string;
  title: string;
  body: string;
}

export interface GallerySlot {
  id: string;
  imageUrl: string | null;
  caption: string;
  placeholderLabel: string;
}

export interface GiftAccount {
  id: string;
  provider: string;
  accountNumber: string;
  accountHolder: string;
}

export interface WeddingConfig {
  tagline: string;
  weddingDateIso: string;
  city: string;
  greetingArabic: string;
  openingVerse: string;
  openingVerseSource: string;
  openingIntro: string;
  bride: PersonProfile;
  groom: PersonProfile;
  coupleHeroPhotoUrl: string;
  akad: EventDetail;
  resepsi: EventDetail;
  stories: StoryChapter[];
  gallery: GallerySlot[];
  livestream: {
    enabled: boolean;
    platform: string;
    dateLabel: string;
    timeLabel: string;
    url: string;
    note: string;
  };
  giftIntro: string;
  giftAccounts: GiftAccount[];
  giftAddress: {
    recipient: string;
    address: string;
  };
  closingMessage: string;
  closingJavanese: string;
  brideFamilyLabel: string;
  groomFamilyLabel: string;
  musicTitle: string;
  isSampleNoticeVisible: boolean;
}

export interface RsvpWish {
  id: string;
  name: string;
  attendance: AttendanceStatus;
  guestCount: number;
  message: string;
  createdAtIso: string;
}

export interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

export interface WishValidationResult {
  valid: boolean;
  errors: {
    name?: string;
    message?: string;
    guestCount?: string;
  };
}

export interface WishSummary {
  total: number;
  attendingCount: number;
  totalGuests: number;
  declinedCount: number;
}

export type EditorTab = 'mempelai' | 'acara' | 'foto' | 'tamu';
