# V6.0.1 — Production stabilization runbook

Changes vs V6.0.0 (production image `kash-web:6.0.0-4ea2a04`): lead archival / classification / permanent delete (RBAC + audit),
honest email delivery statuses, retry with backoff, signed Resend webhook, `/privacy` + `/terms` Open Graph titles.
**One additive migration**: `20261212000000_v601_leads_email` (new enum + 2 Lead columns, 2 enum values + 2 EmailDelivery columns). Rehearsed on a restored copy of the live database: every row count unchanged, both genuine leads intact (`GENUINE`, not archived).

## Deploy (only with explicit approval)
1. Backup: `cd /opt/kash && ./backup.sh` and an encrypted dump (see RELEASE-V6.md §2/§5 pattern with `secrets/backup.key`).
2. Ship: `docker save kash-web:6.0.1-<sha> | gzip | ssh <vps> 'gunzip | docker load'` (the previous image `kash-web:6.0.0-4ea2a04` stays on the host for rollback).
3. `cp .env .env.pre-v6.0.1`, set `KASH_IMAGE=kash-web:6.0.1-<sha>`, `docker compose -f docker-compose.yml -f docker-compose.domain.yml --env-file .env --env-file secrets/kash.env up -d --no-deps web`. The entrypoint applies the migration and the idempotent seed (adds permissions `leads.archive`, `leads.delete`; SUPER_ADMIN gets both, ADMINISTRATOR and MARKETING_MANAGER get `leads.archive` only; existing grants are never removed).
4. Verify: site 200, `/admin/leads` archive controls, contact form, `docker logs kash-web | grep "No pending"`.

## Rollback
`cp .env.pre-v6.0.1 .env` then the same `up -d --no-deps web`. The schema change is additive, so V6.0.0 runs against the migrated database **provided no webhook event has set DELIVERED/BOUNCED yet**. If it has, first normalise (old code cannot read the new enum values):
```
docker exec kash-postgres psql -U kash -d kash -c "UPDATE \"EmailDelivery\" SET status='SENT' WHERE status='DELIVERED'; UPDATE \"EmailDelivery\" SET status='FAILED' WHERE status='BOUNCED';"
```

## Enable enquiry emails (needs owner credentials; nothing here is automatic)
Findings: every enquiry since 26 Nov is `SKIPPED / NOT_CONFIGURED`: the From address is empty and the master switch is off. An encrypted API key exists but has never been exercised. DNS for Resend already exists on `kash-technology.com` (`resend._domainkey` DKIM TXT; `send.` subdomain MX + SPF). The apex SPF (`v=spf1 include:secureserver.net -all`), MX (GoDaddy) and DMARC (`p=quarantine`, relaxed alignment) are separate and must stay untouched; Resend signs with the apex DKIM so DMARC aligns.
1. Resend dashboard: confirm `kash-technology.com` shows **Verified** (if it shows Pending/Failed, Resend lists the exact records; compare them with the existing `resend._domainkey` and `send` records before adding anything, and send them for approval).
2. Create an API key (Sending access, restricted to kash-technology.com). Enter it in **Admin → Settings → Email & Resend** (stored AES-256-GCM encrypted, write-only). Never paste it into chat, git or env files committed anywhere.
3. Same screen: From = an address on the verified domain (suggested `KASH Technology <noreply@kash-technology.com>`); internal recipient = the business inbox (the server's `CONTACT_RECEIVER_EMAIL` is `founder@kash-technology.com`); reply-to = the monitored inbox; switch **on**; keep visitor confirmation on.
4. **Send Test Email** to an inbox you control and confirm it arrives. Only then is delivery "operational".
5. Webhook (for Delivered/Bounced): Resend → Webhooks → endpoint `https://kash-technology.com/api/webhooks/resend`, events `email.delivered`, `email.bounced`; put the signing secret in `/opt/kash/secrets/kash.env` as `RESEND_WEBHOOK_SECRET=whsec_…` (mode 600) and recreate `web`. Without it, mail shows **Accepted by provider** and never claims delivery.
6. The two genuine December enquiries: use Admin → Leads → lead → "Retry Internal Email" for the **internal** notification only. Do **not** retry the visitor confirmation (it would email customers about a week late).

## Status meanings (admin)
Pending = queued; Accepted by provider = Resend took it (NOT proof of delivery); Delivered / Bounced = confirmed by a signed Resend webhook; Failed = provider/network error (transient errors retry automatically at +1 min, +5 min, +30 min, +2 h, max 5 attempts; auth/sender/recipient errors never auto-retry); Skipped = not sent by design/config.
