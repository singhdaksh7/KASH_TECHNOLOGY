#!/bin/sh
# Nightly KASH database backup: custom-format pg_dump, AES-256-CBC (PBKDF2) encrypted on the fly (no plaintext dump ever touches the disk),
# verified by decrypting and listing it, 14-day retention of nightly files only.
# Key: /opt/kash/secrets/backup.key (root-only). Keep an independent copy OFF this server (see OFFHOST-BACKUP.md).
# Decrypt:  openssl enc -d -aes-256-cbc -pbkdf2 -pass file:backup.key -in FILE.dump.enc | pg_restore --list   (or deploy/restore-backup.sh)
set -eu
DIR=/opt/kash/backups; KEY=/opt/kash/secrets/backup.key
TS=$(date -u +%Y%m%dT%H%M%SZ)
F="$DIR/kash-db-nightly-$TS.dump.enc"
umask 077
[ -s "$KEY" ] || { echo "$TS BACKUP FAILED: encryption key missing ($KEY)"; exit 1; }
docker exec kash-postgres pg_dump -U kash -d kash -Fc | openssl enc -aes-256-cbc -pbkdf2 -salt -pass file:"$KEY" -out "$F.part"
[ -s "$F.part" ] || { echo "$TS BACKUP FAILED: empty file"; rm -f "$F.part"; exit 1; }
N=$(openssl enc -d -aes-256-cbc -pbkdf2 -pass file:"$KEY" -in "$F.part" | docker exec -i kash-postgres pg_restore --list | wc -l)
[ "$N" -gt 50 ] || { echo "$TS BACKUP SUSPECT: only $N TOC entries ($F.part kept for inspection)"; exit 1; }
mv "$F.part" "$F"
# Retention: encrypted nightly files, and the legacy plaintext nightly dumps (they age out; none are created any more).
find "$DIR" \( -name "kash-db-nightly-*.dump.enc" -o -name "kash-db-nightly-*.dump" \) -mtime +14 -delete
echo "$TS OK $(basename "$F") $(wc -c < "$F") bytes encrypted, $N restorable entries"
