/** Stored with each signup so the exact wording a reader agreed to can be shown later (DPDP Act 2023). */
export const ALERT_CONSENT_TEXT = {
  en: "I agree to receive a North Bihar Now news digest for the districts I chose. I can unsubscribe at any time from any message.",
  hi: "मैं चुने गए ज़िलों के लिए नॉर्थ बिहार नाउ का समाचार डाइजेस्ट पाने के लिए सहमत हूँ। मैं किसी भी संदेश से कभी भी सदस्यता छोड़ सकता/सकती हूँ।",
} as const;

export type AlertLanguage = keyof typeof ALERT_CONSENT_TEXT;
