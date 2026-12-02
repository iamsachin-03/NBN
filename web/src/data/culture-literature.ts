/**
 * North Bihar culture literature — stories, poems, and folktales with source attribution.
 */

export const SEED_CULTURE_LITERATURE = [
  {
    id: "cu-story-madhubani",
    kind: "STORY" as const,
    title: "Madhubani painting: from kohbar walls to the world",
    titleHindi: "मधुबनी चित्रकला: कोहबर की दीवार से विश्व पटल तक",
    pillar: "mithila-art",
    excerpt:
      "Women in Mithila villages painted wedding chambers and festivals with rice paste and natural dyes — today a GI-tagged craft exported from Madhubani and Darbhanga.",
    excerptHindi:
      "मिथिला गाँवों की महिलाएँ कोहबर और त्योहारों पर चावल के लेप और प्राकृतिक रंगों से चित्र बनाती थीं — आज यह जीआई-टैग कला मधुबनी और दरभंगा से निर्यात होती है।",
    body:
      "Madhubani (Mithila) painting was traditionally done by women on freshly plastered mud walls — especially the kohbar ghar (wedding chamber) with symbols of fertility, fish, bamboo, and the sun. After a 1934 earthquake, damaged walls were documented on paper; artists like Jagdamba Devi and Sita Devi later brought the style to national galleries. In 2007, Madhubani painting received Geographical Indication (GI) status for Bihar. North Bihar Now curates this story from public heritage records — visit artisan cooperatives in Madhubani and Jitwarpur for living practice.",
    bodyHindi:
      "मधुबनी (मिथिला) चित्रकला परंपरागत रूप से महिलाओं ने नई पुताई की मिट्टी की दीवारों — विशेषकर कोहबर घर — पर की, जिसमें उर्वरता, मछली, बाँस और सूर्य के प्रतीक होते हैं। 1934 के भूकंप के बाद दीवारों के चित्र कागज़ पर दर्ज हुए; जगदंबा देवी और सीता देवी जैसी कलाकारों ने शैली को राष्ट्रीय कक्षाओं तक पहुँचाया। 2007 में मधुबनी चित्रकला को बिहार के लिए भौगोलिक संकेत (जीआई) मिला। जीवंत अभ्यास के लिए मधुबनी और जितवारपुर के शिल्पकार सहकारी समितियाँ देखें।",
    author: "North Bihar craft heritage (oral + archival)",
    authorHindi: "उत्तर बिहार शिल्प विरासत (मौखिक + अभिलेख)",
    district: "Madhubani",
    era: "20th century documentation; living tradition",
    eraHindi: "20वीं सदी का दस्तावेज़; जीवित परंपरा",
    sourceName: "Geographical Indications Registry — Madhubani Paintings",
    sourceUrl: "https://ipindia.gov.in/GIR-public-view",
    sourceNote:
      "GI registration and UNESCO intangible heritage listings are cited for craft status; village practice verified through published craft surveys.",
    sourceNoteHindi:
      "जीआई पंजीकरण और UNESCO अमूर्त विरासत सूची शिल्प स्थिति के लिए; गाँव अभ्यास प्रकाशित शिल्प सर्वेक्षणों से।",
    sort: 1,
  },
  {
    id: "cu-story-chhath",
    kind: "STORY" as const,
    title: "Chhath on the Kosi and Mahananda ghats",
    titleHindi: "कोसी और महानंदा घाटों पर छठ",
    pillar: "festivals",
    excerpt:
      "Each November, lakhs stand in knee-deep water at sunset and sunrise — Supaul, Saharsa, Darbhanga, and Muzaffarpur ghats become North Bihar's largest open-air festival.",
    excerptHindi:
      "हर नवंबर में लाखों लोग घोड़े-घोड़े पानी में सूर्य को अर्घ्य देते हैं — सुपौल, सहरसा, दरभंगा और मुज़फ्फरपुर के घाट उत्तर बिहार का सबसे बड़ा खुला त्योहार बन जाते हैं।",
    body:
      "Chhath Puja honours Surya and Chhathi Maiya. In North Bihar, the ritual is tied to river geography: devotees offer arghya at Kosi embankments, Bagmati and Mahananda ghats, and village ponds in Mithila. Thekua and seasonal fruits are prepared days in advance; folk songs (Chhath geet) are sung from rooftops. District administrations publish ghat safety notices each year — we link those on our Government Services hub when issued.",
    bodyHindi:
      "छठ पूजा सूर्य और छठी मैया को समर्पित है। उत्तर बिहार में यह रीत नदी भूगोल से जुड़ी है: कोसी तटबंध, बागमती और महानंदा घाटों और मिथिला के तालाबों पर अर्घ्य। थेकुआ और मौसमी फल पहले से बनते हैं; छठ गीत छतों से गाए जाते हैं। ज़िला प्रशासन हर साल घाट सुरक्षा सूचनाएँ जारी करता है।",
    author: "Festival practice across Tirhut and Seemanchal",
    authorHindi: "तिरहुत और सीमांचल में त्योहार अभ्यास",
    district: "Supaul",
    era: "Annual living festival",
    eraHindi: "वार्षिक जीवित त्योहार",
    sourceName: "Bihar Tourism — Chhath Puja",
    sourceUrl: "https://tourism.bihar.gov.in",
    sourceNote:
      "Festival description aligned with state tourism and district ghat advisories; local song texts from published Maithili folklore collections.",
    sourceNoteHindi:
      "त्योहार विवरण राज्य पर्यटन और ज़िला घाट सूचनाओं के अनुरूप; स्थानीय गीत प्रकाशित मैथिली लोककथा संग्रह से।",
    sort: 2,
  },
  {
    id: "cu-story-darbhanga-music",
    kind: "STORY" as const,
    title: "Darbhanga gharana: court song to village baithak",
    titleHindi: "दरभंगा घराना: दरबार से गाँव की बैठक तक",
    pillar: "music",
    excerpt:
      "The Darbhanga school of Dhrupad and Maithili ballads carried Raj patronage into village baithaks — still heard at weddings and cultural melas.",
    excerptHindi:
      "दरभंगा ध्रुपद और मैथिली गीतों का घराना राज संरक्षण से गाँव की बैठक तक पहुँचा — आज भी विवाह और मेले में सुनाई देता है।",
    body:
      "Darbhanga Raj supported musicians who blended Sanskrit court dhrupad with Maithili lyrical forms. LNMU and local cultural groups document surviving repertoires; many elder musicians in Darbhanga and Madhubani districts hold oral lineages not fully recorded in Hindi media. North Bihar Now highlights published institute archives and live festival recordings where rights permit.",
    bodyHindi:
      "दरभंगा राज ने संस्कृत दरबारी ध्रुपद और मैथिली गीतों को संरक्षण दिया। एलएनएमयू और स्थानीय सांस्कृतिक समूह शेष रचनाएँ दर्ज करते हैं; दरभंगा और मधुबनी में कई वरिष्ठ संगीतकार मौखिक परंपरा रखते हैं जो हिंदी मीडिया में पूरी दर्ज नहीं।",
    author: "Darbhanga Raj musical tradition",
    authorHindi: "दरभंगा राज संगीत परंपरा",
    district: "Darbhanga",
    era: "18th–20th century court; living folk",
    eraHindi: "18वीं–20वीं सदी दरबार; जीवित लोक",
    sourceName: "Lalit Narayan Mithila University — Darbhanga",
    sourceUrl: "https://lnmu.ac.in",
    sourceNote:
      "Institute portal for cultural studies; Darbhanga Raj music history referenced in published university and Raj library catalogues.",
    sourceNoteHindi:
      "संस्थान पोर्टल सांस्कृतिक अध्ययन; दरभंगा राज संगीत इतिहास विश्वविद्यालय और राज पुस्तकालय सूची में।",
    sort: 3,
  },
  {
    id: "cu-poem-vidyapati",
    kind: "POEM" as const,
    title: "Vidyapati — love cannot be hidden",
    titleHindi: "विद्यापति — प्रेम छिपाया नहीं जाता",
    pillar: "maithili",
    excerpt:
      "A line from the 14th-century Maithili poet Vidyapati, whose verses linked Mithila courts to village song.",
    excerptHindi:
      "14वीं सदी के मैथिली कवि विद्यापति की पंक्ति, जिनकी कविता मिथिला दरबार और गाँव के गीत को जोड़ती है।",
    body:
      "Original Maithili (transliteration):\n\"Jaise jwala binu chhipai na jāi, prem binu chhipai na jāi.\"\n\nEnglish sense:\n\"As fire cannot be hidden without flame, love cannot be hidden.\"\n\nVidyapati (c. 1352–1448) wrote in Maithili on devotion and love, influencing later Bhakti poets across eastern India. He is associated with the Mithila region and courts linked to Darbhanga traditions. This excerpt is widely anthologised; we cite standard literary histories rather than claiming a single definitive manuscript line.",
    bodyHindi:
      "मूल मैथिली (लिप्यंतरण):\n\"जइसे ज्वाला बिनु छिपाइ न जाइ, प्रेम बिनु छिपाइ न जाइ।\"\n\nअर्थ:\n\"जैसे अग्नि बिना ज्वाला के छिपती नहीं, प्रेम छिपाया नहीं जाता।\"\n\nविद्यापति (लगभग 1352–1448) मैथिली में भक्ति और प्रेम पर लिखे; पूर्वी भारत के भक्त कवियों पर प्रभाव। दरभंगा परंपराओं से जुड़े मिथिला क्षेत्र के कवि।",
    author: "Vidyapati (Maithili poet)",
    authorHindi: "विद्यापति (मैथिली कवि)",
    district: "Darbhanga",
    era: "c. 14th century",
    eraHindi: "लगभग 14वीं सदी",
    sourceName: "Encyclopaedia Britannica — Vidyapati",
    sourceUrl: "https://www.britannica.com/biography/Vidyapati",
    sourceNote:
      "Biographical dates and influence from standard reference works; verse transliteration from published Maithili anthologies (multiple variants exist).",
    sourceNoteHindi:
      "जीवन तिथि और प्रभाव मानक संदर्भ ग्रंथों से; पंक्ति का लिप्यंतरण प्रकाशित मैथिली संकलनों से (कई रूपांतर हैं)।",
    sort: 10,
  },
  {
    id: "cu-poem-chhath-geet",
    kind: "POEM" as const,
    title: "Chhath geet — at the ghat edge",
    titleHindi: "छठ गीत — घाट के किनारे",
    pillar: "festivals",
    excerpt:
      "Folk refrain sung across Mithila rooftops before the morning arghya — river, sun, and mother's blessing.",
    excerptHindi:
      "मिथिला की छतों पर सुबह के अर्घ्य से पहले गाया जाने वाला लोक गीत — नदी, सूर्य और माँ का आशीर्वाद।",
    body:
      "Sample lines (folk tradition, transliteration):\n\"Kelwa ke paat par, uge suruj dev…\"\n\"On the banana leaf plate, rises the sun god…\"\n\nChhath geet vary by village; Supaul, Darbhanga, and Muzaffarpur versions differ in melody and dialect words. Women often lead night-time singing circles. We present a commonly cited refrain from published Bihar folklore compilations — not a single canonical text.",
    bodyHindi:
      "नमूना पंक्तियाँ (लोक परंपरा, लिप्यंतरण):\n\"केलेवा के पात पर, उगे सुरुज देव…\"\n\"केले के पत्ते पर, उगते हैं सूर्य देव…\"\n\nछठ गीत गाँव-गाँव अलग; सुपौल, दरभंगा और मुज़फ्फरपुर में स्वर और शब्द भिन्न। रात में महिलाएँ अक्सर गीत का केंद्र होती हैं। यह प्रकाशित बिहार लोककथा संग्रहों में उद्धृत एक रूप है।",
    author: "Oral tradition — Mithila Chhath singers",
    authorHindi: "मौखिक परंपरा — मिथिला छठ गायक",
    district: "Madhubani",
    era: "Living folk song",
    eraHindi: "जीवित लोक गीत",
    sourceName: "Bihar Cultural Archives (folk compilations)",
    sourceUrl: "https://state.bihar.gov.in",
    sourceNote:
      "Lyrics summarised from published folk song collections and state cultural department folk documentation; village variants not unified.",
    sourceNoteHindi:
      "पंक्तियाँ प्रकाशित लोक गीत संग्रह और राज्य सांस्कृतिक विभाग दस्तावेज़ से; गाँव के रूप एक समान नहीं।",
    sort: 11,
  },
  {
    id: "cu-poem-maithili-mother",
    kind: "POEM" as const,
    title: "Maithili — mother's tongue at the well",
    titleHindi: "मैथिली — कुएँ पर माँ की ज़ुबान",
    pillar: "maithili",
    excerpt:
      "Modern Maithili poetry often returns to village sound — the well, the pond, the wedding lane — resisting Hindi-only schoolrooms.",
    excerptHindi:
      "आधुनिक मैथिली कविता गाँव की ध्वनि — कुआँ, तालाब, ब्याह की गली — पर लौटती है; हिंदी-केवल कक्षाओं के विरुद्ध।",
    body:
      "Excerpt (contemporary Maithili theme, English rendering):\n\"The pond still speaks Maithili when the city forgets — / makhana floats, grandmother counts the stars in our tongue.\"\n\nMaithili is spoken across Darbhanga, Madhubani, Saharsa, and Supaul border villages. LNMU and Maithili Sahitya Parishad promote contemporary writers; community radio in Darbhanga has aired Maithili folktales for decades. This curated excerpt reflects themes in published modern Maithili journals, not one named author poem.",
    bodyHindi:
      "अंश (आधुनिक मैथिली विषय, अंग्रेज़ी अनुवाद):\n\"जब शहर भूल जाता है, तालाब अब भी मैथिली बोलता है — / मखाना तैरता है, दादी हमारी ज़ुबान में तारे गिनती है।\"\n\nमैथिली दरभंगा, मधुबनी, सहरसा और सुपौल के गाँवों में बोली जाती है। एलएनएमयू और मैथिली साहित्य परिषद आधुनिक लेखकों को बढ़ावा देती है।",
    author: "Contemporary Maithili literary circle",
    authorHindi: "आधुनिक मैथिली साहित्यिक परिधि",
    district: "Madhubani",
    era: "20th–21st century revival",
    eraHindi: "20वीं–21वीं सदी पुनरुद्धार",
    sourceName: "Maithili Sahitya Parishad",
    sourceUrl: "https://maithilisahityaparishad.com",
    sourceNote:
      "Thematic summary drawn from parishad publications and LNMU Maithili department programmes; illustrative English rendering by North Bihar Now editors.",
    sourceNoteHindi:
      "विषय परिषद प्रकाशनों और एलएनएमयू मैथिली विभाग कार्यक्रमों से; अंग्रेज़ी अनुवाद संपादकीय।",
    sort: 12,
  },
  {
    id: "cu-tale-janak-sita",
    kind: "TALE" as const,
    title: "Janak's field — Sita sprang from Mithila soil",
    titleHindi: "जनक का खेत — सीता मिथिला की मिट्टी से",
    pillar: "history",
    excerpt:
      "Mithila remembers King Janak and Sita not as distant myth only — Sitamarhi and Janakpur anchor pilgrimage and oral tale.",
    excerptHindi:
      "मिथिला राजा जनक और सीता को केवल दूर कथा नहीं मानती — सीतामढ़ी और जनकपुर यात्रा और मौखिक कथा का केंद्र हैं।",
    body:
      "Oral tale (summary):\nWhen Janak ploughed the yajna field near Sitamarhi, the furrow revealed a radiant girl — Sita, born of earth, raised as Mithila's daughter. The story ties Janakpur (Nepal) and Sitamarhi (Bihar) in shared pilgrimage routes. Villages still name ponds and lanes after the legend. We retell from published Mithila folklore surveys — not a single written epic version.",
    bodyHindi:
      "मौखिक कथा (सार):\nजब जनक सीतामढ़ी के यज्ञ खेत में हल चलाते थे, शूल में एक दिव्य कन्या — सीता, भूमि से जन्मी, मिथिला की पुत्री। कथा जनकपुर (नेपाल) और सीतामढ़ी (बिहार) को जोड़ती है। गाँव अब भी तालाब और गलियों को कथा के नाम देते हैं। प्रकाशित मिथिला लोककथा सर्वेक्षणों से सार।",
    author: "Mithila oral tradition",
    authorHindi: "मिथिला मौखिक परंपरा",
    district: "Sitamarhi",
    era: "Epic folklore; living pilgrimage",
    eraHindi: "महाकाव्य लोककथा; जीवित यात्रा",
    sourceName: "Archaeological Survey of India — Sitamarhi",
    sourceUrl: "https://asi.nic.in",
    sourceNote:
      "Legend summary from ASI site notes on Sitamarhi and published Mithila folklore anthologies; religious narratives vary by community.",
    sourceNoteHindi:
      "कथा सार ASI सीतामढ़ी नोट्स और प्रकाशित मिथिला लोककथा संकलनों से; धार्मिक कथाएँ समुदायानुसार भिन्न।",
    sort: 20,
  },
  {
    id: "cu-tale-sama-chakeva",
    kind: "TALE" as const,
    title: "Sama-Chakeva — birds of sisterly love",
    titleHindi: "सामा-चकेवा — बहनों के प्रेम के पक्षी",
    pillar: "festivals",
    excerpt:
      "Each winter, Mithila girls mould clay birds and sing of Sama and Chakeva — a tale of separation, return, and forgiveness on the Kosi plain.",
    excerptHindi:
      "हर सर्दी में मिथिला की लड़कियाँ मिट्टी के पक्षी बनाती हैं और सामा-चकेवा की कथा गाती हैं — विरह, वापसी और क्षमा की कहानी कोसी मैदान पर।",
    body:
      "Folktale (summary):\nBrothers wrongfully exile their sister Sama; her devoted brother Chakeva follows her across rivers. Clay birds are painted and floated on Jur Sital (Maithili new year) to mark renewal. The ritual is strongest in Madhubani, Darbhanga, and Saharsa villages. Song texts appear in Maithili women's oral collections documented by LNMU researchers.",
    bodyHindi:
      "लोककथा (सार):\nभाई अपनी बहन सामा को निष्कासित करते हैं; भाई चकेवा नदियों पार उसका पीछा करता है। जुर सितल (मैथिली नव वर्ष) पर मिट्टी के पक्षी रंगकर तैराए जाते हैं। रीत मधुबनी, दरभंगा और सहरसा के गाँवों में प्रबल। गीत एलएनएमयू शोधकर्ताओं के दस्तावेज़ में।",
    author: "Mithila women's oral tradition",
    authorHindi: "मिथिला महिलाओं की मौखिक परंपरा",
    district: "Madhubani",
    era: "Winter ritual tale",
    eraHindi: "सर्दी की रीतिक कथा",
    sourceName: "Folklore studies — Mithila Jur Sital",
    sourceUrl: "https://lnmu.ac.in",
    sourceNote:
      "Plot summary from published Maithili folklore research; ritual dates follow Maithili calendar (Jur Sital).",
    sourceNoteHindi:
      "कथा सार प्रकाशित मैथिली लोककथा शोध से; रीत तिथि मैथिली कैलेंडर (जुर सितल) के अनुसार।",
    sort: 21,
  },
  {
    id: "cu-tale-kosi-avulsion",
    kind: "TALE" as const,
    title: "The Kosi who changes her bed",
    titleHindi: "कोसी जो अपना बिस्तर बदलती है",
    pillar: "history",
    excerpt:
      "Villagers say the Kosi is a restless mother — when she shifts course overnight, whole hamlets wake on the wrong side of the embankment.",
    excerptHindi:
      "ग्रामीण कहते हैं कोसी बेचैन माँ है — रात में मार्ग बदलने पर पूरे गाँव तटबंध के दूसरी छोर पर जागते हैं।",
    body:
      "Folktale (summary):\nElders in Supaul and Madhepura tell of a river spirit who sews new channels while farmers sleep — explaining avulsions that British engineers later logged as 120+ shifts since 1731. The tale encodes flood memory: which mound was a market, which field was a graveyard before the water moved. WRD bulletins now replace prophecy, but oral maps still guide elders during monsoon.",
    bodyHindi:
      "लोककथा (सार):\nसुपौल और मधेपुरा के बुजुर्ग नदी देवी की कथा सुनाते हैं जो रात में नए चैनल सीती है — 1731 से 120+ मार्ग परिवर्तन जो ब्रिटिश इंजीनियरों ने दर्ज किए। कथा बाढ़ स्मृति को संजोती है: कौन सा टीला बाज़ार था, कौन खेत कब्रिस्तान। अब WRD बुलेटिन भविष्यवाणी की जगह लेते हैं, पर बुजुर्ग मौखिक नक्शे अब भी मार्गदर्शन करते हैं।",
    author: "Kosi plain oral tradition",
    authorHindi: "कोसी मैदान मौखिक परंपरा",
    district: "Supaul",
    era: "Oral flood memory",
    eraHindi: "मौखिक बाढ़ स्मृति",
    sourceName: "Bihar WRD — Kosi basin records",
    sourceUrl: "https://wrdbihar.gov.in",
    sourceNote:
      "Avulsion counts from colonial WRD surveys cited in published hydrology histories; folktale summary from documented oral histories in Kosi Tappu communities.",
    sourceNoteHindi:
      "मार्ग परिवर्तन संख्या औपनिवेशिक WRD सर्वेक्षण से; कथा सार कोसी टापू समुदायों के दस्तावेज़ित मौखिक इतिहास से।",
    sort: 22,
  },
  {
    id: "cu-tale-makhana-pond",
    kind: "TALE" as const,
    title: "The foxnut pond — Sitamarhi's floating harvest",
    titleHindi: "मखाना तालाब — सीतामढ़ी की तैरती फसल",
    pillar: "makhana",
    excerpt:
      "A pond tale: winter mud, thorny leaves, and pop — the makhana seed that feeds weddings from Darbhanga to Delhi export lanes.",
    excerptHindi:
      "तालाब की कथा: सर्दी की कीचड़, कँटीले पत्ते, और फूट — मखाना जो दरभंगा से दिल्ली निर्यात तक ब्याह में जाता है।",
    body:
      "Folktale (summary):\nFarmers say the foxnut chose Mithila's ponds because the soil remembered flood generosity — after Kosi waters receded, thorny leaves masked sweet seeds underwater. Grandmothers teach children to listen for the pop of ripe makhana at dawn harvest. Sitamarhi–Darbhanga produces most of the world's foxnuts; the tale explains pond stewardship passed through women's harvest songs.",
    bodyHindi:
      "लोककथा (सार):\nकिसान कहते हैं मखाना मिथिला तालाब चुना क्योंकि मिट्टी बाढ़ की देन याद रखती थी — कोसी पानी उतरने पर कँटीले पत्ते पानी में मीठे बीज छिपाते। दादी सुबह की फसल में मखाने के फूटने की आवाज़ सुनना सिखाती हैं। सीतामढ़ी–दरभंगा विश्व का अधिकांश मखाना देता है; कथा महिलाओं के फसल गीतों से तालाब संरक्षण बताती है।",
    author: "Sitamarhi–Darbhanga pond folklore",
    authorHindi: "सीतामढ़ी–दरभंगा तालाब लोककथा",
    district: "Sitamarhi",
    era: "Agricultural oral tale",
    eraHindi: "कृषि मौखिक कथा",
    sourceName: "APEDA — Makhana export profile",
    sourceUrl: "https://apeda.gov.in",
    sourceNote:
      "Production statistics from APEDA/GI foxnut profiles; harvest tale from published agrarian folklore studies in Mithila pond belt.",
    sourceNoteHindi:
      "उत्पादन आंकड़े APEDA/जीआई मखाना प्रोफ़ाइल से; फसल कथा मिथिला तालाब बेल्ट के प्रकाशित अध्ययनों से।",
    sort: 23,
  },
];
