# North Bihar Now — Backend & Agents (v0.4)

> **Full agent docs:** [AGENTS.md](AGENTS.md)

## Three agents + publish (minimum ops)

| Agent | Endpoint | What it does |
|-------|----------|--------------|
| **Fetch** | `POST /api/agents/fetch` | Scrapes verified RSS/HTML; North Bihar relevance filter |
| **Correspondent** | `POST /api/agents/correspondent` | Field drafts → review pipeline |
| **Review** | `POST /api/agents/review` | Scores, auto-approve tier-1 govt, human queue |
| **Publish** | `POST /api/agents/publish` | Live articles |
| **Full pipeline** | `POST /api/agents/daily` | All four steps in order |

Editor sign-off: `/admin/review` (Approve → auto-publish).

## Pipeline overview

```mermaid
flowchart LR
    VS[Verified sources registry] --> SA[Scraper agent]
    SA --> RAW[ScrapedIngest RAW]
    RAW --> RA[Source review agent]
    RA -->|score ≥ 0.75 Tier-1| APPROVED
    RA -->|0.55–0.75| HUMAN[Review queue]
    RA -->|low score| REJECTED
    HUMAN -->|editor approves| APPROVED
    APPROVED --> PA[Publish agent]
    PA --> ART[Article + ArticleVersion v1]
```

## Verified source types

| Type | Example | Default trust |
|------|---------|---------------|
| `GOVERNMENT` | state.bihar.gov.in, WRD | Tier 1 |
| `LICENSED_COMPANY` | Agri FPO with license ref | Tier 3 |
| `INSTITUTE` | LNMU, Darbhanga Medical | Tier 2 |
| `COURSE_PROVIDER` | BSDM, skill partners | Tier 2 |
| `CONTRACT_NOTICE` | Tender / contract portals | Tier 1 |
| `NEWS_AGENCY` | PTI-style feeds (RSS) | Tier 2 |

Each source has `domainAllowlist` — review agent rejects content whose URL host is not on the list.

## Agents

| Agent | Trigger | Endpoint / CLI |
|-------|---------|----------------|
| Scraper | Daily cron | `POST /api/agents/daily` or `npm run agents:daily` |
| Source review | After scrape | Same pipeline |
| Publish | After approve | Same pipeline |

Protect cron with header: `x-cron-secret: $AGENT_CRON_SECRET`

## Auth

- **Google OIDC** — `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET`
- **Phone OTP** — `POST /api/auth/phone/send-otp`, then Credentials provider `phone-otp`
- Dev: `OTP_DEV_MODE=true` logs OTP to console

Pages: `/login`, `/signup`

## Versioning & safe migrations

1. **ArticleVersion** — every publish creates version snapshot; `restore_article` rolls back without losing history
2. **DataSnapshot** — checksum of all published articles before releases
3. **PlatformRelease** — `start_release` auto-snapshots; migration gate tracks SUCCESS/FAILED
4. **APP_VERSION** env — bump on each deploy

Admin UI: `/admin/releases`

## Capacity (~1 lakh users)

| Layer | MVP live setup |
|-------|----------------|
| App | 1–2 EC2 or Vercel + single Node instance |
| DB | PostgreSQL (RDS), `connection_limit=20` in Prisma URL |
| Cache | Redis — 60s article list cache, OTP, rate limits |
| CDN | CloudFront / Vercel edge for static |
| Agents | Cron on same box or separate worker; not in request path |

At ~100k MAU, expect ~5–15k DAU → ~50–200 RPS peak. Redis cache + indexed queries on `published`, `district` is sufficient for MVP.

## Setup

```bash
docker compose up -d          # Postgres + Redis
cd projectBihar
cp web/.env.example web/.env  # fill AUTH_SECRET, Google, AGENT_CRON_SECRET
npm run db:migrate
npm run db:seed
npm run dev
```

Promote admin: set `SEED_ADMIN_EMAIL` or update `User.role` to `ADMIN` in DB.

## Admin routes

| Path | Purpose |
|------|---------|
| `/admin` | Dashboard |
| `/admin/sources` | Register verified sources |
| `/admin/review` | Human review queue |
| `/admin/releases` | Snapshots & release gates |

## Public APIs (v0.3)

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/articles` | GET | Published news (`district`, `category`, `breaking`, `search`, `limit`) |
| `/api/articles/[slug]` | GET | Single article |
| `/api/breaking` | GET | Breaking ticker headlines (hi + en) |
| `/api/jobs` | GET | Job listings |
| `/api/marketplace` | GET/POST | Listings (POST rate-limited) |
| `/api/polls` | GET | Active poll |
| `/api/polls/vote` | POST | Vote once per cookie |
| `/api/ads/tiers` | GET | Ad tier config |
| `/api/ads/order` | POST | Razorpay order (or demo without keys) |
| `/api/ads/enquiry` | POST | Lead form |
| `/api/ads/webhook` | POST | Razorpay `payment.captured` → activate campaign |
| `/api/agents/daily` | POST | Cron: scrape → review → publish |
| `/api/review` | GET/POST | Admin review queue |
| `/api/sources` | GET/POST | Verified source registry |

