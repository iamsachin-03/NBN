/** A name from `DISTRICT_INFO` in `@/lib/geo`, "Patna", or "North Bihar" when unknown */
export type District = string;

export interface CorrespondentCard {
  slug: string;
  displayName: string;
  displayNameHi: string;
  district: string;
  division: string;
  bio: string;
  bioHi: string;
  languages: string[];
  beats: string[];
  verified: boolean;
  storyCount: number;
}

export type NewsCategory =
  | "Politics"
  | "Business"
  | "Education"
  | "Agriculture"
  | "Infrastructure"
  | "Health"
  | "Crime"
  | "Culture"
  | "History"
  | "Development";

export interface NewsArticle {
  id: string;
  slug?: string;
  title: string;
  titleHindi?: string;
  excerpt: string;
  excerptHindi?: string;
  district: District;
  category: NewsCategory;
  sourceName: string;
  sourceUrl?: string;
  correspondent: string;
  verified: boolean;
  publishedAt: string;
  updatedAt?: string | null;
  imageUrl?: string;
  breaking?: boolean;
  featured?: boolean;
}

export interface TopStoryCard {
  id: string;
  category: string;
  title: string;
  titleHindi?: string;
  color: "green" | "orange" | "pink" | "blue";
  emoji: string;
}

export type VideoProviderType = "YOUTUBE" | "YOUTUBE_SHORT" | "EXTERNAL";

export interface VideoClip {
  id: string;
  slug: string;
  title: string;
  titleHindi?: string;
  description: string;
  descriptionHindi?: string;
  district: District;
  category: NewsCategory | string;
  provider: VideoProviderType;
  videoUrl: string;
  embedId?: string | null;
  thumbnailUrl?: string | null;
  durationSec?: number;
  isShort: boolean;
  featured?: boolean;
  sourceName?: string;
  publishedAt: string;
}

export interface JobListing {
  id: string;
  title: string;
  employer: string;
  district: District;
  type: "government" | "private" | "course";
  salary?: string;
  deadline?: string;
  tags: string[];
  tagLabel?: string;
  tagColor?: "green" | "blue" | "purple";
  verified?: boolean;
  postedAt?: string;
}

export interface CourseListing {
  id: string;
  title: string;
  provider: string;
  duration: string;
  mode: "online" | "offline" | "hybrid";
  fee: string;
  category: string;
}

export interface MarketplaceListing {
  id: string;
  title: string;
  category: "agriculture" | "crafts" | "vehicles" | "livestock" | "property" | "services" | "electronics";
  price: string;
  district: District;
  seller?: string;
  imageEmoji: string;
  postedAt?: string;
}

export type CultureLiteratureKind = "story" | "poem" | "tale";

export type CultureStoryPillar =
  | "mithila-art"
  | "maithili"
  | "makhana"
  | "festivals"
  | "food"
  | "history"
  | "music"
  | "folklore"
  | "poetry";

export interface CultureStory {
  id: string;
  kind: CultureLiteratureKind;
  title: string;
  titleHindi?: string;
  pillar: CultureStoryPillar;
  excerpt: string;
  excerptHindi?: string;
  body?: string;
  bodyHindi?: string;
  author?: string;
  authorHindi?: string;
  district?: string;
  era?: string;
  eraHindi?: string;
  sourceName?: string;
  sourceUrl?: string;
  sourceNote?: string;
  sourceNoteHindi?: string;
  sort?: number;
}

export interface AdTier {
  id: string;
  name: string;
  price: number;
  pricePeriod: "week" | "month";
  placement: string;
  features: string[];
  highlighted?: boolean;
  badge?: string;
}

export interface PollOption {
  id: string;
  label: string;
  votes: number;
}

export interface WeatherSnapshot {
  district: District;
  tempC: number;
  condition: string;
  conditionHi?: string;
  humidity?: number;
  featured?: boolean;
}

export interface CulturePillar {
  id: string;
  title: string;
  emoji: string;
  color: string;
  excerpt: string;
}

export interface HistoryStory {
  id: string;
  title: string;
  era:
    | "mithila-kingdom"
    | "colonial"
    | "freedom"
    | "archaeology"
    | "trade"
    | "folklore";
  excerpt: string;
  detail?: string;
  readMinutes?: number;
  featured?: boolean;
}

export interface HistoryPillar {
  id: string;
  title: string;
  emoji: string;
  color: string;
  excerpt: string;
}

export interface HistoryFact {
  id: string;
  title: string;
  emoji: string;
  fact: string;
  detail?: string;
  undisclosed?: boolean;
}

export interface UniquenessFact {
  id: string;
  title: string;
  emoji: string;
  fact: string;
}

/** Digital Museum — North Bihar heritage halls */
export type MuseumGalleryId =
  | "sculptures"
  | "tales"
  | "history"
  | "travel"
  | "folk-art";

export interface MuseumGallery {
  id: MuseumGalleryId;
  emoji: string;
  accentClass: string;
}

export interface MuseumExhibit {
  id: string;
  galleryId: MuseumGalleryId;
  title: string;
  titleHindi: string;
  era: string;
  eraHindi: string;
  district: string;
  medium?: string;
  mediumHindi?: string;
  summary: string;
  summaryHindi: string;
  story: string;
  storyHindi: string;
  source?: string;
  featured?: boolean;
  /** Hero image — Wikimedia / credited source */
  imageUrl?: string;
  imageAlt?: string;
  imageAltHindi?: string;
  imageCredit?: string;
  /** Optional YouTube watch or shorts URL */
  videoUrl?: string;
  videoTitle?: string;
  videoTitleHindi?: string;
}

export interface MuseumTravelStop {
  order: number;
  name: string;
  nameHindi: string;
  district: string;
  highlight: string;
  highlightHindi: string;
  tip?: string;
  tipHindi?: string;
}

export interface MuseumTravelTrail {
  id: string;
  title: string;
  titleHindi: string;
  duration: string;
  durationHindi: string;
  emoji: string;
  intro: string;
  introHindi: string;
  stops: MuseumTravelStop[];
  coverImageUrl?: string;
  coverImageAlt?: string;
  coverImageAltHindi?: string;
  videoUrl?: string;
}
