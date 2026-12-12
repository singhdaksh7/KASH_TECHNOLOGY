# Off-host encrypted backup (recommendation, not enabled)

Today every KASH backup sits in `/opt/kash/backups` on the same VPS: it protects against bad deploys and data mistakes, **not** against losing the server or disk.
Nightly DB dumps (`kash-db-nightly-*.dump`) are not encrypted at rest; the pre-SEO backup of 2026-12-12 was encrypted with `/opt/kash/secrets/backup.key`.

## Recommended design (small, cheap, no new server software besides one binary)
- Tool: **restic** (encrypts, deduplicates, verifies; client-side AES-256 so the storage provider sees only ciphertext).
- Destination (choose one, needs your approval/purchase): an S3-compatible bucket (Backblaze B2, Cloudflare R2, Wasabi) or a Hetzner Storage Box over SFTP. Expected size: < 1 GB for years at current data volume, so cost is cents to a few dollars per month.
- Schedule: nightly at 03:15 (after the 02:30 DB and 02:45 media backups), retention `--keep-daily 14 --keep-weekly 8 --keep-monthly 12`, weekly `restic check`.
- Keys: the restic repository password is stored in a root-only file (`/opt/kash/secrets/restic.pass`, 600) **and** in your password manager. Without it the backups are unreadable, so keep an offline copy. Also copy `/opt/kash/secrets/backup.key` and `kash.env` (needed to read old dumps and keep `TOTP_ENCRYPTION_KEY`) to the same safe place, not into the repository.
- Restore drill: once after setup and then quarterly: `restic restore latest --target /tmp/r`, `pg_restore --list`, restore into a scratch container.

## Sketch (to be reviewed before use)
```
apt-get install -y restic
export RESTIC_REPOSITORY=s3:https://<endpoint>/<bucket>/kash RESTIC_PASSWORD_FILE=/opt/kash/secrets/restic.pass AWS_ACCESS_KEY_ID=… AWS_SECRET_ACCESS_KEY=…   # in a 600 env file
restic init
restic backup /opt/kash/backups --exclude '*.log' --tag kash
restic forget --prune --keep-daily 14 --keep-weekly 8 --keep-monthly 12
```
Do not run anything on the VPS that touches other applications' volumes or backups (`fuelops-backup`, `bookleaf-backup` etc. are separate).
