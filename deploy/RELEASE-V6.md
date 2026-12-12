# V6 production release runbook (VPS "Illure", /opt/kash)

Scope: V6 is a front-end refinement plus two fixes (Form Builder single-step validation, SEO lengths).
**No new Prisma migration** relative to `main`; the database is forward- and backward-compatible.
Nothing in this runbook touches other applications on the host: only containers `kash-web` / `kash-postgres`,
the `kash-internal` network, `/opt/kash/*`, and Traefik *labels* on `kash-web` are involved.

## Data that must be preserved (all already on the VPS, never overwritten by a deploy)
| Data | Location | Notes |
|---|---|---|
| Production database (leads, admin users, CMS content, settings, audit log) | volume `kash_pgdata` (`kash-postgres`, db `kash`) | Never replaced. Deploy only runs `prisma migrate deploy` (additive) and an idempotent create-if-missing seed. |
| Uploaded media | volume `kash_media` -> `/data/media` | Not part of the image. |
| Secrets (DB password, AUTH_SECRET, TOTP_ENCRYPTION_KEY, Resend) | `/opt/kash/secrets/*.env` (600) | Do not rotate TOTP key (protects 2FA + Resend key). |
The preview database used for V6 testing (`kash_reg`, test leads) is **never** copied or restored to the VPS.

## 0. Read-only inspection (before anything changes)
```
ssh <vps> 'docker ps --format "{{.Names}}\t{{.Image}}\t{{.Status}}"; docker volume ls | grep kash; df -h /; free -m; cat /opt/kash/.env | grep KASH_IMAGE; ls -la /opt/kash /opt/kash/backups | tail -20'
ssh <vps> 'docker exec kash-postgres psql -U kash -d kash -c "select count(*) from \"Lead\"" -c "select count(*) from \"User\""'
```
Confirm: enough disk (>= 3 GB free for one more image), `kash-postgres` healthy, current `KASH_IMAGE` tag noted (that is the rollback target).

## 1. Build the release locally (production URL is baked in at build time)
```
cd <repo> && git checkout design/frontend-refinement-v6   # exact commit recorded in the release report
NEXT_PUBLIC_SITE_URL=https://kash-technology.com scripts/build-release.sh
docker buildx build --platform linux/amd64 -f release/deploy/Dockerfile -t kash-web:6.0.0-<shortsha> release
docker save kash-web:6.0.0-<shortsha> | gzip | ssh <vps> 'gunzip | docker load'
```

## 2. Pre-deploy backup (on the VPS)
```
cd /opt/kash && ./backup.sh
docker exec kash-postgres pg_dump -U kash -d kash -Fc > backups/kash-db-pre-v6.0.0-$(date -u +%Y%m%dT%H%M%SZ).dump
./backup-media.sh
```

## 3. Install/refresh ops scripts (once)
```
scp deploy/healthcheck.sh deploy/backup-media.sh <vps>:/opt/kash/ && ssh <vps> 'chmod +x /opt/kash/*.sh'
scp deploy/cron/kash-health deploy/cron/kash-backup-media <vps>:/etc/cron.d/
```

## 4. Deploy
```
ssh <vps> 'cd /opt/kash && cp .env .env.pre-v6 && sed -i "s#^KASH_IMAGE=.*#KASH_IMAGE=kash-web:6.0.0-<shortsha>#" .env \
 && docker compose -f docker-compose.yml -f docker-compose.domain.yml --env-file .env --env-file secrets/kash.env up -d web'
```
Only `web` is recreated; Postgres and the media volume are untouched. Restart policy is `unless-stopped` for both.

## 5. Post-deploy SEO sync (CMS content lives in the DB and overrides code metadata)
The shortened titles/descriptions in code only apply to pages with no CMS SEO override. Apply them to the production DB either by
- Admin -> Pages -> SEO for each page, or
- `docker exec kash-web node dist/sync-v5-cms.cjs` (updated in this release with the new strings; review its behaviour on a DB dump first because it writes CMS content).
Then verify: `curl -s https://kash-technology.com/ | grep -o "<title>[^<]*"` -> `KASH Technology | Websites, Apps, Software & Marketing`.

## 6. Verify
`/robots.txt` (Allow /, Disallow /admin /api/ /preview, sitemap link), `/sitemap.xml` (58 URLs), submit a test enquiry and confirm it appears in Admin -> Leads, admin login + 2FA, media upload/delete, `docker ps` health, `tail /opt/kash/logs/health.log`.

## 7. Rollback (seconds, no data change)
```
ssh <vps> 'cd /opt/kash && cp .env.pre-v6 .env && docker compose -f docker-compose.yml -f docker-compose.domain.yml --env-file .env --env-file secrets/kash.env up -d web'
```
Because there is no schema change, the previous image runs against the same database. Restore a dump only if data was lost (`pg_restore --clean`).

## Monitoring / backups summary
- Health: `healthcheck.sh` every 5 min (container state, DB ready, HTTP via container); restarts `kash-web` after 2 consecutive failures; log `/opt/kash/logs/health.log`.
- DB backup 02:30 (`backup.sh`, verified, 14 days), media backup 02:45 (`backup-media.sh`, 14 days), scheduler every minute.
- Docker healthcheck on the image (`/robots.txt`), `restart: unless-stopped`, memory limits 256m (db) / 640m (web).
- Off-host copy of `/opt/kash/backups` is recommended (not configured; needs a destination).
