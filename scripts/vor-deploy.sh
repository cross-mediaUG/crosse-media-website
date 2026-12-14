#!/usr/bin/env bash
# Prüfung vor jedem Deploy (Thore, 14.12.2026). Läuft in der GitHub Action nach dem Build auf dem Ausgabeordner.
#   bash scripts/vor-deploy.sh out
# BLOCKIERT (Exit 1): Schlüssel im Inhalt, Dateien, die nie live gehören, Syntaxfehler in JS/JSON.
# WARNT (Exit 0): fehlende Meta-Daten, nicht genau eine H1, Bilder ohne alt, console.log, Platzhalter.
# Vorlage: jarvis/app/server/pruefung/vor-deploy.sh (gleich in allen Website-Repos halten).
set -uo pipefail
D=${1:-out}
[ -d "$D" ] || { echo "::error::Ausgabeordner $D fehlt"; exit 1; }
FEHLER=0; WARN=0
fehler() { echo "::error::$*"; FEHLER=$((FEHLER+1)); }
warn()   { echo "::warning::$*"; WARN=$((WARN+1)); }

# 1. Dateien, die nie live gehören
while IFS= read -r f; do fehler "Datei gehört nie live: ${f#$D/}"; done < <(find "$D" \( -name '.env*' -o -name '*.sql' -o -name '*.log' \
  -o -name '*.bak' -o -name '*.key' -o -name '*.pem' -o -name '*.zip' -o -name '*.sqlite' -o -name '*.db' -o -name '.git' \
  -o -name 'id_rsa*' -o -name '*.p12' -o -name '.npmrc' -o -name '*.map' \) -print)

# 2. Schlüssel im Inhalt (Anthropic, OpenAI, GitHub, AWS, Slack, Google, private Schlüssel, Passwort-Zuweisungen)
MUSTER='sk-ant-[A-Za-z0-9_-]{20,}|\bsk-[A-Za-z0-9]{32,}|gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{40,}|AKIA[0-9A-Z]{16}|xox[baprs]-[A-Za-z0-9-]{10,}|AIza[0-9A-Za-z_-]{35}|-----BEGIN [A-Z ]*PRIVATE KEY-----|(password|passwort|secret|api_key|apikey)["'"'"']?\s*[:=]\s*["'"'"'][^"'"'"']{8,}'
while IFS= read -r z; do fehler "Möglicher Schlüssel: ${z:0:160}"; done < <(grep -rIEno "$MUSTER" "$D" 2>/dev/null | head -20)

# 3. Syntax: JavaScript und JSON
if command -v node >/dev/null; then
  while IFS= read -r f; do node --check "$f" 2>/dev/null || fehler "Syntaxfehler in ${f#$D/}"; done < <(find "$D" -name '*.js' -not -path '*/node_modules/*')
fi
while IFS= read -r f; do python3 -c "import json,sys; json.load(open(sys.argv[1]))" "$f" 2>/dev/null || fehler "JSON kaputt: ${f#$D/}"; done < <(find "$D" -name '*.json')

# 4. Warnungen je HTML-Seite (ohne Weiterleitungs- und Fehlerseiten)
while IFS= read -r f; do
  rel=${f#$D/}
  grep -qi 'http-equiv="refresh"\|noindex' "$f" && continue
  grep -qi '<title>[^<]\+</title>' "$f" || warn "$rel: Titel fehlt"
  grep -qi '<meta name="description" content="[^"]\+' "$f" || warn "$rel: Beschreibung fehlt"
  grep -qi '<link rel="canonical"' "$f" || warn "$rel: Canonical fehlt"
  grep -qi 'property="og:image"' "$f" || warn "$rel: Vorschaubild (og:image) fehlt"
  grep -qi '<link rel="icon"' "$f" || warn "$rel: Favicon fehlt"
  n=$(grep -o '<h1[ >]' "$f" | wc -l); [ "$n" = 1 ] || warn "$rel: $n H1 statt genau einer"
  grep -oE '<img [^>]*>' "$f" | grep -v ' alt=' | head -3 | while read -r i; do echo "::warning::$rel: Bild ohne alt: ${i:0:100}"; done
  grep -qiE 'lorem ipsum|\bTODO\b|\bFIXME\b|\[\?\]|bitte ergänzen|example\.(com|org)|platzhalter' "$f" && warn "$rel: Platzhalter im Text"
done < <(find "$D" -name '*.html' -not -name '404.html' -not -name '_not-found*' -not -name 'google*.html')
c=$(grep -rIl 'console\.log(' "$D" --include='*.js' 2>/dev/null | wc -l); [ "$c" -gt 0 ] && warn "console.log in $c JS-Dateien"
[ -f "$D/robots.txt" ] || warn "robots.txt fehlt"
[ -f "$D/sitemap.xml" ] || warn "sitemap.xml fehlt"
[ -f "$D/404.html" ] || warn "eigene 404-Seite fehlt"

echo "Vor-Deploy-Prüfung: $FEHLER blockierend, $WARN Warnungen"
[ "$FEHLER" = 0 ]
