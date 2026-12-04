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
