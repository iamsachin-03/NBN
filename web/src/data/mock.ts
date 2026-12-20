import type {
  AdTier,
  CourseListing,
  CulturePillar,
  CultureStory,
  District,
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

export const videos: VideoClip[] = [];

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
