import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import Credentials from "next-auth/providers/credentials";
import { prisma } from "@/lib/db/prisma";
import type { Role } from "@prisma/client";
import type { JWT } from "next-auth/jwt";
import { verifyPassword } from "@/lib/auth/password";
import { isLocalTestAccount } from "@/lib/auth/test-account";
import { rateLimit } from "@/lib/rate-limit";
import { clientIp } from "@/lib/security/request";

const LOGIN_WINDOW_SEC = 15 * 60;
const LOGIN_MAX_PER_ACCOUNT = 10;
const LOGIN_MAX_PER_IP = 30;

async function upsertGoogleUser(email: string, name?: string | null, image?: string | null) {
  const bootstrapAdmin =
    process.env.SEED_ADMIN_EMAIL?.trim() || "admin@northbiharnow.in";
  const isBootstrapAdmin = email.toLowerCase() === bootstrapAdmin.toLowerCase();

  let user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    user = await prisma.user.create({
      data: {
        email,
        emailVerified: new Date(),
        name,
        image,
        role: isBootstrapAdmin ? "ADMIN" : "READER",
      },
    });
  } else if (isBootstrapAdmin && user.role !== "ADMIN") {
    user = await prisma.user.update({
      where: { id: user.id },
      data: { role: "ADMIN" },
    });
  }
  return user;
}

const googleClientId =
  process.env.AUTH_GOOGLE_ID?.trim() ||
  process.env.GOOGLE_CLIENT_ID?.trim();
const googleClientSecret =
  process.env.AUTH_GOOGLE_SECRET?.trim() ||
  process.env.GOOGLE_CLIENT_SECRET?.trim();
const googleConfigured = Boolean(googleClientId && googleClientSecret);

async function enrichTokenFromDb(token: JWT) {
  if (!token.sub) return;
  try {
    const dbUser = await prisma.user.findUnique({
      where: { id: token.sub },
      select: { role: true, email: true, name: true, image: true },
    });
    if (!dbUser) return;

    const bootstrap = process.env.SEED_ADMIN_EMAIL?.trim().toLowerCase();
    if (
      bootstrap &&
      dbUser.email?.toLowerCase() === bootstrap &&
      dbUser.role !== "ADMIN"
    ) {
      const updated = await prisma.user.update({
        where: { id: token.sub },
        data: { role: "ADMIN" },
      });
      token.role = updated.role;
    } else {
      token.role = dbUser.role;
    }
  } catch {
    // DB unavailable — keep existing token.role if any
  }
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  secret:
    process.env.AUTH_SECRET ??
    (process.env.NODE_ENV === "development"
      ? "dev-northbiharnow-local-only-not-for-production"
      : undefined),
  // Required for next start on localhost / LAN; OAuth still uses AUTH_URL when set
  trustHost: true,
  providers: [
    ...(googleConfigured
      ? [
          Google({
            clientId: googleClientId!,
            clientSecret: googleClientSecret!,
          }),
        ]
      : []),
    Credentials({
      id: "email-password",
      name: "Email and password",
      credentials: {
        email: { label: "Email or username", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials, request) {
        const email = String(credentials?.email ?? "").trim().toLowerCase();
        const password = String(credentials?.password ?? "");
        if (!email || !password) return null;
        if (isLocalTestAccount(email) && process.env.NODE_ENV === "production") return null;
        const ip = clientIp(request.headers);
        const [perAccount, perIp] = await Promise.all([
          rateLimit(`login:${email}`, LOGIN_MAX_PER_ACCOUNT, LOGIN_WINDOW_SEC),
          rateLimit(`login-ip:${ip}`, LOGIN_MAX_PER_IP, LOGIN_WINDOW_SEC),
        ]);
        if (!perAccount.ok || !perIp.ok) return null;
        const user = await prisma.user.findUnique({ where: { email } });
        if (!user?.passwordHash || !(await verifyPassword(password, user.passwordHash))) return null;
        return { id: user.id, name: user.name, email: user.email, image: user.image };
      },
    }),
    Credentials({
      id: "phone-otp",
      name: "Phone",
      credentials: {
        phone: { label: "Phone", type: "text" },
        otp: { label: "OTP", type: "text" },
      },
      async authorize(credentials) {
        const phone = credentials?.phone as string | undefined;
        const otp = credentials?.otp as string | undefined;
        if (!phone || !otp) return null;

        const { verifyOtp, normalizePhone } = await import("@/lib/auth/otp");
        const valid = await verifyOtp(phone, otp);
        if (!valid) return null;

        const normalized = normalizePhone(phone);
        let user = await prisma.user.findUnique({ where: { phone: normalized } });
        if (!user) {
          user = await prisma.user.create({
            data: {
              phone: normalized,
              phoneVerified: new Date(),
              name: normalized,
            },
          });
        } else if (!user.phoneVerified) {
          user = await prisma.user.update({
            where: { id: user.id },
            data: { phoneVerified: new Date() },
          });
        }
        return {
          id: user.id,
          name: user.name,
          email: user.email,
          image: user.image,
        };
      },
    }),
  ],
  callbacks: {
    async signIn({ user, account, profile }) {
      if (account?.provider === "google" && profile?.email) {
        try {
          const dbUser = await upsertGoogleUser(
            profile.email,
            profile.name,
            (profile as { picture?: string }).picture
          );
          user.id = dbUser.id;
        } catch (e) {
          console.error("[auth] Google signIn DB error:", e);
          return false;
        }
      }
      return true;
    },
    async jwt({ token, user, account, profile }) {
      if (account?.provider === "google" && profile?.email) {
        const dbUser = await prisma.user.findUnique({
          where: { email: profile.email },
          select: { id: true, role: true },
        });
        if (dbUser) {
          token.sub = dbUser.id;
          token.role = dbUser.role;
        }
      }
      if (user?.id) token.sub = user.id;

      await enrichTokenFromDb(token);
      return token;
    },
    async session({ session, token }) {
      const userId = token.sub;
      if (session.user && userId) {
        session.user.id = userId;
        if (token.role) {
          session.user.role = token.role as Role;
        }
        try {
          const dbUser = await prisma.user.findUnique({
            where: { id: userId },
            select: { role: true, name: true, email: true, image: true },
          });
          if (dbUser) {
            session.user.role = dbUser.role;
            session.user.name = dbUser.name ?? session.user.name;
            session.user.email = dbUser.email ?? session.user.email;
            session.user.image = dbUser.image ?? session.user.image;
          }
        } catch {
          // DB unavailable — JWT role still on session.user.role
        }
      }
      return session;
    },
  },
  session: { strategy: "jwt", maxAge: 30 * 24 * 60 * 60 },
  pages: { signIn: "/login", error: "/login" },
});

export function isAdmin(role: Role | string | undefined): boolean {
  return role === "ADMIN" || role === "EDITOR";
}

/** Site operations (agents, cache, prototype) — ADMIN only, not editors */
export function isStrictAdmin(role: Role | string | undefined): boolean {
  return role === "ADMIN";
}
