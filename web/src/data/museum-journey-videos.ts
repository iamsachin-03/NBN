import type { VideoClip } from "@/lib/types";

/**
 * Heritage clips only — each URL was checked for topic match (Mithila / North Bihar).
 * No placeholder or unrelated IDs.
 */
export const MUSEUM_JOURNEY_VIDEOS: VideoClip[] = [
  {
    id: "mj-madhubani-art",
    slug: "madhubani-region-stories",
    title: "She Paints A Region's Stories — Madhubani / Mithila art",
    titleHindi: "वह एक क्षेत्र की कहानियाँ चित्रित करती हैं — मधुबनी / मिथिला कला",
    description:
      "Conversation on Madhubani art history, women artists, and the Janak-era wedding-painting tradition in Mithila.",
    district: "Madhubani",
    category: "Culture",
    provider: "YOUTUBE",
    videoUrl: "https://www.youtube.com/watch?v=NPFGtYWGkWc",
    embedId: "NPFGtYWGkWc",
    thumbnailUrl: "https://img.youtube.com/vi/NPFGtYWGkWc/hqdefault.jpg",
    durationSec: undefined,
    isShort: false,
    featured: true,
    sourceName: "YouTube · Madhubani art discussion",
    publishedAt: "2026-01-01T00:00:00.000Z",
  },
  {
    id: "mj-madhubani-railway",
    slug: "mithila-painting-madhubani-railway",
    title: "Mithila painting at Madhubani Railway Station",
    titleHindi: "मधुबनी रेलवे स्टेशन पर मिथिला चित्र",
    description:
      "Wall and platform art at Madhubani station — public Mithila murals in the heart of the district.",
    district: "Madhubani",
    category: "Culture",
    provider: "YOUTUBE",
    videoUrl: "https://www.youtube.com/watch?v=G1FSBPwrCYQ",
    embedId: "G1FSBPwrCYQ",
    thumbnailUrl: "https://img.youtube.com/vi/G1FSBPwrCYQ/hqdefault.jpg",
    durationSec: undefined,
    isShort: false,
    featured: true,
    sourceName: "YouTube · Mithila painting / Madhubani station",
    publishedAt: "2026-01-01T00:00:00.000Z",
  },
  {
    id: "mj-janaki-mandir",
    slug: "janakpurdham-janaki-mandir",
    title: "Janakpurdham — Janaki Mandir (Sitamarhi–Janakpur corridor)",
    titleHindi: "जनकपुरधाम — जानकी मंदिर (सीतामढ़ी–जनकपुर)",
    description:
      "White marble Janaki Mandir in Janakpur — pilgrimage site linked to Sita and the Mithila Ramayana trail.",
    district: "Sitamarhi",
    category: "Culture",
    provider: "YOUTUBE",
    videoUrl: "https://www.youtube.com/watch?v=1ZxoH6rufKk",
    embedId: "1ZxoH6rufKk",
    thumbnailUrl: "https://img.youtube.com/vi/1ZxoH6rufKk/hqdefault.jpg",
    durationSec: 68,
    isShort: false,
    featured: true,
    sourceName: "YouTube · Travel with Deepak",
    publishedAt: "2026-01-01T00:00:00.000Z",
  },
  {
    id: "mj-chhath-patna",
    slug: "chhath-puja-collectorate-ghat-patna",
    title: "Chhath Puja — evening arghya at Patna Collectorate Ghat",
    titleHindi: "छठ पूजा — पटना कलेक्ट्रेट घाट पर संध्या अर्घ्य",
    description:
      "Sandhya arghya on a Bihar ghat during Chhath — lamps, baskets, and river worship (Patna, 2024).",
    district: "Patna",
    category: "Culture",
    provider: "YOUTUBE",
    videoUrl: "https://www.youtube.com/watch?v=gokt_--AEWo",
    embedId: "gokt_--AEWo",
    thumbnailUrl: "https://img.youtube.com/vi/gokt_--AEWo/hqdefault.jpg",
    durationSec: 444,
    isShort: false,
    featured: true,
    sourceName: "YouTube · Chhath Puja Patna ghat",
    publishedAt: "2026-01-01T00:00:00.000Z",
  },
];

/** Hero collage — verified Wikimedia Commons (HTTP 200) */
export const MUSEUM_HERO_IMAGES = [
  {
    src: "https://upload.wikimedia.org/wikipedia/commons/6/67/Madhubani_Mahavidyas.jpg",
    alt: "Mithila (Madhubani) painting — Mahavidyas, Shiva-Shakti, and Shri Yantra motifs",
    altHindi: "मिथिला (मधुबनी) चित्र — महाविद्याएँ, शिव-शक्ति और श्री यंत्र",
    credit: "Wikimedia Commons · Redtigerxyz · CC BY-SA 3.0",
  },
  {
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Pano_of_Janaki_Mandir-Janakpur_Nepal-.jpg/960px-Pano_of_Janaki_Mandir-Janakpur_Nepal-.jpg",
    alt: "Panorama of Janaki Mandir, Janakpur — Sitamarhi–Janakpur heritage corridor",
    altHindi: "जनकपुर जानकी मंदिर का panoramic दृश्य",
    credit: "Wikimedia Commons · Bijay Chaurasia · CC BY-SA 4.0",
  },
  {
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/48/Chhath-Puja-Bihar.jpg/960px-Chhath-Puja-Bihar.jpg",
    alt: "Chhath Puja devotees in Bihar offering prayers at the ghat",
    altHindi: "बिहार में छठ पूजा — घाट पर प्रार्थना करते श्रद्धालु",
    credit: "Wikimedia Commons · Cpjha13 · CC BY-SA 4.0",
  },
] as const;
