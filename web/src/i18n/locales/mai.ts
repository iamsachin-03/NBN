import type { DeepPartial, TranslationTree } from "../types";

/** Maithili overrides on top of Hindi — first pass, pending native-speaker review */
export const mai: DeepPartial<TranslationTree> = {
  header: {
    tagline: "उत्तर बिहारक मंच — समाचार, नोकरी, बजार, संस्कृति आ सेवा",
    subscribe: "सदस्य बनू",
  },
  nav: {
    home: "मुख्य पृष्ठ",
    news: "समाचार",
    business: "व्यापार",
    services: "सरकारी सेवा",
    jobs: "नोकरी आ हुनर",
    marketplace: "बजार",
    culture: "संस्कृति",
    history: "इतिहास",
    museum: "संग्रहालय",
    heritage: "धरोहर",
    videos: "वीडियो",
    advertise: "विज्ञापन",
  },
  navGroups: {
    discover: "खोजू",
    earn: "कमाउ आ व्यापार",
    identity: "पहिचान",
    services: "सेवा",
  },
  common: {
    searchNews: "समाचार खोजू...",
    allDistricts: "सभ जिला",
    allCategories: "सभ श्रेणी",
    noStoriesMatch: "अहाँक फिल्टर सँ कोनो समाचार नहि भेटल।",
    hrsAgo: "घंटा पहिने",
    daysAgo: "दिन पहिने",
    viewSource: "मूल स्रोत खोलू",
  },
};
