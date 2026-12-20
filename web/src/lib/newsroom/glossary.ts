/** Civic and local words kids meet in district news, with plain meanings. Shown as "words to know". */
export type GlossaryEntry = { term: string; match: RegExp; hi: string; en: string };

export const GLOSSARY: GlossaryEntry[] = [
  { term: "जिलाधिकारी (डीएम)", match: /जिलाधिकारी|डीएम|District Magistrate|\bDM\b/i, hi: "ज़िले के सबसे बड़े सरकारी अधिकारी", en: "the top government officer of a district" },
  { term: "प्रखंड", match: /प्रखंड|\bblock\b/i, hi: "ज़िले का छोटा हिस्सा, जिसमें कई गाँव होते हैं", en: "a part of a district with many villages" },
  { term: "पंचायत", match: /पंचायत|panchayat/i, hi: "गाँव की चुनी हुई सरकार", en: "the elected council of a village" },
  { term: "मुखिया", match: /मुखिया|mukhiya/i, hi: "पंचायत के चुने हुए प्रमुख", en: "the elected head of a panchayat" },
  { term: "विधायक", match: /विधायक|\bMLA\b/, hi: "विधानसभा में हमारे क्षेत्र के प्रतिनिधि", en: "our area's representative in the state assembly" },
  { term: "सांसद", match: /सांसद|\bMP\b/, hi: "संसद में हमारे क्षेत्र के प्रतिनिधि", en: "our area's representative in Parliament" },
  { term: "नगर निगम", match: /नगर निगम|नगर परिषद|municipal/i, hi: "शहर की साफ़-सफ़ाई और सड़कें संभालने वाली संस्था", en: "the body that runs a town's roads and cleaning" },
  { term: "तटबंध", match: /तटबंध|embankment/i, hi: "नदी के किनारे बनी ऊँची मिट्टी की दीवार, जो बाढ़ रोकती है", en: "a raised wall of earth along a river that holds back floods" },
  { term: "बराज", match: /बराज|barrage/i, hi: "नदी पर बना ढाँचा जो पानी का बहाव नियंत्रित करता है", en: "a structure across a river that controls its flow" },
  { term: "शिलान्यास", match: /शिलान्यास|षिलान्यास|foundation stone/i, hi: "किसी नई इमारत या योजना का काम शुरू करने का समारोह", en: "a ceremony to start building something new" },
  { term: "अनुदान", match: /अनुदान|subsidy|grant/i, hi: "सरकार की ओर से दी जाने वाली मदद की रकम", en: "money the government gives to help" },
  { term: "मखाना", match: /मखाना|makhana/i, hi: "पानी में उगने वाला बीज (फॉक्स नट), मिथिला की पहचान", en: "fox nut, a water-grown seed Mithila is famous for" },
  { term: "कोल्ड डे", match: /कोल्ड डे|cold day/i, hi: "ऐसा दिन जब धूप कम हो और पूरे दिन बहुत ठंड रहे", en: "a day that stays very cold even in the afternoon" },
  { term: "मौसम विभाग", match: /मौसम विभाग|\bIMD\b/i, hi: "मौसम का अनुमान बताने वाला सरकारी विभाग", en: "the government office that forecasts weather" },
  { term: "मेडिकल कॉलेज", match: /मेडिकल कॉलेज|medical college|एम्स|AIIMS/i, hi: "डॉक्टर बनने की पढ़ाई और बड़ा अस्पताल", en: "where doctors study, with a big hospital" },
  { term: "बजट", match: /बजट|budget/i, hi: "किस काम पर कितना पैसा खर्च होगा, इसकी योजना", en: "a plan for how much money is spent on what" },
];

export function glossaryFor(text: string, limit = 3): GlossaryEntry[] {
  return GLOSSARY.filter((g) => g.match.test(text)).slice(0, limit);
}
