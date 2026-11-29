export interface TimelineItem {
  id: string;
  date: string;
  title: string;
  subtitle?: string;
  description: string;
  iconName: 'sparkles' | 'message-circle' | 'heart' | 'calendar' | 'map-pin' | 'star' | 'gift' | 'infinity';
  tag?: string;
  isMilestone?: boolean;
  isPlaceholder?: boolean;
}

export interface JournalEntry {
  id: number;
  title: string;
  date: string;
  isDatePending?: boolean;
  location?: string;
  quote?: string;
  content: string[];
  pressedFlower: 'red-rose' | 'pink-rose' | 'white-rose' | 'golden-rose';
  imagePlaceholderText: string;
  image?: string;
  notes?: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  date: string;
  caption: string;
  location?: string;
  image: string;
  aspectRatio?: 'square' | 'portrait' | 'landscape';
}

export interface LoveLetterData {
  salutation: string;
  heading: string;
  paragraphs: string[];
  closing: string;
  sender: string;
  date: string;
}

export interface PromiseItem {
  id: number;
  title: string;
  promise: string;
  icon: string;
}

export interface RelationshipConfig {
  couple: {
    herName: string;
    myName: string;
    herNickname: string;
    myNickname: string;
  };
  meta: {
    siteTitle: string;
    subtitle: string;
    themeQuote: string;
  };
  dates: {
    firstConnection: string;
    relationshipSixMonths: string;
    firstAnniversary: string;
    totalDays: number;
  };
  specialLocation: {
    name: string;
    landmark: string;
    city: string;
    state: string;
    country: string;
    coordinates: [number, number]; // [lat, lng]
    quote: string;
    subQuote: string;
    googleMapsUrl: string;
    placeholderImageDescription: string;
  };
  song: {
    title: string;
    artist: string;
    quote: string;
    personalNote: string;
    audioSrc: string;
    coverImage: string;
  };
  personalPhrase: {
    phrase: string;
    translation: string;
    revelation: string;
    closingNote: string;
  };
  letter: LoveLetterData;
  timeline: TimelineItem[];
  journal: JournalEntry[];
  gallery: GalleryPhoto[];
  promises: PromiseItem[];
}
