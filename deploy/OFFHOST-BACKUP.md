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

## Current on-VPS backups (V6.0.1): encrypted at rest

Nightly jobs now write **encrypted** files to `/opt/kash/backups/` (AES-256-CBC, PBKDF2, key file `/opt/kash/secrets/backup.key`):

| Job | Time (UTC) | File | Retention |
|---|---|---|---|
| `backup.sh` (DB) | 02:30 | `kash-db-nightly-<TS>.dump.enc` | 14 days |
| `backup-media.sh` | 02:45 | `kash-media-nightly-<TS>.tar.gz.enc` | 14 days |

Each run verifies itself (decrypt, then `pg_restore --list` / `tar -t`) before publishing the file; failed runs leave no partial file. Older plaintext `kash-db-nightly-*.dump` files age out under the same 14-day rule.

Restorability was proven on 2026-12-12: a production encrypted dump was stream-decrypted and restored into a scratch database; Lead/User/Page/SeoMetadata/AuditLog/migration counts matched production exactly, and a wrong key fails with `bad decrypt`.

### Restore
```
/opt/kash/restore-backup.sh /opt/kash/backups/<file>.dump.enc /opt/kash/secrets/backup.key <scratch_db_name>
```
Restores into a scratch database (refuses the name `kash`) and prints row counts. To restore for real, inspect the scratch DB, then follow the runbook in RELEASE-V6.0.1.md. Manual decrypt: `openssl enc -d -aes-256-cbc -pbkdf2 -pass file:<keyfile> -in <file>.enc > out.dump`.

### Key recovery independent of the VPS
The encrypted backups are useless without `backup.key`, and the key lives only on the VPS unless the owner stores a copy elsewhere. The owner must keep, in a password manager plus one offline copy: `/opt/kash/secrets/backup.key`, `/opt/kash/secrets/kash.env` (contains `TOTP_ENCRYPTION_KEY`, needed to decrypt stored settings/API keys) and the future restic repository password. Do this once; never paste these into chat, tickets or git. Until an off-host copy of the backups exists (restic plan above), a total VPS loss still loses the backups themselves.
