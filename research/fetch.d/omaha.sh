#!/bin/sh
# --- Omaha Beach and Pointe du Hoc (V Corps), for notes/omaha.md.
# Omaha Beachhead (CMH 1945) and Small Unit Actions (CMH 1946), Harrison Cross-Channel Attack (CMH 1951):
# US government works, public domain. Morison vol. XI (1957): archive.org public scan (US Navy-sponsored).
# Wikipedia pages: CC BY-SA.
# Skips files already present unless REFETCH=1; stops on the first failure.
set -e
cd "$(dirname "$0")/.."
mkdir -p downloads/omaha
UA="battle-map-research/1.0"
src() { # src <file under downloads/> <url>
  if [ -s "downloads/$1" ] && [ -z "$REFETCH" ]; then return 0; fi
  curl -fsSL --retry 5 --retry-delay 30 -A "$UA" -o "downloads/$1" "$2" || { echo "fetch failed: $2" >&2; exit 1; }
  [ -s "downloads/$1" ] || { echo "fetch gave nothing: $2" >&2; exit 1; }
}
src omaha/omaha-beachhead-1945.txt "https://archive.org/download/OmahaBeachhead/OmahaBeachhead_djvu.txt"
for f in index Fwd 1 2 3 4 5 6 7 8 9; do
  case $f in index) u=index.html;; *) u=USA-A-Omaha-$f.html;; esac
  src omaha/omaha-beachhead-$f.html "https://www.ibiblio.org/hyperwar/USA/USA-A-Omaha/$u"
done
src omaha/small-unit-actions-1946.txt "https://archive.org/download/SmallUnitActions/SmallUnitActions_djvu.txt"
src omaha/small-unit-actions-1.html "https://www.ibiblio.org/hyperwar/USA/USA-A-Small/USA-A-Small-1.html"
src omaha/harrison-cross-channel.txt "https://archive.org/download/CMHPub741CrossChannelAttack/CMHPub741CrossChannelAttack_djvu.txt"
src omaha/morison-xi.txt "https://archive.org/download/husno-volume-xi-the-invasion-of-france-and-germany-1944-1945/HUSNO%20-%20Volume%20XI%20-%20The%20Invasion%20of%20France%20and%20Germany%2C%201944-1945_djvu.txt"
# Wikipedia wikitext (CC BY-SA); one request at a time.
src omaha/wiki-en-omaha.json "https://en.wikipedia.org/w/api.php?action=parse&page=Omaha_Beach&prop=wikitext&format=json&formatversion=2"
sleep 3
src omaha/wiki-de-omaha.json "https://de.wikipedia.org/w/api.php?action=parse&page=Omaha_Beach&prop=wikitext&format=json&formatversion=2"
sleep 3
src omaha/wiki-en-352id.json "https://en.wikipedia.org/w/api.php?action=parse&page=352nd_Infantry_Division_(Wehrmacht)&prop=wikitext&format=json&formatversion=2&redirects=1"
# Wikidata coordinates of villages (CC0).
src omaha/wikidata-coords.json "https://www.wikidata.org/w/api.php?action=wbgetentities&sites=frwiki&props=claims%7Csitelinks&sitefilter=frwiki&format=json&titles=Vierville-sur-Mer%7CSaint-Laurent-sur-Mer%7CColleville-sur-Mer%7CPointe%20du%20Hoc%7CLouvi%C3%A8res%20(Calvados)%7CSurrain%7CTr%C3%A9vi%C3%A8res%7CSainte-Honorine-des-Pertes%7CPort-en-Bessin-Huppain%7CIsigny-sur-Mer%7CMosles%7CTour-en-Bessin%7CBatterie%20de%20Maisy%7CLe%20Molay-Littry%7CLongueville%20(Calvados)%7COmaha%20Beach%7CSaint-Martin-de-Blagny"
# Strongpoint pages with coordinates in their page data (atlantikwall.co.uk; quoted for coordinates only).
mkdir -p downloads/omaha/atlantikwall
for s in wn59-ste-honorine-des-pertes wn60-colleville-sur-mer-omaha-beach wn61-colleville-sur-mer-les-moulins-omaha-beach \
  wn62-colleville-sur-mer-les-moulins-omaha-beach wn63-colleville-sur-mer wn64-st-laurent-sur-mer-est-omaha-beach \
  wn65-st-laurent-ruquet-est-omaha-beach wn66-st-laurent-sur-mer-les-moulins-est-omaha-beach \
  wn68-st-laurent-sur-mer-les-moulins-ouest-omaha-beach wn69-st-laurent-sur-mer-omaha-beach wn70-hamel-au-pretre-omaha-beach \
  wn71-vierville-sur-mer-est-omaha-beach wn72-vierville-sur-mer-le-casino-omaha-beach wn73-vierville-sur-mer-ouest-omaha-beach \
  wn74-le-bec-et-baie-du-mont-omaha-beach stp74a-le-guay-pointe-de-la-percee-omaha-beach-radar wn76-moulin-de-cricqueville \
  stp84-maisy-batterie-brasilia; do
  src omaha/atlantikwall/$s.html "https://atlantikwall.co.uk/location/$s"; sleep 1
done
# OpenStreetMap strongpoints (ODbL), Overpass; POST query, so not through src().
if [ ! -s downloads/omaha/osm-wn-omaha.json ] || [ -n "$REFETCH" ]; then
  curl -fsS --retry 5 --retry-delay 30 -A "$UA" -o downloads/omaha/osm-wn-omaha.json \
    --data-urlencode 'data=[out:json][timeout:60];(nwr["name"~"WN|Widerstandsnest|Wn ?[0-9]",i](49.30,-1.05,49.42,-0.70);nwr["historic"]["name"~"[0-9]"](49.33,-1.00,49.40,-0.82););out center tags;' \
    https://overpass-api.de/api/interpreter || { echo "fetch failed: overpass" >&2; exit 1; }
fi
# Nominatim lookups for hamlets were made by hand (1 req/s) and kept in downloads/omaha/nominatim-omaha.jsonl.
