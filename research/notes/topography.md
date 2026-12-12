# The ground of 6 June 1944, from the Cotentin to the Dives

Every claim is marked **[attested: source, page]** (written 1944–47),
**[modern: who]** (later work or today's data) or **[inferred]** (my reading).
Places are `[lon, lat]` (WGS84). Heights are metres above the French datum
NGF-IGN69 (mean sea level at Marseille; mean sea level on this coast is about
+0.3 to +0.4 m NGF), from the RGE ALTI grid of section 2 unless marked. Files named
here are under `research/downloads/` (`sh research/fetch.d/topography.sh`
fetches them again); `topography/…` is short for `downloads/topography/…`.
Texts fetched by other blocks are named with their folder (`utah/…`,
`omaha/…`, `day/…`, `sword/…`).

## Summary

**Solid:**
- **Elevation**: IGN's RGE ALTI (bare earth, mostly 1 m lidar, Licence
  Ouverte / Etalab 2.0) is read in one pass from the Géoplateforme WMS-R as raw
  floats. It is written as `topography/rgealti-22m.{json,bin}`, a lon/lat grid
  of 0.0003° × 0.0002° (about 22 m) over the whole `osm.sh` frame (−1.96 to
  0.4016, 48.88 to 49.84) in exactly the format `terrain.relief.elevation.grid`
  reads. GLO-30 stands 13–26 m too high in the woods (section 2), so use the
  IGN grid.
- **Ground nearest 1944**: IGN's orthophoto "1950–1965" is, over the whole
  view, the **1947** cover (missions of 11 June to 28 August 1947, from the
  WFS mosaic graph). It was fetched at 5.2 m a pixel (15 tiles,
  `topography/ortho1947/`). It shows every hedge, orchard, wood and village
  three years after the battle, and Caen's centre in ruins. Also fetched: the
  SCAN 50 historique (Type 1922 1:50,000 sheets, editions 1947 and 1956–59,
  `topography/scan50/`) and the Carte d'état-major (1820–66). **Vector** data
  that comes near 1944 exists only for woods: IGN's *BD CARTO État-major*
  woods (1825–66, 164 km² in the view against 269 km² of OSM woods today).
- **Inundations**: the sources give where, how wide and how deep (section 3).
  The ground below **3 m NGF** in the RGE ALTI grid traces the Douve, Merderet,
  Taute and lower Aure marshes and the strip behind Utah almost exactly; for
  the Dives use about 4 m.
- **Roads, railways, bridges, batteries, obstacles**: sections 5–7, from the
  1945–47 US Army booklets, Harrison (1951), Stacey (1960), Ellis (1962),
  Morison XI, the Admiralty's *Battle Summary 39* and Wikipedia.

**Uncertain:**
- The exact 1944 outline of each flood. The sources give widths ("one to two
  miles", "over a mile", "half a mile to two miles"), not maps; the 3 m
  threshold is my reading, checked against those widths and the 1947 photos.
- The extent of each village in 1944. No open source dates buildings well
  enough: INSEE's 200 m squares count dwellings built before 1945, but Caen's
  centre and parts of the beach towns were rebuilt after 1944, so the count is
  low where the 1944 town stood. The 1947 photo plus the SCAN 50
  is the better guide (section 4).
- Whether OSM's or IGN's woods of today stood in 1944. The état-major woods
  are 80 years too early and today's are larger. Check each wood against
  the 1947 photo.
- The coastline of 1944 at Utah (dune erosion and accretion since) and at
  the Orne mouth. Read it off the 1947 photo, and allow for the tide it was
  taken at.

**Not found:**
- No open, georeferenced copy of the 1944 GSGS 4250 (1:50,000) or GSGS 4347
  (1:25,000) sheets that can be fetched by script (section 4.4).
- No open vector of the 1944 inundations; the CMH maps and the 1944 "Benson"
  and "Bigot" sheets that show them are images.
- The Overpass API was down all day (2026-12-12), so OSM's own named WN and
  battery points could not be fetched; fetch.d step 7 tries again. The WN
  positions come from atlantikwall.co.uk instead (section 6).
- IGN's descriptive document for *BD CARTO État-major* (the nomenclature of
  theme `EM9.1`) is behind a browser check; `EM9.1` is read as woods from its
  fit to the forests on the map (section 4.3).

---

## 1. The frame and the files

The view of the brief: `[-1.47, 49.10]` to `[-0.09, 49.62]`, centre
`[-0.78, 49.36]`. The relief's frame in `osm.sh` (and `geometry.json`) is
wider: `[-1.96, 48.88]` to `[0.40, 49.84]`.

| File (under `downloads/topography/`) | What | Licence | Size |
|---|---|---|---|
| `rgealti-22m.json`, `.bin` | RGE ALTI, lon/lat grid, 7,872 × 4,800 float32, NaN at sea; north row first; ready for `terrain.relief.elevation.grid` | Etalab 2.0 ("Source : IGN") | 151 MB |
| `glo30/*.tif` | Copernicus GLO-30 tiles N49 W001 and W002, only for the comparison in section 2 (terrain.mjs fetches its own) | © DLR/Airbus, Copernicus | 38 MB |
| `ortho1947/r{0-2}c{0-4}.png`, `index.json` | 1947 aerial photos, grey, 4,000 × 4,000 px tiles of 0.288° × 0.186667°, plate carrée, over `[-1.50, 49.08]`–`[-0.06, 49.64]`; `index.json` gives each tile's bbox | Etalab 2.0 | 88 MB |
| `scan50/…` | SCAN 50 historique, same tiling, 256-colour palette | Etalab 2.0 | 133 MB |
| `etatmajor40-west.jpg`, `-east.jpg` | Carte d'état-major 1:40,000, `[-1.50, 49.08]`–`[-0.78, 49.64]` and `[-0.78, …]`–`[-0.06, …]`, 4,000 × 4,500 px each (about 13 m a pixel) | Etalab 2.0 | 6 MB |
| `graphe-ortho1950.json` | Mosaic graph of the 1950–65 photo: the mission and dates of each patch | Etalab 2.0 | 1.6 MB |
| `graphe-scan50.json` | Each SCAN 50 sheet with its edition year | Etalab 2.0 | 9 kB |
| `wfs/em-woods-*.json` | BD CARTO État-major woods (1825–66, partial updates to 1889), whole `osm.sh` frame | Etalab 2.0 | 4.5 MB |
| `wfs/filosofi-200m-*.json` | INSEE 200 m squares with `log_av45` (dwellings built before 1945), view only | Etalab 2.0 (INSEE) | 37 MB |
| `wfs/rail-0.json` | BD TOPO railway segments today (incl. `Non exploité`) | Etalab 2.0 | |
| `wfs/wet-bcae-*.json` | Wetlands and peat bogs of the CAP's BCAE 2 layer (2025) | Etalab 2.0 | |
| `emodnet-bathymetry-mean.tif` | EMODnet DTM, mean depth, 1/16′ (about 115 m), relative to LAT, `osm.sh` frame | CC BY 4.0 | 10 MB |
| `wp/*.wikitext` | Wikipedia: batteries, rocks, islands, the canal, railways, routes nationales | CC BY-SA | |
| `nominatim/*.json` | Nominatim lookups for bridges, capes, woods, places | ODbL | |
| `atlantikwall/`, `atlantikwall-frame.tsv` | Pages of atlantikwall.co.uk for every WN/StP in AOK 7 Normandy, and the positions of those in the frame | private site; positions only | |

The Géoplateforme allows about one request a second (`x-ratelimit-limit-second: 1`)
and drops HTTP/2 connections now and then: the block uses `--http1.1
--retry-all-errors` and checks the size of each tile.

---

## 2. Elevation

### 2.1 The candidates

| Model | Res. | What | Licence | How to get just the frame |
|---|---|---|---|---|
| **RGE ALTI** (IGN) | 1 m (lidar where flown; 5 m merged product) | **bare earth**, NGF-IGN69 | **Etalab 2.0** | WMS-R `https://data.geopf.fr/wms-r/wms?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=ELEVATION.ELEVATIONGRIDCOVERAGE.HIGHRES&STYLES=&CRS=EPSG:4326&BBOX=<s>,<w>,<n>,<e>&WIDTH=<≤5010>&HEIGHT=<≤5010>&FORMAT=image/x-bil;bits=32` gives little-endian float32, north row first, −99999 at sea. Used here. |
| BD ALTI 25 m (IGN) | 25 m | bare earth (older, partly from contours) | Etalab 2.0 | same service, layer `ELEVATION.ELEVATIONGRIDCOVERAGE`; not needed |
| RGE ALTI 1 m / 5 m by département | 1 m, 5 m | as above | Etalab 2.0 | 7z archives per département (D014 Calvados, D050 Manche) from `https://geoservices.ign.fr/rgealti` (Calvados 5 m about 1 GB unpacked); not needed, the WMS-R cuts the frame |
| LiDAR HD MNT (IGN) | 0.5 m | bare earth, newest | Etalab 2.0 | 1 km tiles; far finer than the map needs |
| Copernicus GLO-30 | 30 m | **surface** (woods, buildings in) | © DLR/Airbus, Copernicus licence | `tools/terrain.mjs` |

The WMS-R answers at any size up to 5,010 × 5,010 px, so a 22 m grid of the
whole frame is 18 requests. **[modern: IGN WMS-R GetCapabilities,
2026-12-12]**

### 2.2 GLO-30 against RGE ALTI

`GLO-30 − RGE ALTI` at single points (nearest cell of each; a 22 m RGE ALTI
cell against a 30 m GLO-30 cell, so ±1–2 m is noise) **[modern]**:

| Point | Where | GLO-30 | RGE ALTI | Diff |
|---|---|---|---|---|
| Forêt de Cerisy (wood) | `[-0.885, 49.185]` | 145.0 | 126.2 | **+18.8** |
| Bois du Molay (wood) | `[-0.919, 49.257]` | 76.2 | 62.7 | +13.5 |
| Bois de Bavent (wood) | `[-0.1923, 49.2100]` | 48.4 | 22.7 | **+25.7** |
| Château de Caen | `[-0.3627, 49.1865]` | 27.9 | 28.9 | −1.0 |
| Hérouville (post-war town) | `[-0.330, 49.200]` | 38.0 | 33.0 | +5.0 |
| Bayeux cathedral | `[-0.7037, 49.2756]` | 48.3 | 46.2 | +2.1 |
| Pointe du Hoc | `[-0.9894, 49.3979]` | 27.7 | 28.9 | −1.2 |
| Omaha plateau, St-Laurent | `[-0.874, 49.360]` | 44.7 | 45.6 | −0.9 |
| Longues battery | `[-0.6950, 49.3435]` | 72.5 | 74.3 | −1.8 |
| Merderet floor at La Fière | `[-1.362, 49.405]` | 0.6 | 1.5 | −0.9 |
| Douve marsh by Carentan | `[-1.262, 49.318]` | 3.4 | 2.6 | +0.8 |
| Utah back marsh | `[-1.200, 49.420]` | 1.2 | 2.2 | −0.9 |
| Dives marsh by Robehomme | `[-0.140, 49.230]` | 2.4 | 3.1 | −0.7 |

GLO-30 adds 13–26 m of trees in the woods; in the open and on the marshes the
two agree within a metre or two. On a coast where the battle turns on 2 m of
marsh and 30–50 m of bluff, **use the RGE ALTI grid**:

```yaml
relief:
  elevation:
    grid: research/downloads/topography/rgealti-22m
    source: "IGN RGE ALTI (bare-earth terrain model), Licence Ouverte Etalab 2.0"
```

Cells over the sea are NaN, so `terrain.mjs` takes GLO-30 there (0 m). The
intertidal flats of the Baie des Veys and the Orne mouth are in the RGE ALTI
grid down to about −1 to −3 m NGF (foreshore lidar); values below −30 m (no
data and a few spikes of −50 to −999 m on the shore) are NaN.

### 2.3 Heights that matter (RGE ALTI; top within the radius searched)

| Place | Top `[lon, lat]` | m | Sources say |
|---|---|---|---|
| Pointe du Hoc | `[-0.9875, 49.3953]` | 31.5 | "a sheer 117 feet" (35.7 m) **[modern: Morison XI, p. 125, `day/morison-xi.txt` l. 6685]** |
| Pointe de la Percée | `[-0.9362, 49.3907]` | 39.6 | cliffs "averaging 100 feet" Grandcamp–Percée **[attested: Omaha Beachhead (1945), p. 11, `omaha/omaha-beachhead-1945.txt` l. 1145]** |
| Omaha bluff above Dog Green | `[-0.9083, 49.3759]` | 45.4 | "Bluffs 100 to 170 feet" (30–52 m) **[attested: Omaha Beachhead, p. 13]** |
| Omaha bluff above Easy Red | `[-0.8588, 49.3597]` | 54.6 | same |
| Longues battery | `[-0.6962, 49.3431]` | 75.6 | |
| Port-en-Bessin, west cliff | `[-0.7688, 49.3467]` | 65.0 | |
| Arromanches, east cliff (St-Côme-de-Fresné) | `[-0.6089, 49.3383]` | 45.7 | |
| Mont Fleury | `[-0.5198, 49.3397]` | 34.6 | |
| Mont Cauvin (over the Aure) | `[-0.7823, 49.3251]` | 62.7 | "150 to 200 feet above the stream" **[attested: Omaha Beachhead, p. 16]** |
| Périers ridge (Sword) | `[-0.3209, 49.2579]` | 57.8 | |
| Bréville ridge | `[-0.2225, 49.2341]` | 62.6 | |
| Carpiquet plateau | `[-0.4607, 49.1781]` | 71.0 | |
| Saint-Côme-du-Mont spur | `[-1.2677, 49.3401]` | 32.1 | |
| Quinéville ridge | `[-1.3131, 49.5109]` | 53.7 | |
| Mont Canisy (Bénerville battery) | `[0.0412, 49.3389]` | 111.4 | (outside the view, 0.15° east) |
| Forêt de Cerisy, highest | `[-0.9044, 49.1645]` | 143.5 | "nearly 400 feet" **[attested: Omaha Beachhead, p. 16]** |

The Pointe du Hoc top in the lidar is 31.5 m, against Morison's 117 ft
(35.7 m). The battery's shell craters and the cliff falls since 1944 have
lowered the point; draw it from the grid **[inferred]**.

### 2.4 Modern works to leave out of the relief (`relief.exclude`)

None of these stood on 6 June 1944 **[modern: Wikipedia, IGN; inferred where
marked]**:

- **The N13 dual carriageway** Caen–Bayeux–Isigny–Carentan–Sainte-Mère-Église
  (voie express, motorway standard Bayeux–Carentan): cuttings, embankments,
  interchanges, and the new crossings of the Aure at Isigny and of the Vire
  and Taute at Les Veys–Carentan (the canal bridge at Carentan) **[modern:
  wp-fr Route nationale 13, `wp/wp-fr-Route_nationale_13_France.wikitext`
  l. 146–180]**. The 1944 road is section 5.
- **The A13** east of Caen and the **A813** link at Frénouville (2012);
  the **Caen ring road** (*boulevard périphérique*, today's N814) with its
  embankments and interchanges, and the **Calix viaduct** over the canal and
  the Orne **[modern: wp-fr Route nationale 814 and Canal de Caen à la mer]**.
- **The port of Caen and the canal**: the canal (1857) and the Ouistreham
  locks (1857, the second lock 1903) existed. The *Nouveau Bassin* (1922)
  existed too. After the war: the steel quay (1951), the industrial zone
  (1959) and the Blainville quays (early 1970s). Also the Calix and
  Hérouville basins as widened, the cross-Channel ferry terminal at Ouistreham
  (1986, 1992) and its car-ferry outer harbour **[modern: wp-fr Canal de Caen
  à la mer, l. 85, 121–148]**. Check each basin's outline against
  the 1947 photo, which shows the canal and the old Ouistreham avant-port
  without the ferry works.
- **Mulberry B** (Arromanches) and **Mulberry A** (Saint-Laurent): begun
  after D-Day; not there on the 6th **[modern: `day/wp-en-mulberry.wikitext`]**.
  Their caissons are not in the land grid but do show in the
  bathymetry and the coastline layers of today.
- **Port-en-Bessin**: the two jetties and the outer harbour stood in 1944.
  The inner basins were reworked later **[inferred]**. Grandcamp, Courseulles
  and Carentan have post-war marinas (Courseulles' wet basin and Carentan's
  port basin): fill them from the 1947 photo **[inferred]**.
- **Quarries and spoil**: the Caen stone quarries in the city's south and west
  (Carrières on the SCAN 50 west of Caen), the Colombelles steelworks (SMN,
  founded 1912, in 1944 already a large works, demolished after 1993) and its
  slag heaps; the Littry coal-mine spoil **[inferred]**. OSM `landuse=quarry|landfill|industrial`
  is in `osm/roads.json`.
- **Caen's sprawl**: Hérouville-Saint-Clair (a new town from 1961; 1 % of
  its dwellings are from before 1945, `wfs/filosofi-200m-*`), the
  ZUP of the Grâce-de-Dieu and Chemin-Vert, Mondeville 2, the Carpiquet
  airport's extensions **[modern: INSEE squares; inferred]**. Raise nothing
  from buildings: the RGE ALTI is bare earth, so only cut-and-fill shows.
- **Airfields of 1944–45**: the Allied advanced landing grounds (A-1 Saint-Pierre-du-Mont, A-6 Beuzeville, B-… at Bazenville, Sommervieu…) are later than 6 June, and some show in the 1947 photo as pale strips. They are not relief.

### 2.5 The coastline in 1944 against today

- **Utah**: "a masonry sea wall … from 4 to 8 feet high"; behind it "sand
  dunes, from 10 to 20 feet high, extend inland from 150 to 1,000 yards"
  **[attested: Utah Beach to Cherbourg (1947), p. 4]**. The RGE ALTI dune
  crest behind the beach is 4–5 m NGF, the back marsh 2.2–2.8 m (profiles
  in 3.2). The beach has moved since (erosion at La Madeleine and the
  Dunes de Varreville, accretion to the south). Today's coastline in
  `osm/coast.json` will be within about 50 m of 1944 there; check it
  against the 1947 photo **[inferred]**.
- **The Baie des Veys** (Vire and Douve mouths): the polders round Brévands
  and Les Veys and the Carentan canal to the bay were there by 1944
  **[inferred; check against the 1947 photo]**. The flats east of
  Le Grand Vey were "exposed at low tide" **[attested: Omaha Beachhead, p. 11]**.
- **The Orne mouth**: the canal's dike and the Ouistreham jetties of 1857, the
  Pointe du Siège dune spit, the Merville sand flats "which extended a mile
  out to sea" **[modern: Morison XI, p. 185, `day/morison-xi.txt` l. 9479]**. The 1947
  photo (`ortho1947/r1c4.png`) shows the estuary with the sands, the spit
  and no ferry port.
- **Omaha**: a shingle bank, the beach flat with "patches of marsh and high
  grass" and a promenade road from D-1 to D-3 **[attested: Omaha Beachhead,
  pp. 12–13]**. The cliffs from Pointe de la Percée to Grandcamp and east of
  Omaha retreat about 10–20 cm a year (chalk and marl) **[inferred]**: negligible at
  the map's scale, except at the Pointe du Hoc tip, which has lost large blocks.

---

## 3. Water and wet ground

### 3.1 What the sources say

**Behind Utah.** "A belt of low-lying meadow land, from the mouth of the Douve
to Quinéville, had been subjected to shallow flooding … created by the
obstruction of several stream exits about fifty yards to the rear of the
beach, resulting in the flooding or complete saturation of the soil for a
width of one to two miles. Travel in this area was restricted to a few
causeways which cleared the inundations by approximately one foot"
**[attested: Utah Beach to Cherbourg, p. 3]**. Harrison: "about two miles
wide and extended from the Bancs du Grand Vey to Quinéville", four causeway
exits from the assault beach **[modern: Harrison, Cross-Channel Attack,
p. 182, `omaha/harrison-cross-channel.txt` l. 17921–17930]**. Ellis: "a
further wide extent of meadow land below sea level, normally drained by
dykes but now flooded. At four widely-separated points there were banked-up
roads" **[modern: Ellis, Victory in the West I, p. 187–188, `day/ellis-vol1.txt`
l. 12716–12737]**. **Depth**: men of the 22nd and 12th Infantry waded "two
miles through the inundations … The water was generally only waist-deep, but
the area was full of ditches and holes, and men frequently dropped into
water over their heads" **[attested: Utah Beach to Cherbourg, p. 51]**. A lock
"north of Grand Vey" (by Pouppeville) "in part controlled the inundations"
**[attested: same, p. 53]**.

**The Douve and the Merderet.** The La Barquette lock, "due north of Carentan,
controls the water level of the Douve River to the west as far as the
confluence of the Merderet … through opening and closing the lock according to
the tide level, the valleys of the Douve and Merderet can be turned into a
shallow lake as far north as le Ham and as far west as St. Sauveur-le Vicomte.
East of the lock the tide flow is kept in the river channel by flood banks
from six to eight feet high" **[attested: Utah Beach to Cherbourg, p. 25]**.
The footnote: "the tactical value of the lock was exaggerated. The flooding was
usually slight and erratic" **[attested: same, ch. 2 note 2]**. Harrison:
the Germans had obstructed the lock to back up the river ("partial
obstruction of the lock would permit controlled flooding … The latter kind of
inundation had been effected by the Germans before D Day") **[modern:
Harrison, pp. 286–287]**. On the Merderet the photos "did not reveal the wide
flood areas … Grass had grown out of the water so thickly that from above this
shallow lake looked like a prairie. Paratroops … found themselves in water
several feet deep" **[attested: Utah Beach to Cherbourg, p. 37]**. The
whole base of the Cotentin: "swamplands, traversed by only three main roads,
draw an easily defended moat across about five-sixths of the peninsula"
**[modern: Harrison, p. 182]**; Utah Beach to Cherbourg names the "water meadows
and undrained swampland of the Prairies Marécageuses to the south" and the
routes "through Carentan and Pont l'Abbé" **[attested: p. 3]**.

**The Aure.** "West of Trévières the valley plain had been flooded to form a
barrier over a mile wide. Above Trévières the Aure was fordable by infantry"
**[attested: Omaha Beachhead, p. 16]**. The flooding "had
nearly made a peninsula, 10 miles long and 5 miles wide" of the tableland
from Formigny–Trévières west to the Vire estuary **[attested: same, p. 16]**. On 7–8 June the 115th Infantry found "the river flats were
flooded to a width of half a mile to two miles. Although nowhere deep under
water they were marshy and crisscrossed by drainage ditches" **[modern:
Harrison, p. 367]**. Harrison: the Aure "between Trévières
and Isigny runs through a broad, flat, marshy valley which can be flooded by
damming the river" **[modern: Harrison, p. 181]**.

**The Dives and the Divette.** 6th Airborne sticks fell "in flooded ground on
either side of the Dives, more than two miles away" and equipment "was lost
among flooded dykes near the river" **[modern: Ellis I, p. 153, l. 10289–10297]**.
The Robehomme party "had to take to the flooded fields carrying the explosive
on their backs"; at Varaville Captain Smith's troop "was scattered largely over
the flooded area to the east" **[attested: 6th Airborne Division Engineers'
report, `sword/pa-rep6thDivEngineers.htm`]**; two platoons of B Company, 1st
Canadian Parachute Battalion, "had landed in the flooded areas, two miles
from the drop zone" **[modern: pegasusarchive, `sword/pa-depth_dives.htm`]**.
No source found gives a depth for the Dives floods; paratroopers drowned
there, so in the ditches it was over a man's head **[inferred]**.

**The Seulles behind Mike sector (Juno).** West of Courseulles, behind dunes
"twelve to fifteen feet high, then two to four hundred yards of low-lying land
which had been flooded by the damming and heavy cratering of a stream"
**[modern: Ellis I, p. 181–182, l. 12365–12372]**; "a line of low sand-dunes,
and beyond it a flooded area" **[modern: Stacey, p. 106, `day/stacey-victory-campaign-1960.txt`
l. 7133]**. So: **yes, a small flood behind Mike Red/Green**, a few hundred
metres wide, not the Seulles valley as a whole.

**Not flooded as a barrier (no source found)**: the Orne valley below Caen (the
river and canal run in a narrow floor at 1.5–5 m; Pegasus and Horsa bridges
crossed dry), the Seulles upstream of Courseulles, the Mue.

### 3.2 How the ground lies (RGE ALTI profiles)

Values every 1/24 of the line, west to east or north to south **[modern]**:

| Transect | Floor (m) | Banks (m) |
|---|---|---|
| Utah, Sainte-Marie-du-Mont `[-1.235, 49.385]` → beach `[-1.180, 49.405]` | 1.8–3.1 | 32–36 inland, dune 5.0 |
| Utah, lat 49.42 | 2.2–2.6 (3.5 km wide) | 13–25 W, dune 4.1–4.6 |
| Utah, lat 49.45 | 2.2–2.9 (3 km) | 17–27 W |
| Merderet at La Fière `[-1.375, 49.4035]` → `[-1.345, 49.4065]` | 1.6–2.1 (about 800 m) | 6–7 W (Cauquigny), 18–21 E |
| Merderet at Chef-du-Pont | 1.1–1.5 (about 800 m) | 9–11 |
| Douve, Saint-Côme-du-Mont → Carentan (the N13 causeway) | 1.8–2.8 (2.5 km) | 26 N, 25 S |
| Douve by Pont-l'Abbé (lon −1.42) | 1.4–1.9 | 18–27 |
| Aure, lon −0.97 (Colombières–Canchy) | 1.5–2.1 (about 1.5 km) | 36–40 N, 20–38 S |
| Aure at Isigny (lon −1.06) | 0.9–1.9 | |
| Aure by Trévières (lon −0.905) | 3.6–4.3 (narrow) | 55 N |
| Dives, lat 49.23 (Robehomme) | 2.7–3.8 (two arms of 1.5–3 km) | 30–38 W (Bavent ridge) |
| Dives, lat 49.19 (Troarn–Bures) | 2.6–3.3 | 31–40 W |
| Seulles behind Courseulles, lat 49.33 | 4.0–4.9 | |
| Orne and canal, lat 49.24 | 1.4–5.2 (about 500 m) | 20–30 |

Areas below a threshold in boxes round each marsh (cell 22 m) **[modern]**:

| Box | < 2.5 m | < 3 m | < 3.5 m | < 4 m | < 5 m |
|---|---|---|---|---|---|
| Utah back marsh `[-1.27, 49.36, -1.16, 49.52]` | | 32.5 km² | 38.1 | 41.8 | |
| Douve, Merderet, Taute `[-1.50, 49.25, -1.20, 49.46]` | 96.0 | 123.2 | | 141.1 | |
| Lower Aure `[-1.12, 49.27, -0.85, 49.34]` | | 28.2 | | 32.7 | |
| Dives `[-0.20, 49.13, -0.04, 49.30]` | | 29.4 | | 62.1 | 77.9 |
| Seulles mouth `[-0.48, 49.31, -0.43, 49.34]` | | | | 2.6 | 3.6 |

A < 3 m mask (and 3–4 m for the margin) drawn from the grid over the view
shows the Utah strip from the
Douve mouth to Quinéville, the Merderet up past La Fière to Le Ham, the Douve
west past Pont-l'Abbé, the Taute and the Prairies Marécageuses round Carentan,
and the lower Aure from Isigny to just short of Trévières. Their widths fit
the sources: Utah 2.5–3.5 km ("one to two miles"), the Aure about 1.5 km
("over a mile", "half a mile to two miles"), the Merderet about 800 m.
The Dives needs 4 m: the floor rises inland to 3–3.8 m **[inferred]**.

### 3.3 How to draw the floods (proposal) [inferred]

1. Cut the RGE ALTI grid at **3.0 m NGF** for the Cotentin marshes, the
   Utah strip and the lower Aure, and at **4.0 m** for the Dives (with the
   Divette), within hand-drawn boxes round each valley. Use 2.5 m for "water"
   and 2.5–3.0 m (3–4 m on the Dives) for "flooded meadow / reeds" if the map
   wants two shades.
2. Keep only the pieces joined to the river (drop isolated hollows), and stop
   the Aure flood at Trévières (`[-0.905, 49.31]`; "above Trévières … fordable")
   and the Utah flood at the dunes (cells east of the dune crest, which the
   1947 photo shows).
3. Cut the causeways out of the flood: the Utah exits 1–4, La Fière, Chef-du-Pont,
   the N13 at Carentan, the Pont-l'Abbé road, the Isigny road, the Dives roads
   at Troarn, Bures, Robehomme, Varaville. Their road lines from OSM, 30 m wide.
4. Compare with OSM `natural=wetland` (in `osm/coast.json`) and BCAE 2
   (`wfs/wet-bcae-*.json`): these are today's wet meadows, smaller than the
   1944 floods, but they give the valley outlines at 10 m.
5. The CMH maps of *Utah Beach to Cherbourg* (Map No. 1 and the maps of the
   airborne drops) and Harrison's maps (Map XIV "VII Corps") show the
   "inundated areas" hatched. They are scans at 1:100,000 or smaller: fit one
   (e.g. from the HyperWar or CMH online editions) only to check the cut, not
   to trace it.

### 3.4 Rivers and canals of 1944

- **Vire**: from Saint-Lô north to the Baie des Veys, tidal below the Porribet
  lock; the Vire–Taute canal; joined by the **Aure** at Isigny **[modern: OSM;
  attested: Harrison p. 181]**.
- **Aure**: "flows out of the Bocage to Bayeux and then turns west to parallel
  the coast line to Isigny" **[modern: Harrison, p. 181]**; at Maisons it
  sinks in the *fosses du Soucy* (the Aure Inférieure's swallow-holes) and
  the Drôme joins; a short branch reaches the sea at Port-en-Bessin
  **[inferred from the map; check]**.
- **Douve** with the **Merderet** (north) and the **Taute** (south, through the
  Prairies Marécageuses), meeting at Carentan; the Carentan canal to the bay;
  the La Barquette lock on the Douve north of Carentan. The Douve was
  navigable by barges up to Saint-Sauveur-le-Vicomte **[modern: Harrison,
  p. 286]**.
- **Seulles** (through Creully and Courseulles), the **Mue** (west of Caen,
  into the Seulles at Reviers) **[modern: OSM]**.
- **Orne** and the **canal de Caen à la mer** (14 km, opened 1857, finished 1860;
  swing bridges at Calix, Colombelles, Blainville and Bénouville from 1852;
  the second Ouistreham lock 1903) **[modern: wp-fr Canal de Caen à la mer,
  l. 85, 119–131]**. In 1944 the canal ran beside the Orne from the Bassin
  Saint-Pierre to the Ouistreham locks; the rivers' old beds at Bénouville and
  Tournebourse served as reservoirs **[modern: same, l. 121]**.
- **Dives** (with the **Divette** from the west near Varaville and the
  canalised branches through the marsh), out at Dives-sur-Mer / Cabourg.
- **Draw from OSM** (`osm/coast.json`: `waterway=river|canal`, named streams),
  which follows today's beds; the rivers have not moved, except in Caen
  (the Odon and the "Noë" arm covered over in the 19th–20th centuries)
  **[inferred]**.

### 3.5 Bridges and locks that mattered

Positions from Nominatim/OSM (today's structures; the 1944 ones stood on the
same crossings unless said) **[modern: `topography/nominatim/`]**:

| Crossing | Position | Note |
|---|---|---|
| Bénouville bridge ("Pegasus"), canal | `[-0.2741, 49.2424]` | Scherzer bascule bridge of 1935 (28.4 m span), replaced in 1994 by a longer one (45.7 m) on the same crossing; the 1935 bridge is kept nearby; WN 13 guarded it **[modern: wp-fr Pegasus Bridge, l. 25, 54, 87–91]** |
| Ranville bridge ("Horsa"), Orne | `[-0.2668, 49.2403]` | 1944 bridge replaced since **[inferred]** |
| La Fière causeway and bridge, Merderet | hamlet `[-1.3644, 49.4005]` (utah notes' lookup); causeway from about `[-1.362, 49.404]` to Cauquigny `[-1.3709, 49.4032]` | the causeway is the only dry line across 800 m of marsh (3.2) |
| Chef-du-Pont causeway, Merderet | village `[-1.3415, 49.3850]`; causeway west across the floor at about lat 49.384 | |
| La Barquette lock, Douve | hamlet `[-1.2451, 49.3267]` (utah notes' lookup); the lock is on the Douve just north of Carentan | position of the lock itself to read off OSM (`lock=yes` in `osm/coast.json`) |
| Lock north of Le Grand Vey (Pouppeville) | Le Grand Vey `[-1.1777, 49.3679]` | "in part controlled the inundations" behind Utah **[attested: Utah Beach to Cherbourg, p. 53]** |
| Carentan causeway (N13), Douve bridges | between Saint-Côme-du-Mont `[-1.27, 49.335]` and Carentan `[-1.2523, 49.2948]` | 2d Bn 506th's objective "the Douve River bridges on the main road from St. Côme-du-Mont to Carentan" **[attested: Utah Beach to Cherbourg, p. 25]** |
| Le Port (Brévands), Douve | `[-1.1941, 49.3353]` | footbridges near the Douve mouth (101st) |
| Troarn bridge, Dives | Troarn `[-0.1821, 49.1819]`; bridge east of the town on the road to Saint-Samson | blown by Roseveare's party **[modern: Ellis I, p. 152; sword notes]** |
| Bures bridges (two), Dives | Bures-sur-Dives `[-0.1738, 49.1989]` | **[modern: Ellis I, p. 152]** |
| Robehomme bridge, Dives | Robehomme `[-0.1554, 49.2300]` | "destroyed the steel span with a clean cut, using 30lb of plastic" **[attested: 6th Abn Div Engineers' report]** |
| Varaville bridge, Divette | Varaville `[-0.1583, 49.2534]` | blown by 1st Canadian Para Bn and 3rd Para Sqn RE **[modern: Ellis I, p. 153]** |
| Ouistreham locks | `[-0.2486, 49.2794]` | the sea locks of 1857 and 1903 |

The exact bridge points should be taken from the OSM ways where a road crosses
the river (`osm/roads.json` × `osm/coast.json`), not from these village centres.

---

## 4. Land cover

### 4.1 Bocage and open plain

- **Bocage** (small fields, earth banks with hedges and trees, sunken lanes,
  orchards): the whole Cotentin base, the Bessin south and west of Bayeux, and
  the Aure "peninsula", "cut up in the typical Norman pattern of orchards,
  hedgerow-enclosed meadows, and patches of trees. Only along the coast
  between Vierville-sur-Mer and St. Laurent is the country relatively open"
  **[modern: Harrison, p. 181]**; behind Omaha "observation in the whole
  area is severely limited by the numerous hedgerows, orchards, and patches of
  trees", but near E-1 "the fields toward St-Laurent have unusually few
  hedgerows" **[attested: Omaha Beachhead, pp. 13–15]**.
- **Open plain**: the *campagne de Caen*, the limestone plain from the
  Seulles to the Dives and south of Caen to Falaise: big open arable fields,
  few hedges, stone villages. The 1947 photo shows it at once: long strips
  without hedges between Courseulles, Douvres, Caen and Ouistreham, and fine
  hedged mosaics west of the Seulles and in the Cotentin (`ortho1947/r1c3.png`
  against `r1c1.png`) **[modern: IGN 1947 photo; inferred]**.
- **The edge**: the boundary runs roughly along the Seulles: east of it open
  plain (with the Bessin's last hedges round Creully), west of it bocage.
  Between the Orne and the Dives the Bavent ridge is wooded and the
  Dives valley is marsh **[inferred from the 1947 photo]**.
- **Today's hedges** (BD TOPO `haie`, 352,197 segments in the view) are
  fewer than in 1944: the *remembrement* of the 1950s–70s removed many,
  more in the plain than in the marsh-edge bocage **[inferred]**. Not
  downloaded; for a hedge-density layer use the 1947 photo.

### 4.2 Woods

The woods of the view, today and in the 1820–66 survey **[modern: rasterised at
45 m, `wfs/em-woods-*.json` against OSM `landuse=forest|natural=wood` in
`osm/woods.json`]**: état-major woods 164 km²; OSM woods 269 km²; both 93 km²;
état-major only 71 km²; OSM only 176 km². So two-thirds of today's woods
were not woods around 1850, and 40 % of the woods of 1850 have gone.
Many of today's extra woods are poplar plantations in the marshes and
on old pasture **[inferred]**. The 1944 state lies between; **read each
wood off the 1947 photo** (woods show as dark, rough texture; orchards as
regular dots; hedges as dark lines).

Named woods (positions from Nominatim/OSM):
- **Forêt de Cerisy**: south of the view (top 143.5 m at `[-0.9044, 49.1645]`);
  "12 miles south of the coast and nearly 400 feet above sea level … cover for
  assembly of enemy forces" **[attested: Omaha Beachhead, p. 16]**.
- **Bois du Molay** `[-0.919, 49.257]` (west of Bayeux, by Le Molay-Littry).
- **Bois de Bavent** `[-0.1923, 49.2100]`, on the ridge between the Orne and the
  Dives, with the **Bois de Bures**, the **Bois du Mesnil**, and the
  **Bois de Saint-Côme** by Bréville; the 6th Airborne's eastern flank
  **[modern: Nominatim; sword notes]**.
- **Bois de Limors**, **Bois de Baugy** and the copses round Cerisy and Balleroy
  (south of Bayeux) **[modern: OSM]**.
- In the Cotentin, small woods only; trees are in the hedges.

### 4.3 Open data nearest 1944

| Source | Date | Raster/vector | Licence | URL / layer | Use |
|---|---|---|---|---|---|
| **IGN orthophotos "1950–1965"** | **June–August 1947** over the view (missions `1947_F 1211-1311`, `F 1212-1312`, `F 1213-1313`, `F 1110-1310`, `F 1411-1612`, `F 1613-1413`, all 1:25,000) | raster, grey, ~0.5–1 m native | Etalab 2.0 | WMS-R layer `ORTHOIMAGERY.ORTHOPHOTOS.1950-1965` (PNG only; JPEG refused for its 4 bands); WMTS the same name | **The best fit for 1944**: hedges, orchards, woods, villages, roads, railways. Fetched at 5.2 m |
| IGN mosaic graph of the above | — | vector | Etalab 2.0 | WFS `ORTHOIMAGERY.ORTHOPHOTOS.1950-1965.GRAPHE-MOSAIQUAGE:graphe` | gives the date of each patch (`graphe-ortho1950.json`) |
| IGN single historic photos ("Remonter le temps") | 1944–47 missions, some 1944 RAF/USAAF? | raster, not orthorectified | Etalab 2.0 | `https://remonterletemps.ign.fr`, photo index by WFS of the same service | if a June 1944 frame is needed (not fetched) |
| **SCAN 50 historique** (Type 1922 maps) | sheets of 1947 (1211, 1212, 1411, 1512) and 1956–59 (the rest) | raster | Etalab 2.0 | WMS-R `GEOGRAPHICALGRIDSYSTEMS.MAPS.SCAN50.1950`; sheet years from WFS `GEOGRAPHICALGRIDSYSTEMS.MAPS.SCAN50.1950.GRAPHE:ta_france_cartes_50k_1950_date_wm` | roads by class, railways (incl. narrow gauge), named woods, hamlets, contours (10 m), marsh symbols. The 1947 editions are prewar surveys revised; the 1957 ones (e.g. 1612 Caen east) may show postwar works |
| **Carte d'état-major** 1:40,000 | 1820–66 | raster, coloured: green meadows, white arable, woods, marsh | Etalab 2.0 | WMS-R `GEOGRAPHICALGRIDSYSTEMS.ETATMAJOR40` | the field pattern before the railway; meadows (= bocage pasture and wet meadows) vs ploughland. 80 years early |
| **BD CARTO État-major** | 1825–66 (+ updates to 1889) | **vector** | Etalab 2.0 | WFS `BDCARTO_ETAT-MAJOR.NIVEAU4:c_1_1_ocs_ancien` | only woods in this frame (theme `EM9.1`, plus two `EM9.1EM8.1`). Its roads, railways, rivers and buildings layers have no features here (not yet produced for Calvados/Manche) |
| GSGS 4250 / 4347 (War Office, 1943–44) | 1944 | raster (scans) | Crown copyright expired (published > 50 years ago) | see 4.4 | the battle maps themselves |
| OSM `landuse=orchard` | today | vector | ODbL | `osm/woods.json` | orchards today; many 1944 orchards are gone |

**No vector land cover of 1944 exists openly.** For a classification of woods
and built-up areas, the **1947 photo** is the raster to use, at 5.2 m (fetched)
or finer (the WMS-R answers to 1:1,066 scale; at 1 m the view is 100,000 ×
58,000 px, so fetch only the areas needed) **[inferred]**. Grey-level
classification is hard (crops and woods can look alike): texture (local
variance) separates woods and orchards from fields. The SCAN 50's woods are
printed in a single green tint and can be pulled out by colour
(`scan50` palette PNGs), but sheets 1956–59 are 12–15 years late.

### 4.4 The 1944 military maps

- **GSGS 4250** (1:50,000, "France" series) and **GSGS 4347** (1:25,000) sheets
  for Normandy are held, scanned, by the **McMaster University Library**
  (Lloyd Reeds Map Collection, "WWII topographic maps", France 1:25,000 and
  1:50,000; scans downloadable, most not georeferenced; licence CC BY-NC
  for many), the **Library of Congress** (some GSGS sheets), the **National
  Library of Scotland** (GSGS 4250 is viewable as a georeferenced layer in
  its viewer; tiles behind their own terms) and Western Michigan University's
  D-Day collection **[modern: from memory of the collections; not checked
  today]**. None of them could be fetched as an open, georeferenced raster by
  script in this session. The 1947 IGN photo and the SCAN 50 cover the same
  ground with an open licence.

### 4.5 Dunes, beaches, cliffs

- **Dunes**: Utah (4–5 m NGF, "10 to 20 feet high … 150 to 1,000 yards"
  **[attested: Utah Beach to Cherbourg, p. 4]**), behind Gold (La Rivière–Le
  Hamel) and Juno (Courseulles west: "sand dunes about 10 feet high"
  **[modern: Stacey, p. 76]**), Sword (Lion–Ouistreham: villas on low
  dunes), Merville–Franceville and the Orne spit.
- **Cliffs**: Grandcamp to Pointe de la Percée (about 30 m, "averaging 100
  feet"), Pointe du Hoc (31.5 m today), Omaha's bluffs (30–55 m, set back
  behind the beach flat), Port-en-Bessin to Arromanches ("high rocky cliffs
  similar to those around Pointe du Hoc extend about four miles east of
  Port-en-Bessin" **[modern: Morison XI, p. 180]**: Longues 60–75 m, St-Côme-de-Fresné
  45 m), Mont Fleury and Ver (low cliffs, 20–35 m), and "low cliffs" west of Sword at
  Lion and Luc **[modern: Morison XI, p. 185]**. OSM `natural=cliff` is
  in `osm/coast.json`.
- **Beaches**: Utah "a smooth beach with a shallow gradient and compact grey
  sand" **[attested: Utah Beach to Cherbourg, p. 4]**; Juno west of Courseulles
  "half a mile wide at low water" **[modern: Stacey, p. 76]**.

---

## 5. Towns and villages, roads and railways

### 5.1 Built-up areas in 1944

Open sources that date buildings **[modern]**:

| Source | Date field | Open? | Useful? |
|---|---|---|---|
| **INSEE Filosofi 200 m squares** | `log_av45` dwellings built before 1945 (and 1945–70, 1970–90, after 1990) | yes, Etalab 2.0; WFS `INSEE.FILOSOFI.INDICATORS:carreaux_200m` | **fetched** (23,089 squares in the view, `wfs/filosofi-200m-*.json`); squares with fewer than 11 households are not published, so hamlets and farms are missing |
| **BDNB** (CSTB) | `annee_construction` per building group (from the *fichiers fonciers*) | yes (Etalab 2.0), API `https://api.bdnb.io/v1/bdnb/donnees/batiment_groupe_ffo_bat?code_departement_insee=eq.14&annee_construction=lt.1945` (positions in `batiment_groupe.geom_groupe_pos_wgs84`, joined by `batiment_groupe_id`) | 88,910 groups before 1945 in Calvados and 98,626 in Manche; not fetched (two joined tables of 400k+ rows; the years of old buildings are often rounded) |
| BD TOPO `batiment` | `date_d_apparition` | yes | empty for nearly all buildings: no use |
| Cadastre (Etalab) | no date | yes | no use for dates |
| OSM `start_date` | rare | ODbL | no use |

In the INSEE squares, the share of dwellings from before 1945 by commune
(today's communes) **[modern: INSEE squares, my sums]**: Caen 14 %
(6,645 of 46,751), Hérouville 1 %, Bayeux 23 %, Ouistreham 20 %, Courseulles
14 %, Port-en-Bessin 18 %, Bernières 28 %, Carentan-les-Marais 25 %, Isigny
42 %, Sainte-Mère-Église 36 %, Arromanches 34 %. **Caen's centre has
`log_av45` = 0 in its squares**: it was destroyed in June–July 1944 and rebuilt
1947–62. So the INSEE squares show the *surviving* old fabric (villages,
Bayeux, the Vaugueux and Saint-Pierre quarters…), not the 1944 extent
**[inferred]**.

**Proposal** **[inferred]**: draw each town's 1944 outline from the 1947
photo (Caen's ruins show its 1944 extent better than any map) and the
SCAN 50 sheet of 1947 where it exists (1411 Isigny–Omaha, 1512 Bayeux–Caen
west, 1211/1212 Cotentin). Use INSEE `log_av45 > 0` squares only as a check
on villages.

Rough sizes in 1944: Caen about 60,000 inhabitants (the brief's figure; the
prewar censuses give about 60,000 **[modern; not checked here]**), Bayeux,
Carentan and Isigny small towns of a few thousand, Sainte-Mère-Église a large
village **[inferred]**. Saint-Lô `[-1.0909, 49.1158]` is just south of the view's
south edge (49.10 is the edge; the town lies at 49.11–49.12, so its
north end is in it).

**Villages and churches**: every commune's centre of today stood in 1944,
with its church; most of the parish churches are medieval **[inferred]**. The
church positions are in `osm/places.json` (`amenity=place_of_worship`,
`building=church`). Hamlets: the SCAN 50 names them.

### 5.2 Roads of 1944

| 1944 | Route | Today | Source |
|---|---|---|---|
| **RN 13** | Paris – Lisieux – Caen – Bretteville-l'Orgueilleuse – Bayeux – Tour-en-Bessin – Mosles – La Cambe – Osmanville – Isigny – Les Veys – Carentan – (Douve causeway) – Saint-Côme-du-Mont – Blosville – Sainte-Mère-Église – Montebourg – Valognes – Cherbourg | **D613** in Calvados (from 2006); in the Manche the old road through Carentan, Saint-Côme and Sainte-Mère-Église (today D974 and local roads; the N13 dual carriageway bypasses them) | wp-fr Route nationale 13, l. 103–180 **[modern]**; through Sainte-Mère-Église and on the Carentan causeway in 1944 **[attested: Utah Beach to Cherbourg, pp. 25, 37]** |
| **RN 814** (before the war) | Bayeux – Sommervieu – Villiers-le-Sec – Banville – Graye – **Courseulles – Saint-Aubin – Langrune – Luc – Lion – Hermanville – Colleville – Ouistreham – Bénouville – Pegasus Bridge – Ranville bridge – Sallenelles – Merville – Cabourg** | D514 | wp-fr Route nationale 814, l. 40–60 **[modern]**. The coast road **west of Courseulles** (Arromanches – Port-en-Bessin – Vierville – Grandcamp – Osmanville) became RN 814 only **after** the war; in 1944 it was local roads (the "coastal highway" of Omaha Beachhead) |
| **RN 815** | Caen – Troarn – Dozulé – Pont-l'Évêque (to Saint-Maclou) | N175 then D675 | wp-fr Route nationale 815 **[modern]** |
| **RN 813** | Caen – Cabourg – Honfleur (by the coast) | D513 | wp-fr Route nationale 814 (infobox, "D 513 à Cabourg") **[modern]** |
| **RN 175** | Caen – Villers-Bocage – Villedieu | D675 / D175 | wp-fr Route nationale 175 **[modern]** |
| **RN 158** | Caen – Falaise (south of the view) | N158 | (not checked) |
| **RN 162** | Caen – Thury-Harcourt – Mayenne | D562 | wp-fr Route nationale 162 **[modern]** |
| **RN 174** | Carentan – Saint-Lô – Vire (south of the view) | N174 / D974 | wp-fr Route nationale 174 **[modern]** |

RN 812 was Vire – Condé-sur-Noireau and RN 811 Granville – Saint-Désir: both
outside the view **[modern: wp-fr]**. The D-numbers of 1944 (*chemins de grande
communication*) differ from today's and are not needed **[inferred]**. Draw
the 1944 network from OSM (`osm/roads.json`) minus the N13 dual carriageway,
the A13, the périphérique and other post-war roads, checked against the
SCAN 50 of 1947 and the 1947 photo.

### 5.3 Railways of 1944

| Line | 1944 | Today | Source |
|---|---|---|---|
| **Paris – Caen – Bayeux – Lison – Carentan – Cherbourg** (Mantes–Cherbourg) | open, double track | open | **[modern: wp-fr Ligne de Caen à la mer, l. 130 ("double voie de Cherbourg")]** |
| **Lison – Saint-Lô** (to Lamballe) | open | open | wp-fr Ligne de Lison à Lamballe |
| **Caen – Vire** | open | open | wp-fr Ligne de Caen à Vire |
| **Caen – Mézidon** (to Le Mans / Paris) and **Caen – Flers** | open | open | (Caen à la mer article, "double voie de Flers") |
| **Caen à la mer** (standard gauge): Caen Saint-Martin – Saint-Julien – Douvres-la-Délivrande – **Luc-sur-Mer – Saint-Aubin – Courseulles** (with the sugar-works siding at Courseulles) | open (Courriers Normands from 1937; trains all year again from 1939; used by the Germans to haul Atlantic Wall material) | closed 1950, removed 1952; the Caen section is now a boulevard | wp-fr Ligne de Caen à la mer, l. 13–14, 91–101 **[modern]** |
| **CFC narrow gauge (60 cm), Caen – Bénouville – Ouistreham – Riva-Bella – Lion – Luc** | open: the last CFC line, run by the Courriers Normands; "Le service cesse définitivement le 6 juin 1944" | gone | wp-fr Chemins de fer du Calvados, l. 31, 278–288 **[modern]** |
| CFC Bénouville – Dives (by the Ranville bridge, Merville, Cabourg) | **closed 29 Sept. 1932** | gone | same, table l. 297–307 |
| CFC Bayeux – Port-en-Bessin | **closed 19 May 1932** | gone | same |
| CFC Bayeux – Ryes – Courseulles / Arromanches; Luc – Courseulles third rail | **closed 1932** | gone | same |
| CFC Isigny – Grandcamp | **closed 30 Oct. 1931** | gone | same |
| CFC Grandcamp – Saint-Laurent – Le Molay; Bayeux – Balleroy – La Besace | closed 1928–31 | gone | same |
| **Carentan – Carteret** (via Baupte, La Haye-du-Puits) | open | closed to passengers 1970s, removed; a greenway (Voie verte) | wp-fr Ligne de Carentan à Carteret **[modern]** |
| A light line through Sainte-Mère-Église (red-white on the SCAN 50 sheet 1311 of 1959, from Chef-du-Pont north-east past Sainte-Mère-Église) | **unidentified**: a local (tramway-type) line or a post-war item; not in the articles fetched | | SCAN 50; **check before drawing** |

OSM tags for lost lines: `railway=abandoned` (track removed, alignment still
visible), `railway=razed` (alignment gone), `railway=disused` (track there,
no traffic); all three are in `osm/roads.json`. BD TOPO keeps a few closed
lines as `Non exploité` (`wfs/rail-0.json`). The narrow-gauge CFC lines ran
mostly on the roadside and are rarely mapped in OSM; take them from the SCAN 50
(1947 sheets) where they still show, or from the CFC article's route lists
**[inferred]**.

---

## 6. German defences

Other agents (utah, omaha, gold-juno, sword) give each beach's works in detail.
This is the overview.

### 6.1 Strongpoints (Widerstandsnester, Stützpunkte)

The coast was held by a chain of *Widerstandsnester* (WN, "resistance nests",
a platoon or company post) and larger *Stützpunkte* (StP). In Calvados the
numbers run from east to west: WN 01 Merville and WN 03–06 Franceville and
Sallenelles east of the Orne, WN 07–21 Ouistreham to Lion (Sword), WN 22–31
Luc to Courseulles (Juno), WN 32–40 Ver to Arromanches (Gold), WN 43–58
Arromanches to Port-en-Bessin, WN 59–74 Omaha, WN 76–84 Pointe du Hoc to
Maisy, WN 87–99 Gefosse to Brévands on the Vire. In the Cotentin they start
again at WN 01 Le Grand Vey and run north (WN 02a Pouppeville, WN 03 Le Beau
Guillot, WN 05 La Madeleine, the Utah landing point; WN 08 Audouville-la-Hubert,
WN 14 Ravenoville, up to WN 18–23 Quinéville) **[modern: the names of the
atlantikwall.co.uk location pages; fr.wikipedia for WN 01 Merville and
WN 83 Maisy]**. The 709th Division held the Cotentin, the 352nd the coast from
the Vire to about Asnelles (it took over the western half of the 716th's sector
in March 1944), the 716th the coast from there to the Orne and beyond
**[modern: Harrison; the beach notes; check there]**. Positions for every WN and StP in the frame that atlantikwall.co.uk
lists are in `topography/atlantikwall-frame.tsv` (slug, lat, lon), read from the
JSON-LD of each location page. **These are modern hobby positions of the
surviving bunkers**, good to about 50–100 m; for Omaha the omaha agent's
`omaha/atlantikwall-coords.tsv` holds the same.

(Table in 6.4.)

### 6.2 Batteries

| Battery | Position | Guns on 6 June | Source |
|---|---|---|---|
| **Crisbecq** (Marine-Küsten-Batterie Marcouf, Saint-Marcouf) | `[-1.2970, 49.4791]` | three 21 cm Škoda naval guns (four planned), two in casemates; 6 × 15.5 cm moved earlier to Fontenay-sur-Mer | **[modern: wp-en Crisbecq Battery, wp-fr Batterie de Crisbecq]**; Morison: "four 210-mm guns in casemates near Saint-Marcouf" **[modern: Morison XI, p. 95]** |
| **Azeville** | `[-1.3063, 49.4610]` | four French 105 mm Schneider (1913), in four casemates | **[modern: wp-en Azeville battery; wp-fr]** |
| **Saint-Martin-de-Varreville** (StP 108 HKB) | `[-1.2430, 49.4260]` (atlantikwall) | reported as "six 150-mm. guns" **[attested: Utah Beach to Cherbourg, p. 56]**; Cole's men found that "the guns … had been removed and that the position was deserted" **[modern: Harrison, ch. VIII, `utah/cross-channel-attack-8.txt` l. 141]** | the 502d PIR's objective |
| **Pointe du Hoc** | `[-0.9894, 49.3979]` | six 155 mm GPF (French 1917), two casemated in Morison's account; the guns had been moved inland and were found in an orchard | **[modern: Morison XI, p. 125; wp-fr Pointe du Hoc]** |
| **Maisy I "Les Perruques"** (WN 83) | `[-1.0613, 49.3753]` | four 155 mm sFH 414(f) | **[modern: wp-fr Batterie de Maisy]** |
| **Maisy II "La Martinière"** (WN 84) | 400 m west of WN 83 | four 100 mm Czech howitzers | **[modern: same]** |
| **Longues-sur-Mer** | `[-0.6950, 49.3435]` | four 15 cm TbtsK C/36 naval guns in M272 casemates; fire control M262A on the cliff 300 m forward | **[modern: wp-en Longues-sur-Mer battery]**; Allied estimate "4–155 mm" **[attested: BS 39, App. F(2)]** |
| **Mont Fleury** (WN 35a, Ver-sur-Mer) | `[-0.5326, 49.3383]` (atlantikwall) | Allied estimate "4–105 mm"; four Soviet 122 mm planned, casemates unfinished | **[attested: BS 39, App. F(2)]**; the 122 mm from atlantikwall (modern) |
| **Ver-sur-Mer / Marefontaine** (WN 32, "Vera") | `[-0.5280, 49.3226]` (atlantikwall) | Allied estimate "4–105 mm" | **[attested: BS 39, App. F(2)]** |
| **Merville** | `[-0.1978, 49.2694]` | four casemates for 150 mm, but armed with 100 mm Czech howitzers (leFH 14/19(t)) | **[modern: wp-en Merville Gun Battery; wp-fr]** |
| **Ouistreham / Riva-Bella** (StP 08) | `[-0.2552, 49.2892]` (atlantikwall) | Allied estimate "6–155 mm" | **[attested: BS 39, App. F(2) "Ouistreham … 6-155 mm."]** |
| **Houlgate** | `[-0.0752, 49.3009]` town; battery on the cliff east | Allied estimate "6–155 mm (?)"; fired on the eastern flank | **[attested: BS 39, App. F(2); p. 77–153 text l. 1982]** |
| **Bénerville / Mont Canisy** | `[0.0412, 49.3389]` | Allied estimate "6–155 mm (?)"; fired at ships of Force S | **[attested: BS 39, App. F(2); text l. 759, 801]** |
| **Villerville** | east, outside | "3–150 mm (?)" | **[attested: BS 39]** |
| **Le Havre** (Grand Clos) | outside | "3–380 mm (?)" | **[attested: BS 39]** |

Utah sector as a whole: "an estimated 28 German batteries … about 110 guns
ranging from 75-mm up to … 170-mm"; inland "18 batteries … the largest having
four 210-mm guns in casemates near Saint-Marcouf. The others comprised eight
152-mm, six 155-mm, eight 122-mm and sixteen 105-mm guns" **[modern:
Morison XI, p. 94–95]**. Western Naval Task Force had no BS 39 table in
the scan (Appendix F(1) is not in the OCR).

### 6.3 Obstacles, poles and mines

- **Beach obstacles, Omaha**: three bands: Element C (Belgian gates, 10 ft
  girders with Teller mines) "about 250 yards out from the high-water line";
  20–25 yards landward, mined logs and log ramps; "one hundred and thirty
  yards from shore", hedgehogs about 5½ ft high. "None of these bands were
  continuous … There were no mines in the tidal sands" **[attested: Omaha
  Beachhead, pp. 20–23]**.
- **Utah**: "rows of obstacles had been emplaced at a distance of from 50 to
  130 yards to seaward" (stakes, hedgehogs, tetrahedra, Element C) **[attested:
  Utah Beach to Cherbourg, p. 4]**; at Quinéville "a double row of tetrahedra or
  hedgehogs 2,300 yards long, with twenty-six feet between obstacles, was laid
  in four days" **[modern: Harrison, p. 178]**.
- **Height on the beach**: laid from the high-water line seaward; by mid-May
  "the obstacles on the invasion beaches still did not extend below the
  eight-foot mark above low water" **[modern: Harrison, p. 178]**.
  In mid-May the shore obstacles "had been completed only along the high-water
  mark and a few yards seaward"; the 352nd Division "had to cut stakes for
  obstacles by hand in the Foret de Cerisy … and drive the stakes, again by
  hand, into the tidal flats" **[modern: Harrison, p. 265]**.
- **British and Canadian beaches**: "in belts as far as 1200 yards from the
  high water line … sited within the upper half of the tidal range and were
  all submerged at high tide"; from seaward: stakes, ramps, tetrahedra,
  hedgehogs; Element C round Courseulles and Bernières; mostly mined with
  Tellermines or shells **[modern: Stacey, p. 69–70]**.
- **Mines on land**: "Heavy mining, integrated with the beach defences, had been
  completed to a depth varying from 300 to 800 yards inland, particularly at
  possible exits" **[modern: Stacey, p. 69]**; "some four million were laid in
  the Channel sectors by 20 May 1944" (Rommel wanted 200 million) **[modern:
  Stacey, p. 56]**. Harrison: "the five or six million mines laid by D Day";
  "For the 352d Division sector alone ten million were needed to cover a
  thirty-mile front to a depth of three miles" **[modern: Harrison, p. 265]**.
  Where the minefields lay is not in an open source; many were dummies
  ("Achtung Minen" signs) **[inferred]**: draw them only where a unit account
  meets one. Omaha's beach-flat marshes "were often mined" **[attested:
  Omaha Beachhead, p. 13, photo caption]**.
- **Anti-airborne poles** ("Rommelspargel"): "ten-foot stakes, driven into the
  ground about one hundred feet apart. They were to be mined and connected with
  wire. Although extensive areas were 'staked' by the end of May, the wiring
  …" was not finished **[modern: Stacey, p. 56–57]**; Rommel "undertook to stake
  all fields suitable for glider landings behind the coastal zone", and
  concentrated them in Normandy and Brittany **[modern: Harrison, p. 250]**.
  **Where**: on the open plain behind Sword and in the fields of the Cotentin
  drop zones; no open map of the staked fields was found. Draw them as an
  area hatch over the airborne landing zones only where a unit account says so
  **[inferred]**.

### 6.4 Strongpoint positions (atlantikwall.co.uk)

`topography/atlantikwall-frame.tsv` holds 169 works in
49.05–49.70 N, 1.55 W–0.10 E (slug, lat, lon). The 77 on or behind
the landing beaches, and the batteries, from west to east **[modern:
atlantikwall.co.uk, positions of the surviving works; ±50–100 m]**:

| atlantikwall.co.uk slug | `[lon, lat]` |
|---|---|
| stp142-crasville-videcosville-hkb | `[-1.3420, 49.5650]` |
| wn137-quineville-le-poteau-ginsterohe | `[-1.3250, 49.5090]` |
| wn23-aumerville-lestre-plage | `[-1.3083, 49.5439]` |
| wn22-quineville-mt-coquerel-hkb | `[-1.3074, 49.5136]` |
| stp135-st-marcouf-mkb | `[-1.2960, 49.4780]` |
| wn19-quineville-fort-lestre-hameau-simon | `[-1.2900, 49.5190]` |
| wn20-quineville-bourg | `[-1.2890, 49.5140]` |
| wn18-quineville-le-bours-neuf-le-havre | `[-1.2863, 49.5153]` |
| stp108-st-martine-de-varreville-hkb | `[-1.2430, 49.4260]` |
| stp09-st-martin-de-varreville-utah-beach | `[-1.2007, 49.4372]` |
| wn08-auderville-la-hubert-la-redoute-utah-beach | `[-1.1906, 49.4290]` |
| wn02a-poupeville-utah-beach | `[-1.1762, 49.3903]` |
| wn05-la-madeleine-plage-utah-beach | `[-1.1745, 49.4159]` |
| wn03-le-beau-guillot-utah-beach | `[-1.1685, 49.4026]` |
| wn87-maisy | `[-1.0781, 49.3878]` |
| wn82-maisy-le-casino | `[-1.0701, 49.3901]` |
| stp84-maisy-part-2 | `[-1.0692, 49.3725]` |
| stp84-maisy-batterie-brasilia | `[-1.0674, 49.3731]` |
| wn81-grandcamp-maisy-ouest | `[-1.0567, 49.3905]` |
| wn78-grandcamp-maisy-est | `[-1.0276, 49.3898]` |
| stp74a-le-guay-pointe-de-la-percee-omaha-beach-radar | `[-0.9395, 49.3944]` |
| wn74-le-bec-et-baie-du-mont-omaha-beach | `[-0.9183, 49.3881]` |
| wn73-vierville-sur-mer-ouest-omaha-beach | `[-0.9067, 49.3811]` |
| wn72-vierville-sur-mer-le-casino-omaha-beach | `[-0.9042, 49.3792]` |
| wn71-vierville-sur-mer-est-omaha-beach | `[-0.9028, 49.3782]` |
| wn70-hamel-au-pretre-omaha-beach | `[-0.8953, 49.3749]` |
| wn69-st-laurent-sur-mer-omaha-beach | `[-0.8817, 49.3609]` |
| wn68-st-laurent-sur-mer-les-moulins-ouest-omaha-beach | `[-0.8803, 49.3702]` |
| wn66-st-laurent-sur-mer-les-moulins-est-omaha-beach | `[-0.8787, 49.3701]` |
| wn66-les-moulins-saint-laurent-sur-mer-omaha-beach | `[-0.8784, 49.3676]` |
| wn65-st-laurent-ruquet-est-omaha-beach | `[-0.8637, 49.3644]` |
| wn64-st-laurent-sur-mer-est-omaha-beach | `[-0.8618, 49.3642]` |
| wn62-colleville-sur-mer-les-moulins-omaha-beach | `[-0.8476, 49.3600]` |
| wn61-colleville-sur-mer-les-moulins-omaha-beach | `[-0.8392, 49.3594]` |
| wn60-colleville-sur-mer-omaha-beach | `[-0.8323, 49.3552]` |
| wn57-port-en-bessin-ouest | `[-0.7610, 49.3488]` |
| stp58-port-en-bessin-sud | `[-0.7596, 49.3410]` |
| wn56-port-en-bessin | `[-0.7557, 49.3492]` |
| stp55-port-en-bessin | `[-0.7507, 49.3464]` |
| wn48-longues-sur-mer-mkb | `[-0.6912, 49.3420]` |
| wn43-arromanches | `[-0.6216, 49.3403]` |
| wn40-40a-40b-pointe-54-le-puits-d-herod-arromanches-gold-beach | `[-0.6190, 49.3328]` |
| stp42-arromanches-falaise-station-kriegsmarine | `[-0.6145, 49.3398]` |
| wn39-st-come-gold-beach | `[-0.6073, 49.3394]` |
| wn38-st-come-de-fresne-la-guerre-gold-beach | `[-0.5957, 49.3401]` |
| wn37-asnelles-gold-beach | `[-0.5844, 49.3420]` |
| wn36-asnelles-roseau-plage-gold-beach | `[-0.5719, 49.3436]` |
| wn35-ver-sur-mer-le-marais-gold-beach | `[-0.5436, 49.3454]` |
| wn35a-mont-fleury-batterie-gold-beach | `[-0.5326, 49.3383]` |
| wn32-la-marefontaine-batterie-vera-gold-beach | `[-0.5280, 49.3226]` |
| wn33-ver-sur-mer-gold-beach | `[-0.5151, 49.3449]` |
| wn33a-graye-sur-mer-gold-beach | `[-0.4945, 49.3417]` |
| wn31-courseulles-juno-beach | `[-0.4692, 49.3375]` |
| wn29-courseulles-sur-mer-juno-beach | `[-0.4576, 49.3363]` |
| wn28a-beny-sur-mer-juno-beach | `[-0.4472, 49.2827]` |
| wn28b-bernieres-sur-mer-juno-beach | `[-0.4264, 49.3349]` |
| wn28-bernieres-sur-mer-juno-beach | `[-0.4160, 49.3360]` |
| wn23-taileville-hq-command-post-juno-beach | `[-0.4060, 49.3070]` |
| stp-douvres-i-distelfink-radar | `[-0.4034, 49.2856]` |
| wn27-saint-aubin-sur-mer-juno-beach | `[-0.3948, 49.3326]` |
| wn26-langrune-sur-mer-juno-beach | `[-0.3692, 49.3258]` |
| wn22-hohe-18-la-delivrande-wn23a-douvres-la-delivrande-bourg | `[-0.3672, 49.3009]` |
| wn24-luc-sur-mer-juno-beach | `[-0.3462, 49.3171]` |
| stp21-lion-sur-mer-trout-sword-beach | `[-0.3190, 49.3050]` |
| wn16-colleville-sur-orne-morris-sword-beach | `[-0.3064, 49.2729]` |
| wn19-colleville-sur-orne-nord-sword-beach | `[-0.2961, 49.2815]` |
| stp20-la-breche-cod-sword-beach | `[-0.2913, 49.2954]` |
| wn15-15a-st-aubin-darquenay-sword-beach | `[-0.2887, 49.2626]` |
| wn18-colleville-plage-skate-sword-beach | `[-0.2807, 49.2931]` |
| stp14-ouistreham-sole-sword-beach | `[-0.2776, 49.2777]` |
| wn11-ouistreham-le-maresquire-sword-beach | `[-0.2693, 49.2554]` |
| wn13-pont-sur-le-canal-pegasus-bridge | `[-0.2663, 49.2397]` |
| wn10-riva-bella-sword-beach | `[-0.2627, 49.2903]` |
| wn09-ouistreham-centre-sword-beach | `[-0.2587, 49.2763]` |
| stp08-riva-bella-hkb-bass-sword-beach | `[-0.2552, 49.2892]` |
| wn07-ouistreham-pointe-du-siege-sword-beach | `[-0.2478, 49.2790]` |
| wn01-merville-batterie | `[-0.1960, 49.2700]` |

Checks **[inferred]**: the page "wn13-pont-sur-le-canal-pegasus-bridge" sits
at `[-0.2663, 49.2397]`, by the **Ranville** (Orne) bridge, not the canal
bridge at `[-0.2741, 49.2424]`; take WN 13's position from the sword notes.
Pointe du Hoc has no WN page there (position in 6.2). WN 17 "Hillman"
(Colleville) is in the TSV under `wn17-de-colleville-…`.

Overpass (fetch step 7) failed again at the end of the day; when it runs,
`osm/defences.json` gives OSM's own named WN and battery points to compare.

---

## 7. The sea

### 7.1 Beach sectors (Allied code names, 1944)

From west to east **[attested: the booklets; modern: the beach notes]**:

- **Utah** (VII Corps, 4th Division): sectors **Tare Green** and **Uncle Red**
  (landed astride the road at La Grande Dune, about 2,000 yards south of the
  plan, "just south of les Dunes de Varreville" planned) **[attested: Utah
  Beach to Cherbourg, p. 5 caption]**; Victor sector further south not used.
- **Omaha** (V Corps, 1st and 29th Divisions): **Charlie, Dog Green, Dog White,
  Dog Red, Easy Green, Easy Red, Fox Green, Fox Red**, with the draws D-1
  (Vierville), D-3 (Les Moulins), E-1 (St-Laurent / Ruquet), E-3 (Colleville),
  F-1 **[attested: Omaha Beachhead, pp. 12–15]**.
- **Gold** (XXX Corps, 50th Division): **How, Item, Jig (Green, Red), King
  (Green, Red)**; landing on Jig and King between Le Hamel and La Rivière
  **[modern: Stacey, p. 76; gold-juno notes]**.
- **Juno** (I Corps, 3rd Canadian Division): **Love, Mike (Green, Red), Nan
  (Green, White, Red)**: Courseulles, Bernières, Saint-Aubin **[modern:
  Stacey, p. 76]**.
- **Sword** (I Corps, 3rd British Division): **Oboe, Peter, Queen (Green, White,
  Red), Roger**; assault on Queen between Lion-sur-Mer and Ouistreham **[modern:
  Stacey; sword notes]**.

The sector limits are in the beach agents' notes; draw each as a line along
the low-water mark with its name **[inferred]**.

### 7.2 Rocks, banks and islands

- **Îles Saint-Marcouf**: Île du Large `[-1.1461, 49.4982]` and Île de Terre
  `[-1.1552, 49.4932]` (Nominatim, utah lookup); about 6 km off Utah; "Direct
  access to the beach is hindered only by the Iles St. Marcouf" **[attested:
  Utah Beach to Cherbourg, p. 4]**; occupied at 04:30 by US cavalry, undefended
  **[modern: Ellis I, l. 12740 footnote]**.
- **Bancs du Grand Vey** and the shallows of the Vire mouth, "exposed at low
  tide, and flanked on the east by reefs that extend to Grandcamp"
  **[attested: Omaha Beachhead, p. 11]**; the **Banc du Cardonnet** off Utah
  (−7.7 m LAT at `[-1.08, 49.46]` in EMODnet) **[modern]**.
- **Rock ledges** from Pointe de la Percée to Port-en-Bessin ("the beach is
  spoiled by rock ledges") **[attested: Omaha Beachhead, p. 11]**.
- **The Calvados rocks** (*Rochers du Calvados*) and the ledges off Juno: "a
  series of rocky ledges which, in the case of Les Iles de Bernières, extended
  for more than a mile parallel to the shore. These rocks would be covered at
  high tide" **[modern: Stacey, p. 76]**; the British
  beaches "were separated from one another by Calvados and other reefs which
  prevented access to the shore" **[modern: Morison XI, p. 180]**. The
  plateau du Calvados lies between Asnelles and Bernières, off Ver and
  Courseulles **[modern: `wp/wp-fr-Rochers_du_Calvados.wikitext`]**.
- **The Merville sand flats** at the Orne mouth, "which extended a mile out to
  sea" **[modern: Morison XI, p. 185]**.

### 7.3 Depths

**EMODnet Bathymetry DTM** (CC BY 4.0, 1/16 arc-minute ≈ 115 m, metres to
LAT, negative below) is fetched for the `osm.sh` frame
(`emodnet-bathymetry-mean.tif`, WCS 2.0.1:
`https://ows.emodnet-bathymetry.eu/wcs?SERVICE=WCS&VERSION=2.0.1&REQUEST=GetCoverage&COVERAGEID=emodnet__mean&FORMAT=image/tiff&SUBSET=Lat(48.88,49.84)&SUBSET=Long(-1.96,0.40)`).
Samples **[modern]**: Utah transport area `[-1.15, 49.53]` −19.7 m; Omaha
transport area `[-0.88, 49.52]` −22.2 m; off Pointe du Hoc 2 km −17.5 m; off Juno
3 km −2.4 m; Îles de Bernières +0.3 m (dries); off Sword 5 km −9.5 m; Saint-Marcouf
−1.8 m; Banc du Cardonnet −7.7 m. Contours at 0, −5, −10, −20 m (LAT) read
well. The SHOM's 100 m *MNT bathymétrique de façade* (Licence Ouverte) and
its 20 m coastal models are finer but need a manual download from
data.shom.fr **[modern: from memory, not checked]**. The sea bed has hardly
changed since 1944, except at the Mulberry sites and the dredged channels
of Ouistreham and Port-en-Bessin **[inferred]**.

Tides: H-hour was set three hours before high water **[modern: Harrison,
p. 178]**; the spring range on this coast is about 6–7 m. The tide's line on
the map belongs to the chronology, not here.

---

## 8. What the ground layers need [inferred]

- **Ground kinds**: ploughland (the Caen plain), meadow (the bocage pastures),
  orchard, woods, marsh (wet meadows), *flooded* (the 1944 inundations: water
  standing in the grass, waist-deep, ditches over the head), dune, sand
  (beach), shingle, cliff, town.
- **Features**: hedgerow (as a texture over the bocage areas rather than as
  lines), sunken lane, causeway (raised road through the flood), lock,
  bridge (with "blown" state for Troarn, Bures, Robehomme, Varaville), sea wall
  (Utah), anti-tank ditch, bunker/strongpoint (WN), battery, beach obstacle
  belt (a band on the foreshore), staked field (anti-airborne poles),
  minefield (often dummy; the "Achtung Minen" fields), railway (standard,
  narrow gauge), road (RN, other).
- **Landforms** for the relief: the Omaha bluffs and draws and the
  Pointe du Hoc craters are in the RGE ALTI; nothing needs to be added except
  where modern works were cut out (section 2.4).
