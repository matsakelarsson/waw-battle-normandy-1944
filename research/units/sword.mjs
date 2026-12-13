// Sword: the 3rd British Division, the commandos, the 6th Airborne Division, Force S and the Germans
// facing them, 5 June 23:00 - 7 June 01:00. From research/notes/sword.md (sources there; abbreviations:
// WD = war diary, KJ = Kilvert-Jones "Sword Beach" 2001, BS 39 = Admiralty Battle Summary 39, 1947).
import { U, P, M, T, near } from './lib.mjs';

const BN_LINE = { frontage_m: 400, depth_m: 150 };
const BN_COL = { frontage_m: 100, depth_m: 600 };
const COY = { frontage_m: 150, depth_m: 60 };
const BDE = { frontage_m: 1200, depth_m: 600 };
const WAVES = { frontage_m: 400, depth_m: 600 };
const LOWER = [-0.3000, 49.4100]; // Force S lowering position, 7-8 miles off Queen (BS 39 p. 87 n. 1); place an estimate
const LA_BRECHE = [-0.3010, 49.2980]; // the sand at La Brèche d'Hermanville, Queen Red's west end

// Sector labels at the middle of each sector, on the sand (sector limits: en Wikipedia "Sword Beach";
// the White/Red/Roger lines are estimates, notes § 2.1).
export const sectors = [
  ['Oboe', [-0.3720, 49.3264]],
  ['Peter', [-0.3360, 49.3119]],
  ['Queen White', [-0.3093, 49.3005]],
  ['Queen Red', [-0.2953, 49.2967]],
  ['Roger', [-0.2740, 49.2920]],
];

// Strongpoints, batteries and the bridges' defences: drawn as features.
export const posts = [
  ['sw-post-benouville-bridge', 'Bénouville bridge defences', [-0.2738, 49.2426], 'Pillboxes, trenches and a gun pit at the canal bridge; guard of about 50 of the 736th Grenadiers, overrun by Howard\'s glider troops at 00:16-00:30.', 'OBLI WD Appx A; Div HQ WD 00:20'],
  ['sw-post-cod', 'Cod (WN 20), La Brèche', [-0.3025, 49.2978], '10./736 with 50 mm and 75 mm guns and mortars. It swept the beach for nearly three hours and fell soon after 10:00 to the S Lancs and E Yorks.', 'Ellis pp. 186; KJ pp. 66, 100'],
  ['sw-post-wn18', 'Colleville-Plage (WN 18)', [-0.2810, 49.2929], 'Beach strongpoint at Colleville-Plage, in Roger sector (OSM R612 bunker).', 'OSM; KJ p. 66'],
  ['sw-post-morris', 'Morris (WN 16), Colleville battery', [-0.3070, 49.2727], 'Four 100 mm guns in R669 casemates; 67 men came out with their hands up as the 1st Suffolks attacked, about noon.', 'Ellis p. 201; KJ'],
  ['sw-post-hillman', 'Hillman (WN 17), HQ 736th Grenadier Regiment', [-0.3097, 49.2658], 'Oberst Krug\'s command post, about 400 × 600 yards of wire, mines and concrete. Taken by the 1st Suffolks about 20:15; Krug surrendered from his bunker at 06:45 on 7 June.', 'Ellis p. 202; KJ pp. 145-146'],
  ['sw-post-daimler', 'Daimler (WN 12), 4./1716', [-0.2692, 49.2725], 'Four 155 mm guns by the water tower south of Ouistreham (the R669 casemates mapped in OSM); taken by the 2nd East Yorks in the evening.', 'KJ pp. 66, 77; Ellis pp. 203, 206'],
  ['sw-post-riva-bella', 'Riva-Bella battery (1./1260)', [-0.2520, 49.2888], 'Six 155 mm gun pits, the guns already withdrawn inland; stormed by No. 4 Commando about midday. The fire-control tower (Grand Bunker) stands at [-0.2524, 49.2875].', 'Ellis p. 202; KJ p. 66; 4 Cdo WD'],
  ['sw-post-casino', 'Casino strongpoint, Riva-Bella', [-0.2623, 49.2906], 'Fortified casino area west of the battery, overrun by Kieffer\'s French troops. Placed at the Kieffer memorial (an estimate of the 1944 casino site).', '4 Cdo WD; OSM'],
  ['sw-post-ouistreham-lock', 'Ouistreham lock', [-0.2486, 49.2794], 'Canal lock and bridge; 79th Assault Squadron RE took 60 prisoners and three anti-tank guns here; the eastern span had been blown.', 'Ellis p. 202'],
  ['sw-post-merville', 'Merville battery (1./AR 1716)', [-0.1968, 49.2698], 'Four casemated guns (Czech 100 mm howitzers; "75 mm" to the attackers). Stormed by about 150 of the 9th Para Battalion; success signal 04:45.', 'Otway report; 9 Para WD; en Wikipedia'],
  ['sw-post-varaville', 'Varaville pillbox', [-0.1677, 49.2526], 'Pillbox with a 75 mm gun in the château grounds, held by a "Russian platoon"; surrendered to C Coy 1st Canadian Para about 10:30 (42 prisoners).', '1 Cdn Para narrative; MS B-403'],
  ['sw-post-sallenelles-spit', 'Strongpoint on the spit, Sallenelles', [-0.2224, 49.2667], 'Strongpoint at grid 135773 which 45 Commando bypassed on its way to Merville.', '45 Cdo WD; place from the grid reference'],
];

export const units = [
  // ---------------- 6th Airborne Division ----------------
  U('sw-obli-d-canal', 'gb', 'D Company, 2nd Ox and Bucks (canal bridge)', 'D/2 OBLI', 'airborne', 'company', 105, 'sw-howard', [
    [T('6 00:16'), [-0.2738, 49.2419], 'engaged', 'Three Horsa gliders crash-land beside the canal bridge, the first within 20 yards; Brotheridge\'s platoon storms across (OBLI WD Appx A; time per en Wikipedia "Operation Deadstick").', COY],
    [T('6 00:30'), [-0.2745, 49.2424], 'formed', 'Both bridges taken intact "within 15 mins of landing"; the charges were never laid (OBLI WD Appx A; Div HQ WD).'],
    [T('6 01:20'), [-0.2733, 49.2433], 'engaged', 'Tanks come at the bridge from the west; a PIAT knocks out the first (OBLI WD Appx A).'],
    [T('6 02:00'), [-0.2733, 49.2433], 'moving', null],
    [T('6 02:10'), [-0.2690, 49.2402], 'formed', 'Under Pine-Coffin\'s command, pulled back to hold the river bridge and the ground between the bridges (Pine-Coffin report).'],
    [T('7 01:00'), [-0.2690, 49.2402], 'formed', 'Still holding the bridges (OBLI WD Appx A).'],
  ]),
  U('sw-obli-d-river', 'gb', 'Two platoons, 2nd Ox and Bucks (river bridge)', 'D/2 OBLI', 'airborne', 'company', 60, null, [
    [T('6 00:17'), [-0.2665, 49.2412], 'engaged', 'Two of the three gliders arrive at the river bridge (Lts Fox and Sweeney); "little opposition" (OBLI WD Appx A). Landing place an estimate.', COY],
    [T('6 00:30'), [-0.2668, 49.2403], 'formed', 'River bridge held intact (OBLI WD Appx A).'],
    [T('7 01:00'), [-0.2668, 49.2403], 'formed', null],
  ]),
  U('sw-5-para-bde-hq', 'gb', '5th Parachute Brigade HQ', '5 Para Bde', 'headquarters', 'brigade', 150, 'sw-poett', [
    [T('6 00:20'), [-0.2539, 49.2376], 'formed', 'Poett\'s command post drops on DZ N with the pathfinders (5 Para Bde WD "0015"; en Wikipedia "0019").', COY],
    [T('6 01:45'), [-0.2539, 49.2376], 'moving', 'Bde HQ, dropped mostly east of the DZ at 01:00, gathers (5 Para Bde WD).'],
    [T('6 02:15'), [-0.2572, 49.2395], 'formed', 'HQ opens at the RV, north end of wood 112745 (5 Para Bde WD).'],
    [T('6 05:15'), [-0.2572, 49.2395], 'moving', null],
    [T('6 05:30'), [-0.2655, 49.2356], 'formed', 'Moves to the farm at 106741 (5 Para Bde WD).'],
    [T('7 01:00'), [-0.2655, 49.2356], 'formed', null],
  ]),
  U('sw-7-para', 'gb', '7th (Light Infantry) Parachute Battalion', '7 Para', 'airborne', 'battalion', 300, 'sw-pine-coffin', [
    [T('6 00:50'), [-0.2539, 49.2376], 'formed', 'Drops on DZ N, scattered; 170 men miss the RV (7 Para WD; Pine-Coffin report).', BN_LINE],
    [T('6 00:55'), [-0.2539, 49.2376], 'moving', 'Men make for the RV under MG fire across the DZ (Pine-Coffin report).'],
    [T('6 01:10'), [-0.2572, 49.2418], 'formed', 'Gathering at the RV, north end of wood 112745 (Pine-Coffin report).'],
    [T('6 01:30'), [-0.2572, 49.2418], 'moving', 'Sets off from the RV with about half the riflemen, no mortars, MMGs or wireless (Pine-Coffin report).', BN_COL],
    [T('6 01:40'), [-0.2741, 49.2424], 'moving', 'Crosses the canal bridge (Pine-Coffin report).'],
    [T('6 02:10'), [-0.2768, 49.2398], 'engaged', 'Bn HQ by the small wood 097748; B Coy in Le Port, A Coy to the south end of Bénouville (Pine-Coffin report).', { ...BN_LINE, facing: 270, strength: 300 }],
    [T('6 11:00'), [-0.2768, 49.2398], 'engaged', 'Stragglers bring it to about 400; attacks from the north-west and south by the 736th and 192nd with light tanks and SP guns (5 Para Bde WD); eight attacks in the day (Pine-Coffin report).', { strength: 400 }],
    [T('6 13:25'), [-0.2768, 49.2398], 'engaged', 'No. 6 Commando works round Le Port into Bn HQ (7 Para WD 13:25; Pine-Coffin report 13:30).'],
    [T('6 21:15'), [-0.2768, 49.2398], 'engaged', 'The 2nd Royal Warwicks arrive to take over (Pine-Coffin report).'],
    [T('7 00:15'), [-0.2768, 49.2398], 'moving', 'Relieved by the Warwicks (7 Para WD); losses 18 killed, 36 wounded (Pine-Coffin report).', BN_COL],
    [T('7 00:45'), [-0.2683, 49.2288], 'formed', 'In brigade reserve at 105734, Le Bas de Ranville (7 Para WD).'],
  ]),
  U('sw-7-para-a', 'gb', 'A Company, 7th Parachute Battalion', 'A/7 Para', 'airborne', 'company', 60, null, [
    [T('6 02:10'), [-0.2820, 49.2366], 'engaged', 'South end of Bénouville by the château; cut off and surrounded all day, it knocks out a Mk IV and an SP gun with Gammon bombs (Pine-Coffin report).', { ...COY, facing: 200 }],
    [T('6 19:00'), [-0.2820, 49.2366], 'engaged', 'A platoon of C Coy fights through to reinforce it and is itself surrounded (Pine-Coffin report).'],
    [T('6 23:40'), [-0.2820, 49.2366], 'formed', 'Relieved by the 2nd Royal Warwicks "nearly midnight" (Ellis p. 205).'],
    [T('7 00:30'), [-0.2820, 49.2366], 'moving', null],
    [T('7 01:00'), [-0.2741, 49.2424], 'moving', 'Crosses back over the canal (Pine-Coffin report).'],
  ]),
  U('sw-12-para', 'gb', '12th (Yorkshire) Parachute Battalion', '12 Para', 'airborne', 'battalion', 350, null, [
    [T('6 00:50'), [-0.2539, 49.2362], 'formed', 'Drops on DZ N; 4 officers and 100 men missing (12 Para WD).', BN_LINE],
    [T('6 03:30'), [-0.2539, 49.2362], 'moving', null],
    [T('6 04:00'), [-0.2647, 49.2294], 'formed', 'Occupies Le Bas de Ranville with about two companies; prisoners of the 736th (5 Para Bde WD).', { facing: 200 }],
    [T('6 11:45'), [-0.2647, 49.2294], 'moving', null],
    [T('6 12:00'), [-0.2646, 49.2267], 'engaged', 'High ground south of Le Bas de Ranville: attacked by the 125th Panzergrenadiers with SP guns; Capt Sim\'s party holds a hedgerow (12 Para WD; 5 Para Bde WD).', { facing: 200 }],
    [T('6 21:00'), [-0.2646, 49.2267], 'formed', 'Under the 6th Airlanding Brigade; A Coy forward to the crossroads 103727 (12 Para WD).'],
    [T('7 01:00'), [-0.2646, 49.2267], 'formed', null],
  ]),
  U('sw-13-para', 'gb', '13th (Lancashire) Parachute Battalion', '13 Para', 'airborne', 'battalion', 450, null, [
    [T('6 00:50'), [-0.2516, 49.2403], 'formed', 'Drops on DZ N; rallies on the hunting horn (13 Para WD).', BN_LINE],
    [T('6 02:30'), [-0.2516, 49.2403], 'moving', 'Leaves the RV; A Coy clears the landing zone of poles (13 Para WD).'],
    [T('6 03:00'), [-0.2546, 49.2289], 'formed', 'Ranville cleared; prisoners of 7./II/125 Panzergrenadiers (13 Para WD).'],
    [T('6 09:50'), [-0.2546, 49.2289], 'moving', null],
    [T('6 10:20'), [-0.2541, 49.2263], 'engaged', 'A Coy at Le Mariquet attacked by about 40 men and 3 SP guns; the anti-tank guns knock out three (13 Para WD).', { facing: 150 }],
    [T('6 17:10'), [-0.2541, 49.2263], 'engaged', 'Attacked again by about 50 of 3./I/125 (13 Para WD). Day\'s losses 1 killed, 25 wounded, 58 missing.'],
    [T('7 01:00'), [-0.2541, 49.2263], 'formed', null],
  ]),
  U('sw-6-abn-div-hq', 'gb', '6th Airborne Division HQ', '6 Abn Div', 'headquarters', 'division', 200, 'sw-gale', [
    [T('6 03:35'), [-0.2539, 49.2376], 'formed', 'Gale and his HQ land by glider on LZ N (Div HQ WD 03:35).', COY],
    [T('6 04:30'), [-0.2539, 49.2376], 'moving', null],
    [T('6 05:00'), [-0.2650, 49.2309], 'formed', 'HQ at Le Bas de Ranville (Div HQ WD sitrep 12:30; time of the move an estimate).'],
    [T('7 01:00'), [-0.2650, 49.2309], 'formed', null],
  ]),
  U('sw-4-atk-bty', 'gb', '4th Airlanding Anti-Tank Battery', '4 A/L A Tk', 'artillery', 'company', 100, null, [
    [T('6 03:30'), [-0.2539, 49.2385], 'formed', 'Lands on LZ N: 9 six-pounders and 2 seventeen-pounders (5 Para Bde WD).', COY],
    [T('6 04:00'), [-0.2539, 49.2385], 'moving', null],
    [T('6 04:30'), [-0.2570, 49.2269], 'formed', 'Guns in position round Ranville; at 10:33 they knock out three SP guns on 13 Para\'s front (13 Para WD). Position an estimate.', { facing: 170 }],
    [T('7 01:00'), [-0.2570, 49.2269], 'formed', null],
  ]),
  U('sw-3-para-bde-hq', 'gb', '3rd Parachute Brigade HQ', '3 Para Bde', 'headquarters', 'brigade', 40, 'sw-hill', [
    [T('6 00:56'), [-0.1764, 49.2497], 'formed', 'Drops on DZ V, sticks widely scattered (3 Bde WD).', COY],
    [T('6 06:00'), [-0.1764, 49.2497], 'moving', 'Sets off from the drop area (time an estimate).'],
    [T('6 07:00'), [-0.2000, 49.2350], 'moving', 'Parties make their way to Le Mesnil (1 Cdn Para narrative). Place an estimate.'],
    [T('6 09:00'), [-0.2247, 49.2233], 'formed', 'Opens at the Le Mesnil crossroads 141728: 9 officers and 12 men plus a defence platoon (3 Bde WD).'],
    [T('7 01:00'), [-0.2247, 49.2233], 'formed', null],
  ]),
  U('sw-9-para', 'gb', '9th Parachute Battalion', '9 Para', 'airborne', 'battalion', 150, 'sw-otway', [
    [T('6 00:50'), [-0.1764, 49.2497], 'formed', 'Drops "over an enormous area" around DZ V; one stick 30 miles east (9 Para WD; Otway report).', BN_LINE],
    [T('6 01:00'), [-0.1764, 49.2497], 'moving', 'Men make their way to the RV (Otway report).'],
    [T('6 02:35'), [-0.1874, 49.2642], 'formed', '110 at the RV; Otway waits a further 15 minutes (Otway report).', { strength: 110 }],
    [T('6 02:50'), [-0.1874, 49.2642], 'moving', '150 men; no mortars, sappers or 6-pdrs; sets off (Otway report). RV placed at the "Carrefour du 9ème Bataillon", an estimate.', { ...BN_COL, strength: 150 }],
    [T('6 04:15'), [-0.1950, 49.2680], 'engaged', 'At the firm base south of the battery; two gaps blown, four parties go for the casemates (9 Para WD; Otway report). Position an estimate.', { ...BN_LINE, facing: 330 }],
    [T('6 04:45'), [-0.1968, 49.2698], 'engaged', 'Battery taken; success signal fired. 80 men left of 150 (Otway report).', { strength: 80 }],
    [T('6 06:00'), [-0.1903, 49.2605], 'formed', 'Reorganises by Gonneville (9 Para WD).'],
    [T('6 07:30'), [-0.1903, 49.2605], 'moving', 'Sets off for Le Plein; Allied bombs fall either side of the column without loss (9 Para WD; Appx C).', BN_COL],
    [T('6 09:00'), [-0.2266, 49.2517], 'engaged', 'Fired on at the road junction 133757 at Hauger, held by "200 Russians" (Appx C).'],
    [T('6 09:30'), [-0.2335, 49.2463], 'engaged', 'Holds the Château d\'Amfreville at Le Plein; Lt Halliburton killed (9 Para WD).', BN_LINE],
    [T('7 01:00'), [-0.2335, 49.2463], 'formed', null],
  ]),
  U('sw-1-cdn-hq', 'ca', '1st Canadian Parachute Battalion (HQ and gathered men)', '1 Cdn Para', 'airborne', 'battalion', 200, null, [
    [T('6 01:00'), [-0.1805, 49.2497], 'formed', 'Drops round DZ V, widely scattered (1 Cdn Para narrative).', BN_LINE],
    [T('6 06:00'), [-0.1805, 49.2497], 'moving', 'Bn HQ and stragglers of several units set off for Le Mesnil (1 Cdn Para narrative). Time an estimate.', BN_COL],
    [T('6 11:00'), [-0.2219, 49.2236], 'formed', 'At the Le Mesnil crossroads and brickworks after clearing snipers in the orchards (1 Cdn Para narrative).', { ...BN_LINE, facing: 120 }],
    [T('7 01:00'), [-0.2219, 49.2236], 'formed', null],
  ]),
  U('sw-1-cdn-b', 'ca', 'B Company, 1st Canadian Parachute Battalion', 'B/1 Cdn', 'airborne', 'company', 60, null, [
    [T('6 01:00'), [-0.1560, 49.2250], 'formed', 'Two platoons drop into the marshes south and west of Robehomme (1 Cdn Para narrative). Place an estimate.', COY],
    [T('6 04:00'), [-0.1560, 49.2250], 'moving', 'Guided through the marsh and minefields by a Frenchwoman (1 Cdn Para narrative).'],
    [T('6 06:30'), [-0.1500, 49.2344], 'engaged', 'Blows the Robehomme bridge with the men\'s own explosives after waiting for the sappers (1 Cdn Para narrative).'],
    [T('6 07:30'), [-0.1548, 49.2313], 'formed', 'On Robehomme hill, an OP in the church spire (1 Cdn Para narrative).'],
    [T('7 01:00'), [-0.1548, 49.2313], 'formed', null],
  ]),
  U('sw-1-cdn-c', 'ca', 'C Company, 1st Canadian Parachute Battalion', 'C/1 Cdn', 'airborne', 'company', 60, null, [
    [T('6 00:30'), [-0.1745, 49.2484], 'formed', 'Drops on DZ V half an hour ahead of the battalion, scattered (1 Cdn Para narrative).', COY],
    [T('6 01:45'), [-0.1745, 49.2484], 'moving', null],
    [T('6 02:30'), [-0.1618, 49.2536], 'engaged', 'Covers the sappers who blow the Varaville bridge (1 Cdn Para narrative). Time an estimate.'],
    [T('6 03:00'), [-0.1677, 49.2526], 'engaged', 'Clears the château; the pillbox\'s 75 mm gun kills Lt Walker and others and mortally wounds Maj McLeod (1 Cdn Para narrative).'],
    [T('6 10:30'), [-0.1584, 49.2541], 'formed', 'The pillbox surrenders: 42 prisoners (1 Cdn Para narrative).'],
    [T('6 17:30'), [-0.1584, 49.2541], 'moving', 'Leaves for Le Mesnil after No. 6 Commando\'s cyclists arrive (1 Cdn Para narrative).', COY],
    [T('6 19:15'), [-0.2245, 49.2243], 'formed', 'At Le Mesnil (arrival time an estimate).'],
    [T('7 01:00'), [-0.2245, 49.2243], 'formed', null],
  ]),
  U('sw-8-para', 'gb', '8th Parachute Battalion', '8 Para', 'airborne', 'battalion', 140, null, [
    [T('6 00:50'), [-0.2518, 49.1914], 'formed', 'Drops on DZ K; many sticks land on DZ N instead. 30 men at the RV at 01:20 (8 Para WD).', BN_LINE],
    [T('6 03:30'), [-0.2518, 49.1914], 'formed', '11 officers and about 130 men; the CO wounded in the hand (8 Para WD).', { strength: 140 }],
    [T('6 04:00'), [-0.2518, 49.1914], 'moving', 'Moves off; PIATs left at the crossroads 146695 (8 Para WD).', BN_COL],
    [T('6 04:30'), [-0.2158, 49.1964], 'formed', 'At the track crossing 153700; patrols to Bures and Troarn (8 Para WD).', BN_LINE],
    [T('6 06:30'), [-0.2158, 49.1964], 'engaged', 'Its PIATs hit six 21st Panzer half-tracks on the Troarn road at 146695 (8 Para WD).', { strength: 200 }],
    [T('6 13:00'), [-0.2158, 49.1964], 'moving', 'Moves to the road junction 140704; C Coy rejoins with 55 men at 13:30 (8 Para WD).', BN_COL],
    [T('6 13:40'), [-0.2312, 49.2002], 'formed', 'South edge of the Bois de Bavent (8 Para WD; Ellis p. 206).', { ...BN_LINE, strength: 280 }],
    [T('7 01:00'), [-0.2312, 49.2002], 'formed', null],
  ]),
  U('sw-3-para-sqn', 'gb', 'Roseveare\'s party, 3rd Parachute Squadron RE', '3 Para Sqn', 'engineers', 'company', 40, null, [
    [T('6 04:50'), [-0.2312, 49.2002], 'moving', 'Maj Roseveare sets off to blow the Troarn bridge (8 Para WD).', COY],
    [T('6 05:30'), [-0.1821, 49.1819], 'engaged', 'Through Troarn to the bridge (8 Para WD: "thought that TROARN br. had also been blown"). Time an estimate.'],
    [T('6 05:50'), [-0.1700, 49.1840], 'engaged', 'The Dives bridge east of Troarn on the road to Saint-Samson blown. Bridge position an estimate, between Troarn and Saint-Samson.'],
    [T('6 07:30'), [-0.1680, 49.2006], 'formed', 'With Capt Juckes\'s party at the Bures bridges, blown at 09:15 (8 Para WD).'],
    [T('6 10:00'), [-0.1680, 49.2006], 'moving', null],
    [T('6 11:00'), [-0.2132, 49.1971], 'formed', 'Back with the 8th Para Battalion (8 Para WD 10:00-12:00).'],
    [T('7 01:00'), [-0.2132, 49.1971], 'formed', null],
  ]),
  U('sw-6-airldg-bde-hq', 'gb', '6th Airlanding Brigade HQ', '6 A/L Bde', 'headquarters', 'brigade', 150, null, [
    [T('6 21:00'), [-0.2513, 49.2434], 'formed', 'Lands with Operation Mallard on LZ N (Div HQ WD).', COY],
    [T('6 21:45'), [-0.2513, 49.2434], 'moving', null],
    [T('6 22:15'), [-0.2658, 49.2289], 'formed', 'HQ at 107734, Le Bas de Ranville (6 A/L Bde WD).'],
    [T('7 01:00'), [-0.2658, 49.2289], 'formed', null],
  ]),
  U('sw-1-rur', 'gb', '1st Battalion, Royal Ulster Rifles', '1 RUR', 'airborne', 'battalion', 800, null, [
    [T('6 21:00'), [-0.2547, 49.2434], 'formed', 'First glider touches down on LZ N, "6 mins before time"; one glider burns (1 RUR WD).', BN_LINE],
    [T('6 21:45'), [-0.2547, 49.2434], 'moving', null, BN_COL],
    [T('6 22:30'), [-0.2717, 49.2288], 'formed', 'Bn HQ at the farm 105734, Le Bas de Ranville; complete less one rifleman (1 RUR WD).', BN_LINE],
    [T('7 01:00'), [-0.2717, 49.2288], 'formed', null],
  ]),
  U('sw-2-obli', 'gb', '2nd Battalion, Oxfordshire and Buckinghamshire Light Infantry', '2 OBLI', 'airborne', 'battalion', 600, null, [
    [T('6 21:00'), [-0.2727, 49.2481], 'formed', 'Gliders land on LZ W north of Bénouville, many crash-landing; four loads incl. Bn HQ missing. Forms at the road junction 098754, Le Port (OBLI WD; Ellis p. 204). LZ W itself not placed.', BN_LINE],
    [T('6 22:15'), [-0.2727, 49.2481], 'moving', 'Sets off across the bridges (OBLI WD).', BN_COL],
    [T('6 23:00'), [-0.2611, 49.2385], 'formed', 'Concentration area 109744 (OBLI WD).'],
    [T('7 00:30'), [-0.2611, 49.2385], 'moving', 'To the Ranville château, passing the start point 110739 at 01:30 (OBLI WD).'],
    [T('7 01:00'), [-0.2610, 49.2337], 'moving', null],
  ]),
  U('sw-6-aarr', 'gb', '6th Airborne Armoured Reconnaissance Regiment', '6 AARR', 'cavalry', 'regiment', 200, null, [
    [T('6 21:00'), [-0.2513, 49.2443], 'formed', 'Tetrarch light tanks and jeeps land by glider on LZ N (Div HQ WD).', COY],
    [T('6 21:45'), [-0.2513, 49.2443], 'moving', null],
    [T('6 22:30'), [-0.2652, 49.2316], 'formed', 'Harbours at Le Bas de Ranville (an estimate).'],
    [T('7 01:00'), [-0.2652, 49.2316], 'formed', null],
  ]),

  // ---------------- Sword: 3rd British Division ----------------
  U('sw-1-slancs', 'gb', '1st Battalion, South Lancashire Regiment', '1 S Lan R', 'infantry', 'battalion', 800, null, [
    [T('6 05:50'), near(LOWER, -400, 0), 'moving', 'Assault craft leave the lowering position (BS 39 p. 89). Place and time an estimate.', WAVES],
    [T('6 07:30'), [-0.3108, 49.3012], 'engaged', 'Leading companies land on Queen White; A Coy turns west, C Coy east to Cod (Ellis p. 186; KJ p. 100).', { ...BN_LINE, facing: 180 }],
    [T('6 08:30'), [-0.3080, 49.2960], 'engaged', 'Clearing the houses behind the beach (Ellis p. 186). Place an estimate.'],
    [T('6 09:00'), [-0.3226, 49.2870], 'formed', 'Hermanville taken; losses 5 officers killed, 6 wounded, 96 men killed or wounded, the CO among the dead (Ellis p. 186).'],
    [T('7 01:00'), [-0.3226, 49.2870], 'formed', 'In Hermanville for the night; one company at Lion (Ellis pp. 202, 206).'],
  ]),
  U('sw-2-eyorks', 'gb', '2nd Battalion, East Yorkshire Regiment', '2 E Yorks', 'infantry', 'battalion', 800, null, [
    [T('6 05:50'), near(LOWER, 400, 0), 'moving', 'Assault craft leave the lowering position (BS 39 p. 89). Place and time an estimate.', WAVES],
    [T('6 07:30'), [-0.2940, 49.2957], 'engaged', 'Lands on Queen Red under heavy fire; HQ and the follow-up companies opposite Cod (BS 39 p. 104; KJ p. 100).', { ...BN_LINE, facing: 180 }],
    [T('6 10:15'), [-0.2976, 49.2943], 'engaged', 'Cod taken after nearly three hours; losses as heavy as the S Lancs\' (Ellis p. 186).'],
    [T('6 10:45'), [-0.2976, 49.2943], 'moving', 'Turns towards the south-west corner of Ouistreham (Ellis p. 186).', BN_COL],
    [T('6 13:00'), [-0.2800, 49.2800], 'moving', 'Place an estimate.'],
    [T('6 16:00'), [-0.2715, 49.2740], 'engaged', 'Closing with Daimler (Ellis p. 203).', BN_LINE],
    [T('6 19:00'), [-0.2692, 49.2725], 'formed', 'Daimler taken (Ellis p. 206; time an estimate).'],
    [T('6 23:00'), [-0.2692, 49.2725], 'moving', 'Ordered to concentrate near Hermanville (Ellis p. 206).', BN_COL],
    [T('7 01:00'), [-0.2850, 49.2820], 'moving', 'Place an estimate.'],
  ]),
  U('sw-1-suffolk', 'gb', '1st Battalion, Suffolk Regiment', '1 Suffolk', 'infantry', 'battalion', 800, null, [
    [T('6 06:30'), near(LOWER, -212, 212), 'moving', 'Reserve battalion of the 8th Brigade (KJ p. 77). Place and time an estimate.', WAVES],
    [T('6 08:30'), [-0.3025, 49.2950], 'moving', 'Lands at La Brèche, "a troublous experience" (Ellis p. 187; time an estimate).', BN_COL],
    [T('6 10:00'), [-0.2964, 49.2742], 'engaged', 'C Coy clears Colleville (KJ p. 131; Ellis p. 201).', BN_LINE],
    [T('6 11:30'), [-0.3050, 49.2745], 'engaged', 'Attacks Morris, whose 67 men surrender at once (Ellis p. 201).'],
    [T('6 12:00'), [-0.3070, 49.2727], 'formed', 'Morris taken "by midday" (KJ).'],
    [T('6 13:00'), [-0.3070, 49.2727], 'moving', null],
    [T('6 13:30'), [-0.3080, 49.2685], 'engaged', 'First attack on Hillman with a squadron of the 13th/18th Hussars takes the outer defences only (Ellis p. 202; time an estimate).', { facing: 200 }],
    [T('6 18:00'), [-0.3085, 49.2675], 'engaged', 'Second, full-scale attack "late in the afternoon" (Ellis p. 202).'],
    [T('6 20:15'), [-0.3097, 49.2658], 'formed', 'Hillman taken, about 50 prisoners; the day cost 7 killed, 25 wounded (Ellis p. 202; KJ pp. 145-146). Krug holds out in his bunker until 06:45 on 7 June.'],
    [T('6 21:00'), [-0.3097, 49.2658], 'moving', null],
    [T('6 22:00'), [-0.3097, 49.2658], 'formed', 'Dug in on and south of Hillman facing Caen; D Coy takes 50 prisoners at Beauvais farm (KJ p. 145).', { facing: 190 }],
    [T('7 01:00'), [-0.3097, 49.2658], 'formed', null],
  ]),
  U('sw-13-18h', 'gb', '13th/18th Royal Hussars (DD tanks)', '13/18 H', 'armour', 'regiment', 300, null, [
    [T('6 06:16'), [-0.3050, 49.3430], 'moving', 'A and B Squadrons\' DD tanks launched 5,000 yards out instead of 7,000: 34 of 40 (13/18 H account; BS 39 p. 102).', { frontage_m: 600, depth_m: 300 }],
    [T('6 07:23'), [-0.3040, 49.2991], 'engaged', '31 touch down and engage the beach defences; six lost in the surf, four soon after (13/18 H account; BS 39 p. 103; Ellis p. 184).', { frontage_m: 600, depth_m: 100, facing: 180 }],
    [T('6 08:45'), [-0.3040, 49.2991], 'moving', 'Off the beach through the exits by 09:00 (13/18 H WD).'],
    [T('6 09:30'), [-0.3185, 49.2850], 'formed', 'A Squadron in the orchards at the south edge of Hermanville; C Squadron with the Suffolks (13/18 H account; KJ).', { frontage_m: 400, depth_m: 300 }],
    [T('6 19:30'), [-0.3185, 49.2850], 'moving', 'Pulled back to the ridge after the German tank attack (KJ pp. 145, 152).'],
    [T('6 20:30'), [-0.3150, 49.2723], 'formed', 'Below the Périers ridge (KJ p. 152). Place an estimate.'],
    [T('7 01:00'), [-0.3150, 49.2723], 'formed', null],
  ]),
  U('sw-5-aslt-re', 'gb', '5th Assault Regiment RE and flails', '5 Aslt RE', 'engineers', 'regiment', 400, null, [
    [T('6 06:30'), [-0.3000, 49.3500], 'moving', 'LCTs with AVREs and flails run in (BS 39 p. 103). Place an estimate.', { frontage_m: 600, depth_m: 300 }],
    [T('6 07:26'), [-0.3010, 49.3012], 'engaged', 'Touches down a minute late; Lt-Col Cocks killed when a mortar bomb sets off the bangalores in LCT 947 (Ellis pp. 184-185; BS 39 p. 103).'],
    [T('6 09:06'), [-0.3010, 49.3012], 'formed', 'Two exits open on Queen White (BS 39 p. 104).'],
    [T('7 01:00'), [-0.3010, 49.3012], 'formed', null],
  ]),
  U('sw-41-cdo', 'gb', '41 (Royal Marine) Commando', '41 Cdo', 'infantry', 'battalion', 450, null, [
    [T('6 07:00'), near(LOWER, -350, 0), 'moving', 'In LCI(S) from the lowering position. Place and time an estimate.', WAVES],
    [T('6 08:45'), [-0.3060, 49.3008], 'engaged', 'Lands 300 yards east of its beach; about 25 men of X Troop lost and Maj Barclay killed (41 Cdo WD).', BN_COL],
    [T('6 09:40'), [-0.3060, 49.3008], 'moving', 'Moves into Lion (41 Cdo WD).'],
    [T('6 10:20'), [-0.3155, 49.3006], 'engaged', 'In Lion; held up by the strongpoint and about 100 Germans in the château; at 11:00 three AVREs knocked out by a 50 mm gun (41 Cdo WD).', { ...BN_LINE, facing: 270 }],
    [T('6 11:40'), [-0.3250, 49.3015], 'engaged', 'B Troop forward towards the château (41 Cdo WD). Place an estimate.'],
    [T('6 13:30'), [-0.3155, 49.3006], 'formed', 'Withdrawn to a defensive line after a counterattack by about 60 Germans; the strongpoint "remained untaken" (41 Cdo WD; Ellis p. 202).'],
    [T('7 01:00'), [-0.3155, 49.3006], 'formed', null],
  ]),
  U('sw-4-cdo', 'gb', 'No. 4 Commando', '4 Cdo', 'infantry', 'battalion', 320, null, [
    [T('6 06:30'), near(LOWER, 185, 77), 'moving', 'In LCAs from HMS Princess Astrid and SS Maid of Orleans (4 Cdo WD). Place and time an estimate.', WAVES],
    [T('6 08:20'), near(LA_BRECHE, 323, 134), 'engaged', 'First wave touches down at La Brèche; 40 casualties on landing, the CO wounded (4 Cdo WD). BS 39 has 07:50.', BN_COL],
    [T('6 09:00'), [-0.2909, 49.2960], 'moving', 'From the assembly area east along the coast road, the French troops leading (4 Cdo WD). Place an estimate.'],
    [T('6 10:30'), [-0.2640, 49.2900], 'engaged', 'Reaches the Riva-Bella defences; the French take the casino area (4 Cdo WD).', BN_LINE],
    [T('6 12:30'), [-0.2525, 49.2880], 'formed', 'Riva-Bella battery taken, its guns already removed (4 Cdo WD; Ellis p. 202; time an estimate).'],
    [T('6 13:30'), [-0.2525, 49.2880], 'moving', 'Back to its rucksacks, then a 9-mile march to the bridges (4 Cdo WD).', BN_COL],
    [T('6 15:30'), [-0.2856, 49.2636], 'moving', 'St-Aubin-d\'Arquenay (route an estimate).'],
    [T('6 16:30'), [-0.2703, 49.2434], 'moving', 'Crosses the bridges; Lt Mercer Wilson killed there (4 Cdo WD; time an estimate).'],
    [T('6 20:00'), [-0.2409, 49.2511], 'moving', 'Meets Lovat at the crossroads 121755 (4 Cdo WD; 1 SS Bde WD).'],
    [T('6 21:30'), [-0.2284, 49.2513], 'formed', 'HQ in a farm at Hauger, digging in (4 Cdo WD).', BN_LINE],
    [T('7 01:00'), [-0.2284, 49.2513], 'formed', null],
  ]),
  U('sw-10-french', 'gb', 'Nos. 1 and 8 (French) Troops, No. 10 Commando', '1er BFMC', 'infantry', 'company', 177, 'sw-kieffer', [
    [T('6 06:30'), near(LOWER, -277, -115), 'moving', 'With No. 4 Commando (4 Cdo WD; KJ p. 78). Place and time an estimate.', COY],
    [T('6 08:20'), near(LA_BRECHE, -231, -96), 'engaged', 'Lands with No. 4 Commando at La Brèche (4 Cdo WD).'],
    [T('6 09:00'), [-0.2965, 49.2970], 'moving', 'Leads the march east along the coast road (4 Cdo WD).'],
    [T('6 10:45'), [-0.2623, 49.2915], 'engaged', 'Overruns the fortified casino area, Kieffer wounded (4 Cdo WD).'],
    [T('6 12:30'), [-0.2560, 49.2890], 'formed', 'Riva-Bella cleared (time an estimate).'],
    [T('6 13:30'), [-0.2560, 49.2890], 'moving', 'Follows No. 4 Commando to the bridges (4 Cdo WD).'],
    [T('6 15:30'), [-0.2875, 49.2631], 'moving', null],
    [T('6 16:30'), [-0.2741, 49.2424], 'moving', null],
    [T('6 20:00'), [-0.2438, 49.2492], 'moving', null],
    [T('6 21:30'), [-0.2320, 49.2500], 'formed', 'At Hauger with No. 4 Commando (4 Cdo WD). Place an estimate.'],
    [T('7 01:00'), [-0.2320, 49.2500], 'formed', null],
  ]),
  U('sw-1-ssbde-hq', 'gb', '1st Special Service Brigade HQ', '1 SS Bde', 'headquarters', 'brigade', 100, 'sw-lovat', [
    [T('6 07:00'), LOWER, 'moving', 'From the lowering position. Place and time an estimate.', COY],
    [T('6 08:40'), LA_BRECHE, 'moving', 'Lovat lands under heavy gun and mortar fire, his piper playing (1 SS Bde WD).'],
    [T('6 09:40'), [-0.2975, 49.2800], 'moving', 'Forming-up point at the north edge of Colleville, "reached in 1 hr" (1 SS Bde WD).'],
    [T('6 11:10'), [-0.2975, 49.2759], 'moving', 'Colleville, after a strongpoint north of it is cleared (3 Cdo WD).'],
    [T('6 12:00'), [-0.2875, 49.2631], 'moving', 'St-Aubin-d\'Arquenay: 7 Para hears the pipes (Pine-Coffin report).'],
    [T('6 13:25'), [-0.2752, 49.2430], 'moving', 'Le Port, at 7 Para\'s HQ (7 Para WD; Pine-Coffin report).'],
    [T('6 14:00'), [-0.2741, 49.2424], 'moving', 'Over the canal bridge behind the piper (Pine-Coffin report "about 1400"; 1 SS Bde WD has the bridges reached at 12:30).'],
    [T('6 14:20'), [-0.2640, 49.2400], 'formed', 'Halts east of the river bridge (1 SS Bde WD).'],
    [T('6 17:30'), [-0.2640, 49.2400], 'moving', null],
    [T('6 18:15'), [-0.2458, 49.2468], 'formed', 'HQ at Écarde (1 SS Bde WD; time an estimate).'],
    [T('7 01:00'), [-0.2458, 49.2468], 'formed', null],
  ]),
  U('sw-6-cdo', 'gb', 'No. 6 Commando', '6 Cdo', 'infantry', 'battalion', 460, null, [
    [T('6 07:00'), near(LOWER, 323, 134), 'moving', 'From the lowering position. Place and time an estimate.', WAVES],
    [T('6 08:40'), near(LA_BRECHE, 115, -277), 'moving', 'Lands on Queen Red and takes the lead inland (1 SS Bde WD; 6 Cdo WD).', BN_COL],
    [T('6 10:00'), [-0.2930, 49.2812], 'engaged', 'Held up by a position just north of Colleville, cleared by 11:10 (3 Cdo WD).'],
    [T('6 11:10'), [-0.2930, 49.2812], 'moving', null],
    [T('6 13:25'), [-0.2734, 49.2440], 'moving', 'Works round Le Port into 7 Para\'s HQ (7 Para WD; Pine-Coffin report).'],
    [T('6 14:00'), [-0.2711, 49.2446], 'moving', 'Piped over the canal bridge (Pine-Coffin report).'],
    [T('6 16:30'), [-0.2346, 49.2480], 'formed', 'Consolidates at Le Plein; a battery taken on the way, 16 prisoners. First day\'s losses 3 officers and 32 men (6 Cdo WD; 1 SS Bde WD; time an estimate).', BN_LINE],
    [T('7 01:00'), [-0.2346, 49.2480], 'formed', null],
  ]),
  U('sw-45-cdo', 'gb', '45 (Royal Marine) Commando', '45 Cdo', 'infantry', 'battalion', 460, null, [
    [T('6 07:30'), near(LOWER, -338, -92), 'moving', 'From the lowering position. Place and time an estimate.', WAVES],
    [T('6 09:10'), near(LA_BRECHE, -231, -96), 'moving', 'Lands at La Brèche (45 Cdo WD).', BN_COL],
    [T('6 12:00'), [-0.3003, 49.2759], 'moving', 'Colleville (3 Cdo WD).'],
    [T('6 14:15'), [-0.2741, 49.2424], 'moving', 'At the canal bridge; Lt-Col Ries wounded by a sniper between the bridges (45 Cdo WD).'],
    [T('6 16:30'), [-0.2308, 49.2637], 'engaged', 'Fired on at Sallenelles from the strongpoint on the spit; bypasses it (45 Cdo WD; time an estimate).'],
    [T('6 18:00'), [-0.1982, 49.2731], 'formed', 'Ordered to dig in at Merville for the night (45 Cdo WD; 1 SS Bde WD; time an estimate).', BN_LINE],
    [T('7 01:00'), [-0.1982, 49.2731], 'formed', null],
  ]),
  U('sw-3-cdo', 'gb', 'No. 3 Commando', '3 Cdo', 'infantry', 'battalion', 450, null, [
    [T('6 07:30'), near(LOWER, 350, 0), 'moving', 'In LCI(S) from the lowering position. Place and time an estimate.', WAVES],
    [T('6 09:05'), LA_BRECHE, 'moving', 'Touches down under shellfire; LCI(S) 289 and 290 hit (3 Cdo WD).', BN_COL],
    [T('6 10:00'), [-0.2956, 49.2805], 'formed', 'Brigade forming-up point, mortared (3 Cdo WD).'],
    [T('6 11:15'), [-0.2956, 49.2805], 'moving', null],
    [T('6 12:00'), [-0.2975, 49.2759], 'moving', 'Colleville (3 Cdo WD).'],
    [T('6 15:30'), [-0.2741, 49.2424], 'moving', 'Across the bridges, diverted to defend Le Bas de Ranville under Poett (3 Cdo WD).'],
    [T('6 16:00'), [-0.2639, 49.2299], 'formed', 'Defensive positions at Le Bas de Ranville; 4 enemy tanks reported at 17:15 (3 Cdo WD).', BN_LINE],
    [T('7 01:00'), [-0.2639, 49.2299], 'formed', null],
  ]),
  U('sw-3-div-hq', 'gb', '3rd British Infantry Division HQ', '3 Div', 'headquarters', 'division', 300, 'sw-rennie', [
    [T('6 11:30'), [-0.3010, 49.2975], 'moving', 'Landing time not found; place and time an estimate.', COY],
    [T('6 12:30'), [-0.3144, 49.2860], 'formed', 'At Hermanville (an estimate; the 3rd Division diary was not available).'],
    [T('7 01:00'), [-0.3144, 49.2860], 'formed', null],
  ]),
  U('sw-2-ksli', 'gb', '2nd Battalion, King\'s Shropshire Light Infantry', '2 KSLI', 'infantry', 'battalion', 800, null, [
    [T('6 10:00'), [-0.3050, 49.2985], 'moving', 'Lands with the 185th Brigade "nearly up to time" (Ellis p. 202; time an estimate).', BN_COL],
    [T('6 11:00'), [-0.3150, 49.2830], 'formed', 'Assembled in woods half a mile inland, waiting for its tanks (Ellis p. 202; KJ p. 149). Place an estimate.'],
    [T('6 12:30'), [-0.3150, 49.2830], 'moving', 'Sets off on foot for Caen (Ellis p. 202).'],
    [T('6 14:00'), [-0.3250, 49.2620], 'engaged', 'On the Périers rise; guns in woods to the right knock out 5 Shermans and 4 flails; Z Coy goes for the battery (Ellis p. 202; KJ p. 149). Place an estimate.'],
    [T('6 14:30'), [-0.3250, 49.2620], 'moving', null],
    [T('6 16:00'), [-0.3282, 49.2340], 'formed', 'Biéville secured (KJ p. 149).', { ...BN_LINE, facing: 200 }],
    [T('6 16:30'), [-0.3282, 49.2340], 'engaged', 'The German tanks hit Biéville; the 6-pdrs knock out two (Ellis p. 204; KJ p. 151).'],
    [T('6 18:30'), [-0.3282, 49.2340], 'moving', 'A company sets off down the road to Caen (Ellis p. 204).'],
    [T('6 19:30'), [-0.3360, 49.2190], 'engaged', 'Blocked by the enemy in Lebisey wood (Ellis p. 204; time an estimate).'],
    [T('6 21:00'), [-0.3360, 49.2190], 'moving', null],
    [T('6 22:00'), [-0.3266, 49.2380], 'formed', 'Halts for the night at Biéville and Beuville, three miles from Caen (Ellis p. 204).'],
    [T('7 01:00'), [-0.3266, 49.2380], 'formed', null],
  ]),
  U('sw-staffs-yeo', 'gb', 'Staffordshire Yeomanry (A Squadron)', 'Staffs Yeo', 'armour', 'company', 100, null, [
    [T('6 11:00'), [-0.3076, 49.2992], 'moving', 'The regiment lands and queues at the beach exits (KJ p. 149; Ellis p. 202). Time an estimate. Its B Squadron held Point 61 on the Périers ridge, not drawn (place not found).', COY],
    [T('6 13:30'), [-0.3144, 49.2800], 'moving', 'Catches up the KSLI south of Hermanville (Ellis p. 202).'],
    [T('6 16:15'), [-0.3289, 49.2352], 'engaged', 'West of Biéville when about forty German tanks attack: two knocked out, then four more in the pursuit (Ellis p. 204; KJ p. 151).', { facing: 200 }],
    [T('7 01:00'), [-0.3289, 49.2352], 'formed', 'With the KSLI for the night.'],
  ]),
  U('sw-1-norfolk', 'gb', '1st Battalion, Royal Norfolk Regiment', '1 R Norfolk', 'infantry', 'battalion', 800, null, [
    [T('6 10:30'), [-0.3050, 49.2985], 'moving', 'Lands with the 185th Brigade (Ellis p. 202; time an estimate).', BN_COL],
    [T('6 11:30'), [-0.3050, 49.2780], 'formed', 'Assembly area near Colleville (an estimate).'],
    [T('6 15:00'), [-0.3050, 49.2780], 'moving', 'Ordered to the high ground left of the KSLI (Ellis p. 203).'],
    [T('6 16:00'), [-0.3000, 49.2650], 'engaged', 'Half the battalion loses its way in the corn under Hillman\'s machine guns: about 150 casualties (Ellis p. 203). Place an estimate.'],
    [T('6 19:00'), [-0.3000, 49.2450], 'formed', 'On high ground between Beuville and Bénouville for the night (Ellis p. 203). Place an estimate.', BN_LINE],
    [T('7 01:00'), [-0.3000, 49.2450], 'formed', null],
  ]),
  U('sw-2-warwick', 'gb', '2nd Battalion, Royal Warwickshire Regiment', '2 R Warwick', 'infantry', 'battalion', 800, null, [
    [T('6 11:00'), [-0.3050, 49.2985], 'moving', 'Lands with the 185th Brigade (Ellis p. 202; time an estimate).', BN_COL],
    [T('6 12:00'), [-0.3100, 49.2830], 'formed', 'Assembly area inland of the beach (an estimate).'],
    [T('6 16:00'), [-0.3100, 49.2830], 'moving', 'Ordered forward late in the afternoon (Ellis p. 203).'],
    [T('6 18:00'), [-0.2875, 49.2631], 'moving', 'St-Aubin-d\'Arquenay (Ellis p. 203).'],
    [T('6 20:50'), [-0.2759, 49.2466], 'engaged', 'Attacks Le Port just as the gliders come in (Ellis p. 204).', BN_LINE],
    [T('6 23:30'), [-0.2858, 49.2376], 'engaged', 'Bénouville and the château; relieves 7 Para about midnight (Ellis p. 205; 7 Para WD).'],
    [T('7 01:00'), [-0.2900, 49.2320], 'moving', 'Pushing on towards Blainville, where it halts (Ellis p. 205). Place an estimate.', BN_COL],
  ]),
  U('sw-9-bde', 'gb', '9th Infantry Brigade', '9 Inf Bde', 'infantry', 'brigade', 2500, null, [
    [T('6 13:00'), [-0.3100, 49.3300], 'moving', 'Its last groups held offshore for about three hours (BS 39 p. 104). Place an estimate.', BDE],
    [T('6 16:00'), [-0.3037, 49.2991], 'moving', 'Lands on Queen (BS 39 p. 104).'],
    [T('6 17:00'), [-0.3110, 49.2892], 'formed', 'Assembling by Hermanville; a mortar bomb on Bde HQ severely wounds Brig Cunningham (Ellis p. 206).'],
    [T('6 19:00'), [-0.3110, 49.2892], 'moving', 'Ordered to cover the Orne bridges from the west (Ellis p. 206).'],
    [T('6 21:00'), [-0.3150, 49.2570], 'formed', 'High ground between Périers and St-Aubin-d\'Arquenay for the night (Ellis p. 206). Place an estimate.'],
    [T('7 01:00'), [-0.3150, 49.2570], 'formed', null],
  ]),

  // ---------------- Force S ----------------
  U('sw-ship-largs', 'gb', 'HMS Largs (HQ ship, Force S)', 'Largs', 'ship', null, null, 'sw-talbot', [
    [T('6 05:10'), [-0.2550, 49.4450], 'moving', 'Rear-Admiral Talbot\'s flagship brings up the rear of the transports (Talbot, BS 39 p. 87). Place an estimate.', { frontage_m: 18, depth_m: 140 }],
    [T('6 05:30'), [-0.2550, 49.4450], 'formed', 'Svenner torpedoed on her port beam; Largs goes full astern and a torpedo passes a few feet ahead (BS 39 p. 88).'],
    [T('6 09:00'), [-0.2550, 49.4450], 'moving', null],
    [T('6 09:30'), [-0.2900, 49.3500], 'formed', 'Shifts berth close inshore (BS 39 p. 104). Place an estimate.'],
    [T('7 01:00'), [-0.2900, 49.3500], 'formed', null],
  ]),
  U('sw-ship-warspite', 'gb', 'HMS Warspite (battleship)', 'Warspite', 'ship', null, null, null, [
    [T('6 05:10'), [-0.1800, 49.4300], 'formed', 'Anchored at her bombarding station east of the lowering position; fires on the Villerville and Bénerville batteries, straddled and shifts berth (BS 39 pp. 87-88; en Wikipedia). Place an estimate.', { frontage_m: 32, depth_m: 175 }],
    [T('7 01:00'), [-0.1800, 49.4300], 'formed', null],
  ]),
  U('sw-ship-ramillies', 'gb', 'HMS Ramillies (battleship)', 'Ramillies', 'ship', null, null, null, [
    [T('6 05:10'), [-0.1700, 49.4250], 'formed', 'Bombarding station; eleven shoots at the Bénerville battery during the day (BS 39 pp. 88-89). Place an estimate.', { frontage_m: 32, depth_m: 175 }],
    [T('7 01:00'), [-0.1700, 49.4250], 'formed', null],
  ]),
  U('sw-ship-roberts', 'gb', 'HMS Roberts (monitor)', 'Roberts', 'ship', null, null, null, [
    [T('6 05:10'), [-0.1900, 49.4200], 'formed', 'Anchored with the bombarding squadron (BS 39 p. 87). Place an estimate.', { frontage_m: 27, depth_m: 115 }],
    [T('7 01:00'), [-0.1900, 49.4200], 'formed', null],
  ]),
  U('sw-ship-arethusa', 'gb', 'HMS Arethusa (cruiser)', 'Arethusa', 'ship', null, null, null, [
    [T('6 05:10'), [-0.2000, 49.4100], 'formed', 'Anchored with the bombarding squadron; due to shell Merville had 9 Para failed (BS 39 p. 87; Parry report). Place an estimate.', { frontage_m: 20, depth_m: 155 }],
    [T('7 01:00'), [-0.2000, 49.4100], 'formed', null],
  ]),
  U('sw-ship-mauritius', 'gb', 'HMS Mauritius (cruiser, flag of Bombarding Force D)', 'Mauritius', 'ship', null, null, null, [
    [T('6 05:10'), [-0.2300, 49.4000], 'formed', 'Rear-Admiral Patterson\'s flagship, anchored along the Loop channel (BS 39 pp. 87, 102). Place an estimate.', { frontage_m: 20, depth_m: 170 }],
    [T('7 01:00'), [-0.2300, 49.4000], 'formed', null],
  ]),
  U('sw-ship-frobisher', 'gb', 'HMS Frobisher (cruiser)', 'Frobisher', 'ship', null, null, null, [
    [T('6 05:10'), [-0.2400, 49.3950], 'formed', 'Anchored along the Loop channel; bombards Riva-Bella (BS 39 p. 87; en Wikipedia). Place an estimate.', { frontage_m: 20, depth_m: 185 }],
    [T('7 01:00'), [-0.2400, 49.3950], 'formed', null],
  ]),
  U('sw-ship-danae', 'gb', 'HMS Danae (cruiser)', 'Danae', 'ship', null, null, null, [
    [T('6 05:10'), [-0.2500, 49.3900], 'formed', 'Anchored along the Loop channel (BS 39 p. 87). Place an estimate.', { frontage_m: 14, depth_m: 145 }],
    [T('7 01:00'), [-0.2500, 49.3900], 'formed', null],
  ]),
  U('sw-ship-dragon', 'gb', 'ORP Dragon (Polish cruiser)', 'Dragon', 'ship', null, null, null, [
    [T('6 05:10'), [-0.2600, 49.3850], 'formed', 'Anchored along the Loop channel; shells the Colleville battery (BS 39 p. 87; en Wikipedia). Place an estimate.', { frontage_m: 14, depth_m: 145 }],
    [T('7 01:00'), [-0.2600, 49.3850], 'formed', null],
  ]),
  U('sw-ship-lsi', 'gb', 'Force S transports (LSIs) at the lowering position', 'LSI', 'ship', null, null, null, [
    [T('6 05:30'), [-0.3000, 49.4150], 'formed', 'The transports anchor 7-8 miles off the beaches and lower their assault craft (BS 39 pp. 87-89). Place an estimate.', { frontage_m: 18, depth_m: 140 }],
    [T('7 01:00'), [-0.3000, 49.4150], 'formed', null],
  ]),
  U('sw-ship-princess-astrid', 'gb', 'HMS Princess Astrid (LSI, No. 4 Commando)', 'Princess Astrid', 'ship', null, null, null, [
    [T('6 05:30'), [-0.2900, 49.4100], 'formed', 'Carries half of No. 4 Commando (4 Cdo WD). Place an estimate.', { frontage_m: 13, depth_m: 105 }],
    [T('7 01:00'), [-0.2900, 49.4100], 'formed', null],
  ]),
  U('sw-ship-goathland', 'gb', 'HMS Goathland (HQ, Assault Group S3)', 'Goathland', 'ship', null, null, null, [
    [T('6 06:00'), [-0.3000, 49.3900], 'moving', 'Capt Bush leads the 8th Brigade\'s assault group in (BS 39 pp. 102-103). Place an estimate.', { frontage_m: 11, depth_m: 85 }],
    [T('6 07:15'), [-0.2959, 49.3300], 'formed', 'Off Queen beaches (an estimate).'],
    [T('7 01:00'), [-0.2959, 49.3300], 'formed', null],
  ]),

  // ---------------- Germans ----------------
  U('sw-de-bridge-guard', 'de', 'Bénouville bridge guard (736th Grenadiers)', null, 'infantry', 'company', 50, null, [
    [T('5 23:00'), [-0.2738, 49.2430], 'formed', 'About 50 men guard the two bridges (OBLI WD Appx A, the briefing figure).', COY],
    [T('6 00:16'), [-0.2738, 49.2430], 'engaged', 'Surprised by the gliders (OBLI WD Appx A).'],
    [T('6 00:30'), [-0.2738, 49.2430], 'routed', 'Overrun within a quarter of an hour (OBLI WD Appx A).'],
    [T('6 00:35'), [-0.2738, 49.2430], 'gone', null],
  ]),
  U('sw-de-7-125', 'de', '7th Company, II/125th Panzergrenadier Regiment', '7./125', 'infantry', 'company', 120, null, [
    [T('5 23:00'), [-0.2546, 49.2289], 'formed', 'On an anti-paratroop exercise round Ranville on the night of 5/6 June (Div HQ WD 12:30, from prisoners).', COY],
    [T('6 01:00'), [-0.2546, 49.2289], 'engaged', null],
    [T('6 02:45'), [-0.2546, 49.2289], 'routed', 'Most leave Ranville "with all speed when they saw parachutists" (13 Para WD 03:00).'],
    [T('6 03:30'), [-0.2470, 49.2200], 'moving', 'Falls back towards Hérouvillette (an estimate).'],
    [T('6 03:45'), [-0.2470, 49.2200], 'gone', null],
  ]),
  U('sw-de-ii-125', 'de', 'Kampfgruppe von Luck (II/125th Panzergrenadiers and assault guns)', 'II/125', 'infantry', 'battalion', 700, 'sw-von-luck', [
    [T('6 06:00'), [-0.2386, 49.2104], 'formed', 'II Battalion\'s HQ and 8 Company at Colombelles, the rest round Escoville and Hérouvillette (Div HQ WD 12:30, from prisoners). Place an estimate.', BN_LINE],
    [T('6 09:30'), [-0.2386, 49.2104], 'moving', null],
    [T('6 10:20'), [-0.2470, 49.2230], 'engaged', 'Infantry and three SP guns attack 13 Para at Le Mariquet; three guns knocked out (13 Para WD). Place an estimate.', { facing: 330 }],
    [T('6 12:00'), [-0.2700, 49.2230], 'engaged', 'Attacks 12 Para from the south with tanks and SP guns (5 Para Bde WD; 12 Para WD).'],
    [T('6 17:10'), [-0.2470, 49.2230], 'engaged', '3./I/125 attacks A Coy 13 Para again (13 Para WD).'],
    [T('6 18:00'), [-0.2747, 49.2081], 'engaged', 'Attack on the bridges from Sainte-Honorine broken up by naval gunfire and aircraft (KJ p. 152, from von Luck).'],
    [T('7 01:00'), [-0.2600, 49.2100], 'formed', 'Holds Sainte-Honorine and Escoville (5 Para Bde WD 7 Jun). Place an estimate.'],
  ]),
  U('sw-de-125-troarn', 'de', 'Mobile company, 125th Panzergrenadiers (Troarn)', null, 'infantry', 'company', 200, null, [
    [T('5 23:00'), [-0.1821, 49.1819], 'formed', 'A mobile company with half-tracks, about 200, in Troarn (8 Para WD, from a prisoner).', COY],
    [T('6 06:00'), [-0.1821, 49.1819], 'moving', 'Six half-tracks head north on the Troarn-Le Mesnil road (8 Para WD).'],
    [T('6 06:30'), [-0.2240, 49.1925], 'engaged', 'Ambushed by 8 Para\'s PIATs at the crossroads 146695; three dead, the half-tracks hit (8 Para WD).'],
    [T('6 07:00'), [-0.2240, 49.1925], 'moving', null],
    [T('6 08:30'), [-0.2131, 49.1752], 'formed', 'Strong position at 159678 on the railway west of Troarn, met by an 8 Para patrol about noon (8 Para WD).'],
    [T('7 01:00'), [-0.2131, 49.1752], 'formed', null],
  ]),
  U('sw-de-ii-192', 'de', 'II/192nd Panzergrenadier Regiment (west of the Orne)', 'II/192', 'infantry', 'battalion', 700, null, [
    [T('6 06:00'), [-0.3003, 49.2283], 'formed', 'Under the 716th Division since May (en Wikipedia "Sword Beach"); round Blainville an estimate.', BN_LINE],
    [T('6 10:30'), [-0.3003, 49.2283], 'moving', null],
    [T('6 11:00'), [-0.2830, 49.2420], 'engaged', 'Elements of the 192nd attack 7 Para\'s bridgehead from the north-west and south (5 Para Bde WD). Place an estimate.', { facing: 70 }],
    [T('6 22:00'), [-0.2830, 49.2420], 'moving', 'Pushed back as the Warwicks arrive (Ellis p. 205).'],
    [T('7 01:00'), [-0.2950, 49.2250], 'formed', 'Place an estimate.'],
  ]),
  U('sw-de-642-ost', 'de', 'Ost Battalion 642 (Hauger)', 'Ost 642', 'infantry', 'battalion', 400, null, [
    [T('5 23:00'), [-0.2284, 49.2513], 'formed', 'To assemble at Amfreville on the alert (KJ p. 65); "200 Russians" in Hauger (9 Para Appx C).', BN_LINE],
    [T('6 09:00'), [-0.2284, 49.2513], 'engaged', 'Fights the 9th Para Battalion at Hauger, holding a walled house (9 Para Appx C).'],
    [T('6 17:00'), [-0.2284, 49.2513], 'engaged', 'No. 6 and No. 4 Commandos arrive at Le Plein and Hauger (1 SS Bde WD).'],
    [T('7 01:00'), [-0.2284, 49.2513], 'engaged', null],
  ]),
  U('sw-de-kg-oppeln', 'de', 'Kampfgruppe Oppeln (22nd Panzer Regiment)', 'PzRgt 22', 'armour', 'regiment', 1200, 'sw-oppeln', [
    [T('6 09:00'), [-0.3706, 49.1822], 'moving', 'The panzer regiment struggles through Caen, first towards the airborne bridgehead, then turned at 10:30 against the beaches (KJ p. 150). It entered the frame from the south.', { frontage_m: 200, depth_m: 1500 }],
    [T('6 13:30'), [-0.3500, 49.1900], 'moving', 'Air attack on Caen; Typhoons knock out six tanks as it leaves the city (KJ p. 151). Place an estimate.'],
    [T('6 16:00'), [-0.3435, 49.2146], 'formed', 'On the Lebisey ridge, where General Marcks is waiting (KJ p. 151).', { frontage_m: 1200, depth_m: 600 }],
    [T('6 16:20'), [-0.3435, 49.2146], 'moving', '"Panzer marsch": about 40 Mk IVs, moving fast (about 9 km/h to Biéville) (KJ p. 151; Ellis p. 204 "moving very fast").', { strength: 1000 }],
    [T('6 16:35'), [-0.3300, 49.2320], 'engaged', 'Runs into the KSLI and Staffordshire anti-tank screen at Biéville: four lost (Ellis p. 204; KJ p. 151).', { facing: 0 }],
    [T('6 17:10'), [-0.3400, 49.2450], 'moving', 'Swings west, losing six more to A Squadron and 41 Battery (KJ p. 151).'],
    [T('6 17:40'), [-0.3300, 49.2580], 'engaged', 'Thrown back by the squadron at Point 61 on the Périers ridge; 13-16 tanks lost in all (Ellis p. 204; KJ p. 152). Place an estimate.'],
    [T('6 18:30'), [-0.3600, 49.2500], 'moving', 'Draws off west (an estimate).'],
    [T('6 21:30'), [-0.3700, 49.2300], 'moving', 'Pulls back after the Mallard fly-in (Ellis p. 205). Place an estimate.'],
    [T('7 01:00'), [-0.3600, 49.2250], 'formed', 'On a line from Cambes to the canal (Ellis p. 205). Place an estimate.'],
  ]),
  U('sw-de-kg-rauch', 'de', 'Kampfgruppe Rauch (I/192nd Panzergrenadiers with tanks)', 'I/192', 'infantry', 'battalion', 900, 'sw-rauch', [
    [T('6 16:20'), [-0.3710, 49.2227], 'moving', 'Sets off with one tank battalion from the Épron area, west of Oppeln\'s group (KJ p. 151). Place an estimate.', { frontage_m: 150, depth_m: 1200 }],
    [T('6 18:00'), [-0.3600, 49.2600], 'moving', 'Through the gap between Sword and Juno, west of Périers (KJ; en Wikipedia). Place an estimate.'],
    [T('6 19:00'), [-0.3500, 49.2900], 'moving', 'Forward tanks near the coast by seven o\'clock (Ellis p. 205). Place an estimate.'],
    [T('6 20:00'), [-0.3420, 49.3100], 'formed', 'Reaches the sea between Lion and Luc and joins the III/736th still holding out (KJ p. 152, after Kortenhaus).', { frontage_m: 600, depth_m: 300 }],
    [T('6 23:00'), [-0.3420, 49.3100], 'moving', 'Withdraws after the airborne reinforcement lands behind it (Ellis pp. 204-205; time an estimate).', { frontage_m: 150, depth_m: 1200 }],
    [T('7 01:00'), [-0.3850, 49.2325], 'formed', 'Back at Cambes (Ellis p. 205; an estimate).'],
  ]),
  U('sw-de-iii-736', 'de', 'III/736th Grenadier Regiment (Lion-Luc)', 'III/736', 'infantry', 'battalion', 500, null, [
    [T('5 23:00'), [-0.3323, 49.3025], 'formed', 'Holds the strongpoints between Lion and Luc; about 100 in the château de Lion faced 41 Commando (KJ p. 152; 41 Cdo WD).', BN_LINE],
    [T('6 10:20'), [-0.3323, 49.3025], 'engaged', 'Holds off 41 Commando and a South Lancs company all day (41 Cdo WD; Ellis p. 202).'],
    [T('7 01:00'), [-0.3323, 49.3025], 'engaged', null],
  ]),
  U('sw-de-744-gr', 'de', '744th Grenadier Regiment (711th Division)', 'GR 744', 'infantry', 'regiment', 2500, null, [
    [T('6 03:00'), [-0.0992, 49.2464], 'formed', 'East of the Dives; its reserve battalion mops up scattered paratroops between the coast and the Varaville road, about 300 prisoners in all (MS B-403, postwar recollection). Brucourt heights; place an estimate.', BDE],
    [T('7 01:00'), [-0.0992, 49.2464], 'formed', 'Retakes Varaville on 7 June (MS B-403).'],
  ]),
];

export const people = [
  P('sw-gale', 'Major-General Richard Gale', 'GOC 6th Airborne Division', 'gb', [[T('6 03:35'), 'sw-6-abn-div-hq']], [
    [T('6 03:35'), 'arrives', 'Lands by glider on LZ N with his HQ (Div HQ WD).', [-0.2539, 49.2376]],
    [T('6 13:53'), 'action', 'Takes the 1st Special Service Brigade under command as it crosses the bridges (Div HQ WD).', null],
  ]),
  P('sw-poett', 'Brigadier Nigel Poett', 'Commander, 5th Parachute Brigade', 'gb', [[T('6 00:20'), 'sw-5-para-bde-hq'], [T('6 12:40'), [-0.2680, 49.2265]], [T('6 13:10'), [-0.2680, 49.2265]], [T('6 13:30'), 'sw-5-para-bde-hq']], [
    [T('6 00:20'), 'arrives', 'Jumps with the pathfinders on DZ N (5 Para Bde WD; en Wikipedia).', [-0.2539, 49.2376]],
    [T('6 13:00'), 'action', 'His "brilliant action" with 7 and 12 Para repulses a strong attack 500 yards south of the river bridge (Div HQ WD). Place an estimate.', [-0.2680, 49.2265]],
  ]),
  P('sw-hill', 'Brigadier James Hill', 'Commander, 3rd Parachute Brigade', 'gb', [
    [T('6 01:00'), [-0.1300, 49.2750]], [T('6 04:30'), [-0.1584, 49.2541]], [T('6 06:00'), [-0.2000, 49.2350]], [T('6 12:00'), [-0.2650, 49.2309]], [T('6 15:00'), 'sw-3-para-bde-hq'],
  ], [
    [T('6 01:00'), 'arrives', 'Lands in the flooded Dives valley about half a mile from Cabourg and wades for hours (en Wikipedia). Place an estimate.', [-0.1300, 49.2750]],
    [T('6 06:00'), 'wounded', 'Wounded by bombs on the way to Le Mesnil; the officer next to him killed (3 Bde WD; 1 Cdn Para narrative). Place and time an estimate.', [-0.2000, 49.2350]],
    [T('6 12:00'), 'action', 'Reports to Gale at Ranville, then goes to his HQ at Le Mesnil (en Wikipedia; times an estimate).', [-0.2650, 49.2309]],
  ]),
  P('sw-howard', 'Major John Howard', 'Commander, D Company 2nd Ox and Bucks (coup de main)', 'gb', [[T('6 00:16'), 'sw-obli-d-canal']], [
    [T('6 00:16'), 'arrives', 'In glider 1, 20 yards from the canal bridge (OBLI WD Appx A).', [-0.2738, 49.2419]],
    [T('6 02:10'), 'command', 'Comes under Pine-Coffin\'s command (Pine-Coffin report).', null],
  ]),
  P('sw-brotheridge', 'Lieutenant Den Brotheridge', 'Commander, 25 Platoon, D Company 2nd Ox and Bucks', 'gb', [[T('6 00:16'), 'sw-obli-d-canal'], [T('6 00:20'), [-0.2745, 49.2424]], [T('6 02:20'), [-0.2750, 49.2424]]], [
    [T('6 00:20'), 'wounded', 'Shot leading his platoon across the canal bridge (OBLI WD Appx A).', [-0.2745, 49.2424]],
    [T('6 02:20'), 'killed', 'Dies of his wounds about two hours later (OBLI WD Appx A).', [-0.2750, 49.2424]],
  ]),
  P('sw-pine-coffin', 'Lieutenant-Colonel Geoffrey Pine-Coffin', 'Commander, 7th Parachute Battalion', 'gb', [[T('6 00:50'), 'sw-7-para']], [
    [T('6 01:40'), 'action', 'Takes his force over the canal bridge (Pine-Coffin report).', [-0.2741, 49.2424]],
  ]),
  P('sw-otway', 'Lieutenant-Colonel Terence Otway', 'Commander, 9th Parachute Battalion', 'gb', [[T('6 00:50'), 'sw-9-para']], [
    [T('6 00:50'), 'arrives', 'Dropped on top of a German HQ; a short melee (Otway report).', null],
    [T('6 04:45'), 'action', 'Merville battery taken; success signal fired (Otway report).', [-0.1968, 49.2698]],
  ]),
  P('sw-lovat', 'Brigadier the Lord Lovat', 'Commander, 1st Special Service Brigade', 'gb', [[T('6 07:00'), 'sw-1-ssbde-hq']], [
    [T('6 08:40'), 'arrives', 'Wades ashore at La Brèche (1 SS Bde WD).', LA_BRECHE],
    [T('6 14:00'), 'action', 'Leads his commandos over the canal bridge to the pipes (Pine-Coffin report).', [-0.2741, 49.2424]],
  ]),
  P('sw-millin', 'Piper Bill Millin', 'Lord Lovat\'s piper, 1st Special Service Brigade', 'gb', [[T('6 07:00'), 'sw-1-ssbde-hq']], [
    [T('6 08:40'), 'arrives', 'Pipes on the beach as the brigade lands (en Wikipedia "Bill Millin").', LA_BRECHE],
    [T('6 12:00'), 'action', 'His pipes heard at St-Aubin-d\'Arquenay by 7 Para, the agreed signal (Pine-Coffin report).', [-0.2875, 49.2631]],
    [T('6 14:00'), 'action', '"The piper led the first part of them over the bridge at about 1400 hrs" (Pine-Coffin report).', [-0.2741, 49.2424]],
  ]),
  P('sw-kieffer', 'Capitaine de corvette Philippe Kieffer', 'Commander, French troops of No. 10 Commando', 'gb', [[T('6 06:30'), 'sw-10-french']], [
    [T('6 08:20'), 'arrives', 'Lands at La Brèche with No. 4 Commando (4 Cdo WD).', [-0.3042, 49.2971]],
    [T('6 09:30'), 'wounded', 'Hit by shell splinters in the leg; refuses evacuation for two days (en Wikipedia; time an estimate, placed on his way to the casino).', [-0.2867, 49.2954]],
    [T('6 10:45'), 'action', 'His troops overrun the casino strongpoint (4 Cdo WD).', [-0.2623, 49.2906]],
  ]),
  P('sw-rennie', 'Major-General Tom Rennie', 'GOC 3rd British Infantry Division', 'gb', [[T('6 11:30'), 'sw-3-div-hq'], [T('6 20:00'), [-0.2759, 49.2466]], [T('6 21:30'), 'sw-3-div-hq']], [
    [T('6 17:00'), 'command', 'Turns the 9th Brigade to cover the Orne bridges after the German tank attack (Ellis p. 206).', null],
    [T('6 20:00'), 'action', 'Visits the bridges on Gale\'s appeal and orders up the 2nd Royal Warwicks (Pine-Coffin report; time an estimate).', [-0.2759, 49.2466]],
  ]),
  P('sw-talbot', 'Rear-Admiral Arthur Talbot', 'Naval Commander, Force S', 'gb', [[T('6 05:10'), 'sw-ship-largs'], [T('6 15:35'), [-0.3025, 49.2975]], [T('6 17:00'), 'sw-ship-largs']], [
    [T('6 15:35'), 'arrives', 'Lands on the beach as seven Ju 88s attack; more than 24 major craft stranded (BS 39 p. 104).', [-0.3025, 49.2975]],
    [T('6 17:00'), 'leaves', 'Back to the Largs; sets up fleet working parties for the beaches (BS 39 p. 104; time an estimate).', null],
  ]),
  P('sw-von-luck', 'Major Hans von Luck', 'Commander, 125th Panzergrenadier Regiment', 'de', [[T('6 06:00'), 'sw-de-ii-125']], [
    [T('6 18:00'), 'action', 'His attack on the bridges from Sainte-Honorine is smashed by naval guns and aircraft (KJ p. 152, from von Luck).', [-0.2747, 49.2081]],
  ]),
  P('sw-oppeln', 'Oberst Hermann von Oppeln-Bronikowski', 'Commander, 22nd Panzer Regiment', 'de', [[T('6 09:00'), 'sw-de-kg-oppeln']], [
    [T('6 16:00'), 'command', 'Marcks on the Lebisey ridge: "Oppeln, if you don\'t succeed in throwing the British into the sea we shall have lost the war!" (KJ p. 151).', [-0.3435, 49.2146]],
  ]),
  P('sw-rauch', 'Oberst Josef Rauch', 'Commander, 192nd Panzergrenadier Regiment', 'de', [[T('6 16:20'), 'sw-de-kg-rauch']], [
    [T('6 20:00'), 'arrives', 'His leading battalion reaches the sea between Lion and Luc (KJ p. 152).', [-0.3420, 49.3100]],
  ]),
  P('sw-richter', 'Generalleutnant Wilhelm Richter', 'GOC 716th Infantry Division', 'de', [[T('5 23:00'), [-0.3822, 49.2012]]], [
    [T('7 00:00'), 'action', 'Krug telephones from the overrun Hillman: "What shall I do?" "I can give you no more orders" (KJ p. 146). HQ bunker at La Folie-Couvrechef, an estimate.', [-0.3822, 49.2012]],
  ]),
  P('sw-krug', 'Oberst Ludwig Krug', 'Commander, 736th Grenadier Regiment', 'de', [[T('5 23:00'), [-0.3097, 49.2658]]], [
    [T('6 20:15'), 'action', 'Hillman overrun above him; he holds out in the bunker and surrenders at 06:45 on 7 June (KJ pp. 145-146).', [-0.3097, 49.2658]],
  ]),
];

export const moments = [
  M(T('6 00:16'), 'The bridges fall', [
    'Three Horsa gliders crash-land beside the canal bridge at Bénouville, the first within 20 yards of it. Lieutenant Brotheridge\'s platoon storms across and he is shot; the sappers cut the wires. Two more gliders land by the river bridge and take it against little opposition (OBLI war diary, Appx A).',
    'Within a quarter of an hour both bridges are in British hands. The demolition charges had never been laid; they were found later in a hut nearby (6th Airborne Division war diary, 00:20). A sixth glider came down by the Dives, miles away.',
  ], [['Gliders', '6 Horsa (5 at the bridges)'], ['Men', 'about 180, with 30 sappers'], ['German guard', 'about 50']], [-0.2705, 49.2415, 3]),
  M(T('6 00:50'), 'Paratroops over the Orne and the Dives', [
    'The 5th Parachute Brigade drops on DZ N north of Ranville. The 3rd Brigade is scattered far and wide: sticks fall into the flooded Dives valley, and one lands 30 miles east. Brigadier Hill comes down in the floods near Cabourg (3rd and 5th Parachute Brigade war diaries; Otway report).',
    'By 02:50 the 9th Battalion has 150 of its men. Later in the day the division reports the 3rd Brigade "dropped over an enormous area and is now about one third str." (6th Airborne Division war diary, 17:00).',
  ], [], [-0.2100, 49.2350, 14]),
  M(T('6 04:45'), 'Merville', [
    'With no mortars, no sappers and a quarter of his battalion, Lieutenant-Colonel Otway blows two gaps in the wire and sends four parties of about twelve at the casemates. One glider crash-lands in an orchard behind them; the other comes down miles away (Otway report).',
    'The guns are destroyed with Gammon bombs and shells, thirty or forty Germans surrender, and the success signal goes up at 04:45. Eighty men walk out; the bombers had missed the battery entirely (Otway report; Parry report).',
  ], [['Attackers', 'about 150'], ['Left standing', '80']], [-0.1968, 49.2698, 3]),
  M(T('6 07:25'), 'Queen White and Queen Red', [
    'Thirty-one DD tanks of the 13th/18th Hussars, launched at 5,000 yards in a rough sea, touch down with the assault engineers. The 1st South Lancashire and 2nd East Yorkshire land at 07:30 on a beach narrowed by the tide to about fifteen yards (Battle Summary 39, p. 103; Ellis pp. 184-186).',
    'Cod, the strongpoint at La Brèche, sweeps the water\'s edge for nearly three hours and kills the South Lancashires\' colonel before it falls soon after ten. By then Hermanville is taken and the commandos are coming ashore (Ellis p. 186).',
  ], [['H-hour', '07:25'], ['DD tanks', '34 of 40 launched, 31 ashore']], [-0.3025, 49.2978, 4]),
  M(T('6 13:25'), 'The pipes at the bridge', [
    'Lord Lovat\'s commandos fight through Colleville and Saint-Aubin-d\'Arquenay. At noon 7 Para hear the pipes; Pine-Coffin holds back the answering bugle while Germans still hold Le Port (Pine-Coffin report).',
    'At about 13:25-13:30 No. 6 Commando works round Le Port into 7 Para\'s headquarters, and at about 14:00 Piper Millin leads the first of them over the canal bridge. The brigade turns north to Le Plein and Merville (7 Para war diary; Pine-Coffin report; 1st Special Service Brigade war diary).',
  ], [], [-0.2741, 49.2424, 4]),
  M(T('6 16:20'), 'Panzer marsch', [
    'On the Lebisey ridge General Marcks sends Oppeln-Bronikowski\'s tanks north against the British. About forty run into the KSLI\'s anti-tank guns and the Staffordshire Yeomanry at Biéville, swing west, and meet the squadron waiting on the Périers ridge (Kilvert-Jones pp. 151-152; Ellis p. 204).',
    'Thirteen to sixteen tanks burn. Further west Rauch\'s half-tracks slip through the gap between Sword and Juno and reach the sea between Lion and Luc at about 20:00 (Kilvert-Jones p. 152). By its commander\'s count the 21st Panzer Division ended the day with 70 of its 124 tanks (Ellis p. 204).',
  ], [['German tanks in the attack', 'about 40'], ['Lost', '13 (British count) to 16 (German)']], [-0.3400, 49.2550, 8]),
  M(T('6 20:55'), 'Mallard', [
    'Some 250 gliders come in low over Sword to the fields by Ranville and Bénouville, bringing the 6th Airlanding Brigade, light tanks and guns. The Germans log: "Attack by 21st Panzer Division rendered useless by heavily concentrated airborne troops"; their tanks pull back from the coast and the Périers ridge (Ellis pp. 204-205; Battle Summary 39 p. 104).',
    'The Suffolks have just taken Hillman, the 736th Regiment\'s headquarters, at about 20:15. Near midnight the 2nd Royal Warwicks reach Bénouville and relieve 7 Para, who have held the bridgehead for 21½ hours (Ellis pp. 202, 205; Pine-Coffin report).',
  ], [['Gliders', 'about 250'], ['KSLI halt', 'Biéville, 3 miles from Caen']], [-0.2900, 49.2500, 10]),
];
