#!/bin/sh
# Restore an encrypted KASH database backup into a SCRATCH database (never into the live "kash" database by accident).
# Usage:  restore-backup.sh <file.dump.enc> <keyfile> <target-db-name>     e.g. restore-backup.sh kash-db-nightly-X.dump.enc backup.key kash_restore_check
# Needs a running Postgres container named kash-postgres (or set PGC=<container>). Refuses the name "kash".
set -eu
F=${1:?encrypted dump}; KEY=${2:?key file}; DB=${3:?target database}; C=${PGC:-kash-postgres}; U=${PGU:-kash}
[ "$DB" != "kash" ] || { echo "refusing to restore over the live database 'kash'"; exit 2; }
docker exec "$C" psql -U "$U" -d postgres -c "CREATE DATABASE \"$DB\""
openssl enc -d -aes-256-cbc -pbkdf2 -pass file:"$KEY" -in "$F" | docker exec -i "$C" pg_restore -U "$U" -d "$DB" --no-owner --exit-on-error
docker exec "$C" psql -U "$U" -d "$DB" -At -c 'select (select count(*) from "Lead"),(select count(*) from "User"),(select count(*) from "Page")'
echo "restored into $DB. Drop it when done: docker exec $C psql -U $U -d postgres -c 'DROP DATABASE \"$DB\"'"
