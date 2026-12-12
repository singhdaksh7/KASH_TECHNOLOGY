#!/bin/sh
# Nightly KASH uploaded-media backup (volume kash_media -> tar.gz), 14-day retention. Read-only on the volume.
set -eu
DIR=/opt/kash/backups; TS=$(date -u +%Y%m%dT%H%M%SZ); F="$DIR/kash-media-nightly-$TS.tar.gz"
umask 077
docker exec kash-web tar -C /data/media -czf - . > "$F"
[ -s "$F" ] && tar -tzf "$F" >/dev/null || { echo "$TS MEDIA BACKUP FAILED ($F)"; rm -f "$F"; exit 1; }
find "$DIR" -name "kash-media-nightly-*.tar.gz" -mtime +14 -delete
echo "$TS OK $(basename "$F") $(wc -c < "$F") bytes"
