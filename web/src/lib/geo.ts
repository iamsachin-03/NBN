/**
 * North Bihar geography — divisions (प्रमंडल) and districts north of the Ganga.
 * Single source of truth for navigation, filters, agents and seed data.
 */

export type RegionThemeId = "mithila" | "bhojpur-champaran" | "kosi-seemanchal" | "tirhut";

export type DivisionId =
  | "tirhut"
  | "saran"
  | "darbhanga"
  | "kosi"
  | "purnia"
  | "north-bank";

export type DistrictInfo = {
  name: string;
  nameHi: string;
  slug: string;
  hq: string;
  division: DivisionId;
  /** Only part of the district lies north of the Ganga */
  partial?: boolean;
  /** Extra place names the agents use to infer this district */
  aliases: string[];
  known: string;
  knownHi: string;
};

export type DivisionInfo = {
  id: DivisionId;
  name: string;
  nameHi: string;
  hq: string;
  culturalRegion: string;
  culturalRegionHi: string;
  theme: RegionThemeId;
  blurb: string;
  blurbHi: string;
  emoji: string;
};

export const DIVISIONS: DivisionInfo[] = [
  {
    id: "tirhut",
    name: "Tirhut",
    nameHi: "तिरहुत",
    hq: "Muzaffarpur",
    culturalRegion: "Tirhut · Vajji · Champaran",
    culturalRegionHi: "तिरहुत · वज्जि · चंपारण",
    theme: "tirhut",
    blurb: "Litchi country, Vaishali's first republic and Gandhi's Champaran satyagraha.",
    blurbHi: "लीची का देश, वैशाली का पहला गणराज्य और गांधी का चंपारण सत्याग्रह।",
    emoji: "🍒",
  },
  {
    id: "saran",
    name: "Saran",
    nameHi: "सारण",
    hq: "Chhapra",
    culturalRegion: "Bhojpur belt",
    culturalRegionHi: "भोजपुरी अंचल",
    theme: "bhojpur-champaran",
    blurb: "Bhojpuri heartland on the Gandak–Ghaghra doab: Sonepur Mela, Siwan, Thawe.",
    blurbHi: "गंडक–घाघरा दोआब का भोजपुरी हृदय: सोनपुर मेला, सिवान, थावे।",
    emoji: "🐘",
  },
  {
    id: "darbhanga",
    name: "Darbhanga",
    nameHi: "दरभंगा",
    hq: "Darbhanga",
    culturalRegion: "Mithila",
    culturalRegionHi: "मिथिला",
    theme: "mithila",
    blurb: "Heart of Mithila: Madhubani painting, Maithili letters, makhana and ponds.",
    blurbHi: "मिथिला का हृदय: मधुबनी चित्रकला, मैथिली साहित्य, मखाना और पोखर।",
    emoji: "🐟",
  },
  {
    id: "kosi",
    name: "Kosi",
    nameHi: "कोसी",
    hq: "Saharsa",
    culturalRegion: "Kosi · Mithila",
    culturalRegionHi: "कोसी · मिथिला",
    theme: "kosi-seemanchal",
    blurb: "The Kosi floodplain: embankments, makhana, Mandan Mishra's Mahishi.",
    blurbHi: "कोसी का मैदान: तटबंध, मखाना और मंडन मिश्र का महिषी।",
    emoji: "🌊",
  },
  {
    id: "purnia",
    name: "Purnia",
    nameHi: "पूर्णिया",
    hq: "Purnia",
    culturalRegion: "Seemanchal",
    culturalRegionHi: "सीमांचल",
    theme: "kosi-seemanchal",
    blurb: "Seemanchal: jute, tea gardens of Kishanganj and Renu's Maila Anchal.",
    blurbHi: "सीमांचल: पटसन, किशनगंज के चाय बागान और रेणु का मैला आँचल।",
    emoji: "🌿",
  },
  {
    id: "north-bank",
    name: "North bank (Munger & Bhagalpur)",
    nameHi: "उत्तरी तट (मुंगेर व भागलपुर)",
    hq: "Begusarai",
    culturalRegion: "Angika · Mithila fringe",
    culturalRegionHi: "अंगिका · मिथिला सीमा",
    theme: "tirhut",
    blurb: "North-of-Ganga districts of Munger and Bhagalpur divisions: Begusarai's refinery, Kanwar lake, Naugachia.",
    blurbHi: "मुंगेर व भागलपुर प्रमंडल के गंगा-पार जिले: बेगूसराय रिफाइनरी, कांवर झील, नवगछिया।",
    emoji: "🏭",
  },
];

export const DISTRICT_INFO: DistrictInfo[] = [
  // Tirhut
  { name: "Muzaffarpur", nameHi: "मुज़फ्फरपुर", slug: "muzaffarpur", hq: "Muzaffarpur", division: "tirhut", aliases: ["मुजफ्फरपुर", "मुज़फ्फरपुर", "kanti", "motipur"], known: "Shahi litchi, SKMCH", knownHi: "शाही लीची, SKMCH" },
  { name: "East Champaran", nameHi: "पूर्वी चंपारण", slug: "east-champaran", hq: "Motihari", division: "tirhut", aliases: ["motihari", "मोतिहारी", "raxaul", "रक्सौल", "purvi champaran", "पूर्वी चंपारण"], known: "Satyagraha, Kesariya stupa", knownHi: "सत्याग्रह, केसरिया स्तूप" },
  { name: "West Champaran", nameHi: "पश्चिमी चंपारण", slug: "west-champaran", hq: "Bettiah", division: "tirhut", aliases: ["bettiah", "बेतिया", "valmiki nagar", "वाल्मीकि नगर", "bagaha", "pashchim champaran"], known: "Valmiki Tiger Reserve", knownHi: "वाल्मीकि टाइगर रिज़र्व" },
  { name: "Sitamarhi", nameHi: "सीतामढ़ी", slug: "sitamarhi", hq: "Sitamarhi", division: "tirhut", aliases: ["सीतामढ़ी", "punaura", "पुनौरा"], known: "Punaura Dham, birthplace of Sita", knownHi: "पुनौरा धाम, माँ सीता की जन्मभूमि" },
  { name: "Sheohar", nameHi: "शिवहर", slug: "sheohar", hq: "Sheohar", division: "tirhut", aliases: ["शिवहर"], known: "Bagmati floodplain", knownHi: "बागमती का मैदान" },
  { name: "Vaishali", nameHi: "वैशाली", slug: "vaishali", hq: "Hajipur", division: "tirhut", aliases: ["hajipur", "हाजीपुर", "वैशाली", "lalganj", "mahua"], known: "Ancient Vajji republic, banana", knownHi: "प्राचीन वज्जि गणराज्य, केला" },
  // Saran
  { name: "Saran", nameHi: "सारण", slug: "saran", hq: "Chhapra", division: "saran", aliases: ["chhapra", "छपरा", "sonepur", "सोनपुर", "सारण"], known: "Sonepur cattle fair", knownHi: "सोनपुर मेला" },
  { name: "Siwan", nameHi: "सिवान", slug: "siwan", hq: "Siwan", division: "saran", aliases: ["सिवान", "zeradei", "जीरादेई"], known: "Dr Rajendra Prasad's Zeradei", knownHi: "डॉ. राजेंद्र प्रसाद का जीरादेई" },
  { name: "Gopalganj", nameHi: "गोपालगंज", slug: "gopalganj", hq: "Gopalganj", division: "saran", aliases: ["गोपालगंज", "thawe", "थावे"], known: "Thawe Bhawani temple", knownHi: "थावे भवानी मंदिर" },
  // Darbhanga
  { name: "Darbhanga", nameHi: "दरभंगा", slug: "darbhanga", hq: "Darbhanga", division: "darbhanga", aliases: ["दरभंगा", "lnmu", "dmch"], known: "Darbhanga Raj, LNMU, AIIMS-2", knownHi: "दरभंगा राज, LNMU, एम्स" },
  { name: "Madhubani", nameHi: "मधुबनी", slug: "madhubani", hq: "Madhubani", division: "darbhanga", aliases: ["मधुबनी", "jitwarpur", "jhanjharpur", "benipatti"], known: "Madhubani painting", knownHi: "मधुबनी चित्रकला" },
  { name: "Samastipur", nameHi: "समस्तीपुर", slug: "samastipur", hq: "Samastipur", division: "darbhanga", aliases: ["समस्तीपुर", "pusa", "पूसा", "rosera"], known: "Pusa agriculture university", knownHi: "पूसा कृषि विश्वविद्यालय" },
  // Kosi
  { name: "Saharsa", nameHi: "सहरसा", slug: "saharsa", hq: "Saharsa", division: "kosi", aliases: ["सहरसा", "mahishi", "महिषी"], known: "Mahishi, Ugratara temple", knownHi: "महिषी, उग्रतारा मंदिर" },
  { name: "Madhepura", nameHi: "मधेपुरा", slug: "madhepura", hq: "Madhepura", division: "kosi", aliases: ["मधेपुरा", "singheshwar", "सिंहेश्वर"], known: "Electric loco factory, Singheshwar", knownHi: "इलेक्ट्रिक लोको फैक्ट्री, सिंहेश्वर" },
  { name: "Supaul", nameHi: "सुपौल", slug: "supaul", hq: "Supaul", division: "kosi", aliases: ["सुपौल", "birpur", "वीरपुर", "kosi barrage"], known: "Kosi barrage, Birpur", knownHi: "कोसी बराज, वीरपुर" },
  // Purnia
  { name: "Purnia", nameHi: "पूर्णिया", slug: "purnia", hq: "Purnia", division: "purnia", aliases: ["पूर्णिया", "purnea", "banmankhi"], known: "Renu's land, Purnia airport", knownHi: "रेणु की धरती, पूर्णिया हवाई अड्डा" },
  { name: "Katihar", nameHi: "कटिहार", slug: "katihar", hq: "Katihar", division: "purnia", aliases: ["कटिहार", "manihari"], known: "Railway junction, jute", knownHi: "रेलवे जंक्शन, पटसन" },
  { name: "Araria", nameHi: "अररिया", slug: "araria", hq: "Araria", division: "purnia", aliases: ["अररिया", "forbesganj", "फारबिसगंज", "jogbani"], known: "Forbesganj, Nepal border trade", knownHi: "फारबिसगंज, नेपाल सीमा व्यापार" },
  { name: "Kishanganj", nameHi: "किशनगंज", slug: "kishanganj", hq: "Kishanganj", division: "purnia", aliases: ["किशनगंज", "thakurganj"], known: "Bihar's tea gardens", knownHi: "बिहार के चाय बागान" },
  // North bank of Munger & Bhagalpur divisions
  { name: "Begusarai", nameHi: "बेगूसराय", slug: "begusarai", hq: "Begusarai", division: "north-bank", aliases: ["बेगूसराय", "barauni", "बरौनी", "kanwar"], known: "Barauni refinery, Kanwar lake", knownHi: "बरौनी रिफाइनरी, कांवर झील" },
  { name: "Khagaria", nameHi: "खगड़िया", slug: "khagaria", hq: "Khagaria", division: "north-bank", aliases: ["खगड़िया", "gogri"], known: "Land of seven rivers", knownHi: "सात नदियों की धरती" },
  { name: "Bhagalpur", nameHi: "भागलपुर (नवगछिया)", slug: "bhagalpur", hq: "Naugachia", division: "north-bank", partial: true, aliases: ["naugachia", "नवगछिया", "bihpur", "बिहपुर"], known: "Naugachia banana belt (north bank only)", knownHi: "नवगछिया केला क्षेत्र (केवल उत्तरी तट)" },
];

export const NORTH_BIHAR_DISTRICT_NAMES = DISTRICT_INFO.map((d) => d.name);

const byName = new Map(DISTRICT_INFO.map((d) => [d.name, d]));
const bySlug = new Map(DISTRICT_INFO.map((d) => [d.slug, d]));
const divisionById = new Map(DIVISIONS.map((d) => [d.id, d]));

export function getDivision(id: string): DivisionInfo | undefined {
  return divisionById.get(id as DivisionId);
}

export function getDistrictBySlug(slug: string): DistrictInfo | undefined {
  return bySlug.get(slug);
}

export function getDistrictByName(name: string): DistrictInfo | undefined {
  return byName.get(name);
}

export function districtsOfDivision(id: DivisionId): DistrictInfo[] {
  return DISTRICT_INFO.filter((d) => d.division === id);
}

export function divisionOfDistrict(name: string): DivisionInfo | undefined {
  const d = byName.get(name);
  return d ? divisionById.get(d.division) : undefined;
}

export function districtHref(d: DistrictInfo): string {
  return `/regions/${d.division}/${d.slug}`;
}

export function divisionHref(id: DivisionId): string {
  return `/regions/${id}`;
}

/** District names for a `?division=&district=` filter pair; empty means no filter */
export function resolveDistrictFilter(division?: string | null, district?: string | null): string[] {
  if (district && byName.has(district)) return [district];
  const div = division ? getDivision(division) : undefined;
  return div ? districtsOfDivision(div.id).map((d) => d.name) : [];
}

export function districtLabel(name: string, hindi: boolean): string {
  if (!hindi) return name;
  return byName.get(name)?.nameHi ?? (name === "Patna" ? "पटना" : name);
}
