import { NextResponse } from "next/server";

/** Helps debug Google OAuth redirect_uri_mismatch — safe to call locally */
export async function GET() {
  const authUrl = process.env.AUTH_URL?.trim().replace(/\/$/, "") ?? "";
  const redirectUri = authUrl
    ? `${authUrl}/api/auth/callback/google`
    : "(set AUTH_URL in .env.local)";

  const clientId = process.env.GOOGLE_CLIENT_ID?.trim() ?? "";
  const secret = process.env.GOOGLE_CLIENT_SECRET?.trim() ?? "";
  const secretLooksWrong =
    secret.length > 0 &&
    (secret === clientId || secret.endsWith(".apps.googleusercontent.com"));

  return NextResponse.json({
    authUrl,
    redirectUri,
    googleClientIdConfigured: Boolean(clientId),
    googleSecretConfigured: Boolean(secret),
    googleSecretLooksWrong: secretLooksWrong,
    instructions: {
      authorizedJavaScriptOrigins: authUrl ? [authUrl] : [],
      authorizedRedirectUris: authUrl ? [redirectUri] : [],
      note:
        "In Google Cloud Console → Credentials → your OAuth client → add the redirect URI exactly as shown above. Open the site at the same AUTH_URL (e.g. http://localhost:3000, not 127.0.0.1). Client secret should start with GOCSPX-, not match the client ID.",
    },
  });
}
