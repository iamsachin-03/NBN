/**
 * Topics a person must see before we publish, whatever the confidence score: getting them wrong harms people.
 * Matching is deliberately broad — a false alarm costs an editor a minute, a miss can cost much more.
 */

export type SensitiveTopic = "crime" | "death" | "sexual-violence" | "minors" | "communal" | "allegation" | "election" | "health-claim";

const TOPICS: [SensitiveTopic, RegExp][] = [
  ["sexual-violence", /\b(?:rape|molest|sexual assault|pocso)|दुष्कर्म|बलात्कार|छेड़खानी|यौन/i],
  ["death", /\b(?:killed|dead|death|died|murder|suicide|body found|drown)|मौत|मृत्यु|हत्या|शव|लाश|आत्महत्या|डूब|जान गई/i],
  ["crime", /\b(?:arrest|police|fir\b|loot|robbery|theft|kidnap|abduct|shot|firing|liquor|smuggl|gang)|गिरफ्तार|पुलिस|प्राथमिकी|लूट|चोरी|अपहरण|गोली|फायरिंग|शराब|तस्कर|बदमाश|अपराधी|छापेमारी/i],
  ["minors", /\b(?:minor|juvenile|child labour|missing child)|नाबालिग|किशोरी|मासूम/i],
  ["communal", /\b(?:communal|riot|clash|mob|lynch)|सांप्रदायिक|दंगा|झड़प|उपद्रव|मॉब|तनाव/i],
  ["allegation", /\b(?:alleg|accus|scam|corruption|bribe|fraud)|आरोप|घोटाला|भ्रष्टाचार|रिश्वत|धोखाधड़ी|ठगी/i],
  ["election", /\b(?:exit poll|rigging|evm|vote buying)|बूथ कब्जा|धांधली|ईवीएम/i],
  ["health-claim", /\b(?:cure|miracle|outbreak|epidemic)|इलाज का दावा|चमत्कार|महामारी/i],
];

export const TOPIC_LABEL: Record<SensitiveTopic, string> = {
  crime: "crime",
  death: "a death",
  "sexual-violence": "sexual violence",
  minors: "minors",
  communal: "communal tension",
  allegation: "allegations",
  election: "election claims",
  "health-claim": "health claims",
};

/** Victim-identity topics (POCSO, IPC 228A): an editor checks even official releases before they run. */
const ALWAYS_EDITED: readonly SensitiveTopic[] = ["sexual-violence", "minors"];

export function needsEditorEvenIfOfficial(topics: readonly SensitiveTopic[]): boolean {
  return topics.some((t) => ALWAYS_EDITED.includes(t));
}

export function detectSensitive(text: string): SensitiveTopic[] {
  return TOPICS.filter(([, pattern]) => pattern.test(text)).map(([topic]) => topic);
}

