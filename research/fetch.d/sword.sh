#!/bin/sh
# --- Sword Beach and the British 6th Airborne Division, for notes/sword.md.
# pegasusarchive.org: war diaries, reports and in-depth accounts (transcriptions, (c) the site; research use).
# Wikipedia en/fr/de: CC BY-SA 4.0. archive.org texts: public domain or as stated on each item.
# Skips files already present unless REFETCH=1; stops on the first failure.
set -e
cd "$(dirname "$0")/.."
mkdir -p downloads/sword
UA="battle-map-research/1.0"
src() { # src <file under downloads/> <url>
  if [ -s "downloads/$1" ] && [ -z "$REFETCH" ]; then return 0; fi
  curl -fsSL --retry 5 --retry-delay 30 -A "$UA" -o "downloads/$1" "$2" || { echo "fetch failed: $2" >&2; exit 1; }
  [ -s "downloads/$1" ] || { echo "fetch gave nothing: $2" >&2; exit 1; }
}
P=https://www.pegasusarchive.org/normandy
for f in war_divhq war_3rdBde war_5thBde war_6thBde war_7thBatt war_8thBatt war_9thBatt war_12thBatt \
  war_13thBatt war_1stCdnBatt war_2ndOxBucks war_1stRUR war_1ssbde war_3cdo war_4cdo war_6cdo war_45cdo \
  war_41cdo war_1318H war_2warwicks war_Recce war_LtRegt war_3parasqn war_591parasqn war_hqglider war_12thDevons \
  repCoupDeMain repMervilleBattery repCanadian rep711Div repOverlord1SSBgd rep1318hussars rep12thBn \
  rep6thDivEngineers depth_bridges depth_firstlift depth_merville depth_dives depth_secondlift \
  depth_germanreact depth_commandos depth_enemy depth_5bgd6th1 depth_5bgd6th2 depth_3bgd6th depth_1bgd6th \
  depth_6thAbDiv order_6th order_1SSB order_ICorps; do
  src sword/pa-$f.htm "$P/$f.htm"
done
# Wikipedia (one at a time; it rate-limits)
wp() { src "sword/wp-$1-$2.html" "https://$1.wikipedia.org/wiki/$2"; sleep 2; }
for t in Sword_Beach Operation_Tonga Operation_Deadstick Operation_Mallard Merville_Gun_Battery \
  21st_Panzer_Division 716th_Static_Infantry_Division HNoMS_Svenner_\(G03\) Pegasus_Bridge \
  British_6th_Airborne_Division 3rd_Infantry_Division_\(United_Kingdom\) 1st_Special_Service_Brigade \
  Hans_von_Luck Edgar_Feuchtinger Wilhelm_Richter Hermann_von_Oppeln-Bronikowski Richard_Nelson_Gale \
  John_Howard_\(British_Army_officer\) Terence_Otway Bill_Millin Simon_Fraser,_15th_Lord_Lovat \
  Philippe_Kieffer Tom_Rennie John_Crocker James_Hill_\(British_Army_officer\) Nigel_Poett \
  Richard_Geoffrey_Pine-Coffin HMS_Largs HMS_Warspite_\(03\) HMS_Ramillies_\(07\) HMS_Roberts_\(F40\) \
  HMS_Arethusa_\(26\) HMS_Frobisher_\(D81\) HMS_Danae_\(D44\) ORP_Dragon Arthur_Talbot_\(Royal_Navy_officer\); do
  wp en "$t"
done
for t in Sword_Beach Batterie_de_Merville Opération_Tonga Pegasus_Bridge Commando_Kieffer; do
  wp fr "$t"
done
for t in Sword_Beach 21._Panzer-Division_\(Wehrmacht\) 716._Infanterie-Division_\(Wehrmacht\); do
  wp de "$t"
done
# archive.org full texts (OCR): Ellis vol. I (HMSO 1962), By Air to Battle (HMSO 1945),
# Admiralty Battle Summary No. 39 (1947), Kilvert-Jones "Sword Beach" (Battleground Europe, 2001)
A=https://archive.org/download
src sword/ellis-victory-west-1.txt "$A/victory-west-vol-1/VictoryWestVol1_djvu.txt"
src sword/by-air-to-battle-1945.txt "$A/byairtobattle/%20ByAirToBattle_djvu.txt"
src sword/bs39-neptune-p001-076.txt "$A/battlesummaryno39royalnavy/F1OperationNeptuneVol1p001to076_djvu.txt"
src sword/bs39-neptune-p077-153.txt "$A/battlesummaryno39royalnavy/F2OperationNeptuneVol1p077to153_djvu.txt"
src sword/bs39-neptune-p154-187.txt "$A/battlesummaryno39royalnavy/F3OperationNeptuneVol1p154to187_djvu.txt"
src sword/bs39-neptune-appx-a-g.txt "$A/battlesummaryno39royalnavy/F4OperationNeptuneVol2AppendixAtoG_djvu.txt"
src sword/kilvert-jones-sword-2001.txt "$A/bgr-europe-normandy-sword-beach-british-3rd-infantry-division-27th-armoured-brigade/BGR%20-%20Europe%20-%20Normandy%20-%20Sword%20Beach%20-%20British%203rd%20Infantry%20Division%5E27th%20Armoured%20Brigade_djvu.txt"
