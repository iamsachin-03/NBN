/**
 * Sangrahalaya — the Heritage hub's museum wing.
 * Exhibits are real, licensed photographs (Wikimedia Commons) kept under /public/museum with their credit and licence.
 * The only AI illustration is MUSEUM_HERO, and it must be shown with the AI label.
 * Every wall label carries sources. Tradition is marked as tradition.
 */
import type { ArtFormId, Bi, CultureImage, CultureZoneId } from "@/data/culture-atlas";
import type { HistoryEraId, SourceRef } from "@/data/history-atlas";

export type MuseumGalleryId = "stone" | "ink-paint-grass" | "palaces" | "struggle" | "rivers";

export type MediaKind = "photo" | "archival" | "satellite";

export interface MuseumMedia {
  src: string;
  width: number;
  height: number;
  kind: MediaKind;
  credit: string;
  license: string;
  licenseUrl?: string;
  sourceUrl: string;
}

export interface MuseumExhibit {
  id: string;
  gallery: MuseumGalleryId;
  title: Bi;
  when: Bi;
  where: Bi;
  /** A North Bihar district name from DISTRICT_INFO, or null when the object is now elsewhere */
  district: string | null;
  media: MuseumMedia;
  alt: Bi;
  label: Bi;
  story: Bi;
  kids: Bi;
  lookCloser: Bi[];
  sources: SourceRef[];
  era?: HistoryEraId;
  zone?: CultureZoneId;
  artForm?: ArtFormId;
  tradition?: boolean;
}

export interface MuseumGallery {
  id: MuseumGalleryId;
  emoji: string;
  name: Bi;
  tagline: Bi;
  intro: Bi;
  cover: string;
}

export interface MuseumTrail {
  id: string;
  emoji: string;
  name: Bi;
  blurb: Bi;
  stops: { exhibit: string; note: Bi }[];
}

const photo = (
  name: string,
  width: number,
  height: number,
  kind: MediaKind,
  credit: string,
  license: string,
  sourceUrl: string,
  licenseUrl?: string,
): MuseumMedia => ({ src: `/museum/${name}.webp`, width, height, kind, credit, license, sourceUrl, licenseUrl });

const wiki = (title: string, label = title.replace(/_/g, " ")): SourceRef => ({
  label: `Wikipedia — ${label}`,
  url: `https://en.wikipedia.org/wiki/${title}`,
});

const commons = (m: MuseumMedia): SourceRef => ({ label: "Wikimedia Commons — photo record", url: m.sourceUrl });

const PHOTOS = {
  "vaishali-pillar": photo("vaishali-pillar", 1280, 854, "photo", "Rohit Sharma", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Ananda_Stupa_with_Ashok_lion_pillar_at_vaishali,_Bihar_03.jpg", "https://creativecommons.org/licenses/by-sa/4.0"),
  "lauriya-pillar": photo("lauriya-pillar", 712, 930, "archival", "Sir Benjamin Simpson", "Public domain", "https://commons.wikimedia.org/wiki/File:Lauriya_Nandangarh_Ashoka_Pillar_front.jpg"),
  "rampurva-bull": photo("rampurva-bull", 960, 1280, "photo", "M. Amitav Ghosh", "CC BY-SA 2.0", "https://commons.wikimedia.org/wiki/File:Rampurva_bull_in_Presidential_Palace.jpg", "https://creativecommons.org/licenses/by-sa/2.0"),
  "kesariya-stupa": photo("kesariya-stupa", 1040, 681, "photo", "Monukr01", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Kesariya_Stupa_-kesariya-_east_champaran-_Bihar.jpg", "https://creativecommons.org/licenses/by-sa/4.0"),
  "varna-ratnakara": photo("varna-ratnakara", 1280, 389, "archival", "Suniti Kumar Chatterji", "Public domain", "https://commons.wikimedia.org/wiki/File:Manuscript_of_Varna_Ratnakara,_Tirhuta_script.jpg"),
  "vidyapati-statue": photo("vidyapati-statue", 719, 1280, "photo", "Sntshkumar750", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Vidyapati.jpg", "https://creativecommons.org/licenses/by-sa/4.0"),
  madhubani: photo("madhubani", 1280, 853, "photo", "Jean-Etienne Minh-Duy Poirrier", "CC BY-SA 2.0", "https://commons.wikimedia.org/wiki/File:Madhubani_painting,_Bihar.jpg", "https://creativecommons.org/licenses/by-sa/2.0"),
  "madhubani-station": photo("madhubani-station", 1280, 960, "photo", "Sntshkumar750", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Madhubani_paintings.jpg", "https://creativecommons.org/licenses/by-sa/4.0"),
  sikki: photo("sikki", 1280, 720, "photo", "Goutam1962", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Sikki_Grass_Craft_by_artisan_Nazda_Khatun_of_Bihar_14.jpg", "https://creativecommons.org/licenses/by-sa/4.0"),
  manjusha: photo("manjusha", 916, 699, "photo", "Aashnamehta2230945", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Manjusha_boat_art.jpg", "https://creativecommons.org/licenses/by-sa/4.0"),
  "darbhanga-fort": photo("darbhanga-fort", 854, 1280, "photo", "Pravinjha (English Wikipedia)", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Main_Gate_of_Darbhanga_Fort.jpg", "https://creativecommons.org/licenses/by-sa/3.0/"),
  rajnagar: photo("rajnagar", 1280, 957, "photo", "Jitagna", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Ruins_of_Rajnagar_palace_Madhubani_district.jpg", "https://creativecommons.org/licenses/by-sa/4.0"),
  "darbhanga-palace-1934": photo("darbhanga-palace-1934", 1280, 931, "archival", "P. C. Roy Chaudhury", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Old_Darbhanga_Raj_Palace-Damaged_by_earthquake.jpg", "https://creativecommons.org/licenses/by-sa/4.0"),
  "raj-hospital-1934": photo("raj-hospital-1934", 1280, 843, "archival", "P. C. Roy Chaudhury", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Collapse_of_the_Raj_Hospital_by_the_Earthquake,_1934.jpg", "https://creativecommons.org/licenses/by-sa/4.0"),
  "gandhi-1934": photo("gandhi-1934", 1280, 856, "archival", "Unknown photographer", "Public domain", "https://commons.wikimedia.org/wiki/File:Gandhi_in_Bihar_after_the_1934_Nepal%E2%80%93Bihar_earthquake.jpg"),
  "motihari-1906": photo("motihari-1906", 1280, 901, "archival", "Unknown photographer", "Public domain", "https://commons.wikimedia.org/wiki/File:Motihari_station,_India,_ca._1906_(IMP-CSCNWW33-OS14-6).jpg"),
  "prasad-sinha": photo("prasad-sinha", 630, 957, "archival", "Anugrah Abhinandan Granth (1946)", "Public domain", "https://commons.wikimedia.org/wiki/File:Dr_Rajendra_Pd._DR.Anugrah_Narayan_Sinha.jpg"),
  bhitiharwa: photo("bhitiharwa", 1280, 720, "photo", "Praanshu", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Bhitiharwa_Gandhi_Ashram,_West_Champaran.jpg", "https://creativecommons.org/licenses/by-sa/4.0"),
  khudiram: photo("khudiram", 552, 652, "archival", "Unknown photographer", "Public domain", "https://commons.wikimedia.org/wiki/File:Khudiram_Bose_1905_cropped.jpg"),
  "kosi-2008": photo("kosi-2008", 1280, 1280, "satellite", "NASA GSFC, MODIS Rapid Response Team", "Public domain", "https://commons.wikimedia.org/wiki/File:The_Kosi,_August_8,_2008.jpg"),
  "kosi-2008-after": photo("kosi-2008-after", 1280, 1280, "satellite", "NASA GSFC, MODIS Rapid Response Team", "Public domain", "https://commons.wikimedia.org/wiki/File:The_Kosi,_August_24,_2008.jpg"),
  kanwar: photo("kanwar", 1280, 722, "photo", "Mausam Nandan", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Kanwar_Lake_Begusarai_by_Ziddi_Photowala.jpg", "https://creativecommons.org/licenses/by-sa/4.0"),
} as const;

export const MUSEUM_HERO: CultureImage = {
  src: "/museum/museum-hero.webp",
  width: 1600,
  height: 900,
  alt: {
    en: "Illustration: a grandmother and a schoolboy enter a village museum hall with a lion-topped pillar, a manuscript case, sikki baskets and a window onto the Kosi",
    hi: "चित्रण: दादी और एक स्कूली बच्चा गाँव के संग्रहालय में — सिंह-शीर्ष स्तंभ, पांडुलिपि की पेटी, सिक्की की टोकरियाँ और कोसी की ओर खिड़की",
  },
};

export const MUSEUM_GALLERIES: MuseumGallery[] = [
  {
    id: "stone",
    emoji: "🗿",
    name: { en: "Stone & Brick", hi: "पत्थर और ईंट" },
    tagline: { en: "Ashoka's pillars and the stupas of the Buddha's road", hi: "अशोक के स्तंभ और बुद्ध-मार्ग के स्तूप" },
    intro: {
      en: "Twenty-three centuries ago, polished sandstone pillars rose along a road from Pataliputra towards Nepal. Three of these sites still stand in North Bihar; one capital now greets visitors at Rashtrapati Bhavan.",
      hi: "तेईस सदी पहले, पाटलिपुत्र से नेपाल की ओर जाने वाले मार्ग पर चमकदार बलुआ पत्थर के स्तंभ खड़े हुए। इनमें से तीन स्थल आज भी उत्तर बिहार में हैं; एक शीर्ष अब राष्ट्रपति भवन में है।",
    },
    cover: "vaishali-pillar",
  },
  {
    id: "ink-paint-grass",
    emoji: "🖌️",
    name: { en: "Ink, Paint & Grass", hi: "स्याही, रंग और घास" },
    tagline: { en: "Manuscripts, poets and the arts women kept alive", hi: "पांडुलिपियाँ, कवि और वे कलाएँ जिन्हें स्त्रियों ने जीवित रखा" },
    intro: {
      en: "Mithila wrote early: the oldest Maithili prose survives in Tirhuta script. Its painters and grass-weavers — mostly women — carried another kind of writing on walls, paper and coiled sikki.",
      hi: "मिथिला ने जल्दी लिखना शुरू किया: मैथिली का सबसे पुराना गद्य तिरहुता लिपि में बचा है। यहाँ की चित्रकार और सिक्की बुनने वाली — अधिकतर स्त्रियाँ — दीवार, कागज़ और सिक्की पर एक दूसरी लिखावट लिखती रहीं।",
    },
    cover: "madhubani-tiger",
  },
  {
    id: "palaces",
    emoji: "🏰",
    name: { en: "Palaces & the 1934 Quake", hi: "महल और 1934 का भूकंप" },
    tagline: { en: "Darbhanga Raj, Rajnagar, and the afternoon the ground moved", hi: "दरभंगा राज, राजनगर और वह दोपहर जब धरती हिली" },
    intro: {
      en: "The Darbhanga Raj built palaces, a fort and colleges. On 15 January 1934 an earthquake brought much of it down. These photographs record both the ambition and the loss.",
      hi: "दरभंगा राज ने महल, किला और कॉलेज बनवाए। 15 जनवरी 1934 को आए भूकंप ने उसका बड़ा हिस्सा गिरा दिया। ये तस्वीरें महत्वाकांक्षा और क्षति दोनों दर्ज करती हैं।",
    },
    cover: "darbhanga-palace-1934",
  },
  {
    id: "struggle",
    emoji: "✊",
    name: { en: "Struggle & Memory", hi: "संघर्ष और स्मृति" },
    tagline: { en: "Champaran 1917, Muzaffarpur 1908 and the people behind them", hi: "चंपारण 1917, मुज़फ़्फ़रपुर 1908 और उनके पीछे के लोग" },
    intro: {
      en: "North Bihar is where Gandhi's first satyagraha in India began. Archival photographs and the places that remain tell the story of indigo farmers, young lawyers and a teenage revolutionary.",
      hi: "उत्तर बिहार में ही भारत में गांधी का पहला सत्याग्रह शुरू हुआ। अभिलेखीय तस्वीरें और बचे हुए स्थान नील किसानों, युवा वकीलों और एक किशोर क्रांतिकारी की कहानी कहते हैं।",
    },
    cover: "prasad-sinha-1917",
  },
  {
    id: "rivers",
    emoji: "🌊",
    name: { en: "Rivers & Wetlands", hi: "नदियाँ और आर्द्रभूमि" },
    tagline: { en: "The Kosi seen from space, and Bihar's first Ramsar lake", hi: "अंतरिक्ष से दिखी कोसी और बिहार की पहली रामसर झील" },
    intro: {
      en: "North Bihar's land is made by its rivers. Two NASA images sixteen days apart show the Kosi jumping its embankment in 2008; Kanwar shows the wetlands the floods also feed.",
      hi: "उत्तर बिहार की ज़मीन उसकी नदियों से बनी है। सोलह दिन के अंतर पर ली गई नासा की दो तस्वीरें 2008 में कोसी को तटबंध तोड़ते दिखाती हैं; कावर झील दिखाती है कि बाढ़ किन आर्द्रभूमियों को सींचती भी है।",
    },
    cover: "kosi-after",
  },
];

export const MUSEUM_EXHIBITS: MuseumExhibit[] = [
  {
    id: "vaishali-pillar",
    gallery: "stone",
    title: { en: "The lion pillar of Vaishali", hi: "वैशाली का सिंह स्तंभ" },
    when: { en: "3rd century BCE (Mauryan)", hi: "ईसा पूर्व तीसरी सदी (मौर्य)" },
    where: { en: "Kolhua, Vaishali", hi: "कोल्हुआ, वैशाली" },
    district: "Vaishali",
    media: PHOTOS["vaishali-pillar"],
    alt: { en: "A single polished stone pillar topped by a lion stands beside a brick stupa at Vaishali", hi: "वैशाली में ईंट के स्तूप के पास खड़ा सिंह-शीर्ष वाला चमकदार पत्थर का स्तंभ" },
    label: {
      en: "An 11-metre polished sandstone shaft with a single seated lion, beside the brick stupa traditionally linked to Ananda.",
      hi: "11 मीटर का चमकदार बलुआ पत्थर का स्तंभ, शीर्ष पर एक बैठा सिंह; पास में ईंट का स्तूप जिसे परंपरा आनंद से जोड़ती है।",
    },
    story: {
      en: "Locals call it the “Lat”. It is thought to be one of Ashoka's earliest pillars, and unlike his later pillars it carries no edict — only much later Gupta-era inscriptions. Archaeologists found a monastery, a tank and votive stupas around it.",
      hi: "स्थानीय लोग इसे “लाट” कहते हैं। इसे अशोक के शुरुआती स्तंभों में गिना जाता है और बाद के स्तंभों के विपरीत इस पर कोई शिलालेख (एडिक्ट) नहीं है — केवल बहुत बाद के गुप्तकालीन अभिलेख। पुरातत्वविदों को इसके आसपास एक विहार, तालाब और मनौती स्तूप मिले।",
    },
    kids: {
      en: "This stone lion has been sitting on its pillar for over 2,200 years — older than almost anything else you can visit!",
      hi: "यह पत्थर का शेर 2,200 साल से भी ज़्यादा समय से अपने खंभे पर बैठा है — जितनी पुरानी चीज़ें तुम देख सकते हो, उनमें सबसे पुरानी में से एक!",
    },
    lookCloser: [
      { en: "The shaft is a single piece of stone, polished to a shine.", hi: "स्तंभ पत्थर का एक ही टुकड़ा है, जिसे चमकने तक घिसा गया।" },
      { en: "The lion sits on a plain square block — later pillars have round, carved ones.", hi: "सिंह सादे चौकोर आधार पर बैठा है — बाद के स्तंभों के आधार गोल और नक्काशीदार हैं।" },
    ],
    sources: [wiki("Vaishali_(ancient_city)", "Vaishali (ancient city)"), commons(PHOTOS["vaishali-pillar"])],
    era: "buddha-mahavira",
    zone: "tirhut",
  },
  {
    id: "lauriya-pillar",
    gallery: "stone",
    title: { en: "Lauriya Nandangarh pillar, photographed in the 1860s", hi: "लौरिया नंदनगढ़ स्तंभ, 1860 के दशक की तस्वीर" },
    when: { en: "Pillar: 3rd century BCE · Photo: c. 1865", hi: "स्तंभ: ईसा पूर्व तीसरी सदी · फ़ोटो: लगभग 1865" },
    where: { en: "Lauriya Nandangarh, West Champaran", hi: "लौरिया नंदनगढ़, पश्चिमी चंपारण" },
    district: "West Champaran",
    media: PHOTOS["lauriya-pillar"],
    alt: { en: "Black-and-white 19th-century photograph of a tall stone pillar with a lion on top in open fields", hi: "खुले खेतों में सिंह-शीर्ष वाले ऊँचे पत्थर के स्तंभ की 19वीं सदी की श्वेत-श्याम तस्वीर" },
    label: {
      en: "One of the few Ashokan pillars still standing with its lion capital in place, seen here in one of its earliest photographs.",
      hi: "उन गिने-चुने अशोक स्तंभों में से एक जो आज भी अपने सिंह-शीर्ष के साथ खड़े हैं — यहाँ इसकी सबसे पुरानी तस्वीरों में से एक।",
    },
    story: {
      en: "The village takes its name from the pillar (laur) and from Nandangarh, a great stupa mound about 2 km away. Historians note that five pillars — two at Rampurva, and one each at Vaishali, Lauriya Areraj and Lauriya Nandangarh — may have marked the royal road from Pataliputra to Nepal. The base of the capital is decorated with a row of geese (hamsa).",
      hi: "गाँव का नाम स्तंभ (लौर) और लगभग 2 किमी दूर के विशाल स्तूप-टीले नंदनगढ़ से पड़ा। इतिहासकार मानते हैं कि पाँच स्तंभ — दो रामपुरवा में, और एक-एक वैशाली, लौरिया अरेराज और लौरिया नंदनगढ़ में — पाटलिपुत्र से नेपाल के राजमार्ग को चिह्नित करते रहे होंगे। शीर्ष के आधार पर हंसों की पंक्ति उकेरी है।",
    },
    kids: {
      en: "Imagine a royal road with giant stone markers — this pillar may have been one of them, like an ancient signpost.",
      hi: "सोचो, एक शाही सड़क जिस पर बड़े-बड़े पत्थर के निशान खड़े हों — यह स्तंभ शायद उनमें से एक था, एक प्राचीन साइनबोर्ड जैसा।",
    },
    lookCloser: [
      { en: "Find the lion at the very top — still in place after 2,200 years.", hi: "सबसे ऊपर सिंह खोजो — 2,200 साल बाद भी अपनी जगह पर।" },
      { en: "This is a glass-plate era photograph: no people were needed for scale, the fields do it.", hi: "यह शुरुआती दौर की तस्वीर है: पैमाने के लिए आसपास के खेत ही काफ़ी हैं।" },
    ],
    sources: [wiki("Lauriya_Nandangarh", "Lauria Nandangarh"), wiki("Pillars_of_Ashoka"), commons(PHOTOS["lauriya-pillar"])],
    era: "buddha-mahavira",
    zone: "bhojpur-champaran",
  },
  {
    id: "rampurva-bull",
    gallery: "stone",
    title: { en: "The Rampurva bull", hi: "रामपुरवा का वृषभ" },
    when: { en: "3rd century BCE · found c. 1876", hi: "ईसा पूर्व तीसरी सदी · लगभग 1876 में मिला" },
    where: { en: "Found at Rampurva, West Champaran · now at Rashtrapati Bhavan, New Delhi", hi: "रामपुरवा, पश्चिमी चंपारण में मिला · अब राष्ट्रपति भवन, नई दिल्ली में" },
    district: null,
    media: PHOTOS["rampurva-bull"],
    alt: { en: "A sculpted stone bull standing on a carved capital, displayed in a palace porch", hi: "उकेरे गए शीर्ष पर खड़ा पत्थर का वृषभ, महल के बरामदे में प्रदर्शित" },
    label: {
      en: "A Mauryan bull capital from a pair of pillars near the Nepal border, now the centrepiece of the Rashtrapati Bhavan porch.",
      hi: "नेपाल सीमा के पास के दो स्तंभों में से एक का मौर्यकालीन वृषभ शीर्ष — अब राष्ट्रपति भवन के बरामदे का केंद्र।",
    },
    story: {
      en: "A. C. L. Carlleyle found two Ashokan pillars at Rampurva around 1876. One carried a lion — now in the Indian Museum, Kolkata — and the other this bull. It is among the finest Mauryan animal sculptures: soft muscles, a heavy dewlap, and a calm stance. North Bihar's oldest masterpiece greets presidents and visiting heads of state.",
      hi: "ए. सी. एल. कार्लाइल को लगभग 1876 में रामपुरवा में अशोक के दो स्तंभ मिले। एक पर सिंह था — जो अब भारतीय संग्रहालय, कोलकाता में है — और दूसरे पर यह वृषभ। यह मौर्य पशु-शिल्प के सबसे सुंदर नमूनों में है: कोमल मांसपेशियाँ, भारी गलकंबल और शांत मुद्रा। उत्तर बिहार की सबसे पुरानी उत्कृष्ट कृति राष्ट्रपतियों और विदेशी राष्ट्राध्यक्षों का स्वागत करती है।",
    },
    kids: {
      en: "This stone bull travelled from a Champaran village all the way to the President's house in Delhi!",
      hi: "यह पत्थर का बैल चंपारण के एक गाँव से दिल्ली में राष्ट्रपति के घर तक पहुँच गया!",
    },
    lookCloser: [
      { en: "Look at the folds of skin under the bull's neck.", hi: "बैल की गर्दन के नीचे की त्वचा की सिलवटें देखो।" },
      { en: "The band below its hooves is carved with plant motifs.", hi: "खुरों के नीचे की पट्टी पर वनस्पति के रूपांकन उकेरे हैं।" },
    ],
    sources: [wiki("Rampurva_capitals"), commons(PHOTOS["rampurva-bull"])],
    era: "buddha-mahavira",
    zone: "bhojpur-champaran",
  },
  {
    id: "kesariya-stupa",
    gallery: "stone",
    title: { en: "Kesariya stupa", hi: "केसरिया स्तूप" },
    when: { en: "Present structure largely Pala-era, on older foundations", hi: "वर्तमान ढाँचा मुख्यतः पाल-कालीन, पुरानी नींव पर" },
    where: { en: "Kesariya, East Champaran", hi: "केसरिया, पूर्वी चंपारण" },
    district: "East Champaran",
    media: PHOTOS["kesariya-stupa"],
    alt: { en: "A huge terraced brick stupa covered in grass, with niches on each level", hi: "घास से ढका सीढ़ीदार ईंटों का विशाल स्तूप, हर स्तर पर आले" },
    label: {
      en: "One of the largest Buddhist stupas in India, built in brick terraces with niches that once held seated Buddha images.",
      hi: "भारत के सबसे बड़े बौद्ध स्तूपों में से एक — ईंटों के सीढ़ीदार चबूतरे, जिनके आलों में कभी बुद्ध की बैठी प्रतिमाएँ थीं।",
    },
    story: {
      en: "Buddhist texts say that the people of Vaishali followed the Buddha on his last journey, and he gave them his alms bowl as a keepsake here. Kesariya matches that place. What visitors see today is mostly a Pala-era rebuilding of older work.",
      hi: "बौद्ध ग्रंथ कहते हैं कि वैशाली के लोग बुद्ध की अंतिम यात्रा में उनके पीछे आए और यहाँ बुद्ध ने उन्हें स्मृति-चिह्न के रूप में अपना भिक्षापात्र दिया। केसरिया उसी स्थान से मेल खाता है। आज जो दिखता है वह ज़्यादातर पुराने निर्माण का पाल-कालीन पुनर्निर्माण है।",
    },
    kids: {
      en: "For centuries it looked like a grassy hill — underneath was a giant brick building!",
      hi: "सदियों तक यह घास वाली पहाड़ी जैसा दिखता रहा — नीचे ईंटों की विशाल इमारत थी!",
    },
    lookCloser: [
      { en: "Count the terraces — each ring is a step up.", hi: "चबूतरे गिनो — हर घेरा एक सीढ़ी ऊपर है।" },
      { en: "The small niches once held seated figures.", hi: "छोटे आलों में कभी बैठी मूर्तियाँ थीं।" },
    ],
    sources: [wiki("Kesariya_Stupa"), commons(PHOTOS["kesariya-stupa"])],
    era: "buddha-mahavira",
    zone: "bhojpur-champaran",
    tradition: true,
  },
  {
    id: "varna-ratnakara",
    gallery: "ink-paint-grass",
    title: { en: "Varna Ratnakara — the oldest Maithili prose", hi: "वर्णरत्नाकर — मैथिली का सबसे पुराना गद्य" },
    when: { en: "Written 1324 CE", hi: "रचना 1324 ई." },
    where: { en: "Court of Harisimhadeva, Karnat dynasty · manuscript at the Asiatic Society, Kolkata", hi: "कर्णाट वंश के हरिसिंहदेव का दरबार · पांडुलिपि एशियाटिक सोसाइटी, कोलकाता में" },
    district: null,
    media: PHOTOS["varna-ratnakara"],
    alt: { en: "A long, narrow manuscript page written in Tirhuta script", hi: "तिरहुता लिपि में लिखा लंबा, संकरा पांडुलिपि पृष्ठ" },
    label: {
      en: "Jyotirishwar Thakur's “Ocean of Description”, written in Tirhuta script — the earliest known prose work in Maithili.",
      hi: "ज्योतिरीश्वर ठाकुर का “वर्णन का सागर”, तिरहुता लिपि में — मैथिली की सबसे पुरानी ज्ञात गद्य रचना।",
    },
    story: {
      en: "The book is a writer's handbook of descriptions in seven “waves”: the city, the heroine, the court, the seasons, the journey, the bards, and the cremation ground. It is a window into everyday life in 14th-century Mithila. The word “Abahattha” for the late Apabhramsha language appears here for the first time.",
      hi: "यह पुस्तक सात “कल्लोलों” (लहरों) में वर्णनों की लेखक-पुस्तिका है: नगर, नायिका, दरबार, ऋतु, यात्रा, भाट और श्मशान। यह 14वीं सदी की मिथिला के रोज़मर्रा जीवन की खिड़की है। उत्तर अपभ्रंश के लिए “अवहट्ठ” शब्द पहली बार यहीं मिलता है।",
    },
    kids: {
      en: "700 years ago a writer made a book of word-pictures — how to describe a city, the rain, or a market. A bit like a describing game!",
      hi: "700 साल पहले एक लेखक ने शब्द-चित्रों की किताब बनाई — शहर, बारिश या बाज़ार का वर्णन कैसे करें। एक तरह का वर्णन वाला खेल!",
    },
    lookCloser: [
      { en: "Tirhuta letters hang from a top line, like Devanagari — but the shapes differ.", hi: "तिरहुता अक्षर देवनागरी की तरह ऊपर की रेखा से लटकते हैं — पर आकार अलग हैं।" },
      { en: "The long narrow page copies the shape of palm-leaf books.", hi: "लंबा संकरा पन्ना ताड़पत्र की किताबों के आकार की नकल है।" },
    ],
    sources: [wiki("Varna_Ratnakara"), wiki("Tirhuta_script", "Tirhuta script"), commons(PHOTOS["varna-ratnakara"])],
    era: "medieval-mithila",
    zone: "mithila",
  },
  {
    id: "vidyapati-statue",
    gallery: "ink-paint-grass",
    title: { en: "Vidyapati, the poet of Mithila", hi: "विद्यापति, मिथिला के कवि" },
    when: { en: "Poet: c. 1352–1448 · statue: modern", hi: "कवि: लगभग 1352–1448 · प्रतिमा: आधुनिक" },
    where: { en: "Uchchaith, Madhubani district", hi: "उच्चैठ, मधुबनी ज़िला" },
    district: "Madhubani",
    media: PHOTOS["vidyapati-statue"],
    alt: { en: "A painted memorial statue of the poet Vidyapati at a temple complex gate", hi: "मंदिर परिसर के द्वार पर कवि विद्यापति की रंगी हुई स्मारक प्रतिमा" },
    label: {
      en: "A memorial statue at Uchchaith. Vidyapati's Maithili songs are still sung at weddings across Mithila six centuries later.",
      hi: "उच्चैठ में स्मारक प्रतिमा। विद्यापति के मैथिली गीत छह सदियों बाद भी पूरे मिथिला में विवाहों में गाए जाते हैं।",
    },
    story: {
      en: "Vidyapati wrote in Sanskrit, Avahatta and Maithili, but it is his Maithili love songs and devotional verses that travelled — to Bengal, Assam and Odisha, where poets imitated them in a literary language called Brajabuli. Uchchaith has a tradition linked to the poet Kalidasa; this statue honours Mithila's own poet.",
      hi: "विद्यापति ने संस्कृत, अवहट्ठ और मैथिली में लिखा, पर उनके मैथिली प्रेम-गीत और भक्ति-पद दूर तक गए — बंगाल, असम और ओडिशा तक, जहाँ कवियों ने ब्रजबुलि नाम की साहित्यिक भाषा में उनकी नकल की। उच्चैठ की परंपरा कवि कालिदास से जुड़ी है; यह प्रतिमा मिथिला के अपने कवि का सम्मान करती है।",
    },
    kids: {
      en: "Ask a grandparent from Mithila to sing a “Vidyapati geet” — the words are about 600 years old!",
      hi: "मिथिला के किसी दादा-दादी से “विद्यापति गीत” सुनाने को कहो — उसके बोल लगभग 600 साल पुराने हैं!",
    },
    lookCloser: [
      { en: "The statue is painted in bright temple colours, a local style for memorials.", hi: "प्रतिमा चटक मंदिर-रंगों में रंगी है — स्मारकों की स्थानीय शैली।" },
    ],
    sources: [wiki("Vidyapati"), commons(PHOTOS["vidyapati-statue"])],
    era: "medieval-mithila",
    zone: "mithila",
  },
  {
    id: "madhubani-tiger",
    gallery: "ink-paint-grass",
    title: { en: "A Mithila painting: the striped tiger", hi: "मिथिला चित्र: धारीदार बाघ" },
    when: { en: "Contemporary, in a centuries-old tradition", hi: "समकालीन, सदियों पुरानी परंपरा में" },
    where: { en: "Madhubani region", hi: "मधुबनी क्षेत्र" },
    district: "Madhubani",
    media: PHOTOS.madhubani,
    alt: { en: "Mithila painting of a stylised tiger filled with checks and flowers inside a patterned border", hi: "पैटर्न वाली किनारी के भीतर चेक और फूलों से भरा शैलीबद्ध बाघ का मिथिला चित्र" },
    label: {
      en: "Every space is filled — checks, flowers and lines inside the animal, a double border outside. Nothing is left empty.",
      hi: "हर जगह भरी है — जानवर के अंदर चेक, फूल और रेखाएँ, बाहर दोहरी किनारी। कुछ भी खाली नहीं छोड़ा।",
    },
    story: {
      en: "Mithila painting began on the walls and floors of homes, painted by women for weddings and rituals. After the 1934 earthquake, the British officer W. G. Archer saw paintings inside broken walls and wrote about them. In the 1960s artists moved the tradition onto paper; Sita Devi of Jitwarpur received the Bihar state award in 1969. Madhubani painting now has a GI tag.",
      hi: "मिथिला चित्रकला घरों की दीवारों और फ़र्श पर शुरू हुई — स्त्रियाँ विवाह और अनुष्ठानों के लिए बनाती थीं। 1934 के भूकंप के बाद ब्रिटिश अधिकारी डब्ल्यू. जी. आर्चर ने टूटी दीवारों के भीतर चित्र देखे और उन पर लिखा। 1960 के दशक में कलाकार इस परंपरा को कागज़ पर ले आए; जितवारपुर की सीता देवी को 1969 में बिहार राज्य पुरस्कार मिला। मधुबनी चित्रकला को अब जीआई टैग प्राप्त है।",
    },
    kids: {
      en: "Mithila artists never leave a blank space. Try it: draw an animal and fill it completely with patterns!",
      hi: "मिथिला कलाकार कोई जगह खाली नहीं छोड़ते। तुम भी करो: एक जानवर बनाओ और उसे पूरा पैटर्न से भर दो!",
    },
    lookCloser: [
      { en: "Find the checkerboard pattern on the body.", hi: "शरीर पर शतरंज जैसा पैटर्न खोजो।" },
      { en: "The border is made of repeating triangles and flowers.", hi: "किनारी दोहराते त्रिकोणों और फूलों से बनी है।" },
    ],
    sources: [wiki("Madhubani_art", "Madhubani art"), commons(PHOTOS.madhubani)],
    zone: "mithila",
    artForm: "madhubani",
  },
  {
    id: "madhubani-station",
    gallery: "ink-paint-grass",
    title: { en: "A railway station dressed in Mithila art", hi: "मिथिला कला से सजा रेलवे स्टेशन" },
    when: { en: "Photographed 2021", hi: "2021 की तस्वीर" },
    where: { en: "Madhubani railway station", hi: "मधुबनी रेलवे स्टेशन" },
    district: "Madhubani",
    media: PHOTOS["madhubani-station"],
    alt: { en: "A railway platform whose walls are covered in colourful Mithila paintings", hi: "एक रेलवे प्लेटफ़ॉर्म जिसकी दीवारें रंगीन मिथिला चित्रों से ढकी हैं" },
    label: {
      en: "The walls of Madhubani station carry Mithila paintings — a wall art returned to the walls, for every traveller to see.",
      hi: "मधुबनी स्टेशन की दीवारों पर मिथिला चित्र हैं — दीवार की कला फिर दीवार पर, हर यात्री के लिए।",
    },
    story: {
      en: "This is the museum's living exhibit: a public building where local artists painted the walls in the Mithila style. It brings the art back to where it started — walls — and to a place every traveller passes. Painters have also used the style on trees to discourage felling.",
      hi: "यह संग्रहालय का जीवित प्रदर्श है: एक सार्वजनिक इमारत जिसकी दीवारें स्थानीय कलाकारों ने मिथिला शैली में रंगीं। यह कला को वहीं लौटाता है जहाँ से वह शुरू हुई — दीवारें — और वहाँ जहाँ से हर यात्री गुज़रता है। चित्रकारों ने पेड़ों को कटने से बचाने के लिए भी इस शैली का उपयोग किया है।",
    },
    kids: {
      en: "Next time you take a train through Madhubani, look out of the window — the station is a giant painting!",
      hi: "अगली बार मधुबनी से ट्रेन में गुज़रो तो खिड़की से देखना — पूरा स्टेशन एक बड़ा चित्र है!",
    },
    lookCloser: [
      { en: "Each panel has its own border, like separate paintings side by side.", hi: "हर पैनल की अपनी किनारी है, जैसे अलग-अलग चित्र साथ-साथ।" },
    ],
    sources: [wiki("Madhubani_art", "Madhubani art"), wiki("Madhubani_railway_station"), commons(PHOTOS["madhubani-station"])],
    zone: "mithila",
    artForm: "madhubani",
  },
  {
    id: "sikki-grass",
    gallery: "ink-paint-grass",
    title: { en: "Sikki grass baskets", hi: "सिक्की घास की टोकरियाँ" },
    when: { en: "Contemporary, by artisan Nazda Khatun", hi: "समकालीन, शिल्पकार नज़दा खातून" },
    where: { en: "Mithila", hi: "मिथिला" },
    district: null,
    media: PHOTOS.sikki,
    alt: { en: "Coiled baskets and boxes woven from golden and dyed sikki grass on a display table", hi: "प्रदर्शनी मेज़ पर सुनहरी और रंगी सिक्की घास से बुनी टोकरियाँ और डिब्बे" },
    label: {
      en: "Golden sikki grass, dyed and coiled into lidded boxes (pauti), baskets and figures — a craft of Mithila's women.",
      hi: "सुनहरी सिक्की घास, रंगकर ढक्कन वाले डिब्बों (पौती), टोकरियों और आकृतियों में लपेटी गई — मिथिला की स्त्रियों का शिल्प।",
    },
    story: {
      en: "Sikki grows in wet fields and ponds across Mithila. Women harvest it, dry it to a gold colour, dye some strands, and coil them around a core of munj grass. A sikki pauti is traditionally part of a bride's gifts.",
      hi: "सिक्की मिथिला के गीले खेतों और पोखरों में उगती है। स्त्रियाँ इसे काटती हैं, सुनहरा होने तक सुखाती हैं, कुछ धागे रंगती हैं और मूँज की बत्ती पर लपेटती हैं। सिक्की की पौती पारंपरिक रूप से दुल्हन के उपहारों में होती है।",
    },
    kids: {
      en: "These boxes are made of grass! Artists twist and coil it, round and round, like a snail's shell.",
      hi: "ये डिब्बे घास से बने हैं! कलाकार इसे घुमा-घुमाकर लपेटते हैं, घोंघे के खोल की तरह।",
    },
    lookCloser: [
      { en: "Follow one coloured strand as it spirals round the basket.", hi: "एक रंगीन धागे को टोकरी पर घूमते हुए देखो।" },
      { en: "Natural sikki is gold; the reds and greens are dyed.", hi: "प्राकृतिक सिक्की सुनहरी है; लाल और हरा रंगा गया है।" },
    ],
    sources: [wiki("Sikki_grass_craft", "Sikki grass craft"), commons(PHOTOS.sikki)],
    zone: "mithila",
    artForm: "sikki",
  },
  {
    id: "manjusha-boat",
    gallery: "ink-paint-grass",
    title: { en: "Manjusha painting: Bihula's boat", hi: "मंजूषा चित्र: बिहुला की नाव" },
    when: { en: "Contemporary", hi: "समकालीन" },
    where: { en: "Anga region, Bhagalpur", hi: "अंग क्षेत्र, भागलपुर" },
    district: "Bhagalpur",
    media: PHOTOS.manjusha,
    alt: { en: "Manjusha painting of a temple-shaped boat on wavy water, in green, yellow and red with a bordered frame", hi: "लहरदार पानी पर मंदिर-आकार की नाव का मंजूषा चित्र — हरा, पीला और लाल, किनारी वाले फ्रेम में" },
    label: {
      en: "From the neighbouring Anga region: the boat on which Bihula carries her husband to the gods, in Manjusha's three colours.",
      hi: "पड़ोसी अंग क्षेत्र से: वह नाव जिस पर बिहुला अपने पति को देवताओं तक ले जाती है — मंजूषा के तीन रंगों में।",
    },
    story: {
      en: "Manjusha means “box”: the art was painted on temple-shaped boxes of bamboo, jute and paper for the Bishahari puja. It tells one story — Bihula's journey to win back her husband's life. Today artists paint it on paper and cloth, keeping the green, yellow and pink-red palette and the bold borders.",
      hi: "मंजूषा का अर्थ है “पेटी”: यह कला बिषहरी पूजा के लिए बाँस, जूट और कागज़ की मंदिर-आकार पेटियों पर बनाई जाती थी। यह एक कहानी कहती है — पति का जीवन वापस पाने के लिए बिहुला की यात्रा। आज कलाकार इसे कागज़ और कपड़े पर बनाते हैं — हरा, पीला और गुलाबी-लाल रंग और मोटी किनारियाँ बरकरार रखते हुए।",
    },
    kids: {
      en: "This painting tells a whole adventure story — a brave woman sailing down a river to save her husband.",
      hi: "यह चित्र पूरी साहसिक कहानी कहता है — एक बहादुर स्त्री जो पति को बचाने के लिए नदी में नाव चलाती है।",
    },
    lookCloser: [
      { en: "Count the colours — Manjusha traditionally uses just three.", hi: "रंग गिनो — मंजूषा पारंपरिक रूप से सिर्फ़ तीन रंग लेती है।" },
      { en: "The water is drawn as rows of waves with fish.", hi: "पानी को मछलियों वाली लहरों की पंक्तियों में बनाया गया है।" },
    ],
    sources: [wiki("Manjusha_Art", "Manjusha Art"), commons(PHOTOS.manjusha)],
    zone: "anga",
    artForm: "manjusha",
    tradition: true,
  },
  {
    id: "darbhanga-fort",
    gallery: "palaces",
    title: { en: "The gate of Darbhanga Fort", hi: "दरभंगा किले का द्वार" },
    when: { en: "Early 20th century", hi: "20वीं सदी की शुरुआत" },
    where: { en: "Rambagh, Darbhanga", hi: "रामबाग, दरभंगा" },
    district: "Darbhanga",
    media: PHOTOS["darbhanga-fort"],
    alt: { en: "A tall red-brick fort gateway with towers in Darbhanga", hi: "दरभंगा में मीनारों वाला ऊँचा लाल ईंट का किला-द्वार" },
    label: {
      en: "Red-brick walls around the 85-acre Rambagh palace campus, built by Maharaja Sir Kameshwar Singh of Darbhanga.",
      hi: "85 एकड़ के रामबाग महल परिसर के चारों ओर लाल ईंट की दीवारें, दरभंगा के महाराजा सर कामेश्वर सिंह ने बनवाईं।",
    },
    story: {
      en: "The Darbhanga Raj has been described as one of the greatest zamindari estates of British India. Its rulers built palaces, endowed universities and libraries, and supported Maithili learning. The fort, also called Raj Quila, enclosed the Rambagh palace. Today the gate is a city landmark.",
      hi: "दरभंगा राज ब्रिटिश भारत की सबसे बड़ी ज़मींदारी रियासतों में था। इसके शासकों ने महल बनवाए, विश्वविद्यालयों और पुस्तकालयों को दान दिया और मैथिली विद्या को संरक्षण दिया। राज किला कहलाने वाले इस किले के भीतर रामबाग महल था। आज यह द्वार शहर की पहचान है।",
    },
    kids: {
      en: "The fort walls are made of red brick and run for about a kilometre — try walking all the way round!",
      hi: "किले की दीवारें लाल ईंट की हैं और लगभग एक किलोमीटर लंबी हैं — कभी पूरा चक्कर लगाकर देखो!",
    },
    lookCloser: [
      { en: "Look at the battlements along the top of the walls.", hi: "दीवारों के ऊपर कंगूरे देखो।" },
    ],
    sources: [wiki("Darbhanga_Fort"), wiki("Raj_Darbhanga"), commons(PHOTOS["darbhanga-fort"])],
    era: "medieval-mithila",
    zone: "mithila",
  },
  {
    id: "rajnagar-palace",
    gallery: "palaces",
    title: { en: "Navlakha Palace ruins, Rajnagar", hi: "नवलखा महल के खंडहर, राजनगर" },
    when: { en: "Built late 19th–early 20th century · ruined 1934", hi: "19वीं सदी के अंत–20वीं सदी की शुरुआत · 1934 में ध्वस्त" },
    where: { en: "Rajnagar, Madhubani", hi: "राजनगर, मधुबनी" },
    district: "Madhubani",
    media: PHOTOS.rajnagar,
    alt: { en: "Roofless ruins of a large palace with arched openings, overgrown with plants", hi: "मेहराबदार खुले हिस्सों वाले बड़े महल के बिना छत के खंडहर, पौधों से घिरे" },
    label: {
      en: "Built by Maharaja Rameshwar Singh of Darbhanga, badly damaged in the 1934 earthquake and never rebuilt.",
      hi: "दरभंगा के महाराजा रामेश्वर सिंह ने बनवाया; 1934 के भूकंप में बुरी तरह क्षतिग्रस्त, फिर कभी नहीं बना।",
    },
    story: {
      en: "Rajnagar was planned as a palace town with temples and offices. After the earthquake it was left as it fell. The palace's family-deity room (gosain ghar) holds what is described as the oldest surviving Mithila wall painting — a link between this gallery and the paintings next door.",
      hi: "राजनगर को मंदिरों और दफ़्तरों वाले महल-नगर के रूप में बनाया गया था। भूकंप के बाद वह जैसा गिरा वैसा ही छोड़ दिया गया। महल के गोसाईं घर में वह चित्र है जिसे सबसे पुराना बचा हुआ मिथिला भित्ति-चित्र बताया जाता है — इस दीर्घा और बगल की चित्र-दीर्घा के बीच की कड़ी।",
    },
    kids: {
      en: "A palace without a roof! Plants now grow where kings once walked.",
      hi: "बिना छत का महल! जहाँ कभी राजा चलते थे, वहाँ अब पौधे उगते हैं।",
    },
    lookCloser: [
      { en: "Trees growing out of the walls show how long it has stood empty.", hi: "दीवारों से उगे पेड़ बताते हैं कि यह कितने समय से खाली है।" },
    ],
    sources: [wiki("Navlakha_Palace"), wiki("1934_Nepal–Bihar_earthquake", "1934 Nepal–Bihar earthquake"), commons(PHOTOS.rajnagar)],
    era: "earthquake-1934",
    zone: "mithila",
  },
  {
    id: "darbhanga-palace-1934",
    gallery: "palaces",
    title: { en: "Darbhanga Raj palace after the earthquake", hi: "भूकंप के बाद दरभंगा राज महल" },
    when: { en: "January 1934", hi: "जनवरी 1934" },
    where: { en: "Darbhanga", hi: "दरभंगा" },
    district: "Darbhanga",
    media: PHOTOS["darbhanga-palace-1934"],
    alt: { en: "Archival photograph of a large palace with collapsed sections and rubble in front", hi: "ढहे हिस्सों और सामने मलबे वाले बड़े महल की अभिलेखीय तस्वीर" },
    label: {
      en: "The old Raj palace, cracked and partly collapsed by the magnitude-8 earthquake of 15 January 1934.",
      hi: "15 जनवरी 1934 के 8 तीव्रता के भूकंप से दरका और आंशिक रूप से गिरा पुराना राज महल।",
    },
    story: {
      en: "The earthquake struck at about 2:13 pm. Across North Bihar towns were flattened and sand and water burst out of the ground. Even the strongest buildings in Darbhanga — the Raj palaces — were severely damaged. Photographs like this were circulated to raise relief funds.",
      hi: "भूकंप दोपहर लगभग 2:13 बजे आया। पूरे उत्तर बिहार में कस्बे ढह गए और ज़मीन से रेत और पानी फूट पड़ा। दरभंगा की सबसे मज़बूत इमारतें — राज महल — भी बुरी तरह क्षतिग्रस्त हुईं। ऐसी तस्वीरें राहत कोष जुटाने के लिए बाँटी गईं।",
    },
    kids: {
      en: "During a big earthquake, drop down, cover your head and hold on — that's what scientists teach today.",
      hi: "बड़े भूकंप में नीचे बैठो, सिर ढको और कुछ पकड़ लो — आज वैज्ञानिक यही सिखाते हैं।",
    },
    lookCloser: [
      { en: "Find the cracks running diagonally across the walls.", hi: "दीवारों पर तिरछी दरारें खोजो।" },
    ],
    sources: [wiki("1934_Nepal–Bihar_earthquake", "1934 Nepal–Bihar earthquake"), commons(PHOTOS["darbhanga-palace-1934"])],
    era: "earthquake-1934",
    zone: "mithila",
  },
  {
    id: "raj-hospital-1934",
    gallery: "palaces",
    title: { en: "The collapsed Raj Hospital", hi: "ढहा हुआ राज अस्पताल" },
    when: { en: "1934", hi: "1934" },
    where: { en: "Darbhanga", hi: "दरभंगा" },
    district: "Darbhanga",
    media: PHOTOS["raj-hospital-1934"],
    alt: { en: "Archival photograph of a hospital building reduced to rubble", hi: "मलबे में बदली अस्पताल की इमारत की अभिलेखीय तस्वीर" },
    label: {
      en: "The hospital — the place people would turn to after a disaster — was itself brought down.",
      hi: "अस्पताल — जहाँ आपदा के बाद लोग जाते — ख़ुद ढह गया।",
    },
    story: {
      en: "Losing hospitals made relief harder. Volunteers and the Bihar Central Relief Committee, formed on 17 January 1934, set up camps and kitchens. The lessons — strong public buildings and quick relief — still shape disaster planning in Bihar.",
      hi: "अस्पताल ढहने से राहत और कठिन हो गई। स्वयंसेवकों और 17 जनवरी 1934 को बनी बिहार केंद्रीय राहत समिति ने शिविर और रसोई लगाईं। मज़बूत सार्वजनिक इमारतें और तुरंत राहत — ये सबक आज भी बिहार की आपदा योजना को दिशा देते हैं।",
    },
    kids: {
      en: "After the earthquake, people from all over India sent help to Bihar.",
      hi: "भूकंप के बाद पूरे भारत से लोगों ने बिहार को मदद भेजी।",
    },
    lookCloser: [
      { en: "Look for people in the photo — they show how big the building was.", hi: "तस्वीर में लोग खोजो — उनसे इमारत का आकार समझ आता है।" },
    ],
    sources: [wiki("1934_Nepal–Bihar_earthquake", "1934 Nepal–Bihar earthquake"), commons(PHOTOS["raj-hospital-1934"])],
    era: "earthquake-1934",
    zone: "mithila",
  },
  {
    id: "gandhi-1934",
    gallery: "palaces",
    title: { en: "Gandhi tours the quake zone", hi: "भूकंप क्षेत्र में गांधी" },
    when: { en: "1934", hi: "1934" },
    where: { en: "Bihar", hi: "बिहार" },
    district: null,
    media: PHOTOS["gandhi-1934"],
    alt: { en: "Archival photograph of Gandhi with a crowd among earthquake ruins in Bihar", hi: "बिहार में भूकंप के खंडहरों के बीच भीड़ के साथ गांधी की अभिलेखीय तस्वीर" },
    label: {
      en: "Gandhi visited Bihar after the earthquake. His remark that it was a punishment for untouchability drew a public reply from Tagore.",
      hi: "भूकंप के बाद गांधी बिहार आए। उनकी इस टिप्पणी पर कि यह छुआछूत की सज़ा है, टैगोर ने सार्वजनिक जवाब दिया।",
    },
    story: {
      en: "The visit helped bring national attention and money to relief. It also sparked a famous debate: Tagore agreed with Gandhi about untouchability but objected to linking a natural disaster to sin. Museums keep both sides — the help and the argument.",
      hi: "इस यात्रा से राहत के लिए राष्ट्रीय ध्यान और धन मिला। इससे एक प्रसिद्ध बहस भी छिड़ी: टैगोर छुआछूत पर गांधी से सहमत थे पर प्राकृतिक आपदा को पाप से जोड़ने पर आपत्ति की। संग्रहालय दोनों पक्ष रखते हैं — मदद भी और बहस भी।",
    },
    kids: {
      en: "Earthquakes happen because huge rocks deep under the ground move — scientists can explain why.",
      hi: "भूकंप इसलिए आते हैं क्योंकि ज़मीन के बहुत नीचे बड़ी चट्टानें खिसकती हैं — वैज्ञानिक इसका कारण समझा सकते हैं।",
    },
    lookCloser: [
      { en: "Notice how many people gathered — news travelled fast even without phones.", hi: "देखो कितने लोग जुटे — फ़ोन के बिना भी ख़बर तेज़ी से फैली।" },
    ],
    sources: [wiki("1934_Nepal–Bihar_earthquake", "1934 Nepal–Bihar earthquake"), commons(PHOTOS["gandhi-1934"])],
    era: "earthquake-1934",
  },
  {
    id: "motihari-1906",
    gallery: "struggle",
    title: { en: "Motihari station, c. 1906", hi: "मोतिहारी स्टेशन, लगभग 1906" },
    when: { en: "c. 1906 (lantern slide)", hi: "लगभग 1906 (लालटेन स्लाइड)" },
    where: { en: "Motihari, East Champaran", hi: "मोतिहारी, पूर्वी चंपारण" },
    district: "East Champaran",
    media: PHOTOS["motihari-1906"],
    alt: { en: "Black-and-white lantern slide of a small railway station with a platform and trees", hi: "प्लेटफ़ॉर्म और पेड़ों वाले छोटे रेलवे स्टेशन की श्वेत-श्याम लालटेन स्लाइड" },
    label: {
      en: "The station roughly as it looked a decade before Gandhi came to Motihari in April 1917 to hear the indigo farmers.",
      hi: "स्टेशन लगभग वैसा जैसा वह अप्रैल 1917 में गांधी के नील किसानों की बात सुनने मोतिहारी आने से एक दशक पहले दिखता था।",
    },
    story: {
      en: "Under the tinkathia system, Champaran tenants were forced to grow indigo on 3 of every 20 parts of their land. Raj Kumar Shukla persuaded Gandhi to come. When the district magistrate ordered him to leave, Gandhi refused and was allowed to continue — the start of his first satyagraha in India.",
      hi: "तिनकठिया प्रथा में चंपारण के किसानों को अपनी ज़मीन के हर 20 हिस्सों में से 3 पर नील उगाने को मजबूर किया जाता था। राजकुमार शुक्ल ने गांधी को आने के लिए मनाया। ज़िलाधिकारी ने जाने का आदेश दिया तो गांधी ने मना कर दिया और उन्हें जाँच जारी रखने दी गई — भारत में उनके पहले सत्याग्रह की शुरुआत।",
    },
    kids: {
      en: "A farmer named Raj Kumar Shukla kept asking Gandhi to visit — and his persistence changed history.",
      hi: "राजकुमार शुक्ल नाम के किसान ने बार-बार गांधी से आने का अनुरोध किया — और उनकी लगन ने इतिहास बदल दिया।",
    },
    lookCloser: [
      { en: "This image was a glass lantern slide, projected onto a screen for audiences.", hi: "यह कांच की लालटेन स्लाइड थी, जिसे दर्शकों के लिए पर्दे पर दिखाया जाता था।" },
    ],
    sources: [wiki("Champaran_Satyagraha"), commons(PHOTOS["motihari-1906"])],
    era: "champaran-1917",
    zone: "bhojpur-champaran",
  },
  {
    id: "prasad-sinha-1917",
    gallery: "struggle",
    title: { en: "Rajendra Prasad and Anugrah Narayan Sinha, 1917", hi: "राजेंद्र प्रसाद और अनुग्रह नारायण सिन्हा, 1917" },
    when: { en: "1917", hi: "1917" },
    where: { en: "Champaran", hi: "चंपारण" },
    district: null,
    media: PHOTOS["prasad-sinha"],
    alt: { en: "Archival portrait of two young men in Indian dress, Rajendra Prasad and Anugrah Narayan Sinha", hi: "भारतीय पोशाक में दो युवकों — राजेंद्र प्रसाद और अनुग्रह नारायण सिन्हा — का अभिलेखीय चित्र" },
    label: {
      en: "Two young Bihari lawyers who joined Gandhi in Champaran to record farmers' statements. One became India's first President.",
      hi: "दो युवा बिहारी वकील जो किसानों के बयान दर्ज करने चंपारण में गांधी के साथ जुड़े। उनमें से एक भारत के पहले राष्ट्रपति बने।",
    },
    story: {
      en: "Gandhi's team took down thousands of farmers' statements. Rajendra Prasad later led the Constituent Assembly and became President of India; Anugrah Narayan Sinha became Bihar's first Deputy Chief Minister and Finance Minister. Champaran turned them from lawyers into national leaders.",
      hi: "गांधी की टीम ने हज़ारों किसानों के बयान लिखे। राजेंद्र प्रसाद आगे चलकर संविधान सभा के अध्यक्ष और भारत के राष्ट्रपति बने; अनुग्रह नारायण सिन्हा बिहार के पहले उपमुख्यमंत्री और वित्त मंत्री बने। चंपारण ने उन्हें वकील से राष्ट्रीय नेता बना दिया।",
    },
    kids: {
      en: "These two helped write down farmers' problems one by one — listening carefully was their superpower.",
      hi: "इन दोनों ने एक-एक किसान की समस्या लिखी — ध्यान से सुनना उनकी सबसे बड़ी ताक़त थी।",
    },
    lookCloser: [
      { en: "The photo was printed in a 1946 commemorative volume.", hi: "यह तस्वीर 1946 के एक अभिनंदन ग्रंथ में छपी थी।" },
    ],
    sources: [wiki("Champaran_Satyagraha"), wiki("Anugrah_Narayan_Sinha"), commons(PHOTOS["prasad-sinha"])],
    era: "champaran-1917",
  },
  {
    id: "bhitiharwa",
    gallery: "struggle",
    title: { en: "Bhitiharwa Ashram", hi: "भितिहरवा आश्रम" },
    when: { en: "Founded 1917", hi: "1917 में स्थापित" },
    where: { en: "Bhitiharwa, West Champaran", hi: "भितिहरवा, पश्चिमी चंपारण" },
    district: "West Champaran",
    media: PHOTOS.bhitiharwa,
    alt: { en: "A simple tiled-roof ashram building with a garden in West Champaran", hi: "पश्चिमी चंपारण में बगीचे के साथ खपरैल छत वाली सादी आश्रम इमारत" },
    label: {
      en: "Where Gandhi and Kasturba Gandhi opened a school for village children during the Champaran campaign.",
      hi: "जहाँ चंपारण अभियान के दौरान गांधी और कस्तूरबा गांधी ने गाँव के बच्चों के लिए पाठशाला खोली।",
    },
    story: {
      en: "Gandhi believed the farmers' problems went beyond indigo, so volunteers opened schools and worked on health and cleanliness. Bhitiharwa is one of those schools, now a memorial and museum near the Nepal border.",
      hi: "गांधी मानते थे कि किसानों की समस्या नील से आगे है, इसलिए स्वयंसेवकों ने पाठशालाएँ खोलीं और स्वास्थ्य व स्वच्छता पर काम किया। भितिहरवा उन्हीं पाठशालाओं में से एक है — अब नेपाल सीमा के पास एक स्मारक और संग्रहालय।",
    },
    kids: {
      en: "Kasturba Gandhi taught children here more than 100 years ago.",
      hi: "कस्तूरबा गांधी ने 100 साल से भी पहले यहाँ बच्चों को पढ़ाया।",
    },
    lookCloser: [
      { en: "Notice the simple materials — tiles, wood and mud.", hi: "सादी सामग्री देखो — खपरैल, लकड़ी और मिट्टी।" },
    ],
    sources: [wiki("Champaran_Satyagraha"), commons(PHOTOS.bhitiharwa)],
    era: "champaran-1917",
    zone: "bhojpur-champaran",
  },
  {
    id: "khudiram-bose",
    gallery: "struggle",
    title: { en: "Khudiram Bose", hi: "खुदीराम बोस" },
    when: { en: "Photo: before 1908", hi: "फ़ोटो: 1908 से पहले" },
    where: { en: "Muzaffarpur, 1908", hi: "मुज़फ़्फ़रपुर, 1908" },
    district: "Muzaffarpur",
    media: PHOTOS.khudiram,
    alt: { en: "Archival portrait of the teenage revolutionary Khudiram Bose", hi: "किशोर क्रांतिकारी खुदीराम बोस का अभिलेखीय चित्र" },
    label: {
      en: "Executed in Muzaffarpur on 11 August 1908, aged 18, after the bombing aimed at Magistrate Kingsford.",
      hi: "मजिस्ट्रेट किंग्सफ़ोर्ड को निशाना बनाकर फेंके गए बम के बाद 11 अगस्त 1908 को 18 वर्ष की आयु में मुज़फ़्फ़रपुर में फाँसी।",
    },
    story: {
      en: "On 30 April 1908 Khudiram Bose and Prafulla Chaki threw a bomb at a carriage in Muzaffarpur they believed carried Kingsford. He was in another carriage; two British women were killed. Chaki died before arrest and Bose was hanged. Muzaffarpur remembers him as one of the youngest martyrs of the freedom struggle — and the story is also one of innocent lives lost.",
      hi: "30 अप्रैल 1908 को खुदीराम बोस और प्रफुल्ल चाकी ने मुज़फ़्फ़रपुर में एक बग्घी पर बम फेंका, जिसमें उन्हें किंग्सफ़ोर्ड के होने का भरोसा था। वह दूसरी बग्घी में था; दो ब्रिटिश महिलाएँ मारी गईं। चाकी गिरफ़्तारी से पहले मारे गए और बोस को फाँसी हुई। मुज़फ़्फ़रपुर उन्हें स्वतंत्रता संग्राम के सबसे युवा शहीदों में याद करता है — और यह कहानी निर्दोष जानें जाने की भी है।",
    },
    kids: {
      en: "Khudiram was only 18. The Muzaffarpur jail where he died is now named after him.",
      hi: "खुदीराम सिर्फ़ 18 साल के थे। मुज़फ़्फ़रपुर की जिस जेल में उनकी मृत्यु हुई, उसका नाम अब उन्हीं पर है।",
    },
    lookCloser: [
      { en: "This portrait was taken before 1908 — about 120 years ago.", hi: "यह चित्र 1908 से पहले का है — लगभग 120 साल पुराना।" },
    ],
    sources: [wiki("Khudiram_Bose"), commons(PHOTOS.khudiram)],
    era: "freedom",
    zone: "tirhut",
  },
  {
    id: "kosi-before",
    gallery: "rivers",
    title: { en: "The Kosi from space — 8 August 2008", hi: "अंतरिक्ष से कोसी — 8 अगस्त 2008" },
    when: { en: "8 August 2008", hi: "8 अगस्त 2008" },
    where: { en: "Kosi basin, Nepal–Bihar", hi: "कोसी बेसिन, नेपाल–बिहार" },
    district: null,
    media: PHOTOS["kosi-2008"],
    alt: { en: "Satellite image of the braided Kosi river curving westward out of Nepal into Bihar", hi: "नेपाल से बिहार में पश्चिम की ओर मुड़ती गुंथी हुई कोसी नदी की उपग्रह तस्वीर" },
    label: {
      en: "Ten days before the breach: the Kosi's braided channels curve west in a “C” between its embankments.",
      hi: "दरार से दस दिन पहले: कोसी की गुंथी धाराएँ तटबंधों के बीच “C” आकार में पश्चिम की ओर मुड़ती हैं।",
    },
    story: {
      en: "The Kosi carries huge amounts of silt from the Himalaya and has shifted its channels by more than 120 km over the last 250 years. Embankments built from the 1950s were meant to stop its westward march. Compare this image with the next one.",
      hi: "कोसी हिमालय से भारी मात्रा में गाद लाती है और पिछले 250 वर्षों में 120 किमी से ज़्यादा खिसकी है। 1950 के दशक से बने तटबंधों का उद्देश्य उसका पश्चिम की ओर खिसकना रोकना था। इस तस्वीर की तुलना अगली तस्वीर से करो।",
    },
    kids: {
      en: "From space, the river looks like plaited hair — that's what “braided” means.",
      hi: "अंतरिक्ष से नदी गुंथी हुई चोटी जैसी दिखती है — इसीलिए उसे “गुंथी” धारा कहते हैं।",
    },
    lookCloser: [
      { en: "Find the C-shaped curve of the river.", hi: "नदी का C-आकार का मोड़ खोजो।" },
    ],
    sources: [wiki("Kosi_River", "Kosi River"), commons(PHOTOS["kosi-2008"])],
    era: "kosi",
    zone: "kosi-seemanchal",
  },
  {
    id: "kosi-after",
    gallery: "rivers",
    title: { en: "The Kosi from space — 24 August 2008", hi: "अंतरिक्ष से कोसी — 24 अगस्त 2008" },
    when: { en: "24 August 2008", hi: "24 अगस्त 2008" },
    where: { en: "Breach at Kusaha, Nepal · flooding in Supaul, Saharsa, Madhepura, Araria, Purnia", hi: "कुसहा, नेपाल में दरार · सुपौल, सहरसा, मधेपुरा, अररिया, पूर्णिया में बाढ़" },
    district: "Supaul",
    media: PHOTOS["kosi-2008-after"],
    alt: { en: "Satellite image showing the Kosi cutting a new, kilometres-wide flooded channel due south", hi: "उपग्रह तस्वीर जिसमें कोसी दक्षिण की ओर कई किलोमीटर चौड़ी नई बाढ़-धारा बनाती दिखती है" },
    label: {
      en: "After the embankment broke at Kusaha on 18 August, the river cut due south into land that had not flooded for decades.",
      hi: "18 अगस्त को कुसहा में तटबंध टूटने के बाद नदी सीधे दक्षिण की ओर उस ज़मीन में घुसी जहाँ दशकों से बाढ़ नहीं आई थी।",
    },
    story: {
      en: "The flood affected over 2.3 million people in North Bihar. Families who had never seen the Kosi at their door lost homes and harvests. Seen side by side, the two satellite pictures show why embankment maintenance is a matter of life.",
      hi: "इस बाढ़ से उत्तर बिहार में 23 लाख से अधिक लोग प्रभावित हुए। जिन परिवारों ने कभी कोसी को अपने दरवाज़े पर नहीं देखा था, उनके घर और फ़सल बह गए। दोनों उपग्रह तस्वीरें साथ देखने पर समझ आता है कि तटबंध की देखभाल जीवन का प्रश्न क्यों है।",
    },
    kids: {
      en: "Spot the difference! The river made a brand-new path in just a few days.",
      hi: "अंतर पहचानो! नदी ने कुछ ही दिनों में बिल्कुल नया रास्ता बना लिया।",
    },
    lookCloser: [
      { en: "The new flooded channel runs straight down, away from the old curve.", hi: "नई बाढ़-धारा पुराने मोड़ से हटकर सीधी नीचे जाती है।" },
    ],
    sources: [wiki("2008_Bihar_flood"), commons(PHOTOS["kosi-2008-after"])],
    era: "kosi",
    zone: "kosi-seemanchal",
  },
  {
    id: "kanwar-lake",
    gallery: "rivers",
    title: { en: "Kanwar Lake — Bihar's first Ramsar site", hi: "कावर झील — बिहार का पहला रामसर स्थल" },
    when: { en: "Ramsar site since November 2020", hi: "नवंबर 2020 से रामसर स्थल" },
    where: { en: "Begusarai", hi: "बेगूसराय" },
    district: "Begusarai",
    media: PHOTOS.kanwar,
    alt: { en: "Calm wetland with boats and water plants at Kanwar Lake, Begusarai", hi: "बेगूसराय की कावर झील में नावों और जलीय पौधों वाली शांत आर्द्रभूमि" },
    label: {
      en: "A floodplain wetland that fills to about 1.5 m in the monsoon and hosts migratory birds in winter.",
      hi: "बाढ़ के मैदान की आर्द्रभूमि जो मानसून में लगभग 1.5 मीटर भर जाती है और सर्दियों में प्रवासी पक्षियों का घर बनती है।",
    },
    story: {
      en: "Kanwar is one of 18 wetlands in a floodplain complex north of the Ganga. The same floods that destroy also recharge these lakes, which feed fish, birds and farms. In 2020 it became Bihar's first wetland of international importance under the Ramsar Convention.",
      hi: "कावर गंगा के उत्तर में बाढ़-मैदान की 18 आर्द्रभूमियों में से एक है। जो बाढ़ तबाही लाती है वही इन झीलों को भरती भी है, जो मछलियों, पक्षियों और खेतों को पोषण देती हैं। 2020 में यह रामसर संधि के तहत बिहार की पहली अंतरराष्ट्रीय महत्व की आर्द्रभूमि बनी।",
    },
    kids: {
      en: "In winter, birds fly thousands of kilometres from cold countries to spend the season here!",
      hi: "सर्दियों में पक्षी ठंडे देशों से हज़ारों किलोमीटर उड़कर यहाँ मौसम बिताने आते हैं!",
    },
    lookCloser: [
      { en: "Find the small boats used by fishers.", hi: "मछुआरों की छोटी नावें खोजो।" },
    ],
    sources: [wiki("Kanwar_Taal", "Kanwar Lake Bird Sanctuary"), commons(PHOTOS.kanwar)],
    zone: "tirhut",
  },
];

export const MUSEUM_TRAILS: MuseumTrail[] = [
  {
    id: "ashoka-road",
    emoji: "🛣️",
    name: { en: "Ashoka's road north", hi: "अशोक का उत्तरी मार्ग" },
    blurb: { en: "Follow the pillars from Vaishali to the Nepal border.", hi: "वैशाली से नेपाल सीमा तक स्तंभों के साथ चलो।" },
    stops: [
      { exhibit: "vaishali-pillar", note: { en: "Start at the lion of Kolhua", hi: "कोल्हुआ के सिंह से शुरुआत" } },
      { exhibit: "kesariya-stupa", note: { en: "Where the alms bowl was given", hi: "जहाँ भिक्षापात्र दिया गया" } },
      { exhibit: "lauriya-pillar", note: { en: "The pillar that still has its lion", hi: "वह स्तंभ जिसका सिंह आज भी है" } },
      { exhibit: "rampurva-bull", note: { en: "End at the bull that went to Delhi", hi: "दिल्ली गए वृषभ पर समापन" } },
    ],
  },
  {
    id: "champaran-1917",
    emoji: "🌿",
    name: { en: "Champaran 1917", hi: "चंपारण 1917" },
    blurb: { en: "From the station where Gandhi arrived to the school he opened.", hi: "उस स्टेशन से जहाँ गांधी उतरे, उस पाठशाला तक जो उन्होंने खोली।" },
    stops: [
      { exhibit: "motihari-1906", note: { en: "Arrival at Motihari", hi: "मोतिहारी आगमन" } },
      { exhibit: "prasad-sinha-1917", note: { en: "The young lawyers", hi: "युवा वकील" } },
      { exhibit: "bhitiharwa", note: { en: "The village school", hi: "गाँव की पाठशाला" } },
    ],
  },
  {
    id: "quake-1934",
    emoji: "🏚️",
    name: { en: "15 January 1934", hi: "15 जनवरी 1934" },
    blurb: { en: "Palaces, a hospital and a debate — one afternoon that changed Mithila.", hi: "महल, एक अस्पताल और एक बहस — वह दोपहर जिसने मिथिला बदल दी।" },
    stops: [
      { exhibit: "darbhanga-palace-1934", note: { en: "The palace cracks", hi: "महल में दरारें" } },
      { exhibit: "raj-hospital-1934", note: { en: "The hospital falls", hi: "अस्पताल ढहता है" } },
      { exhibit: "rajnagar-palace", note: { en: "Never rebuilt", hi: "फिर कभी नहीं बना" } },
      { exhibit: "gandhi-1934", note: { en: "Relief and argument", hi: "राहत और बहस" } },
      { exhibit: "madhubani-tiger", note: { en: "Broken walls reveal paintings", hi: "टूटी दीवारों में दिखे चित्र" } },
    ],
  },
];

export const MEDIA_KIND_LABEL: Record<MediaKind, Bi> = {
  photo: { en: "Photo", hi: "फ़ोटो" },
  archival: { en: "Archival photo", hi: "अभिलेखीय फ़ोटो" },
  satellite: { en: "Satellite image", hi: "उपग्रह चित्र" },
};

export const MUSEUM_UI = {
  kicker: { en: "Heritage · Museum wing", hi: "धरोहर · संग्रहालय खंड" },
  title: { en: "Sangrahalaya — the North Bihar museum", hi: "संग्रहालय — उत्तर बिहार का" },
  lead: {
    en: "Five galleries of real objects and places — pillars, manuscripts, paintings, palaces, archival photographs and the Kosi seen from space. Every picture is credited; every label is sourced.",
    hi: "असली वस्तुओं और स्थानों की पाँच दीर्घाएँ — स्तंभ, पांडुलिपियाँ, चित्र, महल, अभिलेखीय तस्वीरें और अंतरिक्ष से दिखी कोसी। हर तस्वीर का श्रेय दिया गया है; हर लेबल का स्रोत है।",
  },
  galleries: { en: "Galleries", hi: "दीर्घाएँ" },
  gallery: { en: "Gallery", hi: "दीर्घा" },
  enterGallery: { en: "Enter gallery", hi: "दीर्घा में जाएँ" },
  exhibits: { en: "exhibits", hi: "प्रदर्श" },
  trails: { en: "Guided trails", hi: "निर्देशित यात्राएँ" },
  trailsLead: { en: "Walk through the galleries in story order.", hi: "कहानी के क्रम में दीर्घाओं से गुज़रें।" },
  lookCloser: { en: "Look closer", hi: "ध्यान से देखें" },
  forKids: { en: "For young visitors", hi: "नन्हे दर्शकों के लिए" },
  sources: { en: "Sources", hi: "स्रोत" },
  credit: { en: "Credit", hi: "श्रेय" },
  tradition: { en: "Tradition", hi: "परंपरा" },
  traditionNote: { en: "Part of this label follows tradition rather than firm historical record.", hi: "इस लेबल का कुछ हिस्सा पक्के ऐतिहासिक प्रमाण के बजाय परंपरा पर आधारित है।" },
  related: { en: "Continue in the Heritage hub", hi: "धरोहर केंद्र में आगे" },
  inHistory: { en: "History", hi: "इतिहास" },
  inCulture: { en: "Culture", hi: "संस्कृति" },
  artForm: { en: "Art form", hi: "कला" },
  yourDistrict: { en: "From your district", hi: "आपके ज़िले से" },
  allGalleries: { en: "All galleries", hi: "सभी दीर्घाएँ" },
  seeInMuseum: { en: "See it in the Museum", hi: "संग्रहालय में देखें" },
  prevGallery: { en: "Previous gallery", hi: "पिछली दीर्घा" },
  nextGallery: { en: "Next gallery", hi: "अगली दीर्घा" },
  photoNote: {
    en: "Exhibit pictures are real photographs and satellite images from Wikimedia Commons, used under their stated licences. The hall illustration at the top is AI-generated and labelled.",
    hi: "प्रदर्शों की तस्वीरें विकिमीडिया कॉमन्स की असली फ़ोटो और उपग्रह चित्र हैं, उनके बताए लाइसेंस के तहत। ऊपर का कक्ष-चित्र AI से बना है और चिह्नित है।",
  },
  removedNote: {
    en: "We retired earlier exhibits whose claims we could not verify.",
    hi: "जिन पुराने प्रदर्शों के दावे हम सत्यापित नहीं कर सके, उन्हें हटा दिया गया है।",
  },
} as const;

export function getGallery(id: string): MuseumGallery | undefined {
  return MUSEUM_GALLERIES.find((g) => g.id === id);
}

export function getExhibit(id: string): MuseumExhibit | undefined {
  return MUSEUM_EXHIBITS.find((e) => e.id === id);
}

export function exhibitsInGallery(id: MuseumGalleryId): MuseumExhibit[] {
  return MUSEUM_EXHIBITS.filter((e) => e.gallery === id);
}

export function exhibitsForEra(id: HistoryEraId): MuseumExhibit[] {
  return MUSEUM_EXHIBITS.filter((e) => e.era === id);
}

export function exhibitsForArtForm(id: ArtFormId): MuseumExhibit[] {
  return MUSEUM_EXHIBITS.filter((e) => e.artForm === id);
}

export function exhibitsForZone(id: CultureZoneId): MuseumExhibit[] {
  return MUSEUM_EXHIBITS.filter((e) => e.zone === id);
}

export function exhibitsForDistrict(district: string | null): MuseumExhibit[] {
  if (!district) return [];
  return MUSEUM_EXHIBITS.filter((e) => e.district === district);
}
