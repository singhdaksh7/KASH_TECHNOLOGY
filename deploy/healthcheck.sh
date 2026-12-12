#!/bin/sh
# KASH health monitor (cron, every 5 min). Checks container state, DB readiness and the site via the container.
# Restart policy (cannot loop): kash-web is restarted only if
#   - the failure persisted for >= 3 consecutive runs (15 min), AND
#   - the database is healthy (restarting the web app cannot fix a database outage), AND
#   - the last automatic restart was >= 60 min ago, AND
#   - fewer than 3 automatic restarts happened in the last 24 h.
# Otherwise it only logs. Touches only containers kash-web / kash-postgres.
set -u
D=/opt/kash/logs; LOG=$D/health.log; STATE=$D/health.state; RST=$D/health.restarts
mkdir -p "$D"; exec 9>"$D/health.lock"; flock -n 9 || exit 0
now() { date -u +%FT%TZ; }; ts() { date +%s; }
fail=""; dbfail=""
for c in kash-postgres kash-web; do
  [ "$(docker inspect -f '{{.State.Running}}' "$c" 2>/dev/null)" = "true" ] || { fail="$fail $c:not-running"; [ "$c" = kash-postgres ] && dbfail=1; }
done
docker exec kash-postgres pg_isready -U kash -d kash >/dev/null 2>&1 || { fail="$fail db:not-ready"; dbfail=1; }
docker exec kash-web curl -fsS -m 10 http://127.0.0.1:3000/robots.txt >/dev/null 2>&1 || fail="$fail web:no-response"
prev=$(cat "$STATE" 2>/dev/null || echo 0)
if [ -z "$fail" ]; then
  [ "$prev" -gt 0 ] && echo "$(now) RECOVERED" >> "$LOG"
  echo 0 > "$STATE"; exit 0
fi
n=$((prev + 1)); echo "$n" > "$STATE"; echo "$(now) FAIL($n):$fail" >> "$LOG"
[ "$n" -ge 3 ] || exit 1
[ -z "$dbfail" ] || { echo "$(now) no restart: database unhealthy (web restart would not help)" >> "$LOG"; exit 1; }
T=$(ts); touch "$RST"
last=$(tail -n 1 "$RST" 2>/dev/null || true); recent=$(awk -v t="$T" 't-$1<86400' "$RST" | wc -l)
if [ -n "$last" ] && [ $((T - last)) -lt 3600 ]; then echo "$(now) no restart: cooldown (last restart <60 min ago)" >> "$LOG"; exit 1; fi
if [ "$recent" -ge 3 ]; then echo "$(now) no restart: 3 automatic restarts in 24h, manual attention needed" >> "$LOG"; exit 1; fi
echo "$T" >> "$RST"; docker restart kash-web >/dev/null 2>&1 && echo "$(now) restarted kash-web" >> "$LOG"
exit 1
