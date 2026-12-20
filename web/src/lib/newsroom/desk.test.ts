import { describe, expect, it } from "vitest";
import { CLAIM_MINUTES, isClaimedByOther, isRejectReason, parseFactors } from "@/lib/newsroom/desk";

describe("review claims", () => {
  const now = new Date("2026-12-20T10:00:00Z");
  const minutesAgo = (m: number) => new Date(now.getTime() - m * 60_000);

  it("locks a story another editor claimed recently", () => {
    expect(isClaimedByOther({ claimedById: "u2", claimedAt: minutesAgo(2) }, "u1", now)).toBe(true);
  });

  it("never locks a reviewer out of their own claim", () => {
    expect(isClaimedByOther({ claimedById: "u1", claimedAt: minutesAgo(2) }, "u1", now)).toBe(false);
  });

  it("lets a claim lapse so abandoned tabs don't block the queue", () => {
    expect(isClaimedByOther({ claimedById: "u2", claimedAt: minutesAgo(CLAIM_MINUTES + 1) }, "u1", now)).toBe(false);
    expect(isClaimedByOther({ claimedById: null, claimedAt: null }, "u1", now)).toBe(false);
  });
});

describe("desk payload helpers", () => {
  it("accepts only known reject reasons", () => {
    expect(isRejectReason("NOT_NORTH_BIHAR")).toBe(true);
    expect(isRejectReason("toString")).toBe(false);
    expect(isRejectReason(undefined)).toBe(false);
  });

  it("keeps well-formed score factors only", () => {
    expect(parseFactors([{ label: "Trusted outlet", delta: 0.2 }, { label: 3 }, null])).toEqual([{ label: "Trusted outlet", delta: 0.2 }]);
    expect(parseFactors(null)).toEqual([]);
  });
});
