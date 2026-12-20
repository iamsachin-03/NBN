import type { VerifiedSource } from "@prisma/client";
import { describe, expect, it } from "vitest";
import { CORRESPONDENT_SOURCE_NAME } from "@/lib/agents/north-bihar";
import { hashContent, reviewIngest, slugify } from "@/lib/agents/source-review-agent";

function source(overrides: Partial<VerifiedSource> = {}): VerifiedSource {
  return {
    name: "Bihar Government Portal",
    type: "GOVERNMENT",
    trustLevel: "TIER_1_GOV",
    domainAllowlist: ["state.bihar.gov.in"],
    targetSection: "NEWS",
    ...overrides,
  } as VerifiedSource;
}

const LONG_BODY =
  "The Water Resources Department reviewed embankment work along the Kosi in Supaul and Saharsa ahead of the monsoon, with district officials in attendance.";

describe("reviewIngest", () => {
  it("auto-approves a relevant tier-1 government story on an allowlisted domain", () => {
    const result = reviewIngest(source(), {
      rawUrl: "https://state.bihar.gov.in/prdbihar/SectionInformation.html#pr-12",
      rawTitle: "Kosi embankment repair reviewed in Supaul district",
      rawBody: LONG_BODY,
    });
    expect(result.decision).toBe("AUTO_APPROVED");
    expect(result.score).toBeGreaterThanOrEqual(0.75);
  });

  it("sends the same story from a commercial source to the editor queue at most", () => {
    const result = reviewIngest(source({ trustLevel: "TIER_3_COMMERCIAL", type: "NEWS_AGENCY", domainAllowlist: [] }), {
      rawUrl: "https://example-news.in/kosi",
      rawTitle: "Kosi embankment repair reviewed in Supaul district",
      rawBody: LONG_BODY,
    });
    expect(result.decision).not.toBe("AUTO_APPROVED");
  });

  it("keeps off-allowlist URLs from a trusted source out of auto-approval", () => {
    const onList = reviewIngest(source(), { rawUrl: "https://state.bihar.gov.in/a", rawTitle: "x".repeat(30), rawBody: LONG_BODY });
    const offList = reviewIngest(source(), { rawUrl: "https://elsewhere.com/a", rawTitle: "x".repeat(30), rawBody: LONG_BODY });
    expect(offList.score).toBeLessThan(onList.score);
    expect(onList.decision).toBe("AUTO_APPROVED");
    expect(offList.decision).not.toBe("AUTO_APPROVED");
  });

  it("still sends an official release about a minor or sexual violence to an editor", () => {
    const result = reviewIngest(source(), {
      rawUrl: "https://state.bihar.gov.in/prdbihar/pr-77",
      rawTitle: "Supaul police arrest accused in POCSO case involving a minor",
      rawBody: `${LONG_BODY} Police in Supaul registered a POCSO case and arrested the accused.`,
    });
    expect(result.decision).toBe("NEEDS_HUMAN");
    expect(result.holdReason).toMatch(/victim/);
  });

  it("holds a sensitive headline-only story instead of queueing it with nothing to publish", () => {
    const result = reviewIngest(
      source({ trustLevel: "TIER_3_COMMERCIAL", type: "NEWS_AGENCY", domainAllowlist: ["news.google.com"] }),
      { rawUrl: "https://news.google.com/rss/articles/x", rawTitle: "पूर्वी चंपारण में तस्कर गिरोह का नेटवर्क, पुलिस ने दो को गिरफ्तार किया", rawBody: "" },
      { publisher: "Dainik Jagran", corroborators: 1, hasFullText: false, district: "East Champaran" },
    );
    expect(result.decision).toBe("HELD");
  });

  it("rejects spam", () => {
    const result = reviewIngest(source({ trustLevel: "UNVERIFIED", type: "NEWS_AGENCY", domainAllowlist: [] }), {
      rawUrl: "https://spam.example/win",
      rawTitle: "Click here for free money in Darbhanga",
      rawBody: "casino ".repeat(30),
    });
    expect(result.decision).toBe("REJECTED");
  });

  it("never auto-approves correspondent reports", () => {
    const result = reviewIngest(source({ name: CORRESPONDENT_SOURCE_NAME, domainAllowlist: [] }), {
      rawUrl: "https://northbiharnow.in/correspondent/drafts/1",
      rawTitle: "Kosi embankment repair reviewed in Supaul district",
      rawBody: LONG_BODY,
    });
    expect(result.decision).toBe("NEEDS_HUMAN");
  });

  it("keeps the score within 0..1", () => {
    const result = reviewIngest(source({ trustLevel: "UNVERIFIED", domainAllowlist: ["x.in"] }), {
      rawUrl: "not a url",
      rawTitle: "casino",
      rawBody: "",
    });
    expect(result.score).toBeGreaterThanOrEqual(0);
    expect(result.score).toBeLessThanOrEqual(1);
  });
});

describe("reviewIngest confidence routing", () => {
  const desk = source({
    name: "Prabhat Khabar — Madhubani",
    type: "NEWS_AGENCY",
    trustLevel: "TIER_3_COMMERCIAL",
    domainAllowlist: ["prabhatkhabar.com"],
    district: "Madhubani",
  });
  const FULL =
    "मधुबनी. जिले के बेनीपट्टी प्रखंड में मखाना किसानों के लिए नया प्रसंस्करण केंद्र शुरू हुआ। केंद्र में रोज 20 क्विंटल मखाना की प्रोसेसिंग हो सकेगी। जिलाधिकारी ने कहा कि इससे 500 किसानों को फायदा होगा। अगले साल दो और केंद्र खोले जाएंगे और प्रशिक्षण भी मिलेगा।";
  const story = { rawUrl: "https://prabhatkhabar.com/state/bihar/madhubani/makhana", rawTitle: "बेनीपट्टी में मखाना प्रसंस्करण केंद्र शुरू", rawBody: FULL };

  it("auto-publishes a full-text, non-sensitive district report from an established paper as single-source", () => {
    const result = reviewIngest(desk, story, { publisher: "Prabhat Khabar", hasFullText: true, district: "Madhubani" });
    expect(result.decision).toBe("AUTO_APPROVED");
    expect(result.verification).toBe("SINGLE_SOURCE");
  });

  it("labels it corroborated when another outlet reported it", () => {
    const result = reviewIngest(desk, story, { publisher: "Prabhat Khabar", hasFullText: true, district: "Madhubani", corroborators: 1 });
    expect(result.verification).toBe("CORROBORATED");
  });

  it("sends sensitive stories to a person whatever the score", () => {
    const result = reviewIngest(
      desk,
      { ...story, rawTitle: "बेनीपट्टी में दो बदमाश गिरफ्तार", rawBody: `पुलिस ने छापेमारी कर दो बदमाशों को गिरफ्तार किया। ${FULL}` },
      { publisher: "Prabhat Khabar", hasFullText: true, district: "Madhubani", corroborators: 2 }
    );
    expect(result.decision).toBe("NEEDS_HUMAN");
    expect(result.holdReason).toMatch(/Sensitive: crime/);
  });

  it("holds headline-only items instead of queueing them", () => {
    const gn = source({ name: "Google News (Hindi) — Darbhanga division", type: "NEWS_AGENCY", trustLevel: "TIER_3_COMMERCIAL", domainAllowlist: ["news.google.com"] });
    const result = reviewIngest(
      gn,
      { rawUrl: "https://news.google.com/rss/articles/x", rawTitle: "मधुबनी में मखाना केंद्र शुरू", rawBody: "मधुबनी में मखाना केंद्र शुरू Jagran" },
      { publisher: "Jagran", hasFullText: false, district: "Madhubani" }
    );
    expect(result.decision).toBe("HELD");
  });

  it("rejects items from social media", () => {
    const result = reviewIngest(desk, story, { publisher: "Instagram", hasFullText: true, district: "Madhubani" });
    expect(result.decision).toBe("REJECTED");
  });

  it("queues single reports from unknown outlets", () => {
    const result = reviewIngest(
      source({ name: "Local site", type: "NEWS_AGENCY", trustLevel: "TIER_3_COMMERCIAL", domainAllowlist: [] }),
      story,
      { publisher: "Mithila Local Blog", hasFullText: true, district: "Madhubani" }
    );
    expect(result.decision).toBe("NEEDS_HUMAN");
    expect(result.holdReason).toMatch(/Single report/);
  });
});

describe("content helpers", () => {
  it("hashes deterministically", () => {
    expect(hashContent("u", "t", "b")).toBe(hashContent("u", "t", "b"));
    expect(hashContent("u", "t", "b")).not.toBe(hashContent("u", "t", "c"));
  });

  it("slugifies English and Hindi titles", () => {
    expect(slugify("  Kosi Flood: 3 Districts Alert! ")).toBe("kosi-flood-3-districts-alert");
    expect(slugify("दरभंगा में बाढ़")).toMatch(/^दरभंगा-/);
    expect(slugify("a".repeat(200))).toHaveLength(80);
  });
});

describe("heritage feeds", () => {
  const heritage = source({ name: "Google News — North Bihar Heritage", type: "NEWS_AGENCY", trustLevel: "TIER_3_COMMERCIAL", targetSection: "HISTORY", domainAllowlist: ["news.google.com"] });

  it("publishes Bihar heritage links but not other states' forts", () => {
    const bihar = reviewIngest(heritage, { rawUrl: "https://news.google.com/rss/articles/a", rawTitle: "Excavation at Balirajgarh fort in Madhubani reveals Mauryan layers", rawBody: "" }, { publisher: "The Hindu", hasFullText: false });
    const odisha = reviewIngest(heritage, { rawUrl: "https://news.google.com/rss/articles/b", rawTitle: "ASI begins excavation in Cuttack’s Barabati fort", rawBody: "" }, { publisher: "Times of India", hasFullText: false });
    expect(bihar.decision).toBe("AUTO_APPROVED");
    expect(odisha.decision).not.toBe("AUTO_APPROVED");
  });
});
