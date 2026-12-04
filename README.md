# North Bihar Now — North Bihar Media Platform

> **Breaking news, jobs, marketplace, and culture** for Seemanchal & Mithila.

**Domain (planned):** [northbiharnow.in](https://northbiharnow.in)

## Quick start

```bash
docker compose up -d          # Postgres + Redis
cp web/.env.example web/.env.local  # AUTH_SECRET, Google OIDC, AGENT_CRON_SECRET, Razorpay
npm install
npm run db:deploy             # apply prisma/migrations
npm run db:seed
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) · Admin: `/admin/control` (ADMIN role)

### Database migrations

Schema changes go through Prisma Migrate: edit `web/prisma/schema.prisma`, then `npm run db:migrate` (creates a migration under `web/prisma/migrations/` and applies it locally). Commit the migration; servers apply it with `npm run db:deploy`.

A database created earlier with `prisma db push` already has the schema — mark the baseline as applied once with `npm run db:baseline --prefix web`, then use `db:deploy` as normal.

### Checks

`npm run typecheck --prefix web`, `npm run lint --prefix web` and `npm test` run in CI (`.github/workflows/ci.yml`) along with a migration and production build check.

See [BACKEND.md](BACKEND.md) for agents, versioning, APIs, and ~1L traffic notes.
See [LAPTOP_HOSTING.md](LAPTOP_HOSTING.md) to run everything on your laptop (₹0 hosting).

## What's live (v0.3 — end-to-end)

| Layer | Status |
|-------|--------|
| **News** | PostgreSQL articles, `/news`, `/news/[slug]`, breaking ticker from DB |
| **Jobs & courses** | Seeded + API `/api/jobs` |
| **Marketplace** | DB listings + POST `/api/marketplace` (rate limited) |
| **Culture** | DB pillars, facts, stories |
| **Poll** | Live poll with vote API + cookie dedup |
| **Ads** | Tier config in DB, enquiry form, Razorpay order + webhook |
| **Agents** | Scrape → review → publish pipeline (`npm run agents:daily`) |
| **Auth** | Google OIDC + phone OTP, admin review queue |

## MVP routes

| Section | Route |
|---------|-------|
| Home | `/` |
| News | `/news`, `/news/[slug]` |
| Jobs & Upskill | `/jobs` |
| Marketplace | `/marketplace` |
| Culture | `/culture` |
| Advertise | `/advertise` |
| Admin | `/admin`, `/admin/control`, `/admin/sources`, `/admin/review`, `/admin/releases` |

## Tech stack (you own everything)

| Layer | Choice |
|-------|--------|
| Frontend | **Next.js 15** (App Router, React 19) |
| API | **Next.js API routes** |
| Database | **PostgreSQL** + **Prisma** |
| Cache | In-memory (swap to Upstash Redis at scale) |
| Auth | **NextAuth.js** v5 |
| Payments | **Razorpay** |
| Hosting path | Vercel + RDS / EC2 |

See [ARCHITECTURE.md](ARCHITECTURE.md) for system context and monetisation.

## Folder layout

```
projectBihar/
├── README.md
├── ARCHITECTURE.md
├── BACKEND.md
├── docker-compose.yml
├── web/
│   ├── prisma/schema.prisma
│   ├── prisma/seed.ts
│   └── src/app/api/...
```
