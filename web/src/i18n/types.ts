import type { PageContentTree } from "./page-content/types";

/** Content locale: stories and data only carry Hindi and English variants */
export type Locale = "hi" | "en";

/** UI language; Maithili and Bhojpuri override Hindi strings and show Hindi content */
export type Language = Locale | "mai" | "bho";

export const LANGUAGES: { id: Language; label: string; short: string }[] = [
  { id: "hi", label: "हिन्दी", short: "हिं" },
  { id: "en", label: "English", short: "EN" },
  { id: "mai", label: "मैथिली", short: "मै" },
  { id: "bho", label: "भोजपुरी", short: "भो" },
];

export function contentLocaleOf(language: Language): Locale {
  return language === "en" ? "en" : "hi";
}

export type DeepPartial<T> = {
  [K in keyof T]?: T[K] extends string | string[] ? T[K] : T[K] extends object ? DeepPartial<T[K]> : T[K];
};

export const LOCALE_COOKIE = "uttarbaat_locale";
export const DEFAULT_LOCALE: Locale = "hi";

export type TranslationTree = {
  header: {
    brand: string;
    tagline: string;
    login: string;
    logout: string;
    subscribe: string;
    admin: string;
  };
  heritage: {
    ribbon: string;
    bannerAria: string;
    bannerTitle: string;
    banner: string;
    gridTitle: string;
    gridSubtitle: string;
    pillars: {
      madhubani: { title: string; desc: string };
      maithili: { title: string; desc: string };
      chhath: { title: string; desc: string };
      music: { title: string; desc: string };
      makhana: { title: string; desc: string };
      kohbar: { title: string; desc: string };
    };
  };
  theme: {
    light: string;
    dark: string;
    switchToLight: string;
    switchToDark: string;
  };
  mithilaTheme: {
    label: string;
    enable: string;
    disable: string;
    visionAria: string;
    visionTitle: string;
    visionBody: string;
    visionPillars: string[];
  };
  nav: {
    home: string;
    news: string;
    business: string;
    patna: string;
    services: string;
    jobs: string;
    marketplace: string;
    culture: string;
    history: string;
    museum: string;
    videos: string;
    advertise: string;
  };
  navGroups: {
    discover: string;
    earn: string;
    identity: string;
    services: string;
  };
  platform: {
    stripAria: string;
    stripLabel: string;
    stripSubtitle: string;
    govQuickTitle: string;
    govQuickDesc: string;
    govQuickMore: string;
    cultureTeaser: {
      title: string;
      desc: string;
      tags: string[];
      cta: string;
      museumCta: string;
    };
    segments: Record<
      string,
      { brand: string; title: string; desc: string }
    >;
  };
  segmentBadges: {
    news: string;
    jobs: string;
    bazaar: string;
    heritage: string;
    gov: string;
    ads: string;
    sponsored: string;
    breaking: string;
    verifiedListing: string;
    localSeller: string;
  };
  sectionPages: {
    business: { title: string; subtitle: string; hindi: string; banner: string };
    patna: { title: string; subtitle: string; hindi: string; banner: string };
  };
  govServices: {
    title: string;
    subtitle: string;
    hindi: string;
    banner: string;
    sourceLabel: string;
    openSource: string;
    officialNote: string;
  };
  videos: {
    banner: string;
    filterAll: string;
    filterShorts: string;
    filterFeatured: string;
    shortsTitle: string;
    shortsSubtitle: string;
    fullTitle: string;
    fullSubtitle: string;
    empty: string;
    sampleNote: string;
    publishHint: string;
    watch: string;
    shortBadge: string;
    backToVideos: string;
    moreVideos: string;
    openOnYoutube: string;
  };
  history: {
    banner: string;
    eras: string;
    facts: string;
    stories: string;
    noLiveStories: string;
    sampleNote: string;
    undisclosedTitle: string;
    undisclosedSubtitle: string;
    undisclosedBadge: string;
    rareFinds: string;
    readFullAccount: string;
    hideDetail: string;
    enrichedTitle: string;
    enrichedSubtitle: string;
    featuredStory: string;
    minRead: string;
    expandStory: string;
    collapseStory: string;
  };
  museumPage: {
    ribbon: string;
    title: string;
    titleHindi: string;
    subtitle: string;
    heroTags: string[];
    featuredHall: string;
    featuredHallDesc: string;
    exploreGalleries: string;
    exploreGalleriesDesc: string;
    travelTrails: string;
    travelTrailsDesc: string;
    filterAll: string;
    featured: string;
    medium: string;
    source: string;
    readFull: string;
    collapse: string;
    duration: string;
    tip: string;
    emptyGallery: string;
    linkCulture: string;
    linkHistory: string;
    linkVideos: string;
    ctaTitle: string;
    ctaBody: string;
    sampleNote: string;
    journeyTitle: string;
    journeyDesc: string;
    inclusiveNote: string;
    captionsHint: string;
    skipToMedia: string;
    startJourney: string;
    watchClip: string;
    showImage: string;
    photoCredit: string;
    hasVideo: string;
    previewTrail: string;
    shortBadge: string;
    fullBadge: string;
    galleries: {
      sculptures: string;
      tales: string;
      history: string;
      travel: string;
      "folk-art": string;
    };
  };
  culturePage: {
    literatureIntro: string;
    storiesTitle: string;
    poemsTitle: string;
    talesTitle: string;
    kindStory: string;
    kindPoem: string;
    kindTale: string;
    authorLabel: string;
    districtLabel: string;
    eraLabel: string;
    sourceLabel: string;
    readFull: string;
    collapse: string;
    verifyLink: string;
    sourcesLink: string;
    pillarLabels: Record<string, string>;
  };
  home: {
    newsSection: string;
    topStories: string;
    marketplace: string;
    bazaarSection: string;
    viewAllJobs: string;
    viewAllListings: string;
  };
  sidebar: {
    sponsored: string;
    graminBank: string;
    kisanCard: string;
    applyNow: string;
    weather: string;
    poll: string;
    votes: string;
    latestJobs: string;
    verified: string;
  };
  footer: {
    about: string;
    trustNote: string;
    news: string;
    services: string;
    districts: string;
    company: string;
    copyright: string;
    pride: string;
    newsLinks: string[];
    serviceLinks: string[];
  };
  auth: {
    login: string;
    signup: string;
    google: string;
    phoneOr: string;
    phone: string;
    sendOtp: string;
    otp: string;
    verifyLogin: string;
    verifySignup: string;
    newHere: string;
    createAccount: string;
    haveAccount: string;
    termsPrefix: string;
    termsAnd: string;
    platformTagline: string;
  };
  common: {
    underReview: string;
    source: string;
    viewSource: string;
    noSourceLink: string;
    hrsAgo: string;
    daysAgo: string;
    searchNews: string;
    allDistricts: string;
    allCategories: string;
    noStoriesMatch: string;
    contactSeller: string;
    listFree: string;
    postListing: string;
  };
  freshness: {
    live: string;
    new: string;
    recent: string;
    older: string;
    archive: string;
    breaking: string;
    publishedLabel: string;
    updatedLabel: string;
    postedLabel: string;
    feedTitleHome: string;
    feedTitleNews: string;
    feedTitleHistory: string;
    sampleMode: string;
    latestStory: string;
    storiesLive: string;
    lastRefresh: string;
    noLiveStories: string;
    legend: string;
    staticLabel: string;
    staticJobs: string;
    staticMarketplace: string;
    staticCulture: string;
    staticHistory: string;
  };
  categories: Record<string, string>;
  sourceRegistry: {
    types: Record<string, string>;
    trustLevels: Record<string, string>;
    targets: Record<string, string>;
    columns: {
      name: string;
      type: string;
      trust: string;
      section: string;
      verified: string;
      lastFetch: string;
      published: string;
    };
    neverFetched: string;
    openSite: string;
  };
  pages: PageContentTree & { lastUpdatedLabel: string };
};
