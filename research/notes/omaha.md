# Omaha Beach and Pointe du Hoc (V Corps), 6 June 1944

Notes for `battle.yaml`: units, tracks, strongpoints, ships, people and moments for the
V Corps sector, from 5 June 23:00 to 7 June 01:00. Each claim is marked:

- **[attested: source, page]**: written 1944–47, including the Foreign Military Studies
  manuscripts (postwar German recollection, flagged as such where it matters).
- **[modern: who, page]**: later histories (Harrison 1951, Morison 1957, Wikipedia, websites).
- **[inferred]**: my own reckoning, usually a position placed from a description.

All times are British Double Summer Time = German summer time = UTC+2. Every source used here
already keeps that clock (H-hour 0630; the 352nd Division telephone log quoted by Harrison uses
German time, also UTC+2). No conversion was needed.

## 0. Summary

**Solid.** The American side is told hour by hour in *Omaha Beachhead* (CMH 1945, written from
combat interviews in 1944) and *Small Unit Actions* (CMH 1946) for Pointe du Hoc; Harrison and
Morison agree with them on nearly every time. Company landing places (the eastward drift), the
four penetrations between the draws (0730–0900), the fall of the E-1 strongpoints (about 1130),
the D-1 strongpoints (1200–1300), Vierville (before 1100), the evening positions, and every
Pointe du Hoc time (touchdown 0710, guns found about 0900, night attacks 2330 and 0100) are
attested. The destroyer story (Bryant's call 0950, ship-by-ship rounds and times) is from
Morison, built on the ships' action reports. Strongpoint (WN) positions: WN60–WN74 have
coordinates from two independent sets (atlantikwall.co.uk location pages and OpenStreetMap);
where both exist they agree within 15–140 m.

**Uncertain.** (1) Beach-sector boundaries: no source with coordinates was found; the table in
§2.2 is placed from the narrative (which company landed "in front of" which draw) and from the
WN positions, ±150 m. (2) Exact shoreline/tide-line positions are inferred from the WN
positions and the beach widths in *Omaha Beachhead*. (3) The German side: which companies of
the 726th and 916th held which WN differs between sources; Harrison (from the 352nd telephone
log) is the best, Ziegelmann's MS B-432 is called "considerably exaggerated" by Harrison for
Kampfgruppe Meyer. (4) V Corps losses: three figures (about 3,000; 2,374; about 2,000).
(5) The Pointe du Hoc gun site and the Ranger highway position are placed from distances in
the text (±250 m).

**Not found / not open.** Ziegelmann's MS B-432/433/434 themselves (only as cited by
Harrison); Balkoski *Omaha Beach* (2004) and Zaloga's Ospreys (archive.org copies are
lending-only); the 352nd telephone log (only via Harrison and via Badsey & Bean as quoted in
en Wikipedia). Severloh is not used except to say his claims are disputed.

## 1. Texts used, and how far to trust them

Files are in `research/downloads/omaha/` (fetch block `research/fetch.d/omaha.sh`).

- ***Omaha Beachhead (6 June–13 June 1944)***, American Forces in Action, War Department
  Historical Division 1945 (author Charles H. Taylor). `omaha-beachhead-1945.txt` (archive.org
  OCR with printed page numbers) and `omaha-beachhead-*.html` (HyperWar transcription). The
  spine of these notes. Written from interviews held days to weeks after the battle; its own
  caution: "Unit records for D Day are necessarily incomplete or fragmentary" (p. 107).
  Cited as **OB**. Page numbers: the archive.org OCR shows each printed page number at the
  foot of its page, so the text after a number belongs to the next page; checked against the
  table of contents ("D Day: The Landings 35", "Assault of the Bluffs 58") and against
  Harrison's and Wikipedia's page references (pp. 57, 79). All OB pages below are corrected.
- ***Small Unit Actions*** (CMH 1946), part I "Pointe du Hoe" (also by Taylor).
  `small-unit-actions-1946.txt`, `small-unit-actions-1.html`. Very detailed, boat by boat.
  Cited as **SUA**. (Page numbers in the OCR are not reliable for this file; I cite pages
  where printed, otherwise the section.)
- **Harrison, *Cross-Channel Attack*** (CMH 1951), ch. IX–X. `harrison-cross-channel.txt`.
  The best open source for the German side: built from the Seventh Army war diary, the 352nd
  Division telephone diary and the FMS manuscripts (Ziegelmann MS B-022, B-432, B-433, B-434,
  B-636). Cited as **Harrison**.
- **Morison, vol. XI, *The Invasion of France and Germany*** (1957). `morison-xi.txt`.
  Naval side: anchorages, bombardment stations, destroyer times and rounds. Cited as
  **Morison**.
- **Wikipedia** en "Omaha Beach" (follows Badsey & Bean *Omaha Beach* 2004, and Zaloga), de
  "Omaha Beach" (WN armament), en "352nd Infantry Division (Wehrmacht)". `wiki-*.json`.
  Orientation only.
- **atlantikwall.co.uk** location pages (one per WN, with a latitude/longitude in the page
  data): `atlantikwall/*.html`, summary `atlantikwall-coords.tsv`. **OpenStreetMap**
  (Overpass, `osm-wn-omaha.json`) for WN60, 61, 62, 65, 72, 73 as mapped by local mappers.
  **Wikidata / Nominatim** for villages and hamlets: `wikidata-coords.json`,
  `nominatim-omaha.jsonl`, `wiki-fr-coords.json`.

## 2. Ground, clock and fixed points

### 2.1 Clock

- H-hour 0630; low water 0525; first high water 1100; sunrise 0558; sunset 2207
  [attested: OB p. 37]. Tidal range about 18 ft; at low tide about 300 yards of sand between
  low- and high-water marks [attested: OB p. 11]. The tide rose 8 ft between 0700 and 0800
  and was through the obstacle belt by 0800 [attested: OB p. 49]. Complete darkness 2230
  [attested: Morison p. 147, Baldwin].
- Wind NW 10–18 knots; waves 3–4 ft in the transport area, up to 6 ft; breakers 3–4 ft on the
  beach [attested: OB p. 38].
- A lateral current ran east along the beach on the rising tide, up to 2.7 knots; "practically
  all the mislanded craft were east of their targets" [attested: OB p. 40].

### 2.2 Beach sectors (west to east)

Omaha was about 7,000 yards long; the four western sectors (Dog Green, Dog White, Dog Red, Easy
Green) and the two main eastern ones (Easy Red, Fox Green) were each about 3,000 yards
together [attested: OB pp. 4, 30]. en Wikipedia lists ten names, adding Easy White and Fox
White (narrow sectors with no assault landings) [modern: en Wikipedia].

No source with coordinates was found. The boundaries below are placed on the high-water line
from the narrative and the WN positions [inferred, ±150 m]:

| Sector | West boundary [lon, lat] | What lies in it | Basis |
|---|---|---|---|
| Charlie | cliffs from Pointe de la Percée | narrow beach under 90-ft cliffs, WN73 above; C/2nd Rangers | "BEACH SECTOR CHARLIE, west of Vierville draw" (OB p. 77) |
| Dog Green | [-0.9060, 49.3802], just west of D-1 | D-1 (Vierville) draw, WN71/72; A/116 | A/116 "directly in front of strongpoints guarding the Vierville draw" (OB p. 45) |
| Dog White | [-0.8950, 49.3762], at Hamel-au-Prêtre (WN70) | lightly held bluff; C/116, 5th Rangers, 116th CP | C/116 "a thousand yards east of the Vierville exit, on Dog White" (OB p. 50) |
| Dog Red | [-0.8875, 49.3735] | west half of the les Moulins front | F/116 "in front of ... les Moulins draw (D-3)" (OB p. 47); WN68 |
| Easy Green | [-0.8775, 49.3702], just east of D-3 (WN66) | between D-3 and E-1; 3/116 came up here | "EASY GREEN, viewed from just east of les Moulins" (OB p. 63) |
| Easy Red | [-0.8700, 49.3675] | E-1 (Saint-Laurent/Ruquet) draw, WN64/65; the G/16 penetration 500 yd west of E-3 | "Easy Red Beach, over a mile long and fronting E-1 draw" (OB p. 47) |
| Fox Green | [-0.8500, 49.3625], just west of E-3 (WN62) | E-3 (Colleville) draw and F-1, WN61, WN60 | "Fox Green fronted two exit routes: ... E-3 ... and, 600 yards to the east ... F-1" (OB p. 72) |
| Fox Red | [-0.8300, 49.3570], just east of F-1 | rock ledges, cliff-like bluff; L/16 sheltered here | L/16 "on the western end of Fox Red" before taking the F-1 strongpoint (OB p. 73) |
| (east end) | [-0.8200, 49.3545] | cliffs toward Sainte-Honorine | OB p. 73 photo caption |

### 2.3 Draws (exits)

| Exit | Name | Point at the beach [lon, lat] | Strongpoints | Status on D-Day |
|---|---|---|---|---|
| D-1 | Vierville (paved road, anti-tank wall) | [-0.9042, 49.3792] (WN72, "le Casino") | WN71 east bluff, WN72 at the mouth, WN73 west bluff | Neutralized 1200–1300 by naval fire; Cota walked down it after that; open for traffic to Vierville by 1700, artillery debris kept it slow until dark [attested: OB pp. 95, 105–106] |
| D-3 | Les Moulins (to Saint-Laurent) | [-0.8795, 49.3702] (between WN68 and WN66) | WN68 west, WN66 east | Still barred at dark [attested: OB p. 106] |
| E-1 | Saint-Laurent / le Ruquet | [-0.8628, 49.3650] [inferred, between WN65 and WN64] | WN65 west, WN64 east | First bulldozer gap about 1000; last defences reduced about 1130; exit road up the western slope cut 1200–1300; main exit all afternoon [attested: OB pp. 82–84, 104] |
| E-3 | Colleville | [-0.8435, 49.3600] [inferred, between WN62 and WN61] | WN62 west, WN61 east | Shelled all afternoon; developed for tanks only after midnight [attested: OB p. 106] |
| F-1 | (shallow steep draw) | [-0.8340, 49.3565] [inferred, just west of WN60] | WN60 east | WN60 taken about 0900; 336th Engineers built a road from 1700; B/745 tanks up by 2000 [attested: OB pp. 75, 103, 106] |

### 2.4 German strongpoints (Widerstandsnester)

Coordinates: **AW** = atlantikwall.co.uk location page data; **OSM** = OpenStreetMap object
named "Widerstandsnest NN". Where both exist they agree closely, which also checks the AW set.
Armament from de Wikipedia (which follows Zaloga) [modern]; OB gives only totals: 8 casemates
and 4 open positions for 75–88-mm guns, 35 pillboxes, about 18 anti-tank guns, 85 MG positions
(en Wikipedia), about 40 rocket pits inland [attested: OB p. 23].

| WN | Where | AW [lon, lat] | OSM [lon, lat] | Sure? | Armament (de Wikipedia) | Fate on D-Day |
|---|---|---|---|---|---|---|
| 59 | Sainte-Honorine-des-Pertes | [-0.7998, 49.3539] | — | medium (one source) | | east of the landings; fired on the flank |
| 60 | east of F-1, Colleville | [-0.8323, 49.3552] | [-0.8312, 49.3564] | high (140 m apart) | 2 × 75 mm, Renault turret, 4 mortars, 20 mm Flak | Stormed by L/16, I/16, K/16, E/116 about 0800–0900; 31 prisoners [attested: OB pp. 73–75] |
| 61 | east side of E-3 | [-0.8392, 49.3594] | [-0.8389, 49.3594] | high | 88 mm, 50 mm, Renault turrets | Knocked out "about 0710" by a DD tank (de Wikipedia); German observers reported it lost at 0905 (en Wikipedia after Badsey & Bean) [modern] |
| 62 | west side of E-3 | [-0.8476, 49.3600] | [-0.8477, 49.3604] | high | 2 × 75 mm in casemates, 2 × 50 mm, mortar; artillery observers of I./AR 352 | One MG still firing at 0905 [modern: en Wikipedia]; E-3 still shelled all afternoon; Carmick and Frankford cleared the right side of the ravine early afternoon and prisoners came down [attested: Morison p. 145]; de Wikipedia gives 1435 for its end [modern] |
| 63 | edge of Colleville (company CP) | [-0.8462, 49.3495] | — | medium | 75 mm | Held all day; G/16 stopped at Colleville [attested: OB pp. 98–99] |
| 64 | east side of E-1, on the bluff | [-0.8618, 49.3642] | — | medium (AW only; may lie further east along the bluff) | 2 × 75 mm, 5 mortars, 20 mm | Neutralized by Spalding's section of E/16 from the rear in two hours, by midmorning; 21 prisoners [attested: OB p. 71] |
| 65 | west side of E-1 (le Ruquet) | [-0.8637, 49.3644] | [-0.8637, 49.3645] | high | 88 mm (casemate), 50 mm | Contained by M/116; reduced about 1130 with destroyer fire; 20 prisoners [attested: OB pp. 83–84] |
| 66 | east of D-3 (villa "Les Sables d'Or") | [-0.8787, 49.3701] | — | medium | 2 × 75 mm, 3 Renault turrets, 6 mortars, AT ditch | Held at dark [attested: OB p. 106] |
| 67 | inland, Saint-Laurent (rockets) | not found | — | — | rocket launchers | A rocket battery near the NW edge of Saint-Laurent was "disposed of by Company I's mortar fire and a naval shell" [attested: OB p. 97]; may be WN67 or WN69 |
| 68 | west of D-3 | [-0.8803, 49.3702] | — | medium | infantry weapons; VK 30.01 turret (en Wikipedia) | Held at dark |
| 69 | Saint-Laurent, inland | [-0.8817, 49.3609] | — | medium | rocket battery | see WN67 |
| 70 | Hamel-au-Prêtre, bluff | [-0.8953, 49.3749] | — | medium | infantry weapons | Found "wrecked by naval fire and almost abandoned" in the afternoon [attested: OB pp. 95–96] |
| 71 | east bluff of D-1 | [-0.9028, 49.3782] | — | medium | 2 × 75 mm, 2 mortars, 20 mm | Naval fire 1200–1300 [attested: OB p. 95] |
| 72 | mouth of D-1 ("le Casino") | [-0.9042, 49.3792] | [-0.9029, 49.3792] | high | 2 × 88 mm, 50 mm, 5 mortars | McCook's fire 1200–1300; 30 prisoners taken by engineers on the beach [attested: OB p. 95]; Texas six 14-in. shells 1223–1230 [attested: Morison p. 148] |
| 73 | west bluff of D-1 (the "fortified house") | [-0.9067, 49.3811] | [-0.9059, 49.3806] | high | | Attacked for hours by C/2nd Rangers and a B/116 section from the cliff top; occupied "toward the end of the afternoon"; 69 German dead found [attested: OB p. 77]; de Wikipedia gives about 1700 |
| 74 | le Bec et baie du Mont, toward Pointe de la Percée | [-0.9183, 49.3881] | — | medium | 75 mm guns in the cliff | McCook fired at two guns set into the cliff at 0933; 15 min later one emplacement fell onto the beach and the other blew up [attested: Morison p. 144]; at 1625 Germans waved a white flag and surrendered to Rangers [attested: Morison p. 144] |
| Stp 74a | radar "Imme", Pointe et Raz de la Percée | [-0.9395, 49.3944] | Nominatim: [-0.9374, 49.3934] | high | radar | Thompson "took apart a German radar station west of Pointe de la Percée around 1100" [attested: Morison p. 147] |
| Pointe du Hoc battery | tip of the Point | Wikidata [-0.9894, 49.3979] | | high | 6 × 155 mm (French), moved inland before the bombing | see §5 |
| Stp 84 Maisy | Maisy battery | [-1.0674, 49.3731] (Wikidata [-1.07, 49.372]) | | high | believed 4 × 155 mm; "later found to consist of mobile field guns" [attested: OB p. 23] | bombed by mediums H-20 to H-5 [attested: OB p. 29]; targets of fighter-bombers during the day [attested: OB p. 111] |

Pointe et Raz de la Percée (cape): [-0.9329, 49.3937] [modern: Nominatim]. "From the German
vantage point at Pointe de la Percée ... it seemed that the assault had been stopped at the
beach. An officer there noted that troops were seeking cover behind obstacles, and counted ten
tanks burning" [modern: Harrison p. 319–320, citing MS B-432 (Ziegelmann)].

### 2.5 Villages and other places

| Place | [lon, lat] | Source |
|---|---|---|
| Vierville-sur-Mer | [-0.9050, 49.3742] | Wikidata |
| Château (manoir) de Vaumicel, S of Vierville | [-0.9095, 49.3684] | Nominatim |
| Hamel-au-Prêtre | [-0.8994, 49.3728] | Nominatim |
| Les Moulins (St-Laurent) | [-0.8745, 49.3686] | Nominatim (hamlet centroid; the draw mouth is at about -0.8795) |
| Saint-Laurent-sur-Mer (church) | [-0.8776, 49.3596] | Nominatim |
| Le Ruquet | [-0.8634, 49.3650] | Nominatim |
| Colleville-sur-Mer (church) | [-0.8478, 49.3487] | Nominatim |
| Cabourg (hamlet, Colleville) | [-0.8365, 49.3509] | Nominatim (not the town on the Dives) |
| Le Grand-Hameau (Sainte-Honorine) | [-0.8174, 49.3496] | Nominatim |
| Sainte-Honorine-des-Pertes | [-0.8072, 49.3472] | Wikidata |
| Louvières | [-0.9189, 49.3639] | Wikidata |
| Formigny | [-0.8989, 49.3367] | Wikidata |
| Surrain | [-0.8639, 49.3272] | Wikidata |
| Trévières | [-0.9042, 49.3086] | Wikidata |
| Englesqueville-la-Percée | [-0.9517, 49.3758] | Wikidata |
| Saint-Pierre-du-Mont | [-0.9815, 49.3894] | Nominatim |
| Le Guay (hamlet, the lane to the Point) | [-0.9890, 49.3927] | Nominatim ("Chemin des Rangers") |
| Pointe du Hoc (tip) | [-0.9894, 49.3979] | Wikidata |
| Grandcamp-Maisy | [-1.0411, 49.3875] | Wikidata |
| Longueville | [-0.9600, 49.3400] | Wikidata |
| Port-en-Bessin | [-0.7553, 49.3442] | Wikidata |
| Le Molay-Littry (352nd Div CP: commonly given, not confirmed in the texts I read) | [-0.8731, 49.2425] | Wikidata |
| Saint-Martin-de-Blagny | [-0.9478, 49.2514] | Wikidata |
| Bayeux | [-0.7028, 49.2794] | fr Wikipedia |
| Isigny-sur-Mer | [-1.1022, 49.3178] | Wikidata |

### 2.6 Shoreline and offshore reference points [inferred]

The tracks need points on the shingle (high-water line), on the tidal flat at touchdown, and
offshore. None of the sources give coordinates; these are placed from the WN positions (which
sit on or just above the beach flat), the beach widths in OB (beach flat "very narrow at either
end ... more than 200 yards near the center", p. 12; at H-hour about 300 yards of open sand
below the shingle, p. 43), and Morison's distances.

| Point | [lon, lat] | How placed |
|---|---|---|
| Shingle, Charlie under the cliff (C/2nd Rangers) | [-0.9085, 49.3822] | 200 m W of D-1, foot of cliff |
| Shingle at D-1 (Dog Green) | [-0.9042, 49.3796] | WN72 |
| Shingle, Dog Green east / Hamel-au-Prêtre villas | [-0.8965, 49.3768] | N of WN70 |
| Shingle (timber sea wall), Dog White, C/116 + 5th Rangers | [-0.8905, 49.3750] | 1,000 yd E of D-1 (OB p. 50) |
| Shingle, Dog Red, in front of D-3 (F/116, Bingham's house) | [-0.8800, 49.3712] | WN68/66 |
| Shingle, Easy Green (3/116: K, I) | [-0.8740, 49.3695] | 500 m E of D-3 |
| Shingle, Easy Red W of E-1 (M/116, 2/18, 115th) | [-0.8660, 49.3672] | |
| Shingle, Easy Red E of E-1 (A/16) | [-0.8600, 49.3655] | |
| Shingle, Easy Red, ruined house 500 yd W of E-3 (G/16, Spalding) | [-0.8530, 49.3635] | OB p. 66 |
| Shingle, Fox Green in front of E-3 (E/16, F/16, E/116) | [-0.8460, 49.3620] | |
| Shingle, Fox Green E of E-3 (I/16, K/16) | [-0.8390, 49.3605] | |
| Shingle, Fox Red under the cliff-like bluff (L/16) | [-0.8290, 49.3578] | |
| Touchdown line at 0630–0700 (low tide) | shingle point + 0.0030 lat (about 330 m seaward) | OB p. 44 |
| Line of departure / control vessels | shingle + 0.035 lat (about 4,000 yd) | Morison p. 120: PCs a mile inside the subchaser line, 8 miles in from the transports |
| DD tank launch (741st), off Easy Red/Fox Green | [-0.8500, 49.4140] | 6,000 yd off shore (OB p. 39) |
| Transport area, centre (16 transports in two lines) | [-0.8700, 49.5550] | 11 miles (Morison p. 119) = 23,000 yd (OB p. 38) off the beach |
| Western fire support area (Texas, Glasgow) | [-0.9300, 49.4250] | Morison p. 120: 5,000–10,000 yd off; OB p. 29 has 18,000 yd for the battleships' firing positions |
| Eastern fire support area (Arkansas, Montcalm, Georges Leygues) | [-0.8100, 49.4100] | same |
| Destroyer line before H-hour | 5,000–7,000 yd off: lat ≈ shingle + 0.05 | Morison p. 143 |
| Destroyers closed in, 0950 onward | 800–1,300 yd off: lat ≈ shingle + 0.009 | Morison pp. 143–147 |

## 3. American units

Strength notes. A 1944 US infantry battalion was about 870 men; with attachments the assault
battalion landing teams were larger. The 16th RCT with attachments for movement only numbered
9,828 men, 919 vehicles and 48 tanks [attested: OB p. 36]. Force "O" was 34,142 men and 3,306
vehicles [attested: OB p. 8]. Ranger companies averaged 65 men [attested: SUA, plan section];
the first-wave rifle companies of the 116th came in six boat sections of about 31 men and an
officer, with a headquarters section at 0700 [attested: OB p. 43]. The infantry of the first
wave (eight companies) was 1,450 men [attested: OB p. 42].

### 3.1 Commands

**v-corps-hq** — "V Corps HQ (Gerow)", label "V Corps", US, headquarters, corps. Commander
Maj. Gen. Leonard T. Gerow. On USS Ancon in the transport area all day; "General Gerow and the
advance headquarters of V Corps left the Ancon for shore at 2030" [attested: OB p. 101]; first
message ashore to Bradley: "Thank God for the United States Navy!" [attested: Morison p. 152,
"within an hour" of 1900].

| Time | [lon, lat] | Place | State | Source |
|---|---|---|---|---|
| 06-05 23:00 | at sea, Channel | with Force O convoy | moving | Morison p. 118 |
| 02:51 | [-0.8800, 49.5550] | Ancon anchors in the transport area | formed | OB p. 38; Morison p. 119 |
| 20:30 | [-0.8800, 49.5550] | leaves Ancon | moving | OB p. 101 |
| 21:30 | [-0.8640, 49.3655] | ashore near E-1 [inferred] | formed | Morison p. 152 ("within an hour") |

**div1-hq** — "1st Infantry Division HQ (Huebner)", "1 Div", headquarters, division. Maj.
Gen. Clarence R. Huebner. Commanded the whole assault until the 29th Division took its zone.
Afloat (on Ancon with Gerow is commonly said; OB does not say) [modern]. "General Huebner and
the command group, 1st Division, landed on Easy Red at 1900 and joined General Wyman at the
division command post, located in the entrance of E-1 draw" [attested: OB p. 101]. Huebner's
reply to Rudder about 1500: "No reinforcements available" [attested: SUA, communications
section].

| Time | [lon, lat] | Place | State | Source |
|---|---|---|---|---|
| 05:00 | [-0.8800, 49.5550] | transport area | formed | inferred |
| 19:00 | [-0.8630, 49.3660] | lands on Easy Red; division CP at the entrance of E-1 | formed | OB p. 101 |

**div29-hq** — "29th Infantry Division HQ (Gerhardt)", "29 Div", headquarters, division.
Maj. Gen. Charles H. Gerhardt, with Force "B" (Commodore Edgar). "At 1705 ... Gerhardt ... left
destroyer escort Maloy to establish his command post ashore" [attested: Morison p. 151]; CP
"near the Vierville exit"; OB says he "had landed on the evening of D Day" [attested: OB p. 122].
He took command of his division on 7 June at 1700 [attested: OB p. 127]. Until then Brig. Gen. Norman D. Cota (assistant division
commander) handled 29th Division units under Huebner [attested: OB p. 10].

| Time | [lon, lat] | Place | State | Source |
|---|---|---|---|---|
| 13:00 | [-0.8800, 49.5500] | Force B arrives off Omaha (26th RCT arrived 1300) | moving | OB p. 101 |
| 17:05 | [-0.8800, 49.4500] | leaves DE Maloy | moving | Morison p. 151 |
| 19:00 | [-0.9040, 49.3790] | CP near the Vierville exit [inferred time] | formed | OB p. 122 |

### 3.2 116th Regimental Combat Team (29th Division, attached to 1st Division)

Commander Col. Charles D. W. Canham; Brig. Gen. Cota landed with him. Losses on D-Day about
1,000 men (the same for the 16th) [attested: OB p. 109]. Three-quarters of its radios were
lost [attested: OB p. 56].

**inf116-1** — "1st Battalion, 116th Infantry", "1/116", infantry, battalion, about 900 with
attachments. Commander Maj. Thomas S. Dallas (name not in my sources; commonly given)
[modern]. Mission: D-1 (Vierville) exit, then west along the coast road with the Rangers.
A Company leads at 0636; B at 0700 scattered over a mile; C at 0710 on Dog White (1,000 yd
east, "a mislanding that was to work out to ultimate advantage"); D by 0700–0900 in fragments;
HQ Company and command group under the cliffs west of Dog Green, pinned most of the day
[attested: OB pp. 45–51]. C Company led the first penetration off Dog White at about 0750
[attested: OB p. 61]. By night the battalion's remnants held west and southwest of Vierville
with the 5th Rangers [attested: OB p. 95]; the battalion commander reached Canham's CP at 1830
"having got up from Charlie Beach" [attested: OB p. 95]. Because the companies went such
different ways, the map should show A and C separately (below) and the rest as a battalion
block.

| Time | [lon, lat] | Place | State | Source |
|---|---|---|---|---|
| 04:30 | [-0.8900, 49.5550] | boats leave the Thomas Jefferson's rendezvous, 25 min early | moving | OB p. 38 |
| 07:00 | [-0.9040, 49.3826] | B Co and the rest touch down at D-1 and scattered a mile either way | engaged | OB p. 50 |
| 07:30 | [-0.9080, 49.3818] | HQ Co and command group under the cliffs W of Dog Green | engaged | OB p. 51 |
| 12:00 | [-0.9080, 49.3818] | still pinned by sniper fire from the cliffs | engaged | OB p. 51 |
| 18:30 | [-0.9100, 49.3710] | commander reaches 116th CP SW of Vierville [position inferred] | formed | OB p. 95 |
| 24:00 | [-0.9110, 49.3720] | remnants in defence W and SW of Vierville | formed | OB p. 95 |

**inf116-a** — "A Company, 116th Infantry", "A/116", infantry, company, about 200 (six LCAs
of about 31, plus HQ section). Capt. Taylor N. Fellers (killed). One LCA foundered 1,000 yd
out; the other five grounded at H+6 (0636) in 4–6 ft of water 30 yd short of the outer
obstacles; "Fifteen minutes after landing, Company A was out of action for the day. Estimates
of its casualties range as high as two-thirds" [attested: OB pp. 45–47]. Remnants still at
D-1 when Cota came down after 1300 [attested: OB p. 95].

| Time | [lon, lat] | Place | State | Source |
|---|---|---|---|---|
| 06:20 | [-0.9040, 49.3900] | 1,000 yd out; one LCA founders | moving | OB p. 45 |
| 06:36 | [-0.9040, 49.3826] | touchdown off D-1, Dog Green | engaged | OB p. 45 |
| 06:51 | [-0.9040, 49.3800] | at the water's edge and behind obstacles; out of action | routed | OB p. 47 |
| 08:00 | [-0.9040, 49.3796] | survivors creep up with the tide to the sea wall | routed | OB p. 47 |
| 14:00 | [-0.9040, 49.3796] | "exhausted remnants" at D-1 | routed | OB p. 95 |

**inf116-c** — "C Company, 116th Infantry", "C/116", infantry, company, about 200. Capt.
Berthier B. Hawks (crushed foot on landing). Lands 0710 on Dog White; only 5–6 casualties
crossing the sand; bangalore gap through wire across the promenade road by 2d Lt. Stanley M.
Schwartz after Pvt. Ingram E. Lambert was killed (about 0750); up the bluff, few losses; into
Vierville before 1100 with B/5th Rangers and Cota close behind; then west along the coast
road, stopped 500 yd out of Vierville; held there with the Rangers [attested: OB pp. 50, 61,
92–93].

| Time | [lon, lat] | Place | State | Source |
|---|---|---|---|---|
| 07:10 | [-0.8905, 49.3780] | touchdown, Dog White | moving | OB p. 50 |
| 07:20 | [-0.8905, 49.3750] | behind the timber sea wall | formed | OB p. 50 |
| 07:50 | [-0.8905, 49.3745] | blows the wire over the promenade road | engaged | OB p. 61 |
| 08:30 | [-0.8910, 49.3728] | top of the bluff, a couple of hundred yards into the fields | formed | OB p. 61 |
| 10:30 | [-0.8960, 49.3725] | moving west along the bluff top toward Vierville | moving | OB p. 93 |
| 10:50 | [-0.9050, 49.3742] | enters Vierville, no resistance | moving | OB p. 94 |
| 12:00 | [-0.9120, 49.3760] | 500 yd W of Vierville on the coast road, stopped by hedgerow MGs | engaged | OB p. 94 |
| 24:00 | [-0.9120, 49.3760] | same, with the 5th Rangers | formed | OB pp. 94–95 |

**inf116-2** — "2nd Battalion, 116th Infantry", "2/116", infantry, battalion, about 900.
Maj. Sidney V. Bingham Jr. Companies E, F, G first wave (0631): E veered a mile east onto Fox
Green and Easy Red; F in front of D-3 (half its eastern sections lost); G scattered east of
Dog Red, then drifted west along the shingle, remnants reaching Dog White about 0830. H Co and
battalion HQ landed 0700 on Dog Red. Bingham got 50 men of F into trenches by the three-storey
house at the mouth of D-3, then took 10 nearly to the bluff top east of D-3 but was stopped;
he later worked east and came inland toward Saint-Laurent; at dark his command group was near
the head of the D-3 draw with a handful of G and F, "the rest of that battalion was scattered
all the way from Colleville to Vierville" [attested: OB pp. 47–52, 97]. Draw the battalion as
one block at D-3 for the morning; E/116 as a separate block with the 16th RCT (below).

| Time | [lon, lat] | Place | State | Source |
|---|---|---|---|---|
| 06:31 | [-0.8800, 49.3742] | F and G touch down, Dog Red, in front of D-3 | engaged | OB p. 47 |
| 07:00 | [-0.8800, 49.3712] | at the shingle in front of D-3; HQ and H land | engaged | OB p. 51 |
| 08:30 | [-0.8800, 49.3712] | Bingham's party fails to take the MG nest E of D-3 | engaged | OB p. 52 |
| 10:30 | [-0.8740, 49.3695] | Bingham's group moves east along the beach | moving | OB p. 97 |
| 12:00 | [-0.8770, 49.3640] | comes inland; NW edge of Saint-Laurent | moving | OB p. 97 |
| 24:00 | [-0.8790, 49.3625] | command group at the head of D-3 draw [inferred position] | formed | OB p. 98 |

**inf116-e** — "E Company, 116th Infantry", "E/116", infantry, company, about 200. Capt.
Laurence A. Madill (killed: "Senior non-com, take the men off the beach"). Meant for Easy
Green; two sections came in on Easy Red between E-1 and E-3, four on Fox Green; 60 men of three
sections reached the shingle; elements joined the F-1 assault with L/16 and the G/16
penetration; two sections went to Colleville with G/16 [attested: OB pp. 47–48, 69, 73–75,
97]. A good marker of the drift.

| Time | [lon, lat] | Place | State | Source |
|---|---|---|---|---|
| 06:31 | [-0.8460, 49.3650] | touchdown, Fox Green (main body) | engaged | OB p. 48 |
| 07:00 | [-0.8460, 49.3620] | shingle, Fox Green | engaged | OB p. 48 |
| 08:30 | [-0.8370, 49.3570] | some sections with Klenk's assault on the F-1 strongpoint | engaged | OB p. 75 |
| 12:30 | [-0.8530, 49.3500] | two sections with G/16 at the bivouac W of Colleville | engaged | OB p. 98 |

**inf116-3** — "3rd Battalion, 116th Infantry", "3/116", infantry, battalion, about 900.
Commander Lt. Col. Lawrence Meeks (not in my sources) [modern]. Landed 0720–0740, 5–10 min late,
"the entire battalion came in to the east of les Moulins" on Easy Green and the west edge of
Easy Red, light losses. I, K, L up the bluff by 0900 in small groups; M pinned by E-1 fire in a
gully until the reinforcements came. By noon L and parts of I at the NW edge of Saint-Laurent,
at the head of the D-3 draw; held there all afternoon by about a company of Germans dug in on
the high ground; a group of K went on to Vierville. At dark most of the battalion still at the
head of the draw; M came up during the afternoon [attested: OB pp. 51–52, 63–65, 97–98].

| Time | [lon, lat] | Place | State | Source |
|---|---|---|---|---|
| 07:30 | [-0.8740, 49.3725] | touchdown, Easy Green and edge of Easy Red | moving | OB p. 51 |
| 07:40 | [-0.8740, 49.3695] | shingle | formed | OB p. 52 |
| 09:00 | [-0.8745, 49.3665] | top of the bluff; hedgerow 200 yd inland | moving | OB pp. 63–65 |
| 12:00 | [-0.8790, 49.3625] | NW edge of Saint-Laurent, head of D-3 draw | engaged | OB p. 97 |
| 24:00 | [-0.8790, 49.3625] | same | engaged | OB p. 98 |

### 3.3 Rangers

**rangers-2-c** — "C Company, 2nd Ranger Battalion", "C/2 Rgr", infantry (Rangers), company,
64. Capt. Ralph E. Goranson. Two LCAs at H+15 (0645) just west of the Vierville draw; lost 35
crossing 250 yd of sand; 1st Lt. William D. Moody's party climbed the 90-ft cliff 300 yd west
with bayonets and toggle ropes; all up by 0730; then fought for hours against the WN73
strongpoint behind the "fortified" house, joined by a section of B/116; occupied it toward the
end of the afternoon; 69 German dead found [attested: OB pp. 45–47, 75–77].

| Time | [lon, lat] | Place | State | Source |
|---|---|---|---|---|
| 06:45 | [-0.9080, 49.3848] | touchdown, Charlie, W of D-1 | engaged | OB p. 47 |
| 06:50 | [-0.9085, 49.3822] | base of the cliff | engaged | OB p. 47 |
| 07:30 | [-0.9105, 49.3815] | all up the cliff by ropes, 300 yd W | moving | OB p. 75 |
| 08:00 | [-0.9075, 49.3812] | at the fortified house; attacks on WN73 | engaged | OB p. 77 |
| 17:00 | [-0.9067, 49.3811] | WN73 occupied [time "toward the end of the afternoon"] | formed | OB p. 77 |

**rangers-2-ab** — "A and B Companies, 2nd Ranger Battalion", "A-B/2 Rgr", infantry
(Rangers), two companies, about 130. With the 5th Rangers in the Ranger Force "B" waiting off
shore; came in about 0735–0740 "on the edge of Dog Green"; one of five craft sunk by a mine;
some 35 of A and 27 of B reached the sea wall. Through the wrecked villas and up the bluff with
a MG section of D/116 and three tanks; took the trenches on top (6 prisoners, 6 killed) between
0800 and 0830; joined the 5th Rangers inland [attested: OB pp. 52–53, 77–78].

| Time | [lon, lat] | Place | State | Source |
|---|---|---|---|---|
| 07:00 | [-0.9000, 49.4100] | waiting off shore with the 5th Rangers | formed | OB p. 52 |
| 07:35 | [-0.8965, 49.3800] | touchdown, edge of Dog Green | engaged | OB p. 53 |
| 07:40 | [-0.8965, 49.3768] | sea wall | engaged | OB p. 77 |
| 08:30 | [-0.8960, 49.3745] | bluff top above the villas, trenches taken | moving | OB p. 78 |
| 14:00 | [-0.9050, 49.3742] | with the 5th Rangers into Vierville | moving | OB p. 93 |
| 24:00 | [-0.9110, 49.3720] | W and SW of Vierville [inferred, with 5th Rgr] | formed | OB p. 95 |

**rangers-5** — "5th Ranger Battalion", "5 Rgr", infantry (Rangers), battalion, 450 landed
(six companies, A–F). Lt. Col. Max F. Schneider. Waited for the Pointe du Hoc signal until
0715; Rudder's order to land at Vierville sent at 0710 [attested: SUA]; Schneider saw Dog Green
and swung the flotilla east; 13 of 14 craft touched down together on Dog White (about 0745) and
reached the sea wall with 5–6 losses; "Tallyho"; across about 0810, up by 0830, 8 lost. Stopped
by hedgerow MGs at the coastal highway south of the bluff; four hours of flanking attempts; at
1400 followed the highway into Vierville; at 1700 the main force came up to C/116 west of
Vierville and an attack was planned and called off; held Vierville at night. B Company went
into Vierville early with C/116; a platoon of A (1st Lt. Charles H. Parker Jr.) went round to
Vaumicel, then overland to the Rangers' highway position at Pointe du Hoc, arriving about 2100
[attested: OB pp. 52–53, 61, 93–96].

| Time | [lon, lat] | Place | State | Source |
|---|---|---|---|---|
| 07:15 | [-0.8950, 49.4150] | starts in toward Dog Green | moving | OB p. 52 |
| 07:45 | [-0.8905, 49.3780] | touchdown, Dog White, two waves | moving | OB p. 53 |
| 07:55 | [-0.8905, 49.3750] | sea wall | formed | OB p. 61 |
| 08:30 | [-0.8905, 49.3730] | on the bluff top, reorganizing | formed | OB p. 61 |
| 10:30 | [-0.8930, 49.3712] | at the coastal highway, stopped by MGs to the south | engaged | OB p. 93 |
| 14:00 | [-0.9000, 49.3730] | gives up southward; moves along the highway into Vierville | moving | OB p. 93 |
| 17:00 | [-0.9110, 49.3755] | comes up to C/116 W of Vierville | engaged | OB p. 94 |
| 24:00 | [-0.9100, 49.3725] | defensive positions W and SW of Vierville | formed | OB p. 95 |

**rangers-5-a-parker** (optional) — "Parker's platoon, A/5th Rangers", 24 men with 12
prisoners at the end. Off the bluff about 0830, stopped near the Château de Vaumicel till
about noon; left at 1430; through Englesqueville; about 2100 joined the 2nd Rangers' highway
position at Pointe du Hoc [attested: OB pp. 93–96].

| Time | [lon, lat] | Place | State | Source |
|---|---|---|---|---|
| 08:30 | [-0.8905, 49.3730] | bluff top, goes SW alone | moving | OB p. 93 |
| 10:00 | [-0.9095, 49.3700] | stopped by hedgerow fire near the Château de Vaumicel | engaged | OB p. 93 |
| 12:00 | [-0.9095, 49.3684] | at the château with a B/116 platoon | formed | OB p. 94 |
| 14:30 | [-0.9095, 49.3684] | leaves for the Ranger assembly area | moving | OB p. 96 |
| 17:00 | [-0.9517, 49.3730] | past Englesqueville [time inferred] | moving | OB p. 96 |
| 19:00 | [-0.9750, 49.3850] | stopped south of the Point, fights its way out [inferred position] | engaged | OB p. 96 |
| 21:00 | [-0.9880, 49.3905] | joins the 2nd Rangers' highway position | formed | OB p. 96 |

### 3.4 16th Regimental Combat Team (1st Division)

Commander Col. George A. Taylor. Losses about 1,000 [attested: OB p. 108]. Company figures
for the day: E/16 105 casualties, G/16 63, K/16 53; L/16 down to 125 men [attested: OB pp.
48–49, 54].

**inf16-2** — "2nd Battalion, 16th Infantry", "2/16", infantry, battalion, about 900. Lt. Col.
Herbert C. Hicks Jr. First wave E and F (0631) drifted east onto Fox Green, scattered over
800 yd; only one section each reached Easy Red. G landed on target at 0700 between E-1 and E-3
and with Spalding's section of E made the main 16th penetration 0730–0830, up a small draw
500 yd west of E-3 (Capt. Joseph T. Dawson grenaded the MG at its head). G inland about 0900;
fought two hours for the German bivouac a quarter-mile west of Colleville (about 0930–1130);
into the west edge of Colleville after noon; on the defensive about 1300–1500; relieved by
2/18 about 1500 but never got further into Colleville; suffered 8 casualties from naval fire
on the village. Hicks's 50 men of E (with Spalding) reached the coastal highway about noon,
then fell back toward Colleville [attested: OB pp. 48, 53–54, 66–71, 98, 100].

| Time | [lon, lat] | Place | State | Source |
|---|---|---|---|---|
| 06:31 | [-0.8460, 49.3650] | E and F touch down, mostly Fox Green | engaged | OB p. 48 |
| 07:00 | [-0.8530, 49.3665] | G touches down 500 yd W of E-3, Easy Red | engaged | OB p. 53 |
| 07:30 | [-0.8530, 49.3635] | at the shingle; gapping wire under MG fire | engaged | OB p. 66 |
| 08:30 | [-0.8540, 49.3600] | G on the bluff crest | moving | OB p. 69 |
| 09:30 | [-0.8530, 49.3510] | at the German bivouac W of Colleville | engaged | OB p. 98 |
| 12:30 | [-0.8495, 49.3490] | west edge of Colleville, first houses | engaged | OB p. 98 |
| 15:00 | [-0.8500, 49.3492] | on the defensive; 2/18 comes up | engaged | OB p. 98 |
| 24:00 | [-0.8500, 49.3492] | same | formed | OB pp. 98, 100 |

**inf16-e-spalding** — "Spalding's section, E/16", 23 men by the bluff top. 2d Lt. John M.
Spalding. Landed first wave on Easy Red near the ruined house; up beside G; captured a Polish
soldier; turned west along the bluff crest and took WN64 from the rear in two hours (21
prisoners, no losses); joined other E men about 1100 and went south for Colleville; at the
highway about noon [attested: OB pp. 66, 69–71, 100]. Company-level; a good marker for the
map's first penetration.

| Time | [lon, lat] | Place | State | Source |
|---|---|---|---|---|
| 06:35 | [-0.8530, 49.3635] | shingle by the ruined house, Easy Red | engaged | OB p. 66 |
| 08:30 | [-0.8550, 49.3600] | top of the bluff | moving | OB p. 69 |
| 09:00 | [-0.8600, 49.3620] | rear of WN64 | engaged | OB p. 69 |
| 11:00 | [-0.8618, 49.3642] | WN64 neutralized; 21 prisoners; turns S | formed | OB p. 71 |
| 12:00 | [-0.8560, 49.3495] | coastal highway | moving | OB p. 100 |

**inf16-1** — "1st Battalion, 16th Infantry", "1/16", infantry, battalion, about 900.
Commander Lt. Col. Edmund F. Driscoll (not in my sources) [modern]. Landed on time 0740–0800
between E-1 and E-3; A just east of E-1 lost 48 men to mines and fire below WN64; B and C up
the G/16 route to the crest by 0930; B and C at the highway near the bivouac by 1300, 300 yd
further south by dark; A fought a MG nest in the E-1 woods until the afternoon [attested: OB
pp. 54, 73, 100].

| Time | [lon, lat] | Place | State | Source |
|---|---|---|---|---|
| 07:40 | [-0.8580, 49.3685] | touchdown, Easy Red between E-1 and E-3 | moving | OB p. 54 |
| 08:00 | [-0.8580, 49.3650] | shingle | engaged | OB p. 54 |
| 09:30 | [-0.8545, 49.3600] | B and C on the crest (G/16's route) | moving | OB p. 73 |
| 13:00 | [-0.8540, 49.3505] | B and C at the coastal highway near the bivouac | engaged | OB p. 100 |
| 24:00 | [-0.8545, 49.3480] | 300 yd S of the highway [inferred] | formed | OB p. 100 |

**inf16-3** — "3rd Battalion, 16th Infantry", "3/16", infantry, battalion, about 900.
Commander Lt. Col. Charles T. Horner Jr. (not in my sources) [modern]; command group landed
west, out of touch for hours; Capt. Kimball R. Richmond (I/16) senior on Fox Green. I and L
meant for Fox Green: I went toward Port-en-Bessin, lost 90 min, landed about 0800; L landed
about 0700 (30 min late) beyond Fox Green under the cliff-like bluff, the only first-wave
company able to act as a unit. L (Lt. Robert R. Cutler Jr. after the CO was killed) went up
the draw west of WN60; with K, I, Klenk's party of L and E/116, tanks, M's weapons and a
destroyer, took WN60 about 0900 (31 prisoners). Then about 100 men went inland; patrols to
Cabourg captured; afternoon into le Grand-Hameau; 17 tanks came up in the evening; at night
blocking the coastal highway at le Grand-Hameau [attested: OB pp. 48–49, 54, 73–75, 101].

| Time | [lon, lat] | Place | State | Source |
|---|---|---|---|---|
| 07:00 | [-0.8290, 49.3610] | L touches down beyond the E end of Fox Green; K lands Fox Green | engaged | OB pp. 49, 54 |
| 07:10 | [-0.8290, 49.3578] | L under the bluff, Fox Red | formed | OB p. 49 |
| 08:00 | [-0.8340, 49.3565] | L moves W below the WN60 strongpoint; I lands | engaged | OB pp. 54, 73 |
| 09:00 | [-0.8323, 49.3552] | WN60 taken | formed | OB p. 75 |
| 10:00 | [-0.8340, 49.3530] | reorganizing on the high ground behind the bluff | formed | OB p. 101 |
| 15:00 | [-0.8174, 49.3496] | into le Grand-Hameau | moving | OB p. 101 |
| 24:00 | [-0.8174, 49.3496] | blocking the coastal highway at le Grand-Hameau | formed | OB p. 101 |

### 3.5 Tanks

**tank-741** — "741st Tank Battalion", "741 Tk", armour, battalion, 48 Shermans (B and C DD,
A standard) at the start. Lt. Col. Robert N. Skaggs (not in my sources) [modern]. B and C
launched at H-50 (0540) 6,000 yd out; of 32 DDs, 2 swam in and 3 were beached from an LCT with
a broken ramp; of A's 16, 2 lost far off shore and 3 hit soon after beaching; "the surviving
third of the battalion" fought between E-1 and E-3 [attested: OB pp. 39, 42]. Commander ashore
0820, his radio drowned [attested: OB p. 80]. 1100 Taylor ordered all tanks to E-3: 3 arrived,
2 knocked out [attested: OB p. 81]. 1700 all remaining tanks ordered inland via E-1; four in
the failed attempt on Saint-Laurent [attested: OB p. 104]. Losses: about 2/3 of tanks lost
[inferred from OB pp. 39, 42]. Draw the DDs as a separate block that disappears at sea.

| Time | [lon, lat] | Place | State | Source |
|---|---|---|---|---|
| 05:40 | [-0.8500, 49.4140] | DD companies launched 6,000 yd out | moving | OB p. 39 |
| 06:00 | [-0.8500, 49.3950] | DDs founder (27 of 32) | destroyed | OB p. 39 |
| 06:30 | [-0.8560, 49.3650] | survivors and A Co land between E-1 and E-3 | engaged | OB p. 42 |
| 11:00 | [-0.8460, 49.3625] | at E-3; two knocked out going up | engaged | OB p. 81 |
| 17:00 | [-0.8640, 49.3620] | up E-1 | moving | OB p. 104 |
| 20:00 | [-0.8740, 49.3600] | at Saint-Laurent with the 115th | engaged | OB p. 104 |

**tank-743** — "743rd Tank Battalion", "743 Tk", armour, battalion, 48 Shermans plus 8 tank
dozers. Lt. Col. John S. Upham Jr. ("shot down as he walked over to a tank" to direct its fire, OB p. 81;
wounded, not killed, by later accounts [modern]). All 32 DDs carried in to the beach by LCT because of the sea. B (Dog Green) lost
its CO's LCT and four officers; 8 of 16 tanks landed; C (Dog White) and A (Dog Red/Easy Green,
with the dozers) landed without initial losses [attested: OB pp. 39, 42, 80–81]. Destroyer
Carmick worked with tanks on the promenade road fighting west toward D-1 [attested: OB p. 81].
Bivouacked near Vierville at night [attested: OB p. 106].

| Time | [lon, lat] | Place | State | Source |
|---|---|---|---|---|
| 06:25 | [-0.8960, 49.3790] | B, C (DD by LCT) touch down, Dog Green and Dog White | engaged | OB pp. 31, 42 |
| 06:30 | [-0.8790, 49.3740] | A with dozers, Dog Red and Easy Green | engaged | OB p. 32 |
| 09:00 | [-0.8960, 49.3768] | along the shingle and promenade road, firing at the bluffs | engaged | OB p. 81 |
| 21:00 | [-0.9040, 49.3750] | up D-1 to Vierville | moving | OB p. 106 |
| 24:00 | [-0.9020, 49.3730] | bivouac near Vierville [inferred position] | formed | OB p. 106 |

**tank-745-b** — "B Company, 745th Tank Battalion", 16 tanks; landed Fox Green 1630, up F-1
by 2000, three lost to mines [attested: OB p. 106]. Then at Formigny on 7 June (outside window).

| Time | [lon, lat] | Place | State | Source |
|---|---|---|---|---|
| 16:30 | [-0.8340, 49.3590] | lands Fox Green | moving | OB p. 106 |
| 20:00 | [-0.8340, 49.3530] | on the high ground above F-1 | formed | OB p. 106 |

### 3.6 Engineers

**engr-setf** — "Special Engineer Task Force (gap teams)", "SETF", engineers, about 16 assault
teams + support teams of about 41 men each (army + 13-man Navy Combat Demolition Units),
about 1,000 [inferred: 16 × 41 + support]; 146th Engineer Combat Bn (116th's half) and 299th
(16th's half); 16 tank dozers. Due H+3 to H+8 (0633–0638). Half the teams 10 min or more late;
only five on their sector; most carried east; 6 of 16 dozers reached the beach working, 3 at
once disabled. Result: six complete gaps and three partial (only two in the 116th's half, four
on Easy Red); one marked. Casualties 41 percent, most in the first half-hour [attested: OB pp.
31–32, 42–43]. In the afternoon, as the tide fell, they completed three partial gaps and four
new; by evening 13 gaps open and marked, about 35 percent of obstacles cleared [attested: OB pp.
102–103]. Track: one block spread along the tidal flat from Dog White to Fox Green.

| Time | [lon, lat] | Place | State | Source |
|---|---|---|---|---|
| 06:33 | [-0.8650, 49.3700] | touch down along the beach, mostly E of target | engaged | OB p. 42 |
| 07:00 | [-0.8650, 49.3685] | among the obstacles; gaps blown on Easy Red | engaged | OB p. 43 |
| 08:00 | [-0.8650, 49.3675] | tide over the obstacles; teams at the shingle | formed | OB p. 43 |
| 14:00 | [-0.8650, 49.3690] | back on the falling tide clearing obstacles | engaged | OB p. 102 |
| 20:00 | [-0.8650, 49.3690] | 13 gaps marked | formed | OB p. 103 |

**engr-brigade** (optional) — "Provisional Engineer Special Brigade Group (5th and 6th ESB)",
Brig. Gen. William M. Hoge; with the 37th, 149th, 121st, 112th Combat Bns. 37th bulldozed the
first gap east of E-1 about 1000; road up the west slope of E-1 1200–1300; 121st opened D-1 in
the afternoon; 336th walked from D-1 to F-1, 1500–1700, and built the F-1 road [attested: OB
pp. 32, 81, 103–106].

### 3.7 Later regiments

**inf18** — "18th Infantry (1st Division)", "18 Inf", infantry, regiment, about 3,100
[inferred: three battalions]. Col. George A. Smith Jr. (not in my sources) [modern]. Due 0930
on Easy Red; 2/18 landed just W of E-1 shortly after 1000; with a destroyer took the last
pillbox at E-1 about 1130 (20 prisoners); 22 LCVPs, 2 LCI(L), 4 LCT lost to obstacles; 1/18
and 3/18 not ashore until about 1300 because the 115th landed on top of them. Wyman turned each
battalion to the 16th's missions: 2/18 toward Colleville, by 1500 passing west of G/16, at dark
500 yd S and SE of Colleville; 1/18 cleared two platoons of Germans at the head of E-1 till late
afternoon, at midnight reported near the Saint-Laurent–Colleville road; 3/18 at midnight still
short of the coastal highway [attested: OB pp. 81–85, 100–101]. Show by battalion if the map
wants it; regiment is enough by the brief.

| Time | [lon, lat] | Place | State | Source |
|---|---|---|---|---|
| 09:30 | [-0.8660, 49.4000] | first wave passes the line of departure, congestion | moving | OB p. 81 |
| 10:15 | [-0.8660, 49.3672] | 2/18 lands just W of E-1 | engaged | OB p. 83 |
| 11:30 | [-0.8637, 49.3644] | last E-1 pillbox surrenders | formed | OB p. 83 |
| 13:00 | [-0.8640, 49.3665] | 1/18 and 3/18 land | moving | OB p. 85 |
| 15:00 | [-0.8540, 49.3520] | 2/18 passing W of G/16 toward Colleville | moving | OB p. 100 |
| 24:00 | [-0.8440, 49.3445] | 2/18 500 yd S/SE of Colleville; 1/18 near the St-Laurent–Colleville road; 3/18 short of the highway | formed | OB pp. 100–101 |

**inf115** — "115th Infantry (29th Division)", "115 Inf", infantry, regiment, about 3,100.
Col. Eugene N. Slappey. Due 1030 on Dog Red and Easy Green; could not find their control vessel
and all three battalions came in together on Easy Red at E-1 just before noon on top of the 18th;
off the beach about 1400, mostly east of the draw; 2/115 spent the afternoon at Saint-Laurent
against about a company; naval fire on the village at dusk hit it; drawn south of the village
for the night with 1/115 near the Formigny road; 3/115 short of the Saint-Laurent–Colleville
road; Slappey went inland at 1600 to find his battalions [attested: OB pp. 84–85, 97–98].

| Time | [lon, lat] | Place | State | Source |
|---|---|---|---|---|
| 11:30 | [-0.8650, 49.3672] | lands on Easy Red at E-1 | moving | OB p. 84 |
| 14:00 | [-0.8600, 49.3620] | off the beach E of E-1 | moving | OB p. 85 |
| 16:00 | [-0.8740, 49.3600] | 2/115 at Saint-Laurent | engaged | OB p. 98 |
| 24:00 | [-0.8790, 49.3545] | S of Saint-Laurent near the Formigny road [inferred] | formed | OB p. 98 |

**inf26** — "26th Infantry (1st Division)", "26 Inf", infantry, regiment, about 3,100. Col.
John F. R. Seitz (not in my sources) [modern]. In Force "B"; transport area 1300; ordered to land
1800 near E-3; ashore by 2100; 3/26 to a defensive position on the Saint-Laurent–Formigny road,
2/26 behind it; 1/26 up east of E-3 to cover the 16th's left; moving during the night
[attested: OB p. 101].

| Time | [lon, lat] | Place | State | Source |
|---|---|---|---|---|
| 13:00 | [-0.8600, 49.5500] | arrives in the transport area | formed | OB p. 101 |
| 18:00 | [-0.8440, 49.3650] | starts landing near E-3 | moving | OB p. 101 |
| 21:00 | [-0.8440, 49.3610] | ashore | formed | OB p. 101 |
| 24:00 | [-0.8820, 49.3500] | 3/26 moving to the St-Laurent–Formigny road [inferred] | moving | OB p. 101 |

### 3.8 Artillery (for completeness)

The artillery came in late and badly: 111th FA Bn (116th) lost all but one of 12 howitzers in
DUKWs, its commander Lt. Col. Thornton L. Mullins killed fighting as infantry at les Moulins;
7th FA Bn lost six on DUKWs, fired the only artillery mission of the day at 1615 near
Colleville; 58th and 62nd Armored FA Bns fired from LCTs before H-hour, landed from noon; 32nd
FA Bn northeast of Saint-Laurent in the evening; 26 guns lost [attested: OB pp. 79–80, 106–107].
The navy was the artillery: see §6.

## 4. Pointe du Hoc

Plan: D, E and F of the 2nd Rangers under Lt. Col. James E. Rudder (commanding the Provisional
Ranger Force) to land at H-hour, E and F on the east side of the Point and D on the west, climb
85–100 ft cliffs with rocket-fired grapnels, ropes, toggle ropes, rope ladders, sectional steel
ladders and four DUKWs with 100-ft fire ladders; destroy six 155-mm guns; cut the
Grandcamp–Vierville highway; wait for the 116th from Vierville. If no success signal by H+30
(0700; the Ranger Force "B" waited until 0715), the 5th Rangers and A/B of the 2nd would land on
Dog Green and come overland [attested: OB pp. 30, 88; SUA, plan]. The battery had been bombed on
15 April, 22 May and 4 June, by the RAF on the night of 5/6 June, by 18 Ninth AF mediums at
0610, and shelled by Texas from 0550 [attested: SUA, plan; OB pp. 27–29]. German garrison was
estimated at 125 infantry and 85 artillerymen [attested: SUA, plan]. Strength of the Ranger
assault force: "about 225 men, including a headquarters detachment" [attested: SUA, plan]; OB
says "about 200" [attested: OB p. 87]. Use 225.

**What went wrong on the run in.** The flotilla headed too far east (toward Pointe de la
Percée); when corrected it ran west a few hundred yards off the cliffs under fire from
strongpoints "along three miles of coast" and landed 40 minutes late, all on the east side.
One LCA swamped soon after leaving the transport area; one supply boat sank 15 minutes out, the
other jettisoned the packs; one DUKW was hit by 20-mm fire (5 of 9 aboard killed or wounded)
[attested: SUA, approach; OB p. 88]. HMS Talybont closed and raked the cliffs 0645–0700;
Satterlee, 2,500 yd off, swept the cliff top [attested: SUA]. At 0710, as the first craft
grounded, radio silence was broken to order Schneider to land at Vierville [attested: SUA].

**rangers-2-def** — "2nd Ranger Battalion, D, E and F Companies (Rudder)", "2 Rgr (D-E-F)",
infantry (Rangers), three companies + HQ, 225. Commander Rudder (wounded twice on D-Day:
[modern: Harrison p. 322 n. 81, DSC citation]). Company commanders: D Capt. Duke Slater's
company went in under 1st Lt. George F. Kerchner after Slater's LCA swamped (Slater not named
in my sources) [modern]; E Capt. Gilbert Baugh (not named in my sources) [modern]; F Capt. Otto
Masny [attested: SUA]. 1st Sgt. Leonard G. Lomell (D) wounded in the side landing and carried on
[attested: SUA]. Should be drawn as one block until the top of the cliff, then split into the
"Point" group (CP, wounded, the fight at the AA position) and the "highway" group (D, E, F
parties, then Parker's platoon).

| Time | [lon, lat] | Place | State | Source |
|---|---|---|---|---|
| 04:30 | [-0.9500, 49.5550] | LCAs leave the transports (western end of the transport area) [inferred] | moving | SUA |
| 06:30 | [-0.9330, 49.4020] | off Pointe de la Percée: the wrong point; turn west | moving | SUA; OB p. 88 |
| 06:50 | [-0.9600, 49.4000] | running W a few hundred yards off the cliffs under fire | moving | SUA |
| 07:10 | [-0.9870, 49.3968] | 9 LCAs touch down on a 400–500-yd front E of the Point | engaged | SUA; OB p. 88 |
| 07:20 | [-0.9875, 49.3965] | first men over the cliff edge (within 5–10 min) | engaged | SUA; OB p. 88 |
| 07:45 | [-0.9885, 49.3965] | all boat teams up; CP to the cliff top; "PRAISE THE LORD" sent | formed | SUA; OB p. 91 |

**rangers-2-point** — "Rangers on the Point (Rudder's CP)", from about 07:45; perhaps 80–100
men in the day including wounded [inferred]. The guns were gone from the casemates. Snipers in
the ruins all day; three or four Germans held the concrete OP at the tip; the AA position just
west of the Point swept it with fire; a dozen men sent against it at about 0745 were captured
but one by a counterattack from tunnels; a second party (riflemen + mortar section) was nearly
all killed or wounded by artillery; 15–20 lost in the two attempts. Two counterattacks from the
direction of Saint-Pierre-du-Mont in the afternoon were stopped, one by the last mortar.
NSFCP No. 1 in touch with Satterlee from 0728; blinker after radio drew artillery fire. Between
noon and 1300 Rudder sent "Located Pointe du Hoe — mission accomplished — need ammunition and
reinforcements — many casualties"; about 1500 Huebner's answer via the destroyer: "No
reinforcements available." 1350 Barton asked for a boat for the wounded; at 1430 its boat was
driven off by MG fire [attested: SUA; OB pp. 91, 87].

| Time | [lon, lat] | Place | State | Source |
|---|---|---|---|---|
| 07:45 | [-0.9885, 49.3965] | CP in a crater near the cliff edge [inferred position] | engaged | SUA |
| 08:00 | [-0.9905, 49.3972] | party sent at the AA position W of the Point captured | engaged | OB p. 91 |
| 15:00 | [-0.9885, 49.3965] | counterattacks from St-Pierre-du-Mont stopped | engaged | OB p. 91 |
| 24:00 | [-0.9885, 49.3965] | holding the Point | engaged | SUA |

**rangers-2-highway** — "Rangers at the highway (D, E, F parties)", about 50 at first rising
toward 60–70 with stragglers, then about 20 of Parker's 5th Rangers at 2100 [inferred from OB
pp. 89–91, 96]. About 36 of D and E and a dozen of F reached the blacktop "shortly after 0800";
15 killed or wounded on the way; defensive position in the fields south of the road with a block
toward Grandcamp. About 0900 a two-man patrol (1st Sgt. Lomell, S/Sgt. Jack E. Kuhn) went 250 yd
down a double-hedgerowed lane south of the highway and found five 155s in a camouflaged field
position, laid toward Utah, ammunition ready, no crews; Lomell put thermite grenades in the
recoil mechanism of two; a second patrol finished the rest and set the powder on fire [attested:
SUA; OB p. 91]. About 1600 Lomell saw about 50 Germans moving through an orchard from the
direction of the Point; they passed [attested: SUA]. Rudder kept the highway force out
overnight, expecting the 5th Rangers and the 116th along the Vierville road [attested: SUA]. At
about 2330 the first German night attack hit the angle between D and E south of the road; about
0100 a stronger second attack with whistles and shouted "roll call"; about 0300 a third broke
E's line and the highway force withdrew to the Point (about 50 men arrived; about 20 of E's 2nd
platoon taken prisoner; a dozen of D left hidden in a ditch) [attested: SUA, "The German night
attack"]. The 0300 attack and the withdrawal fall after the map's 01:00 end; on D+1 Rudder had
about 90 men able to bear arms [attested: SUA].

| Time | [lon, lat] | Place | State | Source |
|---|---|---|---|---|
| 07:50 | [-0.9890, 49.3945] | moving S across the cratered ground and the farm on the exit road | moving | SUA |
| 08:10 | [-0.9880, 49.3905] | at the highway (D514); position in the fields S of it [inferred position ±200 m] | formed | OB p. 91 |
| 09:00 | [-0.9910, 49.3880] | Lomell and Kuhn's patrol finds and disables the guns [inferred ±250 m] | engaged | SUA |
| 16:00 | [-0.9880, 49.3905] | German party of 50 seen passing | formed | SUA |
| 21:00 | [-0.9880, 49.3905] | Parker's platoon joins | formed | OB p. 96 |
| 23:30 | [-0.9895, 49.3895] | first night attack on the D–E angle | engaged | SUA |
| 01:00 (7th) | [-0.9895, 49.3895] | second night attack | engaged | SUA |

**ger-pdh-guns** — "Pointe du Hoc battery guns (2./HKAA 1260)", artillery, battery, 5 (or 6)
× 155 mm GPF, unmanned when found. The unit name (2nd battery, Heeres-Küsten-Artillerie-
Abteilung 1260) is not in my sources [modern, commonly given]. Static block at the gun site:
formed until 09:00, destroyed at 09:00–09:30 [attested: SUA].

**German counterattacks at the Point.** Harrison: "a series of counterattacks by the 1st
Battalion, 914th Regiment, that would keep them in a state of siege for two days, and reduce
their combat effectives to about ninety" [modern: Harrison p. 322]. en Wikipedia puts the 2nd
Battalion of GR 914 "behind the gun emplacement at Pointe du Hoc" [modern: en Wikipedia, 352nd
ID]. I would draw **gr914-1** "I./Grenadier-Regiment 914", label "I/914", infantry, battalion,
about 600 [inferred], coming from the south (Saint-Pierre-du-Mont and the area south of the
highway) and say "1st or 2nd Battalion" in the note.

| Time | [lon, lat] | Place | State | Source |
|---|---|---|---|---|
| 06:00 | [-0.9800, 49.3750] | S of the highway, toward Saint-Pierre-du-Mont/Cricqueville [inferred] | formed | Harrison p. 322 |
| 14:00 | [-0.9815, 49.3894] | counterattack from the St-Pierre-du-Mont direction on the Point | engaged | OB p. 91; SUA |
| 23:30 | [-0.9880, 49.3870] | night attack on the highway force from the S and SW | engaged | SUA |

## 5. German units

### 5.1 Who held Omaha

- The 352nd Infantry Division (Generalleutnant Dietrich Kraiss) moved forward from the
  Saint-Lô area and took over the coast from Isigny to east of Bayeux by 19 March 1944; the
  716th Division's 726th Regiment stayed in its strongpoints, attached to the 352nd (less its
  2nd Battalion); "with the doubling of the troops on the coast, the former battalion sectors of
  the 716th Division became regimental sectors"; one regiment (the 915th, rotated, from 20 May)
  plus the Fusilier battalion was corps reserve near Bayeux [modern: Harrison pp. 257–258 and
  n. 72]. Allied intelligence missed it [modern: Harrison p. 319]; OB still believed in 1945
  that it had come forward recently, and lists prisoners from the 726th and all three 352nd
  regiments by midmorning [attested: OB p. 110].
- Allied estimate of the strongpoint garrisons: a reinforced battalion, 800–1,000 men
  [attested: OB p. 26]. en Wikipedia: "five companies of infantry ... at 15 strongpoints"
  [modern]. de Wikipedia names 2./GR 916 around WN63 [modern].
- The 352nd's strength: 12,020 men, 6,800 of them combat troops [modern: en Wikipedia]. At
  midnight Kraiss reported casualties of about 1,200, "nearly one-fifth of his combat
  effectives", and "in the coastal positions ... a total loss of men and equipment" [modern:
  Harrison p. 334, from the 352nd telephone diary].
- **Conflict.** en Wikipedia (after Badsey & Bean) has "the third battalion of the 726th
  Grenadier Regiment, defending Draw F-1" reporting at 0735 [modern]; Harrison puts the 3rd
  Battalion of the 726th in the Grandcamp sector [modern: Harrison p. 319 n. 75]. I would not
  name a 726th battalion on the map at Omaha; call the block "coastal companies (726th and
  916th GR)".

### 5.2 Blocks

**ger-352-hq** — "352. Infanterie-Division HQ (Kraiss)", "352 ID", headquarters, division.
Generalleutnant Dietrich Kraiss; Ia (G-3) Oberstleutnant Fritz Ziegelmann. Static at its CP
(Le Molay-Littry is commonly given [modern]; not in my texts). Its picture of the day, from
Harrison and OB (German side, from the Seventh Army war diary and the telephone diary):
0400 the 915th ordered toward Carentan–Isigny; morning: "penetrations in the forward positions
of the 352d Infantry Division were reported [at 0925] but were not regarded as dangerous";
noon: LXXXIV Corps says the landings from the Vire to NE of Bayeux "had been completely
smashed"; 1335: "the Allied assault had been hurled back into the sea; only at Colleville was
fighting still under way"; 1800: Allied forces had infiltrated the strongpoints and reached the
line Colleville–Louvières–Asnières with armour; midnight: Kraiss's report of 1,200 casualties
[attested: OB pp. 113–114; modern: Harrison pp. 330, 334].

**ger-gr916** — "Grenadier-Regiment 916 (Goth)", "GR 916", infantry, regiment (on Omaha: its
2nd Battalion plus the coastal companies; its 1st Battalion defended le Hamel on Gold
[modern: Harrison p. 321]). Oberst Ernst Goth [modern: en Wikipedia]. CP location not found
(Trévières is often given) [modern, unverified]. Reported landings frustrated but casualties
mounting from naval fire, asked for reinforcements [modern: Harrison p. 320]. Reinforced early
afternoon by II/915 and an AT company; in the evening by the division's engineer battalion
[modern: Harrison pp. 330, 334].

| Time | [lon, lat] | Place | State | Source |
|---|---|---|---|---|
| 06:00 | [-0.8800, 49.3500] | II/916 behind the beach, Saint-Laurent–Colleville–Formigny [inferred] | formed | Harrison p. 320 |
| 09:00 | [-0.8700, 49.3550] | engaged in the hedgerows S of the bluffs [inferred] | engaged | OB pp. 92–98 |
| 18:00 | [-0.8800, 49.3450] | holding Saint-Laurent, Colleville and the Formigny road [inferred] | engaged | OB pp. 97–101 |
| 24:00 | [-0.8989, 49.3367] | battalion HQ troops at Formigny (still there on 7 June) | engaged | en Wikipedia; Harrison p. 337 |

**ger-coast-west** — "Coastal garrison, WN66–WN74 (726th and 916th GR companies)", infantry,
about 2 companies, about 400 [inferred from "five companies" over 15 WN]. Track = static at the
D-1/D-3 strongpoints: formed → engaged 06:30 → D-1 group destroyed 13:00 (naval fire, 30
prisoners) and WN73 at about 17:00 (69 dead) → D-3 group still engaged at 24:00.

**ger-coast-east** — "Coastal garrison, WN60–WN65", about 3 companies, about 600 [inferred].
WN61 out about 0710 (DD tank) or by 0905; WN60 taken about 0900; WN64 by about 1000–1100; WN65
about 1130; WN62/E-3 resisting into the afternoon (de Wikipedia: 1435).

| Time | [lon, lat] | Place | State | Source |
|---|---|---|---|---|
| 06:30 | [-0.8480, 49.3605] | WN60–WN65 manned | engaged | OB p. 48 |
| 09:00 | [-0.8480, 49.3605] | WN60 and WN61 lost | engaged | OB p. 75; en Wikipedia |
| 11:30 | [-0.8476, 49.3600] | E-1 strongpoints lost; WN62 still firing | engaged | OB p. 83 |
| 15:00 | [-0.8476, 49.3600] | E-3 cleared by Carmick and Frankford; prisoners come down | destroyed | Morison p. 145 |

**ger-915-2** — "II./Grenadier-Regiment 915 with an anti-tank company", "II/915", infantry,
battalion + 12 self-propelled 75-mm AT guns, about 700 [inferred]. Split off from Kampfgruppe
Meyer's march toward Crépon after Kraiss, about 1100, saw a two-pronged threat to Bayeux from
Saint-Laurent and Meuvaines; attached to the 916th; "moved into the Colleville area in the early
afternoon but reported that their counterattack had been stopped by firm American resistance and
that they had suffered heavy losses" [modern: Harrison p. 330]. Matches OB's "nearest approach
on D Day to a German counterattack made in any strength", the pressure on G/16 at Colleville
about 1300–1500 [attested: OB p. 98]. On 7 June at Formigny [modern: en Wikipedia]. Harrison
contradicts himself later, naming the 2nd Battalion of the 915th among Kampfgruppe Meyer's
remnants near Bayeux on 7 June (p. 338); p. 330 n. 92 says Kampfgruppe Meyer consisted of the 1st
Battalion, the Fusiliers and the assault guns. Gold agent: please note.

| Time | [lon, lat] | Place | State | Source |
|---|---|---|---|---|
| 11:30 | [-0.7800, 49.2900] | splits from KG Meyer S of Bayeux, near Tour-en-Bessin [inferred] | moving | Harrison p. 330 |
| 13:30 | [-0.8400, 49.3420] | arrives SE of Colleville [inferred] | moving | Harrison p. 330 |
| 14:00 | [-0.8460, 49.3480] | counterattack at Colleville stopped | engaged | Harrison p. 330; OB p. 98 |
| 20:00 | [-0.8900, 49.3380] | toward Formigny [inferred from 7 June position] | moving | en Wikipedia |

**Kampfgruppe Meyer (GR 915)** — for the Gold agent only. 0400 ordered from near Bayeux to the
Carentan–Isigny area against reported airborne landings between the Vire and the Douve; the
report proved unfounded as the British broke the 441st Ost Battalion; an hour lost reaching it;
countermarched "almost twenty miles from a point nearly five miles west of the Forêt de Cerisy";
by about 1730 at its assembly area Bazenville–Villiers-le-Sec found the British there; Oberst
Meyer killed; about 90 men escaped [modern: Harrison pp. 321, 330–331]. OB: the 915th "was
ordered on D Day to guard the Carentan area"; elements identified east of Bayeux, at Omaha and
near Isigny [attested: OB p. 110].

**ger-ar352** — "Artillerie-Regiment 352", "AR 352", artillery, regiment: three battalions of
105-mm and one of 150-mm howitzers [attested: OB p. 27]; two battalions committed on the coast
since 26 January [modern: Harrison p. 257 n. 70]. I. Abteilung (Oberstleutnant Wilhelm Ocker)
with observers in WN59, WN61 and WN62 [modern: de Wikipedia]. The afternoon shelling of the beach,
heaviest from Easy Green east in the late afternoon, "was probably due to the 352d Divisional
Artillery"; neither observers nor spotter planes found its batteries [attested: OB pp. 101–102,
110]. Placement of batteries: not found; I would draw one block behind Colleville–Surrain
[-0.8600, 49.3350] and one behind Formigny [-0.9000, 49.3300] [inferred], state "engaged" from
06:30 to 24:00. The 3rd Battalion of the 1716th Artillery Regiment (716th Division) was in the
Grandcamp area, attached to the 352nd [modern: Harrison p. 319 n. 75].

**ger-pi352** — "Pionier-Bataillon 352", engineers, battalion. The division's last reserve, moved
from near Saint-Martin-de-Blagny [-0.9478, 49.2514] and attached in the evening to the 916th
[modern: Harrison p. 334]. Track: 18:00 Saint-Martin-de-Blagny moving → 24:00 near Formigny
[-0.8989, 49.3367] [inferred].

**ger-maisy** — "Maisy battery", artillery, battery, believed 4 × 155 mm (mobile field guns)
[attested: OB p. 23], at [-1.0674, 49.3731]; bombed by mediums H-20 to H-5 and attacked by
fighter-bombers during the day [attested: OB pp. 29, 111]. No record of its fire on Omaha in my
sources; static, "engaged" [inferred].

## 6. Force "O" offshore

Force "O" (Rear Adm. John L. Hall Jr., in Ancon): 7 transports, 8 LSIs, 24 LSTs, 33 LCI(L),
36 LCM, 147 LCT; gunfire and escort 2 battleships, 3 cruisers, 12 destroyers and 105 others
[attested: OB p. 36]. Bombardment group: Texas (flag Rear Adm. Carleton F. Bryant), Arkansas,
HMS Glasgow, French Montcalm (flag Contre-Amiral Jaujard) and Georges Leygues, 8 US destroyers and
3 Hunts [attested: Morison pp. 118–119]. Fire support areas swept to the ten-fathom line 4,000 yd
off [attested: Morison p. 117]. Transports anchored 11 miles out, "a big mistake" given the sea
[attested: Morison p. 119]. Gunfire began 0550 (Texas on PdH and D-1), Arkansas fired on at
0530 [attested: Morison pp. 121–122; SUA]. About 0800 destroyers began closing on their own;
about 0900 Capt. Harry Sanders (Comdesron 18) ordered them in as close as possible; at 0950
Bryant on TBS: "Get on them, men! Get on them! They are raising hell with the men on the beach,
and we can't have any more of that! We must stop it!" [attested: Morison p. 143]. Admiral Hall
named Carmick, Doyle, McCook, Thompson, Frankford, Harding, Emmons, Baldwin and the Hunts
Melbreak, Talybont and Tanatside [modern: Harrison p. 322 n. 80]. Colonel S. B. Mason (1st Div.
chief of staff): "without that gunfire we positively could not have crossed the beaches"
[attested: Morison p. 149]. Only Baldwin was hit (two shells at 0820, 2,700 yd off) [attested:
Morison p. 147]. At nightfall 22 German planes attacked shipping; a bomb fell 35 yd from Arkansas
[attested: OB p. 111].

| id | Ship | Who | Where and when [inferred positions from the distances given] | Rounds | Source |
|---|---|---|---|---|---|
| ship-ancon | USS Ancon (AGC) | Hall, Gerow; V Corps HQ | anchored 0251 in the transport area [-0.8800, 49.5550] all day; Gerow left 2030 | — | OB p. 38; Morison p. 119 |
| ship-augusta | USS Augusta (CA) | Rear Adm. Alan G. Kirk; Lt. Gen. Omar N. Bradley | off the beaches near the transport area [-0.9000, 49.5600]; Kirk sent his gunnery officer and one of Bradley's staff in a PT boat to look | — | OB p. 39 (caption); Morison p. 150 |
| ship-texas | USS Texas (BB) | Bryant | western area [-0.9300, 49.4250] from 0550 (PdH, D-1); brought closer at noon [-0.9100, 49.4000]; 1223–1230 six 14-in. into the D-1 strongpoints | 421 × 14-in., 254 × 5-in. | Morison pp. 121, 148 |
| ship-arkansas | USS Arkansas (BB) | | eastern area [-0.8100, 49.4100]; fired on 0530; 0552 on les Moulins; later Port-en-Bessin batteries | 350 × 12-in. | Morison pp. 121–122, 148 |
| ship-glasgow | HMS Glasgow (CL) | | western area [-0.9100, 49.4300]; 219 rounds on the bluff above les Moulins at H-hour; then S of Grandcamp | 505 × 6-in. | Morison pp. 122, 149 |
| ship-montcalm | FS Montcalm (CL) | Jaujard | eastern area [-0.7900, 49.4050]; Port-en-Bessin, then six targets behind the W end | 174 after the scheduled shoot | Morison pp. 123, 149 |
| ship-georges-leygues | FS Georges Leygues (CL) | | eastern area [-0.8300, 49.4100]; the bluffs at E-3 (today's cemetery) | more than Montcalm | Morison pp. 122, 149 |
| ship-satterlee | USS Satterlee (DD) | Cdr. W. J. Marshall (Comdesdiv 36, aboard) | 2,500 yd off PdH [-0.9850, 49.4190]; NSFCP contact 0728; 70 % of ammunition fired by 1723; relieved 1730 by Barton and Thompson | 164 salvos | SUA; Harrison p. 322; Morison p. 148 |
| ship-thompson | USS Thompson (DD) | Lt. Cdr. Albert L. Gebelin | 2,200 yd off Pointe de la Percée before H-hour [-0.9330, 49.4130]; ~1100 radar station; then Easy Red villa, rocket battery (noon), les Moulins (to 1403); evening OP on Pointe de la Percée; then relieves Satterlee off PdH | 638 | Morison pp. 121, 147 |
| ship-mccook | USS McCook (DD) | Lt. Cdr. Ralph L. Ramey | Vierville–Percée; 0933 two cliff guns (WN74); by 1030 within 1,300 yd [-0.9150, 49.3920]; 1200–1300 D-1 with Texas; 1625 white flag | about 975 | Morison pp. 121, 143–144; OB p. 95 |
| ship-carmick | USS Carmick (DD) | Cdr. Robert O. Beer | ranged Pointe de la Percée to Fox Red, up to 900 yd off [-0.8960, 49.3850]; worked with tanks at D-1; early afternoon at E-3 with Frankford | 1,127 | Morison pp. 122, 144–145; OB p. 81 |
| ship-frankford | USS Frankford (DD) | Lt. Cdr. James L. Semmes; Capt. Harry Sanders (Comdesron 18) | in at 0920 from the transport-area screen; up to 800 yd off [-0.8500, 49.3700]; E-3 early afternoon; back to the screen 1755 | 343 | Morison pp. 143, 145 |
| ship-emmons | USS Emmons (DD) | Cdr. Edward B. Billingsley | 3,000 yd off Port-en-Bessin [-0.7600, 49.3700]; 0537 battery duel; 1537 mortar battery behind Fox Green; Colleville church tower | 767 | Morison pp. 122, 145–146 |
| ship-doyle | USS Doyle (DD) | Cdr. James G. Marshall | east flank, W of Port-en-Bessin; 1048 ordered to close; off Easy Red [-0.8600, 49.3760] | 558 | Morison pp. 122, 146 |
| ship-baldwin | USS Baldwin (DD) | Lt. Cdr. Edgar S. Powell | hit 0820 at 2,700 yd; off the Easy beaches [-0.8650, 49.3920] till 2230 | 660 | Morison p. 147 |
| ship-harding | USS Harding (DD) | Cdr. George G. Palmer | close in; carried Rear Adm. Cook and Maj. Gen. Hardy to observe | 457 | Morison p. 146 |
| ship-barton | USS Barton (DD) | | off PdH in the afternoon [-0.9850, 49.4100]; boat for the wounded 1430 driven off; relieved Satterlee 1730 | | SUA; Harrison p. 322 |
| ship-talybont | HMS Talybont (Hunt) | | 2.7 miles off PdH early; closed and raked the cliffs 0645–0700 [-0.9700, 49.4100] | | SUA |
| ship-tanatside | HMS Tanatside (Hunt) | | bluffs at E-3 before H-hour | | Morison p. 122 |
| ship-melbreak | HMS Melbreak (Hunt) | | Sainte-Honorine, past H-hour | | Morison p. 123 |
| ship-lci91 / lci92 | LCI 91 and 92 | | burnt on Dog White/Dog Red about 0740–0800, still burning at 1600 | | OB pp. 55–56 |

## 7. People

| Person | Role | Hour by hour | Fate on the day | Source |
|---|---|---|---|---|
| Maj. Gen. Leonard T. Gerow | V Corps | Ancon, transport area, all day; first good news reaches Hall 1137; corps' first favourable report to Army 1309; leaves Ancon 2030 for shore | — | OB pp. 38, 87, 101; Morison p. 150 |
| Maj. Gen. Clarence R. Huebner | 1st Div., commanding the assault | afloat; ashore on Easy Red 1900, CP at E-1 | — | OB p. 101 |
| Brig. Gen. Willard G. Wyman | ADC 1st Div. | on Easy Red at E-1 by late morning, turning the 18th's battalions to the 16th's missions; division CP at E-1 | — | OB pp. 85, 100–101 |
| Maj. Gen. Charles H. Gerhardt | 29th Div. | with Force B (Commodore Edgar); left DE Maloy 1705; CP near the Vierville exit in the evening | — | Morison p. 151; OB p. 122 |
| Brig. Gen. Norman D. Cota | ADC 29th Div. | landed 0730 Dog White in LCVP 71 with Canham; walked the sea wall urging men on; up the bluff about 0830–0900, knocked down by a mortar burst that killed two men beside him; into Vierville before 1100 with C/116; after 1300 walked down D-1 to the beach with 4–5 men, took 5 prisoners; along the promenade to les Moulins; then to E-1 where he met Wyman and Slappey (about 1500–1600); at night his HQ in Saint-Laurent | unhurt | OB pp. 53, 59, 61, 85, 94–95; OB p. 122 (HQ St-Laurent on 7 June) |
| Col. Charles D. W. Canham | 116th RCT | landed 0730 Dog White; wounded in the wrist; up the bluff after 0900; through Vierville about noon to the CP SW of the village, isolated; 1830 learns of the beach; near midnight learns 2/ and 3/116 are near St-Laurent | wounded (wrist), stayed | OB pp. 53, 59, 95 |
| Col. George A. Taylor | 16th RCT | landed 0815 Easy Red (first HQ section at 0720 lost the exec and 35 men); "Two kinds of people are staying on this beach, the dead and those who are going to die — now let's get the hell out of here"; CP just below the bluff crest; 1100 orders all tanks to E-3 | — | OB pp. 71, 73, 81 |
| Lt. Col. James E. Rudder | Ranger Force; 2nd Rgr Bn | LCA 888, first to beach at the Point 0710; sheltered in a cave at the foot of the cliff; CP on top about 0745; noon message; kept the highway force out overnight | wounded twice | SUA; Harrison p. 322 n. 81 |
| Lt. Col. Max F. Schneider | 5th Rgr Bn | off shore till 0715; swung the flotilla east; Dog White 0745; "Tallyho" | — | OB pp. 53, 61 |
| Capt. Ralph E. Goranson | C/2nd Rgr | Charlie 0645; cliff 0730; WN73 all day | — | OB pp. 47, 75–77 |
| 1st Sgt. Leonard G. Lomell, S/Sgt. Jack E. Kuhn | D/2nd Rgr | Lomell wounded landing; highway shortly after 0800; the guns about 0900; 1600 the German party; night attacks | Lomell wounded | SUA |
| 2d Lt. John M. Spalding | E/16 section | first wave Easy Red; up beside G; WN64 from the rear; Colleville | — | OB pp. 66, 69–71 |
| Capt. Joseph T. Dawson | G/16 | grenaded the MG at the head of the little draw, opening the 16th's route about 0800 | — | OB pp. 66–69 |
| Capt. Taylor N. Fellers | A/116 | Dog Green 0636 | killed | OB p. 47 |
| Capt. Laurence A. Madill | E/116 | Fox Green; "Senior non-com, take the men off the beach" | killed | OB p. 48 |
| Maj. Sidney V. Bingham Jr. | 2/116 | Dog Red 0700; the house at D-3; inland toward St-Laurent | — | OB pp. 51–52, 97 |
| Lt. Col. Thornton L. Mullins | 111th FA Bn | "To hell with our artillery mission. We've got to be infantrymen now"; at les Moulins | killed by a sniper | OB p. 80 |
| Lt. Col. John S. Upham Jr. | 743rd Tank Bn | on the western beach | shot (wounded) | OB p. 81 |
| Col. Benjamin B. Talley | V Corps asst. chief of staff | in a DUKW 500–1,000 yd off shore, reporting to Gerow; first good news 1055, received 1225–1243 | — | OB p. 87; Harrison p. 320 |
| Rear Adm. John L. Hall Jr. | Force O | Ancon | — | OB p. 36 |
| Rear Adm. Alan G. Kirk | Western Naval Task Force | Augusta | — | Morison p. 150 |
| Lt. Gen. Omar N. Bradley | First Army | Augusta; worried enough to consider sending Force B to Utah or the British beaches (Morison) | — | Morison p. 150 |
| Rear Adm. Carleton F. Bryant | bombardment group | Texas; the 0950 order | — | Morison p. 143 |
| Generalleutnant Dietrich Kraiss | 352nd ID | division CP; ~1100 sees the threat to Bayeux from St-Laurent and Meuvaines, splits II/915 off; midnight report to Marcks | — | Harrison pp. 330, 334 |
| Oberst Ernst Goth | GR 916 | commanded on Omaha | — | en Wikipedia (not in my 1945–51 texts) |
| Oberstleutnant Fritz Ziegelmann | Ia (G-3), 352nd ID | at the division CP; postwar author of MS B-432/433/434 ("considerably exaggerated" on KG Meyer: Harrison p. 331 n. 93) | — | Harrison |
| Oberst Meyer | GR 915, Kampfgruppe Meyer | march to Isigny and back; near Bazenville | killed | Harrison p. 331 |
| General der Artillerie Erich Marcks | LXXXIV Corps | St-Lô; told Kraiss at midnight to hold with what he had | — | Harrison p. 334 |

Not used: Heinrich Severloh (WN62) claimed to have fired 13,500 rounds; his account is late
(1980s–2000s) and contested; quoted only via en Wikipedia [modern]. Not for the map.

## 8. Candidate moments

1. **05:40 — The DD tanks go down.** The 741st's B and C companies were launched 6,000 yd out
   at H-50; 27 of 32 foundered; the 743rd's officers, seeing the sea, carried theirs to the
   beach [attested: OB p. 39]. *Look at* [-0.8500, 49.4100] then the beach at E-1.
2. **06:36 — Dog Green.** A/116 grounds in front of the Vierville draw, under fire from WN71–73
   and the guns toward Pointe de la Percée; in fifteen minutes the company is out of action
   [attested: OB pp. 45–47]. To its right C/2nd Rangers lose 35 of 64 crossing the sand and climb
   the cliff by 0730 [attested: OB pp. 47, 75]. *Look at* D-1 [-0.9042, 49.3796].
3. **07:10 — Pointe du Hoc.** Forty minutes late after steering for the wrong point, nine LCAs
   touch down; in minutes the Rangers are up the cliff under Satterlee's guns; the casemates are
   empty [attested: SUA; OB pp. 88–90]. *Look at* [-0.9880, 49.3965].
4. **07:50–08:30 — Off Dog White.** Cota and Canham walk the sea wall; C/116 blows the wire at
   0750; the 5th Rangers follow at 0810 ("Tallyho"); 600 men are on the bluff by 0900
   [attested: OB pp. 61, 93]. Cota's "Rangers, lead the way!" is the 5th Rangers' tradition
   and is not in OB, Harrison or Morison [modern, unverified here]: use it only as tradition.
   *Look at* [-0.8905, 49.3740].
5. **08:15 — "Two kinds of people."** Taylor lands on Easy Red and sends men through G/16's gap
   500 yd west of E-3, while Spalding turns west to take WN64 and L/16 storms WN60
   [attested: OB pp. 66–75]. *Look at* [-0.8530, 49.3620].
6. **09:00 — The guns.** Lomell and Kuhn walk into the camouflaged battery 250 yd south of the
   highway: five 155s, ammunition ready, no crews; thermite in the recoil mechanisms
   [attested: SUA]. *Look at* [-0.9910, 49.3880].
7. **09:50 — "Get on them, men!"** Bryant's call; the destroyers close to 800–1,300 yd,
   scraping bottom, firing at what the tanks fire at (Carmick) and knocking guns off the cliff
   (McCook, 0948); E-1 falls about 1130 [attested: Morison pp. 143–145; OB pp. 81–83]. *Look at*
   the whole beach from offshore [-0.8800, 49.3900].
8. **13:35 — "Hurled back into the sea."** The 352nd tells Seventh Army the assault has been
   thrown back; in fact E-1 has been open since noon, Vierville is taken, D-1 fell at 1300, and
   II/915's counterattack at Colleville is being stopped [attested: OB pp. 94–95, 113; modern:
   Harrison p. 330]. *Look at* the beachhead [-0.8700, 49.3600].
9. (Optional) **23:30 — The night attack at the highway.** Whistles and shouted names in the
   orchard; the second attack at 0100; the highway force will be broken at 0300 [attested: SUA].
   *Look at* [-0.9890, 49.3895].

## 9. The beachhead at midnight [attested: OB pp. 94–101, 108]

"A strip of ground hardly more than a mile-and-a-half deep in the Colleville area, and
considerably less than that west of St-Laurent"; most elements of five regiments ashore; 100
tons landed of 2,400 planned. West to east: Vierville held by the 5th Rangers, remnants of
1/116 and A–B/2nd Rangers (the weakest part, no one nearer than St-Laurent); C/116 and 5th
Rangers 500 yd west on the coast road; 2/ and 3/116 at the head of the D-3 draw by St-Laurent
(still German); 115th south and southeast of St-Laurent; 26th moving to the St-Laurent–Formigny
road; 1/16, 2/16 and 2/18 around Colleville (still German); 1/18 and 3/18 between; 3/16 at le
Grand-Hameau. The Pointe du Hoc force isolated, 3 miles west. Suggested outline [inferred]:
[-0.9150, 49.3770] → [-0.9150, 49.3690] → [-0.8950, 49.3680] → [-0.8800, 49.3560] →
[-0.8600, 49.3460] → [-0.8400, 49.3430] → [-0.8150, 49.3470] → [-0.8150, 49.3550], plus a small
pocket [-0.9930, 49.3985] → [-0.9840, 49.3960] → [-0.9870, 49.3880] → [-0.9920, 49.3890].

V Corps losses: "in the neighborhood of 3,000 killed, wounded, and missing" [attested: OB p. 108];
V Corps history 2,374 (1st Div 1,190, 29th Div 743, corps troops 441) [modern: Harrison p. 330
n. 90, citing it]; Harrison's own guess "about 2,000" [modern: Harrison p. 330]. I would show
"about 2,400 (estimates 2,000–3,000)". Materiel: 26 guns and over 50 tanks; about 50 landing craft
and 10 larger vessels lost [attested: OB p. 108].

## 10. For the map maker to decide

- Sector boundaries are inferred (§2.2); show them as labels on the beach rather than exact
  lines, or accept ±150 m.
- WN64 coordinate (AW only) may sit too close to WN65; the strongpoint covered the bluff east
  of E-1. WN67 not found.
- Pointe du Hoc gun site and highway position ±250 m: if an aerial photo or the battery site
  (known today as a visitor stop) can be checked, move them.
- Which German battalion attacked the Rangers (1/914 per Harrison, 2/914 per Wikipedia).
- Whether to show companies A/116, C/116, E/116, Spalding's section, C/2 Rangers and the
  Pointe du Hoc split; they carry the story but add blocks.
- Cota's "Rangers, lead the way" is tradition, not in the 1945–57 texts.
- Loss figure for V Corps (three numbers).
