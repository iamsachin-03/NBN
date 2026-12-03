import type { AutomationRule } from "@prisma/client";

export function describeRule(rule: Pick<AutomationRule, "division" | "district" | "category" | "sourceTrust" | "sourceKind" | "minScore" | "maxScore">): string {
  const parts = [
    rule.district ?? (rule.division ? `${rule.division} division` : "any district"),
    rule.category ?? "any category",
    rule.sourceTrust ? rule.sourceTrust.replace(/_/g, " ").toLowerCase() : null,
    rule.sourceKind,
    `score ≥ ${rule.minScore.toFixed(2)}`,
    rule.maxScore != null ? `≤ ${rule.maxScore.toFixed(2)}` : null,
  ];
  return parts.filter(Boolean).join(" · ");
}
