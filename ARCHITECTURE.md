# North Bihar Now — Architecture

## System context

```mermaid
flowchart TB
    subgraph clients [Clients]
        Web[Next.js Web]
        Mobile[Future: Correspondent App]
    end

    subgraph edge [Edge]
        CDN[CDN / Vercel Edge]
    end

    subgraph app [Application]
        NextAPI[Next.js API Routes]
        CMS[Payload CMS]
        Worker[Background Workers]
    end

    subgraph data [Data]
        PG[(PostgreSQL)]
        Redis[(Redis)]
        S3[(S3 / MinIO)]
    end

    subgraph external [External]
        Razorpay[Razorpay]
        SMS[WhatsApp / SMS Digest]
    end

    Web --> CDN --> NextAPI
    Mobile --> NextAPI
    NextAPI --> PG
    NextAPI --> Redis
    CMS --> PG
    CMS --> S3
    NextAPI --> Razorpay
    Worker --> SMS
    Worker --> PG
```

## Core entities

| Entity | Purpose |
|--------|---------|
| `User` | Readers, correspondents, employers, advertisers |
| `Source` | Verified news sources (govt, NGO, stringer network) |
| `Article` | News with district, category, source_id, verification_status |
| `Job` | Govt/private listings, expiry, employer |
| `Course` | Upskill listings (affiliate or owned) |
| `Listing` | Marketplace classified |
| `AdCampaign` | Tier, district targeting, creative, billing period |
| `Poll` | Live engagement on home |

## Source verification workflow

1. Correspondent submits draft → `pending_review`  
2. Editor checks against registered `Source` or primary evidence  
3. On approve → `verified` badge + `source_name` + optional `source_url`  
4. Published articles cached in Redis (60s TTL for home feed)

## Ad products

| Tier | Placement | Targeting |
|------|-----------|-----------|
| Breaking Banner | Top ticker / hero strip | State or district |
| Sidebar | Home + News right rail | Category interest |
| Dedicated Page | `/promo/{slug}` | Full landing |
| District Pack | All placements in one district | Madhubani, Darbhanga, etc. |

## Security

- JWT sessions (NextAuth); role-based: `reader`, `correspondent`, `editor`, `advertiser`  
- Rate limits on listing creation (Redis)  
- CSP headers on ad landing pages  
- Razorpay webhook signature verification  

## Local development

```bash
docker compose up -d          # Postgres + Redis
cd web && cp .env.example .env
npx prisma migrate dev
npm run dev
```
