#!/bin/sh
# --- Topography (notes/topography.md): the ground of 6 June 1944 between the
# Cotentin and the Dives. Into research/downloads/topography/:
#  - IGN Geoplateforme (data.geopf.fr), Licence Ouverte / Etalab 2.0
#    ("Source: IGN"):
#    * RGE ALTI (bare-earth terrain model, 1 m lidar/5 m merged) read through
#      the WMS-R as raw 32-bit floats (FORMAT=image/x-bil;bits=32), assembled
#      to a lon/lat grid of 0.0003 x 0.0002 deg (about 22 m) in the format of
#      tools/terrain.mjs (terrain.relief.elevation.grid): rgealti-22m.{json,bin};
#    * the 1947 aerial orthophotos (ORTHOIMAGERY.ORTHOPHOTOS.1950-1965; over
#      this frame all from the IGN missions of June-August 1947), grey, ~5 m;
#    * the SCAN 50 historique (Type 1922 1:50,000 sheets, editions 1947-59),
#      ~5 m, colour (256-colour palette);
#    * the Carte d'etat-major 1:40,000 (1820-66), ~13 m;
#    * vectors by WFS: the etat-major woods (BD CARTO Etat-major), the
#      mosaic graphs giving the date of each photo/sheet, BD TOPO hedges,
#      vegetation, water, railways; INSEE Filosofi 200 m squares (dwellings
#      built before 1945).
#  - EMODnet Bathymetry DTM (WCS; CC BY 4.0, "EMODnet Bathymetry Consortium").
#  - OpenStreetMap extracts from Overpass (ODbL, "(c) OpenStreetMap
#    contributors").
#  - Texts: the US Army's "Utah Beach to Cherbourg" (1947) and "Omaha
#    Beachhead" (1945), Harrison "Cross-Channel Attack" (1951), Stacey "The
#    Victory Campaign" (1960) for the inundations, obstacles and defences
#    (public domain / Crown copyright, free).
# The Geoplateforme allows about 1 request a second: sleep between calls.
# Skips files already present unless REFETCH=1; stops on the first failure.
set -e
cd "$(dirname "$0")/.."
D=downloads/topography
mkdir -p "$D"
UA="battle-map-research/1.0"
src() { # src <file under downloads/> <url>
  if [ -s "downloads/$1" ] && [ -z "$REFETCH" ]; then return 0; fi
  mkdir -p "$(dirname "downloads/$1")"
  curl -fsSL --http1.1 --retry 5 --retry-all-errors --retry-delay 10 -A "$UA" -o "downloads/$1" "$2" || { echo "fetch failed: $2" >&2; exit 1; }
  [ -s "downloads/$1" ] || { echo "fetch gave nothing: $2" >&2; exit 1; }
  echo "downloads/$1"; sleep 1
}
src_size() { # src_size <file> <bytes> <url>: also checks the size (WMS tiles cut short)
  src "$1" "$3"
  n=$(wc -c < "downloads/$1" | tr -d ' ')
  if [ "$n" != "$2" ]; then rm -f "downloads/$1"; src "$1" "$3"; n=$(wc -c < "downloads/$1" | tr -d ' '); fi
  [ "$n" = "$2" ] || { echo "wrong size $n (want $2): $1" >&2; exit 1; }
}
pdftext() { [ -s "downloads/${1%.pdf}.txt" ] && [ -z "$REFETCH" ] && return 0; pdftotext -layout "downloads/$1" "downloads/${1%.pdf}.txt"; }
num() { awk "BEGIN { printf \"%.6f\", $1 }"; }

WMS="https://data.geopf.fr/wms-r/wms?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&STYLES=&CRS=EPSG:4326"
WFS="https://data.geopf.fr/wfs/ows?SERVICE=WFS&VERSION=2.0.0&REQUEST=GetFeature&OUTPUTFORMAT=application/json&SRSNAME=EPSG:4326"

# ---------------------------------------------------------------------------
# 1. RGE ALTI, bare earth. Grid: w -1.96, e 0.4016, s 48.88, n 49.84 (the
# frame of osm.sh, the relief's bbox); 7,872 x 4,800 cells of 0.0003 deg lon
# x 0.0002 deg lat (about 22 m); fetched as 6 x 3 tiles of 1,312 x 1,600.
# BIL is little-endian float32, north row first; -99999 is no data (the sea):
# written as NaN, so terrain.mjs falls back to GLO-30 (0 over the sea) there.
# WMS 1.3.0 with EPSG:4326 takes BBOX as lat,lon (s,w,n,e). The tiles are
# deleted once the grid is written; the whole step is skipped while
# rgealti-22m.bin exists.
if [ ! -s "$D/rgealti-22m.bin" ] || [ -n "$REFETCH" ]; then
  for r in 0 1 2; do for c in 0 1 2 3 4 5; do
    w=$(num "-1.96 + $c * 1312 * 0.0003"); e=$(num "-1.96 + ($c + 1) * 1312 * 0.0003")
    n=$(num "49.84 - $r * 0.32"); s=$(num "49.84 - ($r + 1) * 0.32")
    src_size "topography/rgealti-tiles/r${r}c${c}.bil" 8396800 \
      "$WMS&LAYERS=ELEVATION.ELEVATIONGRIDCOVERAGE.HIGHRES&BBOX=$s,$w,$n,$e&WIDTH=1312&HEIGHT=1600&FORMAT=image/x-bil;bits=32"
  done; done
  python3 -I - "$D" <<'EOF2'
import sys, json, numpy as np
d = sys.argv[1]
a = np.vstack([np.hstack([np.fromfile(f"{d}/rgealti-tiles/r{r}c{c}.bil", '<f4').reshape(1600, 1312) for c in range(6)]) for r in range(3)])
a[a < -30] = np.nan            # no data (-99999, the sea) and the odd spikes of -50 to -999 m at the shore
a.astype('<f4').tofile(f"{d}/rgealti-22m.bin")
json.dump({"w": -1.96, "s": 48.88, "e": 0.4016, "n": 49.84, "nx": a.shape[1], "ny": a.shape[0],
           "source": "IGN RGE ALTI (ELEVATION.ELEVATIONGRIDCOVERAGE.HIGHRES), WMS-R data.geopf.fr, Licence Ouverte Etalab 2.0",
           "units": "m above NGF-IGN69", "nodata": "NaN"}, open(f"{d}/rgealti-22m.json", "w"))
print(f"{d}/rgealti-22m.bin", a.shape, np.nanmin(a), np.nanmax(a))
EOF2
  rm -rf "$D/rgealti-tiles"
fi

# ---------------------------------------------------------------------------
# 2. Rasters of the ground nearest 1944, over w -1.50, e -0.06, s 49.08,
# n 49.64 (the view and a little more): 5 x 3 tiles of 4,000 x 4,000 px,
# each 0.288 deg x 0.186667 deg (about 5.2 m a pixel), plate carree
# (EPSG:4326). Tile r<row>c<col>, row 0 at the north. <dir>/index.json gives
# each tile's bbox. Kept as 8-bit PNG (the orthophoto as grey, the maps with
# a 256-colour palette) to save space; the WMS answers RGBA PNG.
#   ortho1947  ORTHOIMAGERY.ORTHOPHOTOS.1950-1965: over this frame all from
#              the IGN 1:25,000 missions of 11 June - 28 August 1947
#              (graphe-ortho1950.json)
#   scan50     GEOGRAPHICALGRIDSYSTEMS.MAPS.SCAN50.1950: Type 1922 sheets,
#              editions 1947-1959 (graphe-scan50.json gives each sheet's year)
raster_set() { # raster_set <dir> <layer> <mode L|P>
  for r in 0 1 2; do for c in 0 1 2 3 4; do
    f="topography/$1/r${r}c${c}.png"
    if [ -s "downloads/$f" ] && [ -z "$REFETCH" ]; then continue; fi
    w=$(num "-1.50 + $c * 0.288"); e=$(num "-1.50 + ($c + 1) * 0.288")
    n=$(num "49.64 - $r * 0.186667"); s=$(num "49.64 - ($r + 1) * 0.186667")
    src "topography/$1/raw.png" "$WMS&LAYERS=$2&BBOX=$s,$w,$n,$e&WIDTH=4000&HEIGHT=4000&FORMAT=image/png"
    python3 -I - "downloads/topography/$1/raw.png" "downloads/$f" "$3" <<'EOF'
import sys
from PIL import Image
im = Image.open(sys.argv[1]); im.load()
assert im.size == (4000, 4000), im.size
im = im.convert('RGB')
im = im.convert('L') if sys.argv[3] == 'L' else im.quantize(256)
im.save(sys.argv[2], optimize=True)
EOF
    rm -f "downloads/topography/$1/raw.png"
  done; done
  python3 -I - "downloads/topography/$1" "$2" <<'EOF'
import sys, json
t = {f"r{r}c{c}": [round(-1.50 + c * 0.288, 6), round(49.64 - (r + 1) * 0.186667, 6), round(-1.50 + (c + 1) * 0.288, 6), round(49.64 - r * 0.186667, 6)] for r in range(3) for c in range(5)}
json.dump({"layer": sys.argv[2], "crs": "EPSG:4326", "size_px": [4000, 4000], "bbox_wsen": t,
           "source": "IGN Geoplateforme WMS-R, Licence Ouverte Etalab 2.0"}, open(sys.argv[1] + "/index.json", "w"), indent=1)
EOF
}
raster_set ortho1947 ORTHOIMAGERY.ORTHOPHOTOS.1950-1965 L
raster_set scan50 GEOGRAPHICALGRIDSYSTEMS.MAPS.SCAN50.1950 P
src topography/graphe-ortho1950.json "$WFS&TYPENAMES=ORTHOIMAGERY.ORTHOPHOTOS.1950-1965.GRAPHE-MOSAIQUAGE:graphe&BBOX=49.0,-1.6,49.7,0.1,urn:ogc:def:crs:EPSG::4326&COUNT=5000"
src topography/graphe-scan50.json "$WFS&TYPENAMES=GEOGRAPHICALGRIDSYSTEMS.MAPS.SCAN50.1950.GRAPHE:ta_france_cartes_50k_1950_date_wm&BBOX=49.0,-1.6,49.7,0.1,urn:ogc:def:crs:EPSG::4326&COUNT=500"
# The Carte d'etat-major (1:40,000, surveyed 1820-66; GEOGRAPHICALGRIDSYSTEMS.ETATMAJOR40):
# two JPEGs (west and east halves of the box), 4,000 x 4,500 px each, about 13 m a pixel.
src topography/etatmajor40-west.jpg "$WMS&LAYERS=GEOGRAPHICALGRIDSYSTEMS.ETATMAJOR40&BBOX=49.08,-1.50,49.64,-0.78&WIDTH=4000&HEIGHT=4500&FORMAT=image/jpeg"
src topography/etatmajor40-east.jpg "$WMS&LAYERS=GEOGRAPHICALGRIDSYSTEMS.ETATMAJOR40&BBOX=49.08,-0.78,49.64,-0.06&WIDTH=4000&HEIGHT=4500&FORMAT=image/jpeg"

# ---------------------------------------------------------------------------
# 3. Vectors by WFS (GeoJSON, lon/lat), paged 5,000 at a time.
#   em-woods.json     BD CARTO Etat-major, c_1_1_ocs_ancien: the land cover
#                     drawn from the Carte d'etat-major (1820-66). Over this
#                     frame only theme EM9.1 (woods) and two EM9.1EM8.1.
#   filosofi-200m-*.json  INSEE Filosofi 2017 (?) 200 m squares: log_av45 =
#                     dwellings built before 1945 (squares with < 11 households
#                     are left out by INSEE).
#   rail.json         BD TOPO troncon_de_voie_ferree (today's lines and
#                     those kept in the base as "non exploite").
#   wet-bcae.json     peat bogs and wetlands of the CAP's BCAE 2 layer.
wfs_paged() { # wfs_paged <name> <typename> <bbox s,w,n,e> <pages>
  i=0; while [ $i -lt $4 ]; do
    src "topography/wfs/$1-$i.json" "$WFS&TYPENAMES=$2&BBOX=$3,urn:ogc:def:crs:EPSG::4326&COUNT=5000&STARTINDEX=$((i * 5000))"
    grep -q '"features":\[\]' "downloads/topography/wfs/$1-$i.json" && break
    i=$((i + 1))
  done
}
wfs_paged em-woods BDCARTO_ETAT-MAJOR.NIVEAU4:c_1_1_ocs_ancien 48.88,-1.96,49.84,0.40 2
wfs_paged filosofi-200m INSEE.FILOSOFI.INDICATORS:carreaux_200m 49.08,-1.50,49.64,-0.06 6
wfs_paged rail BDTOPO_V3:troncon_de_voie_ferree 48.88,-1.96,49.84,0.40 1
wfs_paged wet-bcae TOURBIERES_ZONES-HUMIDES.BCAE:bcae 49.08,-1.50,49.64,-0.06 2

# ---------------------------------------------------------------------------
# 4. The sea bed: EMODnet Bathymetry DTM, mean depth, 1/16 arc-minute (about
# 115 m), metres relative to LAT (lowest astronomical tide), negative below.
# WCS 2.0.1, GeoTIFF of the osm.sh frame (2,266 x 921). CC BY 4.0, "EMODnet
# Bathymetry Consortium (year): EMODnet Digital Bathymetry (DTM)".
src topography/emodnet-bathymetry-mean.tif "https://ows.emodnet-bathymetry.eu/wcs?SERVICE=WCS&VERSION=2.0.1&REQUEST=GetCoverage&COVERAGEID=emodnet__mean&FORMAT=image/tiff&SUBSET=Lat(48.88,49.84)&SUBSET=Long(-1.96,0.40)"

# ---------------------------------------------------------------------------
# 5. Wikipedia (CC BY-SA): the batteries, the rocks and islands, the canal and
# the Caen-la-Mer railway. Wikipedia rate-limits: one at a time.
wp() { # wp <lang> <title>
  f="topography/wp/wp-$1-$(echo "$2" | tr "'" "_").wikitext"
  if [ -s "downloads/$f" ] && [ -z "$REFETCH" ]; then return 0; fi
  mkdir -p downloads/topography/wp
  curl -fsS -G -A "$UA" --retry 3 --retry-delay 30 "https://$1.wikipedia.org/w/index.php" --data-urlencode "title=$2" --data-urlencode "action=raw" -o "downloads/$f" || { echo "fetch failed: $1:$2" >&2; exit 1; }
  echo "downloads/$f"; sleep 3
}
for t in "fr:Rochers_du_Calvados" "fr:Îles_Saint-Marcouf" "fr:Batterie_de_Crisbecq" "fr:Batterie_d'Azeville" "fr:Batterie_de_Maisy" \
         "fr:Batterie_d'artillerie_de_Longues-sur-Mer" "fr:Batterie_de_Merville" "fr:Pointe_du_Hoc" "fr:Pegasus_Bridge" \
         "fr:Canal_de_Caen_à_la_mer" "fr:Ligne_de_Caen_à_la_mer" "en:Merville_Gun_Battery" "en:Crisbecq_Battery" \
         "en:Azeville_battery" "en:Longues-sur-Mer_battery" "en:Pointe_du_Hoc" "de:Batterie_Longues-sur-Mer"; do
  wp "${t%%:*}" "${t#*:}"
done

# ---------------------------------------------------------------------------
# 6. Nominatim (OSM, ODbL): bridges, locks, capes and places named in the
# notes; 1 request a second. One JSON file per query.
for q in "Pegasus Bridge, Bénouville" "Horsa Bridge, Ranville" "La Fière, Sainte-Mère-Église" "Chef-du-Pont" "Troarn" \
         "Bures-sur-Dives" "Robehomme" "Varaville" "Le Port, Brévands" "Pointe de la Percée" "Pointe du Hoc" "Port-en-Bessin" \
         "Arromanches-les-Bains" "Mont Canisy" "Houlgate" "Ouistreham" "Isigny-sur-Mer" "Le Grand Vey" "Pont-l'Abbé, Picauville" \
         "Château de Caen" "Bayeux cathédrale" "Bois de Bavent" "Bois du Molay" "Bréville-les-Monts" "Écluse de Ouistreham" \
         "Ranville" "Benouville" "Merville-Franceville-Plage" "Cabourg" "Dives-sur-Mer" "Saint-Lô" "Lison" "Colombelles" "Hérouvillette" "Grandcamp"; do
  f="topography/nominatim/$(echo "$q" | tr ' ,/' '___').json"
  if [ -s "downloads/$f" ] && [ -z "$REFETCH" ]; then continue; fi
  mkdir -p downloads/topography/nominatim
  curl -fsS -G -A "$UA" "https://nominatim.openstreetmap.org/search" --data-urlencode "q=$q" --data-urlencode "format=jsonv2" \
    --data-urlencode "limit=3" --data-urlencode "countrycodes=fr" -o "downloads/$f" || { echo "fetch failed: nominatim $q" >&2; exit 1; }
  sleep 1.2
done

# ---------------------------------------------------------------------------
# 7. Optional (Overpass was down on 2026-12-12; a failure here is reported but
# does not stop the block): German works named in OSM (WN, StP, batteries)
# in the view. ODbL.
if [ ! -s "$D/osm/defences.json" ] || [ -n "$REFETCH" ]; then
  mkdir -p "$D/osm"
  Q='[out:json][timeout:300];(nwr["name"~"(^|[^A-Za-z])(WN|Wn|StP|Stp) ?[0-9]+"](49.05,-1.55,49.70,0.00);nwr["name"~"Widerstandsnest|Stützpunkt"](49.05,-1.55,49.70,0.00);nwr["name"~"[Bb]atterie|[Bb]attery"]["historic"](49.05,-1.55,49.70,0.00);nwr["name"~"[Bb]atterie|[Bb]attery"]["military"](49.05,-1.55,49.70,0.00);nwr["ref"~"^(WN|Wn|StP) ?[0-9]+"](49.05,-1.55,49.70,0.00););out center tags;'
  ok=
  for server in https://overpass-api.de/api/interpreter https://overpass.kumi.systems/api/interpreter https://maps.mail.ru/osm/tools/overpass/api/interpreter; do
    if curl -fsS -A "$UA" --max-time 400 --data-urlencode "data=$Q" "$server" -o "$D/osm/defences.json.part" && head -c 20 "$D/osm/defences.json.part" | grep -q '^{'; then
      mv "$D/osm/defences.json.part" "$D/osm/defences.json"; ok=1; break
    fi
  done
  rm -f "$D/osm/defences.json.part"
  [ -n "$ok" ] && echo "$D/osm/defences.json" || echo "optional: Overpass query for defences failed; run again later" >&2
fi

# ---------------------------------------------------------------------------
# 8. atlantikwall.co.uk (a private survey site, all rights reserved; only the
# position and name of each work are used, as facts): the AOK 7 Normandy index,
# then every location whose slug starts wn/stp/batterie, then a TSV of
# slug, lat, lon (from the page's JSON-LD) for those inside 49.05-49.70 N,
# 1.55 W-0.10 E: atlantikwall-frame.tsv.
src topography/atlantikwall/index-aok7-normandy.html "https://atlantikwall.co.uk/browse/france/aok-7-normandy"
for s in $(grep -o 'href="/location/[^"]*"' "$D/atlantikwall/index-aok7-normandy.html" | sed 's|href="/location/||;s|"||' | sort -u | grep -E '^(wn|stp|batterie)'); do
  src "topography/atlantikwall/$s.html" "https://atlantikwall.co.uk/location/$s"
done
python3 -I - "$D/atlantikwall" > "$D/atlantikwall-frame.tsv" <<'EOF'
import sys, glob, re, os
for f in sorted(glob.glob(sys.argv[1] + '/*.html')):
    t = open(f, encoding='utf-8', errors='replace').read()
    la = re.search(r'"latitude":\s*(-?[0-9.]+)', t); lo = re.search(r'"longitude":\s*(-?[0-9.]+)', t)
    if not (la and lo): continue
    lat, lon = float(la.group(1)), float(lo.group(1))
    if 49.05 <= lat <= 49.70 and -1.55 <= lon <= 0.10:
        print(f"{os.path.basename(f)[:-5]}\t{lat:.6f}\t{lon:.6f}")
EOF
echo "$D/atlantikwall-frame.tsv"
