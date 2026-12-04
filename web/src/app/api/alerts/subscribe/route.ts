import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/auth";
import { isDatabaseReady } from "@/lib/db/prisma";
import { rateLimit } from "@/lib/rate-limit";
import { normalizeAddress, requestSubscription } from "@/lib/alerts/subscriptions";

const schema = z.object({
  channel: z.enum(["EMAIL", "WHATSAPP"]),
  address: z.string().trim().min(5).max(254),
  districts: z.array(z.string().max(40)).max(30).default([]),
  language: z.enum(["hi", "en"]).default("hi"),
  frequency: z.enum(["DAILY", "WEEKLY"]).default("DAILY"),
  consent: z.literal(true),
});

const ERRORS = {
  invalid_address: { status: 400, message: "Please enter a valid email or Indian mobile number." },
  channel_unavailable: { status: 503, message: "This alert channel is not available yet. Please try another." },
  send_failed: { status: 502, message: "We could not send the confirmation message. Please try again later." },
} as const;

export async function POST(request: Request) {
  if (!(await isDatabaseReady())) return NextResponse.json({ error: "Alerts are unavailable right now." }, { status: 503 });

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (!(await rateLimit(`alerts-ip:${ip}`, 10, 3600)).ok) {
    return NextResponse.json({ error: "Too many requests. Please try again later." }, { status: 429 });
  }

  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Please choose a channel, enter your contact and accept the consent." }, { status: 400 });
  const input = parsed.data;

  const address = normalizeAddress(input.channel, input.address);
  if (!address) return NextResponse.json({ error: ERRORS.invalid_address.message }, { status: ERRORS.invalid_address.status });
  // Confirmation messages go to a third party's inbox, so each address gets few of them.
  if (!(await rateLimit(`alerts-addr:${input.channel}:${address}`, 3, 3600)).ok) {
    return NextResponse.json({ error: "A confirmation was sent recently. Please check your messages." }, { status: 429 });
  }

  const session = await auth();
  const result = await requestSubscription({ ...input, userId: session?.user?.id });
  if (!result.ok) {
    const { status, message } = ERRORS[result.error];
    return NextResponse.json({ error: message }, { status });
  }
  return NextResponse.json(result, { status: result.status === "pending" ? 202 : 200 });
}
