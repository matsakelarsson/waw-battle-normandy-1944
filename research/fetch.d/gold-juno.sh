#!/bin/sh
# --- Gold and Juno beaches, 6 June 1944: sources for notes/gold-juno.md.
# Stacey, The Victory Campaign (1960, Crown copyright Canada, HyperWar transcription);
# (Ellis vol. I on HyperWar is only chapter stubs, not fetched.)
# Wikipedia articles (CC BY-SA 4.0), fetched as plain text through the API.
# Skips files already present unless REFETCH=1; stops on the first failure.
set -e
cd "$(dirname "$0")/.."
mkdir -p downloads/gold-juno
UA="battle-map-research/1.0"
src() { # src <file under downloads/> <url>
  if [ -s "downloads/$1" ] && [ -z "$REFETCH" ]; then return 0; fi
  curl -fsSL --retry 5 --retry-delay 30 -A "$UA" -o "downloads/$1" "$2" || { echo "fetch failed: $2" >&2; exit 1; }
  [ -s "downloads/$1" ] || { echo "fetch gave nothing: $2" >&2; exit 1; }
}
wp() { # wp <file> <lang> <title>: plain-text extract of a Wikipedia article
  src "$1" "https://$2.wikipedia.org/w/api.php?action=query&prop=extracts&explaintext=1&format=json&formatversion=2&titles=$3"
  sleep 3
}
H=https://www.ibiblio.org/hyperwar
src gold-juno/stacey-index.html "$H/UN/Canada/CA/Victory/index.html"
src gold-juno/stacey-ch3.html "$H/UN/Canada/CA/Victory/Victory-3.html"
src gold-juno/stacey-ch4.html "$H/UN/Canada/CA/Victory/Victory-4.html"
src gold-juno/stacey-ch5.html "$H/UN/Canada/CA/Victory/Victory-5.html"
src gold-juno/stacey-appB.html "$H/UN/Canada/CA/Victory/Victory-B.html"
src gold-juno/stacey-appC.html "$H/UN/Canada/CA/Victory/Victory-C.html"
src gold-juno/stacey-map1.jpg "$H/UN/Canada/CA/Victory/maps/Victory-1.jpg"
src gold-juno/stacey-map2.jpg "$H/UN/Canada/CA/Victory/maps/Victory-2.jpg"
wp gold-juno/wp-en-gold-beach.json en Gold_Beach
wp gold-juno/wp-en-juno-beach.json en Juno_Beach
wp gold-juno/wp-fr-gold-beach.json fr Gold_Beach
wp gold-juno/wp-fr-juno-beach.json fr Juno_Beach
wp gold-juno/wp-de-gold-beach.json de Gold_Beach
wp gold-juno/wp-de-juno-beach.json de Juno_Beach
wp gold-juno/wp-en-longues-battery.json en Longues-sur-Mer_battery
wp gold-juno/wp-en-hollis.json en Stanley_Hollis
wp gold-juno/wp-en-716-div.json en 716th_Static_Infantry_Division
wp gold-juno/wp-en-47-cdo.json en No._47_%28Royal_Marine%29_Commando
wp gold-juno/wp-en-48-cdo.json en No._48_%28Royal_Marine%29_Commando
wp gold-juno/wp-en-port-en-bessin.json en Battle_of_Port-en-Bessin
# Ellis, Victory in the West vol. I (HMSO 1962, Crown copyright), full text on archive.org
src gold-juno/ellis-victory-west-1-djvu.txt "https://archive.org/download/victory-west-vol-1/VictoryWestVol1_djvu.txt"
# Harrison, Cross-Channel Attack (1951, US Army, public domain): D-Day chapter, for Kampfgruppe Meyer and the 352nd
src gold-juno/harrison-ch9.html "$H/USA/USA-E-XChannel/USA-E-XChannel-9.html"
src gold-juno/harrison-ch8.html "$H/USA/USA-E-XChannel/USA-E-XChannel-8.html"
