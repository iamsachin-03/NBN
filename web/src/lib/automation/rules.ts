import type { AutomationRule, SourceTrustLevel } from "@prisma/client";
import { prisma } from "@/lib/db/prisma";
import { divisionOfDistrict } from "@/lib/geo";

export type RuleSubject = {
  district: string;
  category: string;
  score: number;
  sourceTrust: SourceTrustLevel;
  sourceKind: "agent" | "correspondent";
};

export function ruleMatches(rule: AutomationRule, s: RuleSubject): boolean {
  if (!rule.enabled) return false;
  if (rule.district && rule.district !== s.district) return false;
  if (rule.division && divisionOfDistrict(s.district)?.id !== rule.division) return false;
  if (rule.category && rule.category !== s.category) return false;
  if (rule.sourceTrust && rule.sourceTrust !== s.sourceTrust) return false;
  if (rule.sourceKind && rule.sourceKind !== s.sourceKind) return false;
  if (s.score < rule.minScore) return false;
  if (rule.maxScore != null && s.score > rule.maxScore) return false;
  return true;
}

export async function loadActiveRules(): Promise<AutomationRule[]> {
  return prisma.automationRule.findMany({
    where: { enabled: true },
    orderBy: [{ priority: "asc" }, { createdAt: "asc" }],
  });
}

/** First enabled match in priority order. */
export function pickRule(rules: AutomationRule[], s: RuleSubject): AutomationRule | null {
  return rules.find((r) => ruleMatches(r, s)) ?? null;
}
