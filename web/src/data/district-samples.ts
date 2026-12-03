/**
 * Prototype-mode samples covering every division, so district pages and filters
 * have something to show before the fetch agent has run. Never written to the DB.
 */
import type { JobListing, MarketplaceListing, NewsArticle } from "@/lib/types";

type Sample = Omit<NewsArticle, "id" | "publishedAt" | "verified" | "correspondent"> & {
  correspondent?: string;
};

const samples: Sample[] = [
  { title: "Sonepur Mela prep: district sets up 40 help desks and river patrols", titleHindi: "सोनपुर मेला की तैयारी: 40 सहायता केंद्र और नदी गश्ती दल", excerpt: "Saran administration adds medical camps and lost-and-found booths ahead of the Kartik Purnima fair.", excerptHindi: "कार्तिक पूर्णिमा मेले से पहले सारण प्रशासन ने चिकित्सा शिविर और खोया-पाया केंद्र बढ़ाए।", district: "Saran", category: "Development", sourceName: "Saran district administration" },
  { title: "Zeradei museum upgrade: Rajendra Prasad's ancestral home gets digital gallery", titleHindi: "जीरादेई संग्रहालय: डॉ. राजेंद्र प्रसाद के पैतृक घर में डिजिटल गैलरी", excerpt: "Siwan's heritage site adds audio guides in Bhojpuri, Hindi and English.", excerptHindi: "सिवान के धरोहर स्थल पर भोजपुरी, हिंदी और अंग्रेज़ी में ऑडियो गाइड।", district: "Siwan", category: "Culture", sourceName: "Bihar Tourism" },
  { title: "Gopalganj sugar mill begins crushing season early after record cane yield", titleHindi: "रिकॉर्ड गन्ना उत्पादन के बाद गोपालगंज चीनी मिल में पेराई जल्दी शुरू", excerpt: "Farmers in Sidhwalia and Hathua blocks get payment within 14 days under the new e-token system.", excerptHindi: "सिधवलिया और हथुआ प्रखंड के किसानों को ई-टोकन से 14 दिन में भुगतान।", district: "Gopalganj", category: "Agriculture", sourceName: "Cane Industries Dept" },
  { title: "Hajipur banana growers get cold-chain hub near Ganga bridge", titleHindi: "हाजीपुर के केला किसानों के लिए गंगा पुल के पास कोल्ड-चेन हब", excerpt: "Vaishali FPOs say the hub will cut transit losses to Patna and Kolkata markets.", excerptHindi: "वैशाली के FPO का कहना है कि इससे पटना व कोलकाता बाज़ार तक नुकसान घटेगा।", district: "Vaishali", category: "Agriculture", sourceName: "Agriculture Dept, Bihar" },
  { title: "Valmiki Tiger Reserve counts 54 tigers in latest camera-trap survey", titleHindi: "वाल्मीकि टाइगर रिज़र्व में ताज़ा सर्वे में 54 बाघ", excerpt: "West Champaran's reserve records its highest tiger count; eco-tourism bookings open for winter.", excerptHindi: "पश्चिमी चंपारण के रिज़र्व में अब तक की सबसे अधिक गिनती; सर्दियों के लिए इको-टूरिज़्म बुकिंग शुरू।", district: "West Champaran", category: "Development", sourceName: "Forest Dept, Bihar" },
  { title: "Motihari Gandhi Sangrahalaya to host Champaran Satyagraha youth fest", titleHindi: "मोतिहारी गांधी संग्रहालय में चंपारण सत्याग्रह युवा महोत्सव", excerpt: "School teams from all 27 blocks of East Champaran will present plays and debates.", excerptHindi: "पूर्वी चंपारण के सभी 27 प्रखंडों के स्कूल नाटक और वाद-विवाद प्रस्तुत करेंगे।", district: "East Champaran", category: "Education", sourceName: "East Champaran DM office" },
  { title: "Kosi embankment inspection finds 11 weak points before monsoon", titleHindi: "मानसून से पहले कोसी तटबंध पर 11 कमज़ोर बिंदु चिह्नित", excerpt: "Water Resources Department orders repairs at Nauhatta and Mahishi stretches in Saharsa.", excerptHindi: "जल संसाधन विभाग ने सहरसा के नौहट्टा और महिषी हिस्से में मरम्मत का आदेश दिया।", district: "Saharsa", category: "Infrastructure", sourceName: "WRD Bihar", breaking: true },
  { title: "Madhepura loco factory rolls out its 500th electric locomotive", titleHindi: "मधेपुरा लोको फैक्ट्री से 500वाँ इलेक्ट्रिक इंजन", excerpt: "The 12,000 HP engines now haul freight on the eastern dedicated corridor.", excerptHindi: "12,000 HP इंजन अब पूर्वी डेडिकेटेड कॉरिडोर पर माल ढो रहे हैं।", district: "Madhepura", category: "Business", sourceName: "Indian Railways" },
  { title: "Purnia airport adds Delhi and Kolkata evening flights", titleHindi: "पूर्णिया हवाई अड्डे से दिल्ली और कोलकाता की शाम की उड़ानें", excerpt: "Seemanchal traders welcome faster links; daily footfall crosses 2,000.", excerptHindi: "सीमांचल के व्यापारियों ने स्वागत किया; रोज़ाना यात्री 2,000 के पार।", district: "Purnia", category: "Infrastructure", sourceName: "AAI" },
  { title: "Kishanganj tea gardens get GI-tag push for 'Seemanchal Tea'", titleHindi: "किशनगंज के चाय बागानों को 'सीमांचल चाय' GI टैग की पहल", excerpt: "Small growers in Thakurganj form a cooperative to sell directly to buyers.", excerptHindi: "ठाकुरगंज के छोटे उत्पादकों ने सीधे बिक्री के लिए सहकारी समिति बनाई।", district: "Kishanganj", category: "Agriculture", sourceName: "Tea Board of India" },
  { title: "Katihar jute farmers switch to retting tanks, cut water use by half", titleHindi: "कटिहार के पटसन किसानों ने रेटिंग टैंक अपनाए, पानी आधा", excerpt: "Pilot in Barsoi and Manihari blocks to expand to 5,000 farmers next season.", excerptHindi: "बारसोई और मनिहारी में पायलट अगले सीज़न 5,000 किसानों तक।", district: "Katihar", category: "Agriculture", sourceName: "KVK Katihar" },
  { title: "Forbesganj–Jogbani road widening finishes ahead of schedule", titleHindi: "फारबिसगंज–जोगबनी सड़क चौड़ीकरण समय से पहले पूरा", excerpt: "Araria's border trade route to Nepal now has a four-lane stretch and new truck bays.", excerptHindi: "नेपाल जाने वाले अररिया के व्यापार मार्ग पर अब चार-लेन और नए ट्रक-बे।", district: "Araria", category: "Infrastructure", sourceName: "NHAI" },
  { title: "Kanwar lake birds census: 60 species spotted this winter", titleHindi: "कांवर झील पक्षी गणना: इस सर्दी 60 प्रजातियाँ", excerpt: "Begusarai's Ramsar wetland sees return of bar-headed geese.", excerptHindi: "बेगूसराय के रामसर वेटलैंड में राजहंस की वापसी।", district: "Begusarai", category: "Culture", sourceName: "Forest Dept, Bihar" },
  { title: "Khagaria gets mobile health vans for diara villages", titleHindi: "खगड़िया के दियारा गाँवों के लिए मोबाइल हेल्थ वैन", excerpt: "Six vans will visit river-island hamlets that are cut off during floods.", excerptHindi: "छह वैन बाढ़ में कटने वाले नदी-द्वीप टोलों तक जाएँगी।", district: "Khagaria", category: "Health", sourceName: "Health Dept, Bihar" },
  { title: "Naugachia banana belt gets ripening chambers under PM-FME", titleHindi: "नवगछिया केला क्षेत्र में PM-FME के तहत पकाने के कक्ष", excerpt: "North-bank growers of Bhagalpur expect better prices with controlled ripening.", excerptHindi: "भागलपुर के उत्तरी तट के किसानों को बेहतर दाम की उम्मीद।", district: "Bhagalpur", category: "Agriculture", sourceName: "Horticulture Mission" },
  { title: "Pusa university releases flood-tolerant paddy for Samastipur farmers", titleHindi: "पूसा विश्वविद्यालय ने बाढ़-सहनशील धान किस्म जारी की", excerpt: "The variety survives 14 days under water; seed kits available at block offices.", excerptHindi: "यह किस्म 14 दिन पानी में टिकती है; बीज किट प्रखंड कार्यालयों में।", district: "Samastipur", category: "Agriculture", sourceName: "RPCAU Pusa" },
  { title: "Sheohar police recover stolen tractors, two arrested", titleHindi: "शिवहर पुलिस ने चोरी के ट्रैक्टर बरामद किए, दो गिरफ्तार", excerpt: "Vehicles taken from Piprahi block were traced across the Bagmati.", excerptHindi: "पिपराही प्रखंड से चोरी वाहन बागमती पार से बरामद।", district: "Sheohar", category: "Crime", sourceName: "Sheohar Police" },
  { title: "Supaul: Kosi barrage gates serviced, Birpur flood control room live", titleHindi: "सुपौल: कोसी बराज के फाटक दुरुस्त, वीरपुर बाढ़ नियंत्रण कक्ष चालू", excerpt: "24×7 helpline and river gauge readings published every hour on the district site.", excerptHindi: "24×7 हेल्पलाइन और हर घंटे नदी जलस्तर ज़िला वेबसाइट पर।", district: "Supaul", category: "Infrastructure", sourceName: "WRD Bihar" },
];

const correspondents = ["Anita Jha", "Rakesh Singh", "Md. Farhan", "Pooja Mishra", "Sunil Yadav", "Nisha Kumari"];

export const districtSampleArticles: NewsArticle[] = samples.map((s, i) => ({
  ...s,
  id: `ds-${i + 1}`,
  slug: `sample-${i + 1}`,
  verified: true,
  correspondent: s.correspondent ?? correspondents[i % correspondents.length],
  publishedAt: new Date(Date.now() - (30 + i * 47) * 60 * 1000).toISOString(),
}));

export const districtSampleJobs: JobListing[] = [
  { id: "dj1", title: "Anganwadi Sevika (12 posts)", employer: "ICDS Saran", district: "Saran", type: "government", salary: "₹7,000/month", tags: ["ICDS"], tagLabel: "Govt", tagColor: "green", verified: true },
  { id: "dj2", title: "Field Officer, Tea Cooperative", employer: "Thakurganj Growers Society", district: "Kishanganj", type: "private", salary: "₹18,000/month", tags: ["Agri"], tagLabel: "Agri", tagColor: "blue", verified: true },
  { id: "dj3", title: "Loco Technician Apprentice", employer: "Madhepura Electric Loco Factory", district: "Madhepura", type: "private", salary: "Stipend ₹12,000", tags: ["Apprentice"], tagLabel: "Apprentice", tagColor: "purple", verified: true },
  { id: "dj4", title: "Staff Nurse (contract)", employer: "Sadar Hospital Purnia", district: "Purnia", type: "government", salary: "₹25,000/month", tags: ["Health"], tagLabel: "Govt", tagColor: "green", verified: true },
  { id: "dj5", title: "Eco-guide, Valmiki Tiger Reserve", employer: "Bihar Forest Dept", district: "West Champaran", type: "government", salary: "₹500/day", tags: ["Tourism"], tagLabel: "Govt", tagColor: "green", verified: true },
  { id: "dj6", title: "Refinery Process Trainee", employer: "IOCL Barauni", district: "Begusarai", type: "private", salary: "₹40,000/month", tags: ["PSU"], tagLabel: "PSU", tagColor: "blue", verified: true },
];

export const districtSampleListings: MarketplaceListing[] = [
  { id: "dm1", title: "Shahi litchi (10 kg crate)", category: "agriculture", price: "₹900", district: "Muzaffarpur", imageEmoji: "🍒" },
  { id: "dm2", title: "Hajipur Malbhog bananas (dozen)", category: "agriculture", price: "₹70", district: "Vaishali", imageEmoji: "🍌" },
  { id: "dm3", title: "Sikki grass craft box", category: "crafts", price: "₹450", district: "Madhubani", imageEmoji: "🧺" },
  { id: "dm4", title: "Kishanganj green tea (250 g)", category: "agriculture", price: "₹220", district: "Kishanganj", imageEmoji: "🍵" },
  { id: "dm5", title: "Second-hand power tiller", category: "vehicles", price: "₹68,000", district: "Saharsa", imageEmoji: "🚜" },
  { id: "dm6", title: "Bhojpuri wedding band booking", category: "services", price: "₹15,000", district: "Siwan", imageEmoji: "🥁" },
];

export type SampleCorrespondent = {
  slug: string;
  displayName: string;
  displayNameHi: string;
  district: string;
  bio: string;
  bioHi: string;
  languages: string[];
  beats: string[];
  verified: boolean;
};

export const districtSampleCorrespondents: SampleCorrespondent[] = [
  { slug: "anita-jha-darbhanga", displayName: "Anita Jha", displayNameHi: "अनीता झा", district: "Darbhanga", bio: "Covers health, LNMU and Mithila art for 8 years.", bioHi: "8 वर्षों से स्वास्थ्य, LNMU और मिथिला कला पर रिपोर्टिंग।", languages: ["Maithili", "Hindi"], beats: ["Health", "Education", "Culture"], verified: true },
  { slug: "rakesh-singh-saran", displayName: "Rakesh Singh", displayNameHi: "राकेश सिंह", district: "Saran", bio: "Chhapra-based; rural development and the Sonepur fair.", bioHi: "छपरा से; ग्रामीण विकास और सोनपुर मेला।", languages: ["Bhojpuri", "Hindi"], beats: ["Development", "Agriculture"], verified: true },
  { slug: "md-farhan-kishanganj", displayName: "Md. Farhan", displayNameHi: "मो. फरहान", district: "Kishanganj", bio: "Tea gardens, border trade and Seemanchal politics.", bioHi: "चाय बागान, सीमा व्यापार और सीमांचल।", languages: ["Surjapuri", "Urdu", "Hindi"], beats: ["Agriculture", "Business"], verified: true },
  { slug: "pooja-mishra-saharsa", displayName: "Pooja Mishra", displayNameHi: "पूजा मिश्रा", district: "Saharsa", bio: "Kosi floods, embankments and relief work.", bioHi: "कोसी बाढ़, तटबंध और राहत कार्य।", languages: ["Maithili", "Hindi"], beats: ["Infrastructure", "Health"], verified: true },
  { slug: "sunil-yadav-muzaffarpur", displayName: "Sunil Yadav", displayNameHi: "सुनील यादव", district: "Muzaffarpur", bio: "Litchi growers, SKMCH and city civic issues.", bioHi: "लीची किसान, SKMCH और शहर के नागरिक मुद्दे।", languages: ["Bajjika", "Hindi"], beats: ["Agriculture", "Health"], verified: true },
  { slug: "nisha-kumari-west-champaran", displayName: "Nisha Kumari", displayNameHi: "निशा कुमारी", district: "West Champaran", bio: "Valmiki reserve, Tharu communities, eco-tourism.", bioHi: "वाल्मीकि रिज़र्व, थारू समुदाय, इको-टूरिज़्म।", languages: ["Bhojpuri", "Hindi"], beats: ["Development", "Culture"], verified: false },
];
