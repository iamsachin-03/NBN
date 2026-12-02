/** Six platform segments under the North Bihar Now master brand */

export type PlatformSegmentId =
  | "news"
  | "jobs"
  | "marketplace"
  | "culture"
  | "gov"
  | "ads";

export type PlatformSegmentConfig = {
  id: PlatformSegmentId;
  href: string;
  emoji: string;
  accentClass: string;
};

export const PLATFORM_SEGMENTS: PlatformSegmentConfig[] = [
  {
    id: "news",
    href: "/news",
    emoji: "📰",
    accentClass: "segment-accent-news",
  },
  {
    id: "jobs",
    href: "/jobs",
    emoji: "💼",
    accentClass: "segment-accent-jobs",
  },
  {
    id: "marketplace",
    href: "/marketplace",
    emoji: "🛒",
    accentClass: "segment-accent-bazaar",
  },
  {
    id: "culture",
    href: "/culture",
    emoji: "🎨",
    accentClass: "segment-accent-culture",
  },
  {
    id: "gov",
    href: "/services",
    emoji: "🏛️",
    accentClass: "segment-accent-gov",
  },
  {
    id: "ads",
    href: "/advertise",
    emoji: "📣",
    accentClass: "segment-accent-ads",
  },
];

export const NAV_GROUPS = [
  {
    labelKey: "discover" as const,
    items: [
      { href: "/", key: "home" as const },
      { href: "/news", key: "news" as const },
      { href: "/business", key: "business" as const },
      { href: "/patna", key: "patna" as const },
      { href: "/videos", key: "videos" as const },
      { href: "/history", key: "history" as const },
    ],
  },
  {
    labelKey: "earn" as const,
    items: [
      { href: "/jobs", key: "jobs" as const },
      { href: "/marketplace", key: "marketplace" as const },
    ],
  },
  {
    labelKey: "identity" as const,
    items: [
      { href: "/culture", key: "culture" as const },
      { href: "/museum", key: "museum" as const },
    ],
  },
  {
    labelKey: "services" as const,
    items: [
      { href: "/services", key: "services" as const },
      { href: "/advertise", key: "advertise" as const },
    ],
  },
] as const;

export const GOV_QUICK_LINKS = [
  { id: "bihar-gov", href: "https://bihar.gov.in" },
  { id: "cm-bihar", href: "https://cm.bihar.gov.in" },
  { id: "wrd", href: "https://wrdbihar.gov.in" },
];
