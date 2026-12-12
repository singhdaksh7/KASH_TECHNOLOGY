#!/bin/sh
# Nightly KASH uploaded-media backup (volume kash_media -> tar.gz), AES-256 encrypted, verified, 14-day retention.
set -eu
DIR=/opt/kash/backups; KEY=/opt/kash/secrets/backup.key; TS=$(date -u +%Y%m%dT%H%M%SZ); F="$DIR/kash-media-nightly-$TS.tar.gz.enc"
umask 077
[ -s "$KEY" ] || { echo "$TS MEDIA BACKUP FAILED: encryption key missing"; exit 1; }
docker exec kash-web tar -C /data/media -czf - . | openssl enc -aes-256-cbc -pbkdf2 -salt -pass file:"$KEY" -out "$F.part"
[ -s "$F.part" ] && openssl enc -d -aes-256-cbc -pbkdf2 -pass file:"$KEY" -in "$F.part" | tar -tzf - >/dev/null || { echo "$TS MEDIA BACKUP FAILED ($F)"; rm -f "$F.part"; exit 1; }
mv "$F.part" "$F"
find "$DIR" \( -name "kash-media-nightly-*.tar.gz.enc" -o -name "kash-media-nightly-*.tar.gz" \) -mtime +14 -delete
echo "$TS OK $(basename "$F") $(wc -c < "$F") bytes encrypted"
