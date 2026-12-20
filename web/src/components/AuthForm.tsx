"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";
import { useLocale } from "@/contexts/LocaleContext";
import { TEST_ADMIN_EMAIL } from "@/lib/auth/test-account";

export function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const { t } = useLocale();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/";
  const authError = searchParams.get("error");
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [whatsappOptIn, setWhatsappOptIn] = useState(false);
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [googleEnabled, setGoogleEnabled] = useState(false);

  useEffect(() => {
    fetch("/api/auth/capabilities")
      .then((r) => r.json())
      .then((data) => setGoogleEnabled(Boolean(data.google)))
      .catch(() => setGoogleEnabled(false));
  }, []);

  const oauthErrorMessage =
    authError === "Configuration"
      ? "Google OAuth misconfigured: check GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET in .env.local, then restart the server. Open /api/auth/oauth-hints for the exact redirect URI."
      : authError === "Callback" || authError === "OAuthSignin"
        ? "Google sign-in failed (often invalid client secret). In Google Cloud Console, open your OAuth client, create a new Client secret (GOCSPX-…), paste it in .env.local, and restart npm run start:lan."
        : authError === "UntrustedHost"
          ? "Auth host error: use http://localhost:3000 (match AUTH_URL) and restart the server after changing .env.local."
          : authError
          ? `Sign-in error: ${authError}`
          : "";

  async function handleSendOtp() {
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/phone/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Failed");
      setOtpSent(true);
      if (data.devMode) setError("Dev mode: OTP printed in server console");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to send OTP");
    } finally {
      setLoading(false);
    }
  }

  async function handlePhoneLogin() {
    setError("");
    setLoading(true);
    try {
      const result = await signIn("phone-otp", {
        phone,
        otp,
        redirect: false,
      });
      if (result?.error) throw new Error(t.auth.wrongOtp);
      window.location.href = callbackUrl;
    } catch (e) {
      setError(e instanceof Error ? e.message : t.auth.genericError);
    } finally {
      setLoading(false);
    }
  }

  async function handleEmailAuth(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      if (mode === "signup") {
        const res = await fetch("/api/auth/register", {
          method: "POST", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, password, phone, whatsappOptIn }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error ?? "Could not create account");
      }
      const result = await signIn("email-password", { email, password, redirect: false });
      if (result?.error) throw new Error(t.auth.wrongPassword);
      window.location.href = callbackUrl;
    } catch (e) {
      setError(e instanceof Error ? e.message : t.auth.genericError);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-md">
      <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-bold text-gray-900">
          {mode === "login" ? t.auth.login : t.auth.signup}
        </h1>
        <p className="mt-1 text-sm text-gray-600">{t.auth.platformTagline}</p>

        {oauthErrorMessage && (
          <p className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800">
            {oauthErrorMessage}
          </p>
        )}

        {googleEnabled ? (
          <button
            type="button"
            onClick={() => signIn("google", { callbackUrl })}
            className="mt-6 flex w-full items-center justify-center gap-3 rounded-lg border border-gray-300 py-3 text-sm font-semibold hover:bg-gray-50"
          >
            {t.auth.google}
          </button>
        ) : process.env.NODE_ENV === "development" ? (
          <p className="mt-6 rounded-lg border border-dashed border-gray-300 bg-gray-50 px-3 py-3 text-xs text-gray-600">
            Google sign-in is not configured. Set{" "}
            <code className="rounded bg-gray-200 px-1">GOOGLE_CLIENT_ID</code> and{" "}
            <code className="rounded bg-gray-200 px-1">GOOGLE_CLIENT_SECRET</code>{" "}
            in <code className="rounded bg-gray-200 px-1">web/.env.local</code>, then
            restart the dev server. Use phone OTP below in the meantime.
          </p>
        ) : null}

        <form onSubmit={handleEmailAuth} className="mt-6 space-y-3">
          {mode === "signup" && (
            <label className="block text-sm">
              <span className="font-medium text-gray-700">{t.auth.name}</span>
              <input required value={name} onChange={(e) => setName(e.target.value)} className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm" />
            </label>
          )}
          <label className="block text-sm">
            <span className="font-medium text-gray-700">{t.auth.email}</span>
            <input required type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm" />
          </label>
          <label className="block text-sm">
            <span className="font-medium text-gray-700">{t.auth.password}</span>
            <input required type="password" minLength={mode === "signup" ? 8 : undefined} value={password} onChange={(e) => setPassword(e.target.value)} placeholder={mode === "signup" ? t.auth.passwordNewHint : t.auth.passwordHint} className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm" />
          </label>
          {mode === "signup" && (
            <label className="flex items-start gap-2 text-xs text-gray-600">
              <input type="checkbox" checked={whatsappOptIn} onChange={(e) => setWhatsappOptIn(e.target.checked)} className="mt-0.5" />
              <span>{t.auth.whatsappOptIn}</span>
            </label>
          )}
          <button type="submit" disabled={loading} className="w-full rounded-lg bg-brand py-2.5 text-sm font-semibold text-white disabled:opacity-50">
            {mode === "login" ? t.auth.emailLogin : t.auth.emailSignup}
          </button>
          {mode === "login" && process.env.NODE_ENV === "development" && (
            <p className="text-center text-xs text-gray-500">
              Development: <strong>{TEST_ADMIN_EMAIL}</strong> / <strong>test</strong> (seeded with SEED_TEST_ADMIN=true)
            </p>
          )}
        </form>

        <div className="my-6 flex items-center gap-3">
          <div className="h-px flex-1 bg-gray-200" />
          <span className="text-xs text-gray-500">{t.auth.phoneOr}</span>
          <div className="h-px flex-1 bg-gray-200" />
        </div>

        <label className="block text-sm">
          <span className="font-medium text-gray-700">{t.auth.phone}</span>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="98XXXXXXXX"
            className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm"
          />
        </label>

        {!otpSent ? (
          <button
            type="button"
            disabled={loading || phone.length < 10}
            onClick={handleSendOtp}
            className="mt-4 w-full rounded-lg bg-gray-900 py-2.5 text-sm font-semibold text-white disabled:opacity-50"
          >
            {t.auth.sendOtp}
          </button>
        ) : (
          <>
            <label className="mt-4 block text-sm">
              <span className="font-medium text-gray-700">{t.auth.otp}</span>
              <input
                type="text"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                placeholder={t.auth.otpPlaceholder}
                maxLength={6}
                className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm"
              />
            </label>
            <button
              type="button"
              disabled={loading || otp.length < 6}
              onClick={handlePhoneLogin}
              className="mt-4 w-full rounded-lg bg-brand py-2.5 text-sm font-semibold text-white disabled:opacity-50"
            >
              {mode === "login" ? t.auth.verifyLogin : t.auth.verifySignup}
            </button>
          </>
        )}

        {error && (
          <p className="mt-3 rounded bg-amber-50 p-2 text-sm text-amber-800">
            {error}
          </p>
        )}

        <p className="mt-6 text-center text-sm text-gray-600">
          {mode === "login" ? (
            <>
              {t.auth.newHere}{" "}
              <Link href="/signup" className="font-semibold text-brand">
                {t.auth.createAccount}
              </Link>
            </>
          ) : (
            <>
              {t.auth.haveAccount}{" "}
              <Link href="/login" className="font-semibold text-brand">
                {t.auth.login}
              </Link>
            </>
          )}
        </p>
      </div>
    </div>
  );
}
