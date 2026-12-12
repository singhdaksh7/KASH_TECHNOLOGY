# Off-server encrypted backup — implementation plan (restic + S3-compatible storage). Not enabled; nothing is purchased.

## Why
All backups currently live on the same VPS disk (`/opt/kash/backups`: nightly DB dump 02:30, media archive 02:45, 14-day retention; manual pre-change dumps are AES-256 encrypted with `/opt/kash/secrets/backup.key`). That survives bad deploys, not loss of the server.

## Provider (choose one; owner approves cost)
Any S3-compatible bucket with versioning/object-lock optional: Backblaze B2, Cloudflare R2 (no egress fees), Wasabi, or Hetzner Storage Box (SFTP). Current data is ~150 KB DB + empty media, so storage cost is negligible (cents/month). Use a bucket dedicated to KASH with an **application key limited to that bucket** and no delete-bucket rights.

## Design
- restic repository on the bucket, client-side encrypted (AES-256 + Poly1305), deduplicated; the provider only sees ciphertext.
- Source: `/opt/kash/backups` (already contains verified dumps and media archives) plus `/opt/kash/secrets` **excluded** (secrets are not sent to the cloud; see recovery below).
- Schedule: `/etc/cron.d/kash-offhost` 03:15 daily (after 02:30 / 02:45 jobs); `restic forget --prune --keep-daily 14 --keep-weekly 8 --keep-monthly 12` weekly; `restic check --read-data-subset=10%` weekly. Log to `/opt/kash/logs/offhost.log`; the 5-minute health monitor is not changed.
- Failure alerting: the job exits non-zero and logs `OFFHOST FAILED`; once enquiry email works, add a one-line `mail`/Resend notification to the internal recipient.

## Keys and recovery independent of the VPS (the critical part)
Three secrets are needed to restore on a brand-new server; losing any one makes the data unrecoverable:
1. **restic repository password** (decrypts the cloud backups).
2. **`/opt/kash/secrets/backup.key`** (decrypts manually encrypted dumps).
3. **`/opt/kash/secrets/kash.env`** (contains `TOTP_ENCRYPTION_KEY`: without it 2FA secrets and the stored Resend key cannot be decrypted).
Store all three **off the VPS**: (a) the owner's password manager (shared vault entry "KASH production recovery"), and (b) one printed or offline USB copy in a physically separate place. Do not store them in the same bucket as the backups, in git, or in email. Rotate the bucket application key independently.
Recovery drill (do once after setup, then quarterly): on a scratch machine `restic -r <repo> restore latest --target /tmp/r`, `pg_restore --list` the newest dump, restore into a throwaway Postgres and compare lead/user/page counts with production.

## Setup sketch (to be reviewed and approved before running; run as root on the VPS)
```
apt-get install -y restic
install -m 600 /dev/null /opt/kash/secrets/restic.env   # RESTIC_REPOSITORY, RESTIC_PASSWORD, AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY
set -a; . /opt/kash/secrets/restic.env; set +a; restic init
restic backup /opt/kash/backups --tag kash --exclude '*.log'
```
Do not touch other applications' backup jobs on this host (`fuelops-backup`, `bookleaf-backup`).
