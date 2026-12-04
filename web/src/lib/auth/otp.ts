import { randomInt } from "node:crypto";
import { cacheDel, cacheGet, cacheSet } from "@/lib/redis";

const OTP_TTL = 300; // 5 minutes
const OTP_PREFIX = "otp:";
const RATE_PREFIX = "otp_rate:";
const ATTEMPTS_PREFIX = "otp_attempts:";
const MAX_VERIFY_ATTEMPTS = 5;

/**
 * "dev" logs codes to the server console and is refused in production; no SMS gateway is wired yet,
 * so a set SMS_PROVIDER alone does not make phone login available.
 */
export function otpDelivery(): "dev" | "unavailable" {
  if (process.env.OTP_DEV_MODE === "true" && process.env.NODE_ENV !== "production") return "dev";
  return "unavailable";
}

function otpKey(phone: string) {
  return `${OTP_PREFIX}${phone}`;
}

function rateKey(phone: string) {
  return `${RATE_PREFIX}${phone}`;
}

export function normalizePhone(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.length === 10) return `+91${digits}`;
  if (digits.startsWith("91") && digits.length === 12) return `+${digits}`;
  if (phone.startsWith("+")) return phone;
  return `+${digits}`;
}

export function generateOtp(): string {
  return String(randomInt(100000, 1000000));
}

export async function sendOtp(phone: string): Promise<{ ok: boolean; error?: string }> {
  const normalized = normalizePhone(phone);
  if (normalized.length < 12) {
    return { ok: false, error: "Invalid phone number" };
  }

  const recent = await cacheGet(rateKey(normalized));
  if (recent) {
    return { ok: false, error: "Wait 60 seconds before requesting another OTP" };
  }

  if (otpDelivery() === "unavailable") {
    return { ok: false, error: "Phone login is not available yet. Please use email or Google." };
  }

  const otp = generateOtp();
  await cacheSet(otpKey(normalized), otp, OTP_TTL);
  await cacheDel(attemptsKey(normalized));
  await cacheSet(rateKey(normalized), "1", 60);
  console.info(`[OTP DEV] ${normalized} → ${otp}`);
  return { ok: true };
}

function attemptsKey(phone: string) {
  return `${ATTEMPTS_PREFIX}${phone}`;
}

export async function verifyOtp(phone: string, otp: string): Promise<boolean> {
  const normalized = normalizePhone(phone);
  const stored = await cacheGet(otpKey(normalized));
  if (!stored) return false;
  if (stored !== otp.trim()) {
    const attempts = Number((await cacheGet(attemptsKey(normalized))) ?? 0) + 1;
    // Too many wrong guesses burns the code; a new one needs a fresh send (itself rate-limited).
    if (attempts >= MAX_VERIFY_ATTEMPTS) {
      await cacheDel(otpKey(normalized));
      await cacheDel(attemptsKey(normalized));
    } else {
      await cacheSet(attemptsKey(normalized), String(attempts), OTP_TTL);
    }
    return false;
  }
  await cacheDel(otpKey(normalized));
  await cacheDel(attemptsKey(normalized));
  return true;
}
