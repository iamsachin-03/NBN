import type {
  AdTier,
  CourseListing,
  CulturePillar,
  CultureStory,
  District,
  HistoryFact,
  HistoryPillar,
  HistoryStory,
  JobListing,
  MarketplaceListing,
  NewsArticle,
  NewsCategory,
  PollOption,
  TopStoryCard,
  UniquenessFact,
  VideoClip,
  WeatherSnapshot,
} from "@/lib/types";
import { SEED_CULTURE_LITERATURE } from "./culture-literature";

export const DISTRICTS: District[] = [
  "Muzaffarpur",
  "Madhubani",
  "Darbhanga",
  "Sitamarhi",
  "Supaul",
  "Araria",
  "Purnia",
  "Katihar",
  "Kishanganj",
  "Saharsa",
  "Madhepura",
];

export const NEWS_CATEGORIES: NewsCategory[] = [
  "Politics",
  "Education",
  "Agriculture",
  "Infrastructure",
  "Health",
  "Crime",
  "Culture",
  "History",
  "Development",
];

export const breakingHeadlinesEn: string[] = [
  "Madhubani: Kosi embankment flood alert — caution in low-lying areas",
  "Darbhanga AIIMS: OPD services begin — 500-bed expansion",
  "Muzaffarpur: Shahi litchi export record — ₹850 Cr target",
  "Supaul: Assembly bypoll results expected today",
  "Sitamarhi: Farmers' meeting on makhana MSP today",
];

export const breakingHeadlines: string[] = [
  "मधुबनी: कोसी कमान में बाढ़ चेतावनी — निचले इलाकों में सतर्कता",
  "दरभंगा AIIMS: OPD सेवाएं शुरू — 500 बेड का विस्तार",
  "मुज़फ्फरपुर: शाही लीची निर्यात रिकॉर्ड — ₹850 करोड़ का लक्ष्य",
  "सुपौल: विधानसभा उपचुनाव परिणाम की उम्मीदें",
  "सीतामढ़ी: मखाना MSP पर किसानों की बैठक आज",
];

export const featuredArticle: NewsArticle = {
  id: "hero",
  title:
    "North Bihar to get dedicated development authority — CM announces ₹2,400 Cr package for Mithila-Seemanchal region",
  titleHindi:
    "उत्तर बिहार को समर्पित विकास प्राधिकरण — मुख्यमंत्री ने मिथिला-सीमांचल के लिए ₹2,400 करोड़ की घोषणा",
  excerpt:
    "The package covers highway projects in Muzaffarpur, flood management along the Kosi, Mithila art export hubs, and new medical colleges in Darbhanga and Purnia. Cabinet approval expected within 30 days.",
  excerptHindi:
    "यह पैकेज मुज़फ्फरपुर में राजमार्ग, कोसी पर बाढ़ प्रबंधन, मिथिला कला निर्यात केंद्र और दरभंगा-पूर्णिया में नए मेडिकल कॉलेज को कवर करता है। 30 दिनों में कैबिनेट मंजूरी की उम्मीद।",
  district: "Muzaffarpur",
  category: "Development",
  sourceName: "Bihar CM Office",
  correspondent: "Rajan Kumar",
  verified: true,
  publishedAt: "2026-06-03T04:00:00",
  breaking: true,
  featured: true,
};

export const topStories: TopStoryCard[] = [
  {
    id: "ts1",
    category: "Agriculture",
    title: "Makhana prices surge 22% in Darbhanga mandis ahead of export season",
    titleHindi: "निर्यात सीज़न से पहले दरभंगा मंडियों में मखाना की कीमत 22% बढ़ी",
    color: "green",
    emoji: "🌾",
  },
  {
    id: "ts2",
    category: "Jobs",
    title: "BPSC announces 3,200 teacher posts — apply online from June 10",
    titleHindi: "BPSC ने 3,200 शिक्षक पदों की घोषणा — 10 जून से ऑनलाइन आवेदन",
    color: "orange",
    emoji: "💼",
  },
  {
    id: "ts3",
    category: "Health",
    title: "Darbhanga AIIMS begins outpatient services — 500 new beds operational",
    titleHindi: "दरभंगा AIIMS में OPD शुरू — 500 नए बेड कार्यरत",
    color: "pink",
    emoji: "🏥",
  },
  {
    id: "ts4",
    category: "Politics",
    title: "Supaul bypoll results expected today — tight contest in 3 segments",
    titleHindi: "सुपौल उपचुनाव परिणाम आज — 3 क्षेत्रों में कड़ी चुनावी टक्कर",
    color: "blue",
    emoji: "🗳️",
  },
];

export const articles: NewsArticle[] = [
  featuredArticle,
  {
    id: "1",
    title: "₹2,400 Cr infrastructure package — highway projects in Muzaffarpur corridor",
    excerpt:
      "State highways connecting Muzaffarpur to Sitamarhi and Darbhanga get priority funding under the new development authority framework.",
    district: "Muzaffarpur",
    category: "Development",
    sourceName: "Times of India",
    correspondent: "Rajan Kumar",
    verified: true,
    publishedAt: "2026-06-03T04:00:00",
  },
  {
    id: "2",
    title: "Makhana exports triple from Darbhanga producers — FPOs lead the charge",
    excerpt:
      "Three farmer producer organisations shipped 1,200 tonnes to Gulf markets in Q1. GI-tag branding drives premium pricing.",
    district: "Darbhanga",
    category: "Agriculture",
    sourceName: "PTI",
    correspondent: "Suresh Yadav",
    verified: true,
    publishedAt: "2026-06-02T14:00:00",
  },
  {
    id: "3",
    title: "LNMU receives NAAC A+ grade — Mithila region's first top-rated university",
    excerpt:
      "Lalit Narayan Mithila University, Darbhanga, scores A+ in NAAC re-accreditation. Research in Maithili literature highlighted.",
    district: "Darbhanga",
    category: "Education",
    sourceName: "ANI",
    correspondent: "Mohammad Imran",
    verified: true,
    publishedAt: "2026-06-01T10:00:00",
  },
  {
    id: "4",
    title: "Kosi embankment repair at 78% before monsoon — WRD bulletin",
    excerpt:
      "Supaul and Madhepura stretches on schedule. Panchayats conduct flood preparedness drills in low-lying blocks.",
    district: "Supaul",
    category: "Infrastructure",
    sourceName: "Bihar WRD",
    correspondent: "Ravi Kumar",
    verified: true,
    publishedAt: "2026-06-03T06:30:00",
  },
  {
    id: "5",
    title: "Madhubani artists export cluster gets GST facilitation desk",
    excerpt:
      "120 artisans registered in first week. One-window desk for international orders at District Industries Centre.",
    district: "Madhubani",
    category: "Culture",
    sourceName: "District Industries Centre",
    correspondent: "Anita Devi",
    verified: true,
    publishedAt: "2026-06-03T05:15:00",
  },
  {
    id: "h1",
    title: "Darbhanga Raj library digitizes 5,000 Maithili manuscripts",
    excerpt:
      "Royal archives open a public portal — Vidyapati poetry folios and land-grant copper plates now searchable online.",
    district: "Darbhanga",
    category: "History",
    sourceName: "LNMU Heritage Cell",
    correspondent: "Mohammad Imran",
    verified: true,
    publishedAt: "2026-06-02T09:00:00",
  },
  {
    id: "h2",
    title: "ASI team surveys Panjiyar mound — possible Mauryan-era settlement",
    excerpt:
      "Archaeologists document brick structures near Madhubani. Local historians link site to ancient Tirhut trade corridors.",
    district: "Madhubani",
    category: "History",
    sourceName: "Archaeological Survey of India",
    correspondent: "Anita Devi",
    verified: true,
    publishedAt: "2026-06-01T16:00:00",
  },
  {
    id: "h3",
    title: "Sitamarhi's Janaki temple trail draws heritage walkers from Nepal",
    excerpt:
      "Cross-border pilgrims follow the Ramayana circuit — district plans interpretive boards on Mithila kingdom lore.",
    district: "Sitamarhi",
    category: "History",
    sourceName: "Bihar Tourism",
    correspondent: "Ravi Kumar",
    verified: true,
    publishedAt: "2026-05-30T11:00:00",
  },
];

export const jobs: JobListing[] = [
  {
    id: "j1",
    title: "Junior Software Developer",
    employer: "TechMinds Muzaffarpur",
    district: "Muzaffarpur",
    type: "private",
    salary: "₹3–5 LPA",
    tags: ["Tech"],
    tagLabel: "Tech",
    tagColor: "blue",
    verified: true,
  },
  {
    id: "j2",
    title: "BPSC Teacher (Primary)",
    employer: "Bihar Public Service Commission",
    district: "Darbhanga",
    type: "government",
    salary: "₹35,000/month",
    deadline: "2026-06-20",
    tags: ["Education"],
    tagLabel: "Govt",
    tagColor: "green",
    verified: true,
  },
  {
    id: "j3",
    title: "Agricultural Loan Officer",
    employer: "Gramin Bank",
    district: "Sitamarhi",
    type: "government",
    salary: "₹5.5 LPA",
    deadline: "2026-08-20",
    tags: ["Banking"],
    tagLabel: "Govt",
    tagColor: "green",
    verified: true,
  },
  {
    id: "j4",
    title: "Agri Extension Officer",
    employer: "Bihar Agriculture Dept.",
    district: "Sitamarhi",
    type: "government",
    salary: "₹5.5 LPA",
    deadline: "2026-08-20",
    tags: ["Agriculture"],
    tagLabel: "Govt",
    tagColor: "green",
  },
  {
    id: "j5",
    title: "React Developer (Remote)",
    employer: "Patna Fintech Startup",
    district: "Muzaffarpur",
    type: "private",
    salary: "₹8–12 LPA",
    tags: ["Tech", "Remote"],
    tagLabel: "Tech",
    tagColor: "blue",
  },
];

export const featuredJob: JobListing = {
  id: "featured",
  title: "Bihar Civil Services 2025 — Apply now",
  employer: "Bihar Public Service Commission",
  district: "Muzaffarpur",
  type: "government",
  salary: "1,500 posts across 30 departments",
  deadline: "2025-09-15",
  tags: ["BPSC"],
  tagLabel: "Govt",
  tagColor: "green",
};

export const courses: CourseListing[] = [
  {
    id: "c1",
    title: "Upskill: Python + Data Science",
    provider: "North Bihar Now Learning Partner",
    duration: "8 weeks",
    mode: "online",
    fee: "₹2,499",
    category: "Technology",
  },
  {
    id: "c2",
    title: "Digital Marketing for Local Business",
    provider: "Bihar Skill Development Mission",
    duration: "6 weeks",
    mode: "hybrid",
    fee: "Free (govt sponsored)",
    category: "Business",
  },
  {
    id: "c3",
    title: "Mithila Painting — Export Documentation",
    provider: "Madhubani Art Institute",
    duration: "4 weeks",
    mode: "offline",
    fee: "₹2,500",
    category: "Crafts",
  },
];

export const marketplaceListings: MarketplaceListing[] = [
  {
    id: "m1",
    title: "Fresh Rohu Fish (2 kg)",
    category: "agriculture",
    price: "₹380",
    district: "Muzaffarpur",
    imageEmoji: "🐟",
  },
  {
    id: "m2",
    title: "Madhubani Painting (Original)",
    category: "crafts",
    price: "₹1,200",
    district: "Darbhanga",
    imageEmoji: "🎨",
  },
  {
    id: "m3",
    title: "Organic Makhana (500g)",
    category: "agriculture",
    price: "₹320",
    district: "Madhubani",
    imageEmoji: "🌾",
  },
  {
    id: "m4",
    title: "Honda Activa 2021 (Used)",
    category: "vehicles",
    price: "₹52,000",
    district: "Sitamarhi",
    imageEmoji: "🛵",
  },
  {
    id: "m5",
    title: "Shahi Litchi — 5 kg",
    category: "agriculture",
    price: "₹650",
    district: "Muzaffarpur",
    imageEmoji: "🍒",
  },
  {
    id: "m6",
    title: "Madhubani Original Art",
    category: "crafts",
    price: "₹2,500",
    district: "Madhubani",
    imageEmoji: "🖌️",
  },
  {
    id: "m7",
    title: "Organic Makhana 1 kg",
    category: "agriculture",
    price: "₹620",
    district: "Darbhanga",
    imageEmoji: "🫘",
  },
  {
    id: "m8",
    title: "Bajaj Pulsar 150 2020",
    category: "vehicles",
    price: "₹68,000",
    district: "Sitamarhi",
    imageEmoji: "🏍️",
  },
  {
    id: "m9",
    title: "Murrah Buffalo (Milch)",
    category: "livestock",
    price: "₹85,000",
    district: "Supaul",
    imageEmoji: "🐃",
  },
  {
    id: "m10",
    title: "iPhone 13 (Used, good)",
    category: "electronics",
    price: "₹42,000",
    district: "Muzaffarpur",
    imageEmoji: "📱",
  },
];

export const culturePillars: CulturePillar[] = [
  {
    id: "cp1",
    title: "Madhubani Art",
    emoji: "🎨",
    color: "bg-amber-50 border-amber-200",
    excerpt: "GI-tagged (2007) — from village walls to global galleries.",
  },
  {
    id: "cp2",
    title: "Music",
    emoji: "🎵",
    color: "bg-purple-50 border-purple-200",
    excerpt: "Folk traditions of Mithila and Seemanchal — Maithili ballads.",
  },
  {
    id: "cp3",
    title: "Food",
    emoji: "🍽️",
    color: "bg-emerald-50 border-emerald-200",
    excerpt: "Thekua, dal-pitha, and Kosi-side winter tables.",
  },
  {
    id: "cp4",
    title: "Festival",
    emoji: "🎉",
    color: "bg-pink-50 border-pink-200",
    excerpt: "Chhath — ghats along the Kosi, Bagmati and Mahananda.",
  },
];

export const uniquenessFacts: UniquenessFact[] = [
  {
    id: "u1",
    title: "Makhana Capital",
    emoji: "🫘",
    fact: "Bihar grows most of India's makhana; Mithila Makhana is GI-tagged (2022).",
  },
  {
    id: "u2",
    title: "Madhubani Paintings",
    emoji: "🎨",
    fact: "GI-tagged art form (2007), born on Mithila's kohbar walls.",
  },
  {
    id: "u3",
    title: "Shahi Litchi",
    emoji: "🍒",
    fact: "Muzaffarpur's pride — GI-tagged (2018); Bihar leads India in litchi.",
  },
  {
    id: "u4",
    title: "Maithili Language",
    emoji: "📜",
    fact: "Ancient literary heritage — Vidyapati to modern poets.",
  },
];

export const cultureStories: CultureStory[] = SEED_CULTURE_LITERATURE.map(
  (s) => ({
    id: s.id,
    kind: s.kind.toLowerCase() as CultureStory["kind"],
    title: s.title,
    titleHindi: s.titleHindi,
    pillar: s.pillar as CultureStory["pillar"],
    excerpt: s.excerpt,
    excerptHindi: s.excerptHindi,
    body: s.body,
    bodyHindi: s.bodyHindi,
    author: s.author,
    authorHindi: s.authorHindi,
    district: s.district,
    era: s.era,
    eraHindi: s.eraHindi,
    sourceName: s.sourceName,
    sourceUrl: s.sourceUrl,
    sourceNote: s.sourceNote,
    sourceNoteHindi: s.sourceNoteHindi,
    sort: s.sort,
  })
);

export const historyPillars: HistoryPillar[] = [
  {
    id: "hp1",
    title: "Mithila Kingdom",
    emoji: "👑",
    color: "bg-amber-50 border-amber-200",
    excerpt: "Janakpur to Simraon — legends, courts, and Maithili statecraft.",
  },
  {
    id: "hp2",
    title: "Colonial Tirhut",
    emoji: "📜",
    color: "bg-stone-100 border-stone-200",
    excerpt: "Zamindari estates, indigo unrest, and the making of modern districts.",
  },
  {
    id: "hp3",
    title: "Freedom Movement",
    emoji: "✊",
    color: "bg-emerald-50 border-emerald-200",
    excerpt: "Champaran echoes, peasant leagues, and Tirhut's Congress networks.",
  },
  {
    id: "hp4",
    title: "Monuments & ASI",
    emoji: "🏛️",
    color: "bg-sky-50 border-sky-200",
    excerpt: "Forts, mounds, and living temples across North Bihar.",
  },
];

export const historyFacts: HistoryFact[] = [
  {
    id: "hf1",
    title: "Vidyapati's Hidden Corpus",
    emoji: "📖",
    fact: "Hundreds of Maithili love-poetry folios in Darbhanga Raj archives were never fully catalogued for public access.",
    detail:
      "Colonial surveyors indexed Sanskrit court records but left Maithili women's devotional verses in uncatalogued bundles. LNMU researchers estimate 400+ folios await digitization — many reference Tirhut village names lost after Kosi floods.",
    undisclosed: true,
  },
  {
    id: "hf2",
    title: "Darbhanga Raj Treasury Maps",
    emoji: "🏰",
    fact: "Pre-1857 land maps in the Raj library show makhana ponds taxed under Maithili kings — contradicting colonial 'discovery' narratives.",
    detail:
      "Copper-plate grants mention foxnut trade with Nepal and Bengal before British revenue surveys. These maps were cited in a 1920 zamindari court case but never published in state textbooks.",
    undisclosed: true,
  },
  {
    id: "hf3",
    title: "Kosi's 120 Course Shifts",
    emoji: "🌊",
    fact: "British engineers logged 120+ Kosi avulsions since 1731 — oral histories in Supaul recall entire villages relocated without state records.",
    detail:
      "WRD files from 1898–1947 list abandoned embankment lines under Madhepura and Saharsa that do not appear on modern GIS layers. Elders in Kosi Tappu still name submerged mounds tied to Mauryan-era pottery finds.",
    undisclosed: true,
  },
  {
    id: "hf4",
    title: "Sitamarhi–Janakpur Circuit",
    emoji: "🛕",
    fact: "Cross-border pilgrims followed a documented Ramayana trail before modern highways — colonial police diaries called it 'unofficial'.",
    detail:
      "1920s Tirhut district reports mention seasonal foot traffic from Sitamarhi to Janakpur without infrastructure support. Post-Partition, the route faded from Bihar tourism brochures until local historians revived it in the 1990s.",
    undisclosed: true,
  },
  {
    id: "hf5",
    title: "Panjiyar Mound Files",
    emoji: "🔍",
    fact: "ASI survey notes from Madhubani describe brick walls and Northern Black Polished Ware — full excavation never funded.",
    detail:
      "1980s surface surveys linked the site to ancient Tirhut trade. Village elders report British-era trenching that removed artifacts without inventory. A 2018 heritage walk documented pottery shards still surfacing after rains.",
    undisclosed: true,
  },
  {
    id: "hf6",
    title: "Indigo vs Mahants",
    emoji: "🌿",
    fact: "Tirhut indigo planters clashed with Darbhanga mahants over tenant rights years before Champaran — files rarely taught in schools.",
    detail:
      "District gazetteers mention 1890s riots in Muzaffarpur and Darbhanga over indigo contracts on temple-held lands. Gandhi's 1917 visit drew on networks already mobilized by local lawyers and merchant clubs.",
    undisclosed: true,
  },
  {
    id: "hf7",
    title: "Simraon Dynasty Plates",
    emoji: "👑",
    fact: "Copper plates from the Simraon (Shahabad) line reference Mithila alliances — only fragments translated into English.",
    detail:
      "Historians link Simraon rulers to Janakpur marriage alliances cited in Maithili epics. Several plates recovered in Sitamarhi district in the 1970s remain in private collections without ASI registration.",
    undisclosed: false,
  },
  {
    id: "hf8",
    title: "Maithili Women's Court Poetry",
    emoji: "✍️",
    fact: "Women poets at Darbhanga court composed padavalis suppressed in colonial anthologies favouring male bards.",
    detail:
      "Recent LNMU seminars recovered names of court poets whose works were attributed to male relatives in printed editions. Community radio in Darbhanga now broadcasts restored verses during Chhath week.",
    undisclosed: true,
  },
];

export const historyStories: HistoryStory[] = [
  {
    id: "hs1",
    title: "Darbhanga Fort: from royal seat to public heritage campus",
    era: "colonial",
    excerpt:
      "How the Raj-era complex became archives, university halls, and a museum for North Bihar.",
    detail:
      "The fort compound housed the Darbhanga Raj administration until zamindari abolition. After 1952, buildings were repurposed for Lalit Narayan Mithila University and the Raj library — one of eastern India's largest manuscript collections. Conservationists now push for a unified heritage trail linking the fort, library reading room, and the old Durga temple within the campus walls.\n\nVisitors can still see Raj-era ironwork and courtyards where Maithili scholars debated revenue reforms. Local guides note that basement chambers were used as air-raid shelters in the 1940s — a chapter omitted from standard district histories.",
    readMinutes: 4,
    featured: true,
  },
  {
    id: "hs2",
    title: "Panjiyar mound: what the bricks tell us about Tirhut trade",
    era: "archaeology",
    excerpt:
      "ASI surveys trace pottery and walls that may predate the Mauryan highway network.",
    detail:
      "Panjiyar village in Madhubani district sits on a raised mound visible from the main road. Archaeologists documented stratified brickwork and NBP ware suggesting contact with Gangetic urban centers. Trade theorists argue the site sat on a feeder route connecting the Himalayas to the Ganga plain via Tirhut.\n\nWithout full excavation, the mound remains vulnerable to monsoon erosion and unregulated digging. Heritage volunteers have petitioned for a protective fence and a small interpretive center staffed by trained local youth.",
    readMinutes: 3,
    featured: true,
  },
  {
    id: "hs3",
    title: "Maithili folktales on the Kosi: boats, ballads, and memory",
    era: "folklore",
    excerpt:
      "Oral historians in Supaul and Madhepura preserve flood-era songs and river lore.",
    detail:
      "Kosi-side villages maintain repertoires of boat songs (nauka geet) describing crossings before embankments. Each flood season, elders add verses naming lost hamlets — a living map of avulsion history. Anthropologists from Patna and Darbhanga have recorded over 200 hours of audio, much of it never transcribed.\n\nCommunity archives in Supaul plan to pair these recordings with WRD embankment maps to show how storytelling and engineering memory diverge — a resource for climate adaptation planning.",
    readMinutes: 3,
    featured: false,
  },
  {
    id: "hs4",
    title: "Swadeshi meetings in Muzaffarpur before Champaran",
    era: "freedom",
    excerpt:
      "Merchant clubs and student groups in Tirhut primed the ground for Gandhi's 1917 arrival.",
    detail:
      "Muzaffarpur's merchant associations hosted swadeshi fairs and boycott lectures from 1905 onward. Student unions at local colleges circulated banned pamphlets on indigo and foreign cloth. When Gandhi arrived for the Champaran inquiry, Tirhut lawyers and traders already had client lists of affected peasants.\n\nDistrict records show women merchants in Darbhanga funding travel for village witnesses — a role rarely credited in mainstream freedom narratives. Heritage walks now stop at the old town hall where the first joint Hindu-Muslim swadeshi resolution in Tirhut was passed.",
    readMinutes: 4,
    featured: true,
  },
  {
    id: "hs5",
    title: "The Tibetan trade whisper: Sitamarhi highland routes",
    era: "trade",
    excerpt:
      "Forgotten mule tracks linked Tirhut to Himalayan markets before rail — salt, wool, and manuscripts.",
    detail:
      "Colonial trade reports mention seasonal caravans through Sitamarhi toward Nepal highlands. Maithili merchants traded makhana and textiles for salt and wool. Some returns included Buddhist manuscripts later deposited in Darbhanga library collections without provenance notes.\n\nHistorians in Sitamarhi collaborate with Nepal scholars to reconstruct route maps from oral histories and 19th-century customs logs — work rarely covered in state tourism campaigns.",
    readMinutes: 3,
    featured: false,
  },
  {
    id: "hs6",
    title: "Janakpur marriage alliances in Maithili epics",
    era: "mithila-kingdom",
    excerpt:
      "Epic genealogies tie Janakpur courts to Tirhut nobility — archaeology and poetry align.",
    detail:
      "Maithili epics and Raj genealogies both reference marriage alliances between Janakpur and Simraon-Darbhanga lines. Temple inscriptions in Sitamarhi echo Ramayana geography used in village festivals today.\n\nCross-border heritage forums propose a shared digital archive of inscriptions, padavalis, and festival calendars — a model other border regions could follow for soft diplomacy and local pride.",
    readMinutes: 3,
    featured: false,
  },
];

/** Sample clips — replace videoUrl with your YouTube / Shorts links in admin or seed */
export const videos: VideoClip[] = [
  {
    id: "v1",
    slug: "chhath-ghat-supaul-short",
    title: "Chhath Puja evening on a Kosi-side ghat",
    titleHindi: "कोसी किनारे छठ पूजा की संध्या",
    description: "Devotees gather as lamps float on the river — Supaul district.",
    district: "Supaul",
    category: "Culture",
    provider: "YOUTUBE_SHORT",
    videoUrl: "https://www.youtube.com/shorts/LXb3EKWsInQ",
    embedId: "LXb3EKWsInQ",
    thumbnailUrl: "https://img.youtube.com/vi/LXb3EKWsInQ/hqdefault.jpg",
    durationSec: 45,
    isShort: true,
    featured: true,
    sourceName: "Field clip",
    publishedAt: new Date(Date.now() - 2 * 3600000).toISOString(),
  },
  {
    id: "v2",
    slug: "madhubani-artist-workshop",
    title: "Madhubani artist at work — natural dyes and line work",
    titleHindi: "मधुबनी कलाकार — प्राकृतिक रंग और लाइन कला",
    description: "A short look inside a village studio in Madhubani district.",
    district: "Madhubani",
    category: "Culture",
    provider: "YOUTUBE_SHORT",
    videoUrl: "https://www.youtube.com/shorts/9bZkp7q19f0",
    embedId: "9bZkp7q19f0",
    thumbnailUrl: "https://img.youtube.com/vi/9bZkp7q19f0/hqdefault.jpg",
    durationSec: 58,
    isShort: true,
    featured: false,
    sourceName: "DIC Madhubani",
    publishedAt: new Date(Date.now() - 8 * 3600000).toISOString(),
  },
  {
    id: "v3",
    slug: "makhana-harvest-darbhanga",
    title: "Makhana harvest season in Darbhanga ponds",
    titleHindi: "दरभंगा के पोखर में मखाना की कटाई",
    description: "Farmers skim foxnuts — North Bihar leads global production.",
    district: "Darbhanga",
    category: "Agriculture",
    provider: "YOUTUBE",
    videoUrl: "https://www.youtube.com/watch?v=aqz-KE-bpKQ",
    embedId: "aqz-KE-bpKQ",
    thumbnailUrl: "https://img.youtube.com/vi/aqz-KE-bpKQ/hqdefault.jpg",
    durationSec: 312,
    isShort: false,
    featured: true,
    sourceName: "Agri desk",
    publishedAt: new Date(Date.now() - 24 * 3600000).toISOString(),
  },
  {
    id: "v4",
    slug: "muzaffarpur-litchi-market",
    title: "Shahi litchi sorting at Muzaffarpur market",
    titleHindi: "मुज़फ्फरपुर में शाही लीची की छंटाई",
    description: "Early season arrivals and export grading at the wholesale yard.",
    district: "Muzaffarpur",
    category: "Agriculture",
    provider: "YOUTUBE_SHORT",
    videoUrl: "https://www.youtube.com/shorts/kJQP7kiw5Fk",
    embedId: "kJQP7kiw5Fk",
    thumbnailUrl: "https://img.youtube.com/vi/kJQP7kiw5Fk/hqdefault.jpg",
    durationSec: 52,
    isShort: true,
    featured: false,
    sourceName: "Market reporter",
    publishedAt: new Date(Date.now() - 36 * 3600000).toISOString(),
  },
  {
    id: "v5",
    slug: "darbhanga-fort-heritage-walk",
    title: "Heritage walk: Darbhanga Raj campus and library",
    titleHindi: "विरासत यात्रा: दरभंगा राज परिसर और पुस्तकालय",
    description: "Guided tour of archives and courtyards open to visitors.",
    district: "Darbhanga",
    category: "History",
    provider: "YOUTUBE",
    videoUrl: "https://www.youtube.com/watch?v=EngW7tLk6R8",
    embedId: "EngW7tLk6R8",
    thumbnailUrl: "https://img.youtube.com/vi/EngW7tLk6R8/hqdefault.jpg",
    durationSec: 480,
    isShort: false,
    featured: true,
    sourceName: "LNMU Heritage",
    publishedAt: new Date(Date.now() - 72 * 3600000).toISOString(),
  },
  {
    id: "v6",
    slug: "kosi-embankment-inspection",
    title: "WRD team inspects Kosi embankment before monsoon",
    titleHindi: "मानसू से पहले कोसी कमान निरीक्षण",
    description: "Drone and foot patrol along Supaul–Madhepura stretch.",
    district: "Madhepura",
    category: "Infrastructure",
    provider: "YOUTUBE_SHORT",
    videoUrl: "https://www.youtube.com/shorts/FTQbiNvZqaY",
    embedId: "FTQbiNvZqaY",
    thumbnailUrl: "https://img.youtube.com/vi/FTQbiNvZqaY/hqdefault.jpg",
    durationSec: 41,
    isShort: true,
    featured: false,
    sourceName: "Bihar WRD",
    publishedAt: new Date(Date.now() - 5 * 3600000).toISOString(),
  },
];

export const adTiers: AdTier[] = [
  {
    id: "breaking",
    name: "Breaking News Banner",
    price: 5000,
    pricePeriod: "week",
    placement: "Top ticker + maximum visibility",
    features: ["Live ticker placement", "State-wide reach", "3 creative rotations"],
  },
  {
    id: "sidebar",
    name: "Sidebar Card (Homepage)",
    price: 8000,
    pricePeriod: "week",
    placement: "Premium card seen by all visitors",
    features: ["Home + News sidebar", "Click tracking", "Category targeting"],
    highlighted: true,
    badge: "Most Popular",
  },
  {
    id: "dedicated",
    name: "Dedicated Sponsor Page",
    price: 20000,
    pricePeriod: "month",
    placement: "Branded landing page for events",
    features: ["/promo/your-brand URL", "Lead form + WhatsApp CTA", "SEO-indexable"],
  },
  {
    id: "district",
    name: "District-Targeted",
    price: 3000,
    pricePeriod: "week",
    placement: "Ads shown only in chosen district",
    features: ["Ideal for local shops", "Banner + sidebar bundle", "Monthly renewal"],
  },
];

export const livePoll: PollOption[] = [
  { id: "p1", label: "हाँ, बहुत मदद मिलेगी", votes: 2180 },
  { id: "p2", label: "कुछ-कुछ मदद", votes: 390 },
  { id: "p3", label: "नहीं, असर नहीं", votes: 220 },
];

export const pollQuestion =
  "क्या नई रेल लाइनें उत्तर बिहार के विकास में मदद करेंगी?";

export const pollQuestionEn =
  "Will new railway lines help development in North Bihar?";

export const livePollEn: PollOption[] = [
  { id: "p1", label: "Yes, a lot", votes: 2180 },
  { id: "p2", label: "Somewhat", votes: 390 },
  { id: "p3", label: "No", votes: 220 },
];

export const weather: WeatherSnapshot[] = [
  { district: "Muzaffarpur", tempC: 34, condition: "Sunny", conditionHi: "धूप", featured: true },
  { district: "Darbhanga", tempC: 35, condition: "Partly cloudy", conditionHi: "आंशिक बादल" },
  { district: "Sitamarhi", tempC: 33, condition: "Hazy", conditionHi: "धुंध" },
  { district: "Madhubani", tempC: 34, condition: "Sunny", conditionHi: "धूप" },
];
