export type GateState = 'closed' | 'opening' | 'open';

export interface PersonProfile {
  shortName: string;
  fullName: string;
  parents: string;
  origin?: string;
  instagram: string;
  instagramUrl: string;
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
  stories: StoryChapter[];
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
}

export interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}
