#!/usr/bin/env bash
# Sets RESEND_WEBHOOK_SECRET in /opt/kash/secrets/kash.env (the env_file of kash-web) with hidden input,
# then recreates ONLY the kash-web container. The secret is never echoed, logged or passed on a command line.
# Run on the VPS as root:  ssh -t root@<vps> /opt/kash/set-webhook-secret.sh
set -euo pipefail
ENVF=/opt/kash/secrets/kash.env
cd /opt/kash
img=$(grep -E '^KASH_IMAGE=' .env | cut -d= -f2-)
case "$img" in kash-web:6.0.1-*) ;; *) echo "Refusing: deployed image is '$img', not V6.0.1" >&2; exit 1;; esac
read -r -s -p "Paste Resend webhook signing secret (input hidden): " SECRET; echo
case "$SECRET" in whsec_*) ;; *) echo "Does not look like a Resend/Svix secret (expected whsec_...). Nothing changed." >&2; exit 1;; esac
[[ "$SECRET" =~ ^[A-Za-z0-9+/=_-]+$ ]] || { echo "Unexpected characters. Nothing changed." >&2; exit 1; }
cp -p "$ENVF" "$ENVF.bak-$(date -u +%Y%m%dT%H%M%SZ)"
umask 077
tmp=$(mktemp "$ENVF.XXXXXX")
grep -v '^RESEND_WEBHOOK_SECRET=' "$ENVF" > "$tmp" || true
printf 'RESEND_WEBHOOK_SECRET=%s\n' "$SECRET" >> "$tmp"
chmod 600 "$tmp"; mv "$tmp" "$ENVF"
unset SECRET
docker compose -f docker-compose.yml -f docker-compose.domain.yml up -d --no-deps --force-recreate web
echo "kash-web recreated. Webhook secret stored (not displayed)."
