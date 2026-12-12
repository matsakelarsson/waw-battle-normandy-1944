#!/bin/sh
# --- day: the whole of 6 June 1944 across the front (German command, fleet, air, light and weather),
# for notes/day.md. Licences: Harrison, Craven & Cate, Morison are US government works / ibiblio
# transcriptions (public domain); Admiralty Battle Summary No. 39 is Crown copyright, archive.org scan;
# Wikipedia CC BY-SA.
# Skips files already present unless REFETCH=1; stops on the first failure.
set -e
cd "$(dirname "$0")/.."
mkdir -p downloads/day
UA="battle-map-research/1.0"
src() { # src <file under downloads/> <url>
  if [ -s "downloads/$1" ] && [ -z "$REFETCH" ]; then return 0; fi
  curl -fsSL --retry 5 --retry-delay 30 -A "$UA" -o "downloads/$1" "$2" || { echo "fetch failed: $2" >&2; exit 1; }
  [ -s "downloads/$1" ] || { echo "fetch gave nothing: $2" >&2; exit 1; }
}
HW=https://www.ibiblio.org/hyperwar
# Harrison, Cross-Channel Attack (CMH 1951): ch. VII German defence, ch. VIII the sixth of June
src day/harrison-cca-7.html "$HW/USA/USA-E-XChannel/USA-E-XChannel-7.html"
src day/harrison-cca-8.html "$HW/USA/USA-E-XChannel/USA-E-XChannel-8.html"
# Craven & Cate vol. III ch. 7 Normandy
src day/aaf3-ch7.html "$HW/AAF/III/AAF-III-7.html"
# Admiralty Battle Summary No. 39, Operation Neptune (OCR text, vol. 1 and appendices)
IA=https://archive.org/download/battlesummaryno39royalnavy
src day/bs39-p001-076.txt "$IA/F1OperationNeptuneVol1p001to076_djvu.txt"
src day/bs39-p077-153.txt "$IA/F2OperationNeptuneVol1p077to153_djvu.txt"
src day/bs39-p154-187.txt "$IA/F3OperationNeptuneVol1p154to187_djvu.txt"
src day/bs39-appA-G.txt "$IA/F4OperationNeptuneVol2AppendixAtoG_djvu.txt"
src day/bs39-appH-Q.txt "$IA/F5OperationNeptuneVol2AppendixHtoQ_djvu.txt"
# Morison vol. XI (1957), archive.org OCR text
src day/morison-xi.txt "https://archive.org/download/husno-volume-xi-the-invasion-of-france-and-germany-1944-1945/HUSNO%20-%20Volume%20XI%20-%20The%20Invasion%20of%20France%20and%20Germany%2C%201944-1945_djvu.txt"
# Wikipedia (orientation; raw wikitext), one at a time
WP=https://en.wikipedia.org/w/index.php
src day/wp-en-normandy-landings.wikitext "$WP?title=Normandy_landings&action=raw"; sleep 2
src day/wp-en-german-defence-normandy.wikitext "$WP?title=Atlantic_Wall&action=raw"; sleep 2
src day/wp-en-erich-marcks.wikitext "$WP?title=Erich_Marcks&action=raw"; sleep 2
src day/wp-en-max-pemsel.wikitext "$WP?title=Max-Josef_Pemsel&action=raw"; sleep 2
src day/wp-en-friedrich-dollmann.wikitext "$WP?title=Friedrich_Dollmann&action=raw"; sleep 2
src day/wp-en-hms-svenner.wikitext "$WP?title=HNoMS_Svenner_(G03)&action=raw"; sleep 2
src day/wp-en-josef-priller.wikitext "$WP?title=Josef_Priller&action=raw"; sleep 2
src day/wp-en-12ss.wikitext "$WP?title=12th_SS_Panzer_Division_Hitlerjugend&action=raw"; sleep 2
src day/wp-en-21pz.wikitext "$WP?title=21st_Panzer_Division&action=raw"; sleep 2
src day/wp-en-panzer-lehr.wikitext "$WP?title=Panzer_Lehr_Division&action=raw"; sleep 2
src day/wp-en-mulberry.wikitext "$WP?title=Mulberry_harbours&action=raw"; sleep 2
src day/wp-en-james-stagg.wikitext "$WP?title=James_Stagg&action=raw"; sleep 2
src day/wp-en-airborne-us.wikitext "$WP?title=American_airborne_landings_in_Normandy&action=raw"; sleep 2
src day/wp-de-marcks.wikitext "https://de.wikipedia.org/w/index.php?title=Erich_Marcks_(General)&action=raw"; sleep 2
src day/wp-fr-debarquement.wikitext "https://fr.wikipedia.org/w/index.php?title=D%C3%A9barquement_de_Normandie&action=raw"
# Ellis, Victory in the West vol. I (HMSO 1962), archive.org OCR text (Crown copyright)
src day/ellis-vol1.txt "https://archive.org/download/victory-west-vol-1/VictoryWestVol1_djvu.txt"
# Omaha Beachhead (War Department 1945), for the tide and weather at Omaha
src day/omaha-beachhead-1945.txt "https://archive.org/download/OmahaBeachhead/OmahaBeachhead_djvu.txt"
# Utah Beach to Cherbourg (War Department 1947) and Stacey, The Victory Campaign (Ottawa 1960): tides, H-hours
src day/utah-beach-to-cherbourg-1947.txt "https://archive.org/download/UtahBeachToCherbourg/UtahBeachToCherbourg_djvu.txt"
src day/stacey-victory-campaign-1960.txt "https://archive.org/download/victorycampaign0003unse/victorycampaign0003unse_djvu.txt"
sleep 2; src day/wp-en-erwin-rommel.wikitext "$WP?title=Erwin_Rommel&action=raw"
sleep 2; src day/wp-en-operation-tonga.wikitext "$WP?title=Operation_Tonga&action=raw"
sleep 2; src day/wp-de-invasion-chronik.wikitext "https://de.wikipedia.org/w/index.php?title=Operation_Overlord&action=raw"
# Note: notes/day.md also cites harrison-cca-7.txt, harrison-cca-8.txt and aaf3-ch7.txt. These are the
# .html files above with the tags stripped and HyperWar's page anchors turned into [[p.N]] markers
# (done once by hand, not by this script).
