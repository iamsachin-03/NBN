export type QuizQuestion = {
  q: string;
  qHi: string;
  options: { en: string; hi: string }[];
  answer: number;
};

export const KIDS_QUIZ: QuizQuestion[] = [
  {
    q: "Which fruit is Muzaffarpur famous for?",
    qHi: "मुज़फ्फरपुर किस फल के लिए मशहूर है?",
    options: [{ en: "Mango", hi: "आम" }, { en: "Litchi", hi: "लीची" }, { en: "Apple", hi: "सेब" }],
    answer: 1,
  },
  {
    q: "Madhubani painting began on the walls of homes in which region?",
    qHi: "मधुबनी चित्रकला किस क्षेत्र के घरों की दीवारों पर शुरू हुई?",
    options: [{ en: "Mithila", hi: "मिथिला" }, { en: "Kashmir", hi: "कश्मीर" }, { en: "Goa", hi: "गोवा" }],
    answer: 0,
  },
  {
    q: "Which river is called the 'Sorrow of Bihar'?",
    qHi: "किस नदी को 'बिहार का शोक' कहा जाता है?",
    options: [{ en: "Ganga", hi: "गंगा" }, { en: "Gandak", hi: "गंडक" }, { en: "Kosi", hi: "कोसी" }],
    answer: 2,
  },
  {
    q: "Where did Gandhiji start his first satyagraha in India?",
    qHi: "गांधीजी ने भारत में पहला सत्याग्रह कहाँ शुरू किया?",
    options: [{ en: "Champaran", hi: "चंपारण" }, { en: "Darbhanga", hi: "दरभंगा" }, { en: "Purnia", hi: "पूर्णिया" }],
    answer: 0,
  },
  {
    q: "Makhana (fox nut) grows in…",
    qHi: "मखाना कहाँ उगता है?",
    options: [{ en: "Ponds", hi: "तालाब में" }, { en: "Trees", hi: "पेड़ पर" }, { en: "Deserts", hi: "रेगिस्तान में" }],
    answer: 0,
  },
  {
    q: "Which district has a tiger reserve?",
    qHi: "किस ज़िले में बाघ अभयारण्य है?",
    options: [{ en: "Saharsa", hi: "सहरसा" }, { en: "West Champaran", hi: "पश्चिमी चंपारण" }, { en: "Siwan", hi: "सिवान" }],
    answer: 1,
  },
];

export const KIDS_PALETTE = ["#dc2626", "#f59e0b", "#16a34a", "#1d4ed8", "#ea580c", "#111827", "#fdf6e3"];
