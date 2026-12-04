import { NextResponse } from "next/server";
import { limitByIp } from "@/lib/security/request";
import { prisma, isDatabaseReady } from "@/lib/db/prisma";

export async function POST(request: Request) {
  const limited = await limitByIp(request, "ad-enquiry", 5, 3600);
  if (limited) return limited;

  if (!(await isDatabaseReady())) {
    return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
  }

  const { name, phone, tierId, goals } = await request.json();
  if (!name || !phone || !tierId) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }

  const enquiry = await prisma.adEnquiry.create({
    data: {
      name: String(name).slice(0, 120),
      phone: String(phone).slice(0, 20),
      tierId: String(tierId),
      goals: goals ? String(goals).slice(0, 500) : undefined,
    },
  });

  return NextResponse.json({ ok: true, id: enquiry.id }, { status: 201 });
}
