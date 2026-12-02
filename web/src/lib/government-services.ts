export type GovtServiceLink = {
  id: string;
  name: string;
  nameHindi?: string;
  url: string;
  description: string;
  descriptionHindi?: string;
};

export type GovtServiceCategory = {
  id: string;
  title: string;
  titleHindi: string;
  emoji: string;
  links: GovtServiceLink[];
};

export const GOVERNMENT_SERVICE_CATEGORIES: GovtServiceCategory[] = [
  {
    id: "state",
    title: "Bihar Government",
    titleHindi: "बिहार सरकार",
    emoji: "🏛️",
    links: [
      {
        id: "bihar-gov",
        name: "Bihar Government Portal",
        nameHindi: "बिहार सरकार पोर्टल",
        url: "https://bihar.gov.in",
        description: "Official state government website — departments, notices, and citizen services.",
        descriptionHindi: "राज्य सरकार की आधिकारिक वेबसाइट — विभाग, सूचनाएँ और सेवाएँ।",
      },
      {
        id: "cm-bihar",
        name: "Chief Minister Bihar",
        nameHindi: "मुख्यमंत्री बिहार",
        url: "https://cm.bihar.gov.in",
        description: "CM office updates, speeches, and state initiatives.",
        descriptionHindi: "मुख्यमंत्री कार्यालय — अपडेट और राज्य की पहल।",
      },
      {
        id: "service-plus",
        name: "ServicePlus Bihar",
        nameHindi: "सर्विस प्लस बिहार",
        url: "https://serviceonline.bihar.gov.in",
        description: "Online certificates, licenses, and citizen service applications.",
        descriptionHindi: "ऑनलाइन प्रमाण पत्र, लाइसेंस और नागरिक सेवा आवेदन।",
      },
    ],
  },
  {
    id: "north-bihar",
    title: "North Bihar Districts",
    titleHindi: "उत्तर बिहार ज़िले",
    emoji: "📍",
    links: [
      {
        id: "muzaffarpur",
        name: "Muzaffarpur District",
        nameHindi: "मुज़फ्फरपुर ज़िला",
        url: "https://muzaffarpur.nic.in",
        description: "District administration, tenders, and local notices.",
        descriptionHindi: "ज़िला प्रशासन, निविदा और स्थानीय सूचनाएँ।",
      },
      {
        id: "darbhanga",
        name: "Darbhanga District",
        nameHindi: "दरभंगा ज़िला",
        url: "https://darbhanga.nic.in",
        description: "Darbhanga-Mithila region district portal.",
        descriptionHindi: "दरभंगा–मिथिला क्षेत्र का ज़िला पोर्टल।",
      },
      {
        id: "madhubani",
        name: "Madhubani District",
        nameHindi: "मधुबनी ज़िला",
        url: "https://madhubani.nic.in",
        description: "Madhubani district administration and public information.",
        descriptionHindi: "मधुबनी ज़िला प्रशासन और सार्वजनिक जानकारी।",
      },
      {
        id: "purnia",
        name: "Purnia District",
        nameHindi: "पूर्णिया ज़िला",
        url: "https://purnea.nic.in",
        description: "Seemanchal hub — district orders and schemes.",
        descriptionHindi: "सीमांचल केंद्र — ज़िला आदेश और योजनाएँ।",
      },
    ],
  },
  {
    id: "patna",
    title: "Patna & State Capital",
    titleHindi: "पटना और राजधानी",
    emoji: "🌆",
    links: [
      {
        id: "patna-district",
        name: "Patna District",
        nameHindi: "पटना ज़िला",
        url: "https://patna.nic.in",
        description: "Capital district administration and citizen services.",
        descriptionHindi: "राजधानी ज़िला प्रशासन और नागरिक सेवाएँ।",
      },
      {
        id: "patna-mc",
        name: "Patna Municipal Corporation",
        nameHindi: "पटना नगर निगम",
        url: "https://patnanagarnigam.in",
        description: "Property tax, civic services, and urban notices.",
        descriptionHindi: "संपत्ति कर, नागरिक सेवाएँ और शहरी सूचनाएँ।",
      },
    ],
  },
  {
    id: "schemes",
    title: "Schemes & Welfare",
    titleHindi: "योजनाएँ और कल्याण",
    emoji: "📋",
    links: [
      {
        id: "dbt-bihar",
        name: "DBT Bihar",
        nameHindi: "डीबीटी बिहार",
        url: "https://dbtbihar.gov.in",
        description: "Direct benefit transfer — scheme status and payments.",
        descriptionHindi: "प्रत्यक्ष लाभ अंतरण — योजना स्थिति और भुगतान।",
      },
      {
        id: "rtps",
        name: "RTPS Bihar",
        nameHindi: "आरटीपीएस बिहार",
        url: "https://rtps.bihar.gov.in",
        description: "Right to Public Services — online applications.",
        descriptionHindi: "लोक सेवा अधिकार — ऑनलाइन आवेदन।",
      },
      {
        id: "labour",
        name: "Bihar Labour Resources",
        nameHindi: "बिहार श्रम संसाधन",
        url: "https://labour.bih.nic.in",
        description: "Labour registration, welfare boards, and employment schemes.",
        descriptionHindi: "श्रम पंजीकरण, कल्याण बोर्ड और रोज़गार योजनाएँ।",
      },
    ],
  },
  {
    id: "education-health",
    title: "Education & Health",
    titleHindi: "शिक्षा और स्वास्थ्य",
    emoji: "🎓",
    links: [
      {
        id: "education",
        name: "Bihar Education Department",
        nameHindi: "बिहार शिक्षा विभाग",
        url: "https://education.bihar.gov.in",
        description: "School education, scholarships, and teacher notices.",
        descriptionHindi: "स्कूल शिक्षा, छात्रवृत्ति और शिक्षक सूचनाएँ।",
      },
      {
        id: "health",
        name: "Bihar Health Department",
        nameHindi: "बिहार स्वास्थ्य विभाग",
        url: "https://health.bihar.gov.in",
        description: "Health programmes, hospital lists, and advisories.",
        descriptionHindi: "स्वास्थ्य कार्यक्रम, अस्पताल सूची और परामर्श।",
      },
      {
        id: "lnm-u",
        name: "LNM University Darbhanga",
        nameHindi: "एलएनएम विश्वविद्यालय दरभंगा",
        url: "https://lnmu.ac.in",
        description: "North Bihar's central university — admissions and results.",
        descriptionHindi: "उत्तर बिहार का केंद्रीय विश्वविद्यालय — प्रवेश और परिणाम।",
      },
    ],
  },
  {
    id: "agriculture",
    title: "Agriculture & Rural",
    titleHindi: "कृषि और ग्रामीण",
    emoji: "🌾",
    links: [
      {
        id: "agri",
        name: "Bihar Agriculture Department",
        nameHindi: "बिहार कृषि विभाग",
        url: "https://krishi.bih.nic.in",
        description: "Farmer schemes, crop advisories, and market links.",
        descriptionHindi: "किसान योजनाएँ, फसल सलाह और बाज़ार लिंक।",
      },
      {
        id: "coop",
        name: "Bihar Cooperative Department",
        nameHindi: "बिहार सहकारिता विभाग",
        url: "https://cooperation.bih.nic.in",
        description: "Cooperative societies and rural credit information.",
        descriptionHindi: "सहकारी समितियाँ और ग्रामीण ऋण जानकारी।",
      },
    ],
  },
];
