import type { MuseumExhibit, MuseumTravelTrail } from "@/lib/types";

/**
 * Verified media only — Wikimedia Commons images (HTTP 200) and YouTube clips
 * whose title/description match the exhibit. No placeholder IDs.
 */
export const MUSEUM_EXHIBIT_MEDIA: Record<
  string,
  Pick<
    MuseumExhibit,
    | "imageUrl"
    | "imageAlt"
    | "imageAltHindi"
    | "imageCredit"
    | "videoUrl"
    | "videoTitle"
    | "videoTitleHindi"
  >
> = {
  "ex-vidyapati": {
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/commons/c/ce/Statue_of_Maha_Kavi_Kokil_Vidyapati.jpg",
    imageAlt:
      "Statue of Maithili poet Vidyapati (Kavi-Kokil) at Bisfi, Mithila region",
    imageAltHindi: "मैथिली कवि विद्यापति (कवि-कोकिल) की मूर्ति, बिस्फी, मिथिला",
    imageCredit: "Wikimedia Commons · Bijay Chaurasia · CC BY-SA 4.0",
  },
  "ex-kohbar-mural": {
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/commons/3/31/34545016_kohbar_auspicious_marriage_diagram_dh93.jpg",
    imageAlt:
      "Kohbar auspicious marriage diagram — Mithila/Madhubani wedding-chamber motif",
    imageAltHindi: "कोहबर विवाह चित्र — मिथिला/Madhubani विवाह कक्ष प्रतीक",
    imageCredit: "Wikimedia Commons · Madhubani painting category",
    videoUrl: "https://www.youtube.com/watch?v=NPFGtYWGkWc",
    videoTitle: "Madhubani art — region, tradition, and women painters",
    videoTitleHindi: "मधुबनी कला — परंपरा और महिला चित्रकार",
  },
  "ex-sita-birth": {
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Pano_of_Janaki_Mandir-Janakpur_Nepal-.jpg/960px-Pano_of_Janaki_Mandir-Janakpur_Nepal-.jpg",
    imageAlt:
      "Janaki Mandir panorama, Janakpur — linked to Sitamarhi–Janakpur Sita pilgrimage",
    imageAltHindi: "जानकी मंदिर, जनकपुर — सीतामढ़ी–जनकपुर तीर्थ से जुड़ा",
    imageCredit: "Wikimedia Commons · Bijay Chaurasia · CC BY-SA 4.0",
    videoUrl: "https://www.youtube.com/watch?v=1ZxoH6rufKk",
    videoTitle: "Janakpurdham — Janaki Mandir walkthrough",
    videoTitleHindi: "जनकपुरधाम — जानकी मंदिर",
  },
  "ex-janak-bow": {
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/commons/6/67/Madhubani_Mahavidyas.jpg",
    imageAlt:
      "Mithila painting with Ramayana-era deities — Swayamvar tradition in Maithil art",
    imageAltHindi: "मिथिला चित्र — रामायण और स्वयंवर परंपरा",
    imageCredit: "Wikimedia Commons · Redtigerxyz · CC BY-SA 3.0",
  },
  "ex-darbhanga-raj": {
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Ruins_of_Rajnagar_palace_Madhubani_district.jpg/960px-Ruins_of_Rajnagar_palace_Madhubani_district.jpg",
    imageAlt:
      "Ruins of Rajnagar (Navlakha) palace — former Darbhanga Raj seat in Madhubani district",
    imageAltHindi: "राजनगर (नवलखा) महल के अवशेष — दरभंगा राज, मधुबनी",
    imageCredit: "Wikimedia Commons · Jitagna · CC BY-SA 4.0",
  },
  "ex-panjiyar-mound": {
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Ruins_of_Rajnagar_palace_Madhubani_district.jpg/960px-Ruins_of_Rajnagar_palace_Madhubani_district.jpg",
    imageAlt:
      "Heritage ruins in Madhubani district — brick archaeology context for Tirhut mounds like Panjiyar",
    imageAltHindi: "मधुबनी जिले में विरासत अवशेष — तिरहुत के टीलों (पंजियार) का संदर्भ",
    imageCredit: "Wikimedia Commons · Jitagna · representative heritage ruin",
  },
  "ex-kosi-songs": {
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/Kosi_Rail_Bridge.jpg/960px-Kosi_Rail_Bridge.jpg",
    imageAlt: "Kosi Rail Bridge — the river whose avulsions shape Kosi boat-song memory",
    imageAltHindi: "कोसी रेल पुल — जिस नदी की लहरें नौका गीत की स्मृति हैं",
    imageCredit: "Wikimedia Commons · Pappu552 · CC BY-SA 4.0",
  },
  "ex-champaran": {
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/1/17/Motihari_station%2C_India%2C_ca._1906_%28IMP-CSCNWW33-OS14-6%29.jpg/960px-Motihari_station%2C_India%2C_ca._1906_%28IMP-CSCNWW33-OS14-6%29.jpg",
    imageAlt:
      "Motihari railway station, ca. 1906 — gateway town where Gandhi entered Champaran for the 1917 satyagraha",
    imageAltHindi:
      "मोतिहारी रेलवे स्टेशन, लगभग 1906 — वह नगर जहाँ गांधी 1917 champaran satyagraha के लिए पहुँचे",
    imageCredit: "Wikimedia Commons · Imperial War Museum · public domain",
  },
  "ex-jitwarpur-art": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/1/1a/Devi4.jpg",
    imageAlt:
      "Mahasundari Devi — acclaimed Madhubani artist from the Jitwarpur/Ranti tradition",
    imageAltHindi: "महासुंदरी देवी — मधुबनी कलाकार, जितवारपुर परंपरा",
    imageCredit: "Wikimedia Commons · Mahasundari Devi",
    videoUrl: "https://www.youtube.com/watch?v=G1FSBPwrCYQ",
    videoTitle: "Mithila painting at Madhubani Railway Station",
    videoTitleHindi: "मधुबनी स्टेशन पर मिथिला चित्र",
  },
  "ex-simraon-fort": {
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Ruins_of_Rajnagar_palace_Madhubani_district.jpg/960px-Ruins_of_Rajnagar_palace_Madhubani_district.jpg",
    imageAlt:
      "Palace fort ruins in Mithila — landscape of mounds and walls like ancient Simraon seats",
    imageAltHindi: "मिथिला में महल/किले के अवशेष — प्राचीन सिमरौन जैसा परिदृश्य",
    imageCredit: "Wikimedia Commons · Jitagna · CC BY-SA 4.0",
  },
  "ex-chhath-ghat": {
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/4/48/Chhath-Puja-Bihar.jpg/960px-Chhath-Puja-Bihar.jpg",
    imageAlt: "Chhath Puja at a Bihar ghat — devotees in the water at sunset",
    imageAltHindi: "बिहार घाट पर छठ पूजा — सूर्यास्त पर जल में श्रद्धालु",
    imageCredit: "Wikimedia Commons · Cpjha13 · CC BY-SA 4.0",
    videoUrl: "https://www.youtube.com/watch?v=gokt_--AEWo",
    videoTitle: "Chhath evening arghya — Patna Collectorate Ghat",
    videoTitleHindi: "छठ संध्या अर्घ्य — पटना कलेक्ट्रेट घाट",
  },
  "ex-maithili-script": {
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/commons/6/67/Madhubani_Mahavidyas.jpg",
    imageAlt:
      "Mithila painting with inscribed tradition — Maithili/Mithilakshar cultural continuity",
    imageAltHindi: "मिथिला चित्र — मैथिली / मिथिलाक्षर सांस्कृतिक परंपरा",
    imageCredit: "Wikimedia Commons · Redtigerxyz · CC BY-SA 3.0",
  },
};

export const MUSEUM_TRAIL_MEDIA: Record<
  string,
  Pick<
    MuseumTravelTrail,
    "coverImageUrl" | "coverImageAlt" | "coverImageAltHindi" | "videoUrl"
  >
> = {
  "trail-sita-janak": {
    coverImageUrl:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Pano_of_Janaki_Mandir-Janakpur_Nepal-.jpg/960px-Pano_of_Janaki_Mandir-Janakpur_Nepal-.jpg",
    coverImageAlt: "Janaki Mandir, Janakpur — end of the Sitamarhi corridor",
    coverImageAltHindi: "जानकी मंदिर, जनकपुर — सीतामढ़ी मार्ग का अंत",
    videoUrl: "https://www.youtube.com/watch?v=1ZxoH6rufKk",
  },
  "trail-madhubani-art": {
    coverImageUrl:
      "https://upload.wikimedia.org/wikipedia/commons/1/1a/Devi4.jpg",
    coverImageAlt: "Mahasundari Devi — Madhubani art village circuit",
    coverImageAltHindi: "महासुंदरी देवी — मधुबनी कला गाँव मार्ग",
    videoUrl: "https://www.youtube.com/watch?v=G1FSBPwrCYQ",
  },
  "trail-darbhanga-heritage": {
    coverImageUrl:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Ruins_of_Rajnagar_palace_Madhubani_district.jpg/960px-Ruins_of_Rajnagar_palace_Madhubani_district.jpg",
    coverImageAlt: "Rajnagar palace ruins — Darbhanga Raj heritage in Madhubani",
    coverImageAltHindi: "राजनगर महल अवशेष — दरभंगा राज विरासत",
  },
};

export function withExhibitMedia(exhibit: MuseumExhibit): MuseumExhibit {
  return { ...exhibit, ...MUSEUM_EXHIBIT_MEDIA[exhibit.id] };
}

export function withTrailMedia(trail: MuseumTravelTrail): MuseumTravelTrail {
  return { ...trail, ...MUSEUM_TRAIL_MEDIA[trail.id] };
}
