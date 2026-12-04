/**
 * Sanskriti Atlas — North Bihar's culture organised as five living zones.
 * Every image under /public/culture is an AI illustration and must be shown with the AI label.
 * Facts carry a source; keep claims to what the cited source supports.
 */
import type { RegionThemeId } from "@/lib/geo";

export type Bi = { en: string; hi: string };

export type CultureZoneId = "mithila" | "tirhut" | "bhojpur-champaran" | "kosi-seemanchal" | "anga";
export type ArtFormId = "madhubani" | "sikki" | "sujni" | "manjusha" | "tikuli";

export interface CultureImage {
  src: string;
  width: number;
  height: number;
  alt: Bi;
}

export interface SourcedFact {
  text: Bi;
  source: string;
  url?: string;
}

export interface Chapter {
  id: string;
  kicker: Bi;
  title: Bi;
  body: Bi;
  kids: Bi;
  image?: CultureImage;
  fact?: SourcedFact;
}

export interface CultureZone {
  id: CultureZoneId;
  name: Bi;
  tagline: Bi;
  theme: RegionThemeId;
  districts: string[];
  languages: string[];
  hero: CultureImage;
  chapters: Chapter[];
  artForms: ArtFormId[];
  phrase: { language: string; text: string; meaning: Bi };
}

export interface Motif {
  id: string;
  name: Bi;
  meaning: Bi;
  /** Hotspot centre as a percentage of the image box */
  x: number;
  y: number;
}

export interface ArtForm {
  id: ArtFormId;
  name: Bi;
  origin: Bi;
  zone: CultureZoneId | null;
  recognition?: SourcedFact;
  image: CultureImage;
  summary: Bi;
  materials: Bi[];
  steps: Bi[];
  motifs: Motif[];
  learnMore: { label: string; url?: string }[];
  note?: Bi;
}

export interface Festival {
  id: string;
  name: Bi;
  /** Gregorian months (1–12) the festival usually falls in; lunar dates move year to year */
  months: number[];
  when: Bi;
  zone: CultureZoneId | "all";
  summary: Bi;
}

export interface Dish {
  id: string;
  name: Bi;
  zone: CultureZoneId;
  story: Bi;
}

export interface VoiceForm {
  id: string;
  name: Bi;
  zone: CultureZoneId | "all";
  desc: Bi;
}

const img = (name: string, alt: Bi, square = false): CultureImage => ({
  src: `/culture/${name}.webp`,
  width: square ? 960 : 1280,
  height: square ? 960 : 853,
  alt,
});

export const ATLAS_HERO = img("atlas-hero", {
  en: "Folk-art style illustrated map of North Bihar's rivers, villages, makhana ponds and litchi orchards",
  hi: "उत्तर बिहार की नदियों, गाँवों, मखाना तालाबों और लीची बागानों का लोक-कला शैली का चित्र-नक्शा",
});

export const CULTURE_IMAGES = {
  chhath: img("festival-chhath", {
    en: "Devotees standing in a river at dawn offering arghya during Chhath",
    hi: "छठ में भोर के समय नदी में खड़े होकर अर्घ्य देते व्रती",
  }),
  samaChakeva: img("festival-sama-chakeva", {
    en: "Painted clay Sama-Chakeva figurines in a bamboo basket with lamps",
    hi: "बाँस की डलिया में दीयों के साथ रंगी हुई सामा-चकेवा की मिट्टी की मूर्तियाँ",
  }),
  thali: img("food-thali", {
    en: "North Bihar platter: litti-chokha, dahi-chura, makhana kheer, thekua and fish curry",
    hi: "उत्तर बिहार की थाली: लिट्टी-चोखा, दही-चूड़ा, मखाना खीर, ठेकुआ और माछ",
  }),
  music: img("music-folk", {
    en: "Women singing folk songs in a Mithila courtyard with dholak and harmonium",
    hi: "मिथिला के आँगन में ढोलक-हारमोनियम के साथ लोकगीत गाती महिलाएँ",
  }),
};

export const CULTURE_ZONES: CultureZone[] = [
  {
    id: "mithila",
    name: { en: "Mithila", hi: "मिथिला" },
    tagline: {
      en: "Kohbar walls, Vidyapati's songs, clay birds of Sama-Chakeva and the makhana pond.",
      hi: "कोहबर की दीवारें, विद्यापति के गीत, सामा-चकेवा की मिट्टी की चिड़ियाँ और मखाने का पोखर।",
    },
    theme: "mithila",
    districts: ["Darbhanga", "Madhubani", "Samastipur", "Sitamarhi", "Sheohar"],
    languages: ["Maithili", "Hindi"],
    hero: img("zone-mithila", {
      en: "Two women painting a kohbar mural on a mud wall in a Mithila courtyard",
      hi: "मिथिला के आँगन में मिट्टी की दीवार पर कोहबर चित्र बनाती दो महिलाएँ",
    }),
    artForms: ["madhubani", "sikki"],
    phrase: { language: "Maithili", text: "अहाँ केहन छी?", meaning: { en: "How are you?", hi: "आप कैसे हैं?" } },
    chapters: [
      {
        id: "walls",
        kicker: { en: "Chapter 1 · Walls that speak", hi: "अध्याय 1 · बोलती दीवारें" },
        title: { en: "The kohbar room", hi: "कोहबर घर" },
        body: {
          en: "Mithila painting began on freshly plastered mud walls, painted by women for weddings and festivals. The kohbar — the wedding chamber — carries lotus, bamboo, fish and the sun: symbols of fertility, lineage and long life. After the 1934 earthquake exposed painted interiors, the style was documented and in the 1960s moved onto paper, reaching galleries worldwide.",
          hi: "मिथिला चित्रकला नई लिपी मिट्टी की दीवारों पर शुरू हुई, जिसे महिलाएँ विवाह और त्योहारों पर बनाती थीं। कोहबर — विवाह का कमरा — कमल, बाँस, मछली और सूर्य से सजता है: उर्वरता, वंश और दीर्घायु के प्रतीक। 1934 के भूकंप के बाद यह शैली दर्ज हुई और 1960 के दशक में कागज़ पर आकर दुनिया की दीर्घाओं तक पहुँची।",
        },
        kids: {
          en: "In Mithila, grandmothers paint walls for weddings! Fish mean happiness and bamboo means a big family.",
          hi: "मिथिला में दादी-नानी शादी पर दीवारें रंगती हैं! मछली मतलब खुशी, बाँस मतलब बड़ा परिवार।",
        },
        fact: {
          text: { en: "Madhubani painting is a registered Geographical Indication of Bihar (2007).", hi: "मधुबनी चित्रकला बिहार का पंजीकृत भौगोलिक संकेत (जीआई) है (2007)।" },
          source: "GI Registry, Govt of India",
          url: "https://ipindia.gov.in/registered-gls.htm",
        },
      },
      {
        id: "vidyapati",
        kicker: { en: "Chapter 2 · The poet", hi: "अध्याय 2 · कवि" },
        title: { en: "Vidyapati and the Maithili song", hi: "विद्यापति और मैथिली गीत" },
        body: {
          en: "Vidyapati (c. 14th–15th century) wrote love lyrics and devotional songs in Maithili rather than Sanskrit, and they are still sung at weddings and festivals across Mithila. Maithili was added to the Eighth Schedule of India's Constitution in 2003.",
          hi: "विद्यापति (लगभग 14वीं–15वीं सदी) ने संस्कृत की जगह मैथिली में प्रेम और भक्ति गीत लिखे, जो आज भी मिथिला भर में विवाह और पर्व पर गाए जाते हैं। 2003 में मैथिली को संविधान की आठवीं अनुसूची में शामिल किया गया।",
        },
        kids: {
          en: "A poet called Vidyapati wrote songs so long ago — and people still sing them at weddings today!",
          hi: "विद्यापति नाम के कवि ने बहुत पहले गीत लिखे — लोग आज भी शादी में उन्हें गाते हैं!",
        },
        fact: {
          text: { en: "Maithili is one of India's 22 scheduled languages (92nd Amendment, 2003).", hi: "मैथिली भारत की 22 अनुसूचित भाषाओं में है (92वाँ संशोधन, 2003)।" },
          source: "Constitution of India, Eighth Schedule",
        },
      },
      {
        id: "sama",
        kicker: { en: "Chapter 3 · Winter birds", hi: "अध्याय 3 · जाड़े की चिड़ियाँ" },
        title: { en: "Sama-Chakeva", hi: "सामा-चकेवा" },
        body: {
          en: "In the month of Kartik, as migratory birds arrive, sisters shape clay birds and figures, paint them, and sing to them each evening for the well-being of their brothers. On the full moon the figures are set afloat or placed in the fields — a festival that is part folk tale, part farewell to the birds.",
          hi: "कार्तिक में जब प्रवासी पक्षी आते हैं, बहनें मिट्टी की चिड़ियाँ और आकृतियाँ बनाकर रंगती हैं और भाइयों की मंगलकामना में हर शाम गीत गाती हैं। पूर्णिमा पर इनका विसर्जन खेतों या पानी में होता है — लोककथा भी और पक्षियों की विदाई भी।",
        },
        kids: {
          en: "Sisters make little clay birds and sing to them every evening. Would you paint yours red or yellow?",
          hi: "बहनें मिट्टी की छोटी चिड़ियाँ बनाकर हर शाम गीत गाती हैं। तुम अपनी चिड़िया लाल रंगोगे या पीली?",
        },
        image: CULTURE_IMAGES.samaChakeva,
      },
      {
        id: "makhana",
        kicker: { en: "Chapter 4 · The pond", hi: "अध्याय 4 · पोखर" },
        title: { en: "Machh, paan, makhan", hi: "माछ, पान, मखान" },
        body: {
          en: "An old saying names Mithila by three things: fish, betel and makhana. Makhana — fox nut — is gathered by divers from the bed of shallow ponds, then roasted and popped by hand. It is hard, skilled work, mostly by the Sahni (Mallah) community.",
          hi: "पुरानी कहावत मिथिला को तीन चीज़ों से पहचानती है: माछ, पान और मखान। मखाना पोखर की तलहटी से गोताखोर निकालते हैं, फिर हाथ से भूनकर फोड़ा जाता है। यह कठिन, हुनर वाला काम है, जिसे ज़्यादातर सहनी (मल्लाह) समुदाय करता है।",
        },
        kids: {
          en: "Makhana grows under water! Divers pick the seeds and then they are roasted till they pop — like popcorn.",
          hi: "मखाना पानी के नीचे उगता है! गोताखोर बीज निकालते हैं, फिर भूनने पर ये पॉपकॉर्न जैसे फूटते हैं।",
        },
        fact: {
          text: { en: "'Mithila Makhana' received a GI tag in 2022; Bihar grows the large majority of India's makhana.", hi: "'मिथिला मखाना' को 2022 में जीआई टैग मिला; भारत का अधिकांश मखाना बिहार में होता है।" },
          source: "GI Registry; ICAR National Research Centre for Makhana, Darbhanga",
        },
      },
    ],
  },
  {
    id: "tirhut",
    name: { en: "Tirhut–Vajji", hi: "तिरहुत–वज्जि" },
    tagline: {
      en: "Vaishali's ancient republic, Sujni quilts and the Shahi litchi.",
      hi: "वैशाली का प्राचीन गणराज्य, सुजनी कढ़ाई और शाही लीची।",
    },
    theme: "tirhut",
    districts: ["Muzaffarpur", "Vaishali"],
    languages: ["Bajjika", "Hindi"],
    hero: img("zone-tirhut", {
      en: "Farmers harvesting red litchi clusters in a Muzaffarpur orchard",
      hi: "मुज़फ्फरपुर के बागान में लाल लीची के गुच्छे तोड़ते किसान",
    }),
    artForms: ["sujni"],
    phrase: { language: "Bajjika", text: "का हाल-चाल हई?", meaning: { en: "How are things?", hi: "क्या हाल-चाल है?" } },
    chapters: [
      {
        id: "republic",
        kicker: { en: "Chapter 1 · Assembly", hi: "अध्याय 1 · सभा" },
        title: { en: "The Vajji sangha", hi: "वज्जि संघ" },
        body: {
          en: "Around the 6th century BCE, the Licchavis and their allies in the Vajji confederacy governed from Vaishali through an assembly — one of the earliest recorded republics. Vaishali is also revered as the birthplace of Mahavira and a place the Buddha visited often; Ashoka's lion pillar still stands at Kolhua.",
          hi: "लगभग ईसा पूर्व छठी सदी में लिच्छवि और वज्जि संघ के साथी वैशाली से सभा के ज़रिए शासन करते थे — सबसे पुराने दर्ज गणराज्यों में से एक। वैशाली महावीर की जन्मभूमि और बुद्ध का प्रिय स्थान भी है; कोल्हुआ में अशोक का सिंह स्तंभ आज भी खड़ा है।",
        },
        kids: {
          en: "Long, long ago people in Vaishali chose their leaders together in a big meeting — like a class vote!",
          hi: "बहुत पहले वैशाली के लोग एक बड़ी सभा में मिलकर फ़ैसले करते थे — जैसे कक्षा में वोटिंग!",
        },
        fact: {
          text: { en: "The Ashokan pillar at Kolhua, Vaishali, is a monument protected by the Archaeological Survey of India.", hi: "वैशाली के कोल्हुआ में अशोक स्तंभ भारतीय पुरातत्व सर्वेक्षण द्वारा संरक्षित स्मारक है।" },
          source: "Archaeological Survey of India, Patna Circle",
        },
      },
      {
        id: "sujni",
        kicker: { en: "Chapter 2 · Stitched stories", hi: "अध्याय 2 · टाँकों में कहानियाँ" },
        title: { en: "Sujni of Bhusura", hi: "भुसुरा की सुजनी" },
        body: {
          en: "Sujni began as layered old saris quilted for a newborn. Women in villages such as Bhusura in Muzaffarpur now stitch whole narratives — village life, women's rights, health messages — in fine running stitch, and sell them through self-help groups.",
          hi: "सुजनी पुरानी साड़ियों की परतों को सिलकर नवजात के लिए बनती थी। मुज़फ्फरपुर के भुसुरा जैसे गाँवों की महिलाएँ अब बारीक कच्चे टाँके से पूरी कहानियाँ — गाँव का जीवन, महिला अधिकार, स्वास्थ्य संदेश — कढ़ती हैं और स्वयं सहायता समूहों से बेचती हैं।",
        },
        kids: {
          en: "Sujni is a quilt with a story sewn on it. What story would you sew?",
          hi: "सुजनी एक कथरी है जिस पर कहानी सिली होती है। तुम कौन-सी कहानी सिलोगे?",
        },
        image: img("art-sujni", { en: "Sujni quilt with running-stitch village scenes", hi: "कच्चे टाँके से गाँव के दृश्यों वाली सुजनी" }),
        fact: {
          text: { en: "Sujini embroidery work of Bihar is a registered GI.", hi: "बिहार की सुजनी कढ़ाई पंजीकृत जीआई है।" },
          source: "GI Registry, Govt of India",
        },
      },
      {
        id: "litchi",
        kicker: { en: "Chapter 3 · Summer's jewel", hi: "अध्याय 3 · गर्मी का रत्न" },
        title: { en: "Shahi litchi", hi: "शाही लीची" },
        body: {
          en: "For a few weeks in May and June, Muzaffarpur's orchards turn red. The Shahi variety is prized for its aroma and small seed, and is flown to cities across India within days of picking.",
          hi: "मई-जून के कुछ हफ़्तों में मुज़फ्फरपुर के बागान लाल हो उठते हैं। शाही किस्म अपनी ख़ुशबू और छोटे बीज के लिए मशहूर है, और तोड़ने के कुछ दिनों में देश भर के शहरों तक पहुँचती है।",
        },
        kids: {
          en: "Litchi season is short — only a few weeks! Peel the red shell and the fruit inside is white and sweet.",
          hi: "लीची का मौसम छोटा होता है — बस कुछ हफ़्ते! लाल छिलका उतारो, अंदर सफ़ेद मीठा फल।",
        },
        fact: {
          text: { en: "'Shahi Litchi' of Bihar received a GI tag in 2018; Bihar is India's leading litchi-producing state.", hi: "बिहार की 'शाही लीची' को 2018 में जीआई टैग मिला; बिहार देश का प्रमुख लीची उत्पादक राज्य है।" },
          source: "GI Registry; National Research Centre on Litchi, Muzaffarpur",
        },
      },
    ],
  },
  {
    id: "bhojpur-champaran",
    name: { en: "Bhojpur–Champaran", hi: "भोजपुर–चंपारण" },
    tagline: {
      en: "Bidesiya theatre, the Sonepur fair, the Satyagraha and Tharu villages by the forest.",
      hi: "बिदेसिया नाटक, सोनपुर मेला, सत्याग्रह और जंगल किनारे थारू गाँव।",
    },
    theme: "bhojpur-champaran",
    districts: ["Saran", "Siwan", "Gopalganj", "East Champaran", "West Champaran"],
    languages: ["Bhojpuri", "Hindi", "Tharu"],
    hero: img("zone-bhojpur-champaran", {
      en: "Night-time Bhojpuri folk theatre on a bamboo stage watched by villagers",
      hi: "बाँस के मंच पर रात में भोजपुरी लोकनाटक देखते ग्रामीण",
    }),
    artForms: [],
    phrase: { language: "Bhojpuri", text: "रउआ कइसन बानी?", meaning: { en: "How are you?", hi: "आप कैसे हैं?" } },
    chapters: [
      {
        id: "bidesiya",
        kicker: { en: "Chapter 1 · The stage", hi: "अध्याय 1 · मंच" },
        title: { en: "Bhikhari Thakur's Bidesiya", hi: "भिखारी ठाकुर का बिदेसिया" },
        body: {
          en: "Bhikhari Thakur (1887–1971) of Kutubpur in Saran wrote and staged plays about men who leave for work in Calcutta and the women left behind. Bidesiya — 'the one who went abroad' — mixed song, satire and social reform, and its theme of migration still speaks to North Bihar.",
          hi: "सारण के कुतुबपुर के भिखारी ठाकुर (1887–1971) ने कलकत्ता कमाने गए पुरुषों और पीछे छूटी स्त्रियों पर नाटक लिखे और खेले। बिदेसिया — 'परदेस गया' — गीत, व्यंग्य और समाज सुधार का मेल था, और पलायन का उसका विषय आज भी उत्तर बिहार से जुड़ता है।",
        },
        kids: {
          en: "Bhikhari Thakur made plays with songs, performed at night under lanterns for the whole village.",
          hi: "भिखारी ठाकुर गानों वाले नाटक बनाते थे, जो रात में लालटेन की रोशनी में पूरे गाँव के लिए खेले जाते थे।",
        },
      },
      {
        id: "sonepur",
        kicker: { en: "Chapter 2 · The confluence", hi: "अध्याय 2 · संगम" },
        title: { en: "Sonepur Mela", hi: "सोनपुर मेला" },
        body: {
          en: "At Harihar Kshetra, where the Gandak meets the Ganga, a fair begins on Kartik Purnima and runs for weeks. Once famed for livestock trading, it is now a sprawling fair of crafts, food, theatre and pilgrimage.",
          hi: "हरिहर क्षेत्र में, जहाँ गंडक गंगा से मिलती है, कार्तिक पूर्णिमा से हफ़्तों चलने वाला मेला लगता है। कभी पशु व्यापार के लिए मशहूर, अब यह शिल्प, खान-पान, नाटक और तीर्थ का विशाल मेला है।",
        },
        kids: {
          en: "Sonepur Mela is a giant fair by two rivers — with rides, sweets and toys!",
          hi: "सोनपुर मेला दो नदियों के किनारे लगने वाला बड़ा मेला है — झूले, मिठाई और खिलौने!",
        },
        fact: {
          text: { en: "Sonepur Mela is organised each Kartik Purnima season by Bihar's tourism department in Saran district.", hi: "सोनपुर मेला हर कार्तिक पूर्णिमा पर सारण ज़िले में बिहार पर्यटन विभाग आयोजित करता है।" },
          source: "Bihar Tourism",
          url: "https://tourism.bihar.gov.in",
        },
      },
      {
        id: "satyagraha",
        kicker: { en: "Chapter 3 · Indigo", hi: "अध्याय 3 · नील" },
        title: { en: "Champaran, 1917", hi: "चंपारण, 1917" },
        body: {
          en: "Raj Kumar Shukla persuaded Gandhi to see how indigo planters forced Champaran's farmers to grow the dye. Gandhi's 1917 inquiry in Motihari and Bettiah became his first satyagraha in India.",
          hi: "राजकुमार शुक्ल ने गांधी जी को चंपारण बुलाया ताकि वे देखें कि नील बागान मालिक किसानों से ज़बरदस्ती नील कैसे उगवाते थे। 1917 में मोतिहारी और बेतिया की जाँच भारत में गांधी जी का पहला सत्याग्रह बनी।",
        },
        kids: {
          en: "Farmers in Champaran were forced to grow blue indigo. Gandhi came and helped them speak up peacefully.",
          hi: "चंपारण के किसानों से ज़बरदस्ती नील उगवाया जाता था। गांधी जी आए और शांति से आवाज़ उठाने में मदद की।",
        },
      },
      {
        id: "tharu",
        kicker: { en: "Chapter 4 · Forest edge", hi: "अध्याय 4 · जंगल का किनारा" },
        title: { en: "Tharu villages of Valmiki Nagar", hi: "वाल्मीकि नगर के थारू गाँव" },
        body: {
          en: "Along the Valmiki Tiger Reserve on the Nepal border, Tharu communities keep their own language, granary pots, dances and crafts of grass and bamboo — and increasingly run homestays for visitors.",
          hi: "नेपाल सीमा पर वाल्मीकि टाइगर रिज़र्व के किनारे थारू समुदाय अपनी भाषा, अनाज के कोठिला, नृत्य और घास-बाँस के शिल्प सँजोए हुए हैं — और अब पर्यटकों के लिए होमस्टे भी चलाते हैं।",
        },
        kids: {
          en: "Near the tiger forest live Tharu families who weave baskets from grass. Shh — maybe a tiger is listening!",
          hi: "बाघ वाले जंगल के पास थारू परिवार रहते हैं जो घास से टोकरी बुनते हैं। श्श — शायद बाघ सुन रहा हो!",
        },
      },
    ],
  },
  {
    id: "kosi-seemanchal",
    name: { en: "Kosi–Seemanchal", hi: "कोसी–सीमांचल" },
    tagline: {
      en: "A river that moves, Renu's 'Aanchal', makhana ponds and Bihar's only tea gardens.",
      hi: "राह बदलती नदी, रेणु का 'आँचल', मखाने के पोखर और बिहार के इकलौते चाय बागान।",
    },
    theme: "kosi-seemanchal",
    districts: ["Saharsa", "Supaul", "Madhepura", "Purnia", "Araria", "Katihar", "Kishanganj"],
    languages: ["Maithili", "Surjapuri", "Angika", "Hindi", "Urdu"],
    hero: img("zone-kosi-seemanchal", {
      en: "Makhana harvesters wading in a pond beside the braided Kosi river",
      hi: "कोसी की धाराओं के पास पोखर में मखाना निकालते मज़दूर",
    }),
    artForms: ["sikki"],
    phrase: { language: "Surjapuri", text: "कैसा आछो?", meaning: { en: "How are you?", hi: "कैसे हो?" } },
    chapters: [
      {
        id: "river",
        kicker: { en: "Chapter 1 · The wandering river", hi: "अध्याय 1 · भटकती नदी" },
        title: { en: "Living with the Kosi", hi: "कोसी के साथ जीना" },
        body: {
          en: "The Kosi carries enormous silt from the Himalaya and has shifted its course westward many times over the centuries. Villages here measure history by floods — 2008, when the embankment breached at Kusaha in Nepal, is remembered across Supaul, Saharsa and Madhepura.",
          hi: "कोसी हिमालय से भारी गाद लाती है और सदियों में कई बार पश्चिम की ओर राह बदल चुकी है। यहाँ के गाँव इतिहास बाढ़ से गिनते हैं — 2008 में नेपाल के कुसहा में तटबंध टूटना सुपौल, सहरसा और मधेपुरा में आज भी याद है।",
        },
        kids: {
          en: "The Kosi river likes to move house! Over hundreds of years it has walked across the land.",
          hi: "कोसी नदी को घर बदलना पसंद है! सैकड़ों सालों में यह ज़मीन पर चलती-फिरती रही है।",
        },
        fact: {
          text: { en: "The August 2008 Kusaha embankment breach displaced lakhs of people in Bihar's Kosi districts.", hi: "अगस्त 2008 के कुसहा तटबंध टूटने से बिहार के कोसी ज़िलों में लाखों लोग विस्थापित हुए।" },
          source: "Bihar State Disaster Management Authority",
        },
      },
      {
        id: "renu",
        kicker: { en: "Chapter 2 · The writer", hi: "अध्याय 2 · लेखक" },
        title: { en: "Renu's Maila Aanchal", hi: "रेणु का मैला आँचल" },
        body: {
          en: "Phanishwar Nath Renu (1921–1977), born in Araria district, put the dust, dialects and songs of Purnia's villages into Hindi literature. His 1954 novel Maila Aanchal created the 'regional novel' — and his story Teesri Kasam became a celebrated film.",
          hi: "अररिया ज़िले में जन्मे फणीश्वरनाथ रेणु (1921–1977) ने पूर्णिया के गाँवों की धूल, बोली और गीतों को हिंदी साहित्य में उतारा। 1954 का उनका उपन्यास मैला आँचल 'आंचलिक उपन्यास' की नींव बना — और उनकी कहानी तीसरी कसम पर मशहूर फ़िल्म बनी।",
        },
        kids: {
          en: "Renu wrote stories about his own village, using the words his neighbours spoke.",
          hi: "रेणु ने अपने गाँव की कहानियाँ लिखीं, उन्हीं शब्दों में जो उनके पड़ोसी बोलते थे।",
        },
      },
      {
        id: "pond",
        kicker: { en: "Chapter 3 · Water harvest", hi: "अध्याय 3 · पानी की फ़सल" },
        title: { en: "Makhana and machh", hi: "मखाना और माछ" },
        body: {
          en: "Waterlogged land that floods each year also feeds the region: Purnia, Katihar and Araria are now major makhana growers alongside Darbhanga and Madhubani, and fish ponds supply markets as far as Kolkata.",
          hi: "हर साल डूबने वाली ज़मीन ही इलाके का पेट भी भरती है: दरभंगा-मधुबनी के साथ पूर्णिया, कटिहार और अररिया अब मखाने के बड़े उत्पादक हैं, और मछली के पोखर कोलकाता तक बाज़ार भरते हैं।",
        },
        kids: {
          en: "The same water that floods the fields also grows makhana and fish. Nature is clever!",
          hi: "जो पानी खेत डुबोता है, वही मखाना और मछली भी देता है। प्रकृति कितनी समझदार है!",
        },
      },
      {
        id: "tea",
        kicker: { en: "Chapter 4 · The far east", hi: "अध्याय 4 · पूरब का छोर" },
        title: { en: "Tea in Kishanganj", hi: "किशनगंज की चाय" },
        body: {
          en: "Close to the Darjeeling foothills, Kishanganj is the only district in Bihar with tea gardens. Surjapuri, a language shared with north Bengal, is spoken in its villages.",
          hi: "दार्जिलिंग की तलहटी के पास किशनगंज बिहार का इकलौता ज़िला है जहाँ चाय बागान हैं। यहाँ के गाँवों में सुरजापुरी बोली जाती है, जो उत्तर बंगाल से साझा भाषा है।",
        },
        kids: {
          en: "Bihar grows its own tea — in Kishanganj, close to the mountains!",
          hi: "बिहार में भी चाय उगती है — किशनगंज में, पहाड़ों के पास!",
        },
      },
    ],
  },
  {
    id: "anga",
    name: { en: "Anga north bank", hi: "अंग — उत्तरी तट" },
    tagline: {
      en: "Bihula's raft, Manjusha panels, tussar silk and Dinkar's verse.",
      hi: "बिहुला का बेड़ा, मंजूषा चित्र, तसर रेशम और दिनकर की कविता।",
    },
    theme: "tirhut",
    districts: ["Bhagalpur", "Khagaria", "Begusarai"],
    languages: ["Angika", "Hindi", "Maithili"],
    hero: img("zone-anga", {
      en: "A weaver at a pit loom weaving tussar silk in a Bhagalpur workshop",
      hi: "भागलपुर की कार्यशाला में करघे पर तसर रेशम बुनता बुनकर",
    }),
    artForms: ["manjusha"],
    phrase: { language: "Angika", text: "की हाल छै?", meaning: { en: "How are things?", hi: "क्या हाल है?" } },
    chapters: [
      {
        id: "bihula",
        kicker: { en: "Chapter 1 · The legend", hi: "अध्याय 1 · लोकगाथा" },
        title: { en: "Bihula and Vishahari", hi: "बिहुला और विषहरी" },
        body: {
          en: "In the Anga legend, Bihula refuses to accept her husband Bala Lakhendra's death by snakebite and floats with his body on a raft until the gods restore him. Each August, Bishahari Puja in Bhagalpur retells the story with songs and painted Manjusha shrines.",
          hi: "अंग की लोकगाथा में बिहुला अपने पति बाला लखेंद्र की साँप के डसने से हुई मृत्यु को स्वीकार नहीं करती और उनके शरीर के साथ बेड़े पर बहती है, जब तक देवता उन्हें जीवित नहीं करते। हर अगस्त भागलपुर में बिषहरी पूजा गीतों और रंगी मंजूषा के साथ यह कथा दोहराती है।",
        },
        kids: {
          en: "Bihula was so brave she sailed on a raft all the way to the gods to ask for help.",
          hi: "बिहुला इतनी बहादुर थी कि मदद माँगने के लिए बेड़े पर बैठकर देवताओं तक चली गई।",
        },
        image: img("art-manjusha", { en: "Manjusha-style panel with snakes, Bihula on a boat, sun and pot", hi: "साँप, नाव पर बिहुला, सूर्य और कलश वाला मंजूषा शैली का चित्र" }),
      },
      {
        id: "silk",
        kicker: { en: "Chapter 2 · The loom", hi: "अध्याय 2 · करघा" },
        title: { en: "Bhagalpuri silk", hi: "भागलपुरी सिल्क" },
        body: {
          en: "Bhagalpur's weavers, many in the Nathnagar area, turn tussar cocoons into a golden, textured silk. Most weaving happens on the south bank, but the yarn, dyeing and trade tie the whole district together.",
          hi: "भागलपुर के बुनकर, ख़ासकर नाथनगर इलाके में, तसर कोकून से सुनहरा, खुरदुरा रेशम बुनते हैं। ज़्यादातर बुनाई दक्षिणी तट पर होती है, पर धागा, रंगाई और व्यापार पूरे ज़िले को जोड़ते हैं।",
        },
        kids: {
          en: "Silk comes from tiny cocoons made by silkworms. Weavers turn the thread into shiny cloth.",
          hi: "रेशम रेशम के कीड़ों के छोटे कोकून से बनता है। बुनकर धागे को चमकदार कपड़े में बदलते हैं।",
        },
        fact: {
          text: { en: "Bhagalpur Silk is a registered Geographical Indication.", hi: "भागलपुरी सिल्क पंजीकृत भौगोलिक संकेत है।" },
          source: "GI Registry, Govt of India",
        },
      },
      {
        id: "dinkar",
        kicker: { en: "Chapter 3 · The poet of fire", hi: "अध्याय 3 · ओज के कवि" },
        title: { en: "Dinkar of Simaria", hi: "सिमरिया के दिनकर" },
        body: {
          en: "Ramdhari Singh 'Dinkar' (1908–1974) was born in Simaria, Begusarai, on the north bank of the Ganga. His poems of courage and nationhood — Rashmirathi, Kurukshetra — are still recited in schools, and he was honoured as a Rashtrakavi.",
          hi: "रामधारी सिंह 'दिनकर' (1908–1974) का जन्म गंगा के उत्तरी तट पर बेगूसराय के सिमरिया में हुआ। साहस और राष्ट्र की उनकी कविताएँ — रश्मिरथी, कुरुक्षेत्र — आज भी स्कूलों में पढ़ी जाती हैं, और उन्हें राष्ट्रकवि कहा गया।",
        },
        kids: {
          en: "Dinkar wrote poems so powerful that children still recite them loudly in school!",
          hi: "दिनकर ने ऐसी ज़ोरदार कविताएँ लिखीं कि बच्चे आज भी स्कूल में ऊँची आवाज़ में सुनाते हैं!",
        },
      },
    ],
  },
];

export const ART_FORMS: ArtForm[] = [
  {
    id: "madhubani",
    name: { en: "Madhubani (Mithila) painting", hi: "मधुबनी (मिथिला) चित्रकला" },
    origin: { en: "Madhubani & Darbhanga — Jitwarpur, Ranti, Rasidpur", hi: "मधुबनी व दरभंगा — जितवारपुर, रांटी, रसीदपुर" },
    zone: "mithila",
    recognition: {
      text: { en: "Registered GI (2007)", hi: "पंजीकृत जीआई (2007)" },
      source: "GI Registry, Govt of India",
    },
    image: img("art-madhubani", { en: "Mithila-style painting of two fish, a sun, bamboo, parrots and a lotus pond", hi: "दो मछली, सूर्य, बाँस, तोते और कमल-पोखर वाला मिथिला शैली का चित्र" }, true),
    summary: {
      en: "Bold double outlines, no empty space, and a vocabulary of symbols. Styles include bharni (filled colour), kachni (fine line), godna (tattoo-inspired) and tantrik.",
      hi: "मोटी दोहरी रेखाएँ, कोई खाली जगह नहीं, और प्रतीकों की पूरी भाषा। शैलियाँ: भरनी (रंग भरी), कचनी (बारीक रेखा), गोदना (गुदना से प्रेरित) और तांत्रिक।",
    },
    materials: [
      { en: "Handmade paper, cloth or mud wall", hi: "हाथ का बना कागज़, कपड़ा या मिट्टी की दीवार" },
      { en: "Bamboo nib, twig or cotton-wrapped stick", hi: "बाँस की कलम, टहनी या रुई लिपटी तीली" },
      { en: "Colours from turmeric, indigo, flowers, soot, rice paste", hi: "हल्दी, नील, फूल, कालिख, चावल के लेप से रंग" },
    ],
    steps: [
      { en: "Draw the double border first", hi: "पहले दोहरी किनारी बनाइए" },
      { en: "Sketch main figures in bold double lines", hi: "मुख्य आकृतियाँ मोटी दोहरी रेखा में" },
      { en: "Fill with colour (bharni) or hatching (kachni)", hi: "रंग भरिए (भरनी) या बारीक रेखाएँ (कचनी)" },
      { en: "Fill every gap with flowers, leaves and dots", hi: "हर खाली जगह फूल, पत्ते और बिंदु से भरिए" },
    ],
    motifs: [
      { id: "sun", name: { en: "Sun", hi: "सूर्य" }, meaning: { en: "Life-giver; invoked for long life and health", hi: "जीवनदाता; दीर्घायु और स्वास्थ्य की कामना" }, x: 50, y: 17 },
      { id: "fish", name: { en: "Fish pair", hi: "मछली का जोड़ा" }, meaning: { en: "Fertility, plenty and good fortune — central to the kohbar", hi: "उर्वरता, समृद्धि और सौभाग्य — कोहबर का केंद्र" }, x: 35, y: 50 },
      { id: "bamboo", name: { en: "Bamboo", hi: "बाँस" }, meaning: { en: "Lineage that keeps growing", hi: "लगातार बढ़ता वंश" }, x: 12, y: 50 },
      { id: "parrot", name: { en: "Parrot", hi: "तोता" }, meaning: { en: "Love and the messenger between couples", hi: "प्रेम और जोड़े के बीच संदेशवाहक" }, x: 27, y: 22 },
      { id: "lotus", name: { en: "Lotus pond", hi: "कमल-पोखर" }, meaning: { en: "Purity and the feminine; paired with bamboo in the kohbar", hi: "पवित्रता और स्त्रीत्व; कोहबर में बाँस के साथ" }, x: 82, y: 70 },
      { id: "tree", name: { en: "Tree of life", hi: "जीवन वृक्ष" }, meaning: { en: "Continuity and blessing", hi: "निरंतरता और आशीर्वाद" }, x: 50, y: 62 },
      { id: "border", name: { en: "Double border", hi: "दोहरी किनारी" }, meaning: { en: "Protective frame — every painting starts here", hi: "रक्षक घेरा — हर चित्र यहीं से शुरू" }, x: 50, y: 97 },
    ],
    learnMore: [
      { label: "Upendra Maharathi Shilp Anusandhan Sansthan, Patna" },
      { label: "GI Registry", url: "https://ipindia.gov.in/registered-gls.htm" },
    ],
  },
  {
    id: "sikki",
    name: { en: "Sikki grass craft", hi: "सिक्की कला" },
    origin: { en: "Madhubani, Sitamarhi, Darbhanga", hi: "मधुबनी, सीतामढ़ी, दरभंगा" },
    zone: "mithila",
    recognition: {
      text: { en: "Registered GI — Sikki Grass Products of Bihar", hi: "पंजीकृत जीआई — बिहार के सिक्की घास उत्पाद" },
      source: "GI Registry, Govt of India",
    },
    image: img("art-sikki", { en: "Golden sikki grass boxes, elephant and bird figurines on a jute mat", hi: "जूट की चटाई पर सुनहरी सिक्की की डिबिया, हाथी और चिड़िया" }),
    summary: {
      en: "A wetland grass that dries to gold is dyed and coiled with a needle (takua) into boxes (pauti), toys and figures — traditionally part of a bride's gifts.",
      hi: "दलदल की घास जो सूखकर सुनहरी होती है, रंगकर सुई (टकुआ) से लपेटी जाती है — डिबिया (पौती), खिलौने और मूर्तियाँ; परंपरा से दुल्हन के उपहारों का हिस्सा।",
    },
    materials: [
      { en: "Sikki grass, cut and sun-dried", hi: "सिक्की घास, काटकर धूप में सुखाई" },
      { en: "Munj grass core for coils", hi: "कुंडली के भीतर मूँज" },
      { en: "Takua (needle), natural or fabric dyes", hi: "टकुआ (सुई), प्राकृतिक या कपड़े के रंग" },
    ],
    steps: [
      { en: "Split and dye the dried grass", hi: "सूखी घास चीरकर रंगिए" },
      { en: "Wrap sikki around a munj core", hi: "मूँज के ऊपर सिक्की लपेटिए" },
      { en: "Coil and stitch with the takua", hi: "टकुआ से कुंडली बनाकर सिलिए" },
      { en: "Shape into boxes, toys or figures", hi: "डिबिया, खिलौने या मूर्ति का आकार दीजिए" },
    ],
    motifs: [],
    learnMore: [{ label: "Upendra Maharathi Shilp Anusandhan Sansthan, Patna" }],
  },
  {
    id: "sujni",
    name: { en: "Sujni embroidery", hi: "सुजनी कढ़ाई" },
    origin: { en: "Bhusura and nearby villages, Muzaffarpur", hi: "भुसुरा व आसपास के गाँव, मुज़फ्फरपुर" },
    zone: "tirhut",
    recognition: {
      text: { en: "Registered GI — Sujini Embroidery Work of Bihar", hi: "पंजीकृत जीआई — बिहार की सुजनी कढ़ाई" },
      source: "GI Registry, Govt of India",
    },
    image: img("art-sujni", { en: "Sujni quilt with running-stitch village scenes", hi: "कच्चे टाँके से गाँव के दृश्यों वाली सुजनी" }),
    summary: {
      en: "Layers of soft cloth outlined in chain stitch and filled with running stitch, telling stories of village life and women's concerns.",
      hi: "मुलायम कपड़े की परतें, ज़ंजीरा टाँके से रेखा और कच्चे टाँके से भराई — गाँव के जीवन और महिलाओं की बातों की कहानियाँ।",
    },
    materials: [
      { en: "Old saris or cotton, layered", hi: "पुरानी साड़ियाँ या सूती कपड़ा, परतों में" },
      { en: "Coloured cotton thread", hi: "रंगीन सूती धागा" },
    ],
    steps: [
      { en: "Layer and baste the cloth", hi: "कपड़े की परतें जोड़िए" },
      { en: "Draw the story outline", hi: "कहानी की रूपरेखा खींचिए" },
      { en: "Outline in chain stitch", hi: "ज़ंजीरा टाँके से रेखा" },
      { en: "Fill backgrounds with running stitch", hi: "कच्चे टाँके से पृष्ठभूमि भरिए" },
    ],
    motifs: [],
    learnMore: [{ label: "GI Registry", url: "https://ipindia.gov.in/registered-gls.htm" }],
  },
  {
    id: "manjusha",
    name: { en: "Manjusha art", hi: "मंजूषा कला" },
    origin: { en: "Bhagalpur (Anga region)", hi: "भागलपुर (अंग क्षेत्र)" },
    zone: "anga",
    image: img("art-manjusha", { en: "Manjusha-style panel with snakes, Bihula on a boat, sun, lotus and pot", hi: "साँप, नाव पर बिहुला, सूर्य, कमल और कलश वाला मंजूषा शैली का चित्र" }),
    summary: {
      en: "A scroll-like, compartmented painting style that tells the Bihula–Vishahari legend, traditionally painted on temple-shaped jute and bamboo boxes (manjusha) for Bishahari Puja. Only three colours: pink, green and yellow.",
      hi: "खानों में बँटी, कथा-पट जैसी शैली जो बिहुला–विषहरी की गाथा कहती है; परंपरा से बिषहरी पूजा के लिए मंदिर-आकार की जूट-बाँस की मंजूषा पर बनती है। केवल तीन रंग: गुलाबी, हरा और पीला।",
    },
    materials: [
      { en: "Jute, bamboo or paper", hi: "जूट, बाँस या कागज़" },
      { en: "Pink, green and yellow only", hi: "केवल गुलाबी, हरा और पीला" },
    ],
    steps: [
      { en: "Frame the panel with borders (lahariya waves, belpatra leaves)", hi: "किनारी बनाइए (लहरिया, बेलपत्र)" },
      { en: "Divide into compartments for each scene", hi: "हर दृश्य के लिए खाने बाँटिए" },
      { en: "Paint snakes, Bihula and the boat with flat colour", hi: "साँप, बिहुला और नाव सपाट रंग में" },
    ],
    motifs: [
      { id: "snake", name: { en: "Snake (Vishahari)", hi: "नाग (विषहरी)" }, meaning: { en: "The serpent goddesses of the legend — the most frequent motif", hi: "गाथा की नाग देवियाँ — सबसे आम प्रतीक" }, x: 18, y: 28 },
      { id: "bihula", name: { en: "Bihula", hi: "बिहुला" }, meaning: { en: "The devoted wife whose courage drives the story", hi: "समर्पित पत्नी जिसका साहस कथा चलाता है" }, x: 58, y: 42 },
      { id: "boat", name: { en: "Raft / boat", hi: "बेड़ा / नाव" }, meaning: { en: "Bihula's journey on the river to the gods", hi: "नदी पर देवताओं तक बिहुला की यात्रा" }, x: 48, y: 80 },
      { id: "sun", name: { en: "Sun", hi: "सूर्य" }, meaning: { en: "Witness and life force", hi: "साक्षी और जीवन शक्ति" }, x: 80, y: 27 },
      { id: "kalash", name: { en: "Kalash (pot)", hi: "कलश" }, meaning: { en: "Auspicious beginning of the puja", hi: "पूजा की शुभ शुरुआत" }, x: 80, y: 72 },
      { id: "lotus", name: { en: "Lotus", hi: "कमल" }, meaning: { en: "Purity and rebirth", hi: "पवित्रता और पुनर्जन्म" }, x: 18, y: 72 },
      { id: "border", name: { en: "Lahariya border", hi: "लहरिया किनारी" }, meaning: { en: "Waves of the river framing the tale", hi: "कथा को घेरती नदी की लहरें" }, x: 50, y: 4 },
    ],
    learnMore: [{ label: "Bihar Museum", url: "https://biharmuseum.org" }],
  },
  {
    id: "tikuli",
    name: { en: "Tikuli art", hi: "टिकुली कला" },
    origin: { en: "Patna — Bihar's neighbour craft", hi: "पटना — बिहार की पड़ोसी कला" },
    zone: null,
    image: img("art-tikuli", { en: "Glossy enamel Tikuli plaques with gold-leaf peacock and figures", hi: "सुनहरी रेखाओं वाले मोर और आकृतियों की चमकदार टिकुली पट्टिकाएँ" }, true),
    summary: {
      en: "Once tiny painted glass bindis, Tikuli is now made on hardboard coated in enamel and painted with fine gold lines. Revived in Patna in the 1950s; many North Bihar artists practise it today.",
      hi: "कभी काँच की छोटी रंगी बिंदियाँ, अब हार्डबोर्ड पर इनैमल लगाकर बारीक सुनहरी रेखाओं से बनती है। 1950 के दशक में पटना में पुनर्जीवित; आज उत्तर बिहार के कई कलाकार भी इसे बनाते हैं।",
    },
    materials: [
      { en: "Hardboard discs, enamel paint", hi: "हार्डबोर्ड की टिकिया, इनैमल रंग" },
      { en: "Gold paint or leaf, fine brushes", hi: "सुनहरा रंग, बारीक ब्रश" },
    ],
    steps: [
      { en: "Cut and coat the board in layers of enamel", hi: "बोर्ड काटकर इनैमल की परतें चढ़ाइए" },
      { en: "Draw the figure in gold", hi: "सुनहरी रेखा से आकृति" },
      { en: "Fill details with fine colour", hi: "बारीक रंग से विवरण" },
    ],
    motifs: [],
    learnMore: [{ label: "Upendra Maharathi Shilp Anusandhan Sansthan, Patna" }],
    note: {
      en: "Tikuli belongs to Patna, south of the Ganga — we include it as a neighbour, not as a North Bihar original.",
      hi: "टिकुली गंगा के दक्षिण, पटना की कला है — हम इसे पड़ोसी कला के रूप में दिखाते हैं, उत्तर बिहार की मूल कला नहीं।",
    },
  },
];

export const FESTIVALS: Festival[] = [
  { id: "sankranti", name: { en: "Makar Sankranti · Dahi-chura", hi: "मकर संक्रांति · दही-चूड़ा" }, months: [1], when: { en: "14–15 January", hi: "14–15 जनवरी" }, zone: "all", summary: { en: "Flattened rice with curd, jaggery and tilkut; kites in the towns.", hi: "दही, गुड़ और तिलकुट के साथ चूड़ा; शहरों में पतंग।" } },
  { id: "fagua", name: { en: "Holi · Fagua", hi: "होली · फगुआ" }, months: [3], when: { en: "Phalgun full moon", hi: "फाल्गुन पूर्णिमा" }, zone: "all", summary: { en: "Fagua and jogira songs, dholak circles going door to door.", hi: "फगुआ और जोगीरा, ढोलक की टोली घर-घर।" } },
  { id: "jur-sital", name: { en: "Jur Sital", hi: "जुड़ शीतल" }, months: [4], when: { en: "Mid-April (Maithili new year)", hi: "अप्रैल मध्य (मैथिल नव वर्ष)" }, zone: "mithila", summary: { en: "Elders bless children with cool water; trees are watered; stale-food (basi) day.", hi: "बड़े बच्चों के सिर पर ठंडा पानी डालकर आशीर्वाद देते हैं; पेड़ सींचे जाते हैं; बासी भात का दिन।" } },
  { id: "janaki-navami", name: { en: "Janaki Navami", hi: "जानकी नवमी" }, months: [4, 5], when: { en: "Vaishakh shukla navami", hi: "वैशाख शुक्ल नवमी" }, zone: "mithila", summary: { en: "Sita's birth celebrated at Punaura Dham, Sitamarhi.", hi: "सीतामढ़ी के पुनौरा धाम में सीता जन्मोत्सव।" } },
  { id: "madhushravani", name: { en: "Madhushravani", hi: "मधुश्रावणी" }, months: [7, 8], when: { en: "Shravan, about two weeks", hi: "श्रावण, लगभग दो सप्ताह" }, zone: "mithila", summary: { en: "Newly married women worship Nag-Gauri, hear katha and wear new bangles.", hi: "नवविवाहिताएँ नाग-गौरी पूजती हैं, कथा सुनती हैं।" } },
  { id: "bishahari", name: { en: "Bishahari Puja", hi: "बिषहरी पूजा" }, months: [8], when: { en: "Mid-August", hi: "अगस्त मध्य" }, zone: "anga", summary: { en: "Bhagalpur retells Bihula's tale with Manjusha shrines and songs.", hi: "भागलपुर में मंजूषा और गीतों के साथ बिहुला कथा।" } },
  { id: "chaurchan", name: { en: "Chaurchan", hi: "चौरचन" }, months: [8, 9], when: { en: "Bhadra shukla chaturthi", hi: "भाद्र शुक्ल चतुर्थी" }, zone: "mithila", summary: { en: "Evening worship of the moon with curd, fruit and sweets on aripan.", hi: "अरिपन पर दही, फल, पकवान के साथ चंद्रमा की संध्या पूजा।" } },
  { id: "jitiya", name: { en: "Jitiya", hi: "जितिया" }, months: [9, 10], when: { en: "Ashwin krishna ashtami", hi: "आश्विन कृष्ण अष्टमी" }, zone: "all", summary: { en: "Mothers fast without water for their children's long life.", hi: "माँएँ संतान की लंबी आयु के लिए निर्जला व्रत रखती हैं।" } },
  { id: "chhath", name: { en: "Chhath", hi: "छठ" }, months: [10, 11], when: { en: "Kartik shukla shashthi (also Chaiti Chhath in spring)", hi: "कार्तिक शुक्ल षष्ठी (चैत में चैती छठ भी)" }, zone: "all", summary: { en: "Four days of fasting; arghya to the setting and rising sun from rivers and ponds.", hi: "चार दिन का व्रत; नदी-पोखर से डूबते और उगते सूर्य को अर्घ्य।" } },
  { id: "sama-chakeva", name: { en: "Sama-Chakeva", hi: "सामा-चकेवा" }, months: [11], when: { en: "Kartik, ending on the full moon", hi: "कार्तिक, पूर्णिमा पर समापन" }, zone: "mithila", summary: { en: "Sisters sing to clay birds for their brothers' well-being.", hi: "भाइयों के मंगल के लिए बहनें मिट्टी की चिड़ियों को गीत सुनाती हैं।" } },
  { id: "sonepur", name: { en: "Sonepur Mela", hi: "सोनपुर मेला" }, months: [11, 12], when: { en: "From Kartik Purnima, several weeks", hi: "कार्तिक पूर्णिमा से कई सप्ताह" }, zone: "bhojpur-champaran", summary: { en: "Weeks-long fair at the Gandak–Ganga confluence in Saran.", hi: "सारण में गंडक–गंगा संगम पर हफ़्तों चलने वाला मेला।" } },
  { id: "vivah-panchami", name: { en: "Vivah Panchami", hi: "विवाह पंचमी" }, months: [11, 12], when: { en: "Margashirsha shukla panchami", hi: "मार्गशीर्ष शुक्ल पंचमी" }, zone: "mithila", summary: { en: "The wedding of Ram and Sita, celebrated in Sitamarhi and across Mithila.", hi: "राम-सीता विवाह, सीतामढ़ी और पूरे मिथिला में उत्सव।" } },
];

export const DISHES: Dish[] = [
  { id: "dahi-chura", zone: "mithila", name: { en: "Dahi-chura & machh-bhat", hi: "दही-चूड़ा व माछ-भात" }, story: { en: "Curd and flattened rice for Sankranti; mustard fish with rice for every good day.", hi: "संक्रांति पर दही-चूड़ा; हर शुभ दिन सरसों वाली माछ-भात।" } },
  { id: "makhana-kheer", zone: "mithila", name: { en: "Makhana kheer", hi: "मखाना खीर" }, story: { en: "Fox nuts slow-cooked in milk — a festival sweet and a fasting food.", hi: "दूध में धीमे पका मखाना — पर्व की मिठाई और व्रत का भोजन।" } },
  { id: "litchi", zone: "tirhut", name: { en: "Shahi litchi & sattu sharbat", hi: "शाही लीची व सत्तू शरबत" }, story: { en: "Summer's fruit and the roasted-gram drink that beats the heat.", hi: "गर्मी का फल और लू भगाने वाला सत्तू।" } },
  { id: "litti", zone: "bhojpur-champaran", name: { en: "Litti-chokha", hi: "लिट्टी-चोखा" }, story: { en: "Sattu-stuffed wheat balls roasted on dung-cake fire, with smoked brinjal and tomato chokha.", hi: "सत्तू भरी लिट्टी, उपले की आँच पर सिंकी, भुने बैंगन-टमाटर के चोखे के साथ।" } },
  { id: "ahuna", zone: "bhojpur-champaran", name: { en: "Champaran handi meat", hi: "चंपारण हांडी मटन" }, story: { en: "Mutton sealed in a clay pot (ahuna) and slow-cooked on coals.", hi: "मिट्टी की हांडी (अहुना) में बंद कर कोयले पर धीमे पका मटन।" } },
  { id: "kosi-fish", zone: "kosi-seemanchal", name: { en: "Kosi fish curry", hi: "कोसी की माछ" }, story: { en: "River and pond fish in mustard gravy, eaten with rice and saag.", hi: "सरसों के झोल में नदी-पोखर की मछली, भात और साग के साथ।" } },
  { id: "katarni", zone: "anga", name: { en: "Katarni rice & zardalu mango", hi: "कतरनी चावल व जर्दालू आम" }, story: { en: "Bhagalpur's fragrant short-grain rice and its pale-gold mango — both GI-tagged.", hi: "भागलपुर का सुगंधित कतरनी चावल और सुनहरा जर्दालू आम — दोनों जीआई।" } },
  { id: "thekua", zone: "mithila", name: { en: "Thekua", hi: "ठेकुआ" }, story: { en: "Wheat, jaggery and ghee pressed into a carved mould — the prasad of Chhath across the region.", hi: "गेहूँ, गुड़ और घी को साँचे में दबाकर — पूरे इलाके में छठ का प्रसाद।" } },
];

export const VOICE_FORMS: VoiceForm[] = [
  { id: "bidesiya", zone: "bhojpur-champaran", name: { en: "Bidesiya", hi: "बिदेसिया" }, desc: { en: "Song-drama of migration and longing.", hi: "पलायन और विरह का गीत-नाटक।" } },
  { id: "jhijhiya", zone: "mithila", name: { en: "Jhijhiya", hi: "झिझिया" }, desc: { en: "Women dance with lamp-lit pots on their heads during Navratri.", hi: "नवरात्र में सिर पर दीपों वाला घड़ा रखकर महिलाओं का नृत्य।" } },
  { id: "jat-jatin", zone: "mithila", name: { en: "Jat-Jatin", hi: "जट-जटिन" }, desc: { en: "Monsoon-night duet dance of a quarrelling couple.", hi: "बरसात की रातों में रूठे जोड़े का युगल नृत्य।" } },
  { id: "dhrupad", zone: "mithila", name: { en: "Darbhanga dhrupad", hi: "दरभंगा ध्रुपद" }, desc: { en: "A classical gharana kept alive by the Mallick family of Amta.", hi: "आमता के मल्लिक परिवार द्वारा जीवित शास्त्रीय घराना।" } },
  { id: "chhath-geet", zone: "all", name: { en: "Chhath geet", hi: "छठ गीत" }, desc: { en: "Devotional songs sung on the way to the ghat — popularised by Sharda Sinha.", hi: "घाट जाते गाए जाने वाले गीत — शारदा सिन्हा ने घर-घर पहुँचाए।" } },
  { id: "bihula-gatha", zone: "anga", name: { en: "Bihula gatha", hi: "बिहुला गाथा" }, desc: { en: "Sung epic of Bihula during Bishahari Puja.", hi: "बिषहरी पूजा में गाई जाने वाली बिहुला की गाथा।" } },
];

export const CULTURE_UI = {
  atlasKicker: { en: "Sanskriti Atlas", hi: "संस्कृति एटलस" },
  atlasTitle: { en: "North Bihar's living culture, zone by zone", hi: "उत्तर बिहार की जीवित संस्कृति, क्षेत्र-दर-क्षेत्र" },
  atlasIntro: {
    en: "Five cultural zones between the Himalayan foothills and the Ganga. Walk through their stories, decode their art, and see what is being celebrated this month.",
    hi: "हिमालय की तलहटी और गंगा के बीच पाँच सांस्कृतिक क्षेत्र। उनकी कहानियों से गुज़रिए, कला के प्रतीक समझिए, और देखिए इस महीने क्या उत्सव है।",
  },
  exploreZones: { en: "Explore the zones", hi: "क्षेत्र देखें" },
  thisMonth: { en: "This month", hi: "इस महीने" },
  yourZone: { en: "Your zone", hi: "आपका क्षेत्र" },
  readStory: { en: "Read the story", hi: "कहानी पढ़ें" },
  yearWheel: { en: "The ritual year", hi: "पर्व-त्योहार का साल" },
  yearNote: { en: "Lunar festivals move each year — check the local panchang for exact dates.", hi: "चंद्र तिथि वाले पर्व हर साल खिसकते हैं — सटीक तिथि के लिए पंचांग देखें।" },
  happeningNow: { en: "Happening now", hi: "अभी" },
  comingUp: { en: "Coming up", hi: "आगे" },
  artStudio: { en: "Art studio", hi: "कला स्टूडियो" },
  artIntro: { en: "Five crafts, how they are made, and what their symbols mean.", hi: "पाँच शिल्प, कैसे बनते हैं, और उनके प्रतीकों का अर्थ।" },
  thali: { en: "A thali for every zone", hi: "हर क्षेत्र की थाली" },
  voices: { en: "Voices & folk forms", hi: "लोक स्वर और लोक कलाएँ" },
  voicesIntro: {
    en: "Much of this culture lives in song. We are building an oral-history archive with our district correspondents — no synthetic voices.",
    hi: "इस संस्कृति का बड़ा हिस्सा गीतों में जीता है। हम अपने ज़िला संवाददाताओं के साथ मौखिक इतिहास संग्रह बना रहे हैं — कोई कृत्रिम आवाज़ नहीं।",
  },
  recordCta: { en: "Record an elder's song or story", hi: "किसी बुज़ुर्ग का गीत या किस्सा रिकॉर्ड करें" },
  aiLabel: { en: "AI illustration", hi: "एआई चित्र" },
  aiNote: {
    en: "Images on these pages are AI illustrations made to explain, not works by traditional artists. Buy real art from the artisans and institutions linked on each craft page.",
    hi: "इन पन्नों के चित्र समझाने के लिए बनाए गए एआई चित्र हैं, पारंपरिक कलाकारों की कृतियाँ नहीं। असली कला हर शिल्प पन्ने पर दिए कलाकारों और संस्थानों से ख़रीदें।",
  },
  listen: { en: "Read aloud", hi: "सुनें" },
  stop: { en: "Stop", hi: "रोकें" },
  chapters: { en: "Chapters", hi: "अध्याय" },
  districts: { en: "Districts", hi: "ज़िले" },
  languages: { en: "Languages", hi: "भाषाएँ" },
  sayIt: { en: "Say it in", hi: "बोलकर देखें —" },
  phraseNote: { en: "Pending review by native speakers.", hi: "मातृभाषी समीक्षा बाकी।" },
  useTheme: { en: "Use this zone's theme", hi: "इस क्षेत्र की थीम लगाएँ" },
  crafts: { en: "Crafts from this zone", hi: "इस क्षेत्र के शिल्प" },
  nextZone: { en: "Next zone", hi: "अगला क्षेत्र" },
  allZones: { en: "All zones", hi: "सभी क्षेत्र" },
  source: { en: "Source", hi: "स्रोत" },
  materials: { en: "Materials", hi: "सामग्री" },
  howMade: { en: "How it's made", hi: "कैसे बनता है" },
  motifDecoder: { en: "Motif decoder", hi: "प्रतीक पहचानें" },
  motifHint: { en: "Tap a dot on the painting to see what the symbol means.", hi: "चित्र पर किसी बिंदु को छुएँ और प्रतीक का अर्थ जानें।" },
  findGame: { en: "Find it!", hi: "ढूँढो!" },
  findPrompt: { en: "Can you find the", hi: "क्या तुम ढूँढ सकते हो —" },
  found: { en: "You found it! 🎉", hi: "मिल गया! 🎉" },
  tryAgain: { en: "Not that one — try again", hi: "यह नहीं — फिर कोशिश करो" },
  nextOne: { en: "Next", hi: "अगला" },
  learnMore: { en: "Learn from & buy from artisans", hi: "कलाकारों से सीखें और ख़रीदें" },
  origin: { en: "Where", hi: "कहाँ" },
  stories: { en: "Stories, poems & folktales", hi: "कहानियाँ, कविताएँ और लोककथाएँ" },
  museum: { en: "Walk the Digital Museum →", hi: "डिजिटल संग्रहालय देखें →" },
};

export function zoneOfDistrict(district: string | null): CultureZone | null {
  if (!district) return null;
  return CULTURE_ZONES.find((z) => z.districts.includes(district)) ?? null;
}

export function getZone(id: string): CultureZone | null {
  return CULTURE_ZONES.find((z) => z.id === id) ?? null;
}

export function getArtForm(id: string): ArtForm | null {
  return ART_FORMS.find((a) => a.id === id) ?? null;
}

export function festivalsInMonth(month: number): Festival[] {
  return FESTIVALS.filter((f) => f.months.includes(month));
}
