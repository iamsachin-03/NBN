import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db/prisma";
import { requireAdmin } from "@/lib/automation/auth";
import { DIVISIONS, NORTH_BIHAR_DISTRICT_NAMES } from "@/lib/geo";
import { NEWS_CATEGORIES } from "@/lib/constants";

const optional = <T extends z.ZodTypeAny>(schema: T) =>
  z.preprocess((v) => (v === "" || v === undefined ? null : v), schema.nullable());

const ruleInput = z.object({
  name: z.string().min(2).max(80),
  enabled: z.boolean().default(true),
  priority: z.number().int().min(0).max(1000).default(100),
  division: optional(z.enum(DIVISIONS.map((d) => d.id) as [string, ...string[]])),
  district: optional(z.enum(NORTH_BIHAR_DISTRICT_NAMES as [string, ...string[]])),
  category: optional(z.enum(NEWS_CATEGORIES as [string, ...string[]])),
  sourceTrust: optional(z.enum(["TIER_1_GOV", "TIER_2_INSTITUTE", "TIER_3_COMMERCIAL", "UNVERIFIED"])),
  sourceKind: optional(z.enum(["agent", "correspondent"])),
  minScore: z.number().min(0).max(1).default(0),
  maxScore: optional(z.number().min(0).max(1)),
  action: z.enum(["AUTO_PUBLISH", "QUEUE", "REJECT"]),
});

export async function GET() {
  if (!(await requireAdmin())) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const rules = await prisma.automationRule.findMany({ orderBy: [{ priority: "asc" }, { createdAt: "asc" }] });
  return NextResponse.json({ rules });
}

export async function POST(request: Request) {
  if (!(await requireAdmin())) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const parsed = ruleInput.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  const rule = await prisma.automationRule.create({ data: parsed.data });
  return NextResponse.json({ rule }, { status: 201 });
}

export async function PATCH(request: Request) {
  if (!(await requireAdmin())) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const json = await request.json().catch(() => null);
  const id = typeof json?.id === "string" ? json.id : null;
  const parsed = ruleInput.partial().safeParse(json);
  if (!id || !parsed.success) return NextResponse.json({ error: "Invalid update" }, { status: 400 });
  const rule = await prisma.automationRule.update({ where: { id }, data: parsed.data });
  return NextResponse.json({ rule });
}

export async function DELETE(request: Request) {
  if (!(await requireAdmin())) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const id = new URL(request.url).searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });
  await prisma.automationRule.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
