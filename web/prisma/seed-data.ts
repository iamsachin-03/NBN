/**
 * Seed content — mirrors prototype mock data for first deploy.
 */
export const seedArticles = [
  {
    slug: "north-bihar-development-authority-2400cr",
    title:
      "North Bihar to get dedicated development authority — CM announces ₹2,400 Cr package for Mithila-Seemanchal region",
    titleHindi:
      "उत्तर बिहार को समर्पित विकास प्राधिकरण — मुख्यमंत्री ने मिथिला-सीमांचल के लिए ₹2,400 करोड़ की घोषणा",
    excerpt:
      "The package covers highway projects in Muzaffarpur, flood management along the Kosi, Mithila art export hubs, and new medical colleges in Darbhanga and Purnia.",
    excerptHindi:
      "यह पैकेज मुज़फ्फरपुर में राजमार्ग, कोसी पर बाढ़ प्रबंधन, मिथिला कला निर्यात केंद्र और दरभंगा-पूर्णिया में नए मेडिकल कॉलेज को कवर करता है।",
    district: "Muzaffarpur",
    category: "Development",
    verified: true,
    breaking: true,
    publishedAt: new Date("2026-06-03T04:00:00"),
  },
  {
    slug: "infrastructure-package-muzaffarpur-highways",
    title: "₹2,400 Cr infrastructure package — highway projects in Muzaffarpur corridor",
    excerpt:
      "State highways connecting Muzaffarpur to Sitamarhi and Darbhanga get priority funding under the new development authority framework.",
    district: "Muzaffarpur",
    category: "Development",
    verified: true,
    publishedAt: new Date("2026-06-03T04:00:00"),
  },
  {
    slug: "makhana-exports-darbhanga-fpos",
    title: "Makhana exports triple from Darbhanga producers — FPOs lead the charge",
    excerpt:
      "Three farmer producer organisations shipped 1,200 tonnes to Gulf markets in Q1. GI-tag branding drives premium pricing.",
    district: "Darbhanga",
    category: "Agriculture",
    verified: true,
    publishedAt: new Date("2026-06-02T14:00:00"),
  },
  {
    slug: "lnmu-naac-a-plus",
    title: "LNMU receives NAAC A+ grade — Mithila region's first top-rated university",
    excerpt:
      "Lalit Narayan Mithila University, Darbhanga, scores A+ in NAAC re-accreditation. Research in Maithili literature highlighted.",
    district: "Darbhanga",
    category: "Education",
    verified: true,
    publishedAt: new Date("2026-06-01T10:00:00"),
  },
  {
    slug: "kosi-embankment-repair-wrd",
    title: "Kosi embankment repair at 78% before monsoon — WRD bulletin",
    excerpt:
      "Supaul and Madhepura stretches on schedule. Panchayats conduct flood preparedness drills in low-lying blocks.",
    district: "Supaul",
    category: "Infrastructure",
    verified: true,
    breaking: true,
    publishedAt: new Date("2026-06-03T06:30:00"),
  },
  {
    slug: "madhubani-artists-gst-desk",
    title: "Madhubani artists export cluster gets GST facilitation desk",
    excerpt:
      "120 artisans registered in first week. One-window desk for international orders at District Industries Centre.",
    district: "Madhubani",
    category: "Culture",
    verified: true,
    publishedAt: new Date("2026-06-03T05:15:00"),
  },
];

export const seedJobs = [
  {
    title: "Junior Software Developer",
    employer: "TechMinds Muzaffarpur",
    district: "Muzaffarpur",
    type: "private",
    salary: "₹3–5 LPA",
    tags: ["Tech"],
    tagLabel: "Tech",
    tagColor: "blue",
    verified: true,
  },
  {
    title: "BPSC Teacher (Primary)",
    employer: "Bihar Public Service Commission",
    district: "Darbhanga",
    type: "government",
    salary: "₹35,000/month",
    deadline: new Date("2026-06-20"),
    tags: ["Education"],
    tagLabel: "Govt",
    tagColor: "green",
    verified: true,
  },
  {
    title: "Agricultural Loan Officer",
    employer: "Gramin Bank",
    district: "Sitamarhi",
    type: "government",
    salary: "₹5.5 LPA",
    deadline: new Date("2026-08-20"),
    tags: ["Banking"],
    tagLabel: "Govt",
    tagColor: "green",
    verified: true,
  },
  {
    title: "Agri Extension Officer",
    employer: "Bihar Agriculture Dept.",
    district: "Sitamarhi",
    type: "government",
    salary: "₹5.5 LPA",
    deadline: new Date("2026-08-20"),
    tags: ["Agriculture"],
    tagLabel: "Govt",
    tagColor: "green",
  },
  {
    title: "React Developer (Remote)",
    employer: "Patna Fintech Startup",
    district: "Muzaffarpur",
    type: "private",
    salary: "₹8–12 LPA",
    tags: ["Tech", "Remote"],
    tagLabel: "Tech",
    tagColor: "blue",
  },
  {
    title: "Bihar Civil Services 2025 — Apply now",
    employer: "Bihar Public Service Commission",
    district: "Muzaffarpur",
    type: "government",
    salary: "1,500 posts across 30 departments",
    deadline: new Date("2025-09-15"),
    tags: ["BPSC"],
    tagLabel: "Govt",
    tagColor: "green",
    featured: true,
    verified: true,
  },
];

export const seedListings = [
  { title: "Fresh Rohu Fish (2 kg)", category: "agriculture", price: "₹380", district: "Muzaffarpur", imageEmoji: "🐟" },
  { title: "Madhubani Painting (Original)", category: "crafts", price: "₹1,200", district: "Darbhanga", imageEmoji: "🎨" },
  { title: "Organic Makhana (500g)", category: "agriculture", price: "₹320", district: "Madhubani", imageEmoji: "🌾" },
  { title: "Honda Activa 2021 (Used)", category: "vehicles", price: "₹52,000", district: "Sitamarhi", imageEmoji: "🛵" },
  { title: "Shahi Litchi — 5 kg", category: "agriculture", price: "₹650", district: "Muzaffarpur", imageEmoji: "🍒" },
  { title: "Madhubani Original Art", category: "crafts", price: "₹2,500", district: "Madhubani", imageEmoji: "🖌️" },
  { title: "Organic Makhana 1 kg", category: "agriculture", price: "₹620", district: "Darbhanga", imageEmoji: "🫘" },
  { title: "Bajaj Pulsar 150 2020", category: "vehicles", price: "₹68,000", district: "Sitamarhi", imageEmoji: "🏍️" },
  { title: "Murrah Buffalo (Milch)", category: "livestock", price: "₹85,000", district: "Supaul", imageEmoji: "🐃" },
  { title: "iPhone 13 (Used, good)", category: "electronics", price: "₹42,000", district: "Muzaffarpur", imageEmoji: "📱" },
];

export const seedCourses = [
  { title: "Upskill: Python + Data Science", provider: "North Bihar Now Learning Partner", duration: "8 weeks", mode: "online", fee: "₹2,499", category: "Technology" },
  { title: "Digital Marketing for Local Business", provider: "Bihar Skill Development Mission", duration: "6 weeks", mode: "hybrid", fee: "Free (govt sponsored)", category: "Business" },
  { title: "Mithila Painting — Export Documentation", provider: "Madhubani Art Institute", duration: "4 weeks", mode: "offline", fee: "₹2,500", category: "Crafts" },
];

export const seedAdTiers = [
  { id: "breaking", name: "Breaking News Banner", price: 5000, pricePeriod: "week", placement: "Top ticker + maximum visibility", features: ["Live ticker placement", "State-wide reach", "3 creative rotations"] },
  { id: "sidebar", name: "Sidebar Card (Homepage)", price: 8000, pricePeriod: "week", placement: "Premium card seen by all visitors", features: ["Home + News sidebar", "Click tracking", "Category targeting"], highlighted: true, badge: "Most Popular" },
  { id: "dedicated", name: "Dedicated Sponsor Page", price: 20000, pricePeriod: "month", placement: "Branded landing page for events", features: ["/promo/your-brand URL", "Lead form + WhatsApp CTA", "SEO-indexable"] },
  { id: "district", name: "District-Targeted", price: 3000, pricePeriod: "week", placement: "Ads shown only in chosen district", features: ["Ideal for local shops", "Banner + sidebar bundle", "Monthly renewal"] },
];
