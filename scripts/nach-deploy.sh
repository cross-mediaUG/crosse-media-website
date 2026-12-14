#!/usr/bin/env bash
# Prüfung nach dem Deploy (Thore, 14.12.2026): Startseite erreichbar, geschützte Dateien nicht abrufbar, Header da.
#   bash scripts/nach-deploy.sh https://www.cross-media.tech [/vorschau/<branch>]
set -uo pipefail
U=${1%/}; P=${2:-}; FEHLER=0
sleep 5
c=$(curl -s -o /dev/null -w '%{http_code}' -L "$U$P/"); [ "$c" = 200 ] || { echo "::error::Startseite $U$P/ antwortet $c"; FEHLER=1; }
for f in .env .env.local .env.production .git/config .git/HEAD .htaccess package.json package-lock.json next.config.mjs dump.sql backup.zip; do
  c=$(curl -s -o /dev/null -w '%{http_code}' "$U$P/$f"); [[ "$c" =~ ^(403|404)$ ]] || { echo "::error::$U$P/$f ist abrufbar ($c)"; FEHLER=1; }
done
H=$(curl -sI "$U$P/")
for h in x-content-type-options referrer-policy x-frame-options content-security-policy strict-transport-security; do
  echo "$H" | grep -qi "^$h:" || { echo "::error::Header $h fehlt"; FEHLER=1; }
done
echo "Nach-Deploy-Prüfung: $([ $FEHLER = 0 ] && echo ok || echo FEHLER)"
exit $FEHLER
