import { randomBytes } from "node:crypto";
import type { AlertChannel, AlertFrequency, AlertSubscription } from "@prisma/client";
import { SITE_NAME } from "@/lib/brand";
import { prisma } from "@/lib/db/prisma";
import { normalizePhone } from "@/lib/auth/otp";
import { NORTH_BIHAR_DISTRICT_NAMES } from "@/lib/geo";
import { absoluteUrl } from "@/lib/alerts/urls";
import { senderFor } from "@/lib/alerts/senders";
import { ALERT_CONSENT_TEXT, type AlertLanguage } from "@/lib/alerts/consent";

export type SubscribeInput = {
  channel: AlertChannel;
  address: string;
  districts: string[];
  language: AlertLanguage;
  frequency: AlertFrequency;
  userId?: string;
};

export type SubscribeResult =
  | { ok: true; status: "pending" | "already_active"; devConfirmUrl?: string }
  | { ok: false; error: "invalid_address" | "channel_unavailable" | "send_failed" };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function normalizeAddress(channel: AlertChannel, raw: string): string | null {
  const value = raw.trim();
  switch (channel) {
    case "EMAIL":
      return EMAIL_RE.test(value) && value.length <= 254 ? value.toLowerCase() : null;
    case "WHATSAPP": {
      const phone = normalizePhone(value);
      return /^\+91[6-9]\d{9}$/.test(phone) ? phone : null;
    }
    default: {
      const unhandled: never = channel;
      throw new Error(`Unknown alert channel ${String(unhandled)}`);
    }
  }
}

export function cleanDistricts(districts: string[]): string[] {
  const known = new Set<string>(NORTH_BIHAR_DISTRICT_NAMES);
  return [...new Set(districts.filter((d) => known.has(d)))];
}

function newToken(): string {
  return randomBytes(24).toString("base64url");
}

export function confirmUrl(token: string) {
  return absoluteUrl(`/alerts/confirm?token=${token}`);
}

export function unsubscribeUrl(token: string) {
  return absoluteUrl(`/alerts/unsubscribe?token=${token}`);
}

export function unsubscribeLinks(token: string) {
  return { unsubscribeUrl: unsubscribeUrl(token), oneClickUnsubscribeUrl: absoluteUrl(`/api/alerts/unsubscribe?token=${token}`) };
}

function districtSummary(districts: string[], language: AlertLanguage): string {
  if (districts.length === 0) return language === "hi" ? "पूरा उत्तर बिहार" : "all of North Bihar";
  return districts.join(", ");
}

function confirmationMessage(sub: Pick<AlertSubscription, "token" | "districts" | "language">) {
  const language: AlertLanguage = sub.language === "en" ? "en" : "hi";
  const link = confirmUrl(sub.token);
  const areas = districtSummary(sub.districts, language);
  return language === "hi"
    ? {
        subject: `${SITE_NAME}: अलर्ट की पुष्टि करें`,
        text: `${areas} की खबरों का डाइजेस्ट शुरू करने के लिए पुष्टि करें: ${link}\n\nअगर आपने यह अनुरोध नहीं किया, तो इस संदेश को अनदेखा करें।`,
        ...unsubscribeLinks(sub.token),
      }
    : {
        subject: `${SITE_NAME}: confirm your news alerts`,
        text: `Confirm to start your news digest for ${areas}: ${link}\n\nIf you did not ask for this, ignore this message.`,
        ...unsubscribeLinks(sub.token),
      };
}

export async function requestSubscription(input: SubscribeInput): Promise<SubscribeResult> {
  const address = normalizeAddress(input.channel, input.address);
  if (!address) return { ok: false, error: "invalid_address" };
  const sender = senderFor(input.channel);
  if (!sender) return { ok: false, error: "channel_unavailable" };

  const districts = cleanDistricts(input.districts);
  const existing = await prisma.alertSubscription.findUnique({ where: { channel_address: { channel: input.channel, address } } });
  // An active subscriber's preferences only change through their own links, never from an unauthenticated form.
  if (existing?.status === "ACTIVE") return { ok: true, status: "already_active" };

  const data = {
    districts,
    language: input.language,
    frequency: input.frequency,
    status: "PENDING" as const,
    token: newToken(),
    consentText: ALERT_CONSENT_TEXT[input.language],
    consentAt: new Date(),
    unsubscribedAt: null,
    userId: input.userId ?? existing?.userId ?? null,
  };
  const sub = existing
    ? await prisma.alertSubscription.update({ where: { id: existing.id }, data })
    : await prisma.alertSubscription.create({ data: { ...data, channel: input.channel, address } });

  const outcome = await sender.send(address, confirmationMessage(sub), "confirm");
  await prisma.alertDelivery.create({
    data: { subscriptionId: sub.id, kind: "confirm", ok: outcome.ok, provider: outcome.provider, error: outcome.ok ? null : outcome.error },
  });
  if (!outcome.ok) return { ok: false, error: "send_failed" };
  return { ok: true, status: "pending", devConfirmUrl: outcome.provider === "dev-log" ? confirmUrl(sub.token) : undefined };
}

export async function findByToken(token: string) {
  if (!token || token.length > 64) return null;
  return prisma.alertSubscription.findUnique({ where: { token } });
}

export async function confirmSubscription(token: string) {
  const sub = await findByToken(token);
  if (!sub || sub.status === "UNSUBSCRIBED") return null;
  if (sub.status === "ACTIVE") return sub;
  return prisma.alertSubscription.update({ where: { id: sub.id }, data: { status: "ACTIVE", confirmedAt: new Date() } });
}

export async function unsubscribe(token: string) {
  const sub = await findByToken(token);
  if (!sub) return null;
  if (sub.status === "UNSUBSCRIBED") return sub;
  return prisma.alertSubscription.update({ where: { id: sub.id }, data: { status: "UNSUBSCRIBED", unsubscribedAt: new Date() } });
}
