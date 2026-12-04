# Host North Bihar Now on your laptop

Run the **full stack on your Mac** — app, PostgreSQL, Redis, agents — with **no cloud hosting bill** initially.

## Architecture on your laptop

```text
┌─────────────────────────────────────────────┐
│  Your laptop (always on for public access)   │
│  ┌─────────────┐  ┌──────────┐  ┌────────┐ │
│  │ Next.js     │  │ Postgres │  │ Redis  │ │
│  │ :3000       │  │ :5433    │  │ :6380  │ │
│  │ (npm start) │  │ Docker   │  │ Docker │ │
│  └─────────────┘  └──────────┘  └────────┘ │
│         ▲                                    │
│  Optional: Cloudflare Tunnel → internet      │
└─────────────────────────────────────────────┘
```

| Layer | Where it runs | Cost |
|-------|----------------|------|
| App (Next.js) | Your laptop | ₹0 |
| Database | Docker Postgres on laptop | ₹0 |
| Cache | Docker Redis (future / optional) | ₹0 |
| Internet URL | Cloudflare Tunnel (free) or LAN only | ₹0 |
| Electricity | Your laptop plugged in | ~₹50–200/month if 24/7 |

---

## Prerequisites

1. **Docker Desktop** — running
2. **Node 20+** — `nvm use 20`
3. **Disk** — ~2 GB for Docker volumes + `node_modules`

---

## One-time setup

```bash
cd projectBihar
nvm use 20

# Env (edit AUTH_SECRET, SEED_ADMIN_EMAIL, AGENT_CRON_SECRET)
cp web/.env.example web/.env.local

chmod +x scripts/laptop-setup.sh scripts/laptop-agents-cron.sh
./scripts/laptop-setup.sh
```

Or manually:

```bash
npm run laptop:setup    # docker + migrations + seed + build
```

---

## Start the server (production mode)

```bash
npm run laptop:start
```

- Local: http://localhost:3000  
- Same Wi‑Fi (phone/TV): `http://<laptop-ip>:3000`  
  Find IP: `ipconfig getifaddr en0` (Mac Wi‑Fi)

**Keep the terminal open** — or use `tmux` / `screen` so it survives closing the terminal.

### macOS: prevent sleep while serving

System Settings → Energy → disable sleep when display off, or:

```bash
caffeinate -dims npm run laptop:start
```

---

## Expose to the internet (optional, free)

**Do not** rely on raw port forwarding on home Wi‑Fi unless you know the risks.

**Recommended: Cloudflare Tunnel** (free, HTTPS, no open router ports)

1. Install: `brew install cloudflared`
2. Login: `cloudflared tunnel login`
3. Run tunnel to local app:

```bash
cloudflared tunnel --url http://localhost:3000
```

4. Copy the `https://….trycloudflare.com` URL (quick test) or attach your domain in Cloudflare Zero Trust.

5. Update `web/.env.local`:

```bash
AUTH_URL="https://your-tunnel-or-domain.in"
NEXT_PUBLIC_SITE_URL="https://your-tunnel-or-domain.in"
```

6. Google OAuth: add redirect URI  
   `https://your-domain/api/auth/callback/google`

7. Restart: `npm run laptop:start`

---

## News agents (cron on laptop)

While the app is running:

```bash
npm run laptop:agents
```

**Every 3 hours** (crontab on Mac):

```bash
crontab -e
```

Add (replace path):

```cron
0 */3 * * * /Users/YOU/path/to/projectBihar/scripts/laptop-agents-cron.sh >> /tmp/uttarbaat-agents.log 2>&1
```

The script runs `npm run agents:daily` directly (Postgres must be up via Docker).

---

## Deploy updates (after code changes)

```bash
cd projectBihar
git pull   # if using git
npm run laptop:build
# restart npm run laptop:start
```

Schema changes (after pulling new migrations):

```bash
cd web && npm run db:deploy
```

A laptop set up before migrations existed (schema created by `db push`) needs a one-time `npm run db:baseline --prefix web` first.

---

## Data lives on your laptop

| Data | Location |
|------|----------|
| Postgres | Docker volume `uttarbaat_pg` |
| Redis | Docker volume `uttarbaat_redis` |

**Backup Postgres:**

```bash
docker compose exec -T postgres pg_dump -U uttarbaat uttarbaat > backup-$(date +%Y%m%d).sql
```

**Restore:**

```bash
cat backup.sql | docker compose exec -T postgres psql -U uttarbaat uttarbaat
```

---

## Security checklist (before going public)

- [ ] Change `POSTGRES_PASSWORD` in `docker-compose.yml` + `DATABASE_URL`
- [ ] Strong `AUTH_SECRET` (`openssl rand -base64 32`)
- [ ] Strong `AGENT_CRON_SECRET`
- [ ] Turn off `PROTOTYPE_MODE` and sample-content toggle for public site
- [ ] `OTP_DEV_MODE=false` only when SMS is configured
- [ ] Laptop firewall: only expose 3000 on LAN if needed; prefer Cloudflare Tunnel

---

## Limits (laptop as server)

| OK for | Not OK for |
|--------|------------|
| Demo, friends, early readers (hundreds/day) | Lakhs of concurrent users |
| You + 1 editor workflow | 24/7 SLA without UPS + monitoring |
| Learning + MVP launch | Laptop sleep / travel without downtime |

When traffic grows, move **only Postgres** to a managed DB first, then the app to a VPS — same codebase.

---

## Quick command reference

| Command | Purpose |
|---------|---------|
| `npm run laptop:infra` | Start Docker (Postgres + Redis) |
| `npm run laptop:setup` | Infra + schema + seed + build |
| `npm run laptop:start` | Production server on `0.0.0.0:3000` |
| `npm run laptop:agents` | Run fetch → review → publish pipeline |
| `./scripts/laptop-agents-cron.sh` | Cron-friendly agent trigger |

---

## Troubleshooting

| Issue | Fix |
|-------|-----|
| Can't reach DB | `docker compose up -d`, check `DATABASE_URL` port 5433 |
| Port 3000 in use | `PORT=3002` — use `next start --hostname 0.0.0.0 --port 3002` |
| Empty home page | Run `npm run laptop:agents` or enable sample content toggle |
| Google login fails | `AUTH_URL` must match browser URL exactly |
