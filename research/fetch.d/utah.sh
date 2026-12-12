#!/bin/sh
# --- Utah Beach and the US airborne (VII Corps), for notes/utah.md.
# Sources: US Army CMH "Utah Beach to Cherbourg" (1947) and Harrison "Cross-Channel Attack" (1951),
# both US government works (public domain), as HTML at ibiblio HyperWar; Wikipedia articles (CC BY-SA)
# for orientation and place coordinates.
# Skips files already present unless REFETCH=1; stops on the first failure.
set -e
cd "$(dirname "$0")/.."
mkdir -p downloads/utah
UA="battle-map-research/1.0"
src() { # src <file under downloads/> <url>
  if [ -s "downloads/$1" ] && [ -z "$REFETCH" ]; then return 0; fi
  curl -fsSL --retry 5 --retry-delay 30 -A "$UA" -o "downloads/$1" "$2" || { echo "fetch failed: $2" >&2; exit 1; }
  [ -s "downloads/$1" ] || { echo "fetch gave nothing: $2" >&2; exit 1; }
}
HW=https://www.ibiblio.org/hyperwar/USA
for c in Fwd 1 2 3 4 5 A B C D; do
  src utah/utah-beach-to-cherbourg-$c.html "$HW/USA-A-Utah/USA-A-Utah-$c.html"
done
for c in 7 8 9 A B; do
  src utah/cross-channel-attack-$c.html "$HW/USA-E-XChannel/USA-E-XChannel-$c.html"
done
# Warren, Airborne Operations in World War II, European Theater (USAF Historical Study 97, 1956),
# US government work; OCR text from the Internet Archive (DTIC copy).
src utah/warren-airborne-ops-eto-1956.txt "https://archive.org/download/DTIC_ADA438105/DTIC_ADA438105_djvu.txt"
# Wikipedia (CC BY-SA), wikitext, for orientation and coordinates. One request at a time.
WP=https://en.wikipedia.org/w/index.php
for t in American_airborne_landings_in_Normandy Utah_Beach Mission_Albany Mission_Boston Mission_Chicago \
         Mission_Detroit Mission_Elmira "USS_Corry_(DD-463)" Wilhelm_Falley Crisbecq_Battery; do
  f=$(echo "$t" | tr -d '()')
  src "utah/wp-en-$f.txt" "$WP?title=$(printf %s "$t" | sed 's/(/%28/g; s/)/%29/g')&action=raw"
  sleep 3
done
# "Operations of the 101st Airborne Division in the Invasion of France" (15 July 1944), US government
# report; OCR text from the Internet Archive.
src utah/101st-abn-div-operations-1944.txt "https://archive.org/download/OperationsOfThe101stAirborneDivisionInTheInvasionOfFrance/OperationsOfThe101stAirborneDivisionInTheInvasionOfFrance_djvu.txt"
for t in Battle_of_Carentan "Br%C3%A9court_Manor_assault" List_of_ships_in_Utah_Bombardment_Group; do
  f=$(echo "$t" | sed 's/%C3%A9/e/')
  src "utah/wp-en-$f.txt" "$WP?title=$t&action=raw"
  sleep 3
done
src utah/wp-fr-Utah_Beach.txt "https://fr.wikipedia.org/w/index.php?title=Utah_Beach&action=raw"; sleep 3
src utah/wp-fr-Wilhelm_Falley.txt "https://fr.wikipedia.org/w/index.php?title=Wilhelm_Falley&action=raw"; sleep 3
src utah/wp-fr-Batterie_d_Azeville.txt "https://fr.wikipedia.org/w/index.php?title=Batterie_d%27Azeville&action=raw"; sleep 3
src utah/wp-de-709_Infanterie-Division.txt "https://de.wikipedia.org/w/index.php?title=709._Infanterie-Division_(Wehrmacht)&action=raw"; sleep 3
# Schematic map of the bombardment positions (Wikimedia Commons, US Army/public domain).
src utah/naval-bombardments-dday.png "https://upload.wikimedia.org/wikipedia/commons/0/01/Naval_Bombardments_on_D-Day.png"
# OpenStreetMap (ODbL) place, historic and military nodes in the Utah/airborne area, via Overpass.
if [ ! -s downloads/utah/osm-places.json ] || [ -n "$REFETCH" ]; then
  curl -fsS --retry 3 --retry-delay 30 -A "$UA" --max-time 300 -o downloads/utah/osm-places.json \
    --data-urlencode 'data=[out:json][timeout:90];(node["place"](49.28,-1.48,49.53,-1.12);node["historic"](49.28,-1.48,49.53,-1.12);node["military"](49.28,-1.48,49.53,-1.12););out;' \
    https://maps.mail.ru/osm/tools/overpass/api/interpreter || { echo "fetch failed: overpass" >&2; exit 1; }
fi
# Nominatim (OSM, ODbL) for the few places not in the Overpass box; one request a second.
NOM="https://nominatim.openstreetmap.org/search?format=jsonv2&limit=3&countrycodes=fr"
for q in Valognes "Pont-l%27Abb%C3%A9%2C%20Picauville" Beuzeville-la-Bastille Baupte; do
  f=$(echo "$q" | sed 's/%[0-9A-F][0-9A-F]//g')
  src "utah/nominatim-$f.json" "$NOM&q=$q"
  sleep 2
done
