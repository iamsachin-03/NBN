import type {
  MuseumExhibit,
  MuseumGallery,
  MuseumGalleryId,
  MuseumTravelTrail,
} from "@/lib/types";
import { withExhibitMedia, withTrailMedia } from "./museum-exhibit-media";

export const MUSEUM_GALLERIES: MuseumGallery[] = [
  {
    id: "sculptures",
    emoji: "🗿",
    accentClass: "museum-accent-stone",
  },
  {
    id: "tales",
    emoji: "📖",
    accentClass: "museum-accent-indigo",
  },
  {
    id: "history",
    emoji: "🏛️",
    accentClass: "museum-accent-amber",
  },
  {
    id: "travel",
    emoji: "🧭",
    accentClass: "museum-accent-leaf",
  },
  {
    id: "folk-art",
    emoji: "🎨",
    accentClass: "museum-accent-vermillion",
  },
];

export const MUSEUM_EXHIBITS: MuseumExhibit[] = [
  {
    id: "ex-vidyapati",
    galleryId: "sculptures",
    title: "Vidyapati — the poet-king of Mithila",
    titleHindi: "विद्यापति — मिथिला के कवि-राज",
    era: "14th–15th century",
    eraHindi: "14वी–15वी शताब्दी",
    district: "Madhubani / Darbhanga",
    medium: "Bronze bust & manuscript tradition",
    mediumHindi: "कांस्य बस्त और पांडुलिपि परंपरा",
    summary:
      "Maithili's greatest lyric poet linked courts from Simraon to Bengal — his verses still shape wedding songs and Chhath hymns.",
    summaryHindi:
      "मैथिली के महानतम कवि — सिमरौन से बंगाल तक दरबारों से जुड़े; उनके पद आज भी विवाह गीत और छठ के भजनों में गूंजते हैं।",
    story:
      "Vidyapati Thakur (c. 1352–1448) wrote in Maithili, Sanskrit, and Apabhramsha from courts linked to the Tirhut region. His padavali — devotional love poems to Shiva and Krishna — crossed caste and gender lines in oral performance. Darbhanga Raj archives hold folio bundles that colonial cataloguers never fully indexed.\n\nSculptors in Madhubani villages still carve small busts sold at literary festivals; LNMU's Vidyapati memorial in Darbhanga anchors an annual poetry gathering. The 'digital museum' preserves not a single bronze in a case, but a living soundscape: women singing his lines during kohbar wall painting, and men reciting at Chhath ghats.",
    storyHindi:
      "विद्यापति ठाकुर (लगभग 1352–1448) ने तिरहुत क्षेत्र से जुड़े दरबारों से मैथिली, संस्कृत और अपभ्रंश में लिखा। उनकी पदावली — शिव और कृष्ण को समर्पित प्रेम काव्य — मौखिक परंपरा में जाति-लिंग की सीमाएँ पार कर गई। दरभंगा राज संग्रह में ऐसे फोलियो हैं जिन्हें औपनिवेशिक अभिलेखकारों ने पूर्ण रूप से अनुक्रमित नहीं किया।\n\nमधुबनी गाँवों में मूर्तिकार अभी भी साहित्यिक मेलों में बेची जाने वाली छोटी मूर्तियाँ बनाते हैं; दरभंगा में एलएनएमयू का विद्यापति स्मारक वार्षिक कवि सम्मेलन का केंद्र है।",
    source: "Darbhanga Raj archives; LNMU heritage programmes",
    featured: true,
  },
  {
    id: "ex-kohbar-mural",
    galleryId: "folk-art",
    title: "Kohbar ghar — wedding chamber murals",
    titleHindi: "कोहबर घर — विवाह कक्ष की भित्ति चित्र",
    era: "Living tradition",
    eraHindi: "जीवित परंपरा",
    district: "Madhubani",
    medium: "Rice-paste & natural pigment on mud walls",
    mediumHindi: "चावल के पेस्ट और प्राकृतिक रंग — मिट्टी की दीवार",
    summary:
      "Sacred geometry, lotus ponds, and parrots frame the bride's room — a temporary museum painted afresh for each wedding.",
    summaryHindi:
      "पवित्र ज्यामिति, कमल के ताल और तोते दुल्हन के कक्ष को सजाते हैं — हर विवाह पर नया सजाया जाने वाला अस्थायी संग्रहालय।",
    story:
      "Before a Maithil wedding, women paint the kohbar ghar with symbols of fertility, cosmos, and lineage: bamboo groves, tortoises, fish, and the sun-moon pair. Unlike canvas Madhubani sold in galleries, kohbar walls are ritually destroyed or whitewashed after the ceremony — making each wedding a fleeting exhibition.\n\nMaster artists like Sita Devi and Ganga Devi brought wall vocabulary to paper; Madhubani painting's 2007 GI registration covers the craft in both forms. Walking villages near Jitwarpur and Ranti, visitors still find freshly painted chambers each winter wedding season.",
    storyHindi:
      "मैथिल विवाह से पहले महिलाएँ कोहबर घर में उ fertility, ब्रह्मांड और वंश के प्रतीक चित्रित करती हैं: बाँस, कछुआ, मछली, सूर्य-चंद्र। गैलरी में बिकने वाले कैनवास के विपरीत, कोहबर की दीवारें अनुष्ठान के बाद मिटा दी जाती हैं — हर विवाह एक क्षणिक प्रदर्शनी है।",
    source: "GI Registry (Madhubani Paintings); Mithila Art Institute, Madhubani",
    featured: true,
  },
  {
    id: "ex-sita-birth",
    galleryId: "tales",
    title: "Sita's birth — Punaura & Sitamarhi",
    titleHindi: "सीता का जन्म — पुनौरा और सीतामढ़ी",
    era: "Ramayana tradition",
    eraHindi: "रामायण परंपरा",
    district: "Sitamarhi",
    summary:
      "The furrow-field (sit) where Janaki emerged links North Bihar to Janakpur — a pilgrimage tale older than modern borders.",
    summaryHindi:
      "जहाँ जानकी प्रकट हुईं, वह खेत (सीत) उत्तर बिहार को जनकपुर से जोड़ता है — आधुनिक सीमाओं से पुराना तीर्थ कथा।",
    story:
      "Local tradition holds that King Janak ploughing a field in Punaura found a baby in a golden casket — Sita, or Janaki. Sitamarhi district name and the Punaura Dham temple anchor this narrative for millions of Maithil families. Pre-Partition pilgrims walked an open route to Janakpur in Nepal; colonial police diaries called the traffic 'unofficial' yet seasonal.\n\nToday the Sitamarhi–Janakpur road is a heritage corridor NGOs and district tourism boards promote — not as myth alone, but as shared Mithila identity across the border.",
    storyHindi:
      "स्थानीय परंपरा कहती है राजा जनक हल चलाते पुनौरा में सुनहरे संदूक में शishu पाए — सीता, अर्थात जानकी। सीतामढ़ी जिले का नाम और पुनौरा धाम इस कथा का केंद्र हैं। विभाजन से पहले तीर्थयात्री नेपाल के जनकपुर खुले मार्ग से जाते थे।",
    source: "District gazetteers; Punaura Dham trust literature",
  },
  {
    id: "ex-janak-bow",
    galleryId: "tales",
    title: "Janak's bow — Swayamvar legend",
    titleHindi: "जनक का धनुष — स्वयंवर की कथा",
    era: "Epic / folk theatre",
    eraHindi: " epic / लोक नाट्य",
    district: "Sitamarhi / Darbhanga",
    summary:
      "The unliftable bow that only Rama could string survives in Maithil folk theatre (nautanki) and wedding rituals.",
    summaryHindi:
      "वह अउठाए न जाने वाला धनुष जिसे केवल राम ने चढ़ाया — मैथिल लोक नाट्य और विवाह रीतियों में जीवित है।",
    story:
      "Village troupes across Tirhut still perform Ram-Janaki lila with a prop bow too heavy for any actor until the 'Rama' character arrives. The story encodes Mithila's historical pride in republic-like janapada traditions — Janak as philosopher-king, not conqueror.\n\nArchaeology cannot locate the bow; the museum holds the tale as intangible sculpture — gesture, weight, and collective gasp when the hero succeeds.",
    storyHindi:
      "तिरहुत के गाँवों में राम-जानकी लीला में नकली धनुष तब तक उठता नहीं जब तक 'राम' पात्र न आए। कथा मिथिला की जनपद परंपरा का गर्व है — विजेता नहीं, दार्शनिक राजा जनक।",
    source: "Maithil folklore surveys; Ramayana oral traditions",
  },
  {
    id: "ex-darbhanga-raj",
    galleryId: "history",
    title: "Darbhanga Raj — library of a kingdom",
    titleHindi: "दरभंगा राज — एक राज्य की पुस्तकालय",
    era: "16th century – 1947",
    eraHindi: "16वी शताब्दी – 1947",
    district: "Darbhanga",
    summary:
      "One of India's largest private archives — Sanskrit palm leaves, Maithili poetry, and land maps under one roof.",
    summaryHindi:
      "भारत के सबसे बड़े निजी अभिलेखागारों में से एक — संस्कृत ताड़पत्र, मैथिली काव्य और भूमि मानचitr एक छत के नीचे।",
    story:
      "The Khandavala dynasty built Rajnagar palaces, temples, and a library that British scholars called 'the Oxford of Bihar'. Copper-plate grants mention makhana ponds taxed under Maithili kings. Post-zamindari abolition, fragments went to LNMU and Bihar Research Institute.\n\nWalking Rajnagar today, visitors see crumbling palace wings beside restored museum halls — a physical timeline of estate, decay, and partial rescue.",
    storyHindi:
      "खंडवाल वंश ने राजनगर में महल, मंदिर और पुस्तकालय बनाया। ताम्रपट्ट लेख में मखाना तालाब का उल्लेख है। जमींदारी उन्मूलन के बाद अंश एलएनएमयू और बिहार अनुसंधान संस्थान को गए।",
    source: "Bihar Research Institute; Darbhanga Raj museum",
    featured: true,
  },
  {
    id: "ex-panjiyar-mound",
    galleryId: "sculptures",
    title: "Panjiyar mound — bricks beneath the fields",
    titleHindi: "पंजियार टीला — खेतों के नीचे ईंटें",
    era: "Ancient Tirhut",
    eraHindi: "प्राचीन तिरहुत",
    district: "Madhubani",
    medium: "Northern Black Polished Ware (surface finds)",
    mediumHindi: "उत्तरी काली चमकदार मिट्टी के बर्तन (सतह से)",
    summary:
      "ASI surveys recorded walls and Mauryan-era pottery — full excavation never funded, yet shards still surface after monsoon rains.",
    summaryHindi:
      "ASI सर्वेक्षण में दीवारें और मौर्य काल की मिट्टी मिली — पूर्ण खुदाई कभी बजट नहीं हुई, फिर भी बारिश के बाद मृदभांड बाहर आते हैं।",
    story:
      "1980s surface surveys linked Panjiyar to ancient Tirhut trade routes. Village elders recall British-era trenching that removed artifacts without inventory. A 2018 heritage walk documented pottery still surfacing — a 'sculpture' museum of fragments.\n\nThe site asks visitors to look down as well as up: history underfoot, not only in glass cases.",
    storyHindi:
      "1980 के सर्वेक्षण ने पंजियार को प्राचीन व्यापार मार्गों से जोड़ा। 2018 की विरासत यात्रा में मृदभांड दर्ज हुए — टुकड़ों का संग्रहालय।",
    source: "ASI district survey notes; local heritage walks",
  },
  {
    id: "ex-kosi-songs",
    galleryId: "tales",
    title: "Kosi boat songs — memory of avulsion",
    titleHindi: "कोसी नौका गीत — परिवर्तन की स्मृति",
    era: "Oral / 20th century",
    eraHindi: "मौखिक / 20वीं शताब्दी",
    district: "Supaul / Saharsa",
    summary:
      "Nauka geet verses name villages swallowed when the river shifted course — a living map of flood history.",
    summaryHindi:
      "नौका गीत के पद उन गाँवों के नाम गाते हैं जो नदी के मोड़ने पर डub गए — बाढ़ इतिहास का जीवित नक्शा।",
    story:
      "Before embankments, boatmen sang of crossings and lost hamlets. Each flood season elders add verses — anthropologists from Patna and Darbhanga have recorded 200+ hours, much never transcribed.\n\nCommunity archives in Supaul plan to pair recordings with WRD embankment maps — storytelling and engineering memory side by side.",
    storyHindi:
      "बांध से पहले नाविक पार और खोए गाँव गाते थे। हर बाढ़ में बुजुर्ग नए पद जोड़ते हैं — 200+ घंटे की रिकॉर्डिंग, अधिकांश अप्रकाशित।",
    source: "Folk music archives; WRD historical embankment files",
  },
  {
    id: "ex-champaran",
    galleryId: "history",
    title: "Champaran echoes in Tirhut",
    titleHindi: "तिरहुत में champaran की गूंज",
    era: "Freedom movement",
    eraHindi: "स्वतंत्रता आंदोलन",
    district: "East Champaran / Muzaffarpur",
    summary:
      "Gandhi's 1917 indigo satyagraha sent ripples through peasant leagues and Congress networks across North Bihar.",
    summaryHindi:
      "1917 की indigo satyagraha ने उत्तर बिहार में किसान संघ और कांग्रेस जाल में लहरें भेजीं।",
    story:
      "While Champaran anchors Bihar's freedom narrative, Tirhut districts supplied organisers, funds, and marchers. Zamindari court records in Muzaffarpur cite tenant unions formed in the wake of indigo unrest.\n\nThe museum treats freedom not as a single statue but as networked letters, league minutes, and oral memories in Maithili.",
    storyHindi:
      "champaran कथा का केंद्र है, पर तिरहुत ने आयोजक, धन और जulus दिए। मुजफ्फरपुर की जमींदारी अदालतें tenant union का उल्लेख करती हैं।",
    source: "Colonial district records; Bihar freedom movement compilations",
  },
  {
    id: "ex-jitwarpur-art",
    galleryId: "folk-art",
    title: "Jitwarpur & Ranti — village galleries",
    titleHindi: "जितवारपुर और रanti — गाँव की गैलरी",
    era: "1960s – present",
    eraHindi: "1960 – वर्तमान",
    district: "Madhubani",
    medium: "Paper, cloth, and wall — double-line drawing",
    mediumHindi: "कागज, कपड़ा, दीवार — दोहरी रेखा चित्र",
    summary:
      "Where the 'Madhubani' exodus to paper began — home studios still welcome respectful visitors.",
    summaryHindi:
      "जहाँ 'मधुबनी' का कागज पर स्थानांतरण शुरू हुआ — घर-स्टूडियो आज भी सम्मानजनक visitors स्वागत करते हैं।",
    story:
      "The 1960s Bihar drought pushed artists to sell on paper for All India Handicrafts Board exhibitions. Jitwarpur and Ranti became open studios: floors covered with half-finished kohbar motifs, fish, and Krishna leela.\n\nTravel here is pilgrimage for art students worldwide — best between October and March, with prior contact through Mithila Art Institute.",
    storyHindi:
      "1960 के सूखे ने कलाकारों को कागज पर बेचने को मजबूर किया। जितवारपुर और रanti खुले स्टूडियो बने — अक्टूबर-मार्च में yatra, पहले Mithila Art Institute से संपर्क।",
    source: "Mithila Art Institute; national handicrafts board history",
  },
  {
    id: "ex-simraon-fort",
    galleryId: "travel",
    title: "Simraon — seat of ancient Mithila",
    titleHindi: "सिमरौन — प्राचीन मिथिला की राजधानी",
    era: "Medieval",
    eraHindi: "मध्यकाल",
    district: "West Champaran",
    summary:
      "Fort mounds and local guides narrate a capital predating modern district maps.",
    summaryHindi:
      "किले के टीले और स्थानीय guides — आधुनिक जिला नक्शों से पुरानी राजधानी की कथा।",
    story:
      "Simraon (also linked to Hariharpur narratives) appears in Maithili chronicles as a seat of power before Darbhanga Raj rose. The site rewards slow travel: bicycle from Bettiah, morning light on mounds, tea with farmers who name buried walls.\n\nNo ticket booth — the museum is horizon, mound, and story told under a neem tree.",
    storyHindi:
      "मैथिली वंशावली में simraon सत्ता का केंद्र। बेतiah से साइकिल, सुबह की roshni, नीम के नीचे कथा — कोई ticket नहीं, संग्रहालय है क्षितij।",
    source: "Maithili chronicles; West Champaran tourism notes",
  },
  {
    id: "ex-chhath-ghat",
    galleryId: "folk-art",
    title: "Chhath ghat — river as altar",
    titleHindi: "छठ घाट — नदी जो वेदी है",
    era: "Living festival",
    eraHindi: "जीवित त्योहार",
    district: "All Tirhut & Seemanchal",
    medium: "Performance, offering, song",
    mediumHindi: "प्रदर्शन, अर्पण, गीत",
    summary:
      "Sun worship at pond and river ghats — the largest public art installation in North Bihar, rebuilt every Kartik.",
    summaryHindi:
      "तालाब और नदी घाट पर सूर्य उपासना — उत्तर बिहार की सबसे बड़ी सार्वजनिक कला, हर कार्तिक नया।",
    story:
      "Devotees stand in water offering arghya at dusk and dawn — bamboo baskets, sugarcane shrines, and folk songs Vidyapati would recognise. Ghats from Darbhanga ponds to Kosi banks become temporary sculpture gardens of light and sugar.\n\nDocumentary photographers treat Chhath as intangible heritage; the museum invites virtual travellers to arrive a week before Kartik Shukla for full immersion.",
    storyHindi:
      "सायं और प्रातः अर्घ्य — बाँस की टokari, गanna, लोक गीत। दरभंगा के talab से कोसी तक प्रकाश की मूर्ति उdyान। कार्तिक शुक्ल से सप्ताह पहले पहुँचें।",
    source: "Chhath festival ethnography; district tourism calendars",
  },
  {
    id: "ex-maithili-script",
    galleryId: "history",
    title: "Mithilakshar — script on palm and paper",
    titleHindi: "मिथिलाक्षर — ताड़ और कागज पर लिपि",
    era: "Medieval – modern revival",
    eraHindi: "मध्यकाल – आधुनिक पुनरुत्थान",
    district: "Darbhanga / Madhubani",
    medium: "Manuscript & signage revival",
    mediumHindi: "पांडुलिपि और पुनर्जीवित साइनबोर्ड",
    summary:
      "The Maithili script once written on tirhuta leaves now reappears on school gates and cultural posters.",
    summaryHindi:
      "तिरहुता पत्तों पर लिखी मैथिली लिपि आज स्कूल द्वार और सांस्कृतिक poster पर लौट रही है।",
    story:
      "Mithilakshar (Tirhuta) was used for Maithili before Devanagari dominance in schools. Revival movements in the 2010s–2020s teach script in cultural camps; Darbhanga bookshops sell primers alongside Vidyapati anthologies.\n\nThe exhibit displays letterforms as sculpture: each curve a river bend, each vertical a bamboo stalk.",
    storyHindi:
      "स्कूलों में देवनागरी से पहले मिथिलाक्षर। 2010–2020 में सांस्कृतिक shivir, दरभंगा की दुकानों में primer और विद्यापति संकलन।",
    source: "Maithili Akademi; script revival NGOs",
  },
];

export const MUSEUM_TRAVEL_TRAILS: MuseumTravelTrail[] = [
  {
    id: "trail-sita-janak",
    title: "Sitamarhi → Janakpur — Ramayana corridor",
    titleHindi: "सीतामढ़ी → जनकपुर — रामायण कॉरिडोर",
    duration: "2–3 days",
    durationHindi: "2–3 दिन",
    emoji: "🛕",
    intro:
      "Walk or drive the cross-border heritage route linking Sita's birthplace to Janakpur's Janaki Mandir — best in winter, with passport for Nepal entry.",
    introHindi:
      "सीता जन्मस्थली से जनकपुर के जानकी मंदिर तक — सर्दियों में सर्वोत्तम, नेपाल प्रवेश के लिए पासपोर्ट।",
    stops: [
      {
        order: 1,
        name: "Punaura Dham, Sitamarhi",
        nameHindi: "पुनौरा धाम, सीतामढ़ी",
        district: "Sitamarhi",
        highlight: "Temple complex tied to Sita's birth narrative",
        highlightHindi: "सीता जन्म कथा से जुड़ा मंदिर परिसर",
        tip: "Morning aarti; local guides for Maithili oral versions",
        tipHindi: "प्रातः आरती; मैथिली oral कथा के guides",
      },
      {
        order: 2,
        name: "Haleshwar Sthan",
        nameHindi: "हालेश्वर स्थान",
        district: "Sitamarhi",
        highlight: "Ancient Shiva shrine on the pilgrimage chain",
        highlightHindi: "तीर्थ श्रृंखला पर प्राचीन शिव मंदिर",
      },
      {
        order: 3,
        name: "Janaki Mandir, Janakpur (Nepal)",
        nameHindi: "जानकी मंदिर, जनकpur (नेपाल)",
        district: "Janakpur",
        highlight: "White marble temple — Vivah Panchami festival peak",
        highlightHindi: "सफेद संगमर्मर — विवाह पंचमी का चरम",
        tip: "Check border hours at Bhittamore / Sitamarhi crossing",
        tipHindi: "भित्तामोर / सीतामढ़ी crossing का समय देखें",
      },
    ],
  },
  {
    id: "trail-madhubani-art",
    title: "Madhubani art villages circuit",
    titleHindi: "मधुबनी कला गाँव सर्किट",
    duration: "1–2 days",
    durationHindi: "1–2 दिन",
    emoji: "🎨",
    intro:
      "Jitwarpur, Ranti, and Rajangarh — meet artists in home studios and see kohbar walls in wedding season.",
    introHindi:
      "जितवारपुर, रanti, राजanagarh — घर-स्टूडियो में kalakar, विवाह ऋतु में कोहबर दीवारें।",
    stops: [
      {
        order: 1,
        name: "Mithila Art Institute, Madhubani town",
        nameHindi: "मिथिला आर्ट इंस्टitute, मधुबani शहर",
        district: "Madhubani",
        highlight: "Orientation, artist contacts, ethical buying guide",
        highlightHindi: "orientation, kalakar संपर्क, ethical खरीद guide",
      },
      {
        order: 2,
        name: "Jitwarpur",
        nameHindi: "जितवारपुर",
        district: "Madhubani",
        highlight: "Paper and wall studios — Sita Devi legacy village",
        highlightHindi: "कागज और दीवार studio — सीता देवी विरासत गाँव",
        tip: "Buy directly from artists; ask before photographing walls",
        tipHindi: "kalakar से सीधे खरीदें; दीवार foto से पहले पूछें",
      },
      {
        order: 3,
        name: "Ranti",
        nameHindi: "रanti",
        district: "Madhubani",
        highlight: "Double-line drawing tradition; Mahasundari Devi lineage",
        highlightHindi: "दोहरी रेखा परंपरा; महासुंदari देवी वंश",
      },
    ],
  },
  {
    id: "trail-darbhanga-heritage",
    title: "Darbhanga Raj heritage day",
    titleHindi: "दरभंगा राज विरासत — एक दिन",
    duration: "1 day",
    durationHindi: "1 दिन",
    emoji: "🏰",
    intro:
      "Rajnagar palaces, museum halls, and LNMU campus — bookends of a kingdom that became archives.",
    introHindi:
      "राजनगर महल, museum hall, एलएनएमयू campus — राज्य जो अभिलेख बन गया।",
    stops: [
      {
        order: 1,
        name: "Rajnagar Palace complex",
        nameHindi: "राजनगर महल परिसर",
        district: "Darbhanga",
        highlight: "Indo-Saracenic wings, partial restoration",
        highlightHindi: "Indo-Saracenic पंख, आंशिक restoration",
      },
      {
        order: 2,
        name: "Darbhanga Raj museum",
        nameHindi: "दरभंगा राज संग्रहालय",
        district: "Darbhanga",
        highlight: "Manuscripts, weapons, palace furniture",
        highlightHindi: "पांडुलिपि, हथियार, महल furniture",
      },
      {
        order: 3,
        name: "Vidyapati memorial / LNMU",
        nameHindi: "विद्यापति स्मारक / एलएनएमयू",
        district: "Darbhanga",
        highlight: "Poetry gatherings; university rare books section",
        highlightHindi: "कवि सम्मelan; university rare books",
      },
    ],
  },
];

export function getMuseumExhibitsByGallery(galleryId: MuseumGalleryId | "all") {
  const list =
    galleryId === "all"
      ? MUSEUM_EXHIBITS
      : MUSEUM_EXHIBITS.filter((e) => e.galleryId === galleryId);
  return list.map(withExhibitMedia);
}

export function getFeaturedExhibits() {
  return MUSEUM_EXHIBITS.filter((e) => e.featured).map(withExhibitMedia);
}

export function getMuseumTravelTrails() {
  return MUSEUM_TRAVEL_TRAILS.map(withTrailMedia);
}
