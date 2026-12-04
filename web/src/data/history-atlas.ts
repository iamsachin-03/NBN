/**
 * Itihas Atlas — North Bihar's history as eight eras, a timeline and district heritage sites.
 * Every image under /public/history is an AI illustration and must be shown with the AI label.
 * Every claim carries a source. Label tradition as tradition and give ranges where historians differ.
 */
import type { Bi, Chapter, CultureImage } from "@/data/culture-atlas";

export type HistoryEraId =
  | "videha"
  | "vajji"
  | "buddha-mahavira"
  | "medieval-mithila"
  | "champaran-1917"
  | "earthquake-1934"
  | "kosi"
  | "freedom";

export interface SourceRef {
  label: string;
  url?: string;
}

export interface HistoryEra {
  id: HistoryEraId;
  emoji: string;
  years: Bi;
  name: Bi;
  tagline: Bi;
  image: CultureImage;
  districts: string[];
  chapters: Chapter[];
  sources: SourceRef[];
}

export type DateCertainty = "exact" | "approx" | "tradition";

export interface TimelineEvent {
  id: string;
  sortYear: number;
  when: Bi;
  text: Bi;
  kids?: Bi;
  era: HistoryEraId;
  certainty: DateCertainty;
  source: SourceRef;
  /** Outside North Bihar but part of its story */
  context?: boolean;
}

export interface HeritageSite {
  id: string;
  name: Bi;
  /** A North Bihar district name from DISTRICT_INFO, or null for context sites elsewhere */
  district: string | null;
  place: Bi;
  era: HistoryEraId;
  note: Bi;
  status?: Bi;
  tradition?: boolean;
  source: SourceRef;
}

export interface QuizQuestion {
  id: string;
  q: Bi;
  options: Bi[];
  answer: number;
  explain: Bi;
}

const wiki = (title: string, label = title.replace(/_/g, " ")): SourceRef => ({
  label: `Wikipedia — ${label}`,
  url: `https://en.wikipedia.org/wiki/${title}`,
});

const fact = (text: Bi, ref: SourceRef) => ({ text, source: ref.label.replace(/^Wikipedia — /, "Wikipedia: "), url: ref.url });

const img = (name: string, alt: Bi): CultureImage => ({ src: `/history/${name}.webp`, width: 1280, height: 853, alt });

export const SOURCES = {
  shatapatha: wiki("Shatapatha_Brahmana", "Shatapatha Brahmana"),
  videha: wiki("Videha"),
  yajnavalkya: wiki("Yajnavalkya"),
  balirajgarh: wiki("Balirajgarh"),
  punaura: wiki("Punaura_Dham", "Punaura Dham"),
  chirand: wiki("Chirand"),
  vajji: wiki("Vajji"),
  vaishali: wiki("Vaishali_(ancient_city)", "Vaishali (ancient city)"),
  mahaparinibbana: wiki("Mahaparinibbana_Sutta", "Mahaparinibbana Sutta"),
  ajatashatru: wiki("Ajatashatru"),
  mahavira: wiki("Mahavira"),
  buddha: wiki("The_Buddha", "The Buddha"),
  amrapali: wiki("Amrapali"),
  council: wiki("Second_Buddhist_council", "Second Buddhist council"),
  kesariya: wiki("Kesaria_Stupa", "Kesariya Stupa"),
  ashokaPillars: wiki("Pillars_of_Ashoka", "Pillars of Ashoka"),
  rampurva: wiki("Rampurva"),
  nandangarh: wiki("Lauriya_Nandangarh", "Lauriya Nandangarh"),
  areraj: wiki("Lauriya-Araraj", "Lauriya Areraj"),
  pala: wiki("Pala_Empire", "Pala Empire"),
  vikramashila: wiki("Vikramashila"),
  karnat: wiki("Karnat_dynasty", "Karnat dynasty"),
  nanyadeva: wiki("Nanyadeva"),
  oiniwar: wiki("Oiniwar_dynasty", "Oiniwar dynasty"),
  vidyapati: wiki("Vidyapati"),
  vidyapatiNagar: wiki("Vidyapati_Nagar", "Vidyapati Nagar"),
  gangesha: wiki("Gangesha_Upadhyaya", "Gangesha Upadhyaya"),
  navyaNyaya: wiki("Navya-Nyaya", "Navya-Nyaya"),
  rajDarbhanga: wiki("Raj_Darbhanga", "Raj Darbhanga"),
  darbhangaFort: wiki("Darbhanga_Fort", "Darbhanga Fort"),
  anandBagh: wiki("Anand_Bagh_Palace", "Anand Bagh Palace"),
  navlakha: wiki("Navlakha_Palace", "Navlakha Palace"),
  saurath: wiki("Saurath_Sabha", "Saurath Sabha"),
  buxar: wiki("Battle_of_Buxar", "Battle of Buxar"),
  champaran: wiki("Champaran_Satyagraha", "Champaran Satyagraha"),
  rajKumarShukla: wiki("Raj_Kumar_Shukla", "Raj Kumar Shukla"),
  gandhiAutobiography: { label: "M. K. Gandhi, An Autobiography or The Story of My Experiments with Truth, Part V" },
  archer: { label: "W. G. Archer, \"Maithil Painting\", Marg 3(3), 1949" },
  earthquake: wiki("1934_Nepal%E2%80%93India_earthquake", "1934 Nepal–India earthquake"),
  iari: wiki("Indian_Agricultural_Research_Institute", "Indian Agricultural Research Institute"),
  kosi: wiki("Kosi_River", "Kosi River"),
  kosiBarrage: wiki("Koshi_Barrage", "Koshi Barrage"),
  flood2008: wiki("2008_Bihar_flood", "2008 Bihar flood"),
  khudiram: wiki("Khudiram_Bose", "Khudiram Bose"),
  quitIndia: wiki("Quit_India_Movement", "Quit India Movement"),
  rajendraPrasad: wiki("Rajendra_Prasad", "Rajendra Prasad"),
  ziradei: wiki("Ziradei"),
  jp: wiki("Jayaprakash_Narayan", "Jayaprakash Narayan"),
  orwell: wiki("George_Orwell", "George Orwell"),
  dinkar: wiki("Ramdhari_Singh_Dinkar", "Ramdhari Singh Dinkar"),
  simaria: wiki("Simaria"),
  renu: wiki("Phanishwar_Nath_Renu", "Phanishwar Nath Renu"),
  kabartal: wiki("Kabartal_Wetland", "Kabartal Wetland"),
  mahishi: wiki("Mahishi"),
  sonepur: wiki("Sonepur_Cattle_Fair", "Sonepur Cattle Fair"),
  kumhrar: wiki("Kumhrar"),
  motihari: wiki("Motihari"),
  pusa: wiki("Pusa"),
} satisfies Record<string, SourceRef>;

export const HISTORY_HERO: CultureImage = {
  src: "/history/history-hero.webp",
  width: 1600,
  height: 900,
  alt: {
    en: "Folk-art style map of North Bihar's rivers with an Ashokan pillar, a stupa, a monastery, indigo fields and boats on the Kosi",
    hi: "उत्तर बिहार की नदियों का लोक-कला शैली का नक्शा — अशोक स्तंभ, स्तूप, विहार, नील के खेत और कोसी में नावें",
  },
};

export const HISTORY_ERAS: HistoryEra[] = [
  {
    id: "videha",
    emoji: "🔥",
    years: { en: "Prehistory to c. 600 BCE", hi: "प्रागैतिहासिक काल से लगभग 600 ई.पू." },
    name: { en: "Videha and ancient Mithila", hi: "विदेह और प्राचीन मिथिला" },
    tagline: {
      en: "Neolithic farmers at Chirand, a sacred fire carried east, and philosophers at King Janaka's court.",
      hi: "चिरांद के नवपाषाण किसान, पूरब की ओर ले जाई गई पवित्र अग्नि और राजा जनक की सभा के दार्शनिक।",
    },
    image: img("era-videha", {
      en: "Scholars debating with palm-leaf manuscripts in an open pavilion beside a fire altar, Gangetic plain behind",
      hi: "खुले मंडप में अग्निकुंड के पास ताड़पत्र पांडुलिपियों के साथ शास्त्रार्थ करते विद्वान, पीछे गंगा का मैदान",
    }),
    districts: ["Saran", "Madhubani", "Sitamarhi", "Darbhanga"],
    sources: [SOURCES.chirand, SOURCES.shatapatha, SOURCES.videha, SOURCES.yajnavalkya, SOURCES.balirajgarh, SOURCES.punaura],
    chapters: [
      {
        id: "chirand",
        kicker: { en: "Chapter 1 · Before kingdoms", hi: "अध्याय 1 · राज्यों से पहले" },
        title: { en: "Chirand: four thousand years on one mound", hi: "चिरांद: एक टीले पर चार हज़ार साल" },
        body: {
          en: "On the north bank of the Ganga in Saran district, the mound at Chirand holds one of eastern India's longest records of village life. Excavations found stratified Neolithic, Chalcolithic and Iron Age settlements, from roughly 2500 BCE onwards, with farmers who grew wheat and used bone tools. People kept living here into Pala times, so a single trench cuts through thousands of years.",
          hi: "सारण ज़िले में गंगा के उत्तरी तट पर चिरांद का टीला पूर्वी भारत में ग्राम-जीवन के सबसे लंबे अभिलेखों में से एक है। खुदाई में लगभग 2500 ई.पू. से नवपाषाण, ताम्रपाषाण और लौह युग की परतदार बस्तियाँ मिलीं — यहाँ के किसान गेहूँ उगाते थे और हड्डी के औज़ार बनाते थे। पाल काल तक लोग यहाँ बसते रहे, इसलिए एक ही खुदाई हज़ारों साल पार कर जाती है।",
        },
        kids: {
          en: "At Chirand, people have lived on the same spot for more than 4,000 years! Diggers found their tools made of bone.",
          hi: "चिरांद में लोग एक ही जगह पर 4,000 साल से भी ज़्यादा समय से रहते आए हैं! खुदाई में उनके हड्डी के औज़ार मिले।",
        },
        fact: fact(
          { en: "Chirand's excavated layers run from about 2500 BCE, with habitation continuing to the Pala period.", hi: "चिरांद की खुदाई की परतें लगभग 2500 ई.पू. से शुरू होती हैं और बसावट पाल काल तक चलती रही।" },
          SOURCES.chirand
        ),
      },
      {
        id: "sadanira",
        kicker: { en: "Chapter 2 · A fire crosses the river", hi: "अध्याय 2 · नदी पार करती अग्नि" },
        title: { en: "Videgha Mathava and the Sadanira", hi: "विदेघ माथव और सदानीरा" },
        body: {
          en: "The Shatapatha Brahmana tells how King Videgha Mathava followed the sacred fire, Agni Vaishvanara, eastward until it stopped at the river Sadanira. The land beyond was marshy, and it was settled only after it was 'tasted by fire'. Scholars usually identify the Sadanira with the Gandak, and read the story as a memory of Vedic settlement moving east into what became Videha.",
          hi: "शतपथ ब्राह्मण में कथा है कि राजा विदेघ माथव पवित्र अग्नि वैश्वानर के पीछे पूरब की ओर चले, जो सदानीरा नदी पर जाकर रुकी। उसके पार की धरती दलदली थी और 'अग्नि से शुद्ध' होने के बाद ही बसाई गई। विद्वान प्रायः सदानीरा को गंडक मानते हैं और इस कथा को वैदिक बसावट के पूरब की ओर बढ़ने की स्मृति के रूप में पढ़ते हैं — यही क्षेत्र आगे विदेह कहलाया।",
        },
        kids: {
          en: "An old story says a king followed a magic fire to a river. The people crossed it and started farming the land — that land became Videha!",
          hi: "एक पुरानी कथा कहती है कि एक राजा जादुई अग्नि के पीछे-पीछे नदी तक गया। लोगों ने नदी पार की और खेती शुरू की — वही धरती विदेह बनी!",
        },
        fact: fact(
          { en: "The Videgha Mathava legend appears in the Shatapatha Brahmana (1.4.1), a later Vedic text.", hi: "विदेघ माथव की कथा शतपथ ब्राह्मण (1.4.1) में है, जो उत्तर वैदिक ग्रंथ है।" },
          SOURCES.shatapatha
        ),
      },
      {
        id: "janaka",
        kicker: { en: "Chapter 3 · The court of questions", hi: "अध्याय 3 · प्रश्नों की सभा" },
        title: { en: "Janaka, Yajnavalkya and Gargi", hi: "जनक, याज्ञवल्क्य और गार्गी" },
        body: {
          en: "In the Brihadaranyaka Upanishad, King Janaka of Videha hosts a great debate. The sage Yajnavalkya answers challenger after challenger, among them Gargi Vachaknavi, one of the earliest women thinkers named in Indian texts. Where Videha's capital Mithila stood is still debated: tradition places it at Janakpur in Nepal, while archaeologist Dilip Chakrabarti has suggested the fortified site of Balirajgarh in Madhubani. In the Ramayana tradition Sita is Janaka's daughter, and Punaura near Sitamarhi is revered as her birthplace.",
          hi: "बृहदारण्यक उपनिषद में विदेह के राजा जनक एक बड़े शास्त्रार्थ का आयोजन करते हैं। ऋषि याज्ञवल्क्य एक के बाद एक प्रश्नकर्ताओं को उत्तर देते हैं — इनमें गार्गी वाचक्नवी भी हैं, जो भारतीय ग्रंथों में नाम से दर्ज सबसे पुरानी महिला चिंतकों में से एक हैं। विदेह की राजधानी मिथिला कहाँ थी, इस पर आज भी बहस है: परंपरा इसे नेपाल के जनकपुर में मानती है, जबकि पुरातत्वविद दिलीप चक्रवर्ती ने मधुबनी के बलिराजगढ़ किले का सुझाव दिया है। रामायण परंपरा में सीता जनक की पुत्री हैं, और सीतामढ़ी के पास पुनौरा उनकी जन्मस्थली के रूप में पूजित है।",
        },
        kids: {
          en: "King Janaka loved big questions! Clever people came to his court to debate, and a wise woman named Gargi asked the hardest ones.",
          hi: "राजा जनक को बड़े सवाल बहुत पसंद थे! उनकी सभा में समझदार लोग बहस करने आते थे, और गार्गी नाम की विदुषी सबसे कठिन सवाल पूछती थीं।",
        },
        fact: fact(
          { en: "Balirajgarh's fortification dates to about 200 BCE and may be older; its identification with ancient Mithila is a proposal, not settled fact.", hi: "बलिराजगढ़ की किलेबंदी लगभग 200 ई.पू. की है और इससे पुरानी भी हो सकती है; इसे प्राचीन मिथिला मानना एक प्रस्ताव है, तय तथ्य नहीं।" },
          SOURCES.balirajgarh
        ),
      },
    ],
  },
  {
    id: "vajji",
    emoji: "🏛️",
    years: { en: "c. 600–450 BCE", hi: "लगभग 600–450 ई.पू." },
    name: { en: "The Vajji republic at Vaishali", hi: "वैशाली का वज्जि गणराज्य" },
    tagline: {
      en: "A league of clans that ruled through an assembly — often called one of the world's earliest republics.",
      hi: "कुलों का एक संघ जो सभा के ज़रिए शासन करता था — जिसे अक्सर दुनिया के शुरुआती गणराज्यों में गिना जाता है।",
    },
    image: img("era-vajji", {
      en: "Clan elders seated in rows in a timber-pillared assembly hall, a brick city and rampart visible outside",
      hi: "लकड़ी के खंभों वाले सभा-भवन में पंक्तियों में बैठे कुल-प्रमुख, बाहर ईंटों का नगर और परकोटा",
    }),
    districts: ["Vaishali", "Muzaffarpur"],
    sources: [SOURCES.vajji, SOURCES.vaishali, SOURCES.mahaparinibbana, SOURCES.ajatashatru],
    chapters: [
      {
        id: "assembly",
        kicker: { en: "Chapter 1 · Rule by assembly", hi: "अध्याय 1 · सभा का शासन" },
        title: { en: "A city without a single king", hi: "बिना एक राजा का नगर" },
        body: {
          en: "By the 6th century BCE the Vajji (Vrijji) league — the Licchavis, the Videhas and other clans — governed from Vaishali, near today's Basarh village. Instead of one hereditary king, heads of the leading clans met in an assembly hall (santhagara) and decided together. Buddhist texts list Vajji among the sixteen great states (mahajanapadas) of the time. It is often called one of the world's earliest republics; historians add that power lay with the clan elite, not with every resident.",
          hi: "छठी सदी ई.पू. तक वज्जि (वृज्जि) संघ — लिच्छवि, विदेह और अन्य कुल — आज के बसाढ़ गाँव के पास स्थित वैशाली से शासन करता था। एक वंशानुगत राजा की जगह प्रमुख कुलों के मुखिया सभा-भवन (संथागार) में मिलकर निर्णय लेते थे। बौद्ध ग्रंथ वज्जि को उस समय के सोलह महाजनपदों में गिनते हैं। इसे अक्सर दुनिया के शुरुआती गणराज्यों में गिना जाता है; इतिहासकार यह भी जोड़ते हैं कि सत्ता कुलीन कुलों के हाथ में थी, हर निवासी के नहीं।",
        },
        kids: {
          en: "In old Vaishali there was no single king. Leaders of many families sat together in a big hall and decided things by talking!",
          hi: "पुरानी वैशाली में एक राजा नहीं था। कई परिवारों के मुखिया एक बड़े भवन में बैठकर बातचीत से फ़ैसले करते थे!",
        },
        fact: fact(
          { en: "Vaishali was the capital of the Vajjika League, considered one of the first examples of a republic, from about the 6th century BCE.", hi: "वैशाली वज्जि संघ की राजधानी थी, जिसे लगभग छठी सदी ई.पू. से गणराज्य के शुरुआती उदाहरणों में माना जाता है।" },
          SOURCES.vaishali
        ),
      },
      {
        id: "seven-conditions",
        kicker: { en: "Chapter 2 · Advice and a war", hi: "अध्याय 2 · सीख और युद्ध" },
        title: { en: "The seven conditions — and Magadha's conquest", hi: "सात शर्तें — और मगध की विजय" },
        body: {
          en: "In the Mahaparinibbana Sutta, the Buddha says the Vajjis will not decline as long as they meet often and in large numbers, meet and part in harmony, keep their agreed laws, honour their elders, protect women, respect their shrines and support holy people. The neighbouring kingdom of Magadha wanted the Ganga trade. Its king Ajatashatru fought the Vajji league and conquered it in the 5th century BCE, and Vaishali became part of the growing Magadhan empire.",
          hi: "महापरिनिब्बान सुत्त में बुद्ध कहते हैं कि जब तक वज्जि बार-बार और बड़ी संख्या में मिलते रहेंगे, मेल से मिलेंगे और मेल से विदा होंगे, तय नियमों का पालन करेंगे, बुज़ुर्गों का सम्मान करेंगे, स्त्रियों की रक्षा करेंगे, अपने चैत्यों का आदर करेंगे और संतों की सहायता करेंगे, तब तक उनका पतन नहीं होगा। पड़ोसी मगध राज्य गंगा के व्यापार पर नज़र रखता था। उसके राजा अजातशत्रु ने वज्जि संघ से युद्ध कर 5वीं सदी ई.पू. में उसे जीत लिया, और वैशाली बढ़ते मगध साम्राज्य का हिस्सा बन गई।",
        },
        kids: {
          en: "The Buddha said Vaishali would stay strong if people kept meeting and agreeing together. Later the king of Magadha conquered it.",
          hi: "बुद्ध ने कहा था कि जब तक लोग मिलते-जुलते और मिलकर फ़ैसले करते रहेंगे, वैशाली मज़बूत रहेगी। बाद में मगध के राजा ने उसे जीत लिया।",
        },
        fact: fact(
          { en: "The 'seven conditions of welfare' for the Vajjis open the Mahaparinibbana Sutta of the Pali canon.", hi: "वज्जियों के 'कल्याण की सात शर्तें' पालि त्रिपिटक के महापरिनिब्बान सुत्त की शुरुआत में हैं।" },
          SOURCES.mahaparinibbana
        ),
      },
    ],
  },
  {
    id: "buddha-mahavira",
    emoji: "🪷",
    years: { en: "c. 6th–3rd century BCE", hi: "लगभग 6वीं–3री सदी ई.पू." },
    name: { en: "Mahavira, the Buddha and Ashoka", hi: "महावीर, बुद्ध और अशोक" },
    tagline: {
      en: "The birthplace of Mahavira, the Buddha's beloved Vaishali, and a line of Ashokan pillars across Champaran.",
      hi: "महावीर की जन्मभूमि, बुद्ध की प्रिय वैशाली, और चंपारण में अशोक स्तंभों की कतार।",
    },
    image: img("era-buddha", {
      en: "An Ashokan pillar with a lion capital beside a brick stupa and a water tank at dusk",
      hi: "साँझ के समय ईंटों के स्तूप और जलकुंड के पास सिंह-शीर्ष वाला अशोक स्तंभ",
    }),
    districts: ["Vaishali", "East Champaran", "West Champaran"],
    sources: [SOURCES.mahavira, SOURCES.vaishali, SOURCES.amrapali, SOURCES.council, SOURCES.kesariya, SOURCES.ashokaPillars, SOURCES.rampurva, SOURCES.nandangarh],
    chapters: [
      {
        id: "mahavira",
        kicker: { en: "Chapter 1 · The 24th Tirthankara", hi: "अध्याय 1 · 24वें तीर्थंकर" },
        title: { en: "Mahavira of Vaishali", hi: "वैशाली के महावीर" },
        body: {
          en: "Jain tradition holds that Vardhamana Mahavira, the 24th and last Tirthankara, was born at Kundagrama, identified as a suburb of ancient Vaishali — which is why he was also called Vesalie, 'of Vaishali'. According to Jain texts his mother Trishala came from the Licchavi nobility. The village of Basokund near Vaishali is honoured by Jains as his birthplace.",
          hi: "जैन परंपरा के अनुसार 24वें और अंतिम तीर्थंकर वर्धमान महावीर का जन्म कुंडग्राम में हुआ, जिसे प्राचीन वैशाली का एक उपनगर माना जाता है — इसीलिए उन्हें 'वेसालिए' यानी 'वैशाली के' भी कहा गया। जैन ग्रंथों के अनुसार उनकी माता त्रिशला लिच्छवि कुलीन वंश से थीं। वैशाली के पास बासोकुंड गाँव को जैन समुदाय उनकी जन्मस्थली के रूप में पूजता है।",
        },
        kids: {
          en: "Mahavira, a great teacher of the Jain faith, was born near Vaishali. He taught people to never hurt any living being.",
          hi: "जैन धर्म के महान गुरु महावीर का जन्म वैशाली के पास हुआ था। उन्होंने सिखाया कि किसी भी जीव को कष्ट मत दो।",
        },
        fact: fact(
          { en: "Mahavira was born in Kundagrama, identified as a suburb of Vaishali, and was therefore called Vesalie.", hi: "महावीर का जन्म कुंडग्राम में हुआ, जिसे वैशाली का उपनगर माना जाता है, इसलिए उन्हें 'वेसालिए' कहा गया।" },
          SOURCES.vaishali
        ),
      },
      {
        id: "buddha",
        kicker: { en: "Chapter 2 · The Buddha's city", hi: "अध्याय 2 · बुद्ध का नगर" },
        title: { en: "Amrapali's grove and the last journey", hi: "आम्रपाली का उपवन और अंतिम यात्रा" },
        body: {
          en: "The Buddha visited Vaishali several times. The courtesan Amrapali gave her mango grove to the monastic community there, and it was at Vaishali that he spoke of his approaching parinirvana before leaving for Kushinagar. The Licchavis received a share of his relics and enshrined them in a stupa; about a century later, by the traditional date in 383 BCE, the Second Buddhist Council met in Vaishali. At Kesariya in East Champaran stands one of India's largest stupas, about 32 metres high. Building there began in the 3rd century BCE, and it matches descriptions of the stupa the Licchavis raised for the alms bowl the Buddha gave them; the structure seen today is largely Pala-era.",
          hi: "बुद्ध कई बार वैशाली आए। गणिका आम्रपाली ने अपना आम्रवन यहाँ भिक्षु संघ को दान किया, और वैशाली में ही उन्होंने कुशीनगर जाने से पहले अपने निकट परिनिर्वाण की बात कही। लिच्छवियों को उनके अवशेषों का एक भाग मिला, जिसे उन्होंने स्तूप में स्थापित किया; लगभग एक सदी बाद, परंपरागत तिथि 383 ई.पू. में, दूसरी बौद्ध संगीति वैशाली में हुई। पूर्वी चंपारण के केसरिया में भारत के सबसे बड़े स्तूपों में से एक खड़ा है, लगभग 32 मीटर ऊँचा। यहाँ निर्माण तीसरी सदी ई.पू. में शुरू हुआ, और यह उस स्तूप के वर्णन से मेल खाता है जो लिच्छवियों ने बुद्ध के दिए भिक्षापात्र के लिए बनवाया था; आज दिखने वाली संरचना अधिकतर पाल-कालीन है।",
        },
        kids: {
          en: "The Buddha loved Vaishali. A lady named Amrapali gave him her mango garden, and people built giant round stupas to remember him.",
          hi: "बुद्ध को वैशाली बहुत प्रिय थी। आम्रपाली नाम की महिला ने उन्हें अपना आम का बगीचा दिया, और लोगों ने उनकी याद में बड़े गोल स्तूप बनाए।",
        },
        fact: fact(
          { en: "Kesariya Stupa is about 32 m (104 ft) high with a circumference of almost 120 m.", hi: "केसरिया स्तूप लगभग 32 मीटर (104 फ़ुट) ऊँचा है और इसकी परिधि लगभग 120 मीटर है।" },
          SOURCES.kesariya
        ),
      },
      {
        id: "ashoka",
        kicker: { en: "Chapter 3 · A road of pillars", hi: "अध्याय 3 · स्तंभों की सड़क" },
        title: { en: "Ashoka's pillars in Champaran and Vaishali", hi: "चंपारण और वैशाली में अशोक के स्तंभ" },
        body: {
          en: "In the 3rd century BCE the Mauryan emperor Ashoka raised polished sandstone pillars across his empire. Five stand in North Bihar: two at Rampurva, and one each at Vaishali (Kolhua), Lauriya Areraj and Lauriya Nandangarh. They may have marked the royal road from Pataliputra to Nepal. The Vaishali pillar still carries its single lion; of the Rampurva capitals, the lion is now in the Indian Museum, Kolkata, and the bull stands in Rashtrapati Bhavan, New Delhi.",
          hi: "तीसरी सदी ई.पू. में मौर्य सम्राट अशोक ने अपने साम्राज्य में चमकदार बलुआ पत्थर के स्तंभ लगवाए। इनमें से पाँच उत्तर बिहार में हैं: दो रामपुरवा में, और एक-एक वैशाली (कोल्हुआ), लौरिया अरेराज और लौरिया नंदनगढ़ में। संभव है कि ये पाटलिपुत्र से नेपाल जाने वाले राजमार्ग को चिह्नित करते थे। वैशाली स्तंभ पर आज भी अकेला सिंह विराजमान है; रामपुरवा के शीर्षों में सिंह अब कोलकाता के भारतीय संग्रहालय में और वृषभ नई दिल्ली के राष्ट्रपति भवन में है।",
        },
        kids: {
          en: "Emperor Ashoka put up tall shiny stone pillars, like signposts, along a road through Champaran. One still has a lion sitting on top!",
          hi: "सम्राट अशोक ने चंपारण से गुज़रती सड़क पर ऊँचे चमकदार पत्थर के स्तंभ लगवाए, जैसे रास्ता बताने वाले खंभे। एक पर आज भी शेर बैठा है!",
        },
        fact: fact(
          { en: "Five Ashokan pillars — two at Rampurva and one each at Vaishali, Lauriya Areraj and Lauriya Nandangarh — possibly marked the royal highway from Pataliputra to Nepal.", hi: "पाँच अशोक स्तंभ — दो रामपुरवा में और एक-एक वैशाली, लौरिया अरेराज व लौरिया नंदनगढ़ में — संभवतः पाटलिपुत्र से नेपाल के राजमार्ग को चिह्नित करते थे।" },
          SOURCES.ashokaPillars
        ),
      },
    ],
  },
  {
    id: "medieval-mithila",
    emoji: "📜",
    years: { en: "c. 750–1800 CE", hi: "लगभग 750–1800 ई." },
    name: { en: "Pala and medieval Mithila", hi: "पाल काल और मध्यकालीन मिथिला" },
    tagline: {
      en: "Monastic universities, the Karnat and Oiniwar kings, Vidyapati's songs, Navya-Nyaya logic and the Darbhanga Raj.",
      hi: "महाविहार, कर्णाट और ओइनवार राजा, विद्यापति के गीत, नव्य-न्याय और दरभंगा राज।",
    },
    image: img("era-medieval", {
      en: "Teachers and students with bundled manuscripts in a brick courtyard school with a lotus pond",
      hi: "कमल-तालाब वाले ईंटों के आँगन में बँधी पांडुलिपियों के साथ गुरु और विद्यार्थी",
    }),
    districts: ["Darbhanga", "Madhubani", "Samastipur"],
    sources: [SOURCES.pala, SOURCES.vikramashila, SOURCES.karnat, SOURCES.nanyadeva, SOURCES.oiniwar, SOURCES.vidyapati, SOURCES.gangesha, SOURCES.navyaNyaya, SOURCES.rajDarbhanga],
    chapters: [
      {
        id: "pala",
        kicker: { en: "Chapter 1 · Kings of learning", hi: "अध्याय 1 · विद्या के राजा" },
        title: { en: "The Palas and Vikramashila", hi: "पाल राजा और विक्रमशिला" },
        body: {
          en: "From the 8th to the 12th century the Pala kings ruled Bengal and Bihar and were great patrons of Buddhist learning. King Dharmapala founded the monastic university of Vikramashila between the late 8th and early 9th centuries. It lies at Antichak, on the Ganga's south bank in Bhagalpur district — just across the river from the north-bank plains, and part of the same world of scholars, manuscripts and pilgrims.",
          hi: "8वीं से 12वीं सदी तक पाल राजाओं ने बंगाल और बिहार पर शासन किया और बौद्ध विद्या के बड़े संरक्षक रहे। राजा धर्मपाल ने 8वीं सदी के अंत और 9वीं सदी की शुरुआत के बीच विक्रमशिला महाविहार की स्थापना की। यह भागलपुर ज़िले के अंतीचक में गंगा के दक्षिणी तट पर है — उत्तरी तट के मैदानों से बस नदी के उस पार, और विद्वानों, पांडुलिपियों व तीर्थयात्रियों की उसी दुनिया का हिस्सा।",
        },
        kids: {
          en: "Long ago, kings called the Palas built huge schools where students from many countries came to read books written on leaves.",
          hi: "बहुत पहले पाल राजाओं ने बड़े-बड़े विद्यालय बनाए, जहाँ कई देशों से विद्यार्थी पत्तों पर लिखी किताबें पढ़ने आते थे।",
        },
        fact: fact(
          { en: "Vikramashila was founded by King Dharmapala between the late 8th and early 9th centuries.", hi: "विक्रमशिला की स्थापना राजा धर्मपाल ने 8वीं सदी के अंत और 9वीं सदी की शुरुआत के बीच की।" },
          SOURCES.vikramashila
        ),
      },
      {
        id: "karnat-oiniwar",
        kicker: { en: "Chapter 2 · Mithila's own dynasties", hi: "अध्याय 2 · मिथिला के अपने राजवंश" },
        title: { en: "Karnat and Oiniwar kings, and Vidyapati", hi: "कर्णाट और ओइनवार राजा, और विद्यापति" },
        body: {
          en: "In 1097 Nanyadeva founded the Karnat dynasty, ruling Mithila from the citadel of Simraungadh on today's India–Nepal border. After Karnat rule ended in the 1320s, the Oiniwar dynasty governed from 1325 to 1526. At the Oiniwar court the poet Vidyapati wrote songs in Maithili, the language of the people, rather than only in Sanskrit; they are still sung at Mithila weddings. Vidyapati Nagar in Samastipur is named after him and, by tradition, is where he died.",
          hi: "1097 में नान्यदेव ने कर्णाट वंश की स्थापना की और आज की भारत–नेपाल सीमा पर स्थित सिमरौनगढ़ किले से मिथिला पर शासन किया। 1320 के दशक में कर्णाट शासन ख़त्म होने के बाद ओइनवार वंश ने 1325 से 1526 तक शासन किया। ओइनवार दरबार में कवि विद्यापति ने केवल संस्कृत ही नहीं, जनता की भाषा मैथिली में गीत लिखे, जो आज भी मिथिला के विवाहों में गाए जाते हैं। समस्तीपुर का विद्यापति नगर उन्हीं के नाम पर है और परंपरा के अनुसार यहीं उनका देहांत हुआ।",
        },
        kids: {
          en: "Mithila had its own kings for hundreds of years. The poet Vidyapati wrote songs in Maithili that grandmothers still sing today!",
          hi: "मिथिला के सैकड़ों साल तक अपने राजा रहे। कवि विद्यापति ने मैथिली में गीत लिखे जो दादी-नानी आज भी गाती हैं!",
        },
        fact: fact(
          { en: "The Karnat dynasty was established in 1097 CE by Nanyadeva, with its main centre at Simraungadh.", hi: "कर्णाट वंश की स्थापना 1097 ई. में नान्यदेव ने की, जिसका मुख्य केंद्र सिमरौनगढ़ था।" },
          SOURCES.karnat
        ),
      },
      {
        id: "nyaya-darbhanga",
        kicker: { en: "Chapter 3 · Logic and a royal house", hi: "अध्याय 3 · तर्कशास्त्र और राजघराना" },
        title: { en: "Navya-Nyaya and the Darbhanga Raj", hi: "नव्य-न्याय और दरभंगा राज" },
        body: {
          en: "Around the 14th century the Mithila philosopher Gangesha wrote the Tattvachintamani, the founding text of Navya-Nyaya, the 'new logic' that shaped Indian philosophy for centuries. In 1557 the Mughal emperor Akbar recognised Mahesh Thakur as ruler of Mithila, beginning the Khandavala house later known as the Darbhanga Raj. Maharaja Pratap Singh (r. 1760–1776) moved its capital to Darbhanga, where the walled Rambagh fort and later palaces such as Anand Bagh still stand.",
          hi: "लगभग 14वीं सदी में मिथिला के दार्शनिक गंगेश ने 'तत्त्वचिंतामणि' लिखी, जो नव्य-न्याय का आधार ग्रंथ है — वह 'नया तर्कशास्त्र' जिसने सदियों तक भारतीय दर्शन को दिशा दी। 1557 में मुग़ल बादशाह अकबर ने महेश ठाकुर को मिथिला का शासक माना, जिससे खंडवाला घराने की शुरुआत हुई, जो आगे दरभंगा राज कहलाया। महाराजा प्रताप सिंह (शासन 1760–1776) ने राजधानी दरभंगा में स्थानांतरित की, जहाँ परकोटे वाला रामबाग किला और आनंद बाग जैसे बाद के महल आज भी खड़े हैं।",
        },
        kids: {
          en: "A clever thinker from Mithila named Gangesha wrote a famous book about how to argue correctly. Later, Darbhanga got its own palace and fort!",
          hi: "मिथिला के गंगेश नाम के विद्वान ने सही तर्क करने पर एक प्रसिद्ध किताब लिखी। बाद में दरभंगा में अपना महल और किला बना!",
        },
        fact: fact(
          { en: "Akbar declared Mahesh Thakur ruler of Mithila in 1557; Pratap Singh later shifted the capital to Darbhanga.", hi: "अकबर ने 1557 में महेश ठाकुर को मिथिला का शासक घोषित किया; बाद में प्रताप सिंह ने राजधानी दरभंगा में स्थानांतरित की।" },
          SOURCES.rajDarbhanga
        ),
      },
    ],
  },
  {
    id: "champaran-1917",
    emoji: "🌿",
    years: { en: "1917–1918", hi: "1917–1918" },
    name: { en: "Champaran Satyagraha", hi: "चंपारण सत्याग्रह" },
    tagline: {
      en: "Indigo farmers, a persistent invitation, and Gandhi's first satyagraha in India.",
      hi: "नील के किसान, एक ज़िद्दी निमंत्रण, और भारत में गांधी का पहला सत्याग्रह।",
    },
    image: img("era-champaran", {
      en: "Indigo fields and a factory chimney, with farmers queuing under a banyan tree to give statements to volunteers",
      hi: "नील के खेत और कारखाने की चिमनी, बरगद के नीचे स्वयंसेवकों को बयान देने के लिए कतार में खड़े किसान",
    }),
    districts: ["East Champaran", "West Champaran"],
    sources: [SOURCES.champaran, SOURCES.rajKumarShukla, SOURCES.gandhiAutobiography],
    chapters: [
      {
        id: "indigo",
        kicker: { en: "Chapter 1 · Blue fields", hi: "अध्याय 1 · नीले खेत" },
        title: { en: "The tinkathia system", hi: "तिनकठिया प्रथा" },
        body: {
          en: "Under colonial-era tenancy terms, many Champaran farmers had to grow indigo for European planters on part of their land — three kathas in every twenty under the tinkathia system. When German synthetic dye collapsed the indigo market, planters demanded higher rents or payments to release tenants from the crop. Raj Kumar Shukla, a local cultivator, kept pressing Gandhi to come and see for himself.",
          hi: "औपनिवेशिक दौर की बटाई शर्तों के तहत चंपारण के कई किसानों को अपनी ज़मीन के एक हिस्से पर यूरोपीय निलहों के लिए नील उगानी पड़ती थी — तिनकठिया प्रथा में हर बीस कट्ठे में तीन कट्ठे। जब जर्मनी के कृत्रिम रंग ने नील का बाज़ार गिरा दिया, तो निलहों ने किसानों को इस फ़सल से छुटकारा देने के बदले ज़्यादा लगान या रकम माँगी। स्थानीय किसान राजकुमार शुक्ल गांधी जी से बार-बार आग्रह करते रहे कि वे ख़ुद आकर देखें।",
        },
        kids: {
          en: "Farmers in Champaran were forced to grow a blue-dye plant called indigo. A farmer named Raj Kumar Shukla asked Gandhi ji again and again to come and help.",
          hi: "चंपारण के किसानों को ज़बरदस्ती नील नाम का पौधा उगाना पड़ता था, जिससे नीला रंग बनता था। राजकुमार शुक्ल नाम के किसान ने गांधी जी से बार-बार मदद के लिए आने को कहा।",
        },
        fact: fact(
          { en: "Tenants were forced to grow indigo on a portion of their land under the panchkathia or teenkathia system.", hi: "पंचकठिया या तिनकठिया प्रथा के तहत किसानों को ज़मीन के एक हिस्से पर नील उगाने के लिए मजबूर किया जाता था।" },
          SOURCES.champaran
        ),
      },
      {
        id: "satyagraha",
        kicker: { en: "Chapter 2 · Truth, written down", hi: "अध्याय 2 · लिखा गया सच" },
        title: { en: "Motihari, 1917", hi: "मोतिहारी, 1917" },
        body: {
          en: "Gandhi reached Champaran in April 1917. Ordered to leave the district, he declined and said he would accept the penalty; the case was withdrawn. With Rajendra Prasad, Brajkishore Prasad, Mazharul Haque, J. B. Kripalani, Anugrah Narayan Sinha and others, he recorded the statements of thousands of farmers. A government inquiry followed, with Gandhi as a member, and the tinkathia system was dismantled. Within a decade the planters had left. It was the first satyagraha Gandhi led in India.",
          hi: "गांधी जी अप्रैल 1917 में चंपारण पहुँचे। ज़िला छोड़ने का आदेश मिला तो उन्होंने मना कर दिया और कहा कि वे सज़ा स्वीकार करेंगे; मुक़दमा वापस ले लिया गया। राजेंद्र प्रसाद, ब्रजकिशोर प्रसाद, मज़हरुल हक़, जे. बी. कृपलानी, अनुग्रह नारायण सिन्हा और अन्य साथियों के साथ उन्होंने हज़ारों किसानों के बयान दर्ज किए। इसके बाद सरकारी जाँच हुई जिसमें गांधी जी सदस्य थे, और तिनकठिया प्रथा ख़त्म हुई। एक दशक के भीतर निलहे चले गए। यह भारत में गांधी जी के नेतृत्व वाला पहला सत्याग्रह था।",
        },
        kids: {
          en: "Gandhi ji and his friends wrote down what thousands of farmers said. Without any fighting, the unfair rule was stopped!",
          hi: "गांधी जी और उनके साथियों ने हज़ारों किसानों की बातें लिखीं। बिना लड़ाई के, अन्यायपूर्ण नियम बंद हो गया!",
        },
        fact: fact(
          { en: "The Champaran Satyagraha of 1917 was the first satyagraha movement led by Gandhi in India, and it led to the dismantling of the teenkathia system.", hi: "1917 का चंपारण सत्याग्रह भारत में गांधी के नेतृत्व वाला पहला सत्याग्रह था, जिससे तिनकठिया प्रथा ख़त्म हुई।" },
          SOURCES.champaran
        ),
      },
      {
        id: "schools",
        kicker: { en: "Chapter 3 · After the victory", hi: "अध्याय 3 · जीत के बाद" },
        title: { en: "Village schools", hi: "गाँव के विद्यालय" },
        body: {
          en: "Gandhi wanted more than a legal win. Volunteers opened village schools in Champaran — his autobiography names Barharwa, Bhitiharwa and Madhuban — and worked on sanitation and health. Kasturba Gandhi taught and worked among the women at Bhitiharwa in West Champaran, where an ashram is preserved today.",
          hi: "गांधी जी केवल क़ानूनी जीत से संतुष्ट नहीं थे। स्वयंसेवकों ने चंपारण में गाँव के विद्यालय खोले — उनकी आत्मकथा में बड़हरवा, भितिहरवा और मधुबन के नाम हैं — और सफ़ाई व स्वास्थ्य पर काम किया। कस्तूरबा गांधी ने पश्चिमी चंपारण के भितिहरवा में महिलाओं के बीच पढ़ाया और काम किया, जहाँ आज भी आश्रम संरक्षित है।",
        },
        kids: {
          en: "After the farmers won, Gandhi ji's team opened schools in villages, and Kasturba ji taught there too.",
          hi: "किसानों की जीत के बाद गांधी जी की टीम ने गाँवों में विद्यालय खोले, और कस्तूरबा जी ने भी वहाँ पढ़ाया।",
        },
        fact: { text: { en: "Gandhi describes the Champaran village schools in Part V of his autobiography.", hi: "गांधी जी ने अपनी आत्मकथा के पाँचवें भाग में चंपारण के गाँव-विद्यालयों का वर्णन किया है।" }, source: SOURCES.gandhiAutobiography.label },
      },
    ],
  },
  {
    id: "earthquake-1934",
    emoji: "🌍",
    years: { en: "15 January 1934", hi: "15 जनवरी 1934" },
    name: { en: "The 1934 earthquake", hi: "1934 का भूकंप" },
    tagline: {
      en: "A magnitude-8 quake flattened towns from Muzaffarpur to Munger — and changed what Bihar remembers.",
      hi: "8 तीव्रता के भूकंप ने मुज़फ़्फ़रपुर से मुंगेर तक शहर ढहा दिए — और बिहार की स्मृति बदल दी।",
    },
    image: img("era-earthquake", {
      en: "Villagers and volunteers rebuilding among cracked brick houses and sand-filled fissures after the 1934 earthquake",
      hi: "1934 के भूकंप के बाद दरकी ईंटों के घरों और रेत भरी दरारों के बीच पुनर्निर्माण करते ग्रामीण और स्वयंसेवक",
    }),
    districts: ["Muzaffarpur", "Darbhanga", "Madhubani", "Samastipur", "East Champaran", "Begusarai"],
    sources: [SOURCES.earthquake, SOURCES.iari, SOURCES.anandBagh, SOURCES.rajendraPrasad, SOURCES.archer],
    chapters: [
      {
        id: "quake",
        kicker: { en: "Chapter 1 · 2:13 in the afternoon", hi: "अध्याय 1 · दोपहर 2:13 बजे" },
        title: { en: "The ground turned to water", hi: "जब धरती पानी बन गई" },
        body: {
          en: "At about 2:13 pm on 15 January 1934, a magnitude-8.0 earthquake struck Nepal and North Bihar. Munger and Muzaffarpur were destroyed, and Darbhanga, Motihari and Madhubani were badly hit. Across the soft alluvial plain the ground liquefied: fields cracked open and spurted sand and water. Between 10,700 and 12,000 people died, 7,253 of them recorded in Bihar.",
          hi: "15 जनवरी 1934 को दोपहर लगभग 2:13 बजे नेपाल और उत्तर बिहार में 8.0 तीव्रता का भूकंप आया। मुंगेर और मुज़फ़्फ़रपुर तबाह हो गए, और दरभंगा, मोतिहारी व मधुबनी को भारी नुक़सान हुआ। नरम जलोढ़ मैदान में ज़मीन तरल-सी हो गई: खेतों में दरारें पड़ीं और उनसे रेत व पानी फूट पड़ा। 10,700 से 12,000 लोगों की मृत्यु हुई, जिनमें 7,253 बिहार में दर्ज हुईं।",
        },
        kids: {
          en: "In 1934 a huge earthquake shook North Bihar. Houses fell and sand and water bubbled up from the fields. People worked together to rebuild.",
          hi: "1934 में उत्तर बिहार में बहुत बड़ा भूकंप आया। घर गिर गए और खेतों से रेत-पानी उबल पड़ा। लोगों ने मिलकर फिर से सब बनाया।",
        },
        fact: fact(
          { en: "The 15 January 1934 earthquake had magnitude 8.0; deaths numbered 10,700–12,000, with 7,253 recorded in Bihar.", hi: "15 जनवरी 1934 के भूकंप की तीव्रता 8.0 थी; 10,700–12,000 मौतें हुईं, जिनमें 7,253 बिहार में दर्ज हुईं।" },
          SOURCES.earthquake
        ),
      },
      {
        id: "aftermath",
        kicker: { en: "Chapter 2 · What changed", hi: "अध्याय 2 · क्या बदला" },
        title: { en: "Relief, a moved institute, and painted walls", hi: "राहत, एक स्थानांतरित संस्थान और रंगी दीवारें" },
        body: {
          en: "Rajendra Prasad, in jail when the quake struck, was released two days later and on 17 January set up the Bihar Central Relief Committee; Anugrah Narayan Sinha had led relief in the meantime. The quake also redrew institutions: the Imperial Agricultural Research Institute at Pusa in Samastipur was badly damaged and moved to Delhi in 1936 — which is why India's national agriculture institute is still called the 'Pusa Institute'. In Darbhanga, Anand Bagh Palace was severely damaged and rebuilt. And in Madhubani's broken houses the British officer W. G. Archer, surveying the damage, saw painted interior walls; his 1949 article brought what the world now calls Madhubani painting to wider attention.",
          hi: "भूकंप के समय राजेंद्र प्रसाद जेल में थे; दो दिन बाद रिहा होकर उन्होंने 17 जनवरी को बिहार केंद्रीय राहत समिति बनाई, तब तक अनुग्रह नारायण सिन्हा ने राहत कार्य संभाला। भूकंप ने संस्थानों का नक्शा भी बदल दिया: समस्तीपुर के पूसा में स्थित इंपीरियल एग्रीकल्चरल रिसर्च इंस्टीट्यूट बुरी तरह क्षतिग्रस्त हुआ और 1936 में दिल्ली चला गया — इसीलिए भारत का राष्ट्रीय कृषि संस्थान आज भी 'पूसा इंस्टीट्यूट' कहलाता है। दरभंगा में आनंद बाग महल बुरी तरह क्षतिग्रस्त होकर फिर बना। और मधुबनी के टूटे घरों में नुक़सान का सर्वेक्षण कर रहे ब्रिटिश अधिकारी डब्ल्यू. जी. आर्चर ने भीतर की रंगी दीवारें देखीं; उनके 1949 के लेख ने उस कला को व्यापक पहचान दिलाई जिसे आज दुनिया मधुबनी चित्रकला कहती है।",
        },
        kids: {
          en: "After the earthquake, a famous farm-science school moved from Pusa to Delhi — and that's why it's still called 'Pusa'!",
          hi: "भूकंप के बाद खेती-विज्ञान का एक प्रसिद्ध संस्थान पूसा से दिल्ली चला गया — इसीलिए उसका नाम आज भी 'पूसा' है!",
        },
        fact: fact(
          { en: "The institute began at Pusa, Bihar, and after the 1934 earthquake was relocated to Delhi in 1936.", hi: "यह संस्थान पूसा (बिहार) में शुरू हुआ और 1934 के भूकंप के बाद 1936 में दिल्ली ले जाया गया।" },
          SOURCES.iari
        ),
      },
    ],
  },
  {
    id: "kosi",
    emoji: "🌊",
    years: { en: "Centuries to today", hi: "सदियों से आज तक" },
    name: { en: "The Kosi, river of change", hi: "कोसी, बदलाव की नदी" },
    tagline: {
      en: "A river that wanders across its fan, a barrage and embankments, and the breach of 2008.",
      hi: "अपने पंखे पर भटकती नदी, बराज और तटबंध, और 2008 की दरार।",
    },
    image: img("era-kosi", {
      en: "The braided Kosi in monsoon, with an earthen embankment, country boats and a village on raised ground",
      hi: "मानसून में कई धाराओं वाली कोसी, मिट्टी का तटबंध, देसी नावें और ऊँची ज़मीन पर बसा गाँव",
    }),
    districts: ["Supaul", "Saharsa", "Madhepura", "Araria", "Purnia", "Khagaria"],
    sources: [SOURCES.kosi, SOURCES.kosiBarrage, SOURCES.flood2008],
    chapters: [
      {
        id: "walks",
        kicker: { en: "Chapter 1 · A river that walks", hi: "अध्याय 1 · चलती हुई नदी" },
        title: { en: "Saptakoshi and its moving channels", hi: "सप्तकोसी और उसकी बदलती धाराएँ" },
        body: {
          en: "The Kosi gathers seven Himalayan rivers in Nepal — hence 'Saptakoshi' — and carries a huge load of silt onto one of the largest alluvial fans in the world. Studies describe channel shifts of more than 120 km over the past 250 years through at least twelve major courses: in the 18th century it flowed near Purnia, today west of Saharsa. A review of old maps argues the pattern was more back-and-forth than a steady westward march. Either way, villages, fields and family stories moved with it, earning it the name 'Sorrow of Bihar'.",
          hi: "कोसी नेपाल में हिमालय की सात नदियों को समेटती है — इसीलिए 'सप्तकोसी' — और भारी गाद दुनिया के सबसे बड़े जलोढ़ पंखों में से एक पर बिछाती है। अध्ययनों के अनुसार पिछले 250 वर्षों में कम-से-कम बारह प्रमुख धाराओं से होते हुए इसकी धारा 120 किमी से ज़्यादा खिसकी है: 18वीं सदी में यह पूर्णिया के पास बहती थी, आज सहरसा के पश्चिम में। पुराने नक्शों की एक समीक्षा कहती है कि यह बदलाव लगातार पश्चिम की ओर नहीं, बल्कि आगे-पीछे होता रहा। जो भी हो, गाँव, खेत और परिवारों की कहानियाँ इसके साथ खिसकती रहीं — इसीलिए इसे 'बिहार का शोक' कहा गया।",
        },
        kids: {
          en: "The Kosi river likes to change its path! Over many years it has moved more than 100 km, and villages had to move with it.",
          hi: "कोसी नदी को अपना रास्ता बदलना पसंद है! कई सालों में यह 100 किमी से ज़्यादा खिसक गई, और गाँवों को भी इसके साथ हटना पड़ा।",
        },
        fact: fact(
          { en: "The Kosi fan shows lateral channel shifting exceeding 120 km in the past 250 years, via at least twelve major channels.", hi: "कोसी के पंखे में पिछले 250 वर्षों में कम-से-कम बारह प्रमुख धाराओं के ज़रिए 120 किमी से अधिक का पार्श्व खिसकाव दिखता है।" },
          SOURCES.kosi
        ),
      },
      {
        id: "barrage",
        kicker: { en: "Chapter 2 · Taming the river", hi: "अध्याय 2 · नदी को बाँधना" },
        title: { en: "The 1954 agreement, barrage and embankments", hi: "1954 का समझौता, बराज और तटबंध" },
        body: {
          en: "India and Nepal signed the Kosi Agreement on 25 April 1954. A 56-gate barrage was built between 1958 and 1962 just inside Nepal, near Birpur in Supaul, and long embankments were raised to hold the river in place. They reduced flooding for many villages, but silt kept settling between the embankments, and families trapped inside them still face floods every monsoon.",
          hi: "भारत और नेपाल ने 25 अप्रैल 1954 को कोसी समझौते पर हस्ताक्षर किए। 1958 से 1962 के बीच सुपौल के बीरपुर के पास, नेपाल की सीमा के ठीक भीतर, 56 फाटकों वाला बराज बना और नदी को एक जगह रोकने के लिए लंबे तटबंध खड़े किए गए। इनसे कई गाँवों में बाढ़ कम हुई, पर तटबंधों के बीच गाद जमती रही, और उनके भीतर फँसे परिवार आज भी हर मानसून बाढ़ झेलते हैं।",
        },
        kids: {
          en: "People built a big gate called a barrage and long mud walls to keep the Kosi in one place.",
          hi: "लोगों ने कोसी को एक जगह रोकने के लिए बराज नाम का बड़ा फाटक और लंबी मिट्टी की दीवारें बनाईं।",
        },
        fact: fact(
          { en: "The Koshi Barrage was built between 1958 and 1962 after the Koshi Agreement of 25 April 1954; it has 56 gates.", hi: "कोसी बराज 25 अप्रैल 1954 के कोसी समझौते के बाद 1958 से 1962 के बीच बना; इसमें 56 फाटक हैं।" },
          SOURCES.kosiBarrage
        ),
      },
      {
        id: "breach-2008",
        kicker: { en: "Chapter 3 · Living memory", hi: "अध्याय 3 · जीवित स्मृति" },
        title: { en: "The Kusaha breach, 2008", hi: "कुसहा की दरार, 2008" },
        body: {
          en: "On 18 August 2008 the eastern Kosi embankment broke at Kusaha, near the India–Nepal border. The river swung back into an old course and flooded areas that had not flooded for decades — across Supaul, Saharsa, Madhepura, Araria and Purnia. More than 2.3 million people were affected. For many families in the Kosi belt, history is not the distant past: it is 2008.",
          hi: "18 अगस्त 2008 को भारत–नेपाल सीमा के पास कुसहा में कोसी का पूर्वी तटबंध टूट गया। नदी अपनी पुरानी धारा में लौट गई और सुपौल, सहरसा, मधेपुरा, अररिया और पूर्णिया के उन इलाक़ों को डुबो दिया जहाँ दशकों से बाढ़ नहीं आई थी। 23 लाख से अधिक लोग प्रभावित हुए। कोसी क्षेत्र के कई परिवारों के लिए इतिहास दूर का अतीत नहीं — 2008 है।",
        },
        kids: {
          en: "In 2008 the Kosi broke through its mud wall and flooded many villages. Lots of people helped the families who lost their homes.",
          hi: "2008 में कोसी ने अपनी मिट्टी की दीवार तोड़ दी और कई गाँव डूब गए। बहुत लोगों ने बेघर परिवारों की मदद की।",
        },
        fact: fact(
          { en: "The Koshi embankment near the Indo-Nepal border broke on 18 August 2008; the flood affected over 2.3 million people in north Bihar.", hi: "भारत–नेपाल सीमा के पास कोसी तटबंध 18 अगस्त 2008 को टूटा; बाढ़ से उत्तर बिहार में 23 लाख से अधिक लोग प्रभावित हुए।" },
          SOURCES.flood2008
        ),
      },
    ],
  },
  {
    id: "freedom",
    emoji: "🇮🇳",
    years: { en: "1908–1974", hi: "1908–1974" },
    name: { en: "Freedom movement and after", hi: "स्वतंत्रता आंदोलन और उसके बाद" },
    tagline: {
      en: "Muzaffarpur 1908, Quit India 1942, and the sons of Siwan and Saran who shaped the Republic.",
      hi: "मुज़फ़्फ़रपुर 1908, भारत छोड़ो 1942, और सिवान-सारण के वे सपूत जिन्होंने गणराज्य को आकार दिया।",
    },
    image: img("era-freedom", {
      en: "Villagers, students and women marching with plain tricolour flags through a small North Bihar market town",
      hi: "उत्तर बिहार के एक छोटे बाज़ार-कस्बे से सादे तिरंगे झंडे लेकर गुज़रते ग्रामीण, विद्यार्थी और महिलाएँ",
    }),
    districts: ["Muzaffarpur", "Siwan", "Saran", "Begusarai"],
    sources: [SOURCES.khudiram, SOURCES.quitIndia, SOURCES.rajendraPrasad, SOURCES.jp, SOURCES.dinkar],
    chapters: [
      {
        id: "muzaffarpur-1908",
        kicker: { en: "Chapter 1 · Muzaffarpur, 1908", hi: "अध्याय 1 · मुज़फ़्फ़रपुर, 1908" },
        title: { en: "Khudiram Bose and Prafulla Chaki", hi: "खुदीराम बोस और प्रफुल्ल चाकी" },
        body: {
          en: "On 30 April 1908, two young revolutionaries from Bengal, Khudiram Bose and Prafulla Chaki, threw bombs at a carriage in Muzaffarpur that they believed carried the magistrate Douglas Kingsford. He was in another carriage; two British women were killed. Prafulla Chaki shot himself before he could be arrested. Khudiram, aged 18, was tried and hanged in Muzaffarpur jail on 11 August 1908, and became one of the youngest martyrs of the freedom struggle.",
          hi: "30 अप्रैल 1908 को बंगाल के दो युवा क्रांतिकारियों, खुदीराम बोस और प्रफुल्ल चाकी ने मुज़फ़्फ़रपुर में एक बग्घी पर बम फेंका, जिसमें उन्हें मजिस्ट्रेट डगलस किंग्सफ़ोर्ड के होने का विश्वास था। किंग्सफ़ोर्ड दूसरी बग्घी में थे; दो ब्रिटिश महिलाओं की मृत्यु हुई। प्रफुल्ल चाकी ने गिरफ़्तारी से पहले ख़ुद को गोली मार ली। 18 वर्षीय खुदीराम पर मुक़दमा चला और 11 अगस्त 1908 को मुज़फ़्फ़रपुर जेल में उन्हें फाँसी दी गई — वे स्वतंत्रता संग्राम के सबसे युवा शहीदों में से एक बने।",
        },
        kids: {
          en: "Khudiram Bose was only 18 when he gave his life for India's freedom in Muzaffarpur. People still sing songs about him.",
          hi: "खुदीराम बोस सिर्फ़ 18 साल के थे जब उन्होंने मुज़फ़्फ़रपुर में भारत की आज़ादी के लिए जान दी। लोग आज भी उन पर गीत गाते हैं।",
        },
        fact: fact(
          { en: "In the Muzaffarpur case, the bombs meant for Magistrate Kingsford killed two British women; Prafulla Chaki shot himself before arrest.", hi: "मुज़फ़्फ़रपुर मामले में मजिस्ट्रेट किंग्सफ़ोर्ड के लिए फेंके गए बमों से दो ब्रिटिश महिलाओं की मृत्यु हुई; प्रफुल्ल चाकी ने गिरफ़्तारी से पहले ख़ुद को गोली मार ली।" },
          SOURCES.khudiram
        ),
      },
      {
        id: "quit-india",
        kicker: { en: "Chapter 2 · August 1942", hi: "अध्याय 2 · अगस्त 1942" },
        title: { en: "Quit India in the villages", hi: "गाँवों में भारत छोड़ो" },
        body: {
          en: "When the Congress leadership was arrested in August 1942, Bihar became one of the strongest centres of the Quit India uprising. Across North Bihar, villagers and students cut telegraph lines, blocked railways and marched on police stations and government buildings; colonial authorities answered with mass arrests and firing. Jayaprakash Narayan, born in Sitab Diara on the Ganga in what was then Chhapra (Saran) district, escaped from Hazaribagh jail that November and became a hero of the underground movement.",
          hi: "अगस्त 1942 में कांग्रेस नेतृत्व की गिरफ़्तारी के बाद बिहार भारत छोड़ो आंदोलन के सबसे मज़बूत केंद्रों में से एक बन गया। पूरे उत्तर बिहार में ग्रामीणों और विद्यार्थियों ने तार की लाइनें काटीं, रेल रोकी और थानों व सरकारी भवनों की ओर कूच किया; औपनिवेशिक सरकार ने सामूहिक गिरफ़्तारियों और गोलीबारी से जवाब दिया। तत्कालीन छपरा (सारण) ज़िले के गंगा किनारे सिताब दियारा में जन्मे जयप्रकाश नारायण उसी नवंबर हज़ारीबाग जेल से निकल भागे और भूमिगत आंदोलन के नायक बने।",
        },
        kids: {
          en: "In 1942 people all over North Bihar said 'Quit India!' to the British, even though it was very dangerous.",
          hi: "1942 में पूरे उत्तर बिहार में लोगों ने अंग्रेज़ों से कहा 'भारत छोड़ो!', भले ही यह बहुत ख़तरनाक था।",
        },
        fact: fact(
          { en: "Across India, Quit India protesters cut telegraph wires and attacked rail lines and police stations; the greatest level of unrest was in Bihar.", hi: "भारत छोड़ो आंदोलन में देश भर में तार काटे गए और रेल लाइनों व थानों पर हमले हुए; सबसे ज़्यादा उथल-पुथल बिहार में हुई।" },
          SOURCES.quitIndia
        ),
      },
      {
        id: "republic",
        kicker: { en: "Chapter 3 · Building the Republic", hi: "अध्याय 3 · गणराज्य का निर्माण" },
        title: { en: "From Ziradei to Rashtrapati Bhavan", hi: "जीरादेई से राष्ट्रपति भवन तक" },
        body: {
          en: "Rajendra Prasad, born in 1884 at Ziradei in Siwan district and a key figure in Champaran, presided over the Constituent Assembly and became India's first President in 1950. Ramdhari Singh 'Dinkar', born at Simaria in Begusarai, became the voice of national poetry. In 1974 Jayaprakash Narayan led the Bihar movement that grew into a national campaign for clean government.",
          hi: "1884 में सिवान ज़िले के जीरादेई में जन्मे और चंपारण के प्रमुख सहयोगी राजेंद्र प्रसाद ने संविधान सभा की अध्यक्षता की और 1950 में भारत के पहले राष्ट्रपति बने। बेगूसराय के सिमरिया में जन्मे रामधारी सिंह 'दिनकर' राष्ट्रीय कविता की आवाज़ बने। 1974 में जयप्रकाश नारायण ने बिहार आंदोलन का नेतृत्व किया, जो स्वच्छ शासन के राष्ट्रीय अभियान में बदल गया।",
        },
        kids: {
          en: "India's very first President, Dr Rajendra Prasad, was born in a village called Ziradei in Siwan!",
          hi: "भारत के सबसे पहले राष्ट्रपति डॉ. राजेंद्र प्रसाद का जन्म सिवान के जीरादेई गाँव में हुआ था!",
        },
        fact: fact(
          { en: "Rajendra Prasad was the first President of India (1950–1962) and president of the Constituent Assembly.", hi: "राजेंद्र प्रसाद भारत के पहले राष्ट्रपति (1950–1962) और संविधान सभा के अध्यक्ष थे।" },
          SOURCES.rajendraPrasad
        ),
      },
    ],
  },
];

export const TIMELINE: TimelineEvent[] = [
  { id: "chirand", sortYear: -2500, when: { en: "c. 2500 BCE", hi: "लगभग 2500 ई.पू." }, era: "videha", certainty: "approx", source: SOURCES.chirand,
    text: { en: "Neolithic farmers settle at Chirand on the Ganga's north bank (Saran).", hi: "सारण में गंगा के उत्तरी तट पर चिरांद में नवपाषाण किसान बसते हैं।" },
    kids: { en: "Farmers start a village at Chirand.", hi: "चिरांद में किसान गाँव बसाते हैं।" } },
  { id: "sadanira", sortYear: -800, when: { en: "Later Vedic age", hi: "उत्तर वैदिक काल" }, era: "videha", certainty: "tradition", source: SOURCES.shatapatha,
    text: { en: "Shatapatha Brahmana: Videgha Mathava carries the sacred fire east across the Sadanira (Gandak).", hi: "शतपथ ब्राह्मण: विदेघ माथव पवित्र अग्नि को सदानीरा (गंडक) के पार पूरब ले जाते हैं।" } },
  { id: "janaka", sortYear: -700, when: { en: "c. 700 BCE", hi: "लगभग 700 ई.पू." }, era: "videha", certainty: "approx", source: SOURCES.yajnavalkya,
    text: { en: "Janaka's court at Videha hosts Yajnavalkya and Gargi (Brihadaranyaka Upanishad).", hi: "विदेह में जनक की सभा में याज्ञवल्क्य और गार्गी (बृहदारण्यक उपनिषद)।" },
    kids: { en: "King Janaka's court of clever questions.", hi: "राजा जनक की प्रश्नों वाली सभा।" } },
  { id: "vajji", sortYear: -600, when: { en: "c. 6th century BCE", hi: "लगभग छठी सदी ई.पू." }, era: "vajji", certainty: "approx", source: SOURCES.vaishali,
    text: { en: "The Vajji league governs from Vaishali through a clan assembly.", hi: "वज्जि संघ कुल-सभा के ज़रिए वैशाली से शासन करता है।" },
    kids: { en: "Vaishali is run by a big meeting, not a king.", hi: "वैशाली राजा से नहीं, बड़ी सभा से चलती है।" } },
  { id: "mahavira", sortYear: -550, when: { en: "c. 6th century BCE", hi: "लगभग छठी सदी ई.पू." }, era: "buddha-mahavira", certainty: "tradition", source: SOURCES.mahavira,
    text: { en: "Mahavira born at Kundagrama near Vaishali (Jain tradition).", hi: "वैशाली के पास कुंडग्राम में महावीर का जन्म (जैन परंपरा)।" } },
  { id: "buddha", sortYear: -500, when: { en: "c. 5th century BCE", hi: "लगभग 5वीं सदी ई.पू." }, era: "buddha-mahavira", certainty: "approx", source: SOURCES.amrapali,
    text: { en: "The Buddha teaches at Vaishali; Amrapali gifts her mango grove.", hi: "बुद्ध वैशाली में उपदेश देते हैं; आम्रपाली अपना आम्रवन दान करती हैं।" },
    kids: { en: "The Buddha visits Vaishali.", hi: "बुद्ध वैशाली आते हैं।" } },
  { id: "ajatashatru", sortYear: -470, when: { en: "c. 5th century BCE", hi: "लगभग 5वीं सदी ई.पू." }, era: "vajji", certainty: "approx", source: SOURCES.ajatashatru,
    text: { en: "Ajatashatru of Magadha conquers the Vajji league.", hi: "मगध के अजातशत्रु वज्जि संघ को जीतते हैं।" } },
  { id: "council", sortYear: -383, when: { en: "383 BCE (traditional)", hi: "383 ई.पू. (परंपरागत)" }, era: "buddha-mahavira", certainty: "tradition", source: SOURCES.council,
    text: { en: "Second Buddhist Council meets at Vaishali.", hi: "वैशाली में दूसरी बौद्ध संगीति।" } },
  { id: "ashoka", sortYear: -250, when: { en: "c. 3rd century BCE", hi: "लगभग तीसरी सदी ई.पू." }, era: "buddha-mahavira", certainty: "approx", source: SOURCES.ashokaPillars,
    text: { en: "Ashoka's pillars rise at Vaishali, Lauriya Areraj, Lauriya Nandangarh and Rampurva; Kesariya stupa begun.", hi: "वैशाली, लौरिया अरेराज, लौरिया नंदनगढ़ और रामपुरवा में अशोक स्तंभ; केसरिया स्तूप का निर्माण शुरू।" },
    kids: { en: "Emperor Ashoka puts up lion pillars.", hi: "सम्राट अशोक सिंह-स्तंभ लगवाते हैं।" } },
  { id: "balirajgarh", sortYear: -200, when: { en: "c. 200 BCE", hi: "लगभग 200 ई.पू." }, era: "videha", certainty: "approx", source: SOURCES.balirajgarh,
    text: { en: "Fortification at Balirajgarh (Madhubani), possibly on an older site.", hi: "बलिराजगढ़ (मधुबनी) की किलेबंदी, संभवतः किसी पुरानी बस्ती पर।" } },
  { id: "vikramashila", sortYear: 800, when: { en: "c. 800 CE", hi: "लगभग 800 ई." }, era: "medieval-mithila", certainty: "approx", source: SOURCES.vikramashila, context: true,
    text: { en: "Pala king Dharmapala founds Vikramashila (south bank, Bhagalpur).", hi: "पाल राजा धर्मपाल विक्रमशिला की स्थापना करते हैं (दक्षिणी तट, भागलपुर)।" } },
  { id: "karnat", sortYear: 1097, when: { en: "1097", hi: "1097" }, era: "medieval-mithila", certainty: "exact", source: SOURCES.karnat,
    text: { en: "Nanyadeva founds the Karnat dynasty of Mithila at Simraungadh.", hi: "नान्यदेव सिमरौनगढ़ में मिथिला के कर्णाट वंश की स्थापना करते हैं।" } },
  { id: "oiniwar", sortYear: 1325, when: { en: "1325–1526", hi: "1325–1526" }, era: "medieval-mithila", certainty: "exact", source: SOURCES.oiniwar,
    text: { en: "Oiniwar dynasty rules Mithila; Vidyapati writes in Maithili at its court.", hi: "ओइनवार वंश का मिथिला पर शासन; दरबार में विद्यापति मैथिली में लिखते हैं।" },
    kids: { en: "Poet Vidyapati writes songs in Maithili.", hi: "कवि विद्यापति मैथिली में गीत लिखते हैं।" } },
  { id: "gangesha", sortYear: 1350, when: { en: "c. 14th century", hi: "लगभग 14वीं सदी" }, era: "medieval-mithila", certainty: "approx", source: SOURCES.gangesha,
    text: { en: "Gangesha's Tattvachintamani founds the Navya-Nyaya school of logic.", hi: "गंगेश की तत्त्वचिंतामणि से नव्य-न्याय दर्शन की नींव।" } },
  { id: "darbhanga-raj", sortYear: 1557, when: { en: "1557", hi: "1557" }, era: "medieval-mithila", certainty: "exact", source: SOURCES.rajDarbhanga,
    text: { en: "Akbar recognises Mahesh Thakur as ruler of Mithila — the start of the Darbhanga Raj.", hi: "अकबर महेश ठाकुर को मिथिला का शासक मानते हैं — दरभंगा राज की शुरुआत।" } },
  { id: "buxar", sortYear: 1764, when: { en: "1764", hi: "1764" }, era: "freedom", certainty: "exact", source: SOURCES.buxar, context: true,
    text: { en: "Battle of Buxar (south Bihar) opens the way to East India Company rule over Bihar.", hi: "बक्सर का युद्ध (दक्षिण बिहार) — बिहार पर ईस्ट इंडिया कंपनी के शासन का रास्ता खुला।" } },
  { id: "orwell", sortYear: 1903, when: { en: "1903", hi: "1903" }, era: "freedom", certainty: "exact", source: SOURCES.orwell,
    text: { en: "George Orwell, author of 1984 and Animal Farm, is born in Motihari.", hi: "'1984' और 'एनिमल फ़ार्म' के लेखक जॉर्ज ऑरवेल का जन्म मोतिहारी में।" },
    kids: { en: "A famous English writer, George Orwell, is born in Motihari.", hi: "प्रसिद्ध अंग्रेज़ लेखक जॉर्ज ऑरवेल का जन्म मोतिहारी में।" } },
  { id: "khudiram", sortYear: 1908, when: { en: "30 April 1908", hi: "30 अप्रैल 1908" }, era: "freedom", certainty: "exact", source: SOURCES.khudiram,
    text: { en: "Khudiram Bose and Prafulla Chaki's attack in Muzaffarpur; Khudiram is hanged on 11 August.", hi: "मुज़फ़्फ़रपुर में खुदीराम बोस और प्रफुल्ल चाकी का हमला; 11 अगस्त को खुदीराम को फाँसी।" } },
  { id: "champaran", sortYear: 1917, when: { en: "April 1917", hi: "अप्रैल 1917" }, era: "champaran-1917", certainty: "exact", source: SOURCES.champaran,
    text: { en: "Gandhi arrives in Champaran at Raj Kumar Shukla's invitation; the tinkathia system is ended.", hi: "राजकुमार शुक्ल के निमंत्रण पर गांधी जी चंपारण पहुँचते हैं; तिनकठिया प्रथा ख़त्म होती है।" },
    kids: { en: "Gandhi ji helps Champaran's indigo farmers.", hi: "गांधी जी चंपारण के नील किसानों की मदद करते हैं।" } },
  { id: "earthquake", sortYear: 1934, when: { en: "15 January 1934", hi: "15 जनवरी 1934" }, era: "earthquake-1934", certainty: "exact", source: SOURCES.earthquake,
    text: { en: "Magnitude-8.0 earthquake; Muzaffarpur and Munger destroyed.", hi: "8.0 तीव्रता का भूकंप; मुज़फ़्फ़रपुर और मुंगेर तबाह।" },
    kids: { en: "A giant earthquake shakes North Bihar.", hi: "उत्तर बिहार में बहुत बड़ा भूकंप।" } },
  { id: "pusa", sortYear: 1936, when: { en: "1936", hi: "1936" }, era: "earthquake-1934", certainty: "exact", source: SOURCES.iari,
    text: { en: "The quake-damaged agricultural institute moves from Pusa to Delhi, keeping the name 'Pusa'.", hi: "भूकंप से क्षतिग्रस्त कृषि संस्थान पूसा से दिल्ली जाता है, नाम 'पूसा' ही रहता है।" } },
  { id: "quit-india", sortYear: 1942, when: { en: "August 1942", hi: "अगस्त 1942" }, era: "freedom", certainty: "exact", source: SOURCES.quitIndia,
    text: { en: "Quit India: rail, telegraph and police stations targeted across North Bihar.", hi: "भारत छोड़ो: पूरे उत्तर बिहार में रेल, तार और थानों पर धावा।" } },
  { id: "president", sortYear: 1950, when: { en: "26 January 1950", hi: "26 जनवरी 1950" }, era: "freedom", certainty: "exact", source: SOURCES.rajendraPrasad,
    text: { en: "Rajendra Prasad of Ziradei (Siwan) becomes India's first President.", hi: "जीरादेई (सिवान) के राजेंद्र प्रसाद भारत के पहले राष्ट्रपति बनते हैं।" },
    kids: { en: "Dr Rajendra Prasad becomes India's first President.", hi: "डॉ. राजेंद्र प्रसाद भारत के पहले राष्ट्रपति बनते हैं।" } },
  { id: "kosi-agreement", sortYear: 1954, when: { en: "1954–1962", hi: "1954–1962" }, era: "kosi", certainty: "exact", source: SOURCES.kosiBarrage,
    text: { en: "India–Nepal Kosi Agreement (1954); 56-gate barrage built 1958–62 near Birpur.", hi: "भारत–नेपाल कोसी समझौता (1954); 1958–62 में बीरपुर के पास 56 फाटकों वाला बराज।" } },
  { id: "jp-1974", sortYear: 1974, when: { en: "1974", hi: "1974" }, era: "freedom", certainty: "exact", source: SOURCES.jp,
    text: { en: "Jayaprakash Narayan leads the Bihar movement.", hi: "जयप्रकाश नारायण बिहार आंदोलन का नेतृत्व करते हैं।" } },
  { id: "kusaha", sortYear: 2008, when: { en: "18 August 2008", hi: "18 अगस्त 2008" }, era: "kosi", certainty: "exact", source: SOURCES.flood2008,
    text: { en: "Kosi embankment breaches at Kusaha; over 2.3 million people affected.", hi: "कुसहा में कोसी तटबंध टूटा; 23 लाख से अधिक लोग प्रभावित।" },
    kids: { en: "The Kosi floods many villages.", hi: "कोसी से कई गाँवों में बाढ़।" } },
  { id: "kanwar", sortYear: 2020, when: { en: "November 2020", hi: "नवंबर 2020" }, era: "kosi", certainty: "exact", source: SOURCES.kabartal,
    text: { en: "Kanwar (Kabartal) lake in Begusarai becomes Bihar's first Ramsar wetland.", hi: "बेगूसराय की कांवर (काबरताल) झील बिहार का पहला रामसर स्थल बनती है।" } },
];

export const HERITAGE_SITES: HeritageSite[] = [
  { id: "kolhua", district: "Vaishali", era: "buddha-mahavira", source: SOURCES.vaishali,
    name: { en: "Kolhua: Ashokan pillar and stupa", hi: "कोल्हुआ: अशोक स्तंभ और स्तूप" }, place: { en: "Near Basarh, Vaishali", hi: "बसाढ़ के पास, वैशाली" },
    note: { en: "One of the best-preserved Ashokan pillars, topped by a single lion, beside a stupa, a tank and monastery remains excavated by the ASI.", hi: "सबसे सुरक्षित अशोक स्तंभों में से एक, जिस पर अकेला सिंह है; पास में स्तूप, कुंड और एएसआई की खुदाई में मिले विहार के अवशेष।" },
    status: { en: "UNESCO tentative list (since 2010)", hi: "यूनेस्को की अस्थायी सूची (2010 से)" } },
  { id: "relic-stupa", district: "Vaishali", era: "buddha-mahavira", source: SOURCES.vaishali,
    name: { en: "Relic Stupa", hi: "अस्थि-अवशेष स्तूप" }, place: { en: "Vaishali", hi: "वैशाली" },
    note: { en: "Where the Licchavis enshrined their share of the Buddha's relics.", hi: "जहाँ लिच्छवियों ने बुद्ध के अवशेषों का अपना भाग स्थापित किया।" },
    status: { en: "UNESCO tentative list (since 2010)", hi: "यूनेस्को की अस्थायी सूची (2010 से)" } },
  { id: "basokund", district: "Vaishali", era: "buddha-mahavira", tradition: true, source: SOURCES.mahavira,
    name: { en: "Basokund (Kundagrama)", hi: "बासोकुंड (कुंडग्राम)" }, place: { en: "Near Vaishali", hi: "वैशाली के पास" },
    note: { en: "Honoured by Jains as Mahavira's birthplace.", hi: "जैन समुदाय द्वारा महावीर की जन्मस्थली के रूप में पूजित।" } },
  { id: "kesariya", district: "East Champaran", era: "buddha-mahavira", source: SOURCES.kesariya,
    name: { en: "Kesariya Stupa", hi: "केसरिया स्तूप" }, place: { en: "Kesariya, near Mehsi", hi: "केसरिया, मेहसी के पास" },
    note: { en: "About 32 m high and almost 120 m around — one of India's largest stupas; begun in the 3rd century BCE, today's structure is largely Pala-era.", hi: "लगभग 32 मीटर ऊँचा और करीब 120 मीटर परिधि — भारत के सबसे बड़े स्तूपों में; निर्माण तीसरी सदी ई.पू. में शुरू, आज की संरचना अधिकतर पाल-कालीन।" },
    status: { en: "ASI monument of national importance", hi: "एएसआई: राष्ट्रीय महत्व का स्मारक" } },
  { id: "areraj", district: "East Champaran", era: "buddha-mahavira", source: SOURCES.ashokaPillars,
    name: { en: "Lauriya Areraj pillar", hi: "लौरिया अरेराज स्तंभ" }, place: { en: "Areraj", hi: "अरेराज" },
    note: { en: "One of the five Ashokan pillars on the old royal road north; it stands today without a capital.", hi: "पुराने उत्तरी राजमार्ग के पाँच अशोक स्तंभों में से एक; आज यह बिना शीर्ष के खड़ा है।" } },
  { id: "orwell", district: "East Champaran", era: "freedom", source: SOURCES.orwell,
    name: { en: "George Orwell's birthplace", hi: "जॉर्ज ऑरवेल की जन्मस्थली" }, place: { en: "Motihari", hi: "मोतिहारी" },
    note: { en: "The author of 1984 was born here in 1903, where his father worked in the colonial opium department.", hi: "'1984' के लेखक का जन्म 1903 में यहीं हुआ, जहाँ उनके पिता औपनिवेशिक अफ़ीम विभाग में काम करते थे।" } },
  { id: "nandangarh", district: "West Champaran", era: "buddha-mahavira", source: SOURCES.nandangarh,
    name: { en: "Lauriya Nandangarh", hi: "लौरिया नंदनगढ़" }, place: { en: "Near Narkatiaganj", hi: "नरकटियागंज के पास" },
    note: { en: "An Ashokan pillar and the great Nandangarh stupa mound about 2 km away, with Mauryan-period remains.", hi: "अशोक स्तंभ और लगभग 2 किमी दूर नंदनगढ़ का विशाल स्तूप-टीला, मौर्यकालीन अवशेषों के साथ।" } },
  { id: "rampurva", district: "West Champaran", era: "buddha-mahavira", source: SOURCES.rampurva,
    name: { en: "Rampurva pillars", hi: "रामपुरवा स्तंभ" }, place: { en: "Near the Nepal border", hi: "नेपाल सीमा के पास" },
    note: { en: "A pair of Ashokan pillars found around 1876. The lion capital is in the Indian Museum, Kolkata; the bull capital is at Rashtrapati Bhavan.", hi: "लगभग 1876 में मिले अशोक स्तंभों की जोड़ी। सिंह-शीर्ष कोलकाता के भारतीय संग्रहालय में और वृषभ-शीर्ष राष्ट्रपति भवन में है।" } },
  { id: "bhitiharwa", district: "West Champaran", era: "champaran-1917", source: SOURCES.gandhiAutobiography,
    name: { en: "Bhitiharwa ashram", hi: "भितिहरवा आश्रम" }, place: { en: "Near Gaunaha", hi: "गौनाहा के पास" },
    note: { en: "One of the village schools started during the Champaran Satyagraha, where Kasturba Gandhi worked.", hi: "चंपारण सत्याग्रह के दौरान शुरू हुए गाँव-विद्यालयों में से एक, जहाँ कस्तूरबा गांधी ने काम किया।" } },
  { id: "khudiram", district: "Muzaffarpur", era: "freedom", source: SOURCES.khudiram,
    name: { en: "Khudiram Bose Memorial Central Jail", hi: "खुदीराम बोस स्मृति केंद्रीय कारा" }, place: { en: "Muzaffarpur", hi: "मुज़फ़्फ़रपुर" },
    note: { en: "The jail where 18-year-old Khudiram Bose was hanged on 11 August 1908, since renamed in his memory.", hi: "वह जेल जहाँ 11 अगस्त 1908 को 18 वर्षीय खुदीराम बोस को फाँसी दी गई; अब उनकी स्मृति में नामित।" } },
  { id: "punaura", district: "Sitamarhi", era: "videha", tradition: true, source: SOURCES.punaura,
    name: { en: "Punaura Dham", hi: "पुनौरा धाम" }, place: { en: "5 km south-west of Sitamarhi", hi: "सीतामढ़ी से 5 किमी दक्षिण-पश्चिम" },
    note: { en: "Revered in the Ramayana tradition as the birthplace of Sita; part of the Ramayana circuit.", hi: "रामायण परंपरा में सीता की जन्मस्थली के रूप में पूजित; रामायण सर्किट का हिस्सा।" } },
  { id: "darbhanga-fort", district: "Darbhanga", era: "medieval-mithila", source: SOURCES.darbhangaFort,
    name: { en: "Darbhanga Fort (Rambagh)", hi: "दरभंगा किला (रामबाग)" }, place: { en: "Darbhanga", hi: "दरभंगा" },
    note: { en: "The walled Rambagh campus of the Darbhanga Raj, about 85 acres.", hi: "दरभंगा राज का परकोटे से घिरा रामबाग परिसर, लगभग 85 एकड़।" } },
  { id: "anand-bagh", district: "Darbhanga", era: "earthquake-1934", source: SOURCES.anandBagh,
    name: { en: "Anand Bagh Palace", hi: "आनंद बाग महल" }, place: { en: "Darbhanga", hi: "दरभंगा" },
    note: { en: "Built in the 1880s under Maharaja Lakshmeshwar Singh; severely damaged in 1934 and rebuilt.", hi: "1880 के दशक में महाराजा लक्ष्मीश्वर सिंह के समय बना; 1934 में बुरी तरह क्षतिग्रस्त होकर फिर बना।" } },
  { id: "balirajgarh", district: "Madhubani", era: "videha", source: SOURCES.balirajgarh,
    name: { en: "Balirajgarh", hi: "बलिराजगढ़" }, place: { en: "Babubarhi block, Madhubani", hi: "बाबूबरही प्रखंड, मधुबनी" },
    note: { en: "A 1 sq km fortified site from about 200 BCE, proposed by some archaeologists as ancient Mithila.", hi: "लगभग 200 ई.पू. का 1 वर्ग किमी का किलेबंद स्थल, जिसे कुछ पुरातत्वविद प्राचीन मिथिला मानते हैं।" } },
  { id: "navlakha", district: "Madhubani", era: "earthquake-1934", source: SOURCES.navlakha,
    name: { en: "Navlakha Palace, Rajnagar", hi: "नौलखा महल, राजनगर" }, place: { en: "Rajnagar", hi: "राजनगर" },
    note: { en: "Built by Maharaja Rameshwar Singh of Darbhanga; its ruins carry the scars of 1934.", hi: "दरभंगा के महाराजा रामेश्वर सिंह द्वारा निर्मित; इसके खंडहरों पर 1934 के निशान हैं।" } },
  { id: "saurath", district: "Madhubani", era: "medieval-mithila", source: SOURCES.saurath,
    name: { en: "Saurath Sabha", hi: "सौराठ सभा" }, place: { en: "6 km from Madhubani", hi: "मधुबनी से 6 किमी" },
    note: { en: "Centuries-old annual gathering where marriages were matched using lineage records kept by Panjikars.", hi: "सदियों पुरानी वार्षिक सभा, जहाँ पंजीकारों के वंशावली अभिलेखों से विवाह तय होते थे।" } },
  { id: "vidyapati-nagar", district: "Samastipur", era: "medieval-mithila", tradition: true, source: SOURCES.vidyapatiNagar,
    name: { en: "Vidyapati Nagar", hi: "विद्यापति नगर" }, place: { en: "Samastipur", hi: "समस्तीपुर" },
    note: { en: "Named after the poet Vidyapati and, by tradition, his resting place.", hi: "कवि विद्यापति के नाम पर, और परंपरा के अनुसार उनका अंतिम विश्राम स्थल।" } },
  { id: "pusa", district: "Samastipur", era: "earthquake-1934", source: SOURCES.iari,
    name: { en: "Pusa", hi: "पूसा" }, place: { en: "Samastipur", hi: "समस्तीपुर" },
    note: { en: "Original home of India's national agricultural research institute until the 1934 earthquake.", hi: "1934 के भूकंप तक भारत के राष्ट्रीय कृषि अनुसंधान संस्थान का मूल स्थान।" } },
  { id: "chirand", district: "Saran", era: "videha", source: SOURCES.chirand,
    name: { en: "Chirand", hi: "चिरांद" }, place: { en: "Near Chhapra, on the Ganga", hi: "छपरा के पास, गंगा तट पर" },
    note: { en: "Neolithic to Pala-period mound with layers from about 2500 BCE.", hi: "लगभग 2500 ई.पू. से पाल काल तक की परतों वाला टीला।" } },
  { id: "sonepur", district: "Saran", era: "medieval-mithila", source: SOURCES.sonepur,
    name: { en: "Sonepur fair ground", hi: "सोनपुर मेला क्षेत्र" }, place: { en: "Ganga–Gandak confluence", hi: "गंगा–गंडक संगम" },
    note: { en: "Site of the Harihar Kshetra fair, long known as one of Asia's largest cattle fairs.", hi: "हरिहर क्षेत्र मेले का स्थल, जो लंबे समय से एशिया के सबसे बड़े पशु मेलों में गिना जाता है।" } },
  { id: "ziradei", district: "Siwan", era: "freedom", source: SOURCES.rajendraPrasad,
    name: { en: "Ziradei", hi: "जीरादेई" }, place: { en: "Siwan", hi: "सिवान" },
    note: { en: "Birthplace of Dr Rajendra Prasad, India's first President.", hi: "भारत के पहले राष्ट्रपति डॉ. राजेंद्र प्रसाद की जन्मस्थली।" } },
  { id: "kanwar", district: "Begusarai", era: "kosi", source: SOURCES.kabartal,
    name: { en: "Kanwar (Kabartal) lake", hi: "कांवर (काबरताल) झील" }, place: { en: "Begusarai", hi: "बेगूसराय" },
    note: { en: "Asia's largest freshwater oxbow lake; Bihar's first Ramsar site (2020).", hi: "एशिया की सबसे बड़ी मीठे पानी की गोखुर झील; बिहार का पहला रामसर स्थल (2020)।" },
    status: { en: "Ramsar wetland", hi: "रामसर आर्द्रभूमि" } },
  { id: "simaria", district: "Begusarai", era: "freedom", source: SOURCES.simaria,
    name: { en: "Simaria", hi: "सिमरिया" }, place: { en: "On the Ganga, Begusarai", hi: "गंगा तट, बेगूसराय" },
    note: { en: "Birthplace of the poet Ramdhari Singh 'Dinkar'.", hi: "कवि रामधारी सिंह 'दिनकर' की जन्मस्थली।" } },
  { id: "mahishi", district: "Saharsa", era: "medieval-mithila", source: SOURCES.mahishi,
    name: { en: "Mahishi", hi: "महिषी" }, place: { en: "16 km west of Saharsa", hi: "सहरसा से 16 किमी पश्चिम" },
    note: { en: "Maithili-speaking village of the Ugratara shrine, a few hundred metres from the western Kosi embankment.", hi: "उग्रतारा स्थान वाला मैथिली-भाषी गाँव, पश्चिमी कोसी तटबंध से कुछ सौ मीटर दूर।" } },
  { id: "birpur", district: "Supaul", era: "kosi", source: SOURCES.kosiBarrage,
    name: { en: "Birpur and the Kosi barrage", hi: "बीरपुर और कोसी बराज" }, place: { en: "Supaul, at the Nepal border", hi: "सुपौल, नेपाल सीमा पर" },
    note: { en: "Gateway to the 56-gate barrage (1958–62), just inside Nepal.", hi: "नेपाल सीमा के ठीक भीतर बने 56 फाटकों वाले बराज (1958–62) का द्वार।" } },
  { id: "aurahi-hingna", district: "Araria", era: "freedom", source: SOURCES.renu,
    name: { en: "Aurahi Hingna", hi: "औराही हिंगना" }, place: { en: "Near Simraha, Araria", hi: "सिमराहा के पास, अररिया" },
    note: { en: "Village of Phanishwar Nath 'Renu' (born 1921), author of Maila Anchal.", hi: "'मैला आँचल' के लेखक फणीश्वरनाथ 'रेणु' (जन्म 1921) का गाँव।" } },
  { id: "vikramashila", district: null, era: "medieval-mithila", source: SOURCES.vikramashila,
    name: { en: "Vikramashila", hi: "विक्रमशिला" }, place: { en: "Antichak, Bhagalpur (south bank)", hi: "अंतीचक, भागलपुर (दक्षिणी तट)" },
    note: { en: "Pala-era monastic university founded by Dharmapala.", hi: "धर्मपाल द्वारा स्थापित पाल-कालीन महाविहार।" } },
  { id: "kumhrar", district: null, era: "buddha-mahavira", source: SOURCES.kumhrar,
    name: { en: "Kumhrar (Pataliputra)", hi: "कुम्हरार (पाटलिपुत्र)" }, place: { en: "Patna", hi: "पटना" },
    note: { en: "Remains of the Mauryan capital from which the road of pillars ran north.", hi: "मौर्य राजधानी के अवशेष, जहाँ से स्तंभों वाली सड़क उत्तर की ओर जाती थी।" } },
];

export const HISTORY_QUIZ: QuizQuestion[] = [
  {
    id: "capital",
    q: { en: "Which city was the capital of the Vajji republic?", hi: "वज्जि गणराज्य की राजधानी कौन-सा नगर था?" },
    options: [{ en: "Vaishali", hi: "वैशाली" }, { en: "Darbhanga", hi: "दरभंगा" }, { en: "Purnia", hi: "पूर्णिया" }],
    answer: 0,
    explain: { en: "Vaishali! Leaders met in a big hall to decide things together.", hi: "वैशाली! मुखिया एक बड़े भवन में मिलकर फ़ैसले करते थे।" },
  },
  {
    id: "indigo",
    q: { en: "What were Champaran's farmers forced to grow in 1917?", hi: "1917 में चंपारण के किसानों को क्या उगाने पर मजबूर किया गया?" },
    options: [{ en: "Litchi", hi: "लीची" }, { en: "Indigo", hi: "नील" }, { en: "Makhana", hi: "मखाना" }],
    answer: 1,
    explain: { en: "Indigo, a plant used to make blue dye. Gandhi ji helped end this unfair rule.", hi: "नील, जिससे नीला रंग बनता है। गांधी जी ने इस अन्यायपूर्ण नियम को ख़त्म करवाया।" },
  },
  {
    id: "river",
    q: { en: "Which river keeps changing its path and is called the 'Sorrow of Bihar'?", hi: "कौन-सी नदी बार-बार रास्ता बदलती है और 'बिहार का शोक' कहलाती है?" },
    options: [{ en: "Ganga", hi: "गंगा" }, { en: "Gandak", hi: "गंडक" }, { en: "Kosi", hi: "कोसी" }],
    answer: 2,
    explain: { en: "The Kosi! It has moved more than 100 km over the centuries.", hi: "कोसी! सदियों में यह 100 किमी से ज़्यादा खिसकी है।" },
  },
];

export const HISTORY_UI = {
  kicker: { en: "Itihas Atlas · North Bihar", hi: "इतिहास एटलस · उत्तर बिहार" },
  title: { en: "Four thousand years on the rivers of North Bihar", hi: "उत्तर बिहार की नदियों पर चार हज़ार साल" },
  intro: {
    en: "From Chirand's first farmers and Janaka's court to the Vajji republic, Champaran 1917 and the Kosi of 2008 — eight eras, a timeline and the heritage of your district, with a source for every fact.",
    hi: "चिरांद के पहले किसानों और जनक की सभा से वज्जि गणराज्य, चंपारण 1917 और 2008 की कोसी तक — आठ युग, एक समय-रेखा और आपके ज़िले की धरोहर, हर तथ्य के स्रोत के साथ।",
  },
  exploreEras: { en: "Explore the eras", hi: "युगों की सैर करें" },
  eras: { en: "Eight eras", hi: "आठ युग" },
  timeline: { en: "Timeline", hi: "समय-रेखा" },
  timelineNote: { en: "'c.' means approximate. Traditional dates and places are marked as tradition.", hi: "'लगभग' का अर्थ अनुमानित है। परंपरागत तिथियाँ और स्थान 'परंपरा' के रूप में चिह्नित हैं।" },
  allEras: { en: "All eras", hi: "सभी युग" },
  tradition: { en: "Tradition", hi: "परंपरा" },
  context: { en: "Context: outside North Bihar", hi: "संदर्भ: उत्तर बिहार से बाहर" },
  heritage: { en: "Heritage near you", hi: "आपके पास की धरोहर" },
  heritageNote: { en: "Pick a district to see its historic sites. Protection status is shown only where it can be verified.", hi: "ज़िला चुनें और उसके ऐतिहासिक स्थल देखें। संरक्षण स्थिति वहीं दिखाई गई है जहाँ उसकी पुष्टि हो सकी।" },
  district: { en: "District", hi: "ज़िला" },
  allDistricts: { en: "All districts", hi: "सभी ज़िले" },
  noSites: { en: "No sites listed for this district yet.", hi: "इस ज़िले के लिए अभी कोई स्थल सूचीबद्ध नहीं है।" },
  suggestSite: { en: "Suggest a heritage site with a source", hi: "स्रोत के साथ कोई धरोहर स्थल सुझाएँ" },
  contextSites: { en: "Beyond the north bank, part of the same story", hi: "उत्तरी तट से परे, उसी कहानी का हिस्सा" },
  quiz: { en: "Time-travel quiz", hi: "समय-यात्रा प्रश्नोत्तरी" },
  correct: { en: "Correct!", hi: "सही!" },
  tryAgain: { en: "Not quite —", hi: "पूरा सही नहीं —" },
  score: { en: "Score", hi: "अंक" },
  sources: { en: "Sources and further reading", hi: "स्रोत और आगे पढ़ें" },
  sourcesNote: {
    en: "We cite overview references so readers can check every claim; each links onward to primary scholarship. Spotted an error? Tell us through the correspondent desk.",
    hi: "हम सारांश संदर्भ देते हैं ताकि पाठक हर दावे की जाँच कर सकें; हर संदर्भ आगे मूल शोध तक ले जाता है। कोई ग़लती दिखी? संवाददाता डेस्क से बताएँ।",
  },
  aiNote: {
    en: "Illustrations on these pages are AI-generated scenes, not historical photographs or artefacts. Revered figures are not depicted up close. We plan to replace them with archival images and commissioned art.",
    hi: "इन पृष्ठों के चित्र एआई से बने दृश्य हैं, ऐतिहासिक तस्वीरें या कलाकृतियाँ नहीं। पूज्य व्यक्तित्वों को पास से नहीं दिखाया गया है। हम इन्हें अभिलेखीय चित्रों और कलाकारों की बनाई कला से बदलेंगे।",
  },
  liveNews: { en: "History in the news", hi: "ख़बरों में इतिहास" },
  chapters: { en: "Chapters", hi: "अध्याय" },
  inThisEra: { en: "On the timeline", hi: "समय-रेखा पर" },
  sitesOfEra: { en: "Places to visit", hi: "देखने लायक स्थान" },
  prevEra: { en: "Previous era", hi: "पिछला युग" },
  nextEra: { en: "Next era", hi: "अगला युग" },
  backToAtlas: { en: "Itihas Atlas", hi: "इतिहास एटलस" },
  districtsLabel: { en: "Districts", hi: "ज़िले" },
};

export function getEra(id: string): HistoryEra | undefined {
  return HISTORY_ERAS.find((e) => e.id === id);
}

export function sitesForDistrict(district: string | null): HeritageSite[] {
  return HERITAGE_SITES.filter((s) => s.district !== null && (district === null || s.district === district));
}

export function allHistorySources(): SourceRef[] {
  const seen = new Map<string, SourceRef>();
  for (const e of HISTORY_ERAS) for (const s of e.sources) seen.set(s.label, s);
  for (const t of TIMELINE) seen.set(t.source.label, t.source);
  for (const s of HERITAGE_SITES) seen.set(s.source.label, s.source);
  return [...seen.values()].sort((a, b) => a.label.localeCompare(b.label));
}
