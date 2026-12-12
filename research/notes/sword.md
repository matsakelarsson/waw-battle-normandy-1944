# Sword: the 3rd British Division, the commandos and the 6th Airborne Division, 6 June 1944

Notes for `battle.yaml`: the east flank of the landings (I Corps, Lieutenant-General J. T. Crocker),
from 5 June 23:00 to 7 June 01:00. Each claim is marked:

- **[attested: source, page]**: written 1944-47 (war diaries, after-action reports, Admiralty
  Battle Summary No. 39 of 1947, *By Air to Battle* 1945). German Foreign Military Studies
  manuscripts count here too, flagged **(FMS, postwar recollection)**.
- **[modern: who, page]**: later histories (Ellis 1962, Kilvert-Jones 2001, Wikipedia etc.).
- **[inferred]**: my own reckoning.

All times are British Double Summer Time (= German summer time = UTC+2). Every source used here
already keeps that clock (the war diaries, Ellis and BS 39 all give H-hour on Sword as 07:25); none
needed converting.

## 0. Summary

**Solid** (several attested sources agree):
- The coup de main: six Horsa gliders of D Company 2nd Ox and Bucks (Howard) landed at about
  00:16-00:25 by the two bridges; both bridges taken intact within about 15 minutes; one glider
  (Priday/Hooper) landed by the Dives instead. The 7th Para Battalion crossed the canal bridge
  about 01:40 and held Bénouville and Le Port all day; it was relieved by the 2nd Royal Warwicks
  about 00:15-01:00 on 7 June.
- The 5th Para Brigade dropped on DZ N at about 00:50 and held Ranville, Le Bas de Ranville and
  Le Mariquet against the II/125th Panzergrenadiers and assault guns all day.
- The 3rd Para Brigade was badly scattered. Even so, the 9th Para Battalion took the Merville
  battery with about 150 men (success signal 04:45), and the bridges at Varaville, Robehomme,
  Bures (blown 09:15) and Troarn were all blown.
- Sword: H-hour 07:25; the DD tanks of the 13th/18th Hussars were launched at 5,000 yards (34 of 40);
  1st South Lancs (Queen White) and 2nd East Yorks (Queen Red) landed about 07:30; Cod (La Brèche)
  fell soon after 10:00; Hermanville was taken by 09:00.
- The 1st Special Service Brigade landed from 08:20 (No. 4 Cdo with the French troops) and 08:40
  (Lovat, HQ, No. 6 Cdo), took the Riva-Bella battery and the casino area, and reached the bridges
  at 12:30-14:15 (sources differ, see § 4.4).
- The 21st Panzer Division's afternoon attack: about 40 tanks from Lebisey at about 16:20 hit
  the KSLI and Staffordshire Yeomanry at Biéville and Point 61 and lost 13-16 tanks; I/192nd
  Panzergrenadiers reached the sea between Lion and Luc about 20:00; the division pulled back
  after Mallard flew over about 21:00.
- Hillman (HQ of the 736th Grenadier Regiment) was taken by the 1st Suffolks about 20:00-20:15;
  Krug did not surrender until 06:45 on 7 June.
- Force S: HMS Svenner was torpedoed at 05:30 by the 5th Torpedo Boat Flotilla from Le Havre,
  close on the port beam of HMS Largs.

**Uncertain**:
- Glider times at the bridges: 00:16 (usual), 00:20 (Div HQ diary), 00:25 (Ox and Bucks appendix).
- When the commandos reached the bridges: 12:30 (1 SS Bde diary), 13:00 (5 Para Bde), 13:25-13:30
  (7 Para), 13:53 (6 Abn Div HQ), "about 1400" (Pine-Coffin's report, for the piper leading them
  over), 14:15 (45 Cdo).
- Merville: the assault began at 04:15 (9 Para diary) or about 04:30 (the plan); the success signal
  was at 04:45 in every source.
- Positions in the west of Sword (Lion, Point 61) and of the beach-sector boundaries: these are
  placed from village points and descriptions, not from a 1944 map.
- 21st Panzer's morning movements (when the tanks were released, and when they started moving):
  every timing comes from postwar German recollection.

**Not found / not opened**: the 3rd Division's and 8th/185th Brigades' own war diaries (not
online in text), Ford's *Sword Beach* and Zaloga (Osprey; not open), Kieffer's own account, the FMS
manuscripts B-441 (Feuchtinger) and B-621 (Richter) (not found on archive.org). Von Luck's memoir
is cited only as Wikipedia and Kilvert-Jones report it. Ellis, *By Air to Battle*, Battle Summary 39
and Kilvert-Jones were read in OCR from archive.org.

## 1. Sources

Files are in `research/downloads/sword/` (fetch block `research/fetch.d/sword.sh`).

- **6th Airborne war diaries, transcribed by pegasusarchive.org** (`pa-war_*.htm`): Div HQ
  (`war_divhq`), 3rd and 5th Para Brigades and the 6th Airlanding Brigade, the 7th, 8th, 9th, 12th
  and 13th Para Battalions, the 1st Canadian Para Battalion, the 2nd Ox and Bucks, the 1st RUR,
  the armoured recce regiment, 3 Para Sqn RE, and the glider HQ. For commandos and armour, the
  same site has the diaries of 1st SS Brigade, Nos. 3, 4 and 6 Commando, 41 and 45 RM Commando,
  the 13th/18th Hussars and the 2nd Royal Warwicks. Appendices include **Pine-Coffin's report on the
  7th Para** (29 June 1944), **Otway's report and Major Parry's report on the Merville battery**
  (27 June 1944), **the Ox and Bucks appendix on the coup de main**, and the **1st Canadian Para
  Battalion's narrative**. These count as [attested].
- **Reichert, MS B-403**, "Employment of 711 Inf Div on the Invasion Front" (written 1947,
  `pa-rep711Div.htm`) [attested (FMS, postwar recollection)].
- **Admiralty, Battle Summary No. 39, *Operation "Neptune"*** (1947; `bs39-*.txt`). It quotes the
  reports of the Naval Commander of Force S (Talbot) [attested].
- ***By Air to Battle*** (HMSO 1945; `by-air-to-battle-1945.txt`) [attested]. It was only skimmed
  here.
- **Ellis, *Victory in the West* vol. I** (HMSO 1962; `ellis-victory-west-1.txt`), pp. 162-163
  (Svenner), 184-187 (the landing), 199-206 (inland, and 21st Panzer) [modern].
- **Kilvert-Jones, *Sword Beach*** (Battleground Europe, 2001; `kilvert-jones-sword-2001.txt`),
  pp. 65-67 (German order of battle), 76-78 (the plan), 100 (Cod), 144-152 (Hillman, KSLI,
  21st Panzer) [modern]. It quotes Kortenhaus's history of the 21st Panzer Division.
- **Wikipedia** en/fr/de (`wp-*.html`): *Sword Beach*, *Operation Tonga*, *Operation Deadstick*,
  *Operation Mallard*, *Merville Gun Battery*, *21st Panzer Division*, the ships' and people's
  articles [modern].
- **Coordinates**: OpenStreetMap (Nominatim and Overpass, mirror maps.mail.ru), the place nodes
  and the bunkers mapped there (Hillman's R608 "PC Krug", the R669 casemates of Morris and
  Daimler, the Riva-Bella fire-control tower). There are also **grid references from the war
  diaries**, turned into lon/lat by an affine fit on five control points: Pegasus Bridge 098748,
  Horsa Bridge 104746, Merville battery 155776, Le Mesnil crossroads 139729 and Biéville 056740.
  The residuals are under 20 m, and it is good for the 6th Airborne's area and the Orne valley.
  It does **not** fit the 3rd Division's coastal references near Lion: 41 Cdo's grid references
  there come out ~2 km out, perhaps from another sheet or grid, so there I used OSM places instead.
  Grid-derived points are marked **[grid: ref]**.

## 2. Gazetteer (places used in the tracks)

| Place | [lon, lat] | Source |
|---|---|---|
| Pegasus Bridge (Bénouville canal bridge) | [-0.2741, 49.2424] | OSM |
| Horsa Bridge (Ranville river bridge) | [-0.2668, 49.2403] | OSM |
| Café Gondrée, west end of canal bridge | [-0.2750, 49.2424] | OSM |
| LZ X, glider landing by canal bridge (markers) | [-0.2738, 49.2419] | OSM memorial "Monument Signal" beside the glider markers |
| LZ Y, by river bridge | [-0.2665, 49.2412] | [inferred: just N of Horsa Bridge, east bank] |
| DZ N / LZ N centre (118749-113737) | [-0.2539, 49.2376] | [grid: 115743] |
| 7 Para / 5 Bde RV, N end of wood 112745 | [-0.2572, 49.2395] | [grid: 112745] |
| 5 Para Bde HQ farm 106741 | [-0.2655, 49.2356] | [grid: 106741] |
| Le Port church (snipers' tower) | [-0.2759, 49.2466] | OSM |
| Wooded escarpment, Le Port (B Coy 7 Para) | [-0.2760, 49.2442] | [grid: 096750] |
| 7 Para HQ, small wood / road junction 097748 | [-0.2752, 49.2423] | [grid: 097748] |
| Bénouville château (A Coy 7 Para area, south end) | [-0.2820, 49.2366] | OSM |
| Abandoned battery 105765 (7 Para outpost) | [-0.2616, 49.2588] | [grid: 105765] |
| Ranville church 116734 | [-0.2546, 49.2289] | [grid: 116734] |
| Ranville village | [-0.2565, 49.2323] | OSM |
| Le Bas de Ranville (12 Para; Div HQ) | [-0.2652, 49.2302] | OSM |
| Château de Guernon-Ranville, Le Bas de Ranville | [-0.2650, 49.2309] | OSM |
| Crossroads 103727 (12 Para A Coy, evening) | [-0.2723, 49.2221] | [grid: 103727] |
| Le Mariquet (13 Para A Coy) | [-0.2541, 49.2263] | OSM |
| Hérouvillette | [-0.2426, 49.2206] | OSM |
| Escoville | [-0.2386, 49.2104] | OSM |
| Sainte-Honorine-la-Chardonnerette | [-0.2747, 49.2081] | OSM |
| Longueval | [-0.2890, 49.2167] | OSM |
| Colombelles | [-0.2972, 49.2041] | OSM |
| Merville battery | [-0.1968, 49.2698] | OSM (museum); [grid: 155776] gives [-0.1970, 49.2688] |
| "Carrefour du 9ème Bataillon", Gonneville | [-0.1874, 49.2642] | OSM |
| Gonneville-en-Auge (Gonneville-sur-Merville) | [-0.1903, 49.2605] | OSM |
| DZ V centre (square 1775) | [-0.1764, 49.2497] | [grid: 175755] |
| Varaville church | [-0.1584, 49.2541] | OSM |
| Château (Haras) de Varaville, pillbox in grounds | [-0.1677, 49.2526] | OSM |
| Varaville bridge 186759 | [-0.1618, 49.2536] | [grid: 186759] |
| Robehomme church (OP) | [-0.1548, 49.2313] | OSM |
| Robehomme bridge 199739 | [-0.1500, 49.2344] | [grid: 199739] |
| Le Mesnil crossroads (3 Bde HQ, 1 Cdn Para) | [-0.2245, 49.2243] | [grid: 139729]; OSM hamlet [-0.2270, 49.2243] |
| Bréville | [-0.2256, 49.2413] | OSM |
| Amfreville / Le Plein (Château d'Amfreville) | [-0.2346, 49.2480] | OSM |
| Road junction 133757, Hauger (east end of Le Plein) | [-0.2284, 49.2513] | [grid: 133757] |
| La Haute Écarde (1 SS Bde HQ night) | [-0.2487, 49.2487] | OSM |
| Crossroads 121755, Ranville-Sallenelles road | [-0.2438, 49.2492] | [grid: 121755] |
| Sallenelles | [-0.2308, 49.2637] | OSM |
| Merville (hamlet; 45 Cdo night) | [-0.1982, 49.2731] | OSM |
| DZ K centre (square 1269) | [-0.2518, 49.1914] | [grid: 125695] |
| Touffréville | [-0.2240, 49.1906] | OSM |
| Crossroads 146695 (8 Para PIAT ambush) | [-0.2257, 49.1915] | [grid: 146695] |
| Track crossing 153700 (8 Para HQ, morning) | [-0.2158, 49.1964] | [grid: 153700] |
| Road junction 140704 (8 Para, afternoon) | [-0.2312, 49.2002] | [grid: 140704] |
| Bures bridges (Port de Bures) | [-0.1680, 49.2006] | OSM locality |
| Troarn | [-0.1821, 49.1819] | OSM (the bridge was on the Dives east of the town; not placed) |
| Bois de Bavent | [-0.1923, 49.2100] | OSM |
| La Brèche d'Hermanville (Cod, WN 20) | [-0.3025, 49.2978] | OSM, Place du Cuirassé Courbet (memorials) |
| Le Bas Lion (east end of Lion seafront) | [-0.3161, 49.3026] | OSM |
| Colleville-Plage bunker R612 (WN 18) | [-0.2810, 49.2929] | OSM |
| Hermanville-sur-Mer | [-0.3144, 49.2870] | OSM |
| Colleville church | [-0.2975, 49.2759] | OSM |
| Morris (WN 16), R669 casemates | [-0.3070, 49.2727] | OSM bunkers |
| Hillman (WN 17), R608 "PC Krug" | [-0.3097, 49.2658] | OSM bunker |
| Daimler (WN 12), R669 casemates | [-0.2692, 49.2725] | OSM bunkers (attribution to Daimler [inferred: KJ p. 77 "by the water tower at Ouistreham"]) |
| Riva-Bella fire-control tower (Grand Bunker) | [-0.2524, 49.2875] | OSM |
| Riva-Bella battery gun pits | [-0.2520, 49.2888] | OSM "Encuvement" |
| Casino strongpoint site, Riva-Bella (Kieffer memorial) | [-0.2623, 49.2906] | OSM [inferred that the memorial marks the 1944 casino] |
| Ouistreham lock | [-0.2486, 49.2794] | OSM |
| Lion-sur-Mer | [-0.3155, 49.3006] | OSM |
| Château de Lion | [-0.3323, 49.3025] | OSM |
| Le Haut Lion (between Lion and Luc) | [-0.3297, 49.3030] | OSM |
| Luc-sur-Mer | [-0.3560, 49.3170] | OSM |
| Saint-Aubin-d'Arquenay | [-0.2875, 49.2631] | OSM |
| Périers-sur-le-Dan | [-0.3434, 49.2601] | OSM |
| Beuville | [-0.3250, 49.2426] | OSM |
| Biéville | [-0.3282, 49.2340] | OSM; [grid: 056740] agrees |
| Lebisey (hamlet) | [-0.3435, 49.2146] | OSM |
| Bois de Lébisey | [-0.3375, 49.2124] | OSM |
| Blainville-sur-Orne | [-0.3003, 49.2283] | OSM |
| Plumetot | [-0.3571, 49.2783] | OSM |
| Cresserons | [-0.3548, 49.2882] | OSM |
| Caen (centre) | [-0.3706, 49.1822] | OSM |
| 716 Div HQ bunker, La Folie-Couvrechef | [-0.3822, 49.2012] | OSM quarter |
| Vimont (125 PzGr HQ) | [-0.1972, 49.1222] | OSM |
| Cairon | [-0.4462, 49.2341] | OSM |

**Not placed (map maker to place from a 1944 map):** Point 61 (the crossroads on the D60a between
Colleville and Périers where the D220 begins [modern: Kilvert-Jones p. 148]); the strongpoint at
Lion (Trout, WN 21) and its crossroads; the Troarn bridge; LZ W exactly (see § 3.6).

### 2.1 The beach sectors

Queen sector ran from Lion to La Brèche and Roger from La Brèche to Ouistreham [modern: en
Wikipedia *Sword Beach*]. The assault went in on Queen White (right, west: 1st South Lancs) and
Queen Red (left, east: 2nd East Yorks) [modern: Kilvert-Jones p. 100]. The leading companies
landed "on the beach between la Brèche and Lion sur Mer" [modern: Ellis p. 186]. Cod faced both
battalions: the South Lancs' C Company turned east towards it, and the East Yorks' B Company and HQ
landed opposite its western end [modern: Kilvert-Jones p. 100].

Suggested lines, all **[inferred]**; each beach is about 1 km of shore, the shoreline at high water:
- Queen White: from [-0.3160, 49.3015] (Le Bas Lion) to [-0.3025, 49.2985] (La Brèche).
- Queen Red: from [-0.3025, 49.2985] to [-0.2880, 49.2955].
- Roger: from [-0.2880, 49.2955] to Riva-Bella [-0.2600, 49.2915].

Kilvert-Jones calls Cod "Strongpoint 0880" after its map square. With the grid fit above that
square lies about 1.5 km east of La Brèche, but the fit fails on this coast (see § 1), so I keep
Cod at La Brèche, where Ellis and the memorials put it.

## 3. 6th Airborne Division (Major-General R. N. Gale)

### 3.0 Timeline in brief

| Time | Event | Source |
|---|---|---|
| 5 Jun 22:56-23:00 | Coup de main gliders and 5 Bde command post take off (Tarrant Rushton, Harwell) | [attested: 5 Para Bde WD 5 Jun "2300"; OBLI Appx A "[2354 hrs??]" is garbled] |
| 6 Jun 00:15-00:20 | Pathfinders and Poett's command post drop on DZ N | [attested: 5 Para Bde WD "0015"]; Poett "0019" [modern: en Wikipedia *Nigel Poett*] |
| 00:16-00:25 | Coup de main gliders land by the bridges | Div HQ WD "0020"; OBLI Appx A "0025"; 5 Bde WD "0015" |
| 00:20 | Recce parties of 8 and 9 Para drop | [attested: 8 Para WD, 9 Para WD] |
| 00:30-00:40 | 100 Lancasters bomb Merville; miss | [attested: 9 Para WD "0030"; Otway report] |
| 00:50-01:00 | Main drops: 5 Bde on DZ N; 3 Bde on DZ V and K | [attested: 13 Para WD "0050"; 7 Para WD "0100"; 3 Bde WD "0056"] |
| 01:40 | 7 Para's lead crosses the canal bridge | [attested: Pine-Coffin report] |
| 02:30-03:00 | 13 Para clears Ranville | [attested: 13 Para WD "0300"] |
| 03:20-03:35 | Second gliders on LZ N: Gale, Div HQ, 4 A/L A Tk Bty | [attested: 13 Para WD "0320"; Div HQ WD "0335"; 5 Bde WD "0330"] |
| 04:00 | 12 Para occupies Le Bas de Ranville | [attested: 5 Bde WD] |
| 04:15-04:45 | Merville battery stormed; success signal 04:45 | [attested: 9 Para WD; Otway report] |
| ~06:30 | Robehomme bridge blown by B Coy 1 Cdn Para | [attested: 1 Cdn Para narrative] |
| 06:30 | 8 Para PIATs stop six half-tracks at 146695 | [attested: 8 Para WD] |
| 09:15 | Bures bridges blown | [attested: 8 Para WD "1000 ... blown at 0915"] |
| 10:20-10:33 | 13 Para's A Coy repels 40 men and 3 assault guns at Le Mariquet | [attested: 13 Para WD] |
| ~10:30 | Varaville pillbox surrenders (42 PW) | [attested: 1 Cdn Para narrative] |
| ~11:00-13:00 | Counterattacks on 7 Para (from the NW and S) and on 12 Para (from the S) | [attested: 5 Bde WD; 12 Para WD "1200"] |
| 12:30-14:15 | Commandos reach and cross the bridges | see § 4.4 |
| 17:00 | 3 Bde reports Varaville, Robehomme and Bures bridges blown | [attested: Div HQ WD "1700"] |
| 21:00-21:30 | Operation Mallard: gliders on LZ N and W | [attested: Div HQ WD "2100"; 1 RUR WD "2100"] |
| 22:30-24:00 | 2 R Warwicks clear Le Port and attack Bénouville | [attested: 7 Para WD "2230"; Ellis p. 205] |
| 7 Jun 00:15-01:00 | 7 Para relieved, crosses back over the canal | [attested: 7 Para WD "0015"; Pine-Coffin "0100"; 5 Bde WD "0100"] |

### 3.1 Coup de main: D Company 2nd Ox and Bucks (Major R. J. Howard)

Composition: D Company and two platoons of B Company, with 30 sappers of the 249th Field Company RE, in six
Horsa gliders from Tarrant Rushton. Three gliders were briefed for each bridge, to land within 50
yards of it. The German guard was believed to be 50 men [attested: OBLI Appx A]. The gliders were
towed by Halifaxes [modern: pegasusarchive *Coup de Main* list, after Edwards].

How it went [attested: OBLI WD Appx A, unless marked]:
- **Glider 1** (No. 25 Pl, Lt Brotheridge, with Howard) crash-landed "within 20x" (20 yards) of the canal
  bridge "at 0025 hrs". It attacked across at once, and the sappers cut wires and removed charges. Brotheridge was shot crossing the bridge
  and died two hours later.
- **Glider 2** (No. 24 Pl, Lt Wood) landed a minute later and **glider 3** (No. 14 Pl, Lt Smith) half a minute
  after that. Wood and his platoon sergeant were wounded; Cpl Godbold took command.
- **The river bridge**: only two gliders arrived there: No. 17 Pl (Lt Fox) and No. 23 Pl (Lt Sweeney).
  "Little opposition".
- **Both bridges** were taken intact and mopped up "within 15 mins of landing". The charges were
  not in place; they were found later in a hut nearby [attested: Div HQ WD 00:20].
- **The missing glider** (No. 22 Pl, Lt Hooper, with Capt Priday, the company second-in-command) landed by a bridge on
  the Dives. It fought its way back, and reached the regiment at the Ranville château at 02:30 on 7 June
  [attested: OBLI WD 7 Jun 01:30, and Appx A, which says "0230 hrs 8/6/44"]. Where it
  landed is not given; the OBLI diary says "landed in the area of VARAVILLE Bridge".
- **Within an hour**, "two or three tanks" came at the bridges from the west; a PIAT of No. 17 Pl
  (brought over from the river bridge) knocked out the first.
- **After first light**, a gunboat came up the canal from the sea and shot up 7 Para HQ, and was put out of
  action by a PIAT [attested: OBLI Appx A; Pine-Coffin report].
- **Relief**: the 7th Para "reached us 3 hours after our landing, 2 hours later than expected"
  [attested: OBLI Appx A]. About 02:10 Howard came under Pine-Coffin's command and pulled back to
  hold the river bridge and the ground between the bridges [attested: Pine-Coffin report].
- **Losses**: 1 officer and 3 ORs killed, 2 officers and 15 ORs wounded, 2 ORs missing [attested:
  OBLI Appx A].

**The time** varies by source:
- 00:20 [attested: Div HQ WD].
- 00:25 [attested: OBLI Appx A].
- 00:15 [attested: 5 Bde WD].
- 00:16 is the usual figure [modern: en Wikipedia *Operation Deadstick*].

**Draw 00:16 for glider 1**, the others within two minutes, and the bridges "taken" by 00:30. The
diaries round to five minutes; 00:16 comes from the glider pilots' logs as usually cited [modern].

Proposed units:
- `obli-d-coy-canal`, "D Coy 2 Ox & Bucks (canal bridge)", label "D/2 OBLI", British, infantry
  (glider-borne airborne), company (3 platoons, about 90 men + 15 sappers [inferred: 3 gliders x
  ~30]), commander Maj R. J. Howard.
- `obli-d-coy-river`, "2 Ox & Bucks platoons (river bridge)", label "D/2 OBLI", British, infantry,
  company (2 platoons, about 60 [inferred]), commander Lt D. B. Fox / Lt H. J. Sweeney.
- `obli-glider-4`, "Priday's glider", optional; landed near the Dives (place unknown).

Track `obli-d-coy-canal`:

| Time | Position | Place | State | Source |
|---|---|---|---|---|
| 00:16 | [-0.2738, 49.2419] | LZ X, by canal bridge | engaged | Deadstick (modern); OBLI Appx A |
| 00:30 | [-0.2745, 49.2424] | canal bridge, both banks | formed | OBLI Appx A ("within 15 mins") |
| 01:30 | [-0.2752, 49.2428] | west end of bridge, Café Gondrée | engaged | OBLI Appx A (tanks from the west) |
| 02:10 | [-0.2705, 49.2412] | between the bridges | formed | Pine-Coffin report |
| 7 Jun 01:00 | [-0.2705, 49.2412] | between the bridges, still holding | formed | OBLI Appx A ("still defending the Brs when the Regt landed ... 2300") |

Track `obli-d-coy-river`:

| Time | Position | Place | State | Source |
|---|---|---|---|---|
| 00:17 | [-0.2665, 49.2412] | LZ Y, by river bridge | engaged | OBLI Appx A |
| 00:30 | [-0.2668, 49.2403] | river bridge | formed | OBLI Appx A |
| 7 Jun 01:00 | [-0.2668, 49.2403] | river bridge | formed | [inferred] |

The German bridge guard (`ger-bridge-guard`, "Bridge guard (736 GR)", label "Brückenwache",
platoon, ~50 [attested: OBLI Appx A, briefing figure]) should be drawn routed at 00:25 [inferred].

### 3.2 5th Parachute Brigade (Brigadier J. H. N. Poett)

Brigade HQ [attested: 5 Para Bde WD]:
- **00:15**: command post lands on DZ N.
- **01:00**: Bde HQ lands, mostly "off & to the EAST of DZ".
- **02:15**: 30% at the RV 112745.
- **05:30**: moves to the farm at 106741.
- **11:00 onward**: counterattacks on 7 Para by elements of the 736th GR and 192nd PzGr Regt, with
  light tanks and assault guns. From **12:00**, the 125th PzGr Regt attacks 12 Para from the south.
- **13:00**: the commandos cross. **13:30**: tanks of the 13th/18th Hussars reach the bridges.

The Div HQ diary credits Poett personally with restoring "a critical situation" 500 yards south
of the Pont Tournant at 13:00 [attested: Div HQ WD 13:00].

Unit `para-5-bde-hq`, "5th Parachute Brigade HQ", label "5 Para Bde", headquarters, brigade,
Brig J. H. N. Poett.

| Time | Position | Place | State | Source |
|---|---|---|---|---|
| 00:15 | [-0.2539, 49.2376] | DZ N | formed | 5 Bde WD |
| 02:15 | [-0.2572, 49.2395] | RV 112745 | formed | 5 Bde WD |
| 05:30 | [-0.2655, 49.2356] | farm 106741 | formed | 5 Bde WD |
| 7 Jun 01:00 | [-0.2655, 49.2356] | farm 106741 | formed | 5 Bde WD (moves only 7 Jun 11:00) |

#### 7th (Light Infantry) Parachute Battalion (Lt-Col R. G. Pine-Coffin)

Strength: by 01:30 Pine-Coffin had "about 50% of the riflemen and bren gunners", and no mortars,
MMGs or wireless; 170 ORs missed the RV [attested: Pine-Coffin report; 7 Para WD]. **Draw about
300 at 01:30 [inferred: half of a ~610 battalion], rising to ~400 by 11:00** as stragglers came
in ("1100 - 7 Para Bn extend brhead posns on arrival of further tps" [attested: 5 Bde WD]).

Deployment west of the canal [attested: Pine-Coffin report]:
- **A Coy** (Maj Taylor) to the south end of Bénouville. It was cut off all day, held 17 hours and
  destroyed one Mk IV and one assault gun with Gammon bombs.
- **B Coy** to Le Port and the wooded escarpment (096750). Snipers in Le Port church tower: 12
  bodies were found there later.
- **C Coy** split into battle outposts, the remainder held as the counterattack force at Bn HQ by
  the small wood (097748).
- **A battle outpost** (Lt Parrish) in the abandoned battery at 105765, east of the canal, all day.
- The enemy made "eight separate attacks", each of about a company, mostly from the north-west
  or west, plus armoured cars and two gunboats.
- **Relief**: the 2nd R Warwicks arrived 21:15 [attested: Pine-Coffin report; the 7 Para WD has
  22:30 for their attack on Bénouville]. 7 Para passed back over the canal at 01:00 on 7 June
  [attested: Pine-Coffin], or was relieved at 00:15 and in reserve at 105734 by 00:45 [attested:
  7 Para WD].

Losses on 6 June:
- WD: 3 officers + 16 ORs killed, 4 officers + 38 ORs wounded, 170 ORs missing.
- Pine-Coffin's report: 18 killed, 36 wounded.

Unit `para-7`, "7th Parachute Battalion", label "7 Para", airborne infantry, battalion, Lt-Col
R. G. Pine-Coffin. Split A Coy as `para-7-a-coy` if the map wants the cut-off company.

| Time | Position | Place | State | Source |
|---|---|---|---|---|
| 00:50 | [-0.2539, 49.2376] | DZ N (scattered) | formed | 7 Para WD; Pine-Coffin |
| 01:30 | [-0.2572, 49.2395] | RV, N end of wood 112745 | moving | Pine-Coffin |
| 01:40 | [-0.2741, 49.2424] | canal bridge | moving | Pine-Coffin |
| 02:10 | [-0.2752, 49.2423] | Bn HQ 097748; companies out to Le Port and Bénouville | engaged | Pine-Coffin |
| 11:00 | [-0.2752, 49.2423] | same; attacks from NW and S | engaged | 5 Bde WD |
| 13:30 | [-0.2752, 49.2423] | No. 6 Cdo reaches Bn HQ | engaged | Pine-Coffin |
| 21:15 | [-0.2752, 49.2423] | Warwicks arrive | engaged | Pine-Coffin |
| 7 Jun 00:45 | [-0.2683, 49.2288] | Bde reserve 105734, Le Bas de Ranville | formed | 7 Para WD |

`para-7-a-coy` (Maj N. Taylor, then Capt R. Webber, about 60 [inferred]):

| Time | Position | Place | State | Source |
|---|---|---|---|---|
| 02:10 | [-0.2820, 49.2366] | south end of Bénouville (château) | engaged | Pine-Coffin |
| 19:00 | [-0.2820, 49.2366] | surrounded; one platoon of C Coy reinforces | engaged | Pine-Coffin |
| 23:30 | [-0.2820, 49.2366] | relieved by 2 R Warwicks | formed | Ellis p. 205 ("nearly midnight") |
| 7 Jun 01:00 | [-0.2741, 49.2424] | crossing the canal eastward | moving | Pine-Coffin |

#### 12th (Yorkshire) Parachute Battalion (Lt-Col A. P. Johnson)

The tasks were to hold Le Bas de Ranville and the high ground south of it (B and C Coys forward), with A Coy
north covering the rear and watching the bridges. Missing at the start: Maj Mayfield, Capt Turnbull, Lts
Sharp and Austin and 100 ORs [attested: 12 Para WD 01:00]. By 04:00 it was "approx about 2 coys" in Le Bas de
Ranville, taking prisoners of the 736 GR [attested: 5 Bde WD].
- **12:00**: Capt Sim and 7 ORs held off a company with 3 assault guns at a hedgerow SW of the battalion
  (4 killed). A "Tiger tank" was claimed destroyed in B Coy area; this was surely a Mk IV or an
  assault gun [inferred: there were no Tigers in the sector].
- **21:00**: the battalion came under the 6th Airlanding Brigade; A Coy moved forward to the crossroads 103727
  [attested: 12 Para WD].

Unit `para-12`, "12th Parachute Battalion", label "12 Para", airborne infantry, battalion, ~350 at
04:00 [inferred: "2 coys" plus HQ].

| Time | Position | Place | State | Source |
|---|---|---|---|---|
| 00:50 | [-0.2539, 49.2376] | DZ N | formed | 12 Para WD |
| 04:00 | [-0.2652, 49.2302] | Le Bas de Ranville | formed | 5 Bde WD |
| 12:00 | [-0.2665, 49.2280] | high ground S of Le Bas de Ranville | engaged | 12 Para WD; 5 Bde WD |
| 21:00 | [-0.2723, 49.2221] | A Coy forward to crossroads 103727; Bn at Le Bas de Ranville | formed | 12 Para WD |

#### 13th (Lancashire) Parachute Battalion (Lt-Col P. J. Luard)

What happened [attested: 13 Para WD]:
- **00:50**: drop on DZ N.
- **02:30**: off from the RV, rallied by hunting horn.
- **03:00**: Ranville cleared. Prisoners of 7./II/125 PzGr Regt.
- **A Coy cleared the LZ poles** for the 03:20 gliders.
- **06:00**: Hérouvillette reported held.
- **10:20-10:33**: A Coy attacked by about 40 men and 3 assault guns; A/Tk guns knocked out 3 (2 destroyed).
- **12:10**: one more gun knocked out.
- **12:12**: C Coy counterattacked: 1 officer and 42 ORs of the enemy killed, 6 captured.
- **17:10**: A Coy attacked again by about 50 of 3./I/125.

Losses: 1 OR killed, 25 ORs wounded, 2 officers and 56 ORs missing.

Unit `para-13`, "13th Parachute Battalion", label "13 Para", airborne infantry, battalion, ~450
[inferred: 58 missing from ~510 dropped].

| Time | Position | Place | State | Source |
|---|---|---|---|---|
| 00:50 | [-0.2539, 49.2376] | DZ N | formed | 13 Para WD |
| 02:30 | [-0.2539, 49.2376] | leaves RV | moving | 13 Para WD |
| 03:00 | [-0.2546, 49.2289] | Ranville (church) | formed | 13 Para WD |
| 10:20 | [-0.2541, 49.2263] | A Coy at Le Mariquet attacked | engaged | 13 Para WD; Ellis p. 200 |
| 12:12 | [-0.2541, 49.2263] | C Coy counterattack | engaged | 13 Para WD |
| 17:10 | [-0.2541, 49.2263] | A Coy attacked again | engaged | 13 Para WD |
| 7 Jun 01:00 | [-0.2546, 49.2289] | Ranville | formed | 13 Para WD |

#### Division HQ and Gale

- **03:35**: "Div HQ and 4 A Tk Bty landed" [attested: Div HQ WD]. The 13 Para WD gives 03:20 for
  the glider party, and the 5 Bde WD 03:30. 9 x 6-pounders and 2 x 17-pounders landed safely
  [attested: 5 Bde WD].
- **12:30**: Div HQ at Le Bas de Ranville [attested: Div HQ WD sitrep].
- Mallard landed at 21:00 [attested: Div HQ WD].

Unit `abn-6-div-hq`, "6th Airborne Division HQ", label "6 Abn Div", headquarters, division, Maj-Gen
R. N. Gale.

| Time | Position | Place | State | Source |
|---|---|---|---|---|
| 03:35 | [-0.2539, 49.2376] | LZ N | formed | Div HQ WD |
| 05:00 | [-0.2650, 49.2309] | Le Bas de Ranville (château) | formed | Div HQ WD 12:30 sitrep (time of move not stated; [inferred]) |
| 7 Jun 01:00 | [-0.2650, 49.2309] | same | formed | Div HQ WD |

`abn-4-atk-bty`, "4th Airlanding Anti-Tank Battery", label "4 A/L A Tk", artillery, battery,
11 guns: LZ N at 03:30, then deployed around Ranville and Le Mariquet. It knocked out the
assault guns at 10:33 [attested: 13 Para WD]. Commander not found.

### 3.3 3rd Parachute Brigade (Brigadier S. J. L. Hill)

The brigade dropped "over an enormous area and is now about one third str." [attested: Div HQ WD
17:00].
- **00:56**: Bde HQ dropped, widely scattered. The brigadier was wounded "in early morning by bomb
  fragment" [attested: 3 Bde WD].
- **09:00**: HQ opened at the Le Mesnil crossroads 141728, protected by 1 Cdn Para. Its strength was 9
  officers and 12 ORs, plus a defence platoon of 1 officer and 26 [attested: 3 Bde WD].

**Hill**: he landed in the flooded Dives valley about half a mile from Cabourg and waded for hours
[modern: en Wikipedia *James Hill*]. He then gathered men and made for the Merville/Sallenelles
area. He was hit by bombs or strafing: the Canadian narrative speaks of "the bombing attack that
caught this party enroute to LE MESNIL" [attested: 1 Cdn Para narrative], the 3 Bde WD of a "bomb
fragment", and Wikipedia of "low-flying German aircraft". He was wounded in the buttocks, and the
officer next to him was killed. He reached Gale at Ranville, then his own HQ at Le Mesnil [modern: en Wikipedia
*James Hill*]. The usual telling has the bombs coming from Allied aircraft. The time is not given;
**draw the wounding at about 06:00 near the Bois de Bavent, Gale at about 12:00, Le Mesnil by
about 15:00 [inferred]**. 
The Varaville party: "the Brigade Commander who had arrived in the village from the area in which
he dropped" [attested: 1 Cdn Para narrative]. So Hill was at Varaville in the early morning; the
Frenchman who guided him "towards LE MESNIL" was believed killed in the bombing. Draw Hill via
Varaville [-0.1584, 49.2541] at about 04:30 [inferred].

#### 9th Parachute Battalion (Lt-Col T. B. H. Otway): Merville battery

How it went [attested: 9 Para WD; Otway report; Parry report]:
- **00:20**: the recce ("Trowbridge") party dropped accurately.
- **00:30**: 100 Lancasters bombed the area and missed the battery, nearly killing the recce party.
- **00:50**: the main body dropped "over an enormous area", one stick 30 miles east. Otway's own aircraft
  dropped on top of a German HQ.
- **02:35**: 110 at the RV; **02:50**: 150, with 10+10 Bangalore torpedoes, one Vickers, no mortars, no 6-pdrs,
  no sappers, no field ambulance. The battalion set off.
- **04:00**: O Group. Two gaps were blown, and four assault parties of about 12 went in, one per casemate. One glider
  crash-landed in an orchard by the firm base; the other came down 4-5 miles away.
- **The guns** were 75 mm (in fact Czech 100 mm howitzers [modern: en Wikipedia *Merville Gun
  Battery*]), destroyed with Gammon bombs and shell. About 30-40 Germans surrendered from the
  casemates; 22 prisoners were held afterwards.
- **The success signal** was fired at **04:45**, and a pigeon was sent. The assault began "0415" by the WD; the plan had
  the glider landing at about 04:30 and the battery to be destroyed "by 0450 hrs".
- **Strength at the finish**: 80. Casualties: 1 officer killed, 4 wounded; 65 ORs killed, wounded and missing.
- **06:00**: reorganised; **07:30**: set off for Le Plein. It was bombed by Allied aircraft on the way, without loss.
- **09:00**: fired on near the road junction 133757 (Hauger), where a Frenchman warned of "200 Russians". The battalion took the east end of the
  village and then held the Château d'Amfreville; Lt Halliburton was killed. It stayed there until 1 SS Bde
  relieved it in the afternoon of 7 June.

Unit `para-9`, "9th Parachute Battalion", label "9 Para", airborne infantry, battalion, 150 at
02:50 (of about 600 [modern: Wikipedia *Terence Otway* says "about 750"]), Lt-Col T. B. H. Otway.

| Time | Position | Place | State | Source |
|---|---|---|---|---|
| 00:50 | [-0.1764, 49.2497] | DZ V (widely scattered) | formed | 9 Para WD |
| 02:50 | [-0.1874, 49.2642] | RV, by Gonneville | moving | 9 Para WD [RV place inferred from OSM "Carrefour du 9ème Bataillon"] |
| 04:15 | [-0.1950, 49.2685] | firm base S of the battery | engaged | 9 Para WD [inferred position] |
| 04:45 | [-0.1968, 49.2698] | Merville battery taken | engaged | Otway report |
| 06:00 | [-0.1903, 49.2605] | reorganising, Gonneville | formed | 9 Para WD; 1 Cdn narrative (chateau 1576) |
| 07:30 | [-0.2100, 49.2560] | marching to Le Plein | moving | 9 Para WD [inferred midpoint] |
| 09:00 | [-0.2284, 49.2513] | road junction 133757, Hauger | engaged | Appx C |
| 09:30 | [-0.2346, 49.2480] | Château d'Amfreville, Le Plein | engaged | 9 Para WD |
| 7 Jun 01:00 | [-0.2346, 49.2480] | same | formed | Appx C |

The German garrison, `ger-merville-bty`: "Merville battery (1./AR 1716)", label "1./1716",
artillery, battery, four guns. Strength about 130 [modern: en Wikipedia *Merville Gun Battery*;
check]. The commander, Lt Raimund Steiner, was absent at a forward observation post in the dunes
[modern: same; verify]. State: engaged 04:15, destroyed 04:45. The guns were "75 mm" to the
attackers. "As soon as the bty had been captured the Germans began to shell the position
accurately and fast from FRANCEVILLE PLAGE" [attested: Otway report]. The battery was reoccupied
later on 6/7 June [modern: Wikipedia; unverified here].

#### 1st Canadian Parachute Battalion (Lt-Col G. F. P. Bradbrooke)

Companies [attested: 1 Cdn Para narrative]:
- **A Coy** (task: the 9 Para left flank) was nearly gone. Lt Clancy and about 20 went to Gonneville at about 06:00,
  covered 9 Para's withdrawal, left Le Plein at 09:00 and reached Le Mesnil at 15:30.
- **B Coy** (Robehomme): two platoons dropped into the marshes south and west of Robehomme. About 60 men
  gathered at the bridge with Capt Griffin. They waited until 06:30 for the sappers, then blew the bridge with
  their own explosives, and held Robehomme hill with an OP in the church spire. They stayed there until
  23:30 on 7 June.
- **C Coy** (Varaville, the signal exchange, the bridge 186759): it attacked in separate parties. The bridge
  was blown; the château was cleared, but a 75 mm gun in the pillbox killed Lt Walker and four others,
  and mortally wounded Maj McLeod. The pillbox surrendered at about **10:30** (42 PW). Cycle troops of No. 6 Cdo
  arrived at 15:00, and C Coy left for Le Mesnil at 17:30.
- **Bn HQ** reached Le Mesnil at about 11:00 [attested]; "had taken the village by 11:00" [modern:
  pegasusarchive *3rd Para Bde*].

Unit `para-1-cdn`, "1st Canadian Parachute Battalion", label "1 Cdn Para", airborne infantry,
battalion. For the map, three sub-tracks are best: `para-1-cdn-hq`, `para-1-cdn-b`, `para-1-cdn-c`.

`para-1-cdn-hq` (with 3 Bde HQ):

| Time | Position | Place | State | Source |
|---|---|---|---|---|
| 01:00 | [-0.1764, 49.2497] | DZ V | formed | narrative |
| 07:00 | [-0.2000, 49.2300] | moving SW via the château 1574 | moving | narrative [inferred midpoint] |
| 11:00 | [-0.2245, 49.2243] | Le Mesnil crossroads (brickworks) | formed | narrative |
| 7 Jun 01:00 | [-0.2245, 49.2243] | same | formed | narrative |

`para-1-cdn-b` (Capt D. Griffin, ~60):

| Time | Position | Place | State | Source |
|---|---|---|---|---|
| 01:00 | [-0.1560, 49.2250] | marshes S and W of Robehomme | formed | narrative [inferred position] |
| 06:30 | [-0.1500, 49.2344] | Robehomme bridge blown | engaged | narrative |
| 08:00 | [-0.1548, 49.2313] | Robehomme hill, church OP | formed | narrative |
| 7 Jun 01:00 | [-0.1548, 49.2313] | same | formed | narrative |

`para-1-cdn-c` (Maj H. M. McLeod, mortally wounded; ~60):

| Time | Position | Place | State | Source |
|---|---|---|---|---|
| 00:30 | [-0.1764, 49.2497] | DZ V (C Coy dropped first) | formed | narrative |
| 02:00 | [-0.1618, 49.2536] | Varaville bridge (blown) | engaged | narrative (time not given; [inferred] before dawn) |
| 03:00 | [-0.1677, 49.2526] | château and gatehouse; pillbox | engaged | narrative |
| 10:30 | [-0.1584, 49.2541] | pillbox surrenders | formed | narrative |
| 17:30 | [-0.1584, 49.2541] | leaves for Le Mesnil | moving | narrative |
| 20:00 | [-0.2245, 49.2243] | Le Mesnil | formed | [inferred arrival] |

#### 8th Parachute Battalion (Lt-Col A. S. Pearson)

The tasks were the bridges at Troarn and Bures. Many sticks fell on DZ N by mistake (the Div HQ WD and
Wikipedia say a DZ K pathfinder team set its beacons on DZ N [modern: en Wikipedia *Operation Tonga*]).

What happened [attested: 8 Para WD]:
- **01:20**: the CO at the RV with about 30 men.
- **03:30**: 11 officers and ~130 ORs. The CO was wounded in the hand.
- **04:00-04:30**: to the track crossing 153700, with PIATs left at the crossroads 146695.
- **05:00**: Capt Shoppee found Bures unoccupied. **05:45**: the RE party arrived.
- **06:15**: Lt Thompson's party from DZ N joined.
- **06:30**: the PIATs hit six half-tracks of the 21st Panzer Division on the Troarn-Le Mesnil road.
- **09:15**: the Bures bridges were blown.
- **Troarn**: Maj Roseveare RE "was going to try to blow the bridge at TROARN" at about 04:50. The
  WD reports at 10:00 that he "thought that TROARN br. had also been blown".
- **13:00**: the battalion moved to the road junction 140704. **13:30**: C Coy arrived with 4 officers and 51 ORs from
  DZ N, having fought through Hérouvillette.

Unit `para-8`, "8th Parachute Battalion", label "8 Para", airborne infantry, battalion, ~140 at 03:30
rising to ~280 by 13:30 [inferred from the WD's arrivals], Lt-Col A. S. Pearson.

| Time | Position | Place | State | Source |
|---|---|---|---|---|
| 00:50 | [-0.2518, 49.1914] | DZ K (and many on DZ N) | formed | 8 Para WD |
| 04:00 | [-0.2257, 49.1915] | crossroads 146695 | moving | 8 Para WD |
| 04:30 | [-0.2158, 49.1964] | track crossing 153700 | formed | 8 Para WD |
| 06:30 | [-0.2158, 49.1964] | PIATs engage half-tracks at 146695 | engaged | 8 Para WD |
| 13:00 | [-0.2312, 49.2002] | road junction 140704 | moving | 8 Para WD |
| 7 Jun 01:00 | [-0.2312, 49.2002] | S edge of Bois de Bavent | formed | 8 Para WD; Ellis p. 206 |

`re-3-para-sqn-troarn`, "Roseveare's sappers (3 Para Sqn RE)", label "3 Para Sqn", engineers, about
a platoon, Maj J. C. A. Roseveare:

| Time | Position | Place | State | Source |
|---|---|---|---|---|
| 04:50 | [-0.2312, 49.2002] | road junction 140704 | moving | 8 Para WD |
| 05:30 | [-0.1821, 49.1819] | Troarn: through the town to the bridge | engaged | 8 Para WD ("thought ... blown"); time [inferred] |
| 09:15 | [-0.1680, 49.2006] | Bures bridges blown (Capt Juckes's party) | formed | 8 Para WD |

### 3.4 Operation Mallard: 6th Airlanding Brigade (Brigadier the Hon. H. K. M. Kindersley)

The fly-in came at about 21:00 ("shortly before nine o'clock") in two columns. About 100 gliders were released over
Colleville for LZ W, by the canal north of Bénouville, and about 140 went on to LZ N by Ranville [modern: Ellis p.
204]. The navy saw "the first 300 troop-carriers and towed gliders" over Sword "shortly before
2100", and a second contingent 20 minutes later [attested: BS 39 p. 104]. The parachute resupply
followed at 23:00-23:30 [attested: 5 Bde WD; 13 Para WD].
- **1st RUR** (Lt-Col R. J. H. Carson) on LZ N. The first glider touched down at 21:00 at 116749, "6 mins before
  time scheduled". The battalion was at Le Bas de Ranville (farm 105734) at 22:30, complete less one rifleman [attested: 1
  RUR WD]. One glider was on fire on the LZ.
- **2nd Ox and Bucks** (Lt-Col M. Roberts) on LZ W ("All gliders except four landed on or somewhere near
  the L.Z."). It formed at the road junction 098754 at Le Port, crossed the bridges at 22:15-23:00, and was at the
  Ranville château at 01:30 on 7 June. Four gliders, including Bn HQ, did not arrive [attested: OBLI WD].
- **6th Airborne Armoured Reconnaissance Regiment** (Lt-Col G. Stewart; Tetrarch light tanks) and
  **211 Light Battery** on LZ N [attested: Div HQ WD 21:00].
- **The German side**: "Attack by 21st Panzer Division rendered useless by heavily concentrated airborne
  troops" [modern: Ellis p. 204, quoting the Seventh Army telephone log].

Units:
- `airlanding-1-rur`, "1st Royal Ulster Rifles", label "1 RUR", glider-borne infantry, battalion
  (~800 [inferred]).

  | Time | Position | Place | State | Source |
  |---|---|---|---|---|
  | 21:00 | [-0.2513, 49.2434] | LZ N 116749 | formed | 1 RUR WD |
  | 22:30 | [-0.2683, 49.2288] | Le Bas de Ranville, farm 105734 | formed | 1 RUR WD |

- `airlanding-2-obli`, "2nd Ox and Bucks Light Infantry", label "2 OBLI", glider-borne infantry,
  battalion (~700 less D Coy and 4 gliders [inferred]).

  | Time | Position | Place | State | Source |
  |---|---|---|---|---|
  | 21:00 | [-0.2780, 49.2520] | LZ W, N of Le Port | formed | Ellis p. 204; position [inferred] |
  | 22:15 | [-0.2727, 49.2481] | road junction 098754, Le Port | moving | OBLI WD |
  | 23:00 | [-0.2611, 49.2385] | concentration area 109744 | formed | OBLI WD |
  | 7 Jun 01:00 | [-0.2610, 49.2337] | start point 110739, moving to Ranville château | moving | OBLI WD (01:30) |

- `abn-armd-recce`, "6th Airborne Armoured Recce Regiment", label "6 AARR", armour (airborne),
  ~20 Tetrarchs [modern; check `war_Recce`]: LZ N at 21:00, then to Le Bas de Ranville [inferred].
- `abn-6-airlanding-bde-hq`: Bde HQ at 107734 at 22:15 [attested: 6 A/L Bde WD] → [-0.2658, 49.2289].

`devon-12`: the 12th Devons came by sea on 7 June; out of the frame for 6 June.

**LZ W**: the OBLI WD does not give the zone's reference. Ellis has gliders released over
Colleville "to land near the canal north of Bénouville". I put its centre at [-0.2780, 49.2520]
[inferred], between Le Port and Saint-Aubin-d'Arquenay; **check against a Mallard map**.

## 4. Sword: the 3rd British Division (Major-General T. G. Rennie)

### 4.0 Timeline

| Time | Event | Source |
|---|---|---|
| ~05:10-05:30 | Force S arrives at the lowering position; bombardment opens | [attested: Talbot in BS 39 pp. 87-88] |
| 06:16 | DD tanks of A and B Sqns 13/18 H launched at 5,000 yd | [attested: 13/18 H account (regimental history quoted)] |
| 07:23-07:30 | DD tanks touch down (31 of 34 launched) | [attested: 13/18 H account "about 07.23"; BS 39 p. 103 "about 0730"] |
| 07:25 | H-hour; AVREs of 5 Assault Regt RE touch down; Lt-Col Cocks killed | [attested: BS 39 p. 103]; Ellis p. 184: flotilla touched down 07:26 |
| 07:30 | Leading companies of 1 S Lancs and 2 E Yorks land | [modern: Ellis p. 186]; BS 39: "within five minutes of the A.V.R.E." |
| 07:45 | Aimed fire from guns on the beach ceases | [attested: BS 39 p. 103] |
| 07:50 | Reserve companies (H+20); No. 4 Cdo and French troops touch down | [attested: BS 39 p. 104 "0750"]; 4 Cdo WD gives first wave "0820" |
| 08:15 | RHQ and C Sqn 13/18 H land (H+45) | [attested: 13/18 H WD] |
| 08:40-08:45 | Lovat, 1 SS Bde HQ, No. 6 Cdo, 41 RM Cdo land | [attested: 1 SS Bde WD; 6 Cdo WD; 41 Cdo WD] |
| ~08:30-09:00 | 1st Suffolks land | [modern: Kilvert-Jones; "troublous", Ellis p. 187] |
| 09:00 | Hermanville taken by S Lancs; tanks through the exits | [modern: Ellis p. 186; attested: 13/18 H WD] |
| 09:05-09:10 | No. 3 Cdo, 45 RM Cdo land | [attested: 3 Cdo WD 09:05; 45 Cdo WD 09:10] |
| 09:06 | Two exits open on White | [attested: BS 39 p. 104] |
| 09:43 | Last groups of 8 Bde land | [attested: BS 39 p. 104] |
| ~10:00-10:20 | Cod taken | [modern: Ellis p. 186 "soon after ten o'clock"] |
| ~11:00 | 185 Bde assembled in woods inland of Hermanville | [modern: Ellis p. 202; KJ p. 149] |
| ~12:00 | Morris surrenders (67 men) | [modern: Ellis p. 201; KJ "by midday"] |
| 12:30 | KSLI set off on foot for Caen | [modern: Ellis p. 202] |
| 13:00-13:30 | Suffolks' first attack on Hillman fails at the inner redoubt | [modern: Ellis p. 202 (no time); KJ] |
| 14:00 | KSLI on the Périers rise | [modern: Ellis p. 202] |
| 15:00 | 1 R Norfolk ordered forward; ~150 casualties crossing the corn in front of Hillman | [modern: Ellis p. 203] |
| 15:35 | Talbot lands on the beach | [attested: BS 39 p. 104] |
| ~16:00 | KSLI at Biéville and Beuville | [modern: Ellis p. 203; KJ p. 149] |
| 16:15-17:00 | 21st Panzer's tank attack hits Biéville, then Point 61 | [modern: KJ pp. 150-152; Ellis p. 204] |
| ~16:00 | Reserve 9 Bde's last groups ashore; Brig Cunningham wounded by a mortar bomb | [attested: BS 39 p. 104 (landing)]; [modern: Ellis p. 206] |
| 18:00 | 2 R Warwicks at St-Aubin-d'Arquenay | [modern: Ellis p. 203] |
| 19:00 | Norfolks on high ground between Beuville and Bénouville | [modern: Ellis p. 203] |
| 20:00 | I/192 PzGr reaches the sea between Lion and Luc | [modern: KJ p. 152, after Kortenhaus] |
| 20:00-20:15 | Hillman taken | [modern: KJ p. 145 "about 2000"; Ellis p. 202 "after eight o'clock"] |
| ~20:30 | Commando operations "Frog" and "Deer" against Houlgate/Bénerville cancelled | [attested: BS 39 p. 104 n. 4] |
| 21:00 | Mallard flies over; 21st Panzer pulls back to the Cambes-canal line | [modern: Ellis pp. 204-205] |
| dusk | KSLI company blocked by Lebisey wood; KSLI halts at Biéville-Beuville | [modern: Ellis p. 204] |

### 4.1 The 8th Infantry Brigade (Brigadier E. E. Cass)

The brigade landed "at the time fixed and in the chosen place" [modern: Ellis p. 184]. Twenty LCAs landed
the first wave without a casualty, and the foreshore was "narrowed to about fifteen yards" by the rising tide
[modern: Ellis p. 186].

**1st South Lancashire** (Lt-Col R. P. H. Burbury, killed on the beach. The name is
[unverified]: Kilvert-Jones p. 77 lists "LtCol. J.E.S. Stone", and the 13/18 H account says only that their
CO was killed):
- **The landing**: A and C Coys landed on Queen White at about 07:30. Maj Harwood (A) was killed, and A Coy turned west
  clearing houses, while C Coy turned east to Cod [modern: KJ p. 100].
- **Hermanville** was taken by 09:00 [modern: Ellis p. 186].
- **Losses**: 5 officers killed, 6 wounded, 96 ORs killed or wounded [modern: Ellis p. 186].
- **Lion**: one company went to the right flank with 41 Cdo towards the Lion strongpoint, and was held up
  [modern: Ellis p. 202; attested: 41 Cdo WD].

| Time | Position | Place | State | Source |
|---|---|---|---|---|
| 07:30 | [-0.3080, 49.3000] | Queen White, touch-down | engaged | Ellis p. 186; position [inferred] |
| 08:30 | [-0.3080, 49.2960] | coast road behind White | engaged | [inferred] |
| 09:00 | [-0.3144, 49.2870] | Hermanville | formed | Ellis p. 186 |
| 16:00 | [-0.3144, 49.2870] | Hermanville (company at Lion) | formed | Ellis p. 203 |
| 7 Jun 01:00 | [-0.3144, 49.2870] | Hermanville | formed | Ellis p. 206 |

Unit `inf-1-slancs`, "1st South Lancashire", label "1 S Lan R", infantry, battalion, ~800
[inferred: war establishment ~845].

**2nd East Yorkshire** (Lt-Col C. F. Hutchinson [modern: KJ p. 77]):
- **The landing**: on Queen Red, where "considerable opposition was encountered, particularly by the East Yorks on Red
  beach" [attested: BS 39 p. 104]. The follow-up companies landed east of plan, opposite Cod
  [modern: KJ p. 100].
- **Then**: it turned east towards Ouistreham and set out to take "two enemy positions near the
  south-west corner of Ouistreham" [modern: Ellis p. 186], i.e. Sole and Daimler. It was closing on Daimler at 16:00, and had taken it by
  evening [modern: Ellis pp. 203, 206].
- **Losses**: "equally heavy" as the South Lancs [modern: Ellis p. 186]. It never reached the bridges as
  the plan had it [attested: Pine-Coffin report].

| Time | Position | Place | State | Source |
|---|---|---|---|---|
| 07:30 | [-0.2990, 49.2980] | Queen Red, touch-down | engaged | Ellis p. 186; [inferred] position |
| 10:15 | [-0.3025, 49.2978] | Cod taken | engaged | Ellis p. 186 |
| 13:00 | [-0.2800, 49.2800] | moving SE towards Ouistreham SW corner | moving | Ellis p. 186; [inferred] |
| 16:00 | [-0.2700, 49.2740] | closing on Daimler | engaged | Ellis p. 203 |
| 19:00 | [-0.2692, 49.2725] | Daimler taken | formed | Ellis p. 206 (time [inferred]) |
| 7 Jun 01:00 | [-0.3100, 49.2850] | concentrating towards Hermanville | moving | Ellis p. 206 |

Unit `inf-2-eyorks`, "2nd East Yorkshire", label "2 E Yorks", infantry, battalion, ~800.

**1st Suffolk** (Lt-Col R. E. Goodwin):
- **Colleville**: C Coy cleared the village [modern: KJ p. 131].
- **Morris** surrendered "as soon as the attack opened", 67 men [modern: Ellis p. 201], "by midday" [modern:
  KJ].
- **Hillman**: the first attack, with a squadron of the 13/18 H, took the outer defences only. The second, "launched late in the
  afternoon", took the position "after eight o'clock in the evening" [modern: Ellis p. 202]; KJ
  has all firing ceasing at about 20:00 and about 50 prisoners. **Draw 20:15**, the commonly cited time
  (brief), within the 20:00-20:30 bracket of both.
- **Losses** for the day: 7 killed, 25 wounded; about 200 prisoners [modern: Ellis p. 202; KJ p. 146]. Krug came
  out with 3 officers and 70 men at 06:45 on 7 June [modern: KJ p. 146].

| Time | Position | Place | State | Source |
|---|---|---|---|---|
| 08:30 | [-0.3025, 49.2985] | lands at La Brèche | moving | Ellis p. 187 ([inferred] time) |
| 10:00 | [-0.2975, 49.2759] | Colleville | engaged | Ellis p. 201 |
| 12:00 | [-0.3070, 49.2727] | Morris surrenders | formed | Ellis p. 201; KJ |
| 13:30 | [-0.3080, 49.2680] | first attack on Hillman | engaged | Ellis p. 202; time [inferred] |
| 18:00 | [-0.3085, 49.2675] | second attack on Hillman | engaged | Ellis p. 202 ("late in the afternoon") |
| 20:15 | [-0.3097, 49.2658] | Hillman taken | formed | Ellis p. 202; KJ p. 145 |
| 7 Jun 01:00 | [-0.3097, 49.2640] | dug in on and S of Hillman (Beauvais farm) | formed | KJ p. 145 |

Unit `inf-1-suffolk`, "1st Suffolk", label "1 Suffolk", infantry, battalion, ~800.

**13th/18th Hussars** (DD Shermans; Lt-Col R. T. G. Harrap [unverified]). Of 40 DD tanks embarked, 34 were launched
at 06:16, from 5,000 yards instead of 7,000. Only Cpl Sweetapple's failed to swim [attested: 13/18 H account]. Two sank
and one was rammed, and 31 touched down at about 07:30 [attested: BS 39 p. 103]. The four in LCT 467 landed at 08:05
[attested: BS 39 p. 103 n. 5]. Six were lost in the surf and four more soon after; 28 were available [modern:
Ellis p. 184]. RHQ and C Sqn landed at 08:15, and through the exits by 09:00 [attested: 13/18 H WD].
A Sqn went with the S Lancs to the orchards at the south edge of Hermanville; C Sqn went with the Suffolks at
Hillman, and was then pulled back to the ridge after 19:30 [modern: KJ pp. 145, 152].

| Time | Position | Place | State | Source |
|---|---|---|---|---|
| 06:16 | [-0.3050, 49.3430] | launch, 5,000 yd off Queen | moving | 13/18 H account; position [inferred: 4.6 km N of La Brèche] |
| 07:23 | [-0.3040, 49.2990] | touch-down, Queen White/Red | engaged | 13/18 H account |
| 09:00 | [-0.3144, 49.2850] | S edge of Hermanville (A Sqn) | formed | 13/18 H account |
| 14:00 | [-0.3080, 49.2680] | C Sqn at Hillman | engaged | KJ |
| 7 Jun 01:00 | [-0.3150, 49.2700] | ridge N of Périers | formed | KJ p. 152 |

Unit `armd-13-18h`, "13th/18th Royal Hussars (DD)", label "13/18 H", armour, regiment, 40 DD +
C Sqn Shermans [attested].

**5th Assault Regiment RE and 22nd Dragoons / Westminster Dragoons (flails)**: AVREs touched down at 07:25-07:26.
Lt-Col A. D. Cocks was killed in LCT 947 [attested: BS 39 p. 103; Ellis pp. 184-185]. 79th Assault Sqn RE
reached the canal mouth: 60 prisoners, three anti-tank guns, and the eastern span of the lock bridge
blown [modern: Ellis p. 202]. An optional unit is `re-5-aslt`.

### 4.2 41 (Royal Marine) Commando (Lt-Col T. M. Gray) and Lion

What happened [attested: 41 Cdo WD]:
- **08:45**: touched down on Red, 300 yards east of its proper beach (White), and lost about 25 of X Troop on
  the beach; Maj Barclay was killed.
- **09:20**: assembling at the road junction 080809.
- **Lion**: civilians said the Germans had left at about 07:00. P and Y Troops pushed into Lion, and were held up
  by the strongpoint at the crossroads 068816 and by about 100 Germans in the château.
- **11:00**: three AVREs were knocked out within 5 minutes by a 50 mm PaK.
- **13:10**: a counterattack by about 60 Germans.
- **13:30**: withdrew to a defensive line.
- **The Lion strongpoint** "remained untaken" [modern: Ellis p. 202].

| Time | Position | Place | State | Source |
|---|---|---|---|---|
| 08:45 | [-0.3060, 49.2990] | lands, Queen Red/White | engaged | 41 Cdo WD; position [inferred] |
| 10:20 | [-0.3155, 49.3006] | Lion | engaged | 41 Cdo WD |
| 11:40 | [-0.3250, 49.3020] | B Troop towards château | engaged | 41 Cdo WD; [inferred] |
| 13:30 | [-0.3155, 49.3006] | withdrawn to a defensive line, E Lion | formed | 41 Cdo WD |
| 7 Jun 01:00 | [-0.3155, 49.3006] | same | formed | [inferred] |

Unit `cdo-41-rm`, "41 (RM) Commando", label "41 Cdo", commando, battalion (~450 [modern: KJ p. 78
"24 officers and 440 other ranks" per commando]).

### 4.3 The 1st Special Service Brigade (Brigadier the Lord Lovat)

The brigade: Nos. 3, 4 and 6 Commando and 45 RM Commando, plus Nos. 1 and 8 (French) Troops of No. 10
(Inter-Allied) Commando, attached to No. 4 [modern: KJ p. 78]. Each commando had 24 officers and 440
ORs [modern: KJ p. 78].

**No. 4 Commando** (Lt-Col R. W. P. Dawson, wounded twice; 500 strong including the French) [attested: 4 Cdo WD]:
- **The landing**: from HMS *Princess Astrid* and SS *Maid of Orleans*, on "RED QUEEN Beach, a mile to the WEST of OUISTREHAM, at LA
  BECHE", the first wave at 08:20 (BS 39 has the French and No. 4 Cdo touching down at 07:50). 40
  casualties on landing.
- **The march east**: along the coast road, the French Nos. 1 and 8 Troops leading, helped by a gendarme and four
  Centaurs.
- **Riva-Bella**: the French under Kieffer overran the casino area west of the strongpoint, and the commando
  assaulted the battery. The guns had been removed [modern: Ellis p. 202].
- **Then**: it withdrew to its rucksacks and marched about 9 miles to the bridges (Lt Mercer Wilson
  killed there). It met Lovat at the crossroads 121755 and had its HQ at Hauger at 21:30. The 1 SS Bde WD has it
  rejoining at 20:00.

| Time | Position | Place | State | Source |
|---|---|---|---|---|
| 08:20 | [-0.3010, 49.2985] | La Brèche, Queen Red | engaged | 4 Cdo WD |
| 09:00 | [-0.2950, 49.2960] | assembly area behind the beach | moving | 4 Cdo WD; [inferred] |
| 10:00 | [-0.2700, 49.2900] | coast road to Riva-Bella | moving | 4 Cdo WD; [inferred] |
| 11:00 | [-0.2623, 49.2906] | casino area (French troops) / battery | engaged | 4 Cdo WD |
| 12:30 | [-0.2520, 49.2888] | Riva-Bella battery taken | formed | 4 Cdo WD; time [inferred] |
| 16:00 | [-0.2741, 49.2424] | crossing the bridges | moving | 4 Cdo WD; time [inferred] |
| 20:00 | [-0.2438, 49.2492] | crossroads 121755, meets Lovat | moving | 4 Cdo WD; 1 SS Bde WD |
| 21:30 | [-0.2284, 49.2513] | Hauger, HQ at a farm | formed | 4 Cdo WD |

Units: `cdo-4`, "No. 4 Commando", label "4 Cdo", commando, battalion, ~320 British [inferred: 500 less
the French]. `cdo-10-french`, "Nos. 1 and 8 (French) Troops, No. 10 Commando (Kieffer)", label "1er BFMC",
commando, company, 177 [modern: KJ; en Wikipedia *Sword Beach* says 176], Capitaine de corvette P. Kieffer.
These French troops lost 21 killed and 93 wounded [modern: en Wikipedia *Philippe Kieffer*, for the unit's whole campaign or the
day; check]. They follow the No. 4 Cdo track to 12:30, with the casino [-0.2623, 49.2906] at 11:00.

**1st SS Brigade HQ** and **No. 6 Commando** (Lt-Col D. Mills-Roberts) [attested: 1 SS Bde WD; 6 Cdo WD]:
- **08:40**: landed under heavy gun and mortar fire, then moved inland. A position just north of Colleville held up 6 Cdo
  until about 11:10 [attested: 3 Cdo WD 11:10].
- **The bridges** were "reached at 1230 hrs" [attested: 1 SS Bde WD]. No. 6 Cdo reached 7 Para's HQ at 13:30
  [attested: Pine-Coffin]. The piper led the first commandos over "at about 1400 hrs" [attested: Pine-Coffin].
- **Beyond the Orne**: 6 Cdo sent its cycle troop to Le Plein, took a battery (16 prisoners, 24 killed) on the way, and
  consolidated at Le Plein. Bde HQ halted east of the river bridge, then moved to Écarde.
- **Losses**, 6 Cdo: Capt Pyman killed, Maj Coade wounded, 4 ORs killed and 28 wounded; "Total casualties first day 3 and
  32" (officers and ORs).

`cdo-1-ss-bde-hq` (Lovat, with piper Millin):

| Time | Position | Place | State | Source |
|---|---|---|---|---|
| 08:40 | [-0.3010, 49.2985] | lands, Queen Red (La Brèche) | moving | 1 SS Bde WD |
| 09:40 | [-0.2975, 49.2800] | forming-up point, N edge of Colleville | moving | 1 SS Bde WD ("reached in 1 hr") |
| 11:10 | [-0.2975, 49.2759] | Colleville | moving | 3 Cdo WD |
| 12:00 | [-0.2875, 49.2631] | St-Aubin-d'Arquenay (piper heard by 7 Para) | moving | Pine-Coffin |
| 13:30 | [-0.2741, 49.2424] | canal bridge | moving | Pine-Coffin; 7 Para WD |
| 14:00 | [-0.2640, 49.2400] | E of river bridge | formed | 1 SS Bde WD |
| 18:00 | [-0.2487, 49.2487] | La Haute Écarde | formed | 1 SS Bde WD (time [inferred]) |

`cdo-6`, "No. 6 Commando", label "6 Cdo", commando, battalion, ~460:

| Time | Position | Place | State | Source |
|---|---|---|---|---|
| 08:40 | [-0.3010, 49.2985] | Queen Red | moving | 6 Cdo WD |
| 11:10 | [-0.2975, 49.2800] | strongpoint N of Colleville cleared | engaged | 3 Cdo WD |
| 13:30 | [-0.2752, 49.2430] | Le Port, 7 Para HQ | moving | Pine-Coffin |
| 14:00 | [-0.2741, 49.2424] | over the bridges (behind the piper) | moving | Pine-Coffin |
| 15:00 | [-0.1584, 49.2541] | cycle troop to Varaville | moving | 1 Cdn Para narrative ("cycle troops of the 6th Commando arrived at 1500") |
| 17:00 | [-0.2346, 49.2480] | Le Plein | formed | 1 SS Bde WD (time [inferred]) |

(The cycle troop at Varaville at 15:00 is odd if Le Plein was the target; keep it as a detachment, or
leave it off.)

`cdo-45-rm` (Lt-Col N. C. Ries, wounded by a sniper between the bridges; then Maj Gray) [attested: 45 Cdo
WD]: landed at La Brèche at **09:10**; reached the canal bridge at **14:15**. It went north via Sallenelles,
bypassed the strongpoint on the spit at 135773, and was ordered to stop at Merville for the night.

| Time | Position | Place | State | Source |
|---|---|---|---|---|
| 09:10 | [-0.3010, 49.2985] | La Brèche | moving | 45 Cdo WD |
| 12:00 | [-0.2975, 49.2759] | Colleville | moving | 3 Cdo WD |
| 14:15 | [-0.2741, 49.2424] | canal bridge | moving | 45 Cdo WD |
| 17:00 | [-0.2308, 49.2637] | Sallenelles | engaged | 45 Cdo WD; time [inferred] |
| 20:00 | [-0.1982, 49.2731] | Merville, dug in | formed | 45 Cdo WD |

`cdo-3` (Lt-Col P. Young) [attested: 3 Cdo WD]:
- **09:05**: touch-down. LCI(S) 289 and 290 were hit, with casualties in 6 Troop.
- **10:00**: forming-up point; **12:00**: Colleville; **12:30**: moving on to the bridge.
- **Its role was changed** to the defence of Le Bas de Ranville under Poett, and it crossed at 15:30.
- **16:00**: the last troop crossing "under smoke". **17:15**: 4 enemy tanks reported.

| Time | Position | Place | State | Source |
|---|---|---|---|---|
| 09:05 | [-0.3010, 49.2985] | La Brèche | moving | 3 Cdo WD |
| 12:00 | [-0.2975, 49.2759] | Colleville | moving | 3 Cdo WD |
| 15:30 | [-0.2741, 49.2424] | over the bridges | moving | 3 Cdo WD |
| 16:00 | [-0.2652, 49.2302] | Le Bas de Ranville | formed | 3 Cdo WD |

### 4.4 The link-up at the bridges: which time to draw

| Time | What | Source |
|---|---|---|
| 12:00 | Piper heard at St-Aubin-d'Arquenay; Pine-Coffin withholds the answering bugle | Pine-Coffin report |
| 12:30 | "The brs were reached at 1230 hrs and contact made with 6 Airborne Div" | 1 SS Bde WD |
| 13:00 | "1 SS Bde, seaborne tps, reach and cross brs" | 5 Para Bde WD |
| 13:25 | "Bn of Commandos passed through bn posns" | 7 Para WD |
| 13:30 | First commandos into 7 Para HQ from the north (No. 6 Cdo) | Pine-Coffin report |
| 13:30 | 1 SS Bde passes over the bridges | 13 Para WD |
| 13:53 | "1 SS Bde crossed the brs" | Div HQ WD |
| ~14:00 | "The piper led the first part of them over the bridge at about 1400 hrs" | Pine-Coffin report |
| 14:15 | 45 Cdo at the canal bridge | 45 Cdo WD |
| 15:30 | 3 Cdo across | 3 Cdo WD |

**Draw**: the head of the brigade (No. 6 Cdo, Lovat, Millin) at Le Port 13:30 and over the canal
bridge 13:30-14:00; the rest crossing through to 16:00 [inferred]. The 1 SS Bde's "1230" is the
earliest and, against 7 Para's detailed account, probably refers to first contact rather than
the crossing.

### 4.5 The 185th Infantry Brigade (Brigadier K. P. Smith)

- **2nd King's Shropshire LI** (Lt-Col F. J. Maurice) with the **Staffordshire Yeomanry** (Shermans; Lt-Col J. A.
  Eadie [unverified]):
  - **Setting off**: the brigade was assembled in woods half a mile inland at about 11:00. The tanks were stuck in the
    beach traffic and a minefield, so the KSLI set off on foot at about 12:30, and were on the Périers rise by 14:00
    [modern: Ellis p. 202].
  - **The battery near Périers**: guns in woods to the right knocked out 5 Staffordshire tanks and 4 Westminster Dragoons flails. A
    company (Z Coy, Maj Wheelock) with a squadron took that howitzer battery "by late evening" [modern:
    Ellis p. 202; KJ p. 149].
  - **Biéville**: the main body secured Biéville by 16:00 [modern: KJ p. 149].
  - **Lebisey**: after the tank attack, a company went on down the road to Caen, but was blocked by enemy holding Lebisey
    wood. At dusk the battalion halted at Biéville and Beuville, about 3 miles from Caen [modern: Ellis p. 204].
  - **The Staffordshire squadrons**: one with the KSLI, one at Hillman with the Suffolks (moved to Biéville at about 16:15), one
    at Point 61 on the Périers ridge [modern: Ellis pp. 203-204]. KJ (p. 150) has B Sqn hull-down
    on the Périers ridge, and A Sqn and the 41st A Tk Bty (17-pdr SP) at Biéville.

  `inf-2-ksli`, "2nd King's Shropshire Light Infantry", label "2 KSLI", infantry, battalion, ~800:

  | Time | Position | Place | State | Source |
  |---|---|---|---|---|
  | 11:00 | [-0.3150, 49.2830] | woods S of Hermanville (assembly) | formed | Ellis p. 202; position [inferred] |
  | 12:30 | [-0.3144, 49.2800] | sets off S from Hermanville | moving | Ellis p. 202 |
  | 14:00 | [-0.3250, 49.2620] | Périers rise | engaged | Ellis p. 202; position [inferred, E of Périers] |
  | 16:00 | [-0.3282, 49.2340] | Biéville | formed | KJ p. 149 |
  | 16:30 | [-0.3282, 49.2340] | tank attack beaten off | engaged | Ellis p. 204; KJ p. 151 |
  | 19:00 | [-0.3360, 49.2190] | company forward, blocked at Lebisey wood | engaged | Ellis p. 204; time [inferred] |
  | 7 Jun 01:00 | [-0.3266, 49.2380] | Biéville-Beuville for the night | formed | Ellis p. 204 |

  `armd-staffs-yeo`, "Staffordshire Yeomanry", label "Staffs Yeo", armour, regiment (3 squadrons, ~60
  Shermans [inferred]). For the map, use squadron points: A at Biéville [-0.3282, 49.2340] from
  16:15; B on the Périers ridge (Point 61, to be placed) from ~15:00; C with the Suffolks at Hillman until
  ~16:15 [modern: Ellis p. 204; KJ p. 150].

- **1st Royal Norfolk** (Lt-Col R. H. Bellamy): ordered forward at 15:00, believing St-Aubin-d'Arquenay held. It went
  across country between St-Aubin and the uncaptured Hillman, and about half the battalion lost direction
  in the corn: about 150 casualties. It was on high ground between Beuville and Bénouville at 19:00 [modern: Ellis
  p. 203].

  | Time | Position | Place | State | Source |
  |---|---|---|---|---|
  | 15:00 | [-0.3050, 49.2780] | moving S from Colleville area | moving | Ellis p. 203 |
  | 16:00 | [-0.3000, 49.2650] | corn E of Hillman, under MG fire | engaged | Ellis p. 203; position [inferred] |
  | 19:00 | [-0.3000, 49.2450] | high ground between Beuville and Bénouville | formed | Ellis p. 203; position [inferred] |

- **2nd Royal Warwickshire** (Lt-Col H. O. S. Herdon): ordered forward late; at St-Aubin-d'Arquenay at about 18:00.
  The 7 Para report has it reaching the bridge area at 21:15. It cleared Le Port (just as Mallard came in),
  attacked Bénouville and the château, relieved 7 Para at about midnight, and halted at Blainville [modern: Ellis
  pp. 203-205; attested: 7 Para WD].

  | Time | Position | Place | State | Source |
  |---|---|---|---|---|
  | 18:00 | [-0.2875, 49.2631] | St-Aubin-d'Arquenay | moving | Ellis p. 203 |
  | 21:00 | [-0.2759, 49.2466] | Le Port, attacking | engaged | Ellis p. 204 |
  | 23:30 | [-0.2820, 49.2366] | Bénouville and château | engaged | Ellis p. 205 |
  | 7 Jun 01:00 | [-0.2900, 49.2320] | moving S towards Blainville | moving | Ellis p. 205; [inferred] |

### 4.6 The 9th Infantry Brigade (Brigadier J. C. Cunningham, wounded)

The 2nd Lincolns, 1st KOSB and 2nd RUR, with the East Riding Yeomanry [modern: KJ p. 78]. Its last groups were held offshore
for about three hours and landed at about 16:00 [attested: BS 39 p. 104]. A mortar bomb hit Bde HQ
while it moved to the assembly area, severely wounding Cunningham; the CO of the 2nd RUR took
command. Rennie ordered the brigade to cover the Orne bridges from the west (instead of
heading for Caen west of the 185th), and it held the high ground between Périers and St-Aubin-d'Arquenay
for the night [modern: Ellis p. 206].

Unit `inf-9-bde`, "9th Infantry Brigade", label "9 Inf Bde", infantry, brigade (~2,500):

| Time | Position | Place | State | Source |
|---|---|---|---|---|
| 13:00 | [-0.3100, 49.3200] | held offshore | moving | BS 39 p. 104; [inferred] |
| 16:00 | [-0.3050, 49.2980] | landing, Queen | moving | BS 39 |
| 18:00 | [-0.3144, 49.2870] | assembling by Hermanville | formed | Ellis p. 203 |
| 7 Jun 01:00 | [-0.3150, 49.2620] | high ground Périers - St-Aubin | formed | Ellis p. 206 |

### 4.7 3rd Division HQ, I Corps

**Rennie** ordered the 9th Brigade to the left after the German tank attack [modern: Ellis p. 206]. He
visited the bridges area personally in the evening, on the 6th Airborne's appeal, and ordered up
the Warwicks [attested: Pine-Coffin report]. His landing time and HQ position were not found; the 3rd
Div HQ diary was not available. **Crocker** (I Corps) was not found in the sources read; his HQ landed
later in the day [inferred]. I suggest a single `inf-3-div-hq` at Hermanville from about 12:00
[inferred], flagged.

## 5. The Germans

### 5.1 716th Infantry Division (Generalleutnant W. Richter)

Strength: 7,771, including three eastern battalions of 600 each [modern: KJ p. 65]; "8,000" [modern:
en Wikipedia]. It had two regiments, the 726th and 736th, with three battalions each, and coastal artillery (the 1716th
Artillery Regiment, 28 x 100 mm and 12 rocket launchers) [modern: KJ p. 65]. In May, two
Panzergrenadier battalions and an anti-tank battalion of the 21st Panzer were put under Richter [modern:
en Wikipedia *Sword Beach*, after Ford].

**The division HQ** was in the bunker at La Folie-Couvrechef, north-west Caen [-0.3822, 49.2012]
[inferred from the usual telling; KJ p. 146 says "underground HQ just outside Caen"]. At midnight Richter
had "no news"; Krug telephoned from Hillman [modern: KJ p. 146].

**The 736th Grenadier Regiment** (Oberst L. Krug), HQ in Hillman with the 3rd Coy of the 642nd Ost
Battalion [modern: KJ p. 65]. On the coast in the 3rd Division's area [modern: KJ p. 66]:
- 10./736 at La Brèche in WN 20 (Cod).
- 10th and 4./736 at Colleville-Plage, with two 50 mm and one 75 mm gun in WN 20 (sic).
- Detachments of 1./ and 2./736, navy and Todt men, and four 20 mm Flak.
- **III/736** in the Lion-Luc strongpoints [modern: KJ p. 152, after Kortenhaus].
- **East of the Orne**: elements of the 736th, the 716th's engineer companies at Mathieu and Hérouvillette (the Div
  HQ diary identifies "711 Engr Coy HEROUVILLETTE"), and the Ost Bn 642 at Amfreville [modern: KJ p. 65].

**The 1716th Artillery Regiment** (Lt-Col Knupe, standing in for Oberst Andersen): a self-propelled battery at
Cresserons; the Colleville battery (Morris, four guns); the Ouistreham battery 4./1716 at the water tower
(Daimler, four 155 mm) and 1./1260 at Riva-Bella (six 155 mm, withdrawn to St-Aubin-d'Arquenay
after one was destroyed); and Merville (1./1716) east of the Orne [modern: KJ p. 66].

Proposed German units (strongpoints as units, each `destroyed` or `routed` when taken):

| id | Name | Label | Type, echelon | Strength | Position | Fate | Source |
|---|---|---|---|---|---|---|---|
| `ger-716-div-hq` | 716th Infantry Division HQ | 716 ID | HQ, division | | [-0.3822, 49.2012] | formed all day | KJ p. 146 |
| `ger-736-gr-hq` | 736th Grenadier Regiment HQ (Hillman) | GR 736 | HQ, regiment | ~200 incl. 3./642 Ost (KJ: ~50 PW at 20:00 + Krug's 74 on 7 Jun) | [-0.3097, 49.2658] | engaged 13:30, overrun 20:15 (bunker holds out to 7 Jun 06:45) | Ellis p. 202; KJ pp. 145-146 |
| `ger-wn20-cod` | Cod (WN 20), 10./736 | WN 20 | infantry, company | ~150 [inferred] | [-0.3025, 49.2978] | engaged 07:30, destroyed ~10:15 | Ellis p. 186 |
| `ger-wn16-morris` | Morris (WN 16), Colleville battery | WN 16 | artillery, battery | 67 | [-0.3070, 49.2727] | surrendered ~12:00 | Ellis p. 201 |
| `ger-wn12-daimler` | Daimler (WN 12), 4./1716 | WN 12 | artillery, battery | ~100 [inferred] | [-0.2692, 49.2725] | taken by 2 E Yorks, evening | Ellis p. 206 |
| `ger-riva-bella` | Riva-Bella battery and casino (1./1260) | Riva-Bella | artillery / infantry, company | ? | [-0.2520, 49.2888] | taken by No. 4 Cdo ~12:30 [inferred]; guns already removed | 4 Cdo WD; Ellis p. 202; KJ p. 66 |
| `ger-lion` | Lion strongpoint (Trout, WN 21) and château, III/736 | WN 21 | infantry, company | ~80 + ~100 in château | [-0.3155, 49.3006] / [-0.3323, 49.3025] | holds all day | 41 Cdo WD; Ellis p. 202 |
| `ger-merville-bty` | Merville battery, 1./AR 1716 | 1./1716 | artillery, battery | ~130 [modern] | [-0.1968, 49.2698] | destroyed 04:45 | § 3.3 |
| `ger-varaville` | Varaville pillbox (a "Russian platoon" per Reichert) | Varaville | infantry, platoon | 42 PW | [-0.1677, 49.2526] | surrendered ~10:30 | 1 Cdn narrative; MS B-403 |
| `ger-642-ost` | Ost Battalion 642 (Russians), Hauger/Amfreville | Ost 642 | infantry, battalion | "200 Russians" in Hauger | [-0.2284, 49.2513] | engaged 09:00-, holds Hauger | 9 Para Appx C; KJ p. 65 |
| `ger-periers-bty` | Battery near Périers (1./155 PzArt, 21 Pz; 100 mm and 122 mm) | 1./155 | artillery, battery | | [-0.3300, 49.2600] [inferred] | taken by KSLI Z Coy by late evening | KJ pp. 67, 149; Ellis p. 202 |

**The battery near Périers**: KJ (p. 67) puts three 100 mm and four 122 mm guns of the 155th Panzer
Artillery (21st Panzer) at Périers, plus four 88 mm guns of the 2./305 Flak on the ridge. Ellis (p. 200) says
the 21st Panzer's anti-tank guns were on the Périers ridge, with a battalion of field guns south of it.

### 5.2 21st Panzer Division (Generalleutnant E. Feuchtinger)

Strength: "about sixteen thousand men ... a hundred and twenty-seven Mark IV tanks, forty assault guns
and twenty-four 88-mm" [modern: Ellis p. 200]; 16,297 [modern: en Wikipedia]. The tanks stood "a few
miles north-east of Falaise", outside the frame [modern: Ellis p. 200]. Feuchtinger had his HQ at
Saint-Pierre-sur-Dives (outside the frame) [modern: de Wikipedia]. He was in Paris on the night and
returned in the early hours [modern: en Wikipedia *Edgar Feuchtinger*; de Wikipedia]; his own
statement to the Allies (MS B-441) was not found.

The day, as the sources tell it:
- **Before dawn**: the forward infantry (II/125 east of the Orne, II/192 west of it) was already
  engaged with the 6th Airborne [modern: Ellis p. 199].
- **07:00**: the 21st Panzer was put under LXXXIV Corps [modern: Ellis p. 199].
- **Morning**: "the two battle groups containing the tanks, which the divisional commander himself had launched
  against the airborne troops, were now ordered to change direction and to cross the Orne at Colombelles
  and Caen" [modern: Ellis p. 200].
- **KJ's timeline** (from Kortenhaus and von Luck): at 09:00 the 22nd Panzer Regiment was "struggling back through Caen" towards the airborne
  bridgehead. At 10:30 Seventh Army turned it against the beaches, objective Lion-sur-Mer. At 13:00
  Feuchtinger split it into Kampfgruppe Rauch and Kampfgruppe Oppeln west of the Orne, and von Luck east of it. It was air-attacked in Caen
  around 13:30, and Typhoons destroyed 6 tanks as it left the city [modern: KJ pp. 150-151].
- **16:00**: Oppeln-Bronikowski reached the Lebisey ridge and found General Marcks there ("Oppeln, if you
  don't succeed in throwing the British into the sea we shall have lost the war!"). "Panzer marsch" at
  **16:20** [modern: KJ p. 151].
- **The attack**:
  - **Kampfgruppe Oppeln** (east column; I./PzRgt 22, Hptm von Gottberg, ~35-40 tanks) hit Biéville:
    2 tanks knocked out by the Yeomanry and 2 by the KSLI 6-pdrs. It swung west (4 more lost to A Sqn, 2 to 41 Bty),
    and then ran into B Sqn at Point 61 [modern: KJ pp. 151-152].
  - **Losses**: 13 knocked out to British knowledge, against one SP gun lost [modern: Ellis p. 204]. The
    German account has 6 lost in minutes at Biéville and 10 more at Point 61: 16 in all [modern: KJ p. 152,
    after Kortenhaus/McKee].
  - **Feuchtinger's own figures**: 124 tanks at the start of the day, 70 by nightfall [modern: Ellis p. 204].
- **Kampfgruppe Rauch** (192nd PzGr Regt, Oberst J. Rauch; I/192 in half-tracks with one tank Abteilung):
  "at 2000 hours the mechanised infantry of I Battalion Panzer Grenadier Regiment 192 ... reached the sea
  between Lion-sur-Mer and Luc-sur-Mer ... and linked up with [III/736] still holding out" [modern: KJ p.
  152, after Kortenhaus]. "A few forward tanks had reached the coast near Lion by seven o'clock" [modern:
  Ellis p. 205]. The de Wikipedia text has Rauch's group meeting paratroops at Bénouville, and Marcks
  personally leading it via Périers to the coast. That is muddled; I do not follow it.
- **The pull-back**: when Mallard flew over (~21:00), the division called off the attack and withdrew to
  a line from Cambes to the canal, between the KSLI and Caen [modern: Ellis p. 205]; "halted by renewed
  air landings" [modern: Ellis p. 204, the report to Rommel]. **Draw** I/192 leaving the coast at about
  23:00 and back towards Cambes/Épron by 01:00 [inferred].

Units:

`ger-21pz-kg-oppeln`, "Kampfgruppe Oppeln (22nd Panzer Regiment)", label "PzRgt 22", armour, regiment,
~40 Mk IV in the attack (of ~90 effective after crossing the Orne [modern: Ellis p. 203, Feuchtinger]),
Oberst H. von Oppeln-Bronikowski.

| Time | Position | Place | State | Source |
|---|---|---|---|---|
| 09:00 | [-0.3706, 49.1822] | Caen, moving through | moving | KJ p. 150 (it entered the frame from the south-east earlier [inferred]) |
| 13:30 | [-0.3500, 49.1900] | N edge of Caen, air attack | moving | KJ p. 151; position [inferred] |
| 16:00 | [-0.3435, 49.2146] | Lebisey ridge, Marcks there | formed | KJ p. 151 |
| 16:20 | [-0.3360, 49.2200] | "Panzer marsch" | moving | KJ p. 151 |
| 16:30 | [-0.3300, 49.2320] | against Biéville | engaged | KJ p. 151; Ellis p. 204 |
| 17:00 | [-0.3400, 49.2450] | swinging NW | moving | KJ p. 151 |
| 17:30 | [-0.3300, 49.2580] | against Point 61 / Périers ridge | engaged | KJ p. 152; Ellis p. 204 |
| 18:30 | [-0.3600, 49.2500] | drawn off W | moving | [inferred] |
| 21:30 | [-0.3700, 49.2300] | withdrawing towards Cambes-Épron | moving | Ellis p. 205 |
| 7 Jun 01:00 | [-0.3600, 49.2250] | line Cambes - canal | formed | Ellis p. 205 |

`ger-21pz-kg-rauch`, "Kampfgruppe Rauch (I/192nd Panzergrenadiers)", label "I/PzGr 192", mechanised
infantry, battalion (with one tank Abteilung), Oberst J. Rauch.

| Time | Position | Place | State | Source |
|---|---|---|---|---|
| 16:20 | [-0.3700, 49.2227] | Épron | moving | KJ p. 151; position [inferred] |
| 18:00 | [-0.3600, 49.2600] | W of Périers (the Sword-Juno gap) | moving | KJ; Wikipedia; [inferred] |
| 19:00 | [-0.3500, 49.2900] | by Cresserons | moving | Ellis p. 205 ("by seven o'clock" forward tanks) |
| 20:00 | [-0.3420, 49.3100] | coast between Lion and Luc | formed | KJ p. 152 |
| 23:00 | [-0.3420, 49.3100] | leaving the coast | moving | Ellis p. 205; [inferred] |
| 7 Jun 01:00 | [-0.3850, 49.2325] | Cambes | formed | Ellis p. 205; [inferred] |

`ger-21pz-125-luck`, "Kampfgruppe von Luck (125th Panzergrenadiers)", label "PzGr 125", mechanised
infantry, regiment, Major H. von Luck. HQ at Vimont [modern: en Wikipedia *Hans von Luck*]. The II/125 was
east of the Orne from the start: 7./II/125 at Ranville on an anti-paratroop exercise on the night of 5/6, and
HQ II Bn with 8 Coy at Colombelles [attested: Div HQ WD 12:30, from prisoners]. Half-tracks with a
"mobile coy" of about 200 were at Troarn [attested: 8 Para WD, from a prisoner]. Von Luck's claim that he
was not allowed to attack until about 10:30 or later rests on his memoir [modern: en Wikipedia
*Hans von Luck*: "Around 1030 General Erich Marcks ... ordered"]; treat it with care. The afternoon
attack on the bridges from Sainte-Honorine was broken up by naval gunfire and aircraft [modern: en
Wikipedia *Sword Beach* (17:00); KJ p. 152].

| Time | Position | Place | State | Source |
|---|---|---|---|---|
| 01:00 | [-0.2546, 49.2289] | 7./II/125 at Ranville (flees) | routed | 13 Para WD; Div HQ WD |
| 01:00 | [-0.1821, 49.1819] | mobile company at Troarn | formed | 8 Para WD |
| 06:30 | [-0.2257, 49.1915] | half-tracks ambushed at 146695 | engaged | 8 Para WD |
| 10:20 | [-0.2470, 49.2230] | assault guns and infantry vs 13 Para, from Hérouvillette | engaged | 13 Para WD |
| 12:00 | [-0.2700, 49.2230] | attacks 12 Para from the south | engaged | 5 Bde WD; 12 Para WD |
| 17:10 | [-0.2470, 49.2230] | 3./I/125 attacks A Coy 13 Para | engaged | 13 Para WD |
| 18:00 | [-0.2747, 49.2081] | Ste-Honorine, attack broken by naval fire | engaged | KJ p. 152 |
| 7 Jun 01:00 | [-0.2600, 49.2100] | Ste-Honorine - Escoville | formed | 5 Bde WD 7 Jun |

`ger-21pz-200-stug` (Major A. Becker; assault guns): the "SP guns" attacking 13 Para and 12 Para; at least
3 knocked out by 13 Para at 10:33 and one more at 12:10, and 3 claimed by 6 Abn Div at 12:30 [attested]. Fold
into von Luck's track.

`ger-21pz-ii-192`: II/192 west of the Orne under 716 Div command since May [modern: en Wikipedia
*Sword Beach*]. The 5 Bde WD identifies the 192nd attacking 7 Para from the north-west in the morning
[attested]. Draw it around Bénouville-Blainville in the morning [inferred].

`ger-21pz-recce` (Major Waldow): the "reconnaissance unit probing far afield" early in the afternoon
[modern: Ellis p. 203]; track not found.

### 5.3 711th Division (Generalleutnant J. Reichert), 744th Grenadier Regiment

Reichert's account [attested (FMS, postwar recollection): MS B-403]:
- **00:30**: paratroops landed around his division HQ (out of frame to the east).
- **The reserve battalions** of the left regiment (744) and the right regiment "mopped up" the paratroops east of
  the Dives (the sector between the coast and the St-Arnoult-Varaville road), and claimed about 300 prisoners by evening.
- **The coastal battery near Houlgate** fired at the landing near Ouistreham.
- **Reichert** drove at noon to the 744 regimental CP (a château near Cabourg) and to the heights east of
  Brucourt.
- **7 June**: a 744 detachment retook the Varaville strongpoint.

The 744th's CP and its reserve battalion lie at the east edge of the frame (Brucourt [-0.0992, 49.2464];
Cabourg [-0.1153, 49.2892]). A single unit `ger-744-gr` at Brucourt from 06:00 would do [inferred].

**The Houlgate and Bénerville batteries**: Bénerville [0.0367, 49.3422] and Houlgate [-0.0752,
49.3009] are both just east of the frame (east edge -0.09). They fired at the bombarding ships: "the Warspite
shifted berth after being straddled by shells from the Benerville battery". By 09:30 the main batteries
were silenced, though they needed attention all day; *Ramillies* made eleven shoots at Bénerville [attested:
BS 39 pp. 88-89]. Operations "Frog" and "Deer", commando landings against Houlgate and Bénerville, were
cancelled at about 20:30, since neither battery had given "any sign of life since early morning" [attested: BS 39 p. 104
n. 4]. Show them as off-map markers at the east edge [inferred].

### 5.4 German naval: the 5th Torpedo Boat Flotilla

The flotilla came out of Le Havre: three torpedo boats, accompanied by trawlers, which fired 15 torpedoes from behind the Allied smoke
screen. The Germans reported only minor damage to themselves [attested: BS 39 p. 88 and n. 3]. The boats' names (*Möwe*,
*Jaguar*, *T28* in the usual telling) are not in the sources read [unverified]. `ger-5-tb-flot`,
"5th Torpedo Boat Flotilla", label "5. T-Flott.", ship.

| Time | Position | Place | State | Source |
|---|---|---|---|---|
| 05:15 | [-0.1500, 49.4600] | approaching from the east through the smoke | moving | BS 39 p. 87; [inferred] |
| 05:30 | [-0.1800, 49.4500] | torpedo attack | engaged | BS 39 p. 88 |
| 05:45 | [-0.0900, 49.4700] | escaping east towards Le Havre (out of frame) | gone | BS 39; [inferred] |

## 6. Force S (Rear-Admiral A. G. Talbot, in HQ ship HMS *Largs*)

Composition [attested: BS 39 p. 102]:
- **Bombarding force D** (Rear-Admiral W. R. Patterson in *Mauritius*): *Warspite*, *Ramillies*, monitor
  *Roberts*, cruisers *Arethusa*, *Frobisher*, *Dragon* (Polish) and *Danae*. *Scylla*, with Rear-Admiral Vian (Eastern Task
  Force), was there too.
- **Destroyers**: *Saumarez*, *Kelvin*, *Scourge*, *Virago*, *Scorpion*, *Verulam*, *Swift*, *Middleton*, *Serapis*,
  *Eglinton*, *Svenner* (Norwegian), *Ślązak* (Polish), *Stord* (Norwegian).
- **Assault groups**: S3 (Capt Bush, *Goathland*, 8 Bde), S2 (Capt Gotto, *Dacres*, 185 Bde), S1 (Capt Leggatt,
  *Locust*, 9 Bde).

At about 05:10 the bombarding ships were "already anchored in their bombarding positions to port of us, down
the extension of channel 10". The cruisers were anchored along the "Loop" channel. The bombardment had opened,
and the DD tank convoy was arriving on time [attested: Talbot, in BS 39 p. 87]. The lowering positions of
the Eastern Task Force were 7-8 miles from the beaches [attested: BS 39 p. 87 n. 1]; the British were
"seven" [modern: Ellis p. 187].

The Svenner:
- **05:30**: the Svenner was hit "close on the port beam of H.M.S. Largs", under her boiler room. Her back broke and she sank
  rapidly; "the greater part of her ship's company were picked up".
- **Largs** went full astern, and the torpedo passed a few feet ahead.
- **Warspite** opened fire by radar at 14,000 yards and claimed a torpedo boat [attested: BS 39 p. 88].
- **The wreck** is given as 49°27′N 0°15′W [modern: en Wikipedia *HNoMS Svenner*] → [-0.2500, 49.4500]. That
  is 17 km off La Brèche, a little beyond the "7-8 miles" lowering position. It is quoted to the minute, so it
  is only good to ±1.5 km.

The rest of the day:
- **Scylla** fired on Ouistreham until 07:05, then closed to 5,500 yards [attested: BS 39 p. 89].
- **Largs** shifted berth close inshore at 09:30. Talbot landed at 15:35, as seven Ju 88s attacked; more than 24 major landing craft were
  stranded [attested: BS 39 p. 104].
- **Warspite** bombarded Villerville "from a position 26,000 yards offshore" [modern: en Wikipedia *HMS
  Warspite*].
- **Dragon** shelled Colleville and Trouville [modern: en Wikipedia *ORP Dragon*].
- **Frobisher** bombarded Riva-Bella [modern: en Wikipedia *HMS Frobisher*].
- **Arethusa** was due to shell Merville if 9 Para failed [attested: Parry report, "due to be shelled ... by ARETHUSA"].
- **Serapis** fired on Germans near Longueval in the evening [modern: Ellis p. 205].

Positions, all **[inferred]** from "7-8 miles" and "to port of [Largs]" (east of it), and from the
Svenner wreck:

| id | Name | Label | Position 05:30 | Later |
|---|---|---|---|---|
| `ship-largs` | HMS Largs (HQ ship, Force S) | Largs | [-0.2550, 49.4450] | 09:30 inshore: [-0.2900, 49.3500] |
| `ship-svenner` | HNoMS Svenner (destroyer) | Svenner | [-0.2500, 49.4500] | sunk 05:30 (`destroyed`, then `gone` 05:40) |
| `ship-warspite` | HMS Warspite (battleship) | Warspite | [-0.1800, 49.4300] | shifted berth after straddles [attested] |
| `ship-ramillies` | HMS Ramillies (battleship) | Ramillies | [-0.1700, 49.4250] | |
| `ship-roberts` | HMS Roberts (monitor) | Roberts | [-0.1900, 49.4200] | |
| `ship-arethusa` | HMS Arethusa (cruiser) | Arethusa | [-0.2000, 49.4100] | |
| `ship-mauritius` | HMS Mauritius (cruiser, flag Force D) | Mauritius | [-0.2300, 49.4000] | |
| `ship-frobisher` | HMS Frobisher (cruiser) | Frobisher | [-0.2400, 49.3950] | |
| `ship-danae` | HMS Danae (cruiser) | Danae | [-0.2500, 49.3900] | |
| `ship-dragon` | ORP Dragon (cruiser) | Dragon | [-0.2600, 49.3850] | |
| `ship-scylla` | HMS Scylla (cruiser, Vian) | Scylla | [-0.2700, 49.3800] | 07:05 closes to 5,500 yd: [-0.2700, 49.3480] |
| `ships-force-s-lsi` | Force S transports (LSI), lowering position | LSI | [-0.3000, 49.4100] | |

The Warspite's "26,000 yards" from Villerville and its 14,000-yard shot at the torpedo boats are
consistent with a berth around [-0.18, 49.43] [inferred].

## 7. People

Hour-by-hour lines; "ride with" gives the unit to follow.

### Allied

**Maj-Gen Richard Gale** (GOC 6th Airborne):
- **00:00-03:00**: in a glider over the Channel.
- **03:35**: lands on LZ N with Div HQ [attested: Div HQ WD].
- **Morning**: Div HQ at Le Bas de Ranville; at 12:30 the sitrep is from there [attested].
- **Afternoon**: sends an LO to Rennie to urge relief of 7 Para [attested: Pine-Coffin report]; Hill
  reports to him at Ranville [modern: Wikipedia].
- **21:00**: sees Mallard land [attested: Div HQ WD]. Unhurt.
- **Ride with** `abn-6-div-hq`.

**Brig Nigel Poett** (5 Para Bde):
- **00:19-00:20**: jumps with the pathfinders on DZ N [modern: Wikipedia; attested: 5 Bde WD "0015"].
- **Night**: goes to the bridges.
- **13:00**: leads the fight south of the Pont Tournant [attested: Div HQ WD 13:00]. Unhurt.
- **Ride with** `para-5-bde-hq`.

**Brig James Hill** (3 Para Bde):
- **00:56**: drops into the Dives floods near Cabourg [attested: 3 Bde WD time; modern: Wikipedia place].
- **Early morning**: wades for hours, then Varaville [attested: 1 Cdn narrative].
- **Morning**: wounded in the buttocks by bombing or strafing on the way to Le Mesnil [attested: 3 Bde WD; 1 Cdn
  narrative], about 06:00 [inferred]; then to Gale at Ranville.
- **Afternoon**: to Le Mesnil [modern: Wikipedia].
- **Own track**: Cabourg marsh [-0.1300, 49.2750] 01:00 → Varaville [-0.1584, 49.2541] 04:30 → near
  Bois de Bavent [-0.2000, 49.2350] 06:00 (wounded) → Ranville [-0.2650, 49.2309] 12:00 → Le Mesnil
  [-0.2245, 49.2243] 15:00 [all times inferred].

**Lt-Col Terence Otway** (9 Para):
- **00:50**: lands on a German HQ, near the farm now the Moulin du Pré [modern: Wikipedia].
- **02:50**: leaves the RV with 150.
- **04:45**: success signal at Merville.
- **09:00-**: Le Plein [attested: 9 Para WD]. Unhurt.
- **Ride with** `para-9`.

**Maj John Howard** (D/2 OBLI):
- **00:16**: in glider 1 at the canal bridge.
- **02:10**: under Pine-Coffin; holds the bridges all day.
- **23:00**: meets his CO landing with Mallard [attested: OBLI WD]. Unhurt.
- **Ride with** `obli-d-coy-canal`.

**Lt Den Brotheridge** (25 Pl): shot crossing the canal bridge at about 00:20, died about two hours
later [attested: OBLI Appx A]. He is usually named the first Allied soldier killed by enemy fire on
D-Day [modern].

**Lt-Col Geoffrey Pine-Coffin** (7 Para):
- **01:40**: across the canal bridge.
- **All day**: Bn HQ by the small wood 097748.
- **7 Jun 01:00**: back over the bridge [attested: report]. Unhurt.
- **Ride with** `para-7`.

**Brig the Lord Lovat** (1 SS Bde):
- **08:40**: lands at La Brèche with Millin piping [attested: 1 SS Bde WD time].
- **12:00**: the piper is heard at St-Aubin-d'Arquenay [attested: Pine-Coffin].
- **13:30-14:00**: crosses the bridges.
- **Evening**: HQ at Écarde, meets No. 4 Cdo at the crossroads 121755 [attested: 4 Cdo WD; 1 SS Bde WD]. Unhurt.
- **Ride with** `cdo-1-ss-bde-hq`.

**Piper Bill Millin**: with Lovat throughout; piped on the beach and led the first commandos over the
bridge at about 14:00 [attested: Pine-Coffin, "the piper led the first part of them over the
bridge"]. Ride with `cdo-1-ss-bde-hq`.

**Capitaine de corvette Philippe Kieffer** (French troops of No. 10 Cdo):
- **~08:20**: lands at La Brèche.
- **Morning**: wounded early (shrapnel in the leg), but stayed on for two days [modern: en Wikipedia *Philippe Kieffer*]. The 4 Cdo WD
  says "later evacuated severely wounded".
- **About 11:00**: leads the attack on the casino.
- **Ride with** `cdo-10-french`.

**Maj-Gen Tom Rennie** (GOC 3rd Div): his landing time is not found. In the afternoon he ordered the 9 Bde to the left flank
[modern: Ellis p. 206]. In the evening he visited the bridge area and ordered the Warwicks up
[attested: Pine-Coffin]. Ride with `inf-3-div-hq` (position [inferred]).

**Lt-Gen John Crocker** (I Corps): not traced in the sources read; HQ afloat in the morning
[inferred]. Leave him off, or put him with the Largs until noon [inferred].

**Rear-Admiral Arthur Talbot**:
- **All day**: on HMS *Largs* [attested: BS 39], close inshore from 09:30.
- **15:35**: lands on the beach, returns aboard in the evening [attested: BS 39 p. 104].
- **Ride with** `ship-largs`; a 15:35-17:00 visit to the beach at [-0.3025, 49.2978] [inferred].

**Lt-Col R. P. H. Burbury** (1 S Lancs): killed on the beach soon after landing, about 07:50 [modern:
Ellis p. 186 ("the commanding officer of the South Lancashire" killed); name unverified].

**Lt-Col A. D. Cocks** (5 Aslt Regt RE): killed at 07:25 in LCT 947 [attested: BS 39 p. 103].

**Brig J. C. Cunningham** (9 Bde): severely wounded by a mortar bomb at about 17:00 [modern: Ellis p. 206; time
inferred].

**Maj H. M. McLeod** (C Coy 1 Cdn Para): mortally wounded at the Varaville gatehouse, about 03:00 [attested: 1
Cdn narrative; time inferred].

### German

**Generalleutnant Edgar Feuchtinger** (21st Panzer): in Paris on the evening of 5 June, back at his HQ during the night [modern:
en and de Wikipedia]. His later account to the Allies is quoted by Ellis (pp. 203-204: "ninety effective
tanks", 124 → 70). No map track needed; his HQ is out of frame (St-Pierre-sur-Dives).

**Major Hans von Luck** (125th PzGr): at Vimont HQ at night; reports of paratroops after 01:00. On his own account
he was held back until morning [modern: Wikipedia]. In the late afternoon he was with the attack from Ste-Honorine
[modern: KJ p. 152, from von Luck]. Ride with `ger-21pz-125-luck`. Treat his own timings with care.

**Oberst Hermann von Oppeln-Bronikowski** (22nd Panzer Regt): on the Lebisey ridge at 16:00, where he met
Marcks; led the attack 16:20 [modern: KJ p. 151]. Ride with `ger-21pz-kg-oppeln`.

**Oberst Josef Rauch** (192nd PzGr): led the western group to the coast [modern: KJ]. Ride with
`ger-21pz-kg-rauch`.

**General der Artillerie Erich Marcks** (LXXXIV Corps): at Lebisey at 16:00 [modern: KJ p. 151]. An optional
person.

**Generalleutnant Wilhelm Richter** (716th): at his HQ in Caen all day. Krug telephoned him at about
midnight [modern: KJ p. 146]. Ride with `ger-716-div-hq`.

**Oberst Ludwig Krug** (736th GR): in the Hillman bunker all day; surrendered at 06:45 on 7 June [modern: KJ pp.
146]. His first name is not in KJ [unverified]. Ride with `ger-736-gr-hq`.

**Generalleutnant Josef Reichert** (711th): at his HQ, and from noon at the 744 CP and the heights by Brucourt
[attested (FMS): MS B-403]. Off the east edge most of the day.

## 8. Losses on the day

| Unit | Losses | Source |
|---|---|---|
| D/2 OBLI (coup de main) | 1 offr + 3 OR killed (Brotheridge among them), 2 offrs + 15 OR wounded, 2 missing | OBLI Appx A |
| 7 Para | 18 killed, 36 wounded (report); WD: 19 killed, 42 wounded, 170 missing after the drop | Pine-Coffin; 7 Para WD |
| 12 Para | 4 OR killed in Sim's action; 100 missing at the drop | 12 Para WD |
| 13 Para | 1 killed, 25 wounded, 58 missing | 13 Para WD |
| 9 Para | 1 offr killed, 4 wounded; 65 OR killed, wounded or missing at the battery (of 150) | Otway report |
| 1 Cdn Para C Coy | Lt Walker + 3 killed, Maj McLeod + 1 mortally wounded at Varaville | 1 Cdn narrative |
| 3rd Division | 683 (8 Bde 367; 185 Bde 232; MG bn 36) | Ford p. 86 via en Wikipedia |
| 1 S Lancs | 5 offrs killed, 6 wounded, 96 OR killed/wounded | Ellis p. 186 |
| 1 Suffolk | 7 killed, 25 wounded | Ellis p. 202 |
| 1 R Norfolk | ~150 in the corn by Hillman | Ellis p. 203 |
| No. 4 Cdo | 40 on landing incl. CO | 4 Cdo WD |
| No. 6 Cdo | 3 offrs, 32 OR (killed + wounded) | 6 Cdo WD |
| Commandos (beaches only) | 18 killed, 30 wounded | Ford p. 112 via en Wikipedia |
| 13/18 H | 6 tanks lost in the surf, 4 soon after | Ellis p. 184 |
| Staffs Yeo / Westminster Dgns | 5 Shermans and 4 flails near Périers | Ellis p. 202 |
| 21st Panzer | 13 (British count) to 16 (German account) in the evening attack; 124 → 70 tanks over the day (Feuchtinger); "40-54" | Ellis p. 204; KJ p. 152; en Wikipedia |
| HNoMS Svenner | sunk; most of the crew saved | BS 39 p. 88 |

## 9. Candidate moments

1. **00:16 - The bridges fall.** Three gliders crash-land beside the canal bridge, the nearest 20 yards
   off. Brotheridge's platoon storms across, and he is shot; two more gliders take the river bridge.
   Within a quarter of an hour both bridges are in British hands, with the charges never laid [attested: OBLI
   Appx A; Div HQ WD]. *Look at*: [-0.2705, 49.2415], zoom to both bridges.

2. **00:50 - The sky over the Orne and the Dives.** The 5th Para Brigade drops around Ranville, and the
   3rd Brigade is scattered over the flooded Dives. The 9th Battalion finds 150 of its men; Hill lands
   in the floods near Cabourg. "Dropped over an enormous area and is now about one third str." [attested:
   Div HQ WD; 3 Bde WD; 9 Para WD]. *Look at*: [-0.2100, 49.2400], the whole airborne area.

3. **04:45 - Merville.** With no mortars, no sappers and a third of his battalion, Otway blows two gaps and
   sends four parties at the casemates. A glider crashes in an orchard behind them. The success signal goes
   up at 04:45; 80 men walk out [attested: Otway report; Parry report]. *Look at*: [-0.1968, 49.2698].

4. **05:30 - Svenner.** Out of the smoke screen laid to hide the fleet from Le Havre, three German torpedo
   boats fire 15 torpedoes. Two pass between Warspite and Ramillies; one breaks the back of the Norwegian
   destroyer Svenner beside the Largs [attested: Talbot in BS 39 p. 88]. *Look at*: [-0.2200, 49.4400].

5. **07:25 - Queen White and Red.** The DD tanks, launched at 5,000 yards in a rough sea, touch down
   with the AVREs. The South Lancs and East Yorks land at 07:30 on a beach narrowed by the tide to 15
   yards; Cod at La Brèche fights for nearly three hours [attested: BS 39 p. 103; 13/18 H; modern: Ellis
   pp. 184-186]. *Look at*: [-0.3025, 49.2978].

6. **13:30 - The pipes at the bridge.** Lovat's commandos fight through Colleville and St-Aubin. At noon the
   paratroops hear the pipes; at 13:30 No. 6 Commando works round Le Port into 7 Para's HQ, and Millin pipes
   them over the canal bridge [attested: Pine-Coffin report; 1 SS Bde WD]. *Look at*: [-0.2741, 49.2424].

7. **16:20 - Panzer marsch.** Marcks sends Oppeln-Bronikowski's tanks down from Lebisey. They run into the
   KSLI's anti-tank guns and the Staffordshire Yeomanry at Biéville, then into the squadron waiting
   at Point 61; 13-16 tanks burn. Rauch's half-tracks slip through the gap to the coast at Lion by 20:00
   [modern: KJ pp. 151-152; Ellis p. 204]. *Look at*: [-0.3350, 49.2600].

8. **21:00 - Mallard.** Some 250 gliders come in low over Sword to Ranville and Bénouville. The 21st
   Panzer, "rendered useless by heavily concentrated airborne troops", pulls back from the coast, and the
   Suffolks have just taken Hillman. At midnight the Warwicks relieve 7 Para in Bénouville [modern: Ellis
   pp. 204-205; attested: 1 RUR WD; 7 Para WD]. *Look at*: [-0.2900, 49.2500].

## 10. For the map maker to decide

- **Point 61, the Lion strongpoint, LZ W and the Troarn bridge** need placing from a 1944 map (see § 2).
- **Beach-sector lines** (§ 2.1) are inferred; Cod's position (La Brèche vs KJ's "square 0880") should
  be checked against a strongpoint map (Ford, Osprey *Sword Beach* p. 25).
- **The commandos at the bridges**: draw No. 6 Cdo/Lovat crossing 13:30-14:00 (§ 4.4) rather than the 1 SS Bde
  diary's 12:30.
- **Glider landing time**: 00:16 (usual) or the diaries' 00:20-00:25.
- **Ship positions** (§ 6) are all inferred. Only Svenner's wreck has a published coordinate, and only to the
  minute.
- **21st Panzer before 16:00**: the morning moves (against the airborne, then turned round through Caen) rest
  on Kortenhaus and von Luck. Keep these tracks coarse.
- **Detachments**: whether to show 7 Para's cut-off A Coy, 1 Cdn Para's three company groups and the French
  troops of No. 4 Cdo as separate blocks (I suggest yes for all three).
