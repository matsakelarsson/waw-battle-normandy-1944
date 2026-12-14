// The whole day across the front: German command posts, the panzer reserve, the German Navy, Svenner,
// the midget submarines, the air streams, light and weather, timed fires. From research/notes/day.md.
// Clock UTC+2; German army times as Stacey and Ellis give them (Harrison's German Army times minus 1 h).
import { U, P, M, T } from './lib.mjs';

const HQ = { frontage_m: 300, depth_m: 200 };
const DIV_REST = { frontage_m: 2000, depth_m: 1500 };
const AIR = {};
const START = T('5 23:00'), END = T('7 01:00');

/** A command post that stands all battle. */
const post = (id, name, short, echelon, strength, commander, at, note, extra = HQ) =>
  U(id, 'de', name, short, 'headquarters', echelon, strength, commander, [
    [START, at, 'formed', note, extra],
    [END, at, 'formed', null],
  ]);

export const units = [
  // ---------------- German command posts ----------------
  post('day-lxxxiv-hq', 'LXXXIV Corps headquarters (Gen. d. Art. Erich Marcks)', 'LXXXIV', 'corps', null, 'day-marcks',
    [-1.0900, 49.1160],
    'Saint-Lô, town centre (the exact building is not in the sources). "Far away in St. Lô, [it] could not exercise effective control" of the three Cotentin divisions (Harrison p. 297).'),
  post('day-352-hq', '352nd Infantry Division headquarters (Genlt. Dietrich Kraiss)', '352', 'division', null, null,
    [-0.8727, 49.2429],
    'Le Molay-Littry, commune centre (the exact château not verified). At midnight Kraiss reports about 1,200 casualties to Marcks (Harrison p. 334).'),
  post('day-716-hq', '716th Infantry Division headquarters (Genlt. Wilhelm Richter)', '716', 'division', null, null,
    [-0.3841, 49.1974],
    'Command bunker at La Folie-Couvrechef on the north edge of Caen, under today\'s Mémorial de Caen (fr.wikipedia; Stacey p. 130). Midnight conference here with Kurt Meyer and Feuchtinger.'),
  post('day-709-hq', '709th Infantry Division headquarters (Genlt. Karl-Wilhelm von Schlieben)', '709', 'division', null, null,
    [-1.4700, 49.5200],
    '"Near Valognes" (Harrison p. 297); Valognes town centre, an estimate. Von Schlieben was at the Rennes war game and got back about noon.'),
  post('day-91-hq', '91st Airlanding Division headquarters (Genlt. Wilhelm Falley)', '91 LL', 'division', null, null,
    [-1.4046, 49.3895],
    'Château de Bernaville, Picauville: Falley\'s command post (fr.wikipedia). Falley left for Rennes on the evening of 5 June and was killed on his way back.'),
  post('day-21pz-hq', '21st Panzer Division headquarters (Genlt. Edgar Feuchtinger)', '21 Pz', 'division', null, null,
    [-0.0300, 49.0200],
    'Saint-Pierre-sur-Dives, south-east of the frame. Under LXXXIV Corps from 07:00 (Ellis p. 200); its battle groups are drawn by the Sword sector.'),
  post('day-711-hq', '711th Infantry Division headquarters (Genlt. Josef Reichert)', '711', 'division', null, null,
    [0.1847, 49.2864],
    'Pont-l\'Évêque, an estimate: the place is the usual one in popular accounts, not found in the sources read. Fifteenth Army\'s division east of the Dives; paratroops in its area were reported to the Fifteenth Army at 01:20 (Stacey p. 121).'),

  // ---------------- The panzer reserve ----------------
  U('day-12ss-meyer', 'de', 'Battle group Kurt Meyer: 25th SS Panzergrenadier Regiment with the 12th SS Pz IV battalion (12th SS Panzer Division "Hitlerjugend")', '25 SS', 'armour', 'regiment', null, 'day-kurt-meyer', [
    [T('6 15:00'), [-0.0341, 49.0200], 'formed',
      'Near Saint-Pierre-sur-Dives on its way to the airborne bridgehead east of the Orne when it is ordered to turn west (Meyer, in Stacey p. 130).', { frontage_m: 300, depth_m: 4000 }],
    [T('6 15:20'), [-0.0341, 49.0200], 'moving', 'Sets off west by secondary roads; Allied aircraft keep it in the ditches about four hours (Richter\'s recollection, Stacey pp. 129-130).'],
    [T('6 23:30'), [-0.3000, 49.0900], 'moving', 'South of Caen, estimate (the route is from Meyer; the times are inferred).'],
    [T('7 01:00'), [-0.3819, 49.1192], 'moving', 'Crossing the Orne at Saint-André-sur-Orne toward the western edge of Caen (Stacey p. 130); the time is an estimate. Meyer himself is already at the 716th\'s bunker.'],
  ]),
  U('day-12ss-main', 'de', '12th SS Panzer Division "Hitlerjugend", leading columns (Brigadeführer Fritz Witt)', '12 SS', 'armour', 'division', null, null, [
    [T('6 15:30'), [0.2300, 49.1500], 'moving',
      'Reports itself in the Lisieux area; Seventh Army orders it to swing west, passing south of Caen (Stacey p. 129). Released by Hitler about 14:30 (Ellis p. 206). The main body is still further east, off the map.', { frontage_m: 400, depth_m: 6000 }],
    [T('6 22:00'), [-0.5019, 49.1006], 'moving',
      'First units reach the assembly area near Évrecy; the Panther battalion is out of fuel east of the Orne (Milner, in wp-en 12th SS). The leading columns are tracked and lorried, so about 8 km/h over the 53 km from Lisieux is right, despite the air attacks.'],
    [T('6 22:15'), [-0.5019, 49.1006], 'formed', 'Assembling for the attack of 7 June (wp-en 12th SS).', DIV_REST],
    [END, [-0.5019, 49.1006], 'formed', null],
  ]),

  // ---------------- German Navy ----------------
  U('day-5-tb-flotilla', 'de', '5th Torpedo Boat Flotilla (T 28, Möwe, Jaguar)', '5 TB Fl', 'ship', null, null, null, [
    [T('6 04:30'), [0.0700, 49.4850], 'moving',
      'Sails from Le Havre, ordered first to Port-en-Bessin, then to the Orne estuary (BS39 p. 86; Harrison p. 301). Commander Korvettenkapitän Heinrich Hoffmann (name not in the sources read).', { frontage_m: 300, depth_m: 400 }],
    [T('6 05:15'), [-0.1200, 49.4400], 'engaged',
      'Fires 15 torpedoes at Force D and Force S from inside the Allied aircraft smoke screen; position an estimate (BS39 p. 88; Morison says 18).'],
    // The turn away is drawn through the north, in two bends wide enough for the three boats under way; the
    // sources give no course or turning point, so both points are estimates that keep the written 05:15 and 05:35.
    [T('6 05:19'), [-0.1358, 49.4487], 'moving', 'Turning away to the north after firing; course an estimate (BS39 p. 88).'],
    [T('6 05:24'), [-0.1245, 49.4691], 'moving', null],
    [T('6 05:35'), [-0.0800, 49.4500], 'moving', 'Turns away into the smoke under fire from Warspite (radar, 14,000 yd), Ramillies, Mauritius, Arethusa; Warspite claims one sunk, the Germans report only minor damage (BS39 p. 88).'],
    [T('6 06:45'), [0.0700, 49.4850], 'gone', 'Back in Le Havre to re-arm (Harrison p. 301; Morison p. 183).'],
  ]),
  U('day-svenner', 'gb', 'HNoMS Svenner (Norwegian destroyer, Force S bombarding destroyers)', 'Svenner', 'ship', null, 219, null, [
    [T('6 04:30'), [-0.2700, 49.6100], 'moving', 'Comes down the swept channels with Force S (BS39 pp. 87-88).', { frontage_m: 11, depth_m: 110 }],
    // Stopped, she keeps the head she came down the channel with (south); the sources give none.
    [T('6 05:10'), [-0.2700, 49.4250], 'formed', 'Waiting stopped with the starboard division of bombarding destroyers near Largs at the lowering position (Talbot, BS39 p. 87); position an estimate.', { facing: 180 }],
    [T('6 05:30'), [-0.2700, 49.4250], 'destroyed', 'Torpedoed under the boiler room; breaks her back and sinks: 1 British and 32 Norwegians killed, 185 rescued (BS39 p. 88; wp-en Svenner).', { facing: 180 }],
    [T('6 05:40'), [-0.2700, 49.4250], 'gone', null, { facing: 180 }],
  ]),
  U('day-x23', 'gb', 'Midget submarine X23 (marking Sword)', 'X23', 'ship', null, 5, null, [
    [START, [-0.3000, 49.3300], 'formed', 'Lying on the bottom off Sword since 4 June; position an estimate (Ellis p. 161).', { frontage_m: 3, depth_m: 16 }],
    [T('6 05:00'), [-0.3000, 49.3300], 'formed', '"0500. Surfaced and checked position by shore fix in dawn light" (log quoted by Ellis p. 161).'],
    [T('6 05:08'), [-0.3000, 49.3300], 'engaged', 'Shows a green light to seaward to guide the assault craft (Ellis p. 160).'],
    [T('6 07:40'), [-0.3000, 49.3300], 'gone', 'Task done once the waves are in; the time is an estimate.'],
  ]),
  U('day-x20', 'gb', 'Midget submarine X20 (marking Juno)', 'X20', 'ship', null, 5, null, [
    [START, [-0.4600, 49.3600], 'formed', 'Lying on the bottom off Juno since 4 June; position an estimate (Ellis p. 161).', { frontage_m: 3, depth_m: 16 }],
    [T('6 05:00'), [-0.4600, 49.3600], 'formed', 'Surfaces at dawn (Ellis p. 161).'],
    [T('6 05:12'), [-0.4600, 49.3600], 'engaged', 'A second green light "appeared off Juno" shortly after Sword\'s at 05:08 (Ellis p. 160); minute an estimate.'],
    [T('6 08:00'), [-0.4600, 49.3600], 'gone', 'Task done after the Juno touchdown; the time is an estimate.'],
  ]),

  // ---------------- Air: night ----------------
  U('day-air-bc-crisbecq', 'gb', 'RAF Bomber Command on the Crisbecq (Fontenay) battery', 'RAF', 'aircraft', null, null, null, [
    [T('5 23:25'), [-1.1000, 49.6100], 'moving', 'About 100 Lancasters, Halifaxes and Mosquitos per battery, about 500 tons (Ellis pp. 158-159).', AIR],
    [T('5 23:31'), [-1.2970, 49.4791], 'engaged', 'The night attack on the ten batteries begins at 23:31 (Stacey p. 120); which battery first is not recorded.'],
    [T('5 23:50'), [-1.2970, 49.4791], 'engaged', null],
    [T('6 00:00'), [-1.2000, 49.6150], 'gone', null],
  ]),
  U('day-air-bc-stmartin', 'gb', 'RAF Bomber Command on the St-Martin-de-Varreville battery', 'RAF', 'aircraft', null, null, null, [
    [T('5 23:40'), [-1.1500, 49.6100], 'moving', 'One of the three batteries bombed early because the airborne troops would land near them soon after midnight (Ellis pp. 158-159). Times within that window are estimates.', AIR],
    [T('5 23:48'), [-1.2358, 49.4272], 'engaged', 'The guns had already been moved after earlier bombing (Harrison p. 280 n. 28).'],
    [T('6 00:05'), [-1.2358, 49.4272], 'engaged', null],
    [T('6 00:15'), [-1.1500, 49.6150], 'gone', null],
  ]),
  U('day-air-bc-merville', 'gb', 'RAF Bomber Command on the Merville battery', 'RAF', 'aircraft', null, null, null, [
    [T('6 00:20'), [-0.2000, 49.6100], 'moving', 'Early raid on Merville (Ellis pp. 158-159); it hit the 9th Para Bn\'s pathfinder party (wp-en Operation Tonga). Times are estimates.', AIR],
    [T('6 00:30'), [-0.1978, 49.2694], 'engaged', null],
    [T('6 00:40'), [-0.1978, 49.2694], 'engaged', null],
    [T('6 00:50'), [-0.1500, 49.6150], 'gone', null],
  ]),
  ...[
    ['pernelle', 'La Pernelle', [-1.2975, 49.6206], '6 03:15'],
    ['maisy', 'Maisy', [-1.0613, 49.3753], '6 03:35'],
    ['pdh', 'Pointe du Hoc', [-0.9889, 49.3958], '6 03:55'],
    ['longues', 'Longues', [-0.6948, 49.3447], '6 04:15'],
    ['montfleury', 'Mont Fleury (Ver-sur-Mer)', [-0.5283, 49.3319], '6 04:30'],
    ['houlgate', 'Houlgate', [-0.0800, 49.3000], '6 04:40'],
  ].map(([k, name, at, t]) => {
    const m = Date.parse(T(t) + 'Z') / 60000, f = (d) => { const x = new Date((m + d) * 60000); return T(`${x.getUTCDate()} ${String(x.getUTCHours()).padStart(2, '0')}:${String(x.getUTCMinutes()).padStart(2, '0')}`); };
    return U(`day-air-bc-${k}`, 'gb', `RAF Bomber Command on the ${name} battery`, 'RAF', 'aircraft', null, null, null, [
      [f(-8), [at[0] + 0.05, 49.6150], 'moving', `One of the seven batteries bombed between 03:15 and 05:00 so the defenders had little time to recover (Ellis p. 159). The time within that window is an estimate.`, AIR],
      [f(0), at, 'engaged', null],
      [f(15), at, 'engaged', null],
      [f(25), [at[0] + 0.05, 49.6150], 'gone', null],
    ]);
  }),
  U('day-air-bc-ouistreham', 'gb', 'RAF Bomber Command on the batteries near Ouistreham (114 Lancasters)', 'RAF', 'aircraft', null, null, null, [
    [T('6 04:50'), [-0.2600, 49.6150], 'moving', '"114 Lancasters dropped 580 tons of bombs on battery positions near Ouistreham" (Ellis p. 161).', AIR],
    [T('6 05:00'), [-0.2600, 49.2800], 'engaged', 'Seen by the approaching Force S as a glow in the east (Ellis p. 161).'],
    [T('6 05:15'), [-0.2600, 49.2800], 'engaged', 'The last night bombers leave the target area at a quarter past five (Ellis p. 161).'],
    [T('6 05:25'), [-0.2600, 49.6150], 'gone', null],
  ]),

  U('day-air-tonga-coup', 'gb', 'Coup-de-main gliders: 6 Halifaxes and Horsas (D Coy, 2nd Ox and Bucks)', 'Horsas', 'aircraft', null, 181, null, [
    [T('6 00:02'), [-0.2200, 49.6150], 'moving', 'Took off from Tarrant Rushton at 22:56 (wp-en Operation Tonga).', AIR],
    [T('6 00:12'), [-0.2100, 49.2900], 'moving', 'Gliders released over the coast near Cabourg-Merville; the route in is an estimate.'],
    [T('6 00:16'), [-0.2744, 49.2422], 'engaged', 'Gliders land by the Caen canal and Orne bridges, 00:15-00:20 (wp-en Operation Tonga). The troops are drawn by the Sword sector.'],
    [T('6 00:20'), [-0.2744, 49.2422], 'gone', null],
  ]),
  U('day-air-tonga-5para', 'gb', 'Troop carriers, 5th Parachute Brigade (Operation Tonga)', 'Tonga', 'aircraft', null, null, null, [
    [T('6 00:35'), [-0.2500, 49.6150], 'moving', 'From Littlehampton straight south to the Orne (Ellis p. 158). Pathfinders dropped about 00:20 (Stacey p. 120).', AIR],
    [T('6 00:50'), [-0.2564, 49.2319], 'engaged', 'Drop on DZ N by Ranville, due 00:50, badly scattered (wp-en Operation Tonga).'],
    [T('6 01:00'), [-0.2564, 49.2319], 'engaged', null],
    [T('6 01:15'), [-0.3000, 49.6150], 'gone', null],
  ]),
  U('day-air-tonga-3para', 'gb', 'Troop carriers, 3rd Parachute Brigade (Operation Tonga)', 'Tonga', 'aircraft', null, null, null, [
    [T('6 00:35'), [-0.1800, 49.6150], 'moving', 'With the 5th Brigade\'s stream (Ellis p. 158).', AIR],
    [T('6 00:50'), [-0.1569, 49.2542], 'engaged', 'Drops on DZ V by Varaville and DZ K by Touffréville, due 00:50, widely scattered (wp-en Operation Tonga). Varaville stands for both.'],
    [T('6 01:00'), [-0.1569, 49.2542], 'engaged', null],
    [T('6 01:15'), [-0.1200, 49.6150], 'gone', null],
  ]),
  U('day-air-tonga-gliders', 'gb', 'Tug-and-glider stream: 65 Horsas, 4 Hamilcars (6th Airborne HQ, anti-tank battery)', 'Tonga', 'aircraft', null, null, null, [
    [T('6 03:05'), [-0.2500, 49.6150], 'moving', 'Second Tonga wave (wp-en Operation Tonga).', AIR],
    [T('6 03:20'), [-0.2564, 49.2319], 'engaged', 'Due at LZ N, Ranville, 03:20; the division HQ is down by 03:35 (wp-en Operation Tonga).'],
    [T('6 03:35'), [-0.2564, 49.2319], 'engaged', null],
    [T('6 03:50'), [-0.3000, 49.6150], 'gone', null],
  ]),
  U('day-air-albany', 'us', 'Troop carriers, mission Albany: 101st Airborne Division (432 C-47s, 10 serials)', 'Albany', 'aircraft', null, 6928, null, [
    [T('6 00:30'), [-1.9000, 49.3300], 'moving', 'From the marker boat "Hoboken" between Guernsey and Alderney, low over the sea (wp-en American airborne landings). Pathfinders from 00:15 (Harrison p. 279 n. 26).', AIR],
    [T('6 00:40'), [-1.6947, 49.3361], 'moving', 'Initial point "Muleshoe" at Portbail; then cloud at 1,500 ft and flak break up the serials (wp-en American airborne landings).'],
    [T('6 00:48'), [-1.2550, 49.4150], 'engaged', 'First jumps, on DZ A (St-Martin-de-Varreville; DZ centre an estimate). The 101st jumps 00:48-01:40 (wp-en American airborne landings).'],
    [T('6 01:15'), [-1.2400, 49.3800], 'engaged', 'DZ C, near Ste-Marie-du-Mont/Hiesville (estimate).'],
    [T('6 01:40'), [-1.2650, 49.3400], 'engaged', 'Last serials over DZ D near St-Côme-du-Mont (estimate).'],
    [T('6 01:55'), [-1.0500, 49.6100], 'gone', 'Out over the east coast and north (wp-en American airborne landings).'],
  ]),
  U('day-air-boston', 'us', 'Troop carriers, mission Boston: 82nd Airborne Division (369 C-47s, 10 serials)', 'Boston', 'aircraft', null, 6420, null, [
    [T('6 01:30'), [-1.9300, 49.5300], 'moving', 'Same route over the sea as Albany (wp-en American airborne landings).', AIR],
    [T('6 01:38'), [-1.8653, 49.5314], 'moving', 'Initial point "Peoria" near Flamanville (wp-en American airborne landings). Time inferred from the drop at 01:51, about 13 minutes on at drop speed.'],
    [T('6 01:51'), [-1.3300, 49.4150], 'engaged', 'Drops begin; the 505th on DZ O by Ste-Mère-Église, the most accurate of the night (wp-en American airborne landings). DZ centre an estimate.'],
    [T('6 02:42'), [-1.3900, 49.3950], 'engaged', 'Last serials over DZs N and T west of the Merderet (estimate); the 507th and 508th badly scattered.'],
    [T('6 02:58'), [-1.1500, 49.6100], 'gone', 'Out over the east coast and north.'],
  ]),
  U('day-air-chicago', 'us', 'Glider mission Chicago: 52 CG-4A, 101st Airborne', 'Chicago', 'aircraft', null, null, null, [
    [T('6 03:45'), [-1.6947, 49.3361], 'moving', 'Took off while the parachute drops were in progress (wp-en American airborne landings).', AIR],
    [T('6 03:58'), [-1.2622, 49.3725], 'engaged', 'LZ E by Hiesville about 04:00; 92 % within 2 miles; Brig. Gen. Pratt killed (wp-en American airborne landings).'],
    [T('6 04:15'), [-1.0500, 49.6100], 'gone', null],
  ]),
  U('day-air-detroit', 'us', 'Glider mission Detroit: 52 CG-4A, 82nd Airborne', 'Detroit', 'aircraft', null, null, null, [
    [T('6 03:55'), [-1.8653, 49.5314], 'moving', 'Into the same cloud bank as the paratroops (wp-en American airborne landings).', AIR],
    [T('6 04:08'), [-1.3300, 49.4150], 'engaged', 'LZ O by Ste-Mère-Église about 04:10; only 62 % within 2 miles (wp-en American airborne landings).'],
    [T('6 04:25'), [-1.1500, 49.6100], 'gone', null],
  ]),

  // ---------------- Air: dawn bombing ----------------
  U('day-air-ninth-utah', 'us', 'Ninth Air Force B-26 Marauders on Utah (269-278 aircraft, boxes of 18)', 'B-26', 'aircraft', null, null, null, [
    [T('6 05:55'), [-1.0000, 49.6100], 'moving', 'Took off 03:43-05:00; attacks on outlying targets from 05:17 (Craven & Cate III p. 191).', AIR],
    [T('6 06:05'), [-1.1800, 49.4200], 'engaged', 'Bombs the Utah defences visually under the 3,500-ft ceiling, 06:05-06:24; about 550 tons (Craven & Cate III p. 191).'],
    [T('6 06:24'), [-1.2000, 49.3850], 'engaged', null],
    [T('6 06:40'), [-1.0000, 49.6100], 'gone', null],
  ]),
  U('day-air-eighth-omaha', 'us', 'Eighth Air Force B-24 Liberators on Omaha (329 aircraft)', 'B-24', 'aircraft', null, null, null, [
    [T('6 05:50'), [-0.8700, 49.6150], 'moving', 'Flying in at right angles to the beach, six squadrons abreast, H2S pathfinders leading (Craven & Cate III p. 189).', AIR],
    [T('6 06:00'), [-0.8700, 49.3700], 'engaged', 'Bombing through overcast with a deliberate delay of up to 30 s (Craven & Cate III p. 189; Ellis p. 167); times within 06:00-06:20 an estimate.'],
    [T('6 06:20'), [-0.8600, 49.3250], 'engaged', 'Bombs fall up to three miles inland; the beach defences are untouched (Ellis p. 167).'],
    [T('6 06:35'), [-0.9500, 49.6150], 'gone', null],
  ]),
  ...[
    ['gold', 'Gold', -0.5600, 49.3400],
    ['juno', 'Juno', -0.4400, 49.3350],
    ['sword', 'Sword', -0.3000, 49.2950],
  ].map(([k, name, lon, lat]) => U(`day-air-eighth-${k}`, 'us', `Eighth Air Force heavy bombers on ${name}`, 'B-17', 'aircraft', null, null, null, [
    [T('6 06:30'), [lon, 49.6150], 'moving', 'Over a thousand B-17s and B-24s in all, in waves of 36 abreast (Ellis p. 167).', AIR],
    [T('6 06:40'), [lon, lat], 'engaged', 'From about 06:40 the waves bomb through overcast on pathfinders\' instruments; many bombs fall well inland (Ellis p. 167). Last bombs at H-10.'],
    [T('6 07:15'), [lon, lat - 0.04], 'engaged', null],
    [T('6 07:30'), [lon - 0.05, 49.6150], 'gone', null],
  ])),

  // ---------------- Air: evening ----------------
  U('day-air-keokuk', 'us', 'Glider mission Keokuk: 32 Horsas, 101st Airborne', 'Keokuk', 'aircraft', null, null, null, [
    [T('6 20:40'), [-1.0500, 49.5800], 'moving', 'Took off 18:30; heavily escorted by fighters (wp-en American airborne landings).', AIR],
    [T('6 20:50'), [-1.1700, 49.4100], 'moving', 'Comes in over Utah Beach to limit exposure to ground fire.'],
    [T('6 20:53'), [-1.2622, 49.3725], 'engaged', 'LZ E (Hiesville), seven minutes early; most gliders released early (wp-en American airborne landings).'],
    [T('6 21:05'), [-1.0500, 49.5800], 'gone', null],
  ]),
  U('day-air-elmira-1', 'us', 'Glider mission Elmira, first wave: 82nd Airborne glider artillery', 'Elmira', 'aircraft', null, null, null, [
    [T('6 20:50'), [-1.0800, 49.5800], 'moving', 'Four serials in all; the first pair ten minutes after Keokuk (wp-en American airborne landings).', AIR],
    [T('6 21:03'), [-1.3150, 49.3950], 'engaged', 'Released for LZ W near Les Forges south of Ste-Mère-Église (estimate) under heavy fire from Germans holding part of the zone (wp-en American airborne landings).'],
    [T('6 21:15'), [-1.0800, 49.5800], 'gone', null],
  ]),
  U('day-air-mallard-w', 'gb', 'Operation Mallard, west column: about 100 tugs and gliders (6th Airlanding Brigade)', 'Mallard', 'aircraft', null, null, null, [
    [T('6 20:48'), [-0.2900, 49.6150], 'moving', '"Came in low from the Channel, strongly escorted by fighters" (Ellis p. 204).', AIR],
    [T('6 20:58'), [-0.3000, 49.2833], 'moving', 'Gliders released over Colleville (Ellis p. 204).'],
    [T('6 21:02'), [-0.2786, 49.2550], 'engaged', 'LZ W by the canal north of Bénouville (estimate). The sight halts the 21st Panzer\'s counterattack (Seventh Army log, Ellis p. 204).'],
    [T('6 21:20'), [-0.3300, 49.6150], 'gone', null],
  ]),
  U('day-air-mallard-n', 'gb', 'Operation Mallard, east column: about 140 tugs and gliders (6th Airlanding Brigade)', 'Mallard', 'aircraft', null, null, null, [
    [T('6 20:49'), [-0.2500, 49.6150], 'moving', 'With the west column (Ellis p. 204).', AIR],
    [T('6 21:04'), [-0.2564, 49.2319], 'engaged', 'Gliders land on LZ N at Ranville (Ellis p. 204).'],
    [T('6 21:22'), [-0.2200, 49.6150], 'gone', null],
  ]),
  U('day-air-elmira-2', 'us', 'Glider mission Elmira, second wave: 82nd Airborne', 'Elmira', 'aircraft', null, null, null, [
    [T('6 22:40'), [-1.0800, 49.5800], 'moving', 'At sunset (wp-en American airborne landings).', AIR],
    [T('6 22:55'), [-1.3300, 49.4150], 'engaged', 'Heads for the Eureka beacon on LZ O (estimate) and passes over German positions under severe fire (wp-en American airborne landings).'],
    [T('6 23:10'), [-1.0800, 49.5800], 'gone', null],
  ]),
];

export const people = [
  P('day-marcks', 'Erich Marcks', 'General der Artillerie, commanding LXXXIV Corps (53 on 6 June)', 'de',
    [[START, 'day-lxxxiv-hq']],
    [
      [T('6 00:00'), 'action', 'His staff wish him a happy 53rd birthday while preparing the Rennes war game, in which he was to play the Allies (wp-de Erich Marcks).', null],
      [T('6 01:11'), 'action', 'Richter reports paratroops east of the Orne (wp-de Erich Marcks).', null],
      [T('6 10:15'), 'command', 'Switches the 21st Panzer\'s tank groups west of the Orne against the British 3rd Division (Ellis p. 201; time an estimate between 10:00 and noon).', null],
      [T('7 00:00'), 'action', 'Tells Kraiss that the reserves that could be spared have been sent; he must hold (Harrison p. 334).', null],
    ]),
  P('day-kurt-meyer', 'Kurt Meyer', 'Standartenführer, 25th SS Panzergrenadier Regiment (12th SS)', 'de',
    [[T('6 15:00'), 'day-12ss-meyer'], [T('6 23:40'), [-0.3841, 49.1974]]],
    [
      [T('6 15:00'), 'command', 'Near St-Pierre-sur-Dives, ordered to turn west (Stacey p. 130).', null],
      [T('6 23:50'), 'arrives', 'At the 716th Division\'s bunker in Caen about midnight; conference with Richter and Feuchtinger: "I have been on my way to you for about eight hours; I lay a good four hours in roadside ditches" (Stacey pp. 129-130).', [-0.3841, 49.1974]],
    ]),
  P('day-vian', 'Sir Philip Vian', 'Rear-Admiral, Naval Commander Eastern Task Force (HMS Scylla)', 'gb',
    [[T('6 05:10'), [-0.2800, 49.4000]], [END, [-0.2800, 49.4000]]],
    [[T('6 05:10'), 'arrives', 'Scylla anchored along the swept "Loop" channel off Sword (Talbot, BS39 p. 87); position an estimate. Scylla moved along the front during the day.', [-0.2800, 49.4000]]]),
  P('day-dempsey', 'Miles Dempsey', 'Lieutenant-General, Second Army', 'gb',
    [[T('6 18:00'), [-0.2800, 49.4000]], [T('6 19:30'), [-0.4550, 49.4616]], [END, [-0.4550, 49.4616]]],
    [
      [T('6 18:00'), 'arrives', '"With a small staff, had crossed the Channel during the afternoon. After seeing Admiral Vian he joined Hilary, where he remained until the next morning" (Ellis p. 212). Hours estimated.', [-0.2800, 49.4000]],
      [T('6 19:30'), 'arrives', 'Aboard HMS Hilary at the Juno lowering position (position an estimate).', [-0.4550, 49.4616]],
    ]),
];

export const moments = [
  M(T('6 01:41'), 'Alarm in the Seventh Army', [
    'At 21:15 on 5 June the BBC sent the coded messages to the French Resistance; German radio intelligence caught them, and at 22:33 the Fifteenth Army warned its troops of "invasion within 48 hours". Army Group B passed nothing to the Seventh Army, whose commanders were packing for a map exercise at Rennes; Rommel was at home in Germany (Stacey p. 120; Harrison p. 275).',
    'At 01:30 LXXXIV Corps reported "parachute descents since 0105 hrs" from Caen to the Cotentin. Ten minutes later the Seventh Army ordered Alarmstufe II, the highest alert; the Fifteenth Army followed at 01:45 (Stacey p. 121). Harrison gives 02:15, one hour late: he wrongly assumed German clocks were an hour behind.',
  ], [['BBC messages', '21:15, 5 June'], ['Seventh Army alert', '01:40'], ['Divisional commanders', 'away at Rennes']], [-0.78, 49.30, 110]),
  M(T('6 02:15'), 'Pemsel calls Speidel', [
    'Major-General Max Pemsel, the Seventh Army\'s chief of staff at Le Mans, told Rommel\'s chief of staff, Speidel, at La Roche-Guyon that engines could be heard off the east Cotentin coast and that ships had been located off Cherbourg: in his view the major operation. Speidel disagreed, and so did Rundstedt: "OB West does not consider this to be a major operation" (Ellis pp. 198-199).',
    'At that moment the American flagships were anchoring eleven miles out, unseen: Bayfield off Utah at 02:29, Ancon off Omaha at 02:51 (Morison pp. 92, 119).',
  ], [['Pemsel', 'invasion'], ['Speidel, Rundstedt', 'a diversion']], [-0.85, 49.35, 100]),
  M(T('6 03:09'), '"Ten large craft, seven miles north of Port-en-Bessin"', [
    'The first German report of the fleet reached Admiral Krancke in Paris at 03:09. Now convinced that a large landing was under way, he sent the 5th Torpedo Boat Flotilla out of Le Havre and the S-boats out of Cherbourg (BS39 p. 86, from Krancke\'s diary).',
    'The Cherbourg boats found nothing and came back at first light. The three torpedo boats from Le Havre ran into Force D on the eastern flank at about 05:15, fired fifteen torpedoes from inside the Allied smoke screen and sank the Norwegian destroyer Svenner at 05:30, the only German naval success of the morning (BS39 p. 88).',
  ], [['Svenner', '33 killed, 185 rescued']], [-0.30, 49.45, 50]),
  M(T('6 05:36'), 'The guns open along fifty miles', [
    'Force D opened on the batteries east of the Orne at about 05:30; Warspite engaged Villerville at 30,000 yards (Ellis p. 162). Off Utah, Admiral Deyo opened the bombardment early at 05:36 when shells began to fall near his cruisers; off Omaha the scheduled fire began at 05:50 (Morison pp. 96, 121).',
    'Then the bombers. 269 Marauders bombed Utah visually under the clouds from 06:05; 329 Liberators bombed Omaha through overcast, and to spare the landing craft let their bombs fall up to three miles inland (Craven & Cate III p. 191; Ellis p. 167). Sunrise was at about 06:00.',
  ], [['Sunrise', 'about 06:00'], ['Night bombing of the batteries', '1,056 aircraft, over 5,000 tons']], [-0.70, 49.40, 100]),
  M(T('6 07:12'), 'Five H-hours', [
    'Utah and Omaha landed at 06:30, Gold and Sword at 07:25, Juno at 07:35 and 07:45. At Omaha low water was at 05:25 and high water at 11:00 (Omaha Beachhead p. 36). The first waves had to touch down below Rommel\'s beach obstacles so the engineers could clear them dry-shod, and the tide rises earlier in the west (Ellis pp. 91-92, 166).',
    'Off Juno, rocks had too little water before half tide, so the Canadians waited for the flood. The British gained almost two hours of daylight bombardment, four times as long as the Americans had (Morison p. 183; BS39 p. 25).',
  ], [['Utah, Omaha', '06:30'], ['Gold, Sword', '07:25'], ['Juno', '07:35 / 07:45']], [-0.70, 49.38, 100]),
  M(T('6 14:32'), 'Hitler releases the panzers', [
    'Before 04:45 Rundstedt had ordered the 12th SS forward and Panzer Lehr to get ready, but both were OKW reserve and could not move without Hitler\'s word. OKW held them all morning, under an overcast that would have hidden them from the air. At about 14:30 Hitler released them (Stacey p. 122; Ellis p. 206). Rommel, told by telephone at Herrlingen during the morning, was on the road back to La Roche-Guyon (times from Speidel and Ryan, not checked).',
    'By then the sky had cleared. The 12th SS columns spent hours in roadside ditches; at 22:00 their first units reached Évrecy, and by midnight only Kurt Meyer himself was in Caen. Panzer Lehr, near Le Mans, would not fight until 8 June (Stacey pp. 129-130; wp-en 12th SS).',
  ], [['Refused', 'about 06:30-10:00'], ['Released', 'about 14:30']], [-0.25, 49.14, 60]),
  M(T('6 20:57'), 'Mallard over the Orne', [
    'At about 21:00 some 250 tugs and gliders of the 6th Airlanding Brigade came in low from the Channel, strongly escorted by fighters, one column to the canal by Bénouville, the other to Ranville (Ellis p. 204).',
    'The 21st Panzer\'s spearhead had reached the coast near Lion-sur-Mer. The Seventh Army\'s log records: "Attack by 21st Panzer Division rendered useless by heavily concentrated airborne troops", and the division pulled back toward Cambes (Ellis pp. 204-205).',
  ], [['Gliders', 'about 250']], [-0.28, 49.27, 20]),
  M(T('6 23:52'), 'Midnight', [
    'The full moon rose at about 21:50. In Caen, Kurt Meyer of the 12th SS was at the 716th Division\'s bunker with Richter and Feuchtinger, planning the next day\'s counterattack (Stacey p. 130). At St-Lô, Kraiss of the 352nd reported to Marcks that his coastal positions were a total loss and his casualties about 1,200; Marcks had no more reserves (Harrison p. 334).',
    'Offshore, General Dempsey slept aboard HMS Hilary (Ellis p. 212). German aircraft attacked the anchorages and Ancon was narrowly missed (BS39 App. Q). The Allied armies had lost about 10,000 men (estimates 8,400-10,900), about a third of them killed (Stacey pp. 650-652).',
  ], [['Allied casualties', 'about 10,000'], ['Moonrise', 'about 21:50']], [-0.70, 49.25, 110]),
];

export const posts = [];

// Light and weather (notes section 2). haze: cloud and murk 0-1; sun: daylight reaching the ground 0-1
// (0 before civil twilight, overcast keeps it low in the morning; the sky clears in the afternoon).
export const weather = {
  haze: [
    [START, 0.65], [T('6 02:30'), 0.7], [T('6 05:15'), 0.6], [T('6 07:00'), 0.5], [T('6 10:00'), 0.45],
    [T('6 13:00'), 0.35], [T('6 15:00'), 0.25], [T('6 18:00'), 0.2], [T('6 21:00'), 0.2], [T('6 23:00'), 0.3], [END, 0.35],
  ],
  sun: [
    [START, 0], [T('6 04:17'), 0], [T('6 05:16'), 0.1], [T('6 06:00'), 0.35], [T('6 08:00'), 0.5], [T('6 11:00'), 0.6],
    [T('6 14:00'), 0.75], [T('6 16:00'), 0.9], [T('6 19:00'), 0.85], [T('6 21:00'), 0.55], [T('6 22:05'), 0.2],
    [T('6 22:47'), 0.05], [T('6 23:48'), 0], [END, 0],
  ],
  wind: { from: 290, kmh: 28 },
  text: 'Night 5/6 June: heavy overcast with the nearly full moon breaking through; cloud at about 1,500 ft and ground fog over the western Cotentin. Dawn grey; civil twilight about 05:16, sunrise about 06:00, sunset about 22:05 (computed). Morning overcast inland, half the sky covered over the sea at H-hour, ceiling 3,500 ft over Utah; cloud broke up in the afternoon. Wind west to north-west 10-18 knots all day, waves 3-4 ft off Omaha, up to 6 ft; calmer in the lee of the Cotentin off Utah. Full moon 21:01, moonrise about 21:50, moonset that morning about 05:57.',
  source: 'Harrison p. 300, 333; Morison pp. 92, 119; Omaha Beachhead (1945) pp. 36, 38; BS39 p. 89 and App. Q; Craven & Cate III p. 191; sun and moon computed (notes/day.md section 2).',
};

// Timed fires and bombed places: [name, [lon, lat], radius_m, from, until, text].
export const fires = [
  ['Crisbecq (Fontenay) battery bombed', [-1.2970, 49.4791], 400, T('5 23:31'), T('6 00:20'), 'RAF Bomber Command night attack, about 100 aircraft and 500 tons (Ellis pp. 158-159); minutes an estimate.'],
  ['St-Martin-de-Varreville battery bombed', [-1.2358, 49.4272], 400, T('5 23:48'), T('6 00:35'), 'One of the three batteries bombed early (Ellis p. 158); commune centre stands for the battery; minutes an estimate.'],
  ['Merville battery bombed', [-0.1978, 49.2694], 400, T('6 00:30'), T('6 01:15'), 'Early raid, which hit the 9th Para Bn pathfinders (wp-en Operation Tonga); minutes an estimate.'],
  ['La Pernelle battery bombed', [-1.2975, 49.6206], 400, T('6 03:15'), T('6 04:00'), 'Bombed between 03:15 and 05:00 (Ellis p. 159); minutes an estimate.'],
  ['Maisy battery bombed', [-1.0613, 49.3753], 400, T('6 03:35'), T('6 04:20'), 'Bombed between 03:15 and 05:00 (Ellis p. 159); minutes an estimate.'],
  ['Pointe du Hoc battery bombed', [-0.9889, 49.3958], 400, T('6 03:55'), T('6 04:40'), 'Bombed between 03:15 and 05:00 (Ellis p. 159); minutes an estimate. Texas shelled it again from 05:50 (Morison p. 121).'],
  ['Longues battery bombed', [-0.6948, 49.3447], 400, T('6 04:15'), T('6 05:00'), 'Bombed between 03:15 and 05:00 (Ellis p. 159); minutes an estimate.'],
  ['Mont Fleury battery bombed', [-0.5283, 49.3319], 400, T('6 04:30'), T('6 05:15'), 'Bombed between 03:15 and 05:00 (Ellis p. 159); Ver-sur-Mer stands for the battery; minutes an estimate.'],
  ['Houlgate battery bombed', [-0.0800, 49.3000], 400, T('6 04:40'), T('6 05:25'), 'Bombed between 03:15 and 05:00 (Ellis p. 159); town centre stands for the battery; minutes an estimate.'],
  ['Ouistreham batteries bombed', [-0.2600, 49.2800], 500, T('6 05:00'), T('6 05:45'), '114 Lancasters, 580 tons; seen from Force S as a glow in the east (Ellis p. 161).'],
  ['Burning building by DZ D (Le Port area)', [-1.2500, 49.3200], 150, T('6 01:15'), T('6 03:30'), 'The Germans lit an oil-soaked building to light up the 3/506th\'s drop zone (Harrison p. 286). Place and times are estimates.'],
  ['Brush fire on the Omaha bluff', [-0.8900, 49.3740], 300, T('6 06:15'), T('6 08:30'), 'Company C, 116th Infantry landed in the smoke of a brush fire on the bluffs (Harrison p. 318). Place (between Vierville and Les Moulins) and times are estimates.'],
  ['Caen bombed', [-0.3636, 49.1814], 900, T('6 13:15'), END, 'Eighth Air Force B-24s bombed Caen; only one bridge over the Orne was left intact and the 21st Panzer was delayed passing through (Craven & Cate III p. 192; Harrison p. 332). Start time an estimate (before the 21st Panzer\'s passage in the early afternoon).'],
];
