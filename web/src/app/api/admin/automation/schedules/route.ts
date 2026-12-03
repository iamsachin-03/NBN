import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db/prisma";
import { requireAdmin } from "@/lib/automation/auth";
import { ensureSchedules } from "@/lib/automation/scheduler";

const update = z.object({
  id: z.string(),
  enabled: z.boolean().optional(),
  intervalMinutes: z.number().int().min(5).max(10080).optional(),
});

export async function GET() {
  if (!(await requireAdmin())) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  await ensureSchedules();
  return NextResponse.json({ schedules: await prisma.agentSchedule.findMany({ orderBy: { id: "asc" } }) });
}

export async function PATCH(request: Request) {
  if (!(await requireAdmin())) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const parsed = update.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid update" }, { status: 400 });
  const { id, ...data } = parsed.data;
  const current = await prisma.agentSchedule.findUnique({ where: { id } });
  if (!current) return NextResponse.json({ error: "Unknown schedule" }, { status: 404 });

  const interval = data.intervalMinutes ?? current.intervalMinutes;
  const base = current.lastRunAt ?? new Date();
  const schedule = await prisma.agentSchedule.update({
    where: { id },
    data: { ...data, nextRunAt: new Date(base.getTime() + interval * 60_000) },
  });
  return NextResponse.json({ schedule });
}
