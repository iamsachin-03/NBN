/** Curated North Bihar history content — upserted on every seed run */

export const SEED_HISTORY_FACTS = [
  {
    id: "hf1",
    title: "Vidyapati's Hidden Corpus",
    emoji: "📖",
    fact: "Hundreds of Maithili love-poetry folios in Darbhanga Raj archives were never fully catalogued for public access.",
    detail:
      "Colonial surveyors indexed Sanskrit court records but left Maithili women's devotional verses in uncatalogued bundles. LNMU researchers estimate 400+ folios await digitization — many reference Tirhut village names lost after Kosi floods.",
    undisclosed: true,
    sort: 1,
  },
  {
    id: "hf2",
    title: "Darbhanga Raj Treasury Maps",
    emoji: "🏰",
    fact: "Pre-1857 land maps in the Raj library show makhana ponds taxed under Maithili kings — contradicting colonial 'discovery' narratives.",
    detail:
      "Copper-plate grants mention foxnut trade with Nepal and Bengal before British revenue surveys. These maps were cited in a 1920 zamindari court case but never published in state textbooks.",
    undisclosed: true,
    sort: 2,
  },
  {
    id: "hf3",
    title: "Kosi's 120 Course Shifts",
    emoji: "🌊",
    fact: "British engineers logged 120+ Kosi avulsions since 1731 — oral histories in Supaul recall entire villages relocated without state records.",
    detail:
      "WRD files from 1898–1947 list abandoned embankment lines under Madhepura and Saharsa that do not appear on modern GIS layers. Elders in Kosi Tappu still name submerged mounds tied to Mauryan-era pottery finds.",
    undisclosed: true,
    sort: 3,
  },
  {
    id: "hf4",
    title: "Sitamarhi–Janakpur Circuit",
    emoji: "🛕",
    fact: "Cross-border pilgrims followed a documented Ramayana trail before modern highways — colonial police diaries called it 'unofficial'.",
    detail:
      "1920s Tirhut district reports mention seasonal foot traffic from Sitamarhi to Janakpur without infrastructure support. Post-Partition, the route faded from Bihar tourism brochures until local historians revived it in the 1990s.",
    undisclosed: true,
    sort: 4,
  },
  {
    id: "hf5",
    title: "Panjiyar Mound Files",
    emoji: "🔍",
    fact: "ASI survey notes from Madhubani describe brick walls and Northern Black Polished Ware — full excavation never funded.",
    detail:
      "1980s surface surveys linked the site to ancient Tirhut trade. Village elders report British-era trenching that removed artifacts without inventory. A 2018 heritage walk documented pottery shards still surfacing after rains.",
    undisclosed: true,
    sort: 5,
  },
  {
    id: "hf6",
    title: "Indigo vs Mahants",
    emoji: "🌿",
    fact: "Tirhut indigo planters clashed with Darbhanga mahants over tenant rights years before Champaran — files rarely taught in schools.",
    detail:
      "District gazetteers mention 1890s riots in Muzaffarpur and Darbhanga over indigo contracts on temple-held lands. Gandhi's 1917 visit drew on networks already mobilized by local lawyers and merchant clubs.",
    undisclosed: true,
    sort: 6,
  },
  {
    id: "hf7",
    title: "Simraon Dynasty Plates",
    emoji: "👑",
    fact: "Copper plates from the Simraon line reference Mithila alliances — only fragments translated into English.",
    detail:
      "Historians link Simraon rulers to Janakpur marriage alliances cited in Maithili epics. Several plates recovered in Sitamarhi district in the 1970s remain in private collections without ASI registration.",
    undisclosed: false,
    sort: 7,
  },
  {
    id: "hf8",
    title: "Maithili Women's Court Poetry",
    emoji: "✍️",
    fact: "Women poets at Darbhanga court composed padavalis suppressed in colonial anthologies favouring male bards.",
    detail:
      "Recent LNMU seminars recovered names of court poets whose works were attributed to male relatives in printed editions. Community radio in Darbhanga now broadcasts restored verses during Chhath week.",
    undisclosed: true,
    sort: 8,
  },
];

export const SEED_HISTORY_STORIES = [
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
