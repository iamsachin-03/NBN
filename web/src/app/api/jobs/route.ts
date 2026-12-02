import { NextResponse } from "next/server";
import { prisma, isDatabaseReady } from "@/lib/db/prisma";
import { mapJob } from "@/lib/mappers/job";

export async function GET() {
  if (!(await isDatabaseReady())) {
    return NextResponse.json({ data: [], meta: { db: false } });
  }

  const jobs = await prisma.job.findMany({
    where: { published: true, featured: false },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({
    data: jobs.map(mapJob),
    meta: { count: jobs.length, db: true },
  });
}
