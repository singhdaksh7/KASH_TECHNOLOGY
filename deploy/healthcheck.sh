#!/bin/sh
# KASH health monitor (cron, every 5 min). Checks container state, the site through the local container, and DB reachability.
# Logs only failures (and recovery). If the web container is unhealthy for 2 consecutive runs it is restarted once per run.
# Does not touch any other container on the host.
set -u
LOG=/opt/kash/logs/health.log; STATE=/opt/kash/logs/health.state
mkdir -p /opt/kash/logs
now() { date -u +%FT%TZ; }
fail=""
for c in kash-postgres kash-web; do
  [ "$(docker inspect -f '{{.State.Running}}' "$c" 2>/dev/null)" = "true" ] || fail="$fail $c:not-running"
done
docker exec kash-postgres pg_isready -U kash -d kash >/dev/null 2>&1 || fail="$fail db:not-ready"
docker exec kash-web curl -fsS -m 10 http://127.0.0.1:3000/robots.txt >/dev/null 2>&1 || fail="$fail web:no-response"
prev=$(cat "$STATE" 2>/dev/null || echo 0)
if [ -z "$fail" ]; then
  [ "$prev" -gt 0 ] && echo "$(now) RECOVERED" >> "$LOG"
  echo 0 > "$STATE"; exit 0
fi
n=$((prev + 1)); echo "$n" > "$STATE"
echo "$(now) FAIL($n):$fail" >> "$LOG"
if [ "$n" -ge 2 ]; then
  docker restart kash-web >/dev/null 2>&1 && echo "$(now) restarted kash-web" >> "$LOG"
fi
exit 1
