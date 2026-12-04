/**
 * Dharohar — the Heritage hub that unifies the Culture, History and Museum wings.
 * Wing content stays in culture-atlas, history-atlas and museum-collection; this file holds only hub copy and cross-wing journeys.
 */
import { ART_FORMS, ATLAS_HERO, CULTURE_ZONES, type Bi, type CultureImage, type CultureZone } from "@/data/culture-atlas";
import { HERITAGE_SITES, HISTORY_ERAS, HISTORY_HERO, TIMELINE, type HistoryEra } from "@/data/history-atlas";
import { MUSEUM_EXHIBITS, MUSEUM_GALLERIES, MUSEUM_HERO } from "@/data/museum-collection";
import { HERITAGE_HUB_PATH, HERITAGE_WING_PATHS, type HeritageWingId } from "@/lib/heritage-routes";

export interface HeritageWing {
  id: HeritageWingId;
  emoji: string;
  href: string;
  name: Bi;
  native: Bi;
  question: Bi;
  blurb: Bi;
  stats: Bi;
  image: CultureImage;
}

export interface HeritageJourney {
  id: string;
  emoji: string;
  title: Bi;
  steps: { wing: HeritageWingId; href: string; label: Bi }[];
}

export const HERITAGE_WINGS: HeritageWing[] = [
  {
    id: "culture",
    emoji: "🎨",
    href: HERITAGE_WING_PATHS.culture,
    name: { en: "Culture", hi: "संस्कृति" },
    native: { en: "Sanskriti Atlas", hi: "संस्कृति एटलस" },
    question: { en: "How do we live?", hi: "हम कैसे जीते हैं?" },
    blurb: {
      en: "Living traditions by region — folk art, festivals, food, songs and language.",
      hi: "क्षेत्रवार जीवित परंपराएँ — लोक कला, पर्व, भोजन, गीत और भाषा।",
    },
    stats: {
      en: `${CULTURE_ZONES.length} regions · ${ART_FORMS.length} art forms`,
      hi: `${CULTURE_ZONES.length} क्षेत्र · ${ART_FORMS.length} कलाएँ`,
    },
    image: ATLAS_HERO,
  },
  {
    id: "history",
    emoji: "📜",
    href: HERITAGE_WING_PATHS.history,
    name: { en: "History", hi: "इतिहास" },
    native: { en: "Itihas Atlas", hi: "इतिहास एटलस" },
    question: { en: "What happened here?", hi: "यहाँ क्या हुआ?" },
    blurb: {
      en: "Eras from Videha to independence, a sourced timeline, and heritage places in every district.",
      hi: "विदेह से आज़ादी तक के युग, स्रोत-सहित समयरेखा और हर ज़िले के धरोहर स्थल।",
    },
    stats: {
      en: `${HISTORY_ERAS.length} eras · ${TIMELINE.length} dates · ${HERITAGE_SITES.length} places`,
      hi: `${HISTORY_ERAS.length} युग · ${TIMELINE.length} तिथियाँ · ${HERITAGE_SITES.length} स्थल`,
    },
    image: HISTORY_HERO,
  },
  {
    id: "museum",
    emoji: "🏛️",
    href: HERITAGE_WING_PATHS.museum,
    name: { en: "Museum", hi: "संग्रहालय" },
    native: { en: "Sangrahalaya", hi: "संग्रहालय" },
    question: { en: "What survives?", hi: "क्या बचा है?" },
    blurb: {
      en: "Curated galleries of real objects, places and archival photographs, each with a sourced wall label.",
      hi: "असली वस्तुओं, स्थलों और अभिलेखीय तस्वीरों की चुनी हुई दीर्घाएँ — हर एक के साथ स्रोत-सहित लेबल।",
    },
    stats: {
      en: `${MUSEUM_GALLERIES.length} galleries · ${MUSEUM_EXHIBITS.length} exhibits`,
      hi: `${MUSEUM_GALLERIES.length} दीर्घाएँ · ${MUSEUM_EXHIBITS.length} प्रदर्श`,
    },
    image: MUSEUM_HERO,
  },
];

export const HERITAGE_JOURNEYS: HeritageJourney[] = [
  {
    id: "ashoka",
    emoji: "🦁",
    title: { en: "Ashoka's road north", hi: "अशोक का उत्तरी मार्ग" },
    steps: [
      { wing: "history", href: "/history/buddha-mahavira", label: { en: "Read the era: Mahavira, the Buddha and Ashoka", hi: "युग पढ़ें: महावीर, बुद्ध और अशोक" } },
      { wing: "museum", href: "/museum/stone", label: { en: "See the pillars in the Stone & Brick gallery", hi: "पत्थर और ईंट दीर्घा में स्तंभ देखें" } },
      { wing: "culture", href: "/culture/tirhut", label: { en: "Visit Tirhut–Vajji today", hi: "आज का तिरहुत–वज्जि देखें" } },
    ],
  },
  {
    id: "walls",
    emoji: "🖌️",
    title: { en: "From painted walls to the world", hi: "रंगी दीवारों से दुनिया तक" },
    steps: [
      { wing: "culture", href: "/culture/art/madhubani", label: { en: "Learn the motifs of Madhubani", hi: "मधुबनी के प्रतीक सीखें" } },
      { wing: "history", href: "/history/earthquake-1934", label: { en: "How the 1934 quake revealed the paintings", hi: "1934 के भूकंप ने चित्र कैसे उजागर किए" } },
      { wing: "museum", href: "/museum/ink-paint-grass", label: { en: "Walk the Ink, Paint & Grass gallery", hi: "स्याही, रंग और घास दीर्घा देखें" } },
    ],
  },
  {
    id: "champaran",
    emoji: "🌿",
    title: { en: "Champaran 1917", hi: "चंपारण 1917" },
    steps: [
      { wing: "history", href: "/history/champaran-1917", label: { en: "Read the satyagraha story", hi: "सत्याग्रह की कहानी पढ़ें" } },
      { wing: "museum", href: "/museum/struggle", label: { en: "See the archival photographs", hi: "अभिलेखीय तस्वीरें देखें" } },
      { wing: "culture", href: "/culture/bhojpur-champaran", label: { en: "Meet Bhojpur–Champaran's living culture", hi: "भोजपुर–चंपारण की जीवित संस्कृति से मिलें" } },
    ],
  },
  {
    id: "kosi",
    emoji: "🌊",
    title: { en: "Living with the Kosi", hi: "कोसी के साथ जीना" },
    steps: [
      { wing: "history", href: "/history/kosi", label: { en: "The river that walks", hi: "चलती नदी" } },
      { wing: "museum", href: "/museum/rivers", label: { en: "Compare the 2008 satellite images", hi: "2008 की उपग्रह तस्वीरें मिलाएँ" } },
      { wing: "culture", href: "/culture/kosi-seemanchal", label: { en: "Songs and food of Kosi–Seemanchal", hi: "कोसी–सीमांचल के गीत और भोजन" } },
    ],
  },
];

export const HERITAGE_UI = {
  hub: { en: "Heritage", hi: "धरोहर" },
  navAria: { en: "Heritage sections", hi: "धरोहर खंड" },
  home: { en: "Heritage home", hi: "धरोहर मुखपृष्ठ" },
  kicker: { en: "North Bihar Now · Dharohar", hi: "नॉर्थ बिहार नाउ · धरोहर" },
  title: { en: "The heritage of North Bihar, in three wings", hi: "उत्तर बिहार की धरोहर, तीन खंडों में" },
  lead: {
    en: "Culture is what we still live. History is what happened. The Museum is what survives. Start anywhere — every page links to the other two.",
    hi: "संस्कृति वह है जो हम आज भी जीते हैं। इतिहास वह है जो हुआ। संग्रहालय वह है जो बचा है। कहीं से भी शुरू करें — हर पन्ना बाकी दो से जुड़ा है।",
  },
  enter: { en: "Enter", hi: "प्रवेश करें" },
  journeys: { en: "Journeys across the wings", hi: "खंडों के आर-पार यात्राएँ" },
  journeysLead: { en: "Three steps each: read the story, see what survives, meet the living tradition.", hi: "हर यात्रा के तीन कदम: कहानी पढ़ें, बचा हुआ देखें, जीवित परंपरा से मिलें।" },
  district: { en: "Your district in all three wings", hi: "तीनों खंडों में आपका ज़िला" },
  chooseDistrict: { en: "Choose a district", hi: "ज़िला चुनें" },
  regionLabel: { en: "Living culture", hi: "जीवित संस्कृति" },
  placesLabel: { en: "Heritage places", hi: "धरोहर स्थल" },
  exhibitsLabel: { en: "In the Museum", hi: "संग्रहालय में" },
  noneYet: { en: "Nothing here yet — suggest a place via the correspondent desk.", hi: "अभी यहाँ कुछ नहीं — संवाददाता डेस्क से कोई स्थल सुझाएँ।" },
  inHistory: { en: "This region in History", hi: "इतिहास में यह क्षेत्र" },
  aiNote: {
    en: "Wing cover images are AI illustrations and are labelled. Museum exhibits are real, credited photographs.",
    hi: "खंडों के कवर चित्र AI से बने हैं और चिह्नित हैं। संग्रहालय के प्रदर्श असली, श्रेय-सहित तस्वीरें हैं।",
  },
} as const;

export function erasForZone(zone: CultureZone): HistoryEra[] {
  return HISTORY_ERAS.filter((e) => e.districts.some((d) => zone.districts.includes(d)));
}

export { HERITAGE_HUB_PATH };
