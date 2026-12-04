/** Seeded development logins live on this non-routable domain and are refused in production. */
export const TEST_ACCOUNT_DOMAIN = "northbiharnow.local";
export const TEST_ADMIN_EMAIL = `test@${TEST_ACCOUNT_DOMAIN}`;

export function isLocalTestAccount(email: string): boolean {
  return email.toLowerCase().endsWith(`@${TEST_ACCOUNT_DOMAIN}`);
}

/** The seed creates the test admin only when asked to, and never for a production build. */
export function shouldSeedTestAdmin(): boolean {
  return process.env.SEED_TEST_ADMIN === "true" && process.env.NODE_ENV !== "production";
}
