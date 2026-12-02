import { randomBytes, scrypt as scryptCallback, timingSafeEqual } from "crypto";
import { promisify } from "util";

const scrypt = promisify(scryptCallback);

/** Passwords are never stored directly; this uses Node's memory-hard scrypt. */
export async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16).toString("hex");
  const derived = (await scrypt(password, salt, 64)) as Buffer;
  return `scrypt:${salt}:${derived.toString("hex")}`;
}

export async function verifyPassword(password: string, encoded: string): Promise<boolean> {
  const [scheme, salt, value] = encoded.split(":");
  if (scheme !== "scrypt" || !salt || !value) return false;
  const candidate = (await scrypt(password, salt, 64)) as Buffer;
  const stored = Buffer.from(value, "hex");
  return stored.length === candidate.length && timingSafeEqual(stored, candidate);
}
