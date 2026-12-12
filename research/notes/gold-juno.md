# Gold and Juno: 6 June 1944

Notes for `battle.yaml`. They cover the beaches of the 50th (Northumbrian) Division (XXX Corps) and the
3rd Canadian Infantry Division (I Corps), the German defenders, Forces G and J offshore, and
Kampfgruppe Meyer. Each claim is marked like this:

- **[attested: source, page]**: written 1944–47, or a Foreign Military Studies manuscript (FMS, postwar
  recollection). In these notes, attested material reaches me mostly as **quotations** inside Stacey,
  Ellis or Harrison. Where that is the case the mark reads "attested, quoted in Stacey p. N".
- **[modern: who, page]**: later histories. Stacey, *The Victory Campaign* (1960), Ellis, *Victory in
  the West* vol. I (1962) and Harrison, *Cross-Channel Attack* (1951) are official histories built on
  the war diaries. Wikipedia is marked "WP en/fr/de".
- **[inferred]**: my own reckoning.

All times are British Double Summer Time (UTC+2), the same clock as German summer time. Stacey,
Ellis and the war diaries they quote keep that clock ("7:45 a.m."), and Harrison states it (ch. VIII
n. on DBST). I made no conversions.

## 0. Summary

**Solid.** These points are settled:
- The landing times. Gold H-hour was 07:25. On Juno, the 7th Brigade was planned for 07:35 and the
  8th for 07:45; both were put back ten minutes, to **07:45** and **07:55**.
- The battalion touchdown times on Juno, from the war diaries quoted by Stacey.
- The order in which Gold's battalions landed. Ellis gives the 2nd Devons at about 08:15, the 7th
  Green Howards at about 08:20, the 151st Brigade from about 11:00 and the 56th about noon.
- Le Hamel holding until about 16:00–16:30, and the Longues battery duel (Ellis, with times).
- The positions at nightfall on both beaches. Stacey and Ellis agree on them village by village.
- Canadian losses by unit (Stacey App. B). The make-up of Kampfgruppe Meyer and its end
  (Harrison, Ellis).

**Uncertain.** These points need a choice or are still open:
- The arrival time of Kampfgruppe Meyer: about 16:00 (Ellis) against about 17:30 (Harrison).
- Who held Le Hamel. Stacey and Harrison give the 352nd Division (Harrison: I./916). WP gives the 726th.
- The battalions of Grenadier Regiment 726 east of Le Hamel.
- The Gold and Juno beach-sector boundaries. I reckoned them from the villages; no overlay map with a
  grid was available to me (§ 2).
- The WN numbers. Only WN26, WN27, WN33 and WN36–39 are named in my sources; the rest of the WN
  mapping in § 4 is the usual one and is marked as such.
- Strengths of most British units (I give war-establishment figures).
- Losses for single 50th Division battalions, except the 5th East Yorks (6 officers and 84 other
  ranks at La Rivière).
- The lowering positions and the bombardment ships' anchorages, which are reckoned from "7–8 miles".

**Not found** (not open online): the 50th Division and 8th Armoured Brigade war diaries; Clay, *The
Path of the 50th*; Ford's and Zaloga's Ospreys; FMS B-621 (Richter) and B-432/433 (Ziegelmann)
themselves (Stacey and Harrison quote them); the Canadian war diaries as text (they are images on
Canadiana); OSM bunker positions (Overpass refused every query, HTTP 429, so the WN positions are reckoned from villages); and the DHH PDF of Stacey, because canada.ca refuses scripted fetches. The HyperWar
transcription of Stacey, with its page numbers, was used instead.

**For the map maker.** Gold's sources are thinner than Juno's. The Canadian tracks can be drawn
hour by hour. The 50th Division tracks rest on Ellis's narrative (pp. 171–178, 209–211) and WP, so
their times are rougher (±1 h).

## 1. Sources used (files in `research/downloads/gold-juno/`)

| File | What | Pages / use |
|---|---|---|
| `stacey-ch5.html` | Stacey, *Victory Campaign*, ch. V "The Landings in Normandy" (HyperWar). Page markers `--N--` close page N | pp. 89–120: Juno hour by hour, Force J, 50th Division summary |
| `stacey-ch3.html` | ch. III: the 716th Division, its battalions and defences | pp. 64–69 |
| `stacey-ch4.html` | ch. IV: the plan (YEW/ELM/OAK, battalion tasks) | pp. 75–79 |
| `stacey-appB.html`, `stacey-appC.html` | Canadian casualties by unit; casualties by sector | pp. 649–652 |
| `stacey-map1.jpg`, `stacey-map2.jpg` | Map 1, 716th Division defences; Map 2, Canadian assaults on D Day | for checking positions by eye |
| `ellis-victory-west-1-djvu.txt` | Ellis, *Victory in the West* I, full OCR (archive.org) | pp. 163–164 bombardment; 169–183 landings; 197–214 inland; App. II ships pp. 501–505 |
| `harrison-ch8.html`, `harrison-ch9.html` | Harrison, *Cross-Channel Attack*, ch. VIII–IX | pp. 319–331 (441st, Kampfgruppe Meyer), 337–338 |
| `wp-*.json` | Wikipedia extracts: Gold Beach, Juno Beach (en/fr/de), Longues battery, Hollis, 716th Division, 47 and 48 Commandos, Port-en-Bessin | orientation |
| `wp-fr-coords-villages.json`, `nominatim-places.tsv` | coordinates of villages (fr WP) and hamlets (OSM Nominatim) | § 3 |

**Errors in Wikipedia to avoid.**
- WP en *Gold Beach* says "Marcks was killed" in the Kampfgruppe Meyer fight. That is wrong: Meyer
  was killed (Harrison p. 331; Ellis p. 210).
- The 352nd Division order of battle on dday-overlord.com gives Meyer killed on 7 June. Harrison and
  Ellis both put his death on 6 June, near Bazenville; I follow them.
- WP en lists the 8th Armoured Brigade's DD regiment as "Nottinghamshire Yeomanry". That is the
  Nottinghamshire (Sherwood Rangers) Yeomanry; Ellis calls it "Notts Y." (diagram p. 172).

## 2. Beaches and sectors

The sources give no map-grid boundaries. Each coordinate pair below is the **shore at the centre of
the sector**, reckoned from the village positions in § 3 and the descriptions [inferred]. Ellis
p. 170: "Each of the five beaches … was only about a mile wide"; gaps of "approximately a mile"
separated the four brigade beaches of the 50th and 3rd Canadian Divisions.

| Sector | Where | Centre [lon, lat] | Who | Source |
|---|---|---|---|---|
| Item | Cliffs and shore from Arromanches to just west of Le Hamel; not assaulted | [-0.6050, 49.3420] | nobody (47 Cdo was meant to land at its east edge) | WP en Gold; [inferred] |
| Jig Green | Le Hamel (west part) to Les Roquettes | [-0.5840, 49.3420] | 1st Hampshires | Ellis pp. 171–174 |
| Jig Red | Les Roquettes, east toward the customs house | [-0.5720, 49.3440] | 1st Dorsets | Ellis p. 175 |
| King Green | Hable de Heurtot, below Mont Fleury | [-0.5450, 49.3460] | 6th Green Howards | Ellis p. 176 |
| King Red | West edge of La Rivière (Ver-sur-Mer) | [-0.5180, 49.3450] | 5th East Yorks | Ellis p. 176; casemate at [-0.5180, 49.3452] (normandywarguide) |
| Love | La Rivière to Vaux; not assaulted (one 8th Brigade DD craft beached there by mistake, Stacey p. 107) | [-0.5000, 49.3400] | – | [inferred] |
| Mike Green | Vaux / La Valette, west of Courseulles | [-0.4850, 49.3380] | R Wpg Rif (with C Coy 1 C Scot R on its right) | Stacey p. 102 |
| Mike Red | Dunes just west of the Seulles mouth | [-0.4680, 49.3375] | R Wpg Rif (B Coy) | Stacey pp. 102–103 |
| Nan Green | Courseulles, east of the river | [-0.4560, 49.3370] | Regina Rifles | Stacey p. 102 |
| Nan White | Bernières | [-0.4220, 49.3365] | Queen's Own Rifles, then the Chaudières and the 9th Brigade | Stacey p. 107 |
| Nan Red | West edge of Saint-Aubin | [-0.3930, 49.3330] | North Shore Regt; 48 Cdo east of it | Stacey p. 107 |

**H-hours.**
- **Gold: 07:25.** DD tanks were planned for 07:20 [modern: WP en Gold, after Trew]. Harrison p. 319:
  "touched down approximately on time at 0725".
- **Juno:** 7th Brigade planned for 07:35 and moved to **07:45**; 8th Brigade planned for 07:45 and
  moved to **07:55**. Both were postponed by the assault group commanders because craft were late
  [modern: Stacey p. 100; Ellis p. 179].
- **Draw:** Gold first boats at 07:25–07:30. Juno first boats at 07:49 (R Wpg Rif) and 08:05–08:12
  (8th Brigade). Those are the war-diary touchdown times quoted by Stacey.

**The tide and the obstacles.** The ten-minute postponement on Juno meant that "craft beached
amongst the obstacles instead of short of them" [attested: Oliver, Report of Naval Commander
Force J, quoted in Stacey p. 101]. Force J lost or had damaged 90 of 306 craft. Force G lost 89,
including 52 LCAs [attested: Oliver/Vian reports, quoted in Stacey pp. 101–102; Ellis p. 179]. The
obstacles could not be cleared until the tide fell, in the afternoon [modern: Stacey pp. 106, 110].

## 3. Gazetteer (coordinates used below)

All [lon, lat]. **fr WP** means the commune centre from the fr WP coordinates. **OSM** means
Nominatim (the OSM hamlet or neighbourhood node).

| Place | [lon, lat] | src | Place | [lon, lat] | src |
|---|---|---|---|---|---|
| Arromanches | -0.6225, 49.3392 | fr WP | Courseulles | -0.4578, 49.3328 | fr WP |
| Saint-Côme-de-Fresné | -0.6061, 49.3342 | fr WP | Graye-sur-Mer | -0.4722, 49.3292 | fr WP |
| La Fontaine Saint-Côme | -0.6051, 49.3387 | OSM | Vaux (Graye) | -0.4920, 49.3354 | OSM |
| Le Buhot | -0.6032, 49.3267 | OSM | La Valette | -0.4802, 49.3338 | OSM |
| Le Carrefour | -0.5994, 49.3301 | OSM | Bernières | -0.4219, 49.3322 | fr WP |
| Le Hamel (Asnelles) | -0.5883, 49.3409 | OSM | Maison des Canadiens (Bernières seafront) | -0.4224, 49.3353 | OSM |
| Asnelles | -0.5828, 49.3383 | fr WP | Saint-Aubin | -0.3886, 49.3292 | fr WP |
| Meuvaines | -0.5653, 49.3281 | fr WP | Langrune | -0.3717, 49.3231 | fr WP |
| Hable de Heurtot | -0.5515, 49.3463 | OSM | Luc-sur-Mer | -0.3556, 49.3147 | fr WP |
| Ver-sur-Mer | -0.5294, 49.3311 | fr WP | Banville | -0.4869, 49.3133 | fr WP |
| Ver lighthouse (Mont Fleury) | -0.5189, 49.3401 | OSM | Sainte-Croix-sur-Mer | -0.5100, 49.3136 | fr WP |
| Mont Fleury | -0.5160, 49.3414 | OSM | Reviers | -0.4642, 49.3017 | fr WP |
| Ver battery (Marefontaine) | -0.5295, 49.3228 | OSM | Colombiers-sur-Seulles | -0.5117, 49.2931 | fr WP |
| La Rivière | -0.5078, 49.3412 | OSM | Tierceville | -0.5314, 49.2931 | fr WP |
| Crépon | -0.5506, 49.3164 | OSM | Creully | -0.5394, 49.2844 | fr WP |
| Bazenville | -0.5850, 49.3036 | fr WP | Pierrepont (Lantheuil) | -0.5029, 49.2755 | OSM |
| Villiers-le-Sec | -0.5649, 49.2911 | OSM | Fontaine-Henry | -0.4553, 49.2769 | fr WP |
| Saint-Gabriel-Brécy | -0.5653, 49.2778 | fr WP | Le Fresne-Camilly | -0.4864, 49.2611 | fr WP |
| Brécy | -0.5743, 49.2642 | OSM | Cainet | -0.5074, 49.2578 | OSM |
| Rucqueville | -0.5825, 49.2572 | fr WP | Camilly | -0.4837, 49.2492 | OSM |
| Ryes | -0.6225, 49.3125 | fr WP | Secqueville-en-Bessin | -0.5183, 49.2339 | fr WP |
| La Rosière (Tracy) | -0.6526, 49.3228 | OSM | Bretteville-l'Orgueilleuse | -0.5139, 49.2114 | fr WP |
| Tracy-sur-Mer | -0.6446, 49.3359 | OSM | Tailleville | -0.4087, 49.3061 | fr WP |
| Magny-en-Bessin | -0.6642, 49.3061 | fr WP | Douvres radar station | -0.4047, 49.2941 | OSM |
| Saint-Sulpice | -0.6667, 49.2956 | OSM | Bény-sur-Mer | -0.4339, 49.2900 | fr WP |
| Pouligny (radar) | -0.6827, 49.3029 | OSM | Basly | -0.4235, 49.2797 | OSM |
| Vaux-sur-Aure | -0.7022, 49.3025 | fr WP | Colomby-sur-Thaon | -0.4117, 49.2650 | fr WP |
| Sommervieu | -0.6464, 49.2942 | fr WP | Anguerny | -0.3969, 49.2664 | fr WP |
| Esquay-sur-Seulles | -0.6228, 49.2725 | fr WP | Anisy | -0.3919, 49.2514 | fr WP |
| Saint-Léger (on N13) | -0.6030, 49.2412 | OSM | Villons-les-Buissons | -0.4094, 49.2403 | fr WP |
| Bayeux | -0.7028, 49.2794 | fr WP | Douvres-la-Délivrande | -0.3794, 49.2933 | fr WP |
| Longues battery | -0.6930, 49.3425 | OSM (bus stop "Batterie" at -0.6919, 49.3421), [inferred] | Thaon | -0.4541, 49.2576 | OSM |
| Escures | -0.7549, 49.3299 | OSM | Port-en-Bessin | -0.7553, 49.3442 | fr WP |
| Point 72 (hill S of Port-en-Bessin) | -0.7560, 49.3260 | [inferred]: "a mile and a half south of Port en Bessin" (Ellis p. 210), next to Escures where WP 47 Cdo has them dig in | Lion-sur-Mer | -0.3155, 49.3006 | OSM |
| Coulombs | -0.5616, 49.2520 | OSM | Sainte-Croix-Grand-Tonne | -0.5611, 49.2329 | OSM |

Point 72: Ellis says the hill was 1.5 miles south of the port and WP 47 Cdo says they dug in "around
Escures". Escures (OSM) lies 1.6 km south of the harbour, so I put Point 72 just south of Escures.
Check this against the IGN relief before drawing [inferred].

## 4. German forces

### 4.1 Who held what

- **716th Infantry Division** (Generalleutnant Wilhelm **Richter**, HQ Caen). It held "Coastal Defence
  Sector Caen", from Asnelles (excluded) to Franceville Plage, about 19 miles. Its ration strength
  on 1 May 1944 was **7,771** [modern: Stacey pp. 65–66, from the 716th Division war diary]. The
  front was divided into four sub-sectors:
  1. **West sub-sector**, from the divisional boundary (Asnelles) to just west of Graye: **Ost-Bataillon
     441** plus one company of II./736. "It nevertheless ran away on D Day" [modern: Stacey p. 66].
     Harrison p. 320 says La Rivière's defenders were the 441st, and that when the post fell at about
     10:00 they "broke and pulled out, leaving the road to Bayeux open".
  2. **Left-central sub-sector**, Courseulles and Bernières: **II./736**, with two of its three
     companies on the beach and the third in reserve [modern: Stacey p. 66]. WP en Juno gives the
     companies as **7./736** in Mike sector, **6./736** at Courseulles, **5./736** at Bernières and
     **9./736** at Saint-Aubin (9./736 belongs to III./736) [modern: WP en Juno, after Zuehlke?].
  3. **Right-central sub-sector**, Saint-Aubin to Lion: **III./736**, two companies on the beach and
     two in reserve [modern: Stacey p. 66].
  4. **East sub-sector**: I./736, plus most of Ost-Bataillon 642 (Sword sector, not mine).
  - **One battalion of GR 726** stood "in immediate reserve behind" the west sub-sector [modern:
    Stacey p. 66]. WP en Gold puts it near Crépon. The 726th's headquarters and its two other
    battalions were under the 352nd Division. Ellis p. 207: "three companies of the 726th Infantry
    Regiment had withdrawn in some disorder in face of the Canadian advance" toward the Seulles.
  - **Tailleville**: "A battalion headquarters and a company of the 736th Grenadier Regiment" held
    it, "with cover in shelters connected by tunnels" [modern: Ellis p. 208]. This was probably
    II./736's HQ [inferred].
  - **Artillery Regiment 1716** had 16 batteries, about 67 guns, in the divisional sector. Most of
    them were in open field positions [modern: Stacey p. 67].
- **352nd Infantry Division** (Generalleutnant Dietrich **Kraiss**). It held from Asnelles westward,
  including **Le Hamel**. Harrison p. 320: "le Hamel, strongly defended by the 1st Battalion, 916th
  Regiment". Stacey p. 100n: "Le Hamel was held by troops of the 352nd German Division". WP en Gold
  instead says "726th Infantry Regiment: two battalions in and around Le Hamel". **Draw** Le Hamel as
  352nd Division (I./916 elements), following the two official histories [inferred].
- **Ellis's numbers** for the whole British front (p. 197): about 13 battalions of infantry, about
  260 guns, and about 500 mortars and machine guns.

### 4.2 Strongpoints (Widerstandsnester) and batteries

The WN numbers below come from WP and the brief. Where a number is not named in my sources it is
marked "usual numbering", from secondary lists I could not open. Garrisons were "usually designed
to be manned by an infantry platoon" [modern: Stacey p. 68].

| id | WN | Place | [lon, lat] | Arms on D-Day | Fell | Source |
|---|---|---|---|---|---|---|
| wn-39 | WN39 | Arromanches radar, Saint-Côme cliff | -0.6060, 49.3400 | radar, infantry | afternoon, by D Coy 1 Hamps, 30 PW | WP en Gold |
| wn-38 | WN38 | La Fontaine Saint-Côme | -0.6051, 49.3395 | infantry | afternoon, by C/A Coy 1 Hamps + AVRE, 20 PW | WP en Gold |
| wn-37 | WN37 (usual numbering) | Le Hamel: sanatorium plus 75 mm casemate firing east along Jig | -0.5883, 49.3412 | 75 mm in a casemate walled to seaward; mortars, MGs; "about a company" | AVRE petard into the sanatorium ~15:00; casemate ~16:00; Le Hamel cleared 16:30 (naval reports) | Ellis pp. 171–174; Stacey p. 100; WP en Gold |
| wn-36 | WN36 | Les Roquettes, east edge of Asnelles / "customs house" post | -0.5780, 49.3425 | "small well-wired post with several machine guns" | rushed by 1 Hamps soon after 07:30 | Ellis p. 174; WP en Gold |
| wn-35 | WN35 (usual numbering) | Hable de Heurtot | -0.5515, 49.3460 | pillboxes, sea wall | early morning; 6 GH with AVRE petards | Ellis p. 176 |
| wn-34 | WN34 (usual numbering) | Ver lighthouse, Mont Fleury | -0.5189, 49.3401 | guns, infantry | by the rest of 5 E Yorks: "two guns and thirty prisoners" | Ellis p. 176 |
| btty-mont-fleury | WN35a (usual numbering) | Mont Fleury battery (4 × 12.2 cm Russian guns of HKAA 1260; one under concrete) | -0.5200, 49.3380 [inferred: south of the lighthouse] | had not fired; "the gun crews, cowed by the bombardment, offered no resistance" | morning, 6 GH (Hollis's pillboxes were on the way) | Stacey p. 68; Ellis p. 176 |
| wn-33 | WN33 | La Rivière: 88 mm casemate (H677) firing west along King, fortified houses | -0.5180, 49.3452 | 88 mm, MGs | the gun was silenced by a Westminster Dragoons flail (WP: about 07:30; Harrison: "fell at about 1000"); the village was cleared after "several hours"; 45 PW | Ellis p. 176; WP en Gold; normandywarguide (coordinates) |
| btty-ver | WN32 (usual numbering) | Ver-sur-Mer battery (Marefontaine), 4 × 10 cm gun-howitzers, 3./AR 1716 | -0.5295, 49.3228 | fired 87 rounds; bombed and shelled by Belfast for two hours | morning, by 7 GH, 50 PW | Ellis pp. 176–177 |
| wn-31 | WN31 (usual numbering) | Courseulles west of the Seulles (Mike Red), plus the 75 mm casemate north of Vaux (Mike Green) | -0.4650, 49.3378 | 75 mm north of Vaux (found destroyed by naval fire), beach pillboxes | by B Coy R Wpg Rif, which ended at 1 officer + 26 men | Stacey pp. 103–104 |
| wn-29 | WN29 (usual numbering) | Courseulles east of the harbour (Nan Green) | -0.4590, 49.3370 | 75 mm at the east end (~200 rounds fired), 88 mm by the river, 50 mm | A Coy Regina Rifles; reoccupied through tunnels, cleared again; done "well into the afternoon" | Stacey p. 105; Ellis p. 181 |
| wn-30 | WN30 (usual numbering) | Courseulles, the town behind WN29 (blocks 1–12) | -0.4578, 49.3340 | MGs, mortars | B Coy Regina Rifles, morning | Stacey p. 105 |
| wn-28 | WN28 (usual numbering) | Bernières seafront (Nan White) | -0.4224, 49.3360 | 2 × 50 mm anti-tank guns, 2 heavy mortars, 8 MGs | about 15 min after landing the guns fell to B Coy QOR (Herbert, Tessier, Chicoski); mopped up by ~09:00 | Ellis p. 182; Stacey p. 108 |
| wn-27 | WN27 | Saint-Aubin (Nan Red) | -0.3910, 49.3325 | 50 mm (about 70 cases fired), MGs | "cleared by 11:15", but held until about 18:00 (B Coy N Shore) | Stacey p. 108; WP en Juno |
| wn-26 | WN26 | Langrune | -0.3717, 49.3250 | "reinforced platoon" in fortified houses, 50 mm | **held on 6 June**; taken 7 or 8 June | WP en Juno; Ellis p. 208 |
| btty-beny | – | Bény-sur-Mer (Moulineaux) battery, 4 × 10 cm of AR 1716 | -0.4300, 49.2980 [inferred: north of Bény] | Diadem fired over 200 × 5.25-in shells at it | Chaudières, about 14:30 | Ellis p. 208; Stacey p. 109 |
| btty-longues | WN48 | Longues battery (4 × 15 cm naval guns in M272 casemates; garrison 184) | -0.6930, 49.3425 | see below | surrendered on 7 June to C Coy 2nd Devons | WP en Longues |
| radar-douvres | – | Douvres radar station | -0.4047, 49.2941 | Luftwaffe garrison | held out until 17 June | Harrison p. 332 |

**The Longues duel** (draw it as a series of fire events):
- 05:30 (Ellis) or 05:37 (WP): Ajax opens on the battery.
- 05:50–06:05: the battery fires on Bulolo, anchored in the lowering position.
- 06:20: silenced. It then resumes on Bulolo, "causing the ship to move seaward".
- 08:00: Ajax and Argonaut engage again.
- About 08:45: silenced. It took 179 shells; "two of its four guns had been put out of action by
  direct hits through the embrasures" [modern: Ellis p. 163]. Stacey p. 95 agrees on Ajax and two
  casemates.
- Afternoon: it fires again, toward Omaha. Georges Leygues and Montcalm (Bombarding Force C, Omaha)
  and USS Arkansas reply; one gun keeps firing intermittently [modern: WP en Longues].
- **Draw:** Ajax and Argonaut firing at the battery 05:30–08:45. The Georges Leygues exchange in the
  afternoon sits on the Omaha side of the frame.

### 4.3 Kampfgruppe Meyer (reinforced GR 915, LXXXIV Corps reserve)

- **Commander:** Oberstleutnant **Meyer**, commander of GR 915. Harrison calls him "Colonel Meyer"
  (p. 331). The Bazenville commune history and dday-overlord give "Karl Meyer"; some writers give
  "Ernst".
- **Strength:** "2,700-strong" [modern: WP en Gold]. The Bazenville commune history says 700 were
  engaged there. **Draw** about 1,500 in the eastern body (I./915 + Füs.Btl 352) [inferred: two
  battalions at about 600–750 each, plus the assault gun company].
- **Composition:** I./915, Füsilier-Bataillon 352, and the 1352nd Assault Gun Company with 10 assault
  guns [modern: Harrison p. 330 n. 92, from MS B-432; Ellis p. 210 says "ten guns of the 352nd
  Anti-tank Battalion"].
- **Where it started:** "near Bayeux", the corps reserve that had "often practiced … counterthrust,
  toward Crépon" [modern: Harrison p. 320]. Harrison p. 320 says the start was southeast of Bayeux.
  For 05:00 I put it **east of the Forêt de Cerisy**, after its 04:00 march: [-0.86, 49.18] at
  "nearly five miles west of the Forêt de Cerisy". That point is outside the frame, so enter it at
  the frame edge [inferred].
- **Timeline:**
  - **04:00**: ordered toward Carentan–Isigny against the reported airborne landings [modern:
    Harrison p. 320; WP de Gold puts it at "gegen 4:00"].
  - **About 08:00–09:00**: recalled. "An hour was consumed trying to reach the regiment", and it had
    "to countermarch almost twenty miles from a point nearly five miles west of the Forêt de Cerisy"
    by foot, bicycle and French lorries [modern: Harrison p. 320].
  - **About 11:00**: II./915 and an anti-tank company are split off to Colleville (Omaha) [modern:
    Harrison p. 330].
  - **About 16:00 (Ellis p. 210) or about 17:30 (Harrison p. 330)**: the body reaches
    Villiers-le-Sec–Bazenville and finds the British already there.
  - The right-hand units fall back to **Saint-Gabriel**, where the assault guns join them. The guns
    knock out four British tanks near Brécy (Ellis: the 4th/7th DG lost four tanks around the Seulles
    crossing at Creully) and lose four of their own, "possibly to British naval fire".
  - The left battalion "under direct command of Colonel Meyer … brushed with British forces near
    Bazenville. **Meyer was killed**". Only about 90 men of the whole Kampfgruppe escaped [modern:
    Harrison pp. 330–331]. Ellis p. 211 quotes "another German account" for the 90 survivors. Some
    survivors were taken prisoner near Saint-Gabriel by the 69th Brigade, already south of the river
    [modern: Ellis p. 210].
  - **About 18:30**: aircraft report "forty German armoured fighting vehicles between Rucqueville and
    Brécy". Orion engages them about 19:30, hits three and scatters the rest; some shells fall among
    British troops [modern: Ellis p. 211].
  - **Evening**: the remnants are attached to GR 726 and ordered to hold Coulombs–Saint-Gabriel–the
    Seulles–Esquay–Hill 64 (west of Bazenville)–the Gronde–Asnelles [modern: Harrison p. 331].
  - **22:33**: Kraiss orders a line north of Bayeux [modern: WP en Gold].
- **Draw:** reach Villiers-le-Sec at **17:00** (between Ellis's and Harrison's times), engaged
  17:00–18:30, and broken by 19:00. Ellis follows the 50th Division's diaries and Harrison follows
  the 352nd's telephone log. Harrison also notes that Ziegelmann's FMS account of a "counterattack
  smashed by Allied fighter bomber interception" "seems considerably exaggerated" (p. 331 n. 93).
- **Contradiction:** Harrison ch. IX (p. 338) lists the remnants on 7 June as "2d Battalion, 915th
  Regiment and the Fuesilier Battalion", while ch. VIII has II./915 sent to Omaha. Keep ch. VIII for
  6 June.

### 4.4 German units for battle.yaml

Strengths are uncertain: the 716th had 7,771 men for six battalions plus the artillery and services.

| id | name | short | type | echelon | strength 05:00 | commander |
|---|---|---|---|---|---|---|
| ger-716-hq | 716th Infantry Division HQ (Caen) | 716 ID | headquarters | division | – | Genlt. Wilhelm Richter |
| ost-441 | Ost-Bataillon 441 | Ost 441 | infantry | battalion | ~800 [inferred] | unknown |
| ii-736 | II. Bataillon, Grenadier-Regiment 736 | II/736 | infantry | battalion | ~800 [inferred] | unknown |
| iii-736 | III. Bataillon, Grenadier-Regiment 736 (Saint-Aubin–Lion; my part is 9./736 at WN27 and WN26) | III/736 | infantry | battalion | ~800 [inferred] | unknown |
| gr-726-res | Grenadier-Regiment 726, reserve battalion (near Crépon) | –/726 | infantry | battalion | ~700 [inferred] | unknown |
| i-916-hamel | I. Bataillon, GR 916 (part, Le Hamel) | I/916 | infantry | company–battalion | "about a company" in Le Hamel (Ellis p. 171) | unknown |
| kg-meyer | Kampfgruppe Meyer (I./915 + Füs.Btl 352 + 10 StuG) | KG Meyer | infantry | regiment | ~1,500 [inferred] | Obstlt. Meyer (killed) |
| ii-915 | II. Bataillon, GR 915 (sent to Omaha) | II/915 | infantry | battalion | ~700 | unknown |
| btty-longues | Longues battery, 4 × 15 cm | Longues | artillery | battery | 184 | unknown |
| btty-ver, btty-mont-fleury, btty-beny | batteries | – | artillery | battery | ~100 each | unknown |

**Tracks** (positions at the WN or village; § 3 and § 4.2). For each WN, draw a platoon block:
formed until its fall time, engaged from touchdown, then destroyed or gone.

| unit | time | [lon, lat] | place | state | source |
|---|---|---|---|---|---|
| ost-441 | 05:00 | -0.5300, 49.3400 | spread between Asnelles and Graye (WN33–35) | formed | Stacey p. 66 |
| ost-441 | 07:30 | -0.5300, 49.3400 | same | engaged | Ellis p. 176 |
| ost-441 | 10:00 | -0.5250, 49.3250 | south of Ver | routed | Harrison p. 320 |
| ost-441 | 12:00 | – | | gone | [inferred] |
| ii-736 | 05:00 | -0.4400, 49.3330 | Courseulles–Bernières (6. and 5. Kp on the beach) | formed | Stacey p. 66; WP en Juno |
| ii-736 | 07:50 | -0.4400, 49.3330 | same | engaged | Stacey pp. 103–108 |
| ii-736 | 12:00 | -0.4087, 49.3061 | Tailleville (battalion HQ + 1 coy) | engaged | Ellis p. 208 |
| ii-736 | 20:10 | -0.4087, 49.3061 | Tailleville cleared, 60+ PW | destroyed | Stacey p. 109 (Div log 8:10 p.m.) |
| iii-736 (9. Kp) | 05:00 | -0.3910, 49.3325 | WN27 Saint-Aubin | formed | WP en Juno |
| iii-736 (9. Kp) | 08:10 | -0.3910, 49.3325 | WN27 | engaged | Stacey p. 108 |
| iii-736 (9. Kp) | 18:00 | -0.3910, 49.3325 | WN27 | destroyed | Stacey p. 108 |
| wn-26 garrison | 05:00–01:00 (7 Jun) | -0.3717, 49.3250 | Langrune | formed, then engaged from ~10:00 | Ellis p. 208; WP en Juno |
| gr-726-res | 05:00 | -0.5506, 49.3164 | Crépon | formed | WP en Gold |
| gr-726-res | 11:00 | -0.5300, 49.3000 | south of Crépon, falling back | engaged | Ellis p. 207 [inferred position] |
| gr-726-res | 16:00 | -0.5653, 49.2778 | across the Seulles at Saint-Gabriel | routed | Ellis p. 207 |
| i-916-hamel | 05:00 | -0.5883, 49.3412 | Le Hamel | formed | Harrison p. 320 |
| i-916-hamel | 07:30 | same | | engaged | Ellis p. 174 |
| i-916-hamel | 16:30 | same | | destroyed | Stacey p. 100 |
| kg-meyer | 05:00 | -0.86, 49.18 | west of the Forêt de Cerisy (outside the frame) | moving | Harrison p. 320 |
| kg-meyer | 09:00 | -0.86, 49.18 | turning back | moving | Harrison |
| kg-meyer | 14:00 | -0.7028, 49.2794 | through Bayeux [inferred route] | moving | [inferred] |
| kg-meyer | 17:00 | -0.5750, 49.2950 | between Villiers-le-Sec and Bazenville | engaged | Ellis p. 210; Harrison p. 330 |
| kg-meyer | 18:30 | -0.5700, 49.2700 | Saint-Gabriel–Brécy | routed | Harrison p. 331 |
| kg-meyer | 20:00 | -0.5743, 49.2642 | Brécy, about 90 men left | destroyed | Harrison p. 331 |

## 5. Allied forces offshore (Forces G and J)

- **Force G** (Gold): Commodore C. E. **Douglas-Pennant**, in HQ ship **HMS Bulolo**, with Bucknall
  (XXX Corps) and Graham (50th Division) aboard [modern: Ellis p. 164, App. II p. 501]. XXX Corps HQ
  stayed in Bulolo overnight [modern: Ellis p. 212]. Graham is not named as being aboard in my
  sources. The divisional commanders were carried in the HQ ships (Ellis p. 163), so placing him in
  Bulolo is [inferred]. Bulolo's operations room was bombed at 06:00 on 7 June [modern: WP en Gold].
- **Force J** (Juno): Commodore G. N. **Oliver**, in **HMS Hilary**, with Crocker (I Corps) and
  Keller (3rd Canadian Division) [modern: Stacey p. 91]. Hilary left Spithead at 19:25 on 5 June and
  anchored at **05:58** [modern: Stacey pp. 91, 97]. Keller left her at 11:45. Dempsey joined her in
  the afternoon and stayed overnight; I Corps HQ stayed afloat [modern: Ellis p. 212].
- **Lowering positions:** "only seven to eight miles out" for the Eastern Task Force [modern: Stacey
  p. 97]. The convoys reached them "at about half past five" [modern: Ellis p. 164]. The Canadian
  LCA flotilla began lowering at 06:17 [attested: RCNVR lieutenant's report, quoted in Ellis p. 180].
  - **Force G lowering area:** [-0.5500, 49.4600]. **Force J lowering area:** [-0.4400, 49.4550].
    Both are reckoned at 7 nautical miles (0.117° of latitude) north of King and Nan [inferred].
  - Bulolo anchored in the Gold lowering position [modern: Ellis p. 163]. After Longues' fire she
  moved seaward, so draw her moving from [-0.5600, 49.4600] at 05:30 to [-0.5600, 49.4900] at 06:30
  [inferred].
- **Bombarding Force K** (Gold): Captain E. W. L. Longley-Cook in **Argonaut**. Cruisers **Orion**,
  **Ajax**, **Argonaut**, **Emerald**; Dutch gunboat **Flores**; destroyers Grenville, Jervis,
  Ulster, Ulysses, Undaunted, Undine, Urania, Urchin and Ursa [modern: Ellis App. II pp. 502, 505].
  Their tasks:
  - Ajax: Longues.
  - Argonaut: Longues, then the Vaux-sur-Aure battery [Ellis p. 210].
  - Orion: Mont Fleury (12 hits, Ellis p. 176), and the armour near Brécy at ~19:30 [Ellis p. 211].
  - Emerald: the Arromanches battery (four 105 mm guns abandoned unfired) [Ellis p. 209].
  - **Draw** the cruisers at [-0.63, 49.43] to [-0.55, 49.42], about 5–6 miles off [inferred].
- **Bombarding Force E** (Juno): Rear-Admiral F. H. G. Dalrymple-Hamilton in **Belfast**. Cruisers
  **Belfast** and **Diadem**; destroyers Faulknor, Fury, Kempenfelt, Venus, Vigilant, HMCS
  Algonquin, HMCS Sioux, Bleasdale and Stevenstone [modern: Ellis App. II p. 505]. Their tasks:
  - Belfast opened on the Ver-sur-Mer battery at **05:30**.
  - Diadem opened on the Bény-sur-Mer battery at **05:52**.
  - Kempenfelt fired at an inland battery between Courseulles and Bernières at **06:19**.
  - Eleven destroyers fired on the Canadian beach defences [modern: Stacey pp. 94–95, 97].
  - **Draw** Belfast at [-0.50, 49.42] and Diadem at [-0.44, 49.42] [inferred].
- **The run-in fire, Juno** [modern: Stacey pp. 97–99]:
  - Destroyers from about H-45 and LCG(L)s from about H-35.
  - Four SP field regiments (12th, 13th, 14th, 19th RCA; 96 Priests in 24 LCTs), firing from their
    craft for 35 minutes from about H-30.
    - The 13th ranged at 06:55; the 19th opened at 07:39 and the 14th at 07:44.
    - They ceased about 2,000 yards out.
  - LCT(R) rocket salvoes at H-8 and H-5, two craft per strongpoint. They fired "accurately and a
    little early".
  - Hedgerow LCAs: 1 of 9 arrived on the 7th Brigade front, 9 of 9 on the 8th's.
- **The run-in fire, Gold:**
  - The 86th, 90th and 147th Field Regiments RA fired from their craft [modern: Ellis p. 177].
  - Le Hamel was left out "owing to the loss of two control vessels" [modern: Ellis p. 174; Stacey
    p. 100].
  - Typhoons dive-bombed Le Hamel, La Rivière and Courseulles minutes before touchdown [modern:
    Ellis p. 170]. Twelve Typhoons used 1,000-lb bombs on Le Hamel [modern: Ellis p. 174].
- **Air and sea attack:** "No offensive action by enemy air or surface forces was encountered by
  Force 'J' during the passage" [attested: Oliver, quoted in Stacey p. 91]. The first German fighters
  appeared at about 15:00 [modern: Stacey p. 96]. On the evening of 6/7 June there were attacks with
  Hs 293 missiles (II./KG 40) [modern: WP en Gold].

## 6. The 50th Division (Gold)

**Commanders:** Maj.-Gen. D. A. H. **Graham** (50th Division); Lt.-Gen. G. C. **Bucknall** (XXX
Corps). The brigades were:
- **231st** (Brig. A. G. B. Stanier): 1 Hamps, 1 Dorset, 2 Devon.
- **69th** (Brig. F. Y. C. Knox): 5 E Yorks, 6 GH, 7 GH.
- **151st** (Brig. R. H. Senior): 6, 8 and 9 DLI.
- **56th** (Brig. E. C. Pepper): 2 Essex, 2 Glosters, 2 SWB.
- **8th Armoured Brigade:** 4th/7th DG and Sherwood Rangers, both DD; 24th Lancers.
- **47 (RM) Commando:** Lt.-Col. C. F. Phillips.

[modern: WP en Gold order of battle; Ellis diagram p. 172]

**Strengths.** A British infantry battalion's war establishment was about 845 all ranks. Assault
battalions landed somewhat fewer, leaving their "left out of battle" parties behind. **Draw** each
battalion at 800 [inferred].

### 6.1 Units

| id | name | short | type | echelon | strength | commander |
|---|---|---|---|---|---|---|
| gb-1-hamps | 1st Battalion, Hampshire Regiment | 1 Hamps | infantry | battalion | ~800 | Lt-Col H. D. Nelson Smith (wounded); then Maj. Warren |
| gb-1-dorset | 1st Battalion, Dorsetshire Regiment | 1 Dorset | infantry | battalion | ~800 | (not found) |
| gb-2-devon | 2nd Battalion, Devonshire Regiment | 2 Devon | infantry | battalion | ~800 | (not found) |
| gb-5-ey | 5th Battalion, East Yorkshire Regiment | 5 E Yorks | infantry | battalion | ~800 | (not found) |
| gb-6-gh | 6th Battalion, Green Howards | 6 GH | infantry | battalion | ~800 | (not found; Maj. Lofthouse commanded Hollis's company, WP Hollis) |
| gb-7-gh | 7th Battalion, Green Howards | 7 GH | infantry | battalion | ~800 | (not found) |
| gb-151-bde | 151st Infantry Brigade (6, 8, 9 DLI) | 151 Bde | infantry | brigade | ~2,500 | Brig. R. H. Senior |
| gb-56-bde | 56th Infantry Brigade (2 Essex, 2 Glosters, 2 SWB) | 56 Bde | infantry | brigade | ~2,500 | Brig. E. C. Pepper |
| gb-47-cdo | No. 47 (Royal Marine) Commando | 47 Cdo | infantry (commando) | battalion | 420 | Lt-Col C. F. Phillips |
| gb-4-7-dg | 4th/7th Royal Dragoon Guards (DD), with the 69th Brigade on King | 4/7 DG | armour | regiment | 38 DD + about 20 other tanks [inferred] | (not found) |
| gb-sry | Nottinghamshire (Sherwood Rangers) Yeomanry (DD), with the 231st Brigade on Jig | SRY | armour | regiment | ~55 tanks [inferred] | (not found) |
| gb-24-l | 24th Lancers | 24 L | armour | regiment | did **not** land on D-Day (WP en Gold: "unable to put ashore until 7 June") | – |
| gb-50-hq | 50th Division HQ | 50 Div | headquarters | division | – | Maj-Gen D. A. H. Graham |
| gb-assault-re-gold | 81st and 82nd Assault Squadrons RE (6th Assault Regiment, AVREs) and Westminster Dragoons (flails) | 6 Aslt RE | engineers | regiment | – | – |

### 6.2 Tracks

Positions are shore points from § 2 and villages from § 3. Times are from Ellis unless noted.

**1st Hampshires** (Jig Green, right of the 231st Brigade)

| time | [lon, lat] | place | state | source |
|---|---|---|---|---|
| 05:30 | -0.5900, 49.4600 | lowering position, Force G | formed | Ellis p. 164; [inferred] |
| 06:15 | -0.5880, 49.4000 | run-in | moving | [inferred] |
| 07:27 | -0.5780, 49.3425 | touchdown "nearly opposite les Roquettes", east of the intended point | engaged | Ellis p. 174 |
| 07:45 | -0.5780, 49.3425 | customs-house post (WN36) rushed; turns west on Le Hamel; CO wounded | engaged | Ellis p. 174; WP en Gold |
| 08:00 | -0.5830, 49.3383 | reserve companies land; flanking through Asnelles | engaged | Ellis p. 175 |
| 12:00 | -0.5870, 49.3380 | working round the rear of Le Hamel | engaged | WP en Gold |
| 15:00 | -0.5883, 49.3409 | AVRE petards the sanatorium | engaged | WP en Gold |
| 16:30 | -0.5883, 49.3409 | Le Hamel taken | formed | Stacey p. 100 (naval reports) |
| 18:00 | -0.6051, 49.3387 | WN38 La Fontaine Saint-Côme, 20 PW | engaged | WP en Gold |
| 19:30 | -0.6060, 49.3400 | WN39 radar (D Coy), 30 PW | engaged | WP en Gold; Ellis p. 209 says the radar was taken before Le Hamel fell |
| 21:00 | -0.6225, 49.3392 | Arromanches cleared (with 1 Dorset) | formed | Ellis p. 209 |
| 01:00 (7 Jun) | -0.6225, 49.3392 | Arromanches | formed | Ellis p. 209 |

Losses: not found in my sources. **Leave them open.**

**1st Dorsets** (Jig Red)

| time | [lon, lat] | place | state | source |
|---|---|---|---|---|
| 07:25 | -0.5720, 49.3440 | touchdown east of les Roquettes; flails and AVREs "landed punctually" | engaged | Ellis p. 175 |
| 08:30 | -0.5700, 49.3410 | company left as a firm base at les Roquettes; MG post at Meuvaines taken | moving | Ellis p. 175 |
| 10:30 | -0.5994, 49.3301 | by-passing Le Hamel westward via Le Carrefour | moving | Ellis p. 175 |
| 12:00 | -0.6032, 49.3267 | Buhot; Puits d'Hérode position, south of Arromanches | engaged | Ellis p. 175; WP en Gold ("late in the morning") |
| 18:00 | -0.6150, 49.3330 | attack on Arromanches, with naval fire | engaged | WP en Gold |
| 21:00 | -0.6225, 49.3392 | Arromanches taken (west half after a destroyer and 147 Fd Regt fired) | formed | Ellis p. 209 |
| 01:00 (7 Jun) | -0.6200, 49.3360 | Arromanches, south edge | formed | [inferred] |

**2nd Devons**

| time | [lon, lat] | place | state | source |
|---|---|---|---|---|
| 08:15 | -0.5850, 49.3420 | lands "close to le Hamel", under fire; one company joins 1 Hamps | engaged | Ellis p. 175 |
| 10:00 | -0.5850, 49.3330 | round the south of Asnelles | moving | Ellis p. 175 |
| 16:30 | -0.6225, 49.3125 | Ryes taken | engaged | WP en Gold |
| 20:00 | -0.6526, 49.3228 | La Rosière occupied; advance postponed to first light | formed | Ellis p. 209 |
| 01:00 (7 Jun) | -0.6526, 49.3228 | La Rosière | formed | Ellis p. 209 |

**5th East Yorks** (King Red)

| time | [lon, lat] | place | state | source |
|---|---|---|---|---|
| 07:25 | -0.5150, 49.3450 | touchdown on the outskirts of La Rivière; pinned under the sea wall | engaged | Ellis p. 176 |
| 07:30–10:00 | -0.5100, 49.3430 | La Rivière: 88 mm silenced by a flail; houses cleared over "several hours"; 45 PW; 6 officers and 84 other ranks lost | engaged | Ellis p. 176; Harrison p. 320 ("about 1000") |
| 10:30 | -0.5189, 49.3401 | lighthouse strongpoint, 2 guns and 30 PW | engaged | Ellis p. 176 |
| 12:00 | -0.5294, 49.3311 | toward Ver-sur-Mer | moving | Ellis p. 176 |
| 18:00 | -0.5000, 49.3100 | eastern flank, toward the Canadians [inferred] | moving | WP en Gold: "69th Brigade secured the eastern flank" |
| 01:00 (7 Jun) | -0.5100, 49.3000 | east of Crépon–Creully [inferred] | formed | [inferred] |

**6th Green Howards** (King Green). Hollis was with D Company [modern: WP Hollis; the company is
not named in Ellis].

| time | [lon, lat] | place | state | source |
|---|---|---|---|---|
| 07:25 | -0.5450, 49.3460 | touchdown west of La Rivière | engaged | Ellis p. 176 |
| 07:45 | -0.5515, 49.3460 | Hable de Heurtot strongpoint cleared with AVREs | engaged | Ellis p. 176 |
| 08:30 | -0.5200, 49.3380 | Mont Fleury battery taken without resistance; Hollis's pillboxes | engaged | Ellis p. 176; Hollis citation |
| 10:00 | -0.5653, 49.3281 | B Coy on the Meuvaines ridge; C Coy west of Ver | engaged | WP en Gold |
| 14:00 | -0.5506, 49.3164 | Crépon: Hollis and the field gun | engaged | Hollis citation (WP) |
| 18:00 | -0.5653, 49.2778 | toward the Seulles at Saint-Gabriel | engaged | Ellis p. 210 [inferred] |
| 01:00 (7 Jun) | -0.5600, 49.2750 | south of the Seulles, Saint-Gabriel–Brécy [inferred] | formed | Ellis p. 210 (69th Brigade "already south of the river") |

**7th Green Howards**

| time | [lon, lat] | place | state | source |
|---|---|---|---|---|
| 08:20 | -0.5300, 49.3450 | lands on King | moving | Ellis p. 176 |
| 09:30 | -0.5294, 49.3311 | Ver-sur-Mer (empty) | moving | Ellis p. 176 |
| 10:30 | -0.5295, 49.3228 | Ver battery: 50 PW | engaged | Ellis pp. 176–177 |
| 15:00 | -0.5394, 49.2844 | Creully: touch with the R Wpg Rif "during the afternoon" | formed | Stacey p. 114 (7th Brigade battle log) |
| 17:30 | -0.5850, 49.3000 | near Bazenville with A Sqn 4/7 DG; clash with KG Meyer | engaged | a web search summary (a wargame write-up, vislardica.com) names "7th Green Howards and A Squadron 4/7 Dragoons near Bazenville"; Harrison p. 331 names only "British forces" [unconfirmed] |
| 01:00 (7 Jun) | -0.5600, 49.2700 | Saint-Gabriel–Brécy area [inferred] | formed | Ellis p. 210 |

The 7 GH line at 17:30 is weakly sourced. Harrison's printed text says only "brushed with British
forces near Bazenville".

**151st Brigade** (lands on King from about 11:00)

| time | [lon, lat] | place | state | source |
|---|---|---|---|---|
| 11:00 | -0.5400, 49.3460 | landing on King | moving | Ellis p. 178 |
| 13:00 | -0.5653, 49.3281 | assembly near Meuvaines | formed | Ellis p. 210 |
| 16:00 | -0.5506, 49.3164 | through Crépon (9 DLI on the Crépon–Bayeux road; 6 DLI + a sqn 4/7 DG via Villiers-le-Sec) | moving | Ellis p. 210 |
| 18:00 | -0.5850, 49.2950 | Bazenville–Villiers-le-Sec area | engaged | Ellis p. 210 |
| 20:30 | -0.6300, 49.2800 | Bayeux–Caen road reached; halted at Sommervieu–Esquay | formed | Ellis p. 211 |
| 01:00 (7 Jun) | -0.6350, 49.2830 | Sommervieu–Esquay-sur-Seulles | formed | Ellis p. 211 |

**56th Brigade** (meant for Jig at 11:00; lands near Hable de Heurtot about noon)

| time | [lon, lat] | place | state | source |
|---|---|---|---|---|
| 12:00 | -0.5515, 49.3460 | landing near Hable de Heurtot | moving | Ellis p. 178 |
| 18:00 | -0.6100, 49.3200 | concentrated in the woods between Buhot and Ryes | formed | Ellis p. 210 |
| 20:30 | -0.6526, 49.3228 | through La Rosière, turning south | moving | Ellis p. 210 |
| 22:00 | -0.6827, 49.3029 | Pouligny radar fired by the Germans and abandoned | moving | Ellis p. 210 |
| 23:45 | -0.7022, 49.3025 | 2 SWB at Vaux-sur-Aure, Aure bridge | formed | Ellis p. 210 |
| 01:00 (7 Jun) | -0.6800, 49.3000 | 2 SWB at Vaux-sur-Aure; 2 Essex at Saint-Sulpice; 2 Glosters at Magny | formed | Ellis p. 210 |

If the brigade is drawn as battalions, split it at 22:00:
- 2 SWB → [-0.7022, 49.3025]
- 2 Essex → [-0.6667, 49.2956]
- 2 Glosters → [-0.6642, 49.3061]

**No. 47 (RM) Commando**

| time | [lon, lat] | place | state | source |
|---|---|---|---|---|
| 09:50 | -0.5820, 49.3420 | lands on Jig, east of the intended point; 3 or 5 of its 5 LCAs lost to obstacles; 43 (Ellis) or 76 (WP) casualties | engaged | Ellis p. 175; WP en Gold, WP 47 Cdo |
| 11:00 | -0.5830, 49.3380 | about 300 concentrate at the back of the beach; a wireless set borrowed from 231 Bde HQ | formed | Ellis p. 175 |
| 14:00 | -0.5994, 49.3301 | Meuvaines–Le Carrefour road: Phillips rejoins | moving | WP en Gold |
| 18:00 | -0.6526, 49.3228 | "sharp fight at la Rosière" | engaged | Ellis p. 209 |
| 22:30 | -0.7560, 49.3260 | Point 72, dug in | formed | WP en Gold; Ellis p. 210 ("it was dark") |
| 01:00 (7 Jun) | -0.7560, 49.3260 | Point 72 | formed | |

**Draw** 47 Cdo's losses as 76 (WP gives the larger number for the whole landing; Ellis gives 43
"men … lost", meaning drowned or missing). Its strength on 8 June was 19 officers and 259 other ranks
[modern: WP 47 Cdo].

**4th/7th Dragoon Guards** (DD, King)

| time | [lon, lat] | place | state | source |
|---|---|---|---|---|
| 07:30 | -0.5300, 49.3455 | beached directly from LCTs, not swum, "soon after the leading infantry" | engaged | Ellis p. 177; WP en Gold |
| 09:00 | -0.5200, 49.3380 | Mont Fleury with 6 GH | engaged | WP en Gold |
| 16:00 | -0.5649, 49.2911 | one squadron with 6 DLI at Villiers-le-Sec | moving | Ellis p. 210 |
| 18:00 | -0.5394, 49.2844 | Seulles crossing at Creully: 4 tanks lost | engaged | Ellis p. 211; Harrison p. 331 (assault guns near Brécy) |
| 20:30 | -0.6100, 49.2600 | "little resistance for three thousand yards to the south in the direction of St. Leger" | formed | Ellis p. 211 |
| 01:00 (7 Jun) | -0.6200, 49.2700 | near Esquay [inferred] | formed | |

**Sherwood Rangers** (DD, Jig)

| time | [lon, lat] | place | state | source |
|---|---|---|---|---|
| 08:00 | -0.5800, 49.3430 | landed late by craft ("did not arrive until 08:00"); many bogged or knocked out | engaged | Ellis p. 174; WP en Gold |
| 16:00 | -0.5883, 49.3409 | Le Hamel | engaged | [inferred] |
| 20:00 | -0.6225, 49.3125 | Ryes area [inferred] | formed | |

The SRY's own movements are not in my sources. Keep the regiment with the 231st Brigade.

**50th Division HQ:** battle HQ ashore "during the day" (Ellis p. 212 map). Place it at Meuvaines
from about 14:00 [inferred].

**Gold losses.**
- The 50th Division "had lost around 700 men"; all units at Gold had 1,000–1,100 casualties, about
  350 of them killed [modern: WP en Gold].
- 413 on the beaches [modern: Stacey App. C, from an AORG report].
- About 24,970 men were landed by the end of the day [modern: WP en Gold].

## 7. The 3rd Canadian Division (Juno)

**Commanders:**
- Maj.-Gen. R. F. L. **Keller** (3rd Canadian Division); Lt.-Gen. J. T. **Crocker** (I Corps).
- Brig. H. W. **Foster** (7th Brigade), Brig. K. G. **Blackader** (8th), Brig. D. G.
  **Cunningham** (9th).
- 2nd Canadian Armoured Brigade: Brig. R. A. Wyman (his name is not in my sources).

[modern: Stacey p. 76]

**COs** [modern: Stacey pp. 102–111]:
- R Wpg Rif: Lt.-Col. J. M. Meldram. Regina Rifles: Lt.-Col. F. M. Matheson. 1 C Scot R: Lt.-Col.
  F. N. Cabeldu.
- QOR: Lt.-Col. J. G. Spragge. N Shore: Lt.-Col. D. B. Buell. Chaudière: Lt.-Col. J. E. G. P.
  Mathieu.
- NNSH: Lt.-Col. C. Petch. SDG: Lt.-Col. G. H. Christiansen. HLI of C: Lt.-Col. F. M. Griffiths.
- 6th Armoured Regiment (1st Hussars): Lt.-Col. R. J. Colwell. 10th (Fort Garry Horse): Lt.-Col.
  R. E. A. Morton. 27th (Sherbrooke Fusiliers): Lt.-Col. M. B. K. Gordon.

**Strengths.** About 800 per battalion [inferred]. A DD squadron was 19 tanks: B Sqn 1H launched
all 19 [modern: Stacey p. 103]. The 10th Armoured Regiment had 38 DD tanks: one LCT with four was
sunk, two more were lost at the water's edge, and 34 arrived [modern: Ellis p. 182]. 48 Cdo:
"approximately 400 all ranks" [modern: Stacey p. 77n].

**Losses.** These are totals for 6 June, all ranks [modern: Stacey App. B p. 649]. The fatal figures
are read from a garbled OCR table and are approximate.

| unit | total | of whom fatal |
|---|---|---|
| R Wpg Rif | 128 | ~57 |
| Regina Rifles | 108 | ~45 |
| 1 C Scot R | 87 | ~22 |
| QOR of C | 143 | ~61 |
| R de Chaud | 105 | ~18 |
| N Shore | 125 | ~34 |
| SDG | 14 | |
| NNSH | 10 | |
| 1st Hussars | 43 | ~22 |
| Fort Garry Horse | 25 | ~14 |
| Sherbrooke Fusiliers | 2 | |

The division as a whole had **340 killed, 574 wounded and 47 prisoners** [modern: Stacey p. 112].
British units on the Juno beaches, including 48 Cdo, had 243 casualties [modern: Stacey App. C].

### 7.1 Units

| id | name | short | type | echelon | strength | commander |
|---|---|---|---|---|---|---|
| ca-rwr | The Royal Winnipeg Rifles | R Wpg Rif | infantry | battalion | ~800 | Lt-Col J. M. Meldram |
| ca-regina | The Regina Rifle Regiment | Regina Rif | infantry | battalion | ~800 | Lt-Col F. M. Matheson |
| ca-cscot | 1st Battalion, The Canadian Scottish Regiment | 1 C Scot R | infantry | battalion | ~800 | Lt-Col F. N. Cabeldu |
| ca-qor | The Queen's Own Rifles of Canada | QOR of C | infantry | battalion | ~800 | Lt-Col J. G. Spragge |
| ca-nshore | The North Shore (New Brunswick) Regiment | N Shore R | infantry | battalion | ~800 | Lt-Col D. B. Buell |
| ca-chaud | Le Régiment de la Chaudière | R de Chaud | infantry | battalion | ~800 | Lt-Col J. E. G. P. Mathieu |
| ca-nnsh | The North Nova Scotia Highlanders | N N S Highrs | infantry | battalion | ~800 | Lt-Col C. Petch |
| ca-hli | The Highland Light Infantry of Canada | HLI of C | infantry | battalion | ~800 | Lt-Col F. M. Griffiths |
| ca-sdg | The Stormont, Dundas and Glengarry Highlanders | SD&G Highrs | infantry | battalion | ~800 | Lt-Col G. H. Christiansen |
| ca-1h | 6th Armoured Regiment (1st Hussars) | 1 H | armour | regiment | ~60 tanks (2 DD squadrons of 19) | Lt-Col R. J. Colwell |
| ca-1h-mccormick | 1st Hussars, C Squadron, No. 2 Troop (McCormick) | 1H tp | armour | company (troop) | 3 tanks | Lt W. F. McCormick |
| ca-fgh | 10th Armoured Regiment (The Fort Garry Horse) | FGH | armour | regiment | ~60 tanks (38 DD) | Lt-Col R. E. A. Morton |
| ca-sherb | 27th Armoured Regiment (The Sherbrooke Fusiliers Regiment) | Sher Fus | armour | regiment | ~60 tanks | Lt-Col M. B. K. Gordon |
| ca-3div-hq | 3rd Canadian Infantry Division HQ | 3 Cdn Div | headquarters | division | – | Maj-Gen R. F. L. Keller |
| gb-48-cdo | No. 48 (Royal Marine) Commando | 48 Cdo | infantry (commando) | battalion | ~400 | Lt-Col J. L. Moulton |
| ca-arty | 12th, 13th, 14th, 19th Field Regiments RCA (SP, 4 × 24 Priests) | 12–19 Fd | artillery | regiment ×4 | 96 guns | Lt-Col R. H. Webb, Lt-Col H. S. Griffin (groups) |

### 7.2 Tracks

**Royal Winnipeg Rifles** (Mike Red/Green), with C Coy 1 C Scot R on the right

| time | [lon, lat] | place | state | source |
|---|---|---|---|---|
| 06:17 | -0.4800, 49.4550 | LCAs lowered (Force J lowering area) | moving | Ellis p. 180 (a Canadian flotilla, unnamed) |
| 07:49 | -0.4750, 49.3378 | touchdown, all 3 assault companies "within seven minutes"; B Coy under fire from 700 yards out | engaged | Stacey p. 104 (battalion WD) |
| 08:05 | -0.4802, 49.3338 | A and C Coys start inland; D Coy gaps the minefield at La Valette | engaged | Stacey p. 104 |
| 09:00 | -0.4650, 49.3378 | WN31 cleared by B Coy (1 officer + 26 men left); across the Seulles bridge to the "island" | engaged | Stacey p. 104 |
| 09:30 | -0.4722, 49.3292 | Graye-sur-Mer cleared (D Coy) | moving | Stacey p. 104 |
| 11:00 | -0.4869, 49.3133 | Banville (C Coy) | moving | Stacey p. 104 |
| 13:00 | -0.5100, 49.3136 | Sainte-Croix: held up by MGs, cleared with the 1st Hussars | engaged | Stacey p. 104; WP en Juno (resistance until about 14:00) |
| 15:00 | -0.5314, 49.2931 | Seulles crossing at Tierceville | moving | Ellis p. 207 |
| 17:00 | -0.5394, 49.2844 | consolidated "in and around the village of Creully" | formed | Stacey p. 104 |
| 01:00 (7 Jun) | -0.5394, 49.2844 | Creully | formed | Stacey p. 104; WP en Juno |

**Regina Rifles** (Nan Green)

| time | [lon, lat] | place | state | source |
|---|---|---|---|---|
| 07:58 | -0.4560, 49.3372 | B Sqn 1H DD tanks touch down ("POPCORN" logged) | – | Stacey p. 103 |
| 08:09 | -0.4590, 49.3372 | A Coy touches down opposite WN29 | engaged | Stacey p. 105 |
| 08:15 | -0.4540, 49.3370 | B Coy touches down east of the strongpoint; clears its blocks | engaged | Stacey p. 105 |
| 08:35 | -0.4560, 49.3370 | C Coy touches down, moves inland | moving | Stacey p. 105 |
| 08:55 | -0.4560, 49.3370 | D Coy: craft mined, 49 survivors | engaged | Stacey p. 105 |
| 12:00 | -0.4578, 49.3330 | Courseulles: WN29 reoccupied through tunnels and cleared again | engaged | Stacey p. 105 |
| 15:00 | -0.4642, 49.3017 | concentrating at Reviers | formed | Stacey p. 105 |
| 17:00 | -0.4642, 49.3017 | advance south from Reviers | moving | Stacey p. 105 |
| 18:30 | -0.4553, 49.2769 | Fontaine-Henry, shelled by 88s | engaged | Ellis p. 207 |
| 20:00 | -0.4864, 49.2611 | Le Fresne-Camilly taken (later handed to 1 C Scot R) | formed | Stacey p. 105 |
| 01:00 (7 Jun) | -0.4700, 49.2700 | Fontaine-Henry–Le Fresne-Camilly | formed | Stacey p. 111; Ellis p. 209 |

**1st Canadian Scottish**

| time | [lon, lat] | place | state | source |
|---|---|---|---|---|
| 07:50 | -0.4920, 49.3380 | C Coy lands on the right, slight opposition; the Vaux casemate is "no more" | engaged | Stacey p. 104 |
| 08:30 | -0.4800, 49.3380 | main body (3 coys) approaches Mike; mortar fire, held by a mined exit | engaged | Stacey p. 106 |
| 09:30 | -0.4920, 49.3354 | starts across the grainfields | moving | Stacey p. 106 |
| 12:00 | -0.5100, 49.3136 | Sainte-Croix, snipers | engaged | Stacey p. 106 |
| 16:00 | -0.5117, 49.2931 | Colombiers-sur-Seulles, through the R Wpg Rif | moving | Stacey p. 106 |
| 20:30 | -0.5029, 49.2755 | dug in at Pierrepont, patrols toward Cainet and Le Fresne-Camilly | formed | Stacey p. 106 (7th Brigade log 20:33) |
| 01:00 (7 Jun) | -0.5029, 49.2755 | Pierrepont | formed | |

**Queen's Own Rifles** (Nan White)

| time | [lon, lat] | place | state | source |
|---|---|---|---|---|
| 08:05–08:12 | -0.4200, 49.3365 | touchdown about 200 yards east of the intended point; B Coy in front of WN28: "65 casualties" in minutes | engaged | Stacey p. 108; WP en Juno (08:12) |
| 08:20 | -0.4224, 49.3360 | Herbert, Tessier and Chicoski take the pillbox; the 50 mm guns fall after ~15 min | engaged | Stacey p. 108 |
| 09:00 | -0.4219, 49.3322 | reserve coys through to the south edge of Bernières | formed | Stacey p. 108 |
| 14:00 | -0.4219, 49.3290 | held at the edge of Bernières by fire from Bény | engaged | WP en Juno |
| 17:30 | -0.3969, 49.2664 | Anguerny entered | engaged | WP en Juno; Stacey p. 108 |
| 22:00 | -0.3919, 49.2514 | near Anisy; skirmishes until about midnight | engaged | Ellis p. 208 |
| 01:00 (7 Jun) | -0.3950, 49.2600 | Anguerny–Anisy | formed | Stacey p. 111 (8th Brigade at Colomby–Anguerny) |

**North Shore Regiment** (Nan Red)

| time | [lon, lat] | place | state | source |
|---|---|---|---|---|
| 08:10 | -0.3930, 49.3330 | touchdown (08:05 by the OC of B Coy); B Coy at WN27, A Coy west of it | engaged | Stacey p. 107 |
| 08:30 | -0.3886, 49.3292 | C and D Coys land; D secures the south end of Saint-Aubin | engaged | Stacey p. 109 |
| 11:15 | -0.3910, 49.3325 | WN27 "cleared" (sniping until about 18:00) | engaged | Stacey p. 108 |
| 12:00 | -0.4087, 49.3061 | C Coy (and the battalion) at the edge of Tailleville | engaged | Stacey p. 109; Ellis p. 208 |
| 20:10 | -0.4087, 49.3061 | Tailleville cleared, 60+ PW (Div log) | formed | Stacey p. 109 |
| 01:00 (7 Jun) | -0.4087, 49.3061 | Tailleville (one company at Saint-Aubin) | formed | [inferred] |

**Régiment de la Chaudière** (reserve, Nan White)

| time | [lon, lat] | place | state | source |
|---|---|---|---|---|
| 08:30 | -0.4220, 49.3365 | lands at Bernières: A Coy's LCAs (Prince David) founder, men swim; held at the sea wall | engaged | Stacey p. 109 |
| 10:00 | -0.4219, 49.3290 | assembly in the wood on the south edge of Bernières | formed | Stacey p. 109; Ellis p. 208 |
| 12:00–13:56 | -0.4219, 49.3290 | still in assembly | formed | Stacey p. 109 (13:56 report) |
| 14:30 | -0.4339, 49.2900 | Bény-sur-Mer taken, 50 PW; the battery taken | engaged | Ellis p. 208; Stacey p. 109 (log 15:35 "ALEPPO") |
| 17:15 | -0.4235, 49.2797 | Basly | moving | Ellis p. 208 |
| 18:00 | -0.4117, 49.2650 | Colomby-sur-Thaon seized | formed | Ellis p. 208 |
| 01:00 (7 Jun) | -0.4117, 49.2650 | Colomby-sur-Thaon | formed | Stacey p. 111 |

There is a conflict over Bény. Ellis says it was taken "by half past two". Stacey says
"mid-afternoon" and quotes an unanswered brigade signal of 15:35. **Draw 14:30–15:30.**

**9th Brigade** (lands only at Nan White, from 11:40)

| unit | time | [lon, lat] | place | state | source |
|---|---|---|---|---|---|
| 9 Bde all | 10:50 | -0.4220, 49.3800 | ordered to land, circling offshore | moving | Stacey p. 110 |
| 9 Bde all | 11:40 | -0.4220, 49.3365 | landing; 12:05 "Beaches crowded, standing off" | moving | Stacey p. 110 |
| 9 Bde all | 12:20 | -0.4219, 49.3300 | brigade commander ashore; halted on the outskirts of Bernières | formed | Stacey p. 110 |
| NNSH + Sherb | 16:05 | -0.4300, 49.3100 | moving toward Bény | moving | Stacey p. 111 |
| NNSH + Sherb | 18:20 | -0.4339, 49.2900 | advanced guard leaves the Bény assembly area (3 coys on the tanks) | moving | Stacey p. 111 (Ellis: about 18:30) |
| NNSH + Sherb | 20:30 | -0.4117, 49.2650 | opposition at Colomby-sur-Thaon (A Coy) | engaged | Stacey p. 111 |
| NNSH + Sherb | 21:30 | -0.4094, 49.2403 | Villons-les-Buissons: resistance; ordered to dig in | engaged | Stacey p. 111 |
| NNSH + Sherb | 22:30 | -0.4000, 49.2450 | "fortress" at the Anisy–Villons road crossing the Courseulles–Caen road | formed | Stacey p. 111; Ellis p. 209 |
| NNSH + Sherb | 01:00 (7 Jun) | -0.4000, 49.2450 | same | formed | |
| HLI of C, SDG | 16:30 | -0.4250, 49.3200 | moving up behind | moving | Stacey p. 111 |
| HLI of C, SDG | 19:00 | -0.4339, 49.2950 | Bény assembly area, for the night | formed | Stacey p. 111; Ellis p. 208 ("not all there till after seven o'clock") |

**1st Hussars** (6th Armoured Regiment)

| time | [lon, lat] | place | state | source |
|---|---|---|---|---|
| 07:30 | -0.4600, 49.3600 | B Sqn launched about 4,000 yards out; A Sqn at about 1,500 yards | moving | Stacey p. 103 |
| 07:58 | -0.4560, 49.3372 | B Sqn: 14 tanks on Nan Green, ahead of the infantry | engaged | Stacey p. 103 |
| 07:55 | -0.4750, 49.3378 | A Sqn: 7 of the 10 launched reach Mike, 6 min after the infantry (5 more landed dry) | engaged | Stacey p. 103 |
| 13:00 | -0.5100, 49.3136 | with the R Wpg Rif at Sainte-Croix | engaged | Stacey p. 104 |
| 18:30 | -0.4553, 49.2769 | with the Reginas at Fontaine-Henry | engaged | Ellis p. 207 |
| 22:00 | -0.5029, 49.2755 | whole regiment harbours at Pierrepont | formed | Stacey p. 111 |

7 DD tanks were lost on the run-in [Stacey p. 103].

**1st Hussars, McCormick's troop**

| time | [lon, lat] | place | state | source |
|---|---|---|---|---|
| 17:00 | -0.5394, 49.2844 | through Creully with the R Wpg Rif | moving | Stacey p. 112 |
| 18:00 | -0.4837, 49.2492 | through Camilly | moving | Stacey p. 112 |
| 18:45 | -0.5183, 49.2250 | north edge of Secqueville-en-Bessin; shoots up a scout car | engaged | Stacey p. 112 |
| 19:15 | -0.5139, 49.2114 | Bretteville-l'Orgueilleuse, Caen–Bayeux railway | moving | Ellis p. 209; Harrison p. 331 |
| 20:45 | -0.4837, 49.2492 | back at Camilly ("about an hour and a half later") | formed | Ellis p. 209; WP en Juno |

The sources disagree on this troop:
- **Stacey** (from McCormick's own 1956 letter) says one troop of C Squadron reached "the north edge
  of Secqueville-en-Bessin".
- **Ellis** says "two troops … went through Bretteville l'Orgueilleuse and almost to Carpiquet".
- **WP en Juno** says three tanks reached the railway.

Harrison mentions "armored patrols as far as Bretteville l'Orgueilleuse". The times are mine: no
source gives a clock time beyond "earlier in the evening" [inferred]. **Draw** three tanks to the
railway at Bretteville (Ellis/Harrison), with Stacey's Secqueville as the point where it was certain
they had been. Note the conflict in the moment text.

**Fort Garry Horse** (10th Armoured Regiment)

| time | [lon, lat] | place | state | source |
|---|---|---|---|---|
| 08:10 | -0.4100, 49.3360 | DD tanks waded in behind the infantry (B Sqn with the QOR, C Sqn with the N Shore) | engaged | Stacey p. 107 (Otway-Ruthven) |
| 12:00 | -0.4219, 49.3290 | A Sqn with the Chaudières | moving | Ellis p. 208 |
| 14:30 | -0.4339, 49.2900 | Bény | engaged | Ellis p. 208 |
| 17:15 | -0.4235, 49.2797 | Basly, Colomby | engaged | Ellis p. 208 |
| 22:00 | -0.4300, 49.2850 | harbour, Bény–Basly | formed | Stacey p. 111 |

**Sherbrooke Fusiliers:** with the NNSH above, from 16:05.

**No. 48 (RM) Commando**

| time | [lon, lat] | place | state | source |
|---|---|---|---|---|
| 08:43 (Stacey) / about 09:00 (Ellis) | -0.3880, 49.3325 | lands "opposite and immediately east of the St. Aubin strongpoint", from wooden LCI(S); 2 craft mined, 1 hit; "little more than two hundred (about half their strength)" start east | engaged | Stacey p. 114; Ellis p. 183 |
| 11:00 | -0.3800, 49.3280 | toward Langrune | moving | Ellis p. 183 |
| 14:00 | -0.3717, 49.3250 | attacks WN26 Langrune, with one troop of Centaurs | engaged | Stacey p. 110; WP en Juno |
| 21:30 | -0.3717, 49.3240 | attack called off at nightfall | formed | WP en Juno |
| 01:00 (7 Jun) | -0.3740, 49.3240 | west edge of Langrune | formed | |

**The gap to Sword at nightfall:** "About two and a half miles still separated the Canadians and the
British 3rd Division" [modern: Ellis p. 208]. Stacey p. 115 says "the way was quite open to the coast
around Luc-sur-Mer". Feuchtinger claimed his tanks reached the sea at Lion; Harrison p. 331 says one battalion
reached Cresserons and sent elements to the coast.

**3rd Canadian Division HQ**

| time | [lon, lat] | place | state | source |
|---|---|---|---|---|
| 05:58–11:45 | -0.4400, 49.4550 | Hilary at anchor | formed | Stacey pp. 97, 111 |
| 12:30 | -0.4219, 49.3310 | "small orchard at Bernières" | formed | Stacey p. 111 |
| 14:35 | same | Keller's conference with 8 Bde, 9 Bde and 2 Cdn Armd Bde | formed | Stacey p. 111 |
| 21:15 | same | orders for the night sent by liaison officer | formed | Stacey p. 111 |

**Artillery ashore:**
- 12th Fd Regt in action on the beach at about 09:00, then between Sainte-Croix and Banville by the
  late afternoon [modern: Stacey p. 106].
- 19th Fd first gun in action at 09:20; 14th Fd had 18 guns near Bernières by 11:30 [modern:
  Stacey p. 109].
- The Inns of Court armoured cars got off the beach about noon and crossed the Seulles at 15:00
  [modern: Stacey p. 112].
- Three battalions of the 51st Division landed over Mike Red in the evening and assembled at
  Banville [modern: Stacey p. 118].

## 8. People

Each person has these lines:
- **Ride**: the unit to ride with, or "own track".
- **Where**: where they were hour by hour.
- **Fate**: what became of them.

**Maj.-Gen. D. A. H. Graham** (GOC 50th Division)
- **Ride:** in Bulolo [inferred], then ashore; ride with gb-50-hq.
- **Where:** time of landing not found. His battle HQ ashore is on Ellis's facing map (p. 212).
- **Note:** Harrison p. 331 has him decide in the evening to halt north and northeast of Bayeux and
  resume at daylight.

**Lt.-Gen. G. C. Bucknall** (XXX Corps)
- **Ride:** Bulolo. Went ashore during the day to visit the division; XXX Corps HQ stayed in Bulolo
  overnight [modern: Ellis p. 212].

**Lt.-Gen. J. T. Crocker** (I Corps, also over Sword)
- **Ride:** Hilary from 19:25 on 5 June [modern: Stacey p. 91]. Went ashore during the day; HQ back
  in Hilary at night [modern: Ellis p. 212].

**Maj.-Gen. R. F. L. Keller** (3rd Canadian Division)
- **Ride:** Hilary until 11:45, then ca-3div-hq at Bernières [modern: Stacey p. 111].
- **His own words** about the run-in fire: the destroyers' fire was "accurate and sustained"; the SP
  guns "put on the best shoot that they ever did" [attested: Keller's comments, 21 Jun 44, quoted in
  Stacey pp. 97–98].

**Brig. H. W. Foster** (7th Canadian Brigade)
- **Ride:** behind the R Wpg Rif, then at Creully–Pierrepont [inferred]. No times found.

**Brig. K. G. Blackader** (8th Canadian Brigade)
- **Ride:** Bernières from the morning [inferred]; at Keller's 14:35 conference [modern: Stacey
  p. 111].

**Brig. D. G. Cunningham** (9th Canadian Brigade)
- **Ride:** landed at Bernières, 12:20 signal [modern: Stacey p. 110]; at the 14:35 conference; then
  Bény.

**CSM Stanley Hollis** (D Company, 6th Green Howards; the only VC of D-Day)
- **Ride:** gb-6-gh.
- **About 08:30:** the pillboxes on the way to the Mont Fleury battery. He rushed the first under
  fire, "killing two Germans and taking the remainder prisoner", then cleared a trench.
  "He undoubtedly saved his Company from being fired on heavily from the rear and enabled them to
  open the main beach exit" [attested: VC citation, London Gazette 1944, via WP].
- **Afternoon, Crépon:** a field gun and Spandaus. He was grazed in the right cheek by a sniper, then
  went forward alone with a Bren to cover the escape of two of his men [attested: citation].
  Major Lofthouse was his company commander [modern: WP Hollis]; Ellis p. 176n calls him
  "Sergeant-Major S. E. Hollis".
- **Fate:** slightly wounded (grazed), not evacuated.

**Lt.-Col. C. F. Phillips** (47 RM Commando)
- **Ride:** own track until 14:00, then with gb-47-cdo.
- **Where:** separated in the landing at about 09:50; rejoined at 14:00 on the Meuvaines–Le
  Carrefour road. Maj. P. M. Donnell commanded in his absence [modern: WP en Gold]. Point 72 at
  22:30.

**Lt.-Col. J. L. Moulton** (48 RM Commando)
- **Ride:** gb-48-cdo. His name is in WP en 48 Cdo only; no D-Day detail found.
- **Note:** Brigadier B. W. Leicester's 4th SS Brigade HQ craft (three LCI(S)) were mined [modern:
  Ellis p. 183; Stacey p. 77].

**Oberstleutnant Meyer** (GR 915, Kampfgruppe Meyer)
- **Ride:** kg-meyer.
- **Fate:** **killed** near Bazenville, between about 17:00 and 18:30 [modern: Harrison p. 331; Ellis
  p. 210]. Pin him to [-0.5850, 49.3036] at 17:30, marked uncertain [inferred].
- **Name:** first name uncertain (Karl or Ernst).

**Generalleutnant Wilhelm Richter** (716th Infantry Division)
- **Ride:** own track, fixed at Caen [-0.3700, 49.1830] (centre of Caen [inferred]). Off the
  frame's beach area but inside the frame.
- **Note:** his later comment on the Allies' "hesitant and careful attitude" [attested, postwar: MS
  B-621, quoted in Stacey p. 119].

**Generalleutnant Dietrich Kraiss** (352nd Division)
- **Ride:** own track. His HQ was at Littry, west of Bayeux, outside the area [modern: general
  knowledge, unchecked].
- **Where:** recalled KG Meyer in the morning; split off II./915 at 11:00; issued his 22:33 order.

**Commodore C. E. Douglas-Pennant** (Force G): Bulolo. **Commodore G. N. Oliver** (Force J): Hilary.
His reports are the main naval source quoted by Stacey.

**Lt.-Col. H. D. Nelson Smith** (1st Hampshires)
- **Ride:** gb-1-hamps.
- **Fate:** wounded near les Roquettes about 07:45 [modern: Ellis p. 174 ("their commanding officer …
  became casualties"); WP en Gold names him]. His second-in-command was "killed soon after taking
  charge" (Ellis p. 175). Maj. Warren then commanded.

**Lt. W. F. McCormick** (1st Hussars): ca-1h-mccormick. "Punctiliously saluted by a German soldier"
[modern: Stacey p. 112, from McCormick's letter of 1956].

**Lt. W. G. Herbert, L/Cpl René Tessier, Rfn William Chicoski** (B Coy QOR)
- **Ride:** ca-qor.
- **Where:** about 08:20, the Bernières pillbox, taken "with grenades and Sten gun fire" [modern:
  Stacey p. 108; recommendations for the MC and MM].

**Capt. P. E. Gower** (B Coy R Wpg Rif): WN31; MC [modern: Stacey p. 104].

## 9. Candidate moments

1. **05:37–08:45: Longues against Bulolo.**
   - At 05:37 (Ellis says 05:30) Ajax opens on the Longues battery. Before 06:00 its four 15 cm
     guns answer, at the headquarters ship Bulolo in Gold's lowering position. Silenced at 06:20,
     they fire again and push Bulolo seaward. Ajax and Argonaut take 179 shells and until about
     08:45 to stop the battery, two guns knocked out through their embrasures. In the afternoon the
     last gun turns on Omaha, where Georges Leygues and Montcalm answer it.
   - Sources: Ellis p. 163; Stacey p. 95; WP en Longues.
   - **Look:** the Longues battery [-0.6930, 49.3425], Bulolo at [-0.56, 49.46], Ajax off Longues.
2. **07:25–08:00: Gold, the wrong beach at Le Hamel.**
   - The 1st Hampshires are carried east to les Roquettes. Their DD tanks are still at sea, and only
     five of ten Centaurs land, four of them soon hit. The Le Hamel casemate, walled to seaward and
     left out of the run-in shoot, sweeps Jig in enfilade. The CO, the naval FOO and a battery
     commander are hit within minutes.
   - A mile east, on King, the 69th Brigade lands punctually. A Westminster Dragoons flail silences
     the La Rivière 88.
   - Sources: Ellis pp. 174–176; Stacey p. 100.
   - **Look:** Jig and King [-0.5500, 49.3440], about 6 km across.
3. **07:49–08:20: Juno, late tide, mined obstacles.**
   - Held back ten minutes by the sea, the Canadian assault craft beach among the obstacles instead
     of short of them. The R Wpg Rif land at 07:49 under fire from 700 yards. At Bernières B Company
     of the Queen's Own touches down 200 yards too far east, in front of WN28: 65 casualties in
     minutes, until Herbert, Tessier and Chicoski rush the pillbox. A quarter of Force J's LCAs are
     lost or damaged, mostly as they back off the mined stakes.
   - Sources: Stacey pp. 100–108; Ellis pp. 179–182.
   - **Look:** Mike–Nan [-0.4350, 49.3370], about 7 km across.
4. **About 08:30: Hollis at Mont Fleury.**
   - Behind King Green, CSM Hollis rushes a pillbox that had been by-passed and is firing into his
     company's rear. He clears a trench and opens the main beach exit. Mont Fleury's four 12.2 cm
     guns, hit twelve times by Orion, never fired. In the afternoon at Crépon he goes back alone,
     under fire, for two of his men. His is the only VC of the day.
   - Sources: VC citation via WP; Ellis p. 176.
   - **Look:** [-0.5200, 49.3390], 2 km.
5. **About 16:00–16:30: Le Hamel falls.**
   - After nine hours, an AVRE of the 82nd Assault Squadron fires a petard into the sanatorium and
     then into the back of the 75 mm casemate. The Hampshires clear Le Hamel house by house, then
     WN38 and the Arromanches radar; Arromanches itself is cleared by 21:00. Stacey's naval sources
     call it the strongpoint that showed what the drenching fire was worth: the only one that got
     none.
   - Sources: Stacey p. 100; Ellis pp. 174, 209; WP en Gold.
   - **Look:** Le Hamel to Arromanches [-0.6050, 49.3400], 4 km.
6. **About 17:00–18:30: Kampfgruppe Meyer at Bazenville.**
   - Sent toward Carentan at 04:00 and called back across twenty miles, the 352nd Division's
     reserve reaches Villiers-le-Sec and Bazenville to find the British already there. It makes no
     concerted attack. The assault guns knock out four tanks near Brécy and Orion's shells scatter
     the armour. Meyer is killed near Bazenville; about ninety men get away.
   - Sources: Harrison pp. 320, 330–331; Ellis pp. 210–211.
   - **Look:** Crépon–Brécy [-0.5650, 49.2900], 5 km.
7. **About 18:30–20:30: three Shermans to the railway.**
   - Lt. McCormick's troop of the 1st Hussars goes on past Creully and Camilly and reaches
     Secqueville, and by Ellis's account the railway at Bretteville-l'Orgueilleuse on the
     Bayeux–Caen line. That was the final objective, "OAK". A German soldier salutes him. Finding
     no one behind them, the tanks turn back to Camilly. They were probably the deepest of any
     seaborne Allied force that day.
   - Sources: Stacey p. 112; Ellis p. 209.
   - **Look:** Camilly to Bretteville [-0.5000, 49.2300], 6 km.
8. **21:15–00:00: the line at nightfall.**
   - Keller orders his brigades to hold where they stand, on ELM. The 7th Brigade is at Creully,
     Pierrepont and Le Fresne-Camilly, and the 8th at Colomby and Anguerny. The 9th's advanced guard
     "forms a fortress" at Villons-les-Buissons, about 5 km from Caen.
   - The 50th Division stops short of Bayeux, at Vaux-sur-Aure, Saint-Sulpice and Sommervieu–Esquay,
     with 47 Commando on Point 72 above Port-en-Bessin. Langrune still holds; 2½ miles separate Juno
     from Sword.
   - Sources: Stacey pp. 111, 114; Ellis pp. 208–212.
   - **Look:** the whole of Gold and Juno [-0.5500, 49.2900], 30 km.
