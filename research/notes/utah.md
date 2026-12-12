# Utah Beach and the US airborne (VII Corps), 6 June 1944

Notes for `battle.yaml`: units, tracks, people and moments for the western sector (Force U, the
4th Infantry Division, the 101st and 82nd Airborne Divisions, and the German 709th and 91st
Divisions and 6th Parachute Regiment). Each claim is marked:

- **[attested: source, page]**: written 1944–47 (after-action reports, the American Forces in Action
  booklet *Utah Beach to Cherbourg*, 1947), or a German Foreign Military Studies manuscript (postwar
  recollection, flagged as such).
- **[modern: who, page]**: later histories (Harrison 1951, Warren 1956, Wikipedia etc.).
- **[inferred]**: my own reckoning.

All times are British Double Summer Time (BDST, UTC+2) = German summer time; H-hour at Utah 06:30.
Harrison says all his times are "DBST" and that German clocks then showed one hour less (his n. 13
to ch. VIII: 22:15 DBST = 21:15 on German clocks, which ran on plain CET) [modern: Harrison, p. 275
n. 13]. So a German war-diary time quoted *raw* from the KTB may need **+1 hour**; Harrison has already
converted the ones he quotes. *Utah Beach to Cherbourg* and Warren use the Allied clock (H-hour 0630,
drops 0048–0245). The 101st's July 1944 report gives glider times an hour or two later than everyone
else (§ 1); I have not followed it.

## 0. Summary

**Solid** (two or more sources agree, mostly attested):
- The order and times of the parachute serials (Warren, from troop-carrier records): 101st pathfinders
  00:15–00:35, 101st serials 00:48–01:40, 82nd 505th 01:45–02:04, 508th from ~02:08, 507th 02:26–02:45;
  gliders CHICAGO released 03:54 (LZ E, Hiesville), DETROIT 04:01–04:10 (LZ O), KEOKUK 20:53 (LZ E),
  ELMIRA 21:04/21:14 (LZ W, les Forges) and 22:55/23:05 (LZ O).
- Ste-Mère-Église taken by 3/505 (Krause) by 04:30; German attack from the south 09:30; Turnbull's
  platoon at Neuville-au-Plain from 10:30 to late afternoon (16 of 42 back).
- The seaborne assault: 4th Cavalry on the Îles St-Marcouf 04:30 (ashore by 05:30); bombardment from
  05:50; first wave touched down ~06:30 about 2,000 yd south of the plan, astride Exit 2 at la Grande
  Dune/la Madeleine; Roosevelt's decision; beach cleared in an hour; 3/8 and 3/22 at ~07:45; 1/22 and
  2/22 at ~10:00; the 12th Infantry shortly after noon. Night positions of the 4th Division (Turqueville,
  les Forges, south of Beuzeville-au-Plain, St-Germain-de-Varreville, southern edge of Hamel de Cruttes).
- Pouppeville: Ewell's 3/501 with Taylor attacked ~08:00, surrender at noon, link-up with 2/8 at ~12:00
  (12:15 in the 101st's report). Exit 3 held by Cole from 07:30; contact with 1/8 at 13:00.
- La Barquette lock seized before dawn (Johnson); le Port bridges reached by Shettle at 04:30.
- La Fière: noon attack, causeway crossed by ~14:00, bridgehead lost within the hour; ~20:00 Maloney
  brings 200 men; Chef-du-Pont held by Creek's platoon; Shanley to Hill 30 at 23:00.
- Losses: 4th Div 197 (incl. 60 missing at sea); 101st 1,240 (182 killed, 501 missing); 82nd 1,259
  (156 killed, 347 wounded, 756 missing); USS *Corry* 24 killed, 60 wounded.

**Uncertain**:
- Exact drop points of scattered battalions: I give the planned DZ and the place each commander
  gathered his men, which is what the sources give. The DZ centres themselves are my reckoning from
  Warren's descriptions (§ 9).
- Times between the anchor points (e.g. when 3/22 passed each strongpoint going north, when the
  22nd and 12th left the water). Marked [inferred].
- German start positions (battalions of the 919th, 1058th, 1057th, 100th Panzer Replacement Bn,
  6th Parachute Regiment): the sources I hold name villages for only some of them.
- Falley's death: **06:00** in Warren (footnote citing Gavin and a German prisoner's statement of
  11 June 1944), "on his return" in Harrison; the popular stories differ on time and place.
- *Corry*: mine at 06:33 (USN loss report) or Crisbecq's 21-cm shells at ~06:30 (German reports and
  survivors). The map can show both: she was under fire and sank.
- Positions of ships offshore: only the *Corry* wreck has a coordinate; the transport area and fire
  support positions are reckoned from distances and a schematic map (§ 6).
- Turnbull at Neuville: "eight hours" (UBC, Harrison) versus "more than two hours" (Balkoski via WP).

**Could not find** (sources not open to me): Morison vol. XI (lending-only), Rapport & Northwood,
the 82nd's *Action in Normandy*, FMS MSS B-839/B-845 themselves, Balkoski and Zaloga's *Utah Beach
1944* (only via Wikipedia's citations). The battalion commanders of most 4th Division battalions other
than 1/8, 2/8 and 3/22. Exact positions of the WN strongpoints 1–4 and 7.

**For the map maker to decide**: see § 8.

## 1. Texts used, and how far to trust them

Files are in `research/downloads/utah/` (fetched by `research/fetch.d/utah.sh`).

- **UBC** = *Utah Beach to Cherbourg (6–27 June 1944)*, American Forces in Action series, Historical
  Division, War Department, 1947 (by Roland G. Ruppenthal). Chapters 1–3 (pp. 1–60) are D-Day.
  Written from the interviews of 1944 and unit journals; counted as attested. HTML from ibiblio
  HyperWar; text in `utah-beach-to-cherbourg-*.txt` with `[[p. N]]` page markers.
- **Harrison** = Gordon A. Harrison, *Cross-Channel Attack* (CMH, 1951), ch. VIII "The Sixth of June":
  airborne pp. 278–298, Utah pp. 304–306 and 328–329 (`cross-channel-attack-8.txt`). Uses the Seventh
  Army war diary (KTB) and MSS B-839 (von der Heydte) and B-845 (Schlieben) for the German side, and
  S. L. A. Marshall's July 1944 interviews for the airborne. He warns that "records of airborne
  operations in the Cotentin are very sketchy; those of the 101st ... all but useless" (n. 26).
- **Warren** = John C. Warren, *Airborne Operations in World War II, European Theater* (USAF
  Historical Study 97, 1956), pp. 1–80 for NEPTUNE (`warren-airborne-ops-eto-1956.txt`, OCR of the
  DTIC copy). The best source for drop and glider times by serial, from troop carrier group records.
- **101st report** = "Operations of the 101st Airborne Division in the Invasion of France",
  ETO Observers Board, AGF Report No. 116, 15 July 1944 (`101st-abn-div-operations-1944.txt`, poor OCR).
  Attested. Gives Pouppeville contact with Co. G, 8th Infantry at **12:15**, and the division at
  midnight (502d ~500 men north of St-Germain-de-Varreville, 506th ~350 at Culoville, 377th PFA ~85 with
  one howitzer, Btry A 81st AA/AT with five 57-mm at the CP, Btry B with six at Culoville), but has the
  first glider landing at "0500" and the second at "23?0", against Warren's 03:54 and 20:53. I take
  Warren for glider times.
- **WP** = Wikipedia, en: *American airborne landings in Normandy*, *Utah Beach*, *Mission Albany*,
  *Mission Boston*, *Mission Chicago*, *Mission Detroit*, *Mission Elmira*, *USS Corry (DD-463)*,
  *Crisbecq Battery*, *Wilhelm Falley*, *Brécourt Manor assault*, *Battle of Carentan*, *List of ships
  in Utah Bombardment Group*; fr: *Utah Beach*, *Wilhelm Falley*, *Batterie d'Azeville*; de:
  *709. Infanterie-Division*. Mostly citing Balkoski, *Utah Beach* (2005), Ford/Zaloga, *Overlord:
  The D-Day Landings* (Osprey 2009), Warren 1956. Cited as "[modern: WP *Article*, citing X p. N]".
  The WP Utah Beach article garbles the first wave (it calls Cos. B and C "of the 2nd Battalion");
  I follow Ford/Zaloga's companies as it cites them, sorted into the right battalions.
- **Places**: OpenStreetMap place and historic nodes (`osm-places.json`, Overpass) and Nominatim
  (`nominatim-places*.json`); WP coordinates where there are any. See § 9.
- **Not open to me**: Morison vol. XI (Internet Archive copy is lending-only), Rapport & Northwood
  *Rendezvous with Destiny* (cited via Harrison and Warren), the 82nd's *Action in Normandy* (via
  Warren), the FMS manuscripts (via Harrison), Balkoski and Zaloga (via WP), the 82nd's debriefing
  conference (HyperWar link dead).

## 2. Frame and clock for this sector

- The sector lies in the west of the map frame: from Picauville/Pont-l'Abbé (-1.42) to the transport
  area (~ -0.97), and from Quinéville (49.51) to Carentan/Brévands (49.30). Valognes (-1.4706, 49.5091),
  where the 709th Division had its headquarters, is just on the frame's western edge.
- The troop carriers came in from the **west**, across the Cotentin: ALBANY (101st) from the initial
  point "Muleshoe" at Portbail; BOSTON (82nd) from "Peoria" near Flamanville/les Pieux, about 10 miles
  north [modern: WP *American airborne landings*; *Mission Boston*]. Both IPs are outside the frame
  (west of -1.47). After the drop the planes dived to the deck and left over the coast by the
  **Îles St-Marcouf** at 100 ft, then home via "Gallup" and Portland Bill [modern: Warren, p. 32 ff.].
  The evening glider missions came in the other way, from the sea over Utah Beach [modern: Warren, p. 65].
- Moon and sun (for the map's light): moon full and low; the setting moon was obscured by cloud at
  about 04:00 [modern: Warren, p. 63–64]. Sunset ~23:00 BDST ("about 2100, two hours before sunset")
  [modern: Warren, p. 65]. Dawn (civil twilight) about 05:15–05:30 [inferred].

## 3. Allied units

Strength notes: a US infantry battalion of 1944 had ~870 men, a regiment ~3,250, an infantry division
~14,000 [inferred: 1944 tables of organisation, not checked against a source here]. For airborne
battalions I give the men who jumped (≈600–650 a battalion; the 101st dropped 6,600 men in 432 C-47s;
the 505th was 2,200 men) [attested: UBC pp. 14, 31] and the men actually gathered, which is what the
map should size the blocks by, if it can.

### 3.1 Force U offshore (Task Force 125)

Rear Admiral Don P. Moon (Task Force U), aboard USS *Bayfield* with Maj. Gen. J. Lawton Collins
(VII Corps) [attested: UBC pp. 13, 56]. About **865 vessels and craft in 12 convoys** [attested: UBC
p. 13]. Bombardment group: 1 battleship, 5 cruisers, 8 destroyers and 3 subchasers in 5 fire support
units; support craft group of 33 (17 with rockets) [attested: UBC p. 12, 43]. Bombardment Group A
under Rear Adm. Morton Deyo in *Tuscaloosa* [modern: WP *List of ships in Utah Bombardment Group*,
citing Balkoski pp. 344–345]: USS *Nevada* (BB), HMS *Erebus* (monitor), HMS *Hawkins*, USS *Quincy*,
USS *Tuscaloosa* (heavy cruisers), HMS *Black Prince*, HMS *Enterprise* (light cruisers), HNLMS *Soemba*
(gunboat), destroyers USS *Butler*, *Corry*, *Fitch*, *Forrest*, *Gherardi*, *Herndon*, *Hobson*,
*Shubrick*, destroyer escorts USS *Bates*, *Rich*, frigates HMS *Hotham*, *Tyler*.

Timeline [attested: UBC pp. 13, 43–44 unless marked]:
- 02:00 marker vessel passed at the entrance to the Transport Area; **02:29 *Bayfield* anchored**.
  Transport Area **22,500 yards off Utah Beach** (≈ 11 nautical miles; "12 miles" in Balkoski via WP).
  *Barnett* and *Bayfield* held troops for Uncle Red, *Dickman* and *Empire Gauntlet* for Tare Green.
- ~04:55 the Green Beach control vessels and Red Beach primary control vessel left for the beach; the
  Red Beach secondary fouled its screw on a dan buoy. About an hour later (~05:55), >7,000 yd out, the
  **Red Beach primary control vessel (PC-1261) was sunk**, probably by a mine; shortly after, an **LCT
  carrying DD tanks hit a mine and sank** (4 tanks lost). [The PC's number is modern knowledge, not in
  UBC.]
- 05:50 (H-40) the warships opened on the shore batteries (Ford/Zaloga via WP: behind the beach from
  05:45, beach targets from 05:50). Crisbecq opened at 05:52–05:55 on *Tuscaloosa*, *Quincy*, *Nevada*
  [modern: WP *Crisbecq Battery*].
- 06:09–06:27: 276 Marauders (IX Bomber Command) dropped 4,404 × 250-lb bombs on 7 targets from les
  Dunes de Varreville to Beau Guillot [attested: UBC p. 43; times modern: WP citing Balkoski p. 88].
- **~06:30–06:33: USS *Corry* sunk** off the Îles St-Marcouf. Official loss report: mine at 06:33.
  German reports and survivors: hit by the Crisbecq (Marcouf) battery's 21-cm guns at about H-hour.
  24 killed, 60 wounded; survivors picked up by *Fitch*, *Hobson*, *Butler* and *PT-199*. Wreck at
  49°30′50″N 1°11′30″W [modern: WP *USS Corry*, *Crisbecq Battery*].
- 08:00 *Nevada* hit Crisbecq's foremost casemate; 09:00 a second gun put out of action (with *Texas*
  and *Arkansas* from the Omaha group); the third gun fired on the beach at WN5 from 11:00
  [modern: WP *Crisbecq Battery*; German-side, trust moderately].
- ~13:30–15:00: Lt. Farrell's naval fire-control party with Johnson at la Barquette called *Quincy*;
  8-inch salvos on St-Côme-du-Mont [attested: UBC p. 29; Harrison p. 287].
- Evening: Moon considered suspending landings for the night after losses; Collins persuaded him to go
  on [attested: UBC p. 56]. Collins stayed aboard *Bayfield* all D-Day.
- Losses offshore: *Corry*; PC-1261; two LCTs sunk approaching the beach; one LCM hit as it lowered
  its ramp on Green Beach (6 killed); part of Battery B, 29th FA Bn lost at sea (60 missing)
  [attested: UBC pp. 43, 47, 55].

Units for the map (ships: echelon none). All positions **[inferred]**: the transport area from
UBC's 22,500 yd taken perpendicular to the coast (bearing ~052° from the planned beaches); the fire
support positions from the relative layout of the schematic map *Naval Bombardments on D-Day*
(WP Commons, `naval-bombardments-dday.png`, not to scale) — northern group (*Black Prince*, *Erebus*,
*Tuscaloosa*, *Quincy*, *Nevada*) east of St-Marcouf/Ravenoville, southern group (*Hawkins*,
*Enterprise*, *Soemba*) off the south end of Utah. Distances 10,000–20,000 yd [inferred].

| id | name | label | type | commander | position [lon, lat] | note |
|---|---|---|---|---|---|---|
| uss-bayfield | USS *Bayfield* (Force U HQ) | Bayfield | ship (headquarters) | R. Adm. Don P. Moon; Collins aboard | [-0.9800, 49.5400] | arrives 02:29, stays all day |
| force-u-transports | Force U transport area | Transports | ship | — | [-0.9700, 49.5350] | 02:29–all day |
| uss-nevada | USS *Nevada* | Nevada | ship | Capt. P. M. Rhea | [-1.0850, 49.4900] | fires from 05:50 |
| uss-tuscaloosa | USS *Tuscaloosa* (Deyo) | Tuscaloosa | ship | Capt. J. B. Waller | [-1.1000, 49.5100] | |
| uss-quincy | USS *Quincy* | Quincy | ship | Capt. E. M. Senn | [-1.0950, 49.5000] | fires for la Barquette pm |
| hms-black-prince | HMS *Black Prince* | Black Prince | ship | Capt. D. M. Lees | [-1.1100, 49.5350] | |
| hms-erebus | HMS *Erebus* | Erebus | ship | Capt. J. S. Colquhoun | [-1.0500, 49.5300] | 15-in monitor |
| hms-hawkins | HMS *Hawkins* | Hawkins | ship | Capt. J. W. Josselyn | [-1.0200, 49.4650] | |
| hms-enterprise | HMS *Enterprise* | Enterprise | ship | Capt. H. T. Grant | [-1.0700, 49.4450] | |
| hnlms-soemba | HNLMS *Soemba* | Soemba | ship | Lt Cdr H. H. Propper | [-1.0900, 49.4350] | |
| uss-corry | USS *Corry* | Corry | ship | Lt Cdr George D. Hoffman | see track | sunk |

**Track: uss-corry**

| time | [lon, lat] | place | state | source |
|---|---|---|---|---|
| 05:00 | [-1.1500, 49.5250] | approaching fire support station N of the Îles St-Marcouf | moving | [inferred] |
| 05:50 | [-1.1800, 49.5150] | station ~1,000–3,000 yd off the coast, N of St-Marcouf islands | engaged | [modern: WP *USS Corry*] position [inferred] |
| 06:33 | [-1.1917, 49.5139] | wreck position | destroyed | [modern: WP *USS Corry* (coord., USN loss report 06:33)] |

### 3.2 4th Cavalry detachment, Îles St-Marcouf

- id `cav-4-marcouf`, "4th Cavalry (St-Marcouf)", label "4 Cav", US, infantry (cavalry, dismounted),
  detachment (troop-size), **132 men** of the 4th and 24th Cavalry Squadrons, Lt. Col. Edward C. Dunn.
  Four men swam ashore with knives to mark the beaches; islands unoccupied but heavily mined; **2 killed,
  17 wounded** from mines and an afternoon artillery concentration [attested: UBC p. 43; Harrison p. 304,
  citing 4th Cav Gp AAR].

| time | [lon, lat] | place | state | source |
|---|---|---|---|---|
| 04:00 | [-1.1300, 49.5050] | in craft east of the islands | moving | [inferred] |
| 04:30 | [-1.1498, 49.4957] | Îles St-Marcouf (landing) | engaged | [attested: UBC p. 43] |
| 05:30 | [-1.1498, 49.4957] | islands occupied, all ashore | formed | [attested: UBC p. 43] |
| 15:00 | [-1.1498, 49.4957] | shelled (afternoon) | engaged | [attested: Harrison p. 304]; time [inferred] |
| 24:00 | [-1.1498, 49.4957] | holds the islands | formed | [attested: UBC p. 43] |

(Île de Terre is at [-1.1552, 49.4932], Île du Large at [-1.1461, 49.4982] [OSM].)

### 3.3 4th Infantry Division (Maj. Gen. Raymond O. Barton)

Plan and actual [attested: UBC pp. 44–45, Harrison pp. 304–305]: landing in column of regiments on a
two-battalion front of ~2,200 yd: 8th Infantry (Col. James A. Van Fleet) with 3/22 attached first;
22nd Infantry (Col. Hervey A. Tribolet) from H+85 min to turn north to les Dunes de Varreville and
on to Quinéville; 12th Infantry (Col. Russell P. Reeder) after H+4 h to the high ground between
Émondeville and the Merderet. Planned beaches: **Tare Green** opposite the strongpoint at les Dunes de
Varreville (Exit 4) and **Uncle Red** 1,000 yd south (opposite Exit 3). Actual: **astride Exit 2,
about 2,000 yd south**, at la Grande Dune/la Madeleine, because both Red Beach control vessels were
lost, one Green Beach control vessel went back for the DD tanks, the beach was hidden by smoke and dust,
and the tidal current set south-east [attested: UBC p. 45; Harrison p. 304].

Sectors on the ground [OSM, see § 9]: WN5 at the beach end of Exit 2 [-1.1749, 49.4160]; WN8 at the
beach end of Exit 3 [-1.1895, 49.4290]; StP 9 at les Dunes de Varreville, beach end of Exit 4
[-1.2004, 49.4367]. WN5→WN8 is 1.8 km ≈ 1,950 yd, matching UBC's "about 2,000 yards" [inferred].
So the actual "Tare Green" (1/8) came in just north of WN5 and "Uncle Red" (2/8) just south of it.

The day's losses: 8th and 22nd Infantry **118 casualties, 12 killed**; the division **197**, including
60 missing at sea (Battery B, 29th FA Bn). By the end of 6 June **over 20,000 troops and 1,700
vehicles** were ashore; the whole division except the 20th FA Bn landed within 15 hours, plus one
battalion of the 359th Infantry, the 65th Armd FA Bn, 87th Chemical Mortar Bn, 899th TD Bn (less two
companies), 70th and 746th Tank Bns and the 1st Engineer Special Brigade [attested: UBC p. 55].

Company detail of the first two waves [modern: WP *Utah Beach*, citing Ford/Zaloga pp. 158–164]:
wave 1 (06:30, 20 LCVPs, 600 men) Cos. B and C (1/8) on "Tare Green", E and F (2/8) on "Uncle Red";
wave 2 (06:35, 32 LCVPs) Cos. A and D (1/8), G and H (2/8), with engineers and naval demolition teams;
wave 3 (06:45) 8 LCTs with 16 Shermans and 8 dozer tanks; wave 4 (06:47) 237th and 299th engineers.
Co. C took **WN5** at la Grande Dune (Lt Arthur Jahnke's position, badly damaged by bombing); Co. B
went for **WN7** at la Madeleine, 600 yd inland; E and F took **WN4** at la Dune 700 yd inland and went
south on the farm road towards Exit 1; G and H went south along the beach to **WN3** at Beau Guillot.
Beach area almost secure by 08:30 [modern: WP *Utah Beach*, citing Balkoski pp. 196–200, 221].

#### 1st Battalion, 8th Infantry — `inf-8-1`, "1/8 Infantry", "1/8"
US, infantry, battalion, ~870, Lt. Col. Conrad C. Simmons [attested: UBC p. 47; Van Fleet "ashore
with Colonel Simmons" at 09:40, UBC p. 1].

| time | [lon, lat] | place | state | source |
|---|---|---|---|---|
| 05:00 | [-0.9700, 49.5350] | transport area, into LCVPs | formed | [attested: UBC p. 43] (position [inferred]) |
| 06:00 | [-1.1000, 49.4600] | run-in, ~6 km out | moving | [inferred] |
| 06:35 | [-1.1765, 49.4180] | beach N of WN5 (actual "Tare Green") | engaged | [attested: UBC p. 45 ("a few minutes" after 2/8)] |
| 07:30 | [-1.1871, 49.4161] | la Madeleine (WN7) taken | engaged | [modern: WP citing Ford/Zaloga] time [inferred] |
| 09:00 | [-1.1800, 49.4230] | reorganising, moving N behind dunes | moving | [attested: UBC p. 50 ("two or three hours")] |
| 10:00 | [-1.1895, 49.4290] | Exit 3, beach end (WN8) | moving | [attested: UBC p. 52] time [inferred] |
| 13:00 | [-1.2290, 49.4140] | Exit 3 west end, Audouville (contact with Cole, 3/502) | moving | [attested: UBC p. 18; Harrison p. 281] |
| 18:00 | [-1.2600, 49.4100] | between Audouville and Turqueville | moving | [inferred] |
| 22:00 | [-1.2700, 49.4080] | "vicinity of Turqueville" (E of it; Georgians still in the village) | formed | [attested: UBC p. 52; Harrison p. 328; UBC pp. 62–63 (attack on Turqueville on 7 June)] |

#### 2nd Battalion, 8th Infantry — `inf-8-2`, "2/8 Infantry", "2/8"
US, infantry, battalion, ~870, Lt. Col. Carlton O. MacNeely (landed earlier than his scheduled H+30)
[attested: UBC p. 53]. "The first troops to reach shore" [attested: UBC p. 45].

| time | [lon, lat] | place | state | source |
|---|---|---|---|---|
| 05:00 | [-0.9700, 49.5350] | transport area | formed | [attested: UBC p. 43] |
| 06:30 | [-1.1735, 49.4130] | beach S of WN5 (actual "Uncle Red") | engaged | [attested: UBC pp. 44–45] |
| 07:15 | [-1.1798, 49.4089] | la Dune (WN4), fortification 1,300 yd SE of 1/8's | engaged | [attested: UBC p. 50]; [modern: WP citing Ford/Zaloga] time [inferred] |
| 09:00 | [-1.1726, 49.3998] | Beau Guillot (WN3), Co. G along sea wall; mine field | engaged | [attested: UBC p. 53] time [inferred] |
| 11:00 | [-1.1860, 49.3890] | road junction NE of Pouppeville (assembly) | moving | [attested: UBC p. 53] position [inferred] |
| 12:00 | [-1.1918, 49.3849] | Pouppeville: link-up with 3/501 (12:15 in the 101st report) | formed | [attested: UBC pp. 22, 53; 101st report] |
| 15:00 | [-1.2255, 49.3788] | through Ste-Marie-du-Mont westward | moving | [inferred] |
| 21:00 | [-1.2960, 49.3790] | bivouac just S of the les Forges crossroads | formed | [attested: UBC p. 53; Harrison p. 328] |

#### 3rd Battalion, 8th Infantry — `inf-8-3`, "3/8 Infantry", "3/8"
US, infantry, battalion, ~870; commander not named in UBC/Harrison (Lt. Col. Erasmus H. Strickland in
modern accounts — **unverified**). Landed in the waves of ~07:45 on Red Beach, moved inland by Exit 2
with 70th Tank Bn tanks and 237th engineers [attested: UBC pp. 50–52].

| time | [lon, lat] | place | state | source |
|---|---|---|---|---|
| 07:00 | [-1.0500, 49.4900] | in craft | moving | [inferred] |
| 07:45 | [-1.1740, 49.4140] | Red Beach (actual), by WN5 | formed | [attested: UBC p. 50] |
| 09:00 | [-1.1900, 49.4120] | Exit 2 causeway: blown culvert, AT gun, tanks lost | engaged | [attested: UBC pp. 51–52] position [inferred] |
| 11:00 | [-1.2039, 49.4009] | west end of Exit 2 (la Houssaye/Houdienville) | moving | [attested: UBC p. 56 (la Houssaye "at the west end of the causeway")] |
| 14:00 | [-1.2247, 49.3861] | "Germain" N of Ste-Marie-du-Mont: dugouts, 3–4 88-mm guns (II/191st Arty); 50 killed, 100 prisoners | engaged | [attested: UBC pp. 52–53; Harrison p. 328] time [inferred] |
| 17:00 | [-1.2700, 49.3800] | les Forges road westward | moving | [inferred] |
| 21:00 | [-1.2965, 49.3850] | bivouac N of les Forges, facing the high ground S of Ste-Mère-Église; Co. K far left, a platoon to Chef-du-Pont | formed | [attested: UBC p. 53] |

#### 8th Infantry regimental HQ — `inf-8-hq`, "8th Infantry HQ (Van Fleet)", "8 Inf"
Col. James A. Van Fleet. Messages: "I am ashore with Colonel Simmons and General Roosevelt, advancing
steadily (0940) ... Everything is going OK (1025) ... Defense is not stubborn (2400)" [attested: UBC
p. 1]. Ashore by 09:40 at the beach [-1.1760, 49.4170]; night near les Forges/Ste-Marie [inferred].

#### 3rd Battalion, 22nd Infantry — `inf-22-3`, "3/22 Infantry", "3/22"
US, infantry, battalion, ~870, attached to the 8th Infantry; Lt. Col. Arthur S. Teague (modern
accounts; **unverified** here). Landed ~07:45 on Green Beach, turned north along the coast to reduce
the beach strongpoints, with five tanks; called on naval guns for the casemates [attested: UBC pp. 50,
54; modern: WP citing Balkoski pp. 223–224].

| time | [lon, lat] | place | state | source |
|---|---|---|---|---|
| 07:45 | [-1.1770, 49.4190] | Green Beach (actual), N of WN5 | formed | [attested: UBC p. 50] |
| 09:30 | [-1.1895, 49.4290] | WN8, Exit 3 beach end | engaged | [inferred] |
| 12:00 | [-1.2004, 49.4367] | StP 9, les Dunes de Varreville / Exit 4 | engaged | [attested: UBC p. 54 ("past les Dunes de Varreville and the Exit 4 road")] time [inferred] |
| 16:00 | [-1.2104, 49.4451] | StP 10 | engaged | [inferred] |
| 21:00 | [-1.2215, 49.4530] | southern edge of Hamel de Cruttes (Hameau des Cruttes) | formed | [attested: UBC p. 54; Harrison p. 329] |

#### 1st and 2nd Battalions, 22nd Infantry — `inf-22-1`, `inf-22-2`, "1/22", "2/22"
US, infantry, battalions, ~870 each; 22nd Infantry Col. Hervey A. Tribolet. Landed ~10:00, 1/22 on the
northern beach, 2/22 on the southern; Exit 4 under fire and the southern causeways jammed, so they
**waded ~2 miles through the inundations, about seven hours in the marsh**, came out near St-Martin-de-
Varreville and bivouacked at St-Germain-de-Varreville [attested: UBC pp. 51, 54; Harrison p. 329].

| time | [lon, lat] | place | state | source |
|---|---|---|---|---|
| 10:00 | [-1.1780, 49.4200] (1/22); [-1.1745, 49.4150] (2/22) | beach | formed | [attested: UBC p. 51] |
| 11:00 | [-1.1950, 49.4250] | into the floods N of the Exit 3 road | moving | [attested: UBC p. 51] position [inferred] |
| 14:00 | [-1.2150, 49.4250] | wading, crossing rear of 8th Inf on Exit 3 road | moving | [attested: UBC p. 51] position [inferred] |
| 17:30 | [-1.2363, 49.4266] | dry land at St-Martin-de-Varreville | moving | [attested: UBC p. 54] time [inferred: 10:30 + ~7 h] |
| 21:00 | [-1.2586, 49.4373] | bivouac at St-Germain-de-Varreville | formed | [attested: UBC p. 54] |

(Offset the two battalions by ~300 m on the map.)

#### 12th Infantry — `inf-12`, "12th Infantry", "12 Inf"
US, infantry, regiment, ~3,250, Col. Russell P. Reeder. Landed "shortly after noon" (plan: after
H+4 h), waded the flooded area, and at night "came up on the left of the 502d Parachute Infantry south
of Beuzeville-au-Plain" [attested: UBC pp. 51, 54; Harrison pp. 305, 329]. Its own objective (high
ground Émondeville–Merderet, crossing at le Port Brehay) was not reached.

| time | [lon, lat] | place | state | source |
|---|---|---|---|---|
| 12:30 | [-1.1780, 49.4200] | beach | formed | [attested: UBC p. 51] |
| 13:30 | [-1.1960, 49.4300] | into the floods | moving | [inferred] |
| 19:00 | [-1.2450, 49.4330] | out of the water near St-Martin/St-Germain | moving | [inferred] |
| 22:00 | [-1.2850, 49.4250] | S of Beuzeville-au-Plain, left of the 502d PIR | formed | [attested: UBC p. 54] position [inferred from Beuzeville-au-Plain [-1.2861, 49.4304]] |

#### 70th Tank Battalion — `tk-70`, "70th Tank Battalion (DD)", "70 Tk"
US, armour, battalion; 32 DD tanks in 8 LCTs (Cos. A and B), plus 16 standard Shermans and 8 dozer
tanks in wave 3. Commander Lt. Col. John C. Welborn (modern; **unverified** here). DD tanks launched at
3,000 yd instead of 5,000 (UBC) — 1,500 yd in Balkoski/Ford-Zaloga via WP — and beached ~15 minutes
after the first wave; 4 lost with an LCT mined ~3 miles south of the Îles St-Marcouf; "played little
part in the assault" [attested: UBC pp. 43–44 and n. 1 p. 60; Harrison p. 304; modern: WP citing
Balkoski p. 204]. On Exit 2: one tank mined, one knocked off the road by an AT gun, a third silenced
the gun [attested: UBC pp. 51–52]. Tanks crossed Exit 2 before 18:00 [attested: UBC p. 22]. A company
was to be attached to the 101st [attested: UBC p. 17].

| time | [lon, lat] | place | state | source |
|---|---|---|---|---|
| 06:00 | [-1.1300, 49.4350] | DDs launched ~3,000 yd out | moving | [attested: UBC p. 44] position [inferred] |
| 06:45 | [-1.1755, 49.4160] | on the beach by WN5 | engaged | [attested: UBC n. 1 p. 60] |
| 09:00 | [-1.1900, 49.4120] | on Exit 2 causeway with 3/8 | engaged | [attested: UBC pp. 51–52] |
| 13:00 | [-1.2039, 49.4009] | west end Exit 2 | moving | [attested: UBC p. 22] time [inferred] |
| 21:00 | [-1.2400, 49.3850] | N of Ste-Marie-du-Mont | formed | [inferred] |

Losses: 4 DD with the LCT; at least 2 on the causeway [attested: UBC].

#### Engineers — `engr-237`, `engr-299`, "237th / 299th Engineer Combat Bns", "237 Engr", "299 Engr"
US, engineers, battalions; Beach Obstacle Task Force under Maj. Herschel E. Linn (1106th Engr Combat
Group); Maj. R. P. Tabb (XO 237th) directed on the beach with Roosevelt. Wave 4 at ~06:47 (Ford/Zaloga
via WP: 06:47; UBC: "within 2 minutes" after H+15). Obstacles found dry; all bands blown at once; the
**whole beach cleared in an hour**; gaps blown in the sea wall (Co. A 237th two on Red, Co. C two on
Green, Belgian gates at Exit 2); of 400 men, **6 killed and 39 wounded** [attested: UBC pp. 44, 47–50].

| time | [lon, lat] | place | state | source |
|---|---|---|---|---|
| 06:40 | [-1.1750, 49.4160] | beach at Exit 2 | engaged | [attested: UBC p. 47] |
| 07:45 | [-1.1750, 49.4160] | beach cleared | formed | [attested: UBC p. 48] |
| 12:00 | [-1.1800, 49.4150] | behind the beach, fields and paths, treadway bridge on Exit 2 | formed | [attested: UBC pp. 48–52] |

#### 359th Infantry (90th Division) — `inf-359`, "359th Infantry (90th Div)", "359 Inf"
Attached to the 4th Division; **one battalion came ashore on D-Day** [attested: UBC p. 55]; the 90th
began disembarking at 16:00 [modern: WP *Utah Beach*, citing Balkoski pp. 299–300]. Which battalion
and where it went is not in my sources. Suggest a battalion block arriving at the beach ~17:00 and
assembling behind it near la Houssaye [-1.2039, 49.4009] [inferred], or leave it out.

#### Seaborne 82nd elements: Raff's force — `raff-force`, "Task Force Raff", "Raff"
US, armour/infantry (mixed), Col. Edson D. Raff: one platoon 4th Cav Recon Sqn, a company of the 746th
Tank Bn and 90 riflemen of the 325th Glider Infantry (UBC n. 3 p. 60); "16 Shermans, four armoured cars"
(Balkoski via WP). Crossed Exit 2 late afternoon behind 3/8 to reach Ste-Mère-Église; twice struck at
the Fauville salient: one tank disabled, then two destroyed (three lost to high-velocity fire,
Harrison); the 21:00 gliders came down over and among the German positions; spent the night near les
Forges [attested: UBC pp. 53–54; Harrison p. 329].

| time | [lon, lat] | place | state | source |
|---|---|---|---|---|
| 16:00 | [-1.1750, 49.4160] | landed, Exit 2 | moving | [attested: UBC p. 53 ("late in the afternoon")] |
| 18:30 | [-1.2965, 49.3850] | N of les Forges, behind 3/8 | moving | [attested: UBC p. 53] |
| 19:30 | [-1.3050, 49.3920] | attacks toward Fauville (ridge) | engaged | [attested: UBC pp. 53–54] position [inferred] |
| 21:00 | [-1.2980, 49.3860] | les Forges: holding a line for the night | formed | [attested: UBC p. 54] |

#### VII Corps advance HQ and 4th Division CP
- `vii-corps-adv`, "VII Corps (advance HQ)", Maj. Gen. Eugene M. Landrum: crossed Exit 2 late
  afternoon, paused in an orchard near **la Houssaye** at the west end of the causeway [-1.2039,
  49.4009], to **Audouville-la-Hubert at 19:00** [-1.2411, 49.4088] [attested: UBC p. 56].
- `div-4-hq`, "4th Division HQ (Barton)": CP at Audouville-la-Hubert by evening, "a few hundred
  yards" from the corps detachment [attested: UBC p. 56]. Barton gave orders on the causeway traffic at
  noon (UBC p. 52) — ashore by then? The text does not say; I would show him ashore from ~12:00
  [inferred].

### 3.4 101st Airborne Division (Maj. Gen. Maxwell D. Taylor)

Mission ALBANY: 432 C-47s in 10 serials (36/45/54 planes), 6,600 paratroops; take-off from 22:15–22:30
(serial 7 at Greenham Common 22:32–22:56); coast crossed 01:09 by the HQ serial; fog bank 10–12 miles
over the west of the peninsula broke the formations; flak east of the Merderet [attested: UBC p. 14;
101st report p. 1; modern: Warren pp. 37–42]. ~1,500 killed or captured, ~60 % of equipment lost;
**only 2,500 of 6,600 working together at the end of the day** [attested: UBC pp. 14, 42]. D-Day
casualties (August 1944 count) **1,240**, of them 182 known killed and 501 missing [modern: Harrison
p. 284 n. 34].

Serials and drop times (BDST) [modern: Warren pp. 37–48, via WP *Mission Albany* table]:

| serial | unit | TCG | C-47s | DZ | time |
|---|---|---|---|---|---|
| 1, 2, 6A, 3 | pathfinders | 1st Pathfinder | 3+3+2+3 | A, C, C, D | 00:20, 00:25, 00:27, 00:35 (Harrison: "began dropping at 0015") |
| 7 | 2/502 PIR | 438th | 36 | A | 00:48 (group history 00:44) |
| 8 | 3/502 PIR | 438th | 45 | A | 00:50 |
| 9 | 1/502 PIR | 436th | 36 | A | 00:55 |
| 10 | 377th PFA Bn | 436th | 54 | A | 01:08 |
| 11 | 1/506 PIR | 439th | 45 | C | 01:14 |
| 12 | 2/506 PIR | 439th | 36 | C | 01:20 |
| 13 | 3/501 PIR + Div HQ | 435th | 45 | C | 01:20 (435th "about 0120") |
| 14 | 1/501 PIR | 441st | 45 | D | 01:26 |
| 15 | 2/501 PIR | 441st | 45 | D | 01:34 |
| 16 | 3/506 PIR + Co. C 326th Engr | 440th | 45 | D | 01:40 |

Drop zones [inferred centres from Warren's descriptions, § 9]: **DZ A** [-1.2550, 49.4200] ("2½ miles
east of Ste-Mère-Église, half a mile SW of St-Martin-de-Varreville"); **DZ C** [-1.2440, 49.3755]
(between Hiesville and Ste-Marie-du-Mont); **DZ D** [-1.2450, 49.3440] (east and south of
Angoville-au-Plain, toward Basse-Addeville; shifted ~1.5 miles SE from near Beaumont a few days before);
**LZ E** [-1.2720, 49.3770] (triangle, north side along the Ste-Marie–les Forges road, hypotenuse through
Hiesville, overlapping the west of DZ C).

#### 502nd PIR (Lt. Col. John H. Michaelis) with 377th PFA Bn
Mission: the St-Martin-de-Varreville battery, Exits 3 and 4, the northern flank (Foucarville,
Beuzeville-au-Plain), link with the 82nd [attested: UBC p. 17]. At midnight the 502d had ~500 men
"holding strong points generally north of St. Germain de Varreville" [attested: 101st report].

**`pir-502-1` "1/502 PIR", "1/502"** — Lt. Col. Patrick J. Cassidy. Landed near St-Germain-de-
Varreville; crossroads "W" west of St-Martin (empty) by 06:30 (Albany via WP); Exit 4 clear; Lt. W. A.
Swanson with 45 men of Co. A to Foucarville, four roadblocks just after noon, a 4-vehicle convoy from
Beuzeville-au-Plain destroyed; S/Sgt Harrison Summers cleared the "XYZ" buildings at Mésières by
**15:30** (~150 Germans killed or captured); Co. C toward Beuzeville-au-Plain stopped at le Fournel;
at night a line south of Fournel; **before midnight 87 Germans surrendered** to Co. A at Foucarville,
~50 more shot down [attested: UBC pp. 18–20; Harrison pp. 281–282].

| time | [lon, lat] | place | state | source |
|---|---|---|---|---|
| 00:55 | [-1.2586, 49.4373] | landing around St-Germain-de-Varreville (DZ A) | moving | [modern: Warren]; [attested: UBC p. 18] |
| 04:00 | [-1.2470, 49.4265] | crossroads "W" W of St-Martin-de-Varreville (CP) | formed | [attested: UBC p. 18] position [inferred] |
| 12:00 | [-1.2538, 49.4241] | Mésières "XYZ" (fight) ; Co. A at Foucarville [-1.2582, 49.4413] | engaged | [attested: UBC p. 18] |
| 15:30 | [-1.2538, 49.4241] | XYZ cleared | formed | [attested: UBC p. 18] |
| 19:00 | [-1.2700, 49.4360] | moving N/W toward Beuzeville-au-Plain; Co. C at le Fournel [-1.2796, 49.4365] | engaged | [attested: UBC p. 19] |
| 22:00 | [-1.2700, 49.4340] | line S of le Fournel to Foucarville | formed | [attested: UBC p. 19] position [inferred] |

**`pir-502-2` "2/502 PIR", "2/502"** — Lt. Col. Steve A. Chappuis (injured in the jump). The
battalion came down mostly on the **southern edge of DZ C** and spent the day assembling; it "took no
part in the D-Day fighting". Chappuis alone reached the battery with a dozen men; reconnoitred about
04:00 and found it dismantled after RAF bombing [attested: UBC pp. 17–18; modern: Warren p. 39].

| time | [lon, lat] | place | state | source |
|---|---|---|---|---|
| 00:48 | [-1.2400, 49.3800] | S edge of DZ C (most of the battalion) | routed (scattered) | [attested: UBC p. 17] |
| 12:00 | [-1.2400, 49.3900] | assembling | moving | [inferred] |
| 24:00 | [-1.2450, 49.4200] | near DZ A/regiment, ready to pass through 1/502 next day | formed | [attested: UBC p. 19 (plan)] position [inferred] |

**`pir-502-3` "3/502 PIR", "3/502"** — Lt. Col. Robert G. Cole. Landed several hundred yards east of
Ste-Mère-Église; gathered ~30, then ~75 men (incl. 82nd men); a small German convoy hit on the way (10
prisoners); battery deserted; split to Exits 3 and 4; Exit 3 held from ~07:30; **09:30** Germans
retreating across the causeway shot down (50–75), no US loss; **13:00** contact with 1/8; 250 men by
night [attested: UBC pp. 17–18; Harrison pp. 280–281]. WP Albany (Warren): "captured Exit 3 at 07:30".

| time | [lon, lat] | place | state | source |
|---|---|---|---|---|
| 00:50 | [-1.3050, 49.4100] | landed several hundred yd E of Ste-Mère-Église | moving | [attested: UBC p. 17] |
| 03:00 | [-1.2800, 49.4200] | NE toward St-Martin (convoy fight) | engaged | [attested: UBC p. 17] |
| 05:00 | [-1.2440, 49.4280] | St-Martin-de-Varreville battery (empty) | formed | [attested: UBC p. 18] position [inferred] |
| 07:30 | [-1.2290, 49.4140] | Exit 3 west end, near Audouville-la-Hubert | formed | [attested: UBC p. 18] |
| 09:30 | [-1.2290, 49.4140] | ambush on the causeway | engaged | [attested: UBC p. 18] |
| 13:00 | [-1.2290, 49.4140] | link with 1/8 | formed | [attested: UBC p. 18] |

**`pfa-377` "377th Parachute FA Bn", "377 PFA"** — serial 10, 01:08; only one of six howitzers
recovered; ~50 men fought as infantry (Harrison), ~85 with one howitzer near Foucarville (101st
report) [modern: Harrison p. 280; attested: 101st report]. Block at Foucarville [-1.2582, 49.4413]
from 06:00 [inferred].

#### 506th PIR (Col. Robert F. Sink)
Mission: Exits 1 and 2 and the Douve line (le Port bridges). Of 81 planes for DZ C only 10 dropped on
it [attested: UBC pp. 20–21]. Sink's CP at **Culoville** [inferred ≈ -1.2453, 49.3732: "Holdy,
1,000 yards northeast of Culoville", UBC p. 23]; he "felt virtually alone"; twice his CP had to beat off
Germans; ~650 men by evening (Harrison) / ~350 (101st report). At 20:00 ordered to move south at dawn
[attested: UBC pp. 22–23; 101st report].

**`pir-506-1` "1/506 PIR", "1/506"** — Lt. Col. William L. Turner. ~50 men in two hours; ordered to
Pouppeville, delayed by small fights, arrived after Ewell and returned to Culoville; elements under
Capt. Lloyd E. Patch and Capt. Knut H. Raudstein overran the 105-mm battery at **Holdy** (one of four
guns saved), then attacked Ste-Marie-du-Mont from the west as the 4th Division came in from the east
[attested: UBC pp. 20–23; Harrison pp. 282–284].

| time | [lon, lat] | place | state | source |
|---|---|---|---|---|
| 01:14 | [-1.2440, 49.3755] | DZ C (scattered) | moving | [modern: Warren] |
| 03:30 | [-1.2453, 49.3732] | Culoville (regimental CP) | formed | [attested: UBC p. 20] |
| 08:00 | [-1.2200, 49.3830] | toward Pouppeville (delayed) | engaged | [attested: UBC p. 22] position [inferred] |
| 11:00 | [-1.2364, 49.3790] | Holdy battery overrun (Patch/Raudstein) | engaged | [attested: UBC p. 23] time [inferred] |
| 14:00 | [-1.2255, 49.3788] | Ste-Marie-du-Mont from the west | engaged | [attested: UBC p. 23] time [inferred] |
| 20:00 | [-1.2453, 49.3732] | back at Culoville | formed | [attested: UBC p. 23] |

**`pir-506-2` "2/506 PIR", "2/506"** — Lt. Col. Robert L. Strayer. Dropped entirely out of its zone,
in the 502d's area; ~200 men near Foucarville by **03:30** (with 20 of the 508th); moved off ~04:30;
held up most of the morning by MGs and artillery between Foucarville and St-Germain; part of Co. D
reached Exit 2 at **13:30**, Strayer an hour later; position at Houdienville organised by 18:00, after
the 4th Division had already passed; evening to Culoville [attested: UBC p. 22; Harrison pp. 282–283;
modern: Warren p. 41]. Co. E (1st Lt. Richard Winters) joined at le Grand Chemin in the morning and
from ~08:30 took the 4-gun battery at **Brécourt** (No. 6 Bty, Artillerie-Regiment 191) [modern: WP
*Brécourt Manor assault*, citing Winters 2005 p. 90]. UBC/Harrison do not tell this; it is a
company-level action from a memoir — show as a small detachment at most.

| time | [lon, lat] | place | state | source |
|---|---|---|---|---|
| 01:20 | [-1.2600, 49.4400] | landed in the 502d's zone, toward Foucarville | routed (scattered) | [attested: UBC p. 22] |
| 03:30 | [-1.2582, 49.4413] | Foucarville: 200 assembled | formed | [attested: UBC p. 22] |
| 04:30 | [-1.2586, 49.4373] | moving S, held up near St-Germain-de-Varreville | engaged | [attested: UBC p. 22] |
| 11:00 | [-1.2307, 49.3971] | le Grand Chemin (Co. E at Brécourt [-1.2258, 49.3878] from 08:30) | engaged | [modern: WP *Mission Albany*, *Brécourt*] |
| 13:30 | [-1.2080, 49.3990] | Exit 2 west end at Houdienville (Co. D) | moving | [attested: UBC p. 22] |
| 18:00 | [-1.2080, 49.3990] | Houdienville position organised | formed | [attested: UBC p. 22] |
| 21:00 | [-1.2453, 49.3732] | to Culoville | moving | [attested: UBC p. 23] |

**`pir-506-3` "3/506 PIR", "3/506"** — battalion commander (Lt. Col. Robert L. Wolverton) killed in
the drop [modern knowledge, not in UBC — **unverified** here]; Capt. Charles G. Shettle (S-3) led.
DZ D lit by a burning oil-soaked building, under MG and mortar fire as they landed. Shettle with 33 men
reached the **northern bridge at le Port at 04:30**, crossed both bridges; after two hours, short of
ammunition, withdrew to the west bank; +20 men, +40 at night; a German push at night beaten off
[attested: UBC pp. 23–25; Harrison p. 286; Warren via WP: Germans tried to cross at "0200" on 7 June].

| time | [lon, lat] | place | state | source |
|---|---|---|---|---|
| 01:40 | [-1.2450, 49.3440] | DZ D, under fire | routed (scattered) | [attested: UBC p. 24]; [modern: Warren] |
| 02:30 | [-1.2533, 49.3492] | Angoville-au-Plain (Shettle gathers) | moving | [attested: UBC p. 24] |
| 04:30 | [-1.1960, 49.3360] | le Port bridges, west end | engaged | [attested: UBC p. 24; Harrison p. 286] |
| 05:00 | [-1.1925, 49.3345] | across, east bank | engaged | [attested: UBC p. 24] |
| 07:00 | [-1.1960, 49.3360] | back to the west bank, holds | formed | [attested: UBC p. 24] |

#### 501st PIR (Col. Howard R. Johnson)
**`pir-501-johnson` "501st PIR (Johnson's force, 1/501)", "1/501"** — 1/501's commander (Lt. Col.
Robert C. Carroll) killed, XO captured, company commanders missing [attested: UBC p. 28 (unnamed)].
Johnson landed on DZ D (a bundle stuck in the door delayed his stick); ~150 men; 50 rushed **la
Barquette lock**, crossed and dug in (before dawn; "by 04:00" in Warren via WP); 09:00 Johnson with 50
to **Basse-Addeville** (Maj. R. J. Allen's 100); after the BBC noon news, back at ~13:30; heavy fire
from St-Côme and Carentan; Lt. Farrell called *Quincy*; bridgehead 100 yd deep S of the lock; 250 men,
+30 under Allen at 20:00 [attested: UBC pp. 26–29; Harrison pp. 286–287 (Allen ordered to the lock
~15:00)]. Harrison n. 36 notes doubt whether Johnson reached the lock before meeting Allen.

| time | [lon, lat] | place | state | source |
|---|---|---|---|---|
| 01:26 | [-1.2450, 49.3440] | DZ D | moving | [modern: Warren] |
| 04:00 | [-1.2451, 49.3267] | la Barquette lock taken | engaged | [attested: UBC p. 28]; time [modern: Warren via WP] |
| 09:00 | [-1.2513, 49.3371] | Basse-Addeville (Johnson with 50) | moving | [attested: UBC p. 28] |
| 13:30 | [-1.2451, 49.3267] | back at the lock, under fire | engaged | [attested: UBC p. 29] |
| 20:00 | [-1.2451, 49.3267] | 250 + 30 men, bridgehead consolidated | formed | [attested: UBC p. 29] |

(Keep a small detachment at the lock [-1.2451, 49.3267] from 04:00 all day while Johnson is away.)

**`pir-501-2` "2/501 PIR", "2/501"** — Lt. Col. Robert A. Ballard; ~250 men between Angoville-au-Plain
and les Droueries; 05:30 attack with two "companies" of 30 on two crossroads SW of Angoville; flanked
with 506th men; at noon ordered to la Barquette, back to Angoville; moving toward Basse-Addeville,
stopped after ~400 yd by fire; night in close contact near les Droueries. Held by III./1058 at
St-Côme-du-Mont [attested: UBC pp. 28–30; Harrison p. 288].

| time | [lon, lat] | place | state | source |
|---|---|---|---|---|
| 01:34 | [-1.2450, 49.3440] | DZ D | moving | [modern: Warren] |
| 05:30 | [-1.2600, 49.3430] | attack on les Droueries | engaged | [attested: UBC p. 29] position [inferred: 1,000 yd NW of Basse-Addeville] |
| 12:00 | [-1.2533, 49.3492] | back at Angoville-au-Plain | moving | [attested: UBC p. 29] |
| 14:00 | [-1.2560, 49.3440] | stopped ~400 yd out, toward Basse-Addeville | engaged | [attested: UBC p. 29] |
| 24:00 | [-1.2560, 49.3440] | night in contact | engaged | [attested: UBC p. 30] |

**`pir-501-3` "3/501 PIR (Ewell) with 101st HQ", "3/501"** — Lt. Col. Julian J. Ewell. Division
reserve and LZ guard; three planes shot down (three-quarters of their men lost); Ewell landed just
south of Ste-Marie-du-Mont with 90 of his men and 60 of Div HQ; 150 more assembled at Hiesville and set
up the **division CP at Hiesville**. **06:00** Ewell (~40 men of the line companies plus HQ men; with
Taylor, McAuliffe and 18 officers; ~85 in all per the 101st report) set out for **Pouppeville**,
attacked ~08:00, house to house 3 h, **German commander surrendered at noon** (18 US casualties; 25
German casualties, 38 prisoners; garrison 60–70 men of the 1058th); link-up with 2/8 [attested: UBC
pp. 20–22; Harrison p. 283; 101st report].

| time | [lon, lat] | place | state | source |
|---|---|---|---|---|
| 01:20 | [-1.2400, 49.3740] | S of Ste-Marie-du-Mont / DZ C | moving | [attested: UBC p. 21]; [modern: Warren] |
| 04:00 | [-1.2632, 49.3723] | Hiesville: division CP | formed | [attested: UBC p. 21] time [inferred] |
| 06:00 | [-1.2400, 49.3800] | column to Pouppeville | moving | [attested: UBC p. 22] |
| 08:00 | [-1.1918, 49.3849] | Pouppeville attacked | engaged | [modern: Harrison p. 283] |
| 12:00 | [-1.1918, 49.3849] | surrender; link with 2/8 | formed | [attested: UBC p. 22] |
| 13:00 | [-1.1918, 49.3849] | relieved by 2/8 | formed | [attested: UBC p. 53] |
| 18:00 | [-1.2632, 49.3723] | back at Hiesville (Taylor via Culoville late afternoon) | formed | [attested: UBC p. 23; 101st report] |

**Mission CHICAGO (glider)** — `glider-chicago`, "Glider mission Chicago (101st)", "Chicago": 52
C-47s/Wacos of the 434th TCG from Aldermaston (take-off 01:19); 155 troops (Btys A and B, 81st AA/AT Bn
with 16 57-mm guns; engineers, signal, medical, Brig. Gen. Don F. Pratt); one lost near Pont-l'Abbé,
one released S of Carentan; 49 released at **03:54** at 450 ft over LZ E; only 6 landed on the LZ, 15
within half a mile, 10 near les Forges, 18 scattered E and SE; **5 killed (Pratt among them), 17
injured, 7 missing**; at noon a patrol brought in 3 jeeps, 6 AT guns, 115 men and 35 prisoners [modern:
Warren pp. 62–64; WP *Mission Chicago*]. UBC: 51 gliders, ~150 men, "at dawn", Pratt "killed in
landing" [attested: UBC pp. 14–15].

| time | [lon, lat] | place | state | source |
|---|---|---|---|---|
| 03:40 | [-1.4200, 49.3700] | approach from the west over the Douve | moving | [modern: Warren] position [inferred] |
| 03:54 | [-1.2720, 49.3770] | released over LZ E | moving | [modern: Warren p. 63] |
| 04:05 | [-1.2700, 49.3750] | down around Hiesville/les Forges, wrecked | formed | [modern: Warren p. 63] |

**Mission KEOKUK (glider)** — `glider-keokuk`, "Glider mission Keokuk (101st)", "Keokuk": 32
C-47s/Horsas of the 434th TCG, 157 men (165 in Rapport & Northwood), 40 vehicles, 6 guns; take-off
18:30; came in from the sea over Utah; released at **20:53**, mostly a mile short: 14 gliders ~1.5
miles NE of LZ E, 5 further east, 8 SE, only 5 on the LZ; **14 killed, 30 other casualties, 10 missing**
(two gliders down inside the German lines near les Droueries) [modern: Warren pp. 65–66]. UBC: "at 2100,
32 Horsa gliders ... heavier losses" [attested: UBC p. 15].

| time | [lon, lat] | place | state | source |
|---|---|---|---|---|
| 20:40 | [-1.1500, 49.4300] | over Utah Beach inbound | moving | [modern: Warren p. 65] position [inferred] |
| 20:53 | [-1.2550, 49.3900] | released ~1.5 mi NE of LZ E | moving | [modern: Warren p. 66] position [inferred] |
| 21:05 | [-1.2550, 49.3880] | landed, fire from Turqueville and St-Côme | formed | [modern: Warren p. 66] |

**`div-101-hq` "101st Airborne Division HQ (Taylor)"**: Hiesville [-1.2632, 49.3723]; CP working
as such at 18:00; Taylor with Ewell at Pouppeville 06:00–13:00, at Culoville late afternoon, Hiesville
at night [attested: UBC pp. 20–23; 101st report].

The **327th Glider Infantry** came by sea and joined on 7 June (D+1) [attested: UBC p. 15]: not on the
map on 6 June.

### 3.5 82nd Airborne Division (Maj. Gen. Matthew B. Ridgway)

Mission BOSTON: from bases around Grantham, first plane off ~23:00, all airborne by 00:02 except one
[modern: Warren p. 49]. 505th on **DZ O** (first drops ~01:45, last ~02:04; scheduled 01:51–02:08);
508th on **DZ N** (lead serial scheduled 02:08); 507th on **DZ T** (scheduled from 02:32, actual
02:26–02:45) [modern: Warren pp. 49–55]. UBC has the 507th and 508th coming in "between 0230 and
0300, as scheduled" [attested: UBC p. 37]. Ridgway jumped with the 505th HQ/1st Bn serial (he had been
due to come by glider) [modern: Warren p. 49; Harrison n. 41]; Gavin commanded the parachute echelon
[attested: UBC p. 30] and jumped with Lindquist from the **second serial of the 314th Group** (508th),
coming down about two miles north of DZ N, in the 507th's area [modern: Warren p. 55].
D-Day casualties (August 1944 count) **1,259: 156 killed, 347 wounded, 756 missing** [modern: WP
*American airborne landings*]. At Ste-Mère-Église 44 dead and 130 in hospital by night [modern: Warren p. 51].

Zones [inferred centres from Warren's descriptions, § 9]: **DZ O** [-1.3380, 49.4180] (oval a mile
W–E, from half a mile NW of Ste-Mère-Église to the Merderet); **DZ N** [-1.3950, 49.3920] (1½ miles W
of the Merderet, ~2 miles N of the Douve, a mile N of Picauville, touching the la Fière–Pont-l'Abbé
road; the 91st Division HQ at Château de Bernaville was just south-west); **DZ T** [-1.3800, 49.4200]
(1½ miles N of DZ N, NE of Amfreville, the Merderet just beyond its east end); **LZ W**
[-1.3000, 49.3870] (around les Forges, 2 miles SE of Ste-Mère-Église); **LZ O** on DZ O.

#### 505th PIR (Col. William E. Ekman)
Best drop of any airborne unit: ~1,000 of 2,200 on the DZ, most of the rest close; "more than three
quarters" reported in by nightfall [attested: UBC p. 31; modern: Warren].

**`pir-505-3` "3/505 PIR", "3/505"** — Lt. Col. Edward C. Krause. Gathered about a quarter, two
companies; into **Ste-Mère-Église by 04:30** (knives, bayonets, grenades only; flag from Naples
raised); main Cherbourg cable cut; roadblocks in before daylight; town clean by 09:30 (30 prisoners, 10
dead); ~360 men. **09:30**: German attack from the south (two companies with SP guns/tanks); Co. I (80
men) sent at the western flank, turned east too soon and destroyed a convoy with Gammon grenades; the
Germans withdrew; no further serious attack; probes from the north after dark. Krause wounded slightly
in the leg [attested: UBC pp. 33–34; Harrison pp. 289–290].

| time | [lon, lat] | place | state | source |
|---|---|---|---|---|
| 01:55 | [-1.3380, 49.4180] | DZ O | moving | [modern: Warren] |
| 03:30 | [-1.3250, 49.4120] | approach W edge of town | moving | [inferred] |
| 04:30 | [-1.3166, 49.4086] | Ste-Mère-Église occupied | formed | [attested: UBC p. 33] |
| 09:30 | [-1.3166, 49.4060] | southern edge: German attack | engaged | [attested: UBC p. 33; Harrison p. 290] |
| 12:00 | [-1.3166, 49.4060] | Co. I's flank attack (see below) | engaged | [attested: UBC p. 34] time [inferred] |
| 24:00 | [-1.3166, 49.4070] | perimeter, south half | formed | [attested: UBC p. 34] |

(Co. I detachment, optional: out at ~11:00 to [-1.3220, 49.3980] and back by ~14:00 [inferred].)

**`pir-505-2` "2/505 PIR", "2/505"** — Lt. Col. Benjamin H. Vandervoort (broken ankle/leg in the jump,
commanded from a cart; UBC says "broken leg", the usual modern statement is a broken ankle). Half
assembled; under way north for an hour when at **06:14** Ekman ordered a halt; 08:10 ordered to Ste-
Mère-Église, countermanded, re-issued ~09:30; **in the town at 10:00**, took the north and east;
detached Lt. Turner B. Turnbull's 3rd Plt, Co. D to Neuville-au-Plain [attested: UBC p. 33; Harrison
p. 290].

| time | [lon, lat] | place | state | source |
|---|---|---|---|---|
| 01:50 | [-1.3380, 49.4180] | DZ O | moving | [modern: Warren] |
| 05:15 | [-1.3300, 49.4200] | moving N toward Neuville-au-Plain | moving | [attested: UBC p. 33] |
| 06:14 | [-1.3300, 49.4240] | halted | formed | [attested: UBC p. 33] position [inferred] |
| 09:45 | [-1.3230, 49.4160] | returning S | moving | [attested: UBC p. 33] |
| 10:00 | [-1.3166, 49.4110] | Ste-Mère-Église, north and east | formed | [attested: UBC p. 33] |
| 24:00 | [-1.3166, 49.4110] | north half of the perimeter | formed | [attested: UBC p. 34] |

**`pir-505-d3-turnbull` "Turnbull's platoon (3/D/505)", "Turnbull"** — company-level detachment worth
showing: 42 men, BARs, bazookas and two 57-mm AT guns, on high ground **north of Neuville-au-Plain**;
from **10:30** fought a column five times its size; held "for eight hours" (UBC, Harrison); a platoon
of Co. E covered the withdrawal late in the afternoon; **16 of 42** came back [attested: UBC pp. 33–34;
Harrison p. 290]. WP *Utah Beach* (Balkoski pp. 272–273) has 43 men holding "for more than two hours".
I would draw UBC: engaged 10:30–~17:30.

| time | [lon, lat] | place | state | source |
|---|---|---|---|---|
| 09:30 | [-1.3306, 49.4294] | Neuville-au-Plain, through the village | moving | [attested: Harrison p. 290] |
| 10:00 | [-1.3306, 49.4320] | high ground N of the village | formed | [attested: UBC p. 34] position [inferred] |
| 10:30 | [-1.3306, 49.4320] | attacked | engaged | [attested: UBC p. 34] |
| 17:30 | [-1.3306, 49.4294] | withdraws | moving | [attested: UBC p. 34 ("late in the afternoon")] |
| 18:30 | [-1.3166, 49.4110] | back in Ste-Mère-Église (16 men) | formed | [attested: UBC p. 34] |

**`pir-505-1` "1/505 PIR", "1/505"** — Maj. Frederick A. Kellam. Excellent drop and quick assembly; Co.
A to **la Fière** (none to Chef-du-Pont at first); Co. A engaged east of the bridge from dawn; after
the noon attack and the loss of the west bank, the rest of the battalion joined Co. A in the line;
Co. A's roadblock with bazookas destroyed **two German tanks** on the causeway; in late afternoon the
position "becoming rapidly untenable" until Maloney brought 200 men at ~20:00; stable by dark [attested:
UBC pp. 35–39].

| time | [lon, lat] | place | state | source |
|---|---|---|---|---|
| 02:00 | [-1.3380, 49.4180] | DZ O (with Ridgway) | moving | [modern: Warren p. 49] |
| 04:30 | [-1.3520, 49.4040] | railway crossing on the la Fière road | moving | [attested: UBC p. 37] position [inferred] |
| 05:30 | [-1.3600, 49.4015] | east of la Fière bridge (orchard, houses) | engaged | [attested: UBC p. 37] |
| 15:00 | [-1.3630, 49.4012] | battalion in line at the bridge; tanks stopped | engaged | [attested: UBC p. 39] |
| 24:00 | [-1.3610, 49.4015] | holds the east bank | formed | [attested: UBC p. 39] |

**`div-82-hq` "82nd Airborne Division HQ (Ridgway)"**: CP **west of Ste-Mère-Église** [attested: UBC
p. 39] — [-1.3300, 49.4090] [inferred]. No two-way contact with VII Corps on D-Day; first report late
at night [attested: UBC p. 56].

#### 508th PIR (Col. Roy E. Lindquist)
"Slightly better" than the 507th but many sticks east of the Merderet; ~30 % of transports damaged;
pathfinders could not mark DZ N because of the enemy [attested: UBC pp. 31, 37; modern: Warren pp.
50–52].

**`pir-508-lindquist` "508th PIR (Lindquist's group at la Fière)", "508"** — landed in the swamps NE of
Amfreville (with Gavin, ~2 miles N of DZ N, Warren p. 55); to the railway embankment with 100 men
(+30 of the 507th under Lt. John H. Wisner; "130 men under Lindquist" in Warren p. 57); at dawn
at the railway–road crossing W of Ste-Mère-Église, abreast of Co. A 505; Ridgway ordered him to
organise the groups and take the bridge; **noon** three-company attack; afterwards in reserve west of
the railway; ~250 men by night, ordered to guard the la Fière–Ste-Mère-Église link (done on 7 June)
[attested: UBC pp. 37–40; Harrison p. 291].

| time | [lon, lat] | place | state | source |
|---|---|---|---|---|
| 02:10 | [-1.3850, 49.4200] | swamp NE of Amfreville, ~2 mi N of DZ N (with Gavin) | routed (scattered) | [attested: UBC p. 37]; [modern: Warren p. 55] position [inferred] |
| 04:00 | [-1.3600, 49.4120] | along the railway embankment, S | moving | [attested: UBC p. 37] position [inferred] |
| 05:30 | [-1.3520, 49.4040] | railway/road crossing, toward the bridge | engaged | [attested: UBC p. 37] |
| 12:00 | [-1.3620, 49.4015] | attack on la Fière | engaged | [attested: UBC p. 38] |
| 16:00 | [-1.3540, 49.4040] | reserve W of the railway | formed | [attested: UBC p. 39] |

**Co. B, 508th** — sent "belatedly" across the causeway into the German counterattack, forced south
along the river; survivors swam back [attested: UBC p. 39]. Could be a short excursion of
`pir-508-lindquist`: 14:30 to [-1.3709, 49.4032] (Cauquigny), 15:30 back [inferred].

**`pir-508-2` "2/508 PIR (Shanley's force)", "2/508"** — Lt. Col. Thomas J. B. Shanley, landed near
Picauville; radio contact with Lt. Norman McVicar's ~60 a mile NE, and Maj. Shields Warren's group;
engaged from mid-afternoon by a battalion (elements of the 1057th GR) with more Germans at Pont-l'Abbé;
Cpl. Ernest T. Roberts, Pvt. Otto K. Zwingman and Pvt. John A. Lockwood held an outpost in buildings at
**Haut Gueutteville** for two hours (all three captured); forces joined before nightfall; **23:00**
moved in two companies to **Hill 30**, dominating the Chef-du-Pont causeway [attested: UBC pp. 40–41;
Harrison pp. 292–293]. About two companies [modern: Harrison].

| time | [lon, lat] | place | state | source |
|---|---|---|---|---|
| 02:15 | [-1.3950, 49.3850] | near Picauville (DZ N) | routed (scattered) | [attested: UBC p. 40] position [inferred] |
| 11:00 | [-1.3900, 49.3880] | gathering; radio to McVicar | formed | [attested: UBC p. 40] |
| 15:00 | [-1.3842, 49.3880] | engaged by German battalion (Gueutteville) | engaged | [attested: UBC p. 41; Harrison p. 293] |
| 21:00 | [-1.3842, 49.3900] | forces joined | formed | [attested: UBC p. 41] |
| 23:00 | [-1.3700, 49.3820] | moving to Hill 30 | moving | [attested: UBC p. 41] |
| 24:00 | [-1.3530, 49.3770] | Hill 30, all-round defence | formed | [attested: UBC p. 41]; position [inferred] (508th memorial node in OSM; **check**) |

#### 507th PIR (Col. George V. Millett Jr.)
"The worst drop in the entire operation": largely into the flooded Merderet east of DZ T; groups
everywhere in the peninsula; many gravitated to the railway embankment and la Fière [attested: UBC
pp. 30–31, 37].

**`pir-507-gavin` "507th group under Gavin (Maloney, Ostberg)", "507"** — ~300 men (mostly 507th) north
of la Fière, collected by Brig. Gen. James A. Gavin, Lt. Col. Arthur Maloney and Lt. Col. Edwin J.
Ostberg; Gavin meant to go down the west bank but wasted the dark trying to recover a jeep and AT gun
from the marsh; at daylight went E and S along the embankment; by mid-morning 500–600 men at la Fière;
Maloney sent S with 75; Gavin and Ostberg with 75 to **Chef-du-Pont**; Ostberg stopped at the bridge;
~17:00 Chef-du-Pont stripped to a platoon; **~20:00 Maloney brought 200 men to la Fière** [attested:
UBC pp. 38–40; Harrison p. 291].

| time | [lon, lat] | place | state | source |
|---|---|---|---|---|
| 02:35 | [-1.3700, 49.4200] | marsh N of la Fière (DZ T overshoot; Gavin from the 508th serial) | routed (scattered) | [attested: UBC p. 38]; [modern: Warren pp. 55–57] |
| 05:30 | [-1.3600, 49.4150] | down the railway embankment | moving | [attested: UBC p. 38] |
| 09:00 | [-1.3540, 49.4040] | at la Fière | formed | [attested: UBC p. 38] |
| 10:30 | [-1.3415, 49.3850] | Chef-du-Pont (Gavin, Ostberg, Maloney) | engaged | [attested: UBC p. 40] |
| 17:00 | [-1.3550, 49.3950] | most recalled N | moving | [attested: UBC p. 40] |
| 20:00 | [-1.3610, 49.4015] | la Fière, into the 1/505 line | engaged | [attested: UBC p. 39] |

**`pir-507-creek` "Creek's platoon at Chef-du-Pont", "Creek"** — Capt. Roy E. Creek, 34 men, cut to 20
effectives by a field gun across the river; 75–100 Germans forming on the east bank to his left rear;
a glider with a 57-mm AT gun landed within his lines; ~100 men came down from la Fière; east bank
cleared and a platoon dug in on the west side of the bridge; enfiladed from Carquebut [attested: UBC p.
40; Harrison p. 292]. Chef-du-Pont bridge [-1.3490, 49.3855] [inferred].

| time | [lon, lat] | place | state | source |
|---|---|---|---|---|
| 17:00 | [-1.3470, 49.3855] | east end of the Chef-du-Pont bridge | engaged | [attested: UBC p. 40] |
| 20:00 | [-1.3510, 49.3855] | across, dug in west of the bridge | formed | [attested: UBC p. 40] time [inferred] |

**`pir-507-2` "2/507 PIR (Timmes)", "2/507"** — Lt. Col. Charles J. Timmes, 50 men 1,000 yd E of
Amfreville near the battalion's DZ; passed through Cauquigny, fired on from Amfreville, dug in by the
river; a 10-man patrol (Lt. Lewis Levy, Co. D) set an MG in Cauquigny church; Capt. F. V. Schwartzwalder's
Co. G (~80) crossed the causeway in the noon attack (by ~14:00), met Levy, then went on to join Timmes;
Levy and 11 men held Cauquigny, disabled two tanks with Gammon grenades, withdrew; Timmes isolated in an
orchard near Amfreville, ~120 men, for two more days [attested: UBC pp. 37–39; Harrison pp. 291–292].

| time | [lon, lat] | place | state | source |
|---|---|---|---|---|
| 02:35 | [-1.3800, 49.4140] | 1,000 yd E of Amfreville | moving | [attested: UBC p. 38] position [inferred] |
| 10:00 | [-1.3760, 49.4120] | orchard by the river E of Amfreville (patrol to Cauquigny [-1.3709, 49.4032]) | formed | [attested: Harrison p. 292] |
| 14:00 | [-1.3760, 49.4120] | joined by Schwartzwalder's 80 | formed | [attested: UBC p. 39] |
| 24:00 | [-1.3760, 49.4120] | isolated | engaged | [attested: UBC p. 39] |

**`pir-507-millett` "507th HQ group (Millett)", "507 HQ"** — ~75 men NW of Amfreville, no contact
until D+4 [attested: UBC p. 40]. Position [-1.3960, 49.4180] [inferred].

**Glider mission DETROIT** — `glider-detroit`, "Glider mission Detroit (82nd)", "Detroit": 52 C-47/
Waco of the 437th TCG; take-off 01:59–02:23; release planned 04:07; ~37 reached the LZ area between
**04:01 and 04:10**; 17–23 landed on or near LZ O, 9 within two miles (2 crashed in Ste-Mère-Église),
3 near Hiesville; ~22 gliders destroyed; Btys A and B of the 80th AA Bn (57-mm), division staff; only
6 of 16 AT guns usable [modern: Warren pp. 62–65; WP *Mission Detroit*].

| time | [lon, lat] | place | state | source |
|---|---|---|---|---|
| 03:50 | [-1.4200, 49.4200] | approach from the west | moving | [inferred] |
| 04:05 | [-1.3380, 49.4180] | LZ O, scattered landings | formed | [modern: Warren p. 64] |

**Glider mission ELMIRA** — `glider-elmira`, "Glider mission Elmira (82nd)", "Elmira": 176 C-47s,
36 Wacos and 140 Horsas in two echelons, from the sea over Utah. First echelon (437th and 438th TCG, 76
gliders: medical, signal, AT, HQ): released at **21:04** over **LZ W** (some of the 438th on LZ E at
~21:14) while the Germans of the Turqueville–Carquebut wedge (795th Georgian Bn) held the north of the
zone; Raff's men waved yellow flags and made an "F" of orange smoke, unseen. Second echelon (319th and
320th Glider FA Bns, 24 howitzers): released at **22:55 and 23:05**, mostly short of **LZ O**, some
inside German lines, 5 to LZ W; heavy fire; of 84 Horsas only 13 intact; airborne 28 killed (Warren) /
33 killed and 124 wounded (WP); 15 of 24 howitzers serviceable [modern: Warren pp. 65–70; WP *Mission
Elmira*]. UBC p. 53: at 21:00 "sixty C-47's ... with gliders in tow" over Raff's force.

| time | [lon, lat] | place | state | source |
|---|---|---|---|---|
| 20:50 | [-1.1500, 49.4200] | over Utah Beach inbound | moving | [modern: Warren] |
| 21:04 | [-1.3000, 49.3870] | LZ W (les Forges), released | moving | [modern: Warren p. 67] |
| 21:15 | [-1.3000, 49.3870] | down, under fire, unload after dark | engaged | [attested: UBC p. 54] |
| 22:55 | [-1.3300, 49.4250] | second echelon released, short of LZ O | moving | [modern: Warren p. 69] position [inferred] |
| 23:15 | [-1.3380, 49.4180] | LZ O and short of it | formed | [modern: Warren] |

## 4. German units

Command (Harrison pp. 278, 293–297, citing the Seventh Army KTB and MSS B-845, B-839, 260):
LXXXIV Corps (Gen. Erich Marcks) at St-Lô; Seventh Army (Gen.Obst. Friedrich Dollmann) ordered the
highest alarm at **02:15**. Pemsel (chief of staff) by 03:00 saw the main effort near Carentan and Caen.
Orders on 6 June: 709th Division with the 1058th GR attached to clear east of the Merderet (Schlieben
denies the attachment); 91st Division to attack from the west with the 1057th GR and 100th Panzer
Replacement Bn; 6th Parachute Regiment to attack through Carentan from the south (in fact acting on its
own); at the end of the day the **Sturm-Bataillon AOK 7** from near Cherbourg toward Ste-Mère-Église,
and a regiment of the 243rd Division (nominally the 922nd) by night to Montebourg. A map exercise at
Rennes had drawn away Schlieben (709th) and Falley (91st) and subordinates. Schlieben was back at his
HQ near Valognes only at noon. LXXXIV Corps "far away in St. Lô" could not coordinate.

### 4.1 709th Infantry Division (Gen.Lt. Karl-Wilhelm von Schlieben)

Coast from the Carentan estuary northward; the **919th Grenadier Regiment** manned the beach defences at
Utah; the 729th and 739th came in later from farther up the coast; the 739th's **795th (Georgian)
Battalion** met near Ste-Mère-Église/Turqueville; both the 795th and **I./919** lost contact with
higher command early on D-Day; elements of I./919 escaped over the Carentan canal [attested: UBC p. 60;
Harrison p. 297]. III./919 HQ at St-Floxel (Lt. Col. Hoffmann), attacked by paratroops at 02:00
[modern: Harrison p. 278].

**`gr-919-1` "I./Grenadier-Regiment 919 (beach)", "I/919"** — German, infantry, battalion; strength
not in my sources. Strongpoints WN1–WN10 or so behind Utah (WN5 at the Exit 2 beach end; WN7 la
Madeleine; WN4 la Dune; WN3 Beau Guillot; WN8 Exit 3; StP 9 les Dunes de Varreville; StP 10). WP has
WN7 as "HQ of the 3rd Battalion, 919th Grenadiers" (Ford/Zaloga) — this clashes with Harrison's
I./919 at Utah and III./919 at St-Floxel; I follow Harrison and would call the battalion at Utah
I./919. WN5: Lt. Arthur Jahnke, about 75 men [modern: fr WP *Utah Beach* (strength not given there —
"75" is from popular accounts, **unverified**)], hit by bombing at ~04:00 and again by the Marauders;
taken in the morning. "Some did not fire at all" [attested: UBC p. 50]. The Pouppeville garrison was
60–70 men of the 1058th, not the 919th [attested: UBC p. 22].

| time | [lon, lat] | place | state | source |
|---|---|---|---|---|
| 23:00 (5th) | [-1.1749, 49.4160] | WN5 and the beach strongpoints | formed | [OSM] |
| 06:30 | [-1.1749, 49.4160] | under assault | engaged | [attested: UBC p. 50] |
| 08:30 | [-1.1800, 49.4150] | beach strongpoints around Exit 2 taken | destroyed | [modern: WP citing Balkoski p. 221] |
| 09:30 | [-1.2200, 49.4140] | remnant retreating west over Exit 3 causeway, shot down by Cole | routed | [attested: UBC p. 18] |
| 12:00 | [-1.1726, 49.3998] | WN3 Beau Guillot; southern posts bypassed | routed | [attested: UBC p. 53] |
| 18:00 | [-1.1777, 49.3679] | le Grand Vey lock area (125 prisoners to 49th Engrs) | destroyed | [attested: UBC p. 53] |
| 24:00 | [-1.2104, 49.4451] | northern strongpoints (StP 10 and north) still held vs 3/22 | engaged | [attested: UBC p. 54] |

Split into two blocks if possible: the Exit 2–3 strongpoints (gone by midday) and the northern
strongpoints (StP 9 → Hamel de Cruttes, fighting 3/22 all day).

**`gr-919-3` "III./Grenadier-Regiment 919", "III/919"** — HQ St-Floxel [-1.3509, 49.4912]; fighting
paratroops from 02:00 [modern: Harrison p. 278]. Holds the coast north of the Utah sector (Crisbecq,
Azeville area) all day [inferred].

**`ost-795` "Ost-Bataillon 795 (Georgian)", "795 Ost"** — attached from the 739th GR; at
**Turqueville** [-1.2787, 49.4071]; part of the salient from Turqueville through Fauville to the
ridge south of Ste-Mère-Église that cut the N13 between Ste-Mère-Église and les Forges all day; held
part of LZ W at 21:00 [attested: UBC pp. 53, 60; Harrison pp. 297, 328–329; modern: WP *Mission
Elmira*]. 174 prisoners when Turqueville fell on 7 June [attested: UBC p. 63].

| time | [lon, lat] | place | state | source |
|---|---|---|---|---|
| 23:00 (5th) | [-1.2787, 49.4071] | Turqueville | formed | [attested: UBC p. 60] |
| 09:00 | [-1.3000, 49.4000] | salient Turqueville–Fauville | formed | [attested: Harrison p. 328] |
| 21:00 | [-1.3000, 49.3980] | fire on Elmira gliders on LZ W | engaged | [modern: Warren p. 67] |
| 24:00 | [-1.2900, 49.4040] | still holding the salient | formed | [attested: UBC p. 61] |

**`ger-sme-south` "German force south of Ste-Mère-Église", "Fauville"** — the attack at 09:30 on
Ste-Mère-Église from the south: two infantry companies with SP guns and tanks; artillery on the high
ground 1,500 yd south; Co. I 505's flank blow made them withdraw; consolidated at **Fauville** [attested:
UBC pp. 33–34, 53; Harrison p. 290, 328]. The sources do not name the unit — the 795th and the
attached elements of the 1058th/709th are the candidates [inferred].

| time | [lon, lat] | place | state | source |
|---|---|---|---|---|
| 06:00 | [-1.3120, 49.3970] | Fauville | formed | [inferred] |
| 09:30 | [-1.3166, 49.4030] | attack on S edge of Ste-Mère-Église | engaged | [attested: UBC p. 33] |
| 12:00 | [-1.3150, 49.4000] | withdraws after Co. I's blow | moving | [attested: UBC p. 34] |
| 14:00 | [-1.3120, 49.3970] | dug in at Fauville | formed | [attested: UBC p. 53] |

**`art-191-2` "II./Artillerie-Regiment 191 (105-mm)", "II/191 Art"** — 2nd Bn, 191st Artillery
Regiment (91st Div artillery, committed to the 709th's coast): HQ at Ste-Marie-du-Mont, three batteries
of four 105-mm howitzers around it [modern: Harrison pp. 283–284]. Batteries: **Holdy** [-1.2364,
49.3790] (taken by 1/506, late morning); **Brécourt** [-1.2258, 49.3878] (No. 6 Bty, taken by Co. E
506th from ~08:30) [modern: WP *Brécourt Manor assault*]; north of Ste-Marie at "Germain" [-1.2247,
49.3861] (3/8, afternoon) [attested: UBC pp. 52–53]. HQ overrun in the afternoon [modern: Harrison
p. 284]. Draw as one block at Ste-Marie-du-Mont, "destroyed" by ~15:00 [inferred].

**Coastal batteries** (artillery, fixed):
- `bty-crisbecq` "Marine-Küstenbatterie Marcouf (Crisbecq)", "Crisbecq": 3 × 21-cm Skoda guns (two
  casemated), Kriegsmarine (MAA 260), Oblt.z.S. Walter Ohmsen; 3 officers, 24 NCOs, 287 men + 6./919
  for ground defence. [-1.2967, 49.4803] (WP coord.; OSM hamlet Crisbecq [-1.2914, 49.4807]). Opened
  fire 05:52–05:55; claimed *Corry* ~06:30; one gun out at 08:00, another at 09:00 (*Nevada*); the last
  fired on the beach from 11:00. Paratroops near it at 02:20 (Seventh Army KTB) [modern: WP *Crisbecq
  Battery*; Harrison p. 278]. State: engaged 05:52–24:00.
- `bty-azeville` "Batterie d'Azeville", "Azeville": 4 × 105-mm (French K331(f)) in H650 casemates, just
  S of Azeville village [-1.3135, 49.4591] → battery ≈ [-1.3110, 49.4570] [inferred]; attacked by
  stray paratroops in the night; fired on Utah from early morning [modern: fr WP *Batterie d'Azeville*].
- `bty-st-martin` "St-Martin-de-Varreville battery (empty)", "St-Martin": bombed 28–29 May (356 t);
  guns removed, found deserted ~04:00–05:00 by Chappuis and Cole; had been feared as "six 150-mm guns"
  [attested: UBC pp. 17–18, 42 n. 1, 56]. Position ≈ [-1.2440, 49.4285] [inferred: "across the road"
  from crossroads W of St-Martin]. Show as "gone" from the start, or a ghost marker.

**`div-709-hq` "709. Infanterie-Division HQ (Schlieben)"** — near Valognes [-1.4706, 49.5091]; Schlieben
away at Rennes, back at noon [modern: Harrison p. 297, citing MS B-845]. In the evening he ordered the
1058th to resume the attack on Ste-Mère-Église next morning with the 456th and 457th motorised heavy
artillery battalions and the SP-gun company of the 709th AT Bn [modern: Harrison p. 297].

### 4.2 91st Air Landing Division (Gen.Lt. Wilhelm Falley)

HQ at **Château de Bernaville**, Picauville [-1.4046, 49.3895] [OSM]. The 1057th and 1058th GR
identified along the Merderet "as expected"; the 6th Parachute Regiment had been listed under it
[attested: UBC p. 60].

**Falley** — `person-falley`: on his way to (or back from) the Rennes war game, he turned back; killed
with his adjutant Maj. Joachim Bartuzat when 82nd paratroopers ambushed his car on the road outside the
rear wall of the château [modern: WP *Wilhelm Falley*, en and fr; Harrison p. 297 ("on his return was
killed by paratroopers"); Ford/Zaloga p. 152 via WP]. Warren: six paratroopers of the 508th "ambushed and killed
Generalleutnant Wilhelm Falley ... just as he was setting out by car at **0600** on D-day from his
headquarters near" Picauville, citing Gavin's *Airborne Warfare* and the statement of POW Baumann,
11 June 1944, in the 82nd's G-2 file [modern: Warren p. 59 n., resting on an attested 1944 statement].
WP's version (killed on his way back from Rennes, by the rear wall of the château) and Warren's
(leaving the HQ) agree on the place. Mark him killed at **06:00** at [-1.4040, 49.3900].

**`gr-1058-3` "III./Grenadier-Regiment 1058", "III/1058"** — at **St-Côme-du-Mont** [-1.2742, 49.3355]
"in force", line les Droueries–Basse-Addeville; stopped 2/501 and fired on la Barquette; under von der
Heydte's command from noon [modern: Harrison pp. 288, 298; WP *Mission Albany* (Marshall)].
Static all day; engaged 05:30–24:00.

**`gr-1058-pouppeville` "1058th GR detachment, Pouppeville"** — 60–70 men; surrendered at noon to Ewell,
the rest who fled to the beach to the 8th Infantry [attested: UBC p. 22]. [-1.1918, 49.3849] formed
→ engaged 08:00 → destroyed 12:00.

**`gr-1058-main` "Grenadier-Regiment 1058 (main body)", "1058 GR"** — ordered (with the 709th) to clear
east of the Merderet and to attack Ste-Mère-Église; "harassed by scattered paratroopers, could not get
moving"; its column met Turnbull north of Neuville from 10:30; by evening advance elements **still north
of Neuville-au-Plain**; after dark probing the roadblocks from the north [attested: UBC pp. 34; modern:
Harrison p. 297]. Start position not in my sources: north of Neuville, toward Montebourg [inferred].

| time | [lon, lat] | place | state | source |
|---|---|---|---|---|
| 23:00 (5th) | [-1.3600, 49.4700] | between Émondeville and Montebourg | formed | [inferred] |
| 08:00 | [-1.3400, 49.4500] | moving S on the N13 | moving | [modern: Harrison p. 297] position [inferred] |
| 10:30 | [-1.3306, 49.4360] | N of Neuville-au-Plain, attacks Turnbull | engaged | [attested: UBC p. 34] |
| 18:00 | [-1.3306, 49.4310] | at Neuville after Turnbull withdraws | formed | [attested: UBC p. 34; Harrison p. 297] |
| 23:00 | [-1.3250, 49.4200] | probes Ste-Mère-Église roadblocks from the north | engaged | [attested: UBC p. 34] |

**`gr-1057` "Grenadier-Regiment 1057", "1057 GR"** — west of the Merderet; counterattacked to wipe out
the paratroops there: took back Cauquigny and the west end of the la Fière causeway in the afternoon
with tanks, attacked across the causeway (two tanks lost to Co. A's bazookas), and fought Shanley near
Picauville/Gueutteville [attested: UBC pp. 38–41; modern: Harrison pp. 291–293]. Start positions
[inferred]; Amfreville itself was German-held (fire on Timmes) [attested: Harrison p. 291].

| time | [lon, lat] | place | state | source |
|---|---|---|---|---|
| 23:00 (5th) | [-1.4100, 49.4050] | W of Amfreville–Gourbesville | formed | [inferred] |
| 06:00 | [-1.3919, 49.4103] | Amfreville; fire on Timmes | engaged | [attested: Harrison p. 291] |
| 14:30 | [-1.3709, 49.4032] | counterattack, Cauquigny retaken | engaged | [attested: UBC pp. 38–39] |
| 16:00 | [-1.3640, 49.4010] | attack across the causeway; stopped | engaged | [attested: UBC p. 39] |
| 24:00 | [-1.3709, 49.4032] | holds Cauquigny/west bank | formed | [attested: UBC p. 39] |

(A second block for the battalion at Gueutteville–Pont-l'Abbé against Shanley: [-1.3900, 49.3830]
engaged 15:00–21:00 [attested: Harrison p. 293] position [inferred].)

**`pz-ers-100` "Panzer-Ersatz-Abteilung 100", "100 Pz"** — light Russian and French tanks; with the
1057th against the paratroops west of the river; the tanks at Cauquigny/la Fière were "undoubtedly"
this unit [modern: Harrison n. 43]. Start position not in my sources (Baupte area [-1.3593, 49.3075] in
modern accounts — **unverified**). Engaged at Cauquigny ~14:30–17:00 [attested: UBC pp. 38–39].

### 4.3 6th Parachute Regiment (Maj. Friedrich-August Frhr. von der Heydte)

`fjr-6` — German, infantry (parachute), regiment; ~3,000–3,500 [modern: WP *Utah Beach* citing Balkoski
p. 261 (about 3,000 near St-Côme)]; I./FJR 6 ~800 [modern: WP *Battle of Carentan*, citing Warren p.
47]. All from MS B-839 via Harrison pp. 297–298 (postwar recollection): CP north of Périers; telephone
lines cut by the Resistance; reached Marcks only ~06:00 by a private line; ordered to attack through
Carentan and clean out the 709th's rear between Carentan and Ste-Mère-Église; arrived in Carentan in
the morning (no Allied troops, few Germans); battalions to assemble SW of Carentan; at about **noon**
climbed the **church tower of St-Côme-du-Mont**: the armada, landing craft — "a summer's day on the
Wannsee". Orders: II./FJR 6 to Ste-Mère-Église; I./FJR 6 to the high ground near Ste-Marie-du-Mont;
III./FJR 6 back to Carentan; III./1058 to stay with him at St-Côme. I. and II. moved out at **~19:00**;
by **midnight** I./FJR 6 near Ste-Marie-du-Mont, II./FJR 6 "possibly" near Fauville; the night's glider
landings looked like new airborne landings and he ordered them back to a crescent round St-Côme; only
II. acknowledged. (I./FJR 6 surrendered almost to a man on 7 June at the Douve.)

| unit | time | [lon, lat] | place | state | source |
|---|---|---|---|---|---|
| fjr-6-hq | 23:00 (5th) | [-1.4080, 49.1950] | CP N of Périers | formed | [modern: Harrison p. 297]; position [inferred] |
| fjr-6-hq | 09:00 | [-1.2463, 49.3032] | Carentan | moving | [modern: Harrison p. 298] |
| fjr-6-hq | 12:00 | [-1.2742, 49.3355] | St-Côme-du-Mont church tower | formed | [modern: Harrison p. 298] |
| fjr-6-hq | 24:00 | [-1.2742, 49.3355] | St-Côme-du-Mont | formed | [modern: Harrison p. 298] |
| fjr-6-1 | 06:00 | [-1.3000, 49.2700] | SW of Carentan, assembling | moving | [modern: Harrison p. 298] position [inferred] |
| fjr-6-1 | 16:00 | [-1.2742, 49.3355] | St-Côme-du-Mont | formed | [modern: Harrison p. 298] time [inferred] |
| fjr-6-1 | 19:00 | [-1.2700, 49.3400] | moves out NE | moving | [modern: Harrison p. 298] |
| fjr-6-1 | 24:00 | [-1.2300, 49.3700] | near Ste-Marie-du-Mont | formed | [modern: Harrison p. 298] position [inferred] |
| fjr-6-2 | 06:00 | [-1.3000, 49.2700] | SW of Carentan | moving | [inferred] |
| fjr-6-2 | 16:00 | [-1.2742, 49.3355] | St-Côme-du-Mont | formed | [inferred] |
| fjr-6-2 | 19:00 | [-1.2800, 49.3450] | moves N on the N13 | moving | [modern: Harrison p. 298] |
| fjr-6-2 | 24:00 | [-1.3050, 49.3900] | toward Fauville ("possibly") | moving | [modern: Harrison p. 298] |
| fjr-6-3 | 06:00 | [-1.3000, 49.2700] | SW of Carentan | moving | [inferred] |
| fjr-6-3 | 18:00 | [-1.2463, 49.3032] | Carentan (defence in depth) | formed | [modern: Harrison p. 298] |

The 1st Battalion at midnight "had marched apparently without serious trouble through the territory
occupied by the 101st" — so the map shows it passing between the 101st's pockets at night. WP *Battle of
Carentan* says II./FJR 6 "returned from Ste-Mère-Église during the night" to dig in north and east of
St-Côme — i.e. it got near the 82nd and came back before dawn on 7 June.

### 4.4 Other German units (note only)

- **Sturm-Bataillon AOK 7**: ordered at the end of the day from the Cherbourg area toward Ste-Mère-
  Église [attested: UBC p. 60; modern: Harrison p. 297]. Not inside the frame before 7 June 01:00;
  could enter from the north edge (N13 at ~[-1.4300, 49.5200]) after midnight if the map wants it.
- **243rd Division**: a regiment (nominally the 922nd) ordered by night to Montebourg [modern:
  Harrison p. 297, n. 48]. Montebourg [-1.3808, 49.4883]. Arrival time unknown.
- **Navy**: Konteradmiral Walther Hennecke (Naval Commander Normandy) reported paratroops near the
  Marcouf battery at 02:20 [modern: Harrison p. 278].

## 5. People

| id | who | role | hour by hour | fate on the day | sources |
|---|---|---|---|---|---|
| collins | Maj. Gen. J. Lawton Collins | VII Corps | aboard USS *Bayfield* all day [-0.9800, 49.5400]; heard 07:00–08:00 that the 101st had St-Martin, by noon that the exits were held; talked Moon out of stopping the night landings | — | [attested: UBC p. 56] |
| moon | Rear Adm. Don P. Moon | Task Force U | aboard *Bayfield* all day | — (died by his own hand August 1944) | [attested: UBC pp. 13, 56] |
| barton | Maj. Gen. Raymond O. Barton | 4th Infantry Division | aboard ship, then ashore; noon order on Exit 2 traffic; CP Audouville-la-Hubert evening [-1.2411, 49.4088] | — | [attested: UBC pp. 52, 56]; landing time [inferred] |
| roosevelt | Brig. Gen. Theodore Roosevelt Jr. | ADC 4th Division | landed with Co. E (2/8) in the first wave ~06:30 [-1.1735, 49.4130]; reconnoitred the causeways, coordinated Simmons and MacNeely; with Tabb on the beach; with Van Fleet and Simmons 09:40 | — (Medal of Honor) | [attested: UBC pp. 45–48, 1; Harrison n. 63] |
| van-fleet | Col. James A. Van Fleet | 8th Infantry | ashore by 09:40 at the beach; night near les Forges | — | [attested: UBC p. 1] |
| taylor | Maj. Gen. Maxwell D. Taylor | 101st Airborne | jumped 01:20 on DZ C [-1.2440, 49.3755]; Hiesville; 06:00 with Ewell to Pouppeville (08:00–13:00) [-1.1918, 49.3849]; Culoville late afternoon; Hiesville at night [-1.2632, 49.3723] | — | [attested: UBC pp. 20–23; 101st report] |
| pratt | Brig. Gen. Don F. Pratt | ADC 101st | in a CHICAGO glider; released 03:54; killed on landing near Hiesville ~04:00 [-1.2640, 49.3718] [inferred position] | **killed ~04:00** | [attested: UBC p. 15; modern: Warren p. 64] |
| mcauliffe | Brig. Gen. Anthony C. McAuliffe | 101st Division Artillery | with Taylor all day | — | [attested: UBC p. 22] |
| ridgway | Maj. Gen. Matthew B. Ridgway | 82nd Airborne | jumped ~02:00 with 1/505 on DZ O; CP W of Ste-Mère-Église [-1.3300, 49.4090]; ordered Lindquist to take la Fière; at night prepared for a defence round Ste-Mère-Église | — | [attested: UBC p. 39; modern: Harrison p. 291, Warren p. 49] |
| gavin | Brig. Gen. James M. Gavin | ADC 82nd, parachute echelon | jumped ~02:10 with the 508th's second serial, ~2 mi N of DZ N [-1.3900, 49.4200] (Warren p. 55); gathered men in the marsh N of la Fière [-1.3700, 49.4200]; dawn down the embankment; la Fière ~09:00; Chef-du-Pont ~10:30–16:00; back at la Fière late afternoon; night at la Fière | — | [attested: UBC pp. 38–39] |
| krause | Lt. Col. Edward C. Krause | 3/505 | DZ O 01:55; Ste-Mère-Église 04:30; in charge of the town's defence from 10:00 | wounded slightly (leg, shell fragments) during the morning | [attested: UBC p. 33] |
| vandervoort | Lt. Col. Benjamin H. Vandervoort | 2/505 | broke his ankle on landing ~01:50; N toward Neuville 05:15; in Ste-Mère-Église 10:00, commanding from a cart | injured (broken ankle; "broken leg" in UBC) | [attested: UBC p. 33] |
| turnbull | 1st Lt. Turner B. Turnbull | 3rd Plt, Co. D, 505th | Neuville-au-Plain 09:30–17:30; back to Ste-Mère-Église | — (killed 7 June) | [attested: UBC p. 34; Harrison p. 290] |
| cole | Lt. Col. Robert G. Cole | 3/502 | E of Ste-Mère-Église 00:50; Exit 3 from 07:30 | — | [attested: UBC pp. 17–18] |
| ewell | Lt. Col. Julian J. Ewell | 3/501 | Pouppeville 08:00–12:00 | — | [attested: UBC p. 22] |
| johnson | Col. Howard R. Johnson | 501st PIR | la Barquette lock; Basse-Addeville 09:00; back 13:30 | — | [attested: UBC pp. 28–29] |
| sink | Col. Robert F. Sink | 506th PIR | Culoville all day | — | [attested: UBC pp. 20–23] |
| shettle | Capt. Charles G. Shettle | S-3, 3/506 | le Port bridges from 04:30 | — | [attested: UBC p. 24] |
| lindquist | Col. Roy E. Lindquist | 508th PIR | NE of Amfreville; la Fière from dawn; commands the noon attack | — | [attested: UBC pp. 37–39] |
| shanley | Lt. Col. Thomas J. B. Shanley | 2/508 | near Picauville; Hill 30 at 23:00 | — | [attested: UBC pp. 40–41] |
| timmes | Lt. Col. Charles J. Timmes | 2/507 | E of Amfreville, isolated | — | [attested: UBC pp. 38–39] |
| raff | Col. Edson D. Raff | Raff's force | ashore late afternoon; les Forges at night | — | [attested: UBC pp. 53–54] |
| winters | 1st Lt. Richard D. Winters | Co. E, 506th (acting CO) | le Grand Chemin; Brécourt battery from ~08:30 | — | [modern: WP *Brécourt Manor assault*] (optional) |
| falley | Gen.Lt. Wilhelm Falley | 91st LL Division | had set out for Rennes, turned back; at his HQ Château de Bernaville [-1.4046, 49.3895] in the night; killed by 508th paratroopers on the road by the château [-1.4040, 49.3900] at ~06:00 | **killed 06:00** | [modern: Warren p. 59 n. (POW statement 11 June 1944); Harrison p. 297; WP] |
| von-der-heydte | Maj. Friedrich-August Frhr. von der Heydte | 6th Parachute Regiment | N of Périers; ~06:00 orders from Marcks; Carentan morning; St-Côme church tower ~12:00; St-Côme at night | — | [modern: Harrison pp. 297–298, from MS B-839 (postwar)] |
| von-schlieben | Gen.Lt. Karl-Wilhelm von Schlieben | 709th Division | at Rennes for the war game; back at HQ near Valognes [-1.4706, 49.5091] at noon | — | [modern: Harrison p. 297, MS B-845 (postwar)] |
| ohmsen | Oblt.z.S. Walter Ohmsen | Marcouf (Crisbecq) battery | in the battery all day [-1.2967, 49.4803] | — | [modern: WP *Crisbecq Battery*] (optional) |
| jahnke | Lt. Arthur Jahnke | WN5 | WN5 [-1.1749, 49.4160]; captured in the morning | **captured** | [modern: fr WP *Utah Beach*] (optional) |

## 6. Moments (candidates)

1. **00:48 — "The sticks go out over the Cotentin"**. The first serial of ALBANY (2/502) jumps at 00:48
   after crossing the west coast at Portbail into an unexpected cloud bank; by 01:40 the 101st's ten
   serials have dropped 6,600 men across the peninsula, only a fraction on their zones; the 82nd
   follows from 01:45 to 02:45, the 507th and 508th largely into the flooded Merderet [modern: Warren
   pp. 37–55; attested: UBC pp. 14, 31, 37]. Look: the whole sector, -1.45 to -1.18, 49.32–49.45,
   with the troop-carrier tracks coming in from the west and leaving over the Îles St-Marcouf.
2. **04:30 — "Ste-Mère-Église"**. Krause's 3/505, using only knives, bayonets and grenades in the dark,
   is in the town by 04:30 and raises the flag it raised over Naples; the Cherbourg cable is cut, the
   roadblocks are in before daylight. At the same hour Shettle's 33 men reach the le Port bridges and the
   4th Cavalry lands on the Îles St-Marcouf [attested: UBC pp. 24, 33, 43]. Look: Ste-Mère-Église
   [-1.3166, 49.4086], zoom ~4 km.
3. **06:30 — "The wrong beach"**. The first wave touches down almost on time but 2,000 yd south, astride
   Exit 2; there is no opposition at H-hour. Roosevelt, ashore with Co. E, reconnoitres the causeways and
   decides to fight from where they are; the beach is clear in an hour; the DD tanks come in 15 minutes
   late; offshore *Corry* goes down at 06:33 off St-Marcouf [attested: UBC pp. 44–48; Harrison p. 304;
   modern: WP *USS Corry*]. Look: the beach from WN5 [-1.1749, 49.4160] north to les Dunes de
   Varreville, with the transport area and the *Corry* in the corner.
4. **10:00–12:00 — "The two fronts of Ste-Mère-Église"**. At 09:30 the Germans attack Ste-Mère-Église
   from the south with two companies and SP guns; at 10:30 Turnbull's 42 men on the ridge north of
   Neuville-au-Plain meet a column five times their strength and hold it for the rest of the day, while
   Krause and Vandervoort (in a cart, ankle broken) hold the town; Co. I's blow on the southern flank
   makes the Germans withdraw [attested: UBC pp. 33–34; Harrison p. 290]. Look: Neuville–Ste-Mère–
   Fauville, [-1.3200, 49.4150], ~5 km.
5. **12:00 — "Link-up at Pouppeville"**. After three hours of house-to-house fighting, the German
   commander at Pouppeville surrenders to Ewell's 3/501; the 2/8 comes down from the beach and the
   seaborne and airborne forces meet (12:15 in the 101st's report). Taylor learns that the exits are
   secure and turns his division to the south; at 13:00 Cole meets 1/8 at Exit 3 [attested: UBC pp. 18,
   22; 101st report]. Look: Pouppeville [-1.1918, 49.3849] and the three causeways.
6. **12:00–15:00 — "La Fière won and lost"**. Lindquist's noon attack carries Schwartzwalder's company
   across the 500-yd causeway; it goes on to Amfreville instead of holding; the 1057th counterattacks
   with tanks; Levy's dozen fight it out at Cauquigny, Co. B 508th is thrown back into the river; the
   bridgehead is gone, and Timmes is cut off for two days. Co. A 505th's bazookas stop two tanks on the
   causeway [attested: UBC pp. 37–39; Harrison pp. 291–292]. Look: la Fière [-1.3640, 49.4010], ~2 km.
7. **12:00 — "The view from St-Côme"** (German side). Von der Heydte climbs the church tower of St-Côme-du-
   Mont and sees the armada and the landing craft, but no battle: "a summer's day on the Wannsee". He
   sends two battalions north at 19:00 into the 101st's area [modern: Harrison p. 298, MS B-839]. Look:
   St-Côme [-1.2742, 49.3355] looking north-east to the sea.
8. **21:00 — "Gliders into the salient"**. KEOKUK (20:53) and the first echelon of ELMIRA (21:04) come in
   from the sea; ELMIRA's gliders are cast off over LZ W at les Forges while the Georgians still hold
   its north; Raff's tanks have failed twice to break through; many crash with heavy losses; the second
   echelon (22:55) flies over the German lines to LZ O [attested: UBC pp. 53–54; modern: Warren pp.
   65–70]. Look: les Forges–Fauville–Turqueville [-1.3000, 49.3950], ~4 km, dusk.

## 7. Night positions at the end of the day (for the 24:00–01:00 frame)

[attested: UBC pp. 41–42, 53–54 (Map 9); Harrison pp. 288, 328–329; 101st report]
- 4th Division: 1/8 E of Turqueville; 2/8 and 3/8 at les Forges; Raff at les Forges; 12th Inf S of
  Beuzeville-au-Plain; 1/22 and 2/22 at St-Germain-de-Varreville; 3/22 at the S edge of Hamel de Cruttes.
- 101st: 502d Foucarville–le Fournel–St-Martin; 506th (650) Culoville; 3/506 W bank at le Port; 501st
  at la Barquette (Johnson, 280) and near les Droueries (Ballard); 3/501 and Div HQ Hiesville.
- 82nd: 505th Ste-Mère-Église (2/505 north, 3/505 south) and la Fière (1/505 + Maloney + Lindquist);
  Creek at Chef-du-Pont; Shanley on Hill 30 (from ~24:00); Timmes and Millett isolated W of the river.
- German: Turqueville–Fauville salient (795th); 1058th N of Neuville; III./1058 and von der Heydte at
  St-Côme; I./FJR 6 near Ste-Marie-du-Mont, II./FJR 6 toward Fauville; 1057th at Cauquigny/Amfreville;
  northern strongpoints and Crisbecq/Azeville still German.

## 8. For the map maker to decide

1. **Scatter**: draw the airborne battalions as a block where the commander gathered his men (what the
   sources give) and show the scatter as a cloud/dots from the drop time to ~06:00? Or start each block
   at the DZ centre? I have given the DZ (planned) as the first point with state "routed (scattered)"
   where the drop was bad, and the assembly place next.
2. **Mixed groups**: Lindquist's, Gavin's and Johnson's forces were mixtures of regiments. I named
   them by leader. The map could show them as the regiment they mostly were.
3. **Turnbull**: 8 hours (UBC, Harrison) or "more than two" (Balkoski). I suggest UBC.
4. **Corry**: show the sinking at 06:33 with "mine (USN) or Crisbecq's guns (German reports)".
5. **Ships**: fixed inferred positions (no tracks needed except *Corry*); or omit the fire support
   ships and show one "Bombardment Group A" marker.
6. **German start positions** for the 1058th main body, 1057th, 100th Pz Ers Abt and FJR 6
   battalions are inferred. Keep them faint or start them only when they first appear in the sources.
7. Optional small detachments: Co. E 506th at Brécourt (memoir-based), Co. I 505th's flank attack,
   Co. B 508th across the causeway, Lt. Levy at Cauquigny.
8. The 359th Infantry battalion: no destination in my sources; leave out unless another agent has it.

## 9. Places and coordinates [lon, lat]

From OpenStreetMap place/historic nodes (`osm-places.json`) unless marked. "WN/StP" nodes are OSM's
labels for the Atlantic Wall strongpoints. [inferred] = reckoned from a source's description.

| place | [lon, lat] | basis |
|---|---|---|
| Sainte-Mère-Église (church/centre) | [-1.3166, 49.4086] | OSM village |
| Neuville-au-Plain | [-1.3306, 49.4294] | OSM |
| Baudienville ("Bandienville" in UBC) | [-1.3039, 49.4288] | OSM hamlet |
| Fauville | [-1.3120, 49.3970] | OSM hamlet |
| Turqueville | [-1.2787, 49.4071] | OSM |
| Écoquenéauville | [-1.2925, 49.4016] | OSM |
| Les Forges (N13 crossroads) | [-1.2965, 49.3814] | OSM |
| Blosville | [-1.2901, 49.3726] | OSM |
| Hiesville | [-1.2632, 49.3723] | OSM |
| Culoville | [-1.2453, 49.3732] | [inferred: 1,000 yd SW of Holdy, UBC p. 23] |
| Holdy | [-1.2364, 49.3790] | OSM locality |
| Sainte-Marie-du-Mont | [-1.2255, 49.3788] | OSM |
| Hameau Germain ("Germain") | [-1.2247, 49.3861] | OSM |
| Brécourt (manor) | [-1.2258, 49.3878] | OSM; WP coord. [-1.2261, 49.3901] |
| Le Grand Chemin | [-1.2307, 49.3971] | OSM |
| La Houssaye (W end Exit 2) | [-1.2039, 49.4009] | OSM manor |
| Houdienville | [-1.2080, 49.3990] | [inferred: W end of Exit 2, by la Houssaye] |
| Pouppeville | [-1.1918, 49.3849] | OSM |
| Exit 1 beach end (la Petite Dune) | [-1.1816, 49.3896] | OSM isolated dwelling; [inferred] as exit |
| Beau Guillot (WN3) | [-1.1726, 49.3998] | OSM |
| La Dune (WN4) | [-1.1798, 49.4089] | OSM |
| WN5 (Exit 2 beach end, Utah Beach museum) | [-1.1749, 49.4160] | OSM "Wn 05" |
| La Madeleine (WN7) | [-1.1871, 49.4161] | OSM |
| La Grande Dune | [-1.1888, 49.4197] | OSM |
| WN8 (Exit 3 beach end) | [-1.1895, 49.4290] | OSM "Wn 08" |
| Exit 3 west end (Audouville) | [-1.2290, 49.4140] | [inferred] |
| Audouville-la-Hubert | [-1.2411, 49.4088] | OSM |
| StP 9, les Dunes de Varreville (Exit 4 beach end) | [-1.2004, 49.4367] | OSM "StP 09" |
| StP 10 | [-1.2104, 49.4451] | OSM |
| Hamel de Cruttes (Hameau des Cruttes), WN11 | [-1.2244, 49.4558], [-1.2262, 49.4579] | OSM |
| StP 12 | [-1.2306, 49.4623] | OSM |
| Saint-Martin-de-Varreville | [-1.2363, 49.4266] | OSM |
| Mésières ("XYZ") | [-1.2538, 49.4241] | OSM Village des Mézières |
| St-Martin battery | [-1.2440, 49.4285] | [inferred] |
| Saint-Germain-de-Varreville | [-1.2586, 49.4373] | OSM |
| Foucarville | [-1.2582, 49.4413] | OSM |
| Le Fournel | [-1.2796, 49.4365] | OSM Hameau Fournel |
| Beuzeville-au-Plain | [-1.2861, 49.4304] | OSM |
| Ravenoville | [-1.2714, 49.4562] | OSM |
| Saint-Marcouf | [-1.2899, 49.4734] | OSM |
| Crisbecq battery | [-1.2967, 49.4803] | WP coord. |
| Azeville (village) / battery | [-1.3135, 49.4591] / [-1.3110, 49.4570] | OSM / [inferred] |
| Îles Saint-Marcouf | [-1.1498, 49.4957] | OSM |
| *Corry* wreck | [-1.1917, 49.5139] | WP coord. |
| Émondeville | [-1.3425, 49.4587] | OSM |
| Montebourg | [-1.3808, 49.4883] | OSM |
| Saint-Floxel | [-1.3509, 49.4912] | OSM |
| Valognes | [-1.4706, 49.5091] | Nominatim |
| La Fière bridge (Iron Mike memorial, E end) | [-1.3630, 49.4012] | OSM memorial [-1.3629, 49.4014]; [inferred] bridge |
| La Fière manor | [-1.3645, 49.4005] | OSM |
| Railway crossing on the la Fière road | [-1.3520, 49.4040] | [inferred] |
| Cauquigny (church) | [-1.3709, 49.4032] | OSM |
| Amfreville | [-1.3919, 49.4103] | OSM |
| Gourbesville | [-1.4100, 49.4210] | OSM |
| Chef-du-Pont | [-1.3415, 49.3850] | OSM |
| Chef-du-Pont bridge | [-1.3490, 49.3855] | [inferred] |
| Carquebut | [-1.3288, 49.3720] | OSM |
| Hill 30 | [-1.3530, 49.3770] | [inferred] (OSM "Stèle 82AB/508PIR" [-1.3534, 49.3772]; check) |
| Gueutteville / Haut Gueutteville | [-1.3842, 49.3917] / [-1.3824, 49.3864] | OSM |
| Picauville | [-1.4039, 49.3787] | OSM |
| Château de Bernaville (91st Div HQ) | [-1.4046, 49.3895] | OSM |
| Pont-l'Abbé | [-1.4207, 49.3801] | Nominatim |
| Étienville | [-1.4353, 49.3772] | OSM |
| Beuzeville-la-Bastille | [-1.3745, 49.3564] | Nominatim |
| Angoville-au-Plain | [-1.2533, 49.3492] | OSM |
| Vierville | [-1.2470, 49.3597] | OSM |
| Les Droueries | [-1.2600, 49.3430] | [inferred: 1,000 yd NW of Basse-Addeville, UBC p. 28] |
| Basse-Addeville | [-1.2513, 49.3371] | OSM |
| La Barquette (lock) | [-1.2451, 49.3267] | OSM locality |
| Le Port (bridges, Brévands) | [-1.1941, 49.3353] | OSM locality |
| Brévands | [-1.1906, 49.3309] | OSM |
| Le Grand Vey (lock) | [-1.1777, 49.3679] | OSM |
| Saint-Côme-du-Mont | [-1.2742, 49.3355] | OSM |
| Dead Man's Corner | [-1.2686, 49.3284] | OSM (7 June; not needed) |
| Carentan | [-1.2463, 49.3032] | OSM |
| Baupte | [-1.3593, 49.3075] | Nominatim |
| DZ A (centre) | [-1.2550, 49.4200] | [inferred, Warren p. 37] |
| DZ C | [-1.2440, 49.3755] | [inferred, UBC p. 20] |
| DZ D | [-1.2450, 49.3440] | [inferred, UBC p. 26; Harrison p. 286] |
| LZ E | [-1.2720, 49.3770] | [inferred, Warren p. 63] |
| DZ/LZ O | [-1.3380, 49.4180] | [inferred, Warren p. 49] |
| DZ N | [-1.3950, 49.3920] | [inferred, Warren p. 53] |
| DZ T | [-1.3800, 49.4200] | [inferred, Warren p. 55] |
| LZ W | [-1.3000, 49.3870] | [inferred, WP *Mission Elmira*] |
| Transport area (Force U) | [-0.9700, 49.5350] | [inferred: 22,500 yd at ~052° from the planned beaches] |
