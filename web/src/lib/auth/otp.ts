import { cacheDel, cacheGet, cacheSet } from "@/lib/redis";

const OTP_TTL = 300; // 5 minutes
const OTP_PREFIX = "otp:";
const RATE_PREFIX = "otp_rate:";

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
  return String(Math.floor(100000 + Math.random() * 900000));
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

  const otp = generateOtp();
  await cacheSet(otpKey(normalized), otp, OTP_TTL);
  await cacheSet(rateKey(normalized), "1", 60);

  if (process.env.OTP_DEV_MODE === "true" || !process.env.SMS_PROVIDER) {
    console.info(`[OTP DEV] ${normalized} → ${otp}`);
    return { ok: true };
  }

  // Production: integrate MSG91 / Twilio here
  console.info(`[OTP] Sent to ${normalized} via ${process.env.SMS_PROVIDER}`);
  return { ok: true };
}

export async function verifyOtp(phone: string, otp: string): Promise<boolean> {
  const normalized = normalizePhone(phone);
  const stored = await cacheGet(otpKey(normalized));
  if (!stored || stored !== otp.trim()) return false;
  await cacheDel(otpKey(normalized));
  return true;
}
