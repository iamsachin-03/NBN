export type SeedVideo = {
  slug: string;
  title: string;
  titleHindi?: string;
  description: string;
  district: string;
  category: string;
  videoUrl: string;
  durationSec?: number;
  isShort: boolean;
  featured: boolean;
  sourceName: string;
};

/** Only real North Bihar clips with their true source belong here; never placeholders. */
export const SEED_VIDEOS: SeedVideo[] = [];
