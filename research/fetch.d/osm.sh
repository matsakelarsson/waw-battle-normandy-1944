#!/bin/sh
# --- OpenStreetMap (ODbL) through Overpass, for the ground's frame (the relief's bbox,
# terrain/terrain.json): queries/osm-*.overpassql → downloads/osm/*.json, read by
# geometry.mjs. Tries three Overpass servers in turn, three rounds a minute
# apart. Skips files already present unless REFETCH=1; fails at the end if any is missing.
cd "$(dirname "$0")/.."
mkdir -p downloads/osm
UA="battle-map-research/1.0"
for round in 1 2 3; do
for q in coast woods places defences roads; do
  out="downloads/osm/$q.json"
  if [ -s "$out" ] && [ -z "$REFETCH" ]; then continue; fi
  ok=
  for server in https://overpass-api.de/api/interpreter https://overpass.kumi.systems/api/interpreter https://maps.mail.ru/osm/tools/overpass/api/interpreter; do
    for try in 1 2; do
      if curl -fsS -A "$UA" --max-time 900 --data-urlencode "data@queries/osm-$q.overpassql" "$server" -o "$out.part" && head -c 20 "$out.part" | grep -q '^{'; then mv "$out.part" "$out"; ok=1; break 2; fi
    done
  done
  rm -f "$out.part"
  [ -n "$ok" ] && echo "$out"
done
missing=; for q in coast woods places defences roads; do [ -s "downloads/osm/$q.json" ] || missing="$missing $q"; done
[ -z "$missing" ] && exit 0
[ "$round" -lt 3 ] && perl -e 'select(undef,undef,undef,60)'
done
echo "fetch failed: osm$missing" >&2; exit 1
