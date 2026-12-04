# North Bihar Now — News Agents (production)

Three agents + publish step run with **minimum people**: one editor (sign-off) + cron.

## Pipeline

```mermaid
flowchart LR
    Sources[RSS / verified sources] --> FA[1. Fetch Agent]
    Field[Correspondent drafts] --> CA[2. Correspondent Agent]
    FA --> RAW[RAW ingests]
    CA --> RAW
    RAW --> RA[3. Review Agent]
    RA -->|auto tier-1 govt| APPROVED
    RA -->|score 0.55+| QUEUE[Editor queue]
    RA -->|low score| REJECTED
    QUEUE -->|editor approves| APPROVED
    APPROVED --> PA[4. Publish Agent]
    PA --> LIVE[Live articles on northbiharnow.in]
```

## 1. Fetch Agent

**Role:** Pull North Bihar news from verified RSS/HTML sources.

- Filters stories by **North Bihar relevance** (districts, Mithila, Seemanchal, Kosi, etc.)
- Tier-1 government sources bypass strict filter
- Fetches full article HTML when RSS snippet is short
- Output: `ScrapedIngest` rows with status `RAW`

**Run:**
```bash
curl -X POST http://localhost:3000/api/agents/fetch \
  -H "x-cron-secret: $AGENT_CRON_SECRET"
```

## 2. Correspondent Agent

**Role:** Process field reports from humans (or future mobile app).

- Correspondents submit at `/correspondent`
- Agent enriches district/category, checks relevance
- Creates ingest for Review Agent — **always requires editor sign-off**
- Links published article to correspondent author

**Run:**
```bash
curl -X POST http://localhost:3000/api/agents/correspondent \
  -H "x-cron-secret: $AGENT_CRON_SECRET"
```

## 3. Review Agent

**Role:** Validate and score every ingest; sign-off routing.

| Score | Tier-1 govt | Others |
|-------|-------------|--------|
| ≥ 0.75 | Auto-approved | Human queue |
| 0.55–0.74 | Human queue | Human queue |
| &lt; 0.55 | Rejected | Rejected |

Factors: source trust, domain allowlist, North Bihar keywords, spam patterns.

**Editor sign-off:** `/admin/review` → Approve publishes immediately.

**Run:**
```bash
curl -X POST http://localhost:3000/api/agents/review \
  -H "x-cron-secret: $AGENT_CRON_SECRET"
```

## 4. Publish Agent

Publishes all `APPROVED` ingests as live articles (versioned).

```bash
curl -X POST http://localhost:3000/api/agents/publish \
  -H "x-cron-secret: $AGENT_CRON_SECRET"
```

## Schedules (no cron needed on a single host)

In production the server ticks agent schedules itself every 5 minutes (`NBN_SCHEDULER`, see `web/src/lib/automation/in-process.ts`):
the full pipeline every 3 h, history daily, and a standalone **publish step every 15 min** so approved items go live without waiting for a fetch.
Set `NBN_SCHEDULER=off` on multi-instance hosts and call `POST /api/agents/tick` from one cron instead.
`/admin/automation` turns red when approved stories wait more than 30 minutes or a source keeps failing.

Source endpoints live in `web/prisma/seed-sources.ts`; `npm run sources:sync` re-applies them to an existing database.

## Full pipeline (manual / legacy cron)

```bash
npm run agents:daily
# or
curl -X POST http://localhost:3000/api/agents/daily \
  -H "x-cron-secret: $AGENT_CRON_SECRET"
```

## Minimum team to go live

| Role | Person | Tasks |
|------|--------|--------|
| **Admin** | You | Sources, agents dashboard, deploy |
| **Editor** | 1 person | `/admin/review` approve/reject (~15 min/day) |
| **Correspondent** | Optional volunteers | `/correspondent` field tips |
| **Cron** | Server | `agents:daily` on schedule |

## Seed users (after `npm run db:seed`)

| Email | Role |
|-------|------|
| `admin@northbiharnow.in` | ADMIN |
| `editor@northbiharnow.in` | EDITOR |
| `correspondent@northbiharnow.in` | CORRESPONDENT |

Sign in with Google using these emails, or update roles in DB.

## Admin UI

- `/admin/agents` — run each agent, view logs
- `/admin/review` — editor sign-off queue
- `/admin/sources` — add RSS feeds for North Bihar
