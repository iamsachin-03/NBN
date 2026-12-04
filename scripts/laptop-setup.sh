#!/usr/bin/env bash
# One-time (or after schema change) laptop server setup
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

echo "==> Starting Postgres + Redis (Docker)..."
docker compose up -d

echo "==> Waiting for Postgres..."
until docker compose exec -T postgres pg_isready -U uttarbaat -d uttarbaat >/dev/null 2>&1; do
  sleep 1
done

cd web
if [[ ! -f .env.local ]]; then
  echo "Copy web/.env.example to web/.env.local and edit AUTH_SECRET, then re-run."
  cp -n .env.example .env.local 2>/dev/null || true
  exit 1
fi

if [[ ! -f .env ]]; then
  echo "Creating web/.env for Prisma (DATABASE_URL from .env.local)..."
  grep '^DATABASE_URL=' .env.local > .env || echo 'DATABASE_URL="postgresql://uttarbaat:uttarbaat_dev@localhost:5433/uttarbaat"' > .env
fi

echo "==> Applying database migrations..."
npx prisma migrate deploy

echo "==> Seeding admin, sources, ad tiers..."
npm run db:seed

echo "==> Building production app..."
npm run build

echo ""
echo "Setup complete. Start the server with:"
echo "  cd $ROOT && npm run laptop:start"
echo ""
echo "Then open http://localhost:3000 (LAN: http://<your-laptop-ip>:3000)"
