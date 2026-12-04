import type { DeepPartial, TranslationTree } from "../types";

/** Bhojpuri overrides on top of Hindi — first pass, pending native-speaker review */
export const bho: DeepPartial<TranslationTree> = {
  header: {
    tagline: "उत्तर बिहार के मंच — खबर, नौकरी, बजार, संस्कृति आ सेवा",
    subscribe: "जुड़ीं",
  },
  nav: {
    home: "होम",
    news: "खबर",
    business: "बेपार",
    services: "सरकारी सेवा",
    jobs: "नौकरी आ हुनर",
    marketplace: "बजार",
    culture: "संस्कृति",
    history: "इतिहास",
    museum: "संग्रहालय",
    heritage: "धरोहर",
    videos: "वीडियो",
    advertise: "प्रचार",
  },
  navGroups: {
    discover: "खोजीं",
    earn: "कमाईं आ बेपार",
    identity: "पहचान",
    services: "सेवा",
  },
  common: {
    searchNews: "खबर खोजीं...",
    allDistricts: "सगरी जिला",
    allCategories: "सगरी श्रेणी",
    noStoriesMatch: "रउरा फिल्टर से कवनो खबर ना मिलल।",
    hrsAgo: "घंटा पहिले",
    daysAgo: "दिन पहिले",
    viewSource: "मूल स्रोत खोलीं",
  },
};
