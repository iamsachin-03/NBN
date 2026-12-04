import { NextResponse } from "next/server";
import { limitByIp } from "@/lib/security/request";
import { z } from "zod";
import { prisma, isDatabaseReady } from "@/lib/db/prisma";
import { hashPassword } from "@/lib/auth/password";
import { normalizePhone } from "@/lib/auth/otp";
import { sendWhatsAppWelcome } from "@/lib/notifications/whatsapp";

const schema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(254),
  password: z.string().min(8).max(128),
  phone: z.string().trim().min(10).max(20).optional().or(z.literal("")),
  whatsappOptIn: z.boolean().default(false),
});

export async function POST(request: Request) {
  const limited = await limitByIp(request, "register", 5, 3600);
  if (limited) return limited;

  if (!(await isDatabaseReady())) return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
  try {
    const input = schema.parse(await request.json());
    const email = input.email.toLowerCase();
    const exists = await prisma.user.findUnique({ where: { email } });
    if (exists) return NextResponse.json({ error: "An account already exists for this email" }, { status: 409 });
    if (input.whatsappOptIn && !input.phone) return NextResponse.json({ error: "A WhatsApp number is required to opt in" }, { status: 400 });
    const phone = input.phone ? normalizePhone(input.phone) : undefined;
    const user = await prisma.user.create({
      data: { name: input.name, email, passwordHash: await hashPassword(input.password), phone, whatsappOptIn: input.whatsappOptIn },
    });
    if (user.whatsappOptIn && user.phone) void sendWhatsAppWelcome({ phone: user.phone, name: user.name });
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) return NextResponse.json({ error: "Please check your signup details" }, { status: 400 });
    return NextResponse.json({ error: "Could not create account" }, { status: 500 });
  }
}
