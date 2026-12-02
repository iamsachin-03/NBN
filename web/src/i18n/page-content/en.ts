import type { PageContentTree } from "./types";
import { SITE_DOMAIN, SITE_NAME, SITE_ORG } from "@/lib/brand";

const contactEmail =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "support@" + SITE_DOMAIN;

export const enPages: PageContentTree = {
  footer: {
    aboutUs: "About Us",
    privacy: "Privacy Policy",
    terms: "Terms of Use",
    contact: "Contact Us",
    sources: "Source Registry",
    howWeVerify: "How We Verify",
  },
  about: {
    title: "About North Bihar Now",
    subtitle:
      "North Bihar's digital platform — not a media agency, one home for six segments",
    lastUpdated: "June 2026",
    sections: [
      {
        heading: "Who we are",
        paragraphs: [
          SITE_NAME +
            " (" +
            SITE_DOMAIN +
            ") is the digital platform for North Bihar — from Muzaffarpur and Darbhanga to Purnia and Kishanganj. We are not a newspaper or media agency alone: we combine verified news, jobs and upskilling, a local marketplace, Mithila heritage, government service links, and district advertising under one Madhubani-branded home.",
          SITE_ORG +
            " operates the platform with a correspondent network across eighteen North Bihar districts plus Patna. News uses automated source monitoring and human editorial review; other segments follow their own trust rules (see below).",
        ],
      },
      {
        heading: "NBN News — verified local information",
        paragraphs: [
          "Breaking news, district politics, business, Patna capital coverage, agriculture, floods, health, and education — with source attribution and a public Source Registry.",
          "Correspondents and fetch agents feed a review queue. Editors approve sensitive stories. See How We Verify for the full workflow.",
        ],
      },
      {
        heading: "NBN Jobs — livelihoods & upskilling",
        paragraphs: [
          "Government and private job listings plus skill courses relevant to North Bihar. Listings are curated or partner-posted — always confirm deadlines and eligibility on official employer notices.",
        ],
      },
      {
        heading: "NBN Bazaar — local marketplace",
        paragraphs: [
          "Users and local sellers post classifieds for agriculture, crafts, vehicles, and services across districts. Marketplace ads are not editorial news — contact the seller to confirm price and availability.",
        ],
      },
      {
        heading: "NBN Heritage — culture & history",
        paragraphs: [
          "Madhubani art, Maithili poems, folktales, festivals, and North Bihar history — curated with cited sources. Heritage content is evergreen, not tied to the live news refresh cycle.",
        ],
      },
      {
        heading: "NBN Seva — government service links",
        paragraphs: [
          "A central directory of official Bihar and district government portals. We link only to government or institute domains; complete every application on the official site.",
        ],
      },
      {
        heading: "NBN Ads — local advertising",
        paragraphs: [
          "Shops, institutes, and brands advertise on homepage, news sidebar, and district-targeted placements. All paid content is clearly labelled Sponsored or Advertisement.",
        ],
      },
      {
        heading: "Trust & transparency",
        paragraphs: [
          "News is edited; jobs, marketplace listings, and ads are labelled separately. Every automated news pull comes from our Source Registry. We welcome corrections via Contact and field tips via Correspondent.",
        ],
      },
    ],
  },
  contact: {
    title: "Contact Us",
    subtitle:
      "Editorial, advertising, technical support, and correspondent enquiries",
    lastUpdated: "June 2026",
    emailLabel: "Email",
    email: contactEmail,
    reportLabel: "Report a story",
    advertiseLabel: "Advertise with us",
    officeLabel: "Editorial desk",
    officeAddress:
      "Muzaffarpur, Bihar, India (North Bihar Now Digital Pvt. Ltd.)",
    responseTime:
      "We aim to respond within 2–3 business days. Urgent flood or safety tips: mark subject line URGENT.",
    sections: [
      {
        heading: "General enquiries",
        paragraphs: [
          "For account help, feedback, corrections, or partnership ideas, email us. Include your district and a short description so we can route your message.",
        ],
      },
      {
        heading: "Corrections & sources",
        paragraphs: [
          "If you believe a story is inaccurate, send the article link, what should change, and any official source. We review and update or retract when warranted.",
        ],
      },
      {
        heading: "Advertising",
        paragraphs: [
          "Local shops, institutes, and brands can advertise on homepage, news sidebar, and district-targeted placements. Visit the Advertise page for tiers or email us for custom campaigns.",
        ],
      },
    ],
  },
  terms: {
    title: "Terms of Use",
    subtitle: "Rules for using " + SITE_DOMAIN,
    lastUpdated: "June 2026",
    sections: [
      {
        heading: "1. Acceptance",
        paragraphs: [
          "By accessing " +
            SITE_DOMAIN +
            " or creating an account, you agree to these Terms of Use and our Privacy Policy. If you do not agree, do not use the service.",
          SITE_ORG +
            " may update these terms. Continued use after changes means you accept the revised terms.",
        ],
      },
      {
        heading: "2. Service description",
        paragraphs: [
          SITE_NAME +
            " provides news aggregation, user listings (jobs, marketplace), polls, and informational content. News may be ingested from verified third-party sources and correspondent submissions.",
          "We do not guarantee completeness, timeliness, or accuracy of all content. Official government notices and employer deadlines should always be verified at the source.",
        ],
      },
      {
        heading: "3. Accounts",
        paragraphs: [
          "You are responsible for your account credentials. Do not share OTPs or passwords. You must provide accurate registration information.",
          "We may suspend accounts that violate these terms, post spam, impersonate others, or attempt to disrupt the platform.",
        ],
      },
      {
        heading: "4. User content",
        paragraphs: [
          "By submitting marketplace listings, job posts, correspondent drafts, or poll responses, you grant us a license to display and distribute that content on the platform.",
          "You must not post illegal content, hate speech, false claims intended to harm, or copyrighted material without permission. You remain responsible for your submissions.",
        ],
      },
      {
        heading: "5. Intellectual property",
        paragraphs: [
          SITE_NAME +
            " branding, layout, and original editorial content are protected. Third-party news remains property of respective publishers; we link or attribute sources where possible.",
          "Madhubani patterns and regional motifs used in design reflect cultural heritage; commercial reuse of our assets without permission is prohibited.",
        ],
      },
      {
        heading: "6. Limitation of liability",
        paragraphs: [
          "The service is provided as-is. We are not liable for decisions you make based on listings, news, or weather snapshots. Marketplace transactions are between buyers and sellers.",
          "To the extent permitted by law, our liability is limited to the amount you paid us in the twelve months before the claim (or zero for free users).",
        ],
      },
      {
        heading: "7. Governing law",
        paragraphs: [
          "These terms are governed by the laws of India. Courts in Bihar shall have jurisdiction for disputes, subject to applicable consumer protection rules.",
        ],
      },
    ],
  },
  privacy: {
    title: "Privacy Policy",
    subtitle: "How we collect, use, and protect your information",
    lastUpdated: "June 2026",
    sections: [
      {
        heading: "1. Who we are",
        paragraphs: [
          SITE_ORG +
            " operates " +
            SITE_NAME +
            " (" +
            SITE_DOMAIN +
            "). This policy explains what data we collect when you use our website and services.",
        ],
      },
      {
        heading: "2. Data we collect",
        paragraphs: [
          "Account data: email, phone number (for OTP login), name, and profile image when you sign up via Google or phone.",
          "Usage data: pages viewed, locale preference, prototype mode toggle, poll votes, and approximate technical logs (IP, browser type, timestamps) for security and analytics.",
          "Content you submit: correspondent drafts, marketplace listings, job posts, and advertising enquiries.",
        ],
      },
      {
        heading: "3. How we use data",
        paragraphs: [
          "To authenticate you, deliver localized content, moderate submissions, run polls, process ad enquiries, and improve the platform.",
          "Automated agents process public news sources; correspondent drafts are reviewed by editors before publication.",
          "We do not sell your personal data to third parties.",
        ],
      },
      {
        heading: "4. Authentication providers",
        paragraphs: [
          "Google Sign-In: we receive profile information according to your Google account settings. See Google privacy policy for their processing.",
          "Phone OTP: we send one-time codes via SMS providers; your number is stored to verify identity on future logins.",
        ],
      },
      {
        heading: "5. Cookies and local storage",
        paragraphs: [
          "We use session cookies for login (NextAuth), locale preference, and optional prototype/demo mode. You can clear cookies in your browser; you may need to sign in again.",
        ],
      },
      {
        heading: "6. Data retention",
        paragraphs: [
          "Account data is kept while your account is active. Published articles and listings may remain visible after account deletion for editorial and legal record purposes.",
          "Server logs are retained for a limited period for security auditing.",
        ],
      },
      {
        heading: "7. Your rights",
        paragraphs: [
          "You may request access, correction, or deletion of your personal data by contacting us. Indian users may exercise rights under applicable data protection rules.",
          "You may opt out of marketing emails by unsubscribing or contacting support.",
        ],
      },
      {
        heading: "8. Children",
        paragraphs: [
          "The service is not directed at children under 13. We do not knowingly collect data from children without parental consent.",
        ],
      },
      {
        heading: "9. Contact",
        paragraphs: [
          "Privacy questions: " +
            contactEmail +
            ". We will respond within a reasonable time.",
        ],
      },
    ],
  },
  howWeVerify: {
    title: "How We Verify",
    subtitle:
      "Editorial standards for North Bihar — sources, review, and what readers should trust",
    hindi: "हम कैसे सत्यापित करते हैं",
    lastUpdated: "June 2026",
    sections: [
      {
        heading: "Our promise",
        paragraphs: [
          SITE_NAME +
            " is built for North Bihar readers who need local truth — not recycled Patna headlines or unverified WhatsApp forwards. We combine registered sources, field correspondents, and editor review before stories reach the live feed.",
          "We are transparent about where information comes from. When we cannot link to an official source, we say so. Marketplace and job listings are user-posted and are not editorial news.",
        ],
      },
      {
        heading: "What counts as verified",
        paragraphs: [
          "A story is verified when it is tied to a registered source (government portal, institute notice, licensed publisher feed) or approved by an editor after correspondent submission with evidence.",
          "The verified badge on a story means the desk has confirmed source identity — not that every detail is forever correct. Government notices can be updated; we refresh and correct when official sources change.",
        ],
      },
      {
        heading: "Automated monitoring",
        paragraphs: [
          "Fetch agents pull RSS and public notices only from sources on our Source Registry. Each source has a trust tier, allowed domains, and a target section (News or History).",
          "Raw ingests are not published automatically. They enter a review pipeline where relevance filters (North Bihar, Mithila, Seemanchal) and duplicate checks run before an editor or auto-rule approves publication.",
        ],
      },
      {
        heading: "Correspondent reports",
        paragraphs: [
          "Field correspondents submit drafts with location, photos, and notes. These always enter the review queue — even from trusted contributors. Editors check facts, tone, and safety before publish.",
          "Correspondent names appear on published field reports so readers know who reported from the ground.",
        ],
      },
      {
        heading: "What we do not publish",
        paragraphs: [
          "Unattributed rumour, hate speech, paid political promotion disguised as news, or content with no North Bihar relevance.",
          "We do not scrape private groups, leaked documents without public verification, or sites outside a source's domain allowlist.",
        ],
      },
    ],
    workflowTitle: "From source to live story",
    workflowSteps: [
      {
        title: "Register the source",
        description:
          "Admins add government portals, institute sites, or monitored RSS feeds to the public Source Registry with trust tier and allowed domains.",
      },
      {
        title: "Fetch & ingest",
        description:
          "Agents pull new items on a schedule. Each item is stored as a raw ingest with URL, title, body snapshot, and timestamp.",
      },
      {
        title: "Relevance & duplicate check",
        description:
          "North Bihar keywords, district inference, and hash checks filter out irrelevant or duplicate items before review.",
      },
      {
        title: "Editorial review",
        description:
          "Editors or automated rules approve, reject, or flag for human review. Sensitive topics (crime, floods, health) default to human review.",
      },
      {
        title: "Publish with attribution",
        description:
          "Approved stories go live with category, district, source name, source link, correspondent (if any), and freshness badges.",
      },
      {
        title: "Correct or update",
        description:
          "Readers can report errors via Contact. We update, annotate, or remove stories when official sources change or errors are confirmed.",
      },
    ],
    trustTitle: "Source trust tiers",
    trustTiers: [
      {
        tierKey: "TIER_1_GOV",
        label: "Tier 1 — Government",
        description:
          "Official state or district government domains (e.g. bihar.gov.in, WRD flood bulletins). Highest priority for notices, schemes, and disaster alerts.",
      },
      {
        tierKey: "TIER_2_INSTITUTE",
        label: "Tier 2 — Institute & network",
        description:
          "Universities, boards, hospitals, and our verified correspondent network. Used for education notices, campus news, and field reports.",
      },
      {
        tierKey: "TIER_3_COMMERCIAL",
        label: "Tier 3 — Monitored media feeds",
        description:
          "Licensed or aggregated news searches (e.g. Google News queries for North Bihar). Always cross-checked for local relevance before publish.",
      },
      {
        tierKey: "UNVERIFIED",
        label: "Unverified — pending review",
        description:
          "New sources awaiting desk verification. Ingests may be held until an editor confirms the domain and trust level.",
      },
    ],
    badgesTitle: "Freshness badges on stories",
    badgeNotes: [
      "Live — published or updated within the last 2 hours.",
      "New — published today.",
      "Older / Archive — verify dates before sharing; may still be accurate but not breaking.",
      "Breaking (red badge) — urgent developing story; we update as facts are confirmed.",
      "Green live pulse — feed refreshed recently with new North Bihar stories.",
    ],
    correctionsTitle: "Corrections & tips",
    correctionsParagraphs: [
      "Email us with the article link, what should change, and a link to an official source if available. We aim to review corrections within 2–3 business days.",
      "For urgent flood or safety information, mark your message URGENT. For original field tips, use the correspondent portal or contact form with district and photo.",
    ],
    sourcesLink: "View the full public Source Registry →",
    contactCta: "Request a correction",
    reportCta: "Report from the field",
  },
  sourcesPage: {
    title: "Source Registry",
    subtitle:
      "Registered sources we monitor for North Bihar news and heritage — with trust tier and last fetch time",
    hindi: "स्रोत रजिस्ट्री",
    intro:
      "This page lists every active source registered on North Bihar Now. We only ingest from these domains and feeds. Click through to the official site for applications, full notices, and primary documents. Automated pulls are reviewed before publication — see How We Verify for our editorial workflow.",
    lastUpdated: "June 2026",
    statsActive: "Active registered sources",
    statsMonitored: "Fetched recently",
    statsPublished: "Articles linked to sources",
    verifyLink: "How we verify stories →",
    newsGroupTitle: "News sources",
    historyGroupTitle: "History & heritage sources",
    empty: "No active sources registered yet. Run seed or add sources in Admin.",
    footerNote:
      "Inactive or removed sources are not shown. Last fetch time reflects our monitoring agents, not the source site's own update time.",
  },
};
