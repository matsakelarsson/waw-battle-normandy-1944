// Gold and Juno, 6 June 1944: the 50th Division and 47 Commando, the 3rd Canadian Division and 48 Commando,
// Forces G and J with Bombarding Forces K and E, the German defenders and Kampfgruppe Meyer.
// From research/notes/gold-juno.md (Stacey 1960, Ellis 1962, Harrison 1951, Wikipedia). UTC+2 throughout.
import { U, P, M, T } from './lib.mjs';

// Sizes (README "How to draw them").
const WAVES = { frontage_m: 400, depth_m: 600 };
const LINE = { frontage_m: 400, depth_m: 150 };
const COY = { frontage_m: 150, depth_m: 60 };
const BDE = { frontage_m: 1200, depth_m: 600 };
const HQ = { frontage_m: 300, depth_m: 200 };
const CRUISER = { frontage_m: 20, depth_m: 170 };
const DD_ = { frontage_m: 11, depth_m: 110 };
const TRANSPORT = { frontage_m: 18, depth_m: 140 };
const TANKS = { frontage_m: 600, depth_m: 300 };
const TROOP = { frontage_m: 60, depth_m: 40 };

// Lowering positions, reckoned at 7 nautical miles off King and Nan (Stacey p. 97: "seven to eight miles out").
const LOW_G = [-0.5500, 49.4600], LOW_J = [-0.4400, 49.4550];

/** A ship that comes in from the north, takes its station, and stays. */
const shipIn = (lonIn, station, arrive, note) => [
  [T('6 04:30'), [lonIn, 49.6200], 'moving', 'Coming in through the swept channel (time and track an estimate; Ellis p. 164: the convoys reached their lowering positions at about 05:30).', null],
  [T(arrive), station, 'formed', note],
];

export const units = [
  // ───────────────────────── Forces G and J (ships) ─────────────────────────
  U('gj-bulolo', 'gb', 'HMS Bulolo (HQ ship, Force G)', 'Bulolo', 'ship', null, null, 'douglas-pennant', [
    [T('6 04:30'), [-0.5600, 49.6200], 'moving', 'Force G headquarters ship, with XXX Corps and the 50th Division staffs aboard (Ellis pp. 163-164).', TRANSPORT],
    [T('6 05:30'), [-0.5600, 49.4600], 'formed', 'Anchored in the lowering position, Gold (Ellis p. 163; position an estimate).'],
    [T('6 06:20'), [-0.5600, 49.4600], 'moving', 'The Longues battery has been firing at her since before 06:00; she moves seaward (Ellis p. 163).'],
    [T('6 06:50'), [-0.5600, 49.4900], 'formed', 'Out of the battery\'s reach (new position an estimate). XXX Corps HQ stays aboard overnight (Ellis p. 212).'],
    [T('7 01:00'), [-0.5600, 49.4900], 'formed', null],
  ]),
  U('gj-hilary', 'gb', 'HMS Hilary (HQ ship, Force J)', 'Hilary', 'ship', null, null, 'oliver', [
    [T('6 04:30'), [-0.4400, 49.6200], 'moving', 'Force J headquarters ship, with I Corps (Crocker) and the 3rd Canadian Division (Keller) aboard; left Spithead at 19:25 on 5 June (Stacey p. 91).', TRANSPORT],
    [T('6 05:58'), LOW_J, 'formed', 'Anchors at 05:58 (Stacey p. 97). Keller leaves her at 11:45; I Corps HQ and Dempsey are aboard overnight (Stacey p. 111; Ellis p. 212).'],
    [T('7 01:00'), LOW_J, 'formed', null],
  ]),
  U('gj-lsi-g1', 'gb', 'Infantry landing ships, Assault Group G1 (231st Brigade)', 'LSI G1', 'ship', null, null, null, [
    ...shipIn(-0.5900, [-0.5900, 49.4600], '6 05:35', 'Lowering position off Jig; LCAs lowered for the 231st Brigade (position an estimate from Stacey p. 97). Drawn at anchor all day: when the ships sailed home is not in the notes.'),
    [T('7 01:00'), [-0.5900, 49.4600], 'formed', null],
  ].map((p, i) => (i === 0 ? [...p.slice(0, 4), TRANSPORT] : p))),
  U('gj-lsi-g2', 'gb', 'Infantry landing ships, Assault Group G2 (69th Brigade)', 'LSI G2', 'ship', null, null, null, [
    ...shipIn(-0.5300, [-0.5300, 49.4650], '6 05:35', 'Lowering position off King; LCAs lowered for the 69th Brigade (position an estimate from Stacey p. 97). Drawn at anchor all day.'),
    [T('7 01:00'), [-0.5300, 49.4650], 'formed', null],
  ].map((p, i) => (i === 0 ? [...p.slice(0, 4), TRANSPORT] : p))),
  U('gj-lsi-j1', 'gb', 'Infantry landing ships, Assault Group J1 (7th Canadian Brigade)', 'LSI J1', 'ship', null, null, null, [
    ...shipIn(-0.4700, [-0.4700, 49.4550], '6 05:40', 'Lowering position off Mike and Nan Green. "The L.S.I. groups arrived punctually" (Oliver, quoted in Stacey p. 98); among the Force J ships were Invicta, Duke of Wellington and Queen Emma, veterans of Dieppe (Stacey p. 97).'),
    [T('7 01:00'), [-0.4700, 49.4550], 'formed', null],
  ].map((p, i) => (i === 0 ? [...p.slice(0, 4), TRANSPORT] : p))),
  U('gj-prince-david', 'ca', 'HMCS Prince David (infantry landing ship, Group J2)', 'Prince David', 'ship', null, null, null, [
    ...shipIn(-0.4100, [-0.4100, 49.4500], '6 05:40', 'Lowering position off Nan White and Red (an estimate). Her 529th Flotilla carried A Company, Régiment de la Chaudière; only one of her five LCAs reached the beach undamaged (Stacey p. 109).'),
    [T('7 01:00'), [-0.4100, 49.4500], 'formed', null],
  ].map((p, i) => (i === 0 ? [...p.slice(0, 4), TRANSPORT] : p))),

  // Bombarding Force K (Gold): Captain Longley-Cook in Argonaut (Ellis App. II pp. 502, 505).
  U('gj-ajax', 'gb', 'HMS Ajax (cruiser, Bombarding Force K)', 'Ajax', 'ship', null, null, null, [
    // On her station she lies with her head the way she came in (south); the sources give none.
    [T('6 04:30'), [-0.6600, 49.6200], 'moving', 'Bombarding Force K (Ellis App. II p. 505).', CRUISER],
    [T('6 05:20'), [-0.6600, 49.4300], 'formed', 'On her station off Longues (an estimate).', { facing: 180 }],
    [T('6 05:30'), [-0.6600, 49.4300], 'engaged', 'Opens on the Longues battery at 05:30 (Ellis p. 163; WP: 05:37). Two of its four guns are knocked out through the embrasures (Stacey p. 95).', { facing: 180 }],
    [T('6 08:45'), [-0.6600, 49.4300], 'formed', 'Longues silenced at about 08:45, after 179 shells from Ajax and Argonaut (Ellis p. 163).', { facing: 180 }],
    [T('7 01:00'), [-0.6600, 49.4300], 'formed', null, { facing: 180 }],
  ]),
  U('gj-argonaut', 'gb', 'HMS Argonaut (cruiser, flagship of Bombarding Force K)', 'Argonaut', 'ship', null, null, null, [
    [T('6 04:30'), [-0.6300, 49.6200], 'moving', 'Flagship of Bombarding Force K, Captain E. W. L. Longley-Cook (Ellis App. II p. 502).', CRUISER],
    [T('6 05:20'), [-0.6300, 49.4300], 'formed', 'On station (an estimate).'],
    [T('6 08:00'), [-0.6300, 49.4300], 'engaged', 'With Ajax against the Longues battery from 08:00 (WP Longues; Ellis p. 163).'],
    [T('6 08:45'), [-0.6300, 49.4300], 'formed', 'Longues silenced. She also shelled the battery near Vaux-sur-Aure, found deserted in the evening (Ellis p. 210).'],
    [T('7 01:00'), [-0.6300, 49.4300], 'formed', null],
  ]),
  U('gj-orion', 'gb', 'HMS Orion (cruiser, Bombarding Force K)', 'Orion', 'ship', null, null, null, [
    // On her station she lies with her head the way she came in (south); the sources give none.
    [T('6 04:30'), [-0.5500, 49.6200], 'moving', 'Bombarding Force K (Ellis App. II p. 505).', CRUISER],
    [T('6 05:20'), [-0.5500, 49.4200], 'formed', 'On station off King (an estimate).', { facing: 180 }],
    [T('6 05:40'), [-0.5500, 49.4200], 'engaged', 'Registers twelve hits on the Mont Fleury battery, which never fires (Ellis p. 176; time an estimate).', { facing: 180 }],
    [T('6 07:25'), [-0.5500, 49.4200], 'formed', null, { facing: 180 }],
    [T('6 19:30'), [-0.5500, 49.4200], 'engaged', 'Fires on German armour reported between Rucqueville and Brécy: three vehicles hit, the rest scattered; some shells fall among British troops (Ellis p. 211).', { facing: 180 }],
    [T('6 20:40'), [-0.5500, 49.4200], 'formed', null, { facing: 180 }],
    [T('7 01:00'), [-0.5500, 49.4200], 'formed', null, { facing: 180 }],
  ]),
  U('gj-emerald', 'gb', 'HMS Emerald (cruiser, Bombarding Force K)', 'Emerald', 'ship', null, null, null, [
    [T('6 04:30'), [-0.6000, 49.6200], 'moving', 'Bombarding Force K (Ellis App. II p. 505).', CRUISER],
    [T('6 05:20'), [-0.6000, 49.4250], 'formed', 'On station (an estimate).'],
    [T('6 05:45'), [-0.6000, 49.4250], 'engaged', 'Shells the battery south of Arromanches; its four 105 mm guns are abandoned without being fired (Ellis p. 209; time an estimate).'],
    [T('6 07:25'), [-0.6000, 49.4250], 'formed', null],
    [T('7 01:00'), [-0.6000, 49.4250], 'formed', null],
  ]),
  U('gj-flores', 'gb', 'HNLMS Flores (Dutch gunboat, Bombarding Force K)', 'Flores', 'ship', null, null, null, [
    [T('6 04:30'), [-0.5800, 49.6200], 'moving', 'Dutch gunboat, three 5.9-in guns, Bombarding Force K (Ellis App. II p. 505). Her D-Day targets are not in the notes.', { frontage_m: 12, depth_m: 85 }],
    [T('6 05:20'), [-0.5800, 49.4100], 'formed', 'On station (an estimate).'],
    [T('7 01:00'), [-0.5800, 49.4100], 'formed', null],
  ]),
  // Bombarding Force E (Juno): Rear-Admiral Dalrymple-Hamilton in Belfast.
  U('gj-belfast', 'gb', 'HMS Belfast (cruiser, flagship of Bombarding Force E)', 'Belfast', 'ship', null, null, null, [
    // On her station she lies with her head the way she came in (south); the sources give none.
    [T('6 04:30'), [-0.5000, 49.6200], 'moving', 'Flagship of Bombarding Force E, Rear-Admiral F. H. G. Dalrymple-Hamilton (Ellis App. II p. 502).', CRUISER],
    [T('6 05:20'), [-0.5000, 49.4200], 'formed', 'On station (an estimate).', { facing: 180 }],
    [T('6 05:30'), [-0.5000, 49.4200], 'engaged', 'Opens on the Ver-sur-Mer battery at 05:30 (Stacey p. 94); her two-hour bombardment leaves its garrison "with little further will to fight" (Ellis p. 176).', { facing: 180 }],
    [T('6 07:35'), [-0.5000, 49.4200], 'formed', null, { facing: 180 }],
    [T('7 01:00'), [-0.5000, 49.4200], 'formed', null, { facing: 180 }],
  ]),
  U('gj-diadem', 'gb', 'HMS Diadem (cruiser, Bombarding Force E)', 'Diadem', 'ship', null, null, null, [
    [T('6 04:30'), [-0.4400, 49.6200], 'moving', 'Bombarding Force E (Ellis App. II p. 505).', CRUISER],
    [T('6 05:20'), [-0.4400, 49.4200], 'formed', 'On station (an estimate).'],
    [T('6 05:52'), [-0.4400, 49.4200], 'engaged', 'Opens on the Bény-sur-Mer battery at 05:52 (Stacey p. 94); over two hundred 5.25-in shells (Ellis p. 208).'],
    [T('6 07:45'), [-0.4400, 49.4200], 'formed', null],
    [T('7 01:00'), [-0.4400, 49.4200], 'formed', null],
  ]),
  U('gj-kempenfelt', 'gb', 'HMS Kempenfelt (destroyer, Bombarding Force E)', 'Kempenfelt', 'ship', null, null, null, [
    [T('6 04:30'), [-0.4500, 49.6200], 'moving', 'Bombarding Force E (Ellis App. II p. 505).', DD_],
    [T('6 05:40'), [-0.4450, 49.3900], 'formed', 'Inshore off Courseulles (an estimate).'],
    [T('6 06:19'), [-0.4450, 49.3900], 'engaged', 'Fires at an inland battery between Courseulles and Bernières at 06:19 (Stacey p. 95); then on the beach defences.'],
    [T('6 08:15'), [-0.4450, 49.3900], 'formed', null],
    [T('7 01:00'), [-0.4450, 49.3900], 'formed', null],
  ]),
  U('gj-algonquin', 'ca', 'HMCS Algonquin (destroyer, Bombarding Force E)', 'Algonquin', 'ship', null, null, null, [
    [T('6 04:30'), [-0.4200, 49.6200], 'moving', 'One of two Canadian fleet destroyers among the eleven that fired on the Canadian beaches (Stacey p. 97).', DD_],
    [T('6 05:40'), [-0.4200, 49.3850], 'formed', 'Inshore off Nan White (an estimate).'],
    [T('6 07:10'), [-0.4200, 49.3850], 'engaged', 'Beach drenching fire from about H-45 (Stacey pp. 75, 97); Keller called the destroyers\' fire "accurate and sustained".'],
    [T('6 08:10'), [-0.4200, 49.3850], 'formed', null],
    [T('7 01:00'), [-0.4200, 49.3850], 'formed', null],
  ]),
  U('gj-sioux', 'ca', 'HMCS Sioux (destroyer, Bombarding Force E)', 'Sioux', 'ship', null, null, null, [
    [T('6 04:30'), [-0.4000, 49.6200], 'moving', 'Canadian fleet destroyer, Bombarding Force E (Stacey p. 97; Ellis App. II p. 505).', DD_],
    [T('6 05:40'), [-0.3950, 49.3800], 'formed', 'Inshore off Nan Red (an estimate).'],
    [T('6 07:10'), [-0.3950, 49.3800], 'engaged', 'Beach drenching fire on the Saint-Aubin defences from about H-45 (Stacey p. 97).'],
    [T('6 08:10'), [-0.3950, 49.3800], 'formed', null],
    [T('7 01:00'), [-0.3950, 49.3800], 'formed', null],
  ]),

  // ───────────────────────── 50th Division (Gold) ─────────────────────────
  U('gj-1-hamps', 'gb', '1st Battalion, Hampshire Regiment', '1 Hamps', 'infantry', 'battalion', 800, 'nelson-smith', [
    [T('6 06:05'), [-0.5900, 49.4550], 'moving', 'Assault waves leave the lowering position for Jig Green (times and position an estimate; strength: war establishment, Ellis gives none). The run-in by assault craft is about 5 knots (9 km/h), faster than a march.', WAVES],
    [T('6 07:27'), [-0.5780, 49.3423], 'engaged', 'Carried east by wind and tide, touches down nearly opposite les Roquettes; no tanks with them (Ellis p. 174).'],
    [T('6 07:45'), [-0.5780, 49.3420], 'engaged', 'Rushes the customs-house post (WN36) and turns on Le Hamel; the CO, the naval FOO and a battery commander are hit (Ellis p. 174).', LINE],
    [T('6 08:00'), [-0.5836, 49.3370], 'engaged', 'Reserve companies land; an out-flanking attack through Asnelles; the second-in-command is killed soon after taking over (Ellis p. 175).'],
    [T('6 12:00'), [-0.5918, 49.3385], 'engaged', 'Working round to the rear of Le Hamel under Major Warren (WP en Gold; place an estimate).'],
    [T('6 15:00'), [-0.5922, 49.3395], 'engaged', 'An AVRE of 82nd Assault Squadron fires petards into the sanatorium (WP en Gold).'],
    [T('6 16:30'), [-0.5922, 49.3395], 'engaged', 'Le Hamel taken at 16:30 after the casemate was blown in at about 16:00 (Stacey p. 100; WP en Gold).'],
    [T('6 18:00'), [-0.6051, 49.3388], 'engaged', 'WN38 at La Fontaine Saint-Côme, 20 prisoners (WP en Gold).'],
    [T('6 19:30'), [-0.6061, 49.3380], 'engaged', 'D Company takes the radar station, WN39, 30 prisoners (WP en Gold; Ellis p. 209 has it taken earlier).'],
    [T('6 21:00'), [-0.6225, 49.3385], 'formed', 'Arromanches cleared at about 21:00, with the Dorsets (Ellis p. 209).'],
    [T('7 01:00'), [-0.6225, 49.3385], 'formed', null],
  ]),
  U('gj-1-dorset', 'gb', '1st Battalion, Dorsetshire Regiment', '1 Dorset', 'infantry', 'battalion', 800, null, [
    [T('6 06:05'), [-0.5720, 49.4550], 'moving', 'Assault waves leave the lowering position for Jig Red (an estimate). The run-in by assault craft is about 5 knots (9 km/h), faster than a march.', WAVES],
    [T('6 07:25'), [-0.5720, 49.3434], 'engaged', 'Lands east of les Roquettes; flails and AVREs have landed punctually (Ellis p. 175).'],
    [T('6 08:30'), [-0.5653, 49.3285], 'moving', 'A company left as a firm base at les Roquettes; a machine-gun post at Meuvaines taken (Ellis p. 175).', LINE],
    [T('6 10:30'), [-0.5994, 49.3301], 'moving', 'By-passing Le Hamel to the west, by Le Carrefour (Ellis p. 175).'],
    [T('6 12:00'), [-0.6032, 49.3267], 'engaged', 'Buhot and the Puits d\'Hérode position covering Arromanches from the south, "late in the morning" (Ellis p. 175; WP en Gold).'],
    [T('6 17:30'), [-0.6100, 49.3300], 'moving', 'Sets off for Arromanches with naval fire in support (WP en Gold; time an estimate).'],
    [T('6 21:00'), [-0.6200, 49.3360], 'formed', 'Arromanches taken; the west half after a destroyer and 147th Field Regiment fired, cleared about 21:00 (Ellis p. 209).'],
    [T('7 01:00'), [-0.6200, 49.3360], 'formed', null],
  ]),
  U('gj-2-devon', 'gb', '2nd Battalion, Devonshire Regiment', '2 Devon', 'infantry', 'battalion', 800, null, [
    [T('6 06:50'), [-0.5850, 49.4550], 'moving', 'The 231st Brigade\'s reserve battalion leaves the lowering position (an estimate). The run-in by assault craft is about 5 knots (9 km/h), faster than a march.', WAVES],
    [T('6 08:15'), [-0.5879, 49.3397], 'engaged', 'Lands close to Le Hamel at about 08:15, obstacles still intact; one company joins the Hampshires (Ellis p. 175).'],
    [T('6 10:00'), [-0.5850, 49.3330], 'moving', 'Round the south of Asnelles toward Ryes (Ellis p. 175).', LINE],
    [T('6 16:30'), [-0.6225, 49.3125], 'engaged', 'Ryes taken at about 16:30 (WP en Gold).'],
    [T('6 17:30'), [-0.6225, 49.3125], 'moving', null],
    [T('6 20:00'), [-0.6558, 49.3237], 'formed', 'La Rosière occupied; Tracy is full of snipers and the advance is put off to first light (Ellis p. 209).'],
    [T('7 01:00'), [-0.6558, 49.3237], 'formed', null],
  ]),
  U('gj-5-ey', 'gb', '5th Battalion, East Yorkshire Regiment', '5 E Yorks', 'infantry', 'battalion', 800, null, [
    [T('6 06:05'), [-0.5150, 49.4600], 'moving', 'Assault waves leave the lowering position for King Red; a bugler sounds the General Salute as his craft passes the command ship (Ellis p. 169). The run-in by assault craft is about 5 knots (9 km/h), faster than a march.', WAVES],
    [T('6 07:25'), [-0.5150, 49.3448], 'engaged', 'Lands on the outskirts of La Rivière and is pinned under the sea wall; destroyers close in (Ellis p. 176).'],
    [T('6 07:35'), [-0.5100, 49.3435], 'engaged', 'A Westminster Dragoons flail silences the 88 mm casemate; La Rivière takes "several hours" to clear, 45 prisoners, 6 officers and 84 men lost (Ellis p. 176).', LINE],
    [T('6 10:00'), [-0.5100, 49.3435], 'moving', 'La Rivière falls at about 10:00 (Harrison p. 320).'],
    [T('6 10:30'), [-0.5160, 49.3379], 'engaged', 'The strongpoint at the lighthouse: two guns and thirty prisoners (Ellis p. 176).'],
    [T('6 12:00'), [-0.5294, 49.3311], 'moving', 'On toward Ver-sur-Mer (Ellis p. 176).'],
    [T('6 18:00'), [-0.5150, 49.3050], 'moving', 'Securing the 69th Brigade\'s eastern flank toward the Canadians (WP en Gold; place an estimate).'],
    [T('6 20:00'), [-0.5150, 49.3000], 'formed', 'East of Crépon, toward Creully (place an estimate).'],
    [T('7 01:00'), [-0.5150, 49.3000], 'formed', null],
  ]),
  U('gj-6-gh', 'gb', '6th Battalion, Green Howards', '6 GH', 'infantry', 'battalion', 800, null, [
    [T('6 06:05'), [-0.5450, 49.4600], 'moving', 'Assault waves leave the lowering position for King Green (an estimate). The run-in by assault craft is about 5 knots (9 km/h), faster than a march.', WAVES],
    [T('6 07:25'), [-0.5450, 49.3455], 'engaged', 'Lands west of La Rivière (Ellis p. 176).'],
    [T('6 07:45'), [-0.5515, 49.3452], 'engaged', 'Clears the Hable de Heurtot strongpoint with AVRE petards; two tanks charge over the sea wall (Ellis p. 176).', LINE],
    [T('6 08:41'), [-0.5200, 49.3380], 'engaged', 'The Mont Fleury battery taken without resistance; CSM Hollis clears the pillboxes on the way (Ellis p. 176; VC citation). Time an estimate.'],
    [T('6 10:00'), [-0.5653, 49.3281], 'engaged', 'B Company on the Meuvaines ridge, C Company west of Ver (WP en Gold).'],
    [T('6 14:00'), [-0.5506, 49.3164], 'engaged', 'Crépon: a field gun and Spandaus; Hollis again (VC citation; time an estimate).'],
    [T('6 18:00'), [-0.5653, 49.2807], 'engaged', 'Across the Seulles at Saint-Gabriel; the 69th Brigade takes prisoners from Kampfgruppe Meyer there (Ellis p. 210; place an estimate).'],
    [T('6 20:00'), [-0.5600, 49.2750], 'formed', 'South of the Seulles, Saint-Gabriel-Brécy (an estimate).'],
    [T('7 01:00'), [-0.5600, 49.2750], 'formed', null],
  ]),
  U('gj-7-gh', 'gb', '7th Battalion, Green Howards', '7 GH', 'infantry', 'battalion', 800, null, [
    [T('6 07:00'), [-0.5300, 49.4600], 'moving', 'The 69th Brigade\'s reserve battalion leaves the lowering position (an estimate). The run-in by assault craft is about 5 knots (9 km/h), faster than a march.', WAVES],
    [T('6 08:20'), [-0.5300, 49.3452], 'moving', 'Lands at about 08:20 and makes at once for Ver-sur-Mer (Ellis p. 176).', { frontage_m: 100, depth_m: 600 }],
    [T('6 09:30'), [-0.5294, 49.3311], 'moving', 'No enemy in Ver-sur-Mer (Ellis p. 176).'],
    [T('6 10:30'), [-0.5295, 49.3228], 'engaged', 'The Ver battery: four 10 cm gun-howitzers had fired 87 rounds; fifty prisoners (Ellis pp. 176-177).', LINE],
    [T('6 11:30'), [-0.5295, 49.3228], 'moving', null],
    [T('6 15:30'), [-0.5428, 49.2860], 'formed', 'Creully: contact with the Royal Winnipeg Rifles "during the afternoon" (Stacey p. 114, from the 7th Brigade battle log).'],
    [T('7 01:00'), [-0.5428, 49.2860], 'formed', null],
  ]),
  U('gj-151-bde', 'gb', '151st Infantry Brigade (6th, 8th and 9th Durham Light Infantry)', '151 Bde', 'infantry', 'brigade', 2500, 'senior', [
    [T('6 11:00'), [-0.5400, 49.3452], 'moving', 'The first reserve brigade starts landing on King at about 11:00, two hours late (Ellis p. 178; Harrison p. 320).', BDE],
    [T('6 13:00'), [-0.5611, 49.3225], 'formed', 'Assembling near Meuvaines (Ellis p. 210; place an estimate).'],
    [T('6 15:30'), [-0.5611, 49.3225], 'moving', 'Moves off in two groups with the 90th Field Regiment (Ellis p. 210).'],
    [T('6 16:15'), [-0.5506, 49.3164], 'moving', 'Through Crépon: 9 DLI on the Crépon-Bayeux road, 6 DLI with a squadron of 4th/7th DG by Villiers-le-Sec (Ellis p. 210).'],
    [T('6 18:00'), [-0.5750, 49.2950], 'engaged', 'Between Bazenville and Villiers-le-Sec, against Kampfgruppe Meyer (Ellis p. 210; place an estimate).'],
    [T('6 20:30'), [-0.6350, 49.2830], 'formed', 'Advance troops on the Bayeux-Caen road; halted for the night at Sommervieu-Esquay-sur-Seulles (Ellis p. 211).'],
    [T('7 01:00'), [-0.6350, 49.2830], 'formed', null],
  ]),
  U('gj-56-bde', 'gb', '56th Infantry Brigade (2nd Essex, 2nd Gloucestershire, 2nd South Wales Borderers)', '56 Bde', 'infantry', 'brigade', 2500, 'pepper', [
    [T('6 12:00'), [-0.5515, 49.3455], 'moving', 'Due on Jig at 11:00, re-routed: lands near Hable de Heurtot about noon to avoid the fire from Le Hamel (Ellis p. 178).', BDE],
    [T('6 13:30'), [-0.5653, 49.3306], 'moving', 'Moving west toward its assembly area (route an estimate).'],
    [T('6 18:00'), [-0.6119, 49.3195], 'formed', 'Concentrated in the woods between Buhot and Ryes before 18:00 (Ellis p. 210).'],
    [T('6 18:15'), [-0.6119, 49.3195], 'moving', null],
    [T('6 20:30'), [-0.6510, 49.3203], 'moving', 'Through La Rosière, then south astride the Bayeux road (Ellis p. 210).'],
    [T('6 22:00'), [-0.6827, 49.3029], 'moving', 'The Germans fire the Pouligny radar station and decamp (Ellis p. 210).'],
    [T('6 23:45'), [-0.6800, 49.3000], 'formed', 'Halted for the night: 2 SWB at Vaux-sur-Aure (Aure bridge just before midnight), 2 Essex at Saint-Sulpice, 2 Glosters at Magny. Bayeux untaken (Ellis p. 210). Drawn at the middle of the three.'],
    [T('7 01:00'), [-0.6800, 49.3000], 'formed', null],
  ]),
  U('gj-47-cdo', 'gb', 'No. 47 (Royal Marine) Commando', '47 Cdo', 'infantry', 'battalion', 420, 'phillips', [
    [T('6 09:50'), [-0.5804, 49.3391], 'engaged', 'Lands on Jig east of the intended point; obstacle mines sink most of its LCAs; 76 casualties (WP en Gold; Ellis p. 175 says 3 of 5 craft and 43 men lost).', LINE],
    [T('6 11:00'), [-0.5830, 49.3358], 'formed', 'About 300 concentrate at the back of the beach; a wireless set borrowed from 231st Brigade HQ (Ellis p. 175).'],
    [T('6 12:30'), [-0.5830, 49.3358], 'moving', 'Off across country, avoiding contact, for Port-en-Bessin (Ellis p. 176).', { frontage_m: 100, depth_m: 500 }],
    [T('6 14:00'), [-0.5994, 49.3328], 'moving', 'Le Carrefour, on the Meuvaines road: Lt-Col Phillips rejoins (WP en Gold).'],
    [T('6 18:00'), [-0.6526, 49.3228], 'engaged', 'A sharp fight at La Rosière (Ellis p. 209; time an estimate).'],
    [T('6 19:00'), [-0.6526, 49.3228], 'moving', null],
    [T('6 22:30'), [-0.7560, 49.3260], 'formed', 'Point 72, a mile and a half south of Port-en-Bessin, after dark; digs in to attack in the morning (WP en Gold; Ellis p. 210; position an estimate beside Escures).', LINE],
    [T('7 01:00'), [-0.7560, 49.3260], 'formed', null],
  ]),
  U('gj-4-7-dg', 'gb', '4th/7th Royal Dragoon Guards (DD tanks, 8th Armoured Brigade)', '4/7 DG', 'armour', 'regiment', 600, null, [
    [T('6 07:30'), [-0.5320, 49.3452], 'engaged', 'Run directly onto King by their LCTs, not swum, soon after the leading infantry (Ellis p. 177; WP en Gold).', TANKS],
    [T('6 09:00'), [-0.5200, 49.3407], 'engaged', 'With the Green Howards at Mont Fleury (WP en Gold).'],
    [T('6 15:00'), [-0.5200, 49.3407], 'moving', null],
    [T('6 16:30'), [-0.5649, 49.2911], 'moving', 'One squadron with 6 DLI south from Crépon to Villiers-le-Sec, then west toward Bayeux (Ellis p. 210).'],
    [T('6 18:00'), [-0.5587, 49.2787], 'engaged', 'Crossing the Seulles: four tanks lost, to the assault guns near Brécy (Ellis p. 211; Harrison p. 331).'],
    [T('6 20:30'), [-0.6100, 49.2600], 'formed', 'Reporting little resistance for 3,000 yards south toward Saint-Léger (Ellis p. 211; place an estimate).'],
    [T('7 01:00'), [-0.6100, 49.2600], 'formed', null],
  ]),
  U('gj-sry', 'gb', 'Nottinghamshire (Sherwood Rangers) Yeomanry (DD tanks, 8th Armoured Brigade)', 'SRY', 'armour', 'regiment', 600, null, [
    [T('6 08:00'), [-0.5800, 49.3419], 'engaged', 'Brought in late by their LCTs, too rough to swim; many bog down or are knocked out (Ellis p. 174; WP en Gold).', TANKS],
    [T('6 12:00'), [-0.5820, 49.3396], 'engaged', 'With the 231st Brigade around Asnelles (the regiment\'s own day is not in the notes; an estimate).'],
    [T('6 16:30'), [-0.5850, 49.3390], 'moving', 'Le Hamel falls (an estimate).'],
    [T('6 20:00'), [-0.6196, 49.3144], 'formed', 'Ryes area (an estimate).'],
    [T('7 01:00'), [-0.6196, 49.3144], 'formed', null],
  ]),
  U('gj-50-hq', 'gb', '50th (Northumbrian) Division HQ', '50 Div', 'headquarters', 'division', null, 'graham', [
    [T('6 14:00'), [-0.5619, 49.3282], 'formed', 'Battle headquarters ashore "during the day" (Ellis p. 212 map); time and place an estimate, near Meuvaines.', HQ],
    [T('7 01:00'), [-0.5619, 49.3282], 'formed', null],
  ]),

  // ───────────────────────── 3rd Canadian Division (Juno) ─────────────────────────
  U('gj-rwr', 'ca', 'The Royal Winnipeg Rifles', 'R Wpg Rif', 'infantry', 'battalion', 800, null, [
    [T('6 06:20'), [-0.4750, 49.4550], 'moving', 'LCAs lowered from about 06:17 (Ellis p. 180) and away for Mike Red and Green (an estimate). The run-in by assault craft is about 5 knots (9 km/h), faster than a march.', WAVES],
    [T('6 07:49'), [-0.4750, 49.3383], 'engaged', 'Touches down at 07:49, three companies within seven minutes; B Company under fire from 700 yards and hit "while still chest high in water" (Stacey p. 104).'],
    [T('6 08:05'), [-0.4802, 49.3338], 'engaged', 'B Company clears WN31 and the "island", left with 1 officer and 26 men; D Company gaps the minefield at La Valette; A and C start inland (Stacey p. 104).', LINE],
    [T('6 09:30'), [-0.4722, 49.3292], 'moving', 'Graye-sur-Mer cleared (Stacey p. 104).'],
    [T('6 11:00'), [-0.4869, 49.3133], 'moving', 'Banville falls fairly easily (Stacey p. 104).'],
    [T('6 13:00'), [-0.5100, 49.3136], 'engaged', 'Held by machine guns before Sainte-Croix; the 1st Hussars beat them down (Stacey p. 104).'],
    [T('6 14:10'), [-0.5100, 49.3136], 'moving', 'Resistance gives way after the Bren carriers arrive at about 14:00 (WP en Juno).'],
    [T('6 15:00'), [-0.5314, 49.2931], 'moving', 'Over the Seulles at Tierceville (Ellis p. 207).'],
    [T('6 17:00'), [-0.5394, 49.2830], 'formed', 'Consolidated in and around Creully by 17:00 (Stacey p. 104). 128 casualties on the day (Stacey App. B).'],
    [T('7 01:00'), [-0.5394, 49.2830], 'formed', null],
  ]),
  U('gj-cscot-c', 'ca', 'C Company, 1st Battalion, The Canadian Scottish Regiment', 'C/1 C Scot', 'infantry', 'company', 130, null, [
    [T('6 06:20'), [-0.4920, 49.4550], 'moving', 'Attached to the Royal Winnipeg Rifles for the assault (Stacey p. 77). The run-in by assault craft is about 5 knots (9 km/h), faster than a march.', { frontage_m: 150, depth_m: 300 }],
    [T('6 07:50'), [-0.4920, 49.3416], 'engaged', 'Lands on the far right with slight opposition (Stacey p. 104).', COY],
    [T('6 08:20'), [-0.4920, 49.3354], 'engaged', 'The 75 mm casemate north of Vaux: "thanks to the Royal Navy--the pill-box was no more" (Stacey p. 104).'],
    [T('6 09:00'), [-0.4920, 49.3354], 'moving', null],
    [T('6 12:00'), [-0.5095, 49.3142], 'gone', 'Picked up by its own battalion on the way to Sainte-Croix (Stacey p. 106).'],
  ]),
  U('gj-cscot', 'ca', '1st Battalion, The Canadian Scottish Regiment', '1 C Scot R', 'infantry', 'battalion', 670, null, [
    [T('6 08:30'), [-0.4850, 49.3405], 'engaged', 'Three companies reach Mike at about 08:30; mortar fire on the beach, one company held up waiting for an exit to be cleared of mines (Stacey p. 106).', LINE],
    [T('6 09:30'), [-0.4920, 49.3354], 'moving', 'Starts across the grainfields toward Sainte-Croix soon after 09:30, losing men to machine guns (Stacey p. 106).'],
    [T('6 12:00'), [-0.5100, 49.3150], 'engaged', 'Snipers in Sainte-Croix; picks up C Company (Stacey p. 106).'],
    [T('6 14:10'), [-0.5100, 49.3150], 'moving', null],
    [T('6 16:00'), [-0.5117, 49.2931], 'moving', 'Through the Winnipegs at Colombiers-sur-Seulles (Stacey p. 106).'],
    [T('6 20:33'), [-0.5029, 49.2764], 'formed', 'Dug in around Pierrepont on brigade orders, patrols toward Cainet and Le Fresne-Camilly; it "could have gone farther" (Stacey p. 106; 7th Brigade log 20:33). 87 casualties (Stacey App. B).'],
    [T('7 01:00'), [-0.5029, 49.2764], 'formed', null],
  ]),
  U('gj-regina', 'ca', 'The Regina Rifle Regiment', 'Regina Rif', 'infantry', 'battalion', 800, null, [
    [T('6 06:20'), [-0.4590, 49.4550], 'moving', 'Assault waves away for Nan Green (an estimate).', WAVES],
    [T('6 08:09'), [-0.4556, 49.3372], 'engaged', 'A Company touches down at 08:09 opposite the Courseulles strongpoint; B Company at 08:15 to its east. The DD tanks are already ashore (Stacey pp. 103, 105).'],
    [T('6 08:55'), [-0.4570, 49.3355], 'engaged', 'D Company, late, loses craft on mined obstacles; 49 survivors reach the beach (Stacey p. 105).', LINE],
    [T('6 12:00'), [-0.4578, 49.3330], 'engaged', 'The Germans filter back into WN29 through tunnels; it is cleared again, block by block (Stacey p. 105).'],
    [T('6 13:30'), [-0.4578, 49.3330], 'moving', null],
    [T('6 15:00'), [-0.4626, 49.3042], 'formed', 'Concentrating at Reviers through the afternoon (Stacey p. 105).'],
    [T('6 17:00'), [-0.4626, 49.3042], 'moving', 'Advances south from Reviers about 17:00 (Stacey p. 105).'],
    [T('6 18:30'), [-0.4553, 49.2769], 'engaged', 'Shelled by 88s near Fontaine-Henry (Ellis p. 207).'],
    [T('6 20:00'), [-0.4864, 49.2611], 'formed', 'Fontaine-Henry and Le Fresne-Camilly in hand before 20:00 (Stacey p. 105).'],
    [T('6 21:00'), [-0.4864, 49.2611], 'moving', 'Hands Le Fresne-Camilly to the Canadian Scottish (Stacey p. 106).'],
    [T('6 22:00'), [-0.4700, 49.2700], 'formed', 'For the night between Fontaine-Henry and Le Fresne-Camilly (Ellis p. 209; place an estimate). 108 casualties (Stacey App. B).'],
    [T('7 01:00'), [-0.4700, 49.2700], 'formed', null],
  ]),
  U('gj-qor', 'ca', 'The Queen\'s Own Rifles of Canada', 'QOR of C', 'infantry', 'battalion', 800, null, [
    [T('6 06:30'), [-0.4200, 49.4500], 'moving', 'Assault waves away for Nan White (an estimate).', WAVES],
    [T('6 08:12'), [-0.4200, 49.3354], 'engaged', 'Lands 200 yards east of its place; B Company in front of the Bernières strongpoint: 65 casualties in minutes (Stacey p. 108; WP en Juno 08:12).'],
    [T('6 08:20'), [-0.4224, 49.3345], 'engaged', 'Herbert, Tessier and Chicoski put the pillbox out with grenades and Sten guns; the strongpoint is opened (Stacey p. 108).', LINE],
    [T('6 09:00'), [-0.4219, 49.3268], 'formed', 'Reserve companies through to the south edge of Bernières (Stacey p. 108).'],
    [T('6 14:00'), [-0.4219, 49.3268], 'engaged', 'Held at the edge of Bernières by snipers and anti-tank fire from Bény (WP en Juno).'],
    [T('6 15:10'), [-0.4219, 49.3290], 'moving', 'Leads the battalion south toward Anguerny (Stacey p. 108; time an estimate).'],
    [T('6 17:30'), [-0.3969, 49.2664], 'engaged', 'Anguerny entered (WP en Juno; Ellis p. 208).'],
    [T('6 22:00'), [-0.3919, 49.2520], 'engaged', 'Nearing Anisy; skirmishes until nearly midnight (Ellis p. 208).'],
    [T('6 23:50'), [-0.3950, 49.2600], 'formed', 'Anguerny-Anisy for the night. 143 casualties, the most of any Canadian battalion (Stacey p. 112).'],
    [T('7 01:00'), [-0.3950, 49.2600], 'formed', null],
  ]),
  U('gj-nshore', 'ca', 'The North Shore (New Brunswick) Regiment', 'N Shore R', 'infantry', 'battalion', 800, null, [
    [T('6 06:30'), [-0.3930, 49.4500], 'moving', 'Assault waves away for Nan Red (an estimate).', WAVES],
    [T('6 08:10'), [-0.3930, 49.3318], 'engaged', 'Touches down at 08:10 (08:05 by B Company\'s commander); the Saint-Aubin strongpoint "appeared not to have been touched" (Stacey p. 108).'],
    [T('6 08:30'), [-0.3886, 49.3292], 'engaged', 'C and D Companies land; D secures the south end of Saint-Aubin (Stacey p. 109).', LINE],
    [T('6 11:15'), [-0.3886, 49.3292], 'moving', 'The strongpoint area cleared by 11:15, though sniping goes on till evening (Stacey p. 108).'],
    [T('6 12:15'), [-0.4077, 49.3073], 'engaged', 'Tailleville: the enemy, well dug in, fights "long and hard" (Stacey p. 109; Ellis p. 208).'],
    [T('6 20:00'), [-0.4077, 49.3073], 'engaged', null],
    [T('6 20:10'), [-0.4087, 49.3061], 'formed', 'Tailleville cleared, over 60 prisoners; logged at Division at 20:10 (Stacey p. 109). 125 casualties (Stacey App. B).'],
    [T('7 01:00'), [-0.4087, 49.3061], 'formed', null],
  ]),
  U('gj-chaud', 'ca', 'Le Régiment de la Chaudière', 'R de Chaud', 'infantry', 'battalion', 800, null, [
    [T('6 08:30'), [-0.4220, 49.3354], 'engaged', 'Lands at Bernières from about 08:30; A Company\'s LCAs founder on the obstacles and the men swim ashore; held at the sea wall (Stacey p. 109).', LINE],
    [T('6 10:00'), [-0.4212, 49.3285], 'formed', 'Assembled in the wood on the south edge of Bernières (Stacey p. 109; Ellis p. 208).'],
    [T('6 13:56'), [-0.4212, 49.3285], 'moving', 'Still in the assembly area at 13:56, then south with A Squadron, Fort Garry Horse (Stacey p. 109).'],
    [T('6 15:00'), [-0.4339, 49.2927], 'engaged', 'Bény-sur-Mer and its battery taken, about fifty prisoners (Ellis p. 208 says 14:30; Stacey p. 109 mid-afternoon; drawn at about 15:00).'],
    [T('6 16:10'), [-0.4339, 49.2927], 'moving', 'South from Bény with the Fort Garry Horse (Ellis p. 208).'],
    [T('6 17:10'), [-0.4235, 49.2797], 'moving', 'Basly (Ellis p. 208).'],
    [T('6 17:45'), [-0.4098, 49.2663], 'formed', 'Colomby-sur-Thaon seized (Ellis p. 208). 105 casualties (Stacey App. B).'],
    [T('7 01:00'), [-0.4098, 49.2663], 'formed', null],
  ]),
  U('gj-nnsh', 'ca', 'The North Nova Scotia Highlanders', 'N N S Highrs', 'infantry', 'battalion', 800, null, [
    [T('6 11:40'), [-0.4220, 49.3354], 'moving', 'The 9th Brigade lands from its LCI(L)s, all on Nan White; "Beaches crowded, standing off waiting to land" (Stacey p. 110).', { frontage_m: 100, depth_m: 600 }],
    [T('6 12:20'), [-0.4273, 49.3282], 'formed', 'Halted on the outskirts of Bernières in the congestion (Stacey pp. 110-111).'],
    [T('6 16:05'), [-0.4273, 49.3282], 'moving', 'Leads off toward Bény at 16:05 (Stacey p. 111).'],
    [T('6 16:45'), [-0.4380, 49.2959], 'formed', 'Assembled at Bény, under mortar fire (WP en Juno).'],
    [T('6 18:20'), [-0.4380, 49.2959], 'moving', 'Advanced guard moves off at 18:20, three companies riding the Sherbrookes\' tanks (Stacey p. 111).'],
    [T('6 20:31'), [-0.4117, 49.2640], 'engaged', 'A Company meets opposition near Colomby-sur-Thaon (Stacey p. 111; time an estimate).'],
    [T('6 21:23'), [-0.4094, 49.2420], 'engaged', 'Resistance at Villons-les-Buissons; too late to reach Carpiquet before dark (Stacey p. 111; time an estimate).'],
    [T('6 22:30'), [-0.3955, 49.2462], 'formed', 'Infantry and tanks "formed a fortress" at the Anisy-Villons road on the Courseulles-Caen road (Stacey p. 111; Ellis p. 209). About 5 km from Caen.'],
    [T('7 01:00'), [-0.3955, 49.2462], 'formed', null],
  ]),
  U('gj-hli', 'ca', 'The Highland Light Infantry of Canada', 'HLI of C', 'infantry', 'battalion', 800, null, [
    [T('6 11:50'), [-0.4249, 49.3335], 'moving', 'Lands on Nan White behind the North Novas (Stacey p. 110; time an estimate).', { frontage_m: 100, depth_m: 600 }],
    [T('6 12:30'), [-0.4298, 49.3285], 'formed', 'Waiting on the outskirts of Bernières (Stacey p. 111).'],
    [T('6 16:30'), [-0.4298, 49.3285], 'moving', 'Follows the North Novas toward Bény (Stacey p. 111).'],
    [T('6 19:00'), [-0.4360, 49.2930], 'formed', 'In the Bény assembly area for the night; the brigade was "not all there till after seven o\'clock" (Ellis p. 208).'],
    [T('7 01:00'), [-0.4360, 49.2930], 'formed', null],
  ]),
  U('gj-sdg', 'ca', 'The Stormont, Dundas and Glengarry Highlanders', 'SD&G Highrs', 'infantry', 'battalion', 800, null, [
    [T('6 12:00'), [-0.4200, 49.3360], 'moving', 'Lands on Nan White (Stacey p. 110; time an estimate).', { frontage_m: 100, depth_m: 600 }],
    [T('6 12:40'), [-0.4168, 49.3289], 'formed', 'Waiting on the outskirts of Bernières (Stacey p. 111).'],
    [T('6 16:40'), [-0.4168, 49.3289], 'moving', 'Follows toward Bény (Stacey p. 111).'],
    [T('6 19:10'), [-0.4310, 49.2920], 'formed', 'Bény assembly area for the night (Stacey p. 111; Ellis p. 208).'],
    [T('7 01:00'), [-0.4310, 49.2920], 'formed', null],
  ]),
  U('gj-1h', 'ca', '6th Armoured Regiment (1st Hussars)', '1 H', 'armour', 'regiment', 600, null, [
    [T('6 07:25'), [-0.4650, 49.3650], 'moving', 'B Squadron launched about 4,000 yards out, A Squadron at about 1,500; seven DD tanks sink on the run-in (Stacey p. 103).', TANKS],
    [T('6 07:58'), [-0.4620, 49.3368], 'engaged', 'B Squadron: 14 tanks on Nan Green, "POPCORN" logged at 07:58, ahead of the infantry; A Squadron on Mike, six minutes after the Winnipegs. They stop in the water and fire on the pillboxes (Stacey pp. 103-104).'],
    [T('6 11:00'), [-0.4700, 49.3300], 'moving', 'Off the beach by the Mike Red causeway (Ellis p. 182; Stacey p. 106).'],
    [T('6 13:00'), [-0.5035, 49.3142], 'engaged', 'With the Winnipegs at Sainte-Croix, "with cool disregard" of mines and anti-tank guns (Stacey p. 104).'],
    [T('6 16:30'), [-0.4642, 49.3000], 'moving', 'With the Reginas south from Reviers (Ellis p. 207).'],
    [T('6 18:30'), [-0.4570, 49.2769], 'engaged', 'Near Fontaine-Henry under 88 fire (Ellis p. 207).'],
    [T('6 22:00'), [-0.5029, 49.2740], 'formed', 'The whole regiment harbours at Pierrepont (Stacey p. 111). 43 casualties (Stacey App. B).'],
    [T('7 01:00'), [-0.5029, 49.2740], 'formed', null],
  ]),
  U('gj-1h-mccormick', 'ca', '1st Hussars, C Squadron, No. 2 Troop (Lieutenant McCormick)', 'McCormick', 'armour', 'company', 15, 'mccormick', [
    [T('6 17:00'), [-0.5394, 49.2830], 'moving', 'Helps the Winnipegs through Creully and "just kept on going" (Stacey p. 112). Three Shermans (WP en Juno). Times from here are an estimate: the sources say only "earlier in the evening".', TROOP],
    [T('6 18:00'), [-0.4837, 49.2492], 'moving', 'Through Camilly (Stacey p. 112).'],
    [T('6 18:45'), [-0.5183, 49.2380], 'engaged', 'North edge of Secqueville-en-Bessin: shoots up a scout car and parties of infantry; a German soldier salutes McCormick (Stacey p. 112).'],
    [T('6 19:15'), [-0.5127, 49.2051], 'moving', 'The Bayeux-Caen railway at Bretteville-l\'Orgueilleuse, the final objective (Ellis p. 209: two troops, almost to Carpiquet; Stacey stops at Secqueville).'],
    [T('6 20:45'), [-0.4837, 49.2492], 'formed', 'Finding no one following, back to the squadron at Camilly about an hour and a half later (Ellis p. 209; WP en Juno).'],
    [T('7 01:00'), [-0.4837, 49.2492], 'formed', null],
  ]),
  U('gj-fgh', 'ca', '10th Armoured Regiment (The Fort Garry Horse)', 'FGH', 'armour', 'regiment', 600, null, [
    [T('6 07:55'), [-0.4100, 49.3500], 'moving', 'Launched close inshore and swum or waded in, "really a wet wade" (Stacey p. 107); one LCT with four tanks sunk by shellfire (Ellis p. 182).', TANKS],
    [T('6 08:10'), [-0.4100, 49.3350], 'engaged', 'The LCTs touch down at 08:10 and the tanks wade in behind the infantry: B Squadron with the QOR, C with the North Shore; 34 arrive (Stacey p. 107; Ellis p. 182).'],
    [T('6 11:30'), [-0.4100, 49.3350], 'moving', null],
    [T('6 12:00'), [-0.4219, 49.3247], 'moving', 'A Squadron with the Chaudières (Ellis p. 208).'],
    [T('6 15:00'), [-0.4339, 49.2920], 'engaged', 'Bény-sur-Mer (Ellis p. 208).'],
    [T('6 17:10'), [-0.4235, 49.2780], 'engaged', 'Basly and Colomby (Ellis p. 208).'],
    [T('6 22:00'), [-0.4300, 49.2850], 'formed', 'Harbours between Bény and Basly (Stacey p. 111). 25 casualties (Stacey App. B).'],
    [T('7 01:00'), [-0.4300, 49.2850], 'formed', null],
  ]),
  U('gj-sherb', 'ca', '27th Armoured Regiment (The Sherbrooke Fusiliers Regiment)', 'Sher Fus', 'armour', 'regiment', 600, null, [
    [T('6 12:00'), [-0.4240, 49.3363], 'moving', 'Lands at Bernières with the 9th Brigade (Ellis p. 183; time an estimate).', TANKS],
    [T('6 12:40'), [-0.4284, 49.3331], 'formed', 'De-waterproofing near Bernières (an estimate).'],
    [T('6 16:05'), [-0.4284, 49.3331], 'moving', 'With the North Novas toward Bény (Stacey p. 111).'],
    [T('6 16:45'), [-0.4252, 49.2938], 'formed', 'Bény (WP en Juno).'],
    [T('6 18:20'), [-0.4252, 49.2938], 'moving', 'Advanced guard with the North Novas aboard (Stacey p. 111).'],
    [T('6 21:23'), [-0.4142, 49.2421], 'engaged', 'Villons-les-Buissons (Stacey p. 111).'],
    [T('6 22:30'), [-0.4020, 49.2460], 'formed', 'In the "fortress" with the North Novas (Stacey p. 111).'],
    [T('7 01:00'), [-0.4020, 49.2460], 'formed', null],
  ]),
  U('gj-48-cdo', 'gb', 'No. 48 (Royal Marine) Commando', '48 Cdo', 'infantry', 'battalion', 400, 'moulton', [
    [T('6 08:43'), [-0.3880, 49.3307], 'engaged', 'Lands at 08:43 opposite and just east of the Saint-Aubin strongpoint from wooden LCI(S)s, several mined or hit; heavy fire as they rush the sea wall (Stacey p. 114; Ellis p. 183).', LINE],
    [T('6 10:30'), [-0.3880, 49.3304], 'moving', 'Little more than two hundred, about half its strength, set off east for Langrune (Ellis p. 183).'],
    [T('6 14:00'), [-0.3745, 49.3255], 'engaged', 'Attacks on the fortified houses of WN26, with a troop of Centaurs and fire from support craft (Ellis p. 208; WP en Juno; time an estimate).'],
    [T('6 21:30'), [-0.3750, 49.3250], 'formed', 'Called off at nightfall on reports of 21st Panzer massing; Langrune still holds (WP en Juno). About two and a half miles still separate Juno from Sword (Ellis p. 208).'],
    [T('7 01:00'), [-0.3750, 49.3250], 'formed', null],
  ]),
  U('gj-12-fd', 'ca', '12th Field Regiment, RCA (self-propelled)', '12 Fd', 'artillery', 'regiment', 600, null, [
    [T('6 09:00'), [-0.4700, 49.3376], 'engaged', 'Lt-Col Webb brings the guns ashore and fires from the beach itself, exits still blocked (Stacey p. 106). 24 Priests.', { frontage_m: 400, depth_m: 100 }],
    [T('6 16:00'), [-0.4700, 49.3376], 'moving', null],
    [T('6 17:00'), [-0.4985, 49.3135], 'formed', 'In its planned gun area between Sainte-Croix and Banville by late afternoon; the 13th beside it (Stacey p. 106).'],
    [T('7 01:00'), [-0.4985, 49.3135], 'formed', null],
  ]),
  U('gj-3cdn-hq', 'ca', '3rd Canadian Infantry Division HQ', '3 Cdn Div', 'headquarters', 'division', null, 'keller', [
    [T('6 12:30'), [-0.4219, 49.3310], 'formed', 'Set up in a small orchard at Bernières after Keller leaves Hilary at 11:45; conference at 14:35; orders for the night at 21:15 (Stacey p. 111).', HQ],
    [T('7 01:00'), [-0.4219, 49.3310], 'formed', null],
  ]),

  // ───────────────────────── German defenders ─────────────────────────
  U('gj-de-916-hamel', 'de', 'Elements of I. Bataillon, Grenadier-Regiment 916 (352nd Division), Le Hamel', 'I/916', 'infantry', 'company', 150, null, [
    [T('5 23:00'), [-0.5883, 49.3405], 'formed', 'About a company with mortars, MGs, two anti-tank guns and a 75 mm casemate walled to seaward (Ellis p. 171; Harrison p. 320; WP gives the 726th instead).', COY],
    [T('6 07:27'), [-0.5883, 49.3405], 'engaged', 'Sweeps Jig in enfilade; left out of the run-in shoot (Ellis p. 174).'],
    [T('6 16:30'), [-0.5883, 49.3405], 'destroyed', 'Le Hamel taken; few surrendered (Stacey p. 100; WP en Gold).'],
  ]),
  U('gj-de-441', 'de', 'Ost-Bataillon 441', 'Ost 441', 'infantry', 'battalion', 800, null, [
    [T('5 23:00'), [-0.5300, 49.3420], 'formed', 'Holds the coast from Asnelles to just west of Graye (WN33-35) with a company of II./736 (Stacey p. 66). Strength an estimate; drawn at the middle of the stretch.', { facing: 0, frontage_m: 3000, depth_m: 300 }],
    [T('6 07:25'), [-0.5300, 49.3420], 'engaged', 'The 69th Brigade lands on King (Ellis p. 176).'],
    [T('6 10:00'), [-0.5300, 49.3420], 'routed', 'When La Rivière falls at about 10:00 the 441st "broke and pulled out, leaving the road to Bayeux open" (Harrison p. 320; Stacey p. 66: "it nevertheless ran away").'],
    [T('6 11:00'), [-0.5250, 49.3150], 'routed', 'Falling back inland (an estimate).', { frontage_m: 500, depth_m: 250 }],
    [T('6 12:00'), [-0.5250, 49.3000], 'gone', 'No longer a fighting unit (an estimate).'],
  ]),
  U('gj-de-726-res', 'de', 'Grenadier-Regiment 726, reserve battalion', '–/726', 'infantry', 'battalion', 700, null, [
    [T('5 23:00'), [-0.5506, 49.3164], 'formed', 'In immediate reserve behind the 441st, near Crépon (Stacey p. 66; WP en Gold). Which battalion is not settled; strength an estimate.', LINE],
    [T('6 10:30'), [-0.5506, 49.3164], 'moving', null],
    [T('6 12:00'), [-0.5300, 49.3000], 'engaged', 'Field positions in front of the Canadians and the 69th Brigade (place an estimate).'],
    [T('6 16:00'), [-0.5653, 49.2790], 'routed', 'Three companies of the 726th withdraw "in some disorder" before the Canadian advance (Ellis p. 207).'],
    [T('6 18:00'), [-0.5700, 49.2600], 'gone', 'Its remnants are told to hold Coulombs-Asnelles that evening (Harrison p. 331); not drawn further.'],
  ]),
  U('gj-de-7-736', 'de', '7. Kompanie, Grenadier-Regiment 736 (Courseulles west, WN31)', '7/736', 'infantry', 'company', 150, null, [
    [T('5 23:00'), [-0.4650, 49.3368], 'formed', 'Holds the Mike sector (WP en Juno).', COY],
    [T('6 07:49'), [-0.4650, 49.3368], 'engaged', 'Machine-gun, shell and mortar fire on B Company, Royal Winnipeg Rifles, from 700 yards out (Stacey p. 104).'],
    [T('6 09:00'), [-0.4650, 49.3368], 'destroyed', 'Guns knocked out by tank fire at close range; MG posts give up when surrounded (Stacey p. 104).'],
  ]),
  U('gj-de-6-736', 'de', '6. Kompanie, Grenadier-Regiment 736 (Courseulles, WN29-30)', '6/736', 'infantry', 'company', 150, null, [
    [T('5 23:00'), [-0.4590, 49.3360], 'formed', 'Courseulles east of the harbour: 75 mm, 88 mm and 50 mm guns (WP en Juno; Stacey p. 105).', COY],
    [T('6 07:58'), [-0.4590, 49.3360], 'engaged', 'The 75 mm fires some 200 rounds before a DD tank hits it (Stacey p. 105).'],
    [T('6 14:00'), [-0.4590, 49.3360], 'destroyed', 'Back into its positions through tunnels and out again; Courseulles not taken until "well into the afternoon" (Stacey p. 105; Ellis p. 181).'],
  ]),
  U('gj-de-5-736', 'de', '5. Kompanie, Grenadier-Regiment 736 (Bernières, WN28)', '5/736', 'infantry', 'company', 150, null, [
    [T('5 23:00'), [-0.4224, 49.3350], 'formed', 'Bernières seafront: two 50 mm anti-tank guns, two heavy mortars, eight MGs (Ellis p. 182; WP en Juno).', COY],
    [T('6 08:12'), [-0.4224, 49.3350], 'engaged', 'Its fire costs B Company, QOR, 65 men in minutes (Stacey p. 108).'],
    [T('6 08:40'), [-0.4224, 49.3350], 'routed', 'The 50 mm guns taken after about 15 minutes; the rest surrenders once attacked from the flank (Stacey p. 108; Ellis p. 183).'],
    [T('6 09:00'), [-0.4224, 49.3350], 'destroyed', 'Mopped up (Stacey p. 108).'],
  ]),
  U('gj-de-9-736', 'de', '9. Kompanie, Grenadier-Regiment 736 (Saint-Aubin, WN27)', '9/736', 'infantry', 'company', 150, null, [
    [T('5 23:00'), [-0.3910, 49.3310], 'formed', 'Saint-Aubin strongpoint with a 50 mm gun (WP en Juno; Stacey p. 108).', COY],
    [T('6 08:10'), [-0.3910, 49.3310], 'engaged', 'The 50 mm knocks out the first DD tanks and fires about 70 rounds (Stacey p. 108).'],
    [T('6 18:00'), [-0.3910, 49.3310], 'destroyed', 'Gives in at about 18:00, by B Company\'s commander (Stacey p. 108).'],
  ]),
  U('gj-de-wn26', 'de', 'Platoon of Grenadier-Regiment 736, Langrune (WN26)', 'WN26', 'infantry', 'company', 50, null, [
    [T('5 23:00'), [-0.3717, 49.3250], 'formed', '"A reinforced platoon from the 736th Grenadiers" in fortified houses with 50 mm guns (WP en Juno).', COY],
    [T('6 14:00'), [-0.3717, 49.3250], 'engaged', 'Holds against 48 Commando (WP en Juno; Ellis p. 208).'],
    [T('7 01:00'), [-0.3717, 49.3250], 'engaged', 'Still holding; taken on 7 or 8 June (WP en Juno).'],
  ]),
  U('gj-de-ii-736', 'de', 'II. Bataillon, Grenadier-Regiment 736: headquarters and reserve company, Tailleville', 'II/736', 'infantry', 'company', 200, null, [
    [T('5 23:00'), [-0.4087, 49.3061], 'formed', '"A battalion headquarters and a company of the 736th" in shelters connected by tunnels (Ellis p. 208; that it is II./736 is an inference).', COY],
    [T('6 12:15'), [-0.4087, 49.3061], 'engaged', 'Against the North Shore Regiment (Stacey p. 109).'],
    [T('6 20:10'), [-0.4087, 49.3061], 'destroyed', 'Tailleville cleared, over 60 prisoners (Stacey p. 109).'],
  ]),
  // Kampfgruppe Meyer: Harrison's German times are taken one hour earlier (coordinator's decision); Bazenville at 17:00.
  U('gj-de-kgm-i-915', 'de', 'Kampfgruppe Meyer: I. Bataillon, Grenadier-Regiment 915', 'KG Meyer I/915', 'infantry', 'battalion', 700, 'meyer', [
    [T('5 23:00'), [-0.6600, 49.2600], 'formed', 'LXXXIV Corps reserve near Bayeux, practised in a counterthrust toward Crépon (Harrison p. 320). Place an estimate; strength an estimate (WP gives 2,700 for the whole Kampfgruppe).', LINE],
    [T('6 03:00'), [-0.6600, 49.2600], 'moving', 'Ordered west against reported airborne landings between the Vire and the Douve (Harrison p. 320: 04:00, taken an hour earlier).', { frontage_m: 100, depth_m: 1500 }],
    [T('6 07:30'), [-1.0032, 49.1991], 'formed', 'Nearly five miles west of the Forêt de Cerisy; the landings there prove a false report (Harrison p. 320; place an estimate).'],
    [T('6 08:30'), [-1.0032, 49.1991], 'moving', 'Recalled to counter-attack toward Crépon: almost twenty miles back, on foot, bicycles and French lorries (Harrison p. 320). II./915 is split off for Omaha.'],
    [T('6 13:30'), [-0.7028, 49.2794], 'moving', 'Through Bayeux, under air attack (route an estimate).'],
    [T('6 17:00'), [-0.5850, 49.3020], 'engaged', 'Reaches Bazenville to find the British already there; under Meyer himself it brushes with them and makes no concerted attack (Harrison p. 331; Ellis p. 210).', LINE],
    [T('6 18:30'), [-0.5850, 49.3020], 'routed', 'Meyer killed; the battalion loses touch with the rest for hours (Harrison p. 331).'],
    [T('6 20:00'), [-0.5850, 49.3000], 'destroyed', 'Of the whole Kampfgruppe only about ninety men escape (Harrison p. 331; Ellis p. 211).'],
  ]),
  U('gj-de-kgm-fus-352', 'de', 'Kampfgruppe Meyer: Füsilier-Bataillon 352', 'Füs 352', 'infantry', 'battalion', 600, null, [
    [T('5 23:00'), [-0.6688, 49.2540], 'formed', 'With Grenadier-Regiment 915 in corps reserve near Bayeux (Harrison p. 330 n. 92; place an estimate).', LINE],
    [T('6 03:00'), [-0.6688, 49.2540], 'moving', 'West with the regiment (Harrison p. 320, an hour earlier).', { frontage_m: 100, depth_m: 1500 }],
    [T('6 07:30'), [-0.9955, 49.1938], 'formed', 'West of the Forêt de Cerisy (an estimate).'],
    [T('6 08:30'), [-0.9955, 49.1938], 'moving', 'Recalled east (Harrison p. 320).'],
    [T('6 13:30'), [-0.7000, 49.2760], 'moving', 'Through Bayeux (an estimate).'],
    [T('6 17:00'), [-0.5649, 49.2900], 'engaged', 'Villiers-le-Sec, the right of the Kampfgruppe (Ellis p. 210; Harrison p. 330).', LINE],
    [T('6 17:50'), [-0.5653, 49.2770], 'routed', 'Falls back to Saint-Gabriel; some are taken there by the 69th Brigade, already south of the river (Harrison p. 331; Ellis p. 210).'],
    [T('6 20:00'), [-0.5743, 49.2642], 'destroyed', 'Broken around Brécy (Harrison p. 331).'],
  ]),
  U('gj-de-kgm-stug', 'de', 'Kampfgruppe Meyer: 1352nd Assault Gun Company (10 assault guns)', 'StuG 1352', 'armour', 'company', 100, null, [
    [T('5 23:00'), [-0.6700, 49.2632], 'formed', 'Ten assault guns with Grenadier-Regiment 915 (Harrison p. 330 n. 92; Ellis p. 210 calls them guns of the 352nd Anti-tank Battalion). Place an estimate.', { frontage_m: 200, depth_m: 100 }],
    [T('6 03:00'), [-0.6700, 49.2632], 'moving', 'West with the regiment (an estimate).'],
    [T('6 07:30'), [-0.9936, 49.2026], 'formed', 'West of the Forêt de Cerisy (an estimate).'],
    [T('6 08:30'), [-0.9936, 49.2026], 'moving', 'Recalled east (Harrison p. 320).'],
    [T('6 14:00'), [-0.7000, 49.2780], 'moving', 'Through Bayeux (an estimate).'],
    [T('6 17:20'), [-0.5653, 49.2770], 'formed', 'Joins the right-hand units at Saint-Gabriel (Harrison p. 331).'],
    [T('6 17:40'), [-0.5653, 49.2770], 'moving', null],
    [T('6 18:00'), [-0.5743, 49.2642], 'engaged', 'Knocks out four British tanks near Brécy, the Kampfgruppe\'s only success (Harrison p. 331).'],
    [T('6 19:30'), [-0.5743, 49.2642], 'routed', 'Shelled by Orion: four guns lost, "possibly to British naval fire" (Harrison p. 331; Ellis p. 211).'],
    [T('6 20:30'), [-0.5825, 49.2572], 'routed', 'Withdrawing south past Rucqueville (an estimate).'],
    [T('6 21:30'), [-0.5900, 49.2450], 'gone', 'Out of the story; Typhoons report vehicles north-east of Saint-Léger just before 21:00 (Ellis p. 211).'],
  ]),
];

// Strongpoints and batteries: drawn as features, not units.
export const posts = [
  ['gj-wn39', 'WN39, Arromanches radar station (Saint-Côme)', [-0.6060, 49.3394], 'Radar station and infantry on the cliff. Taken by D Company, 1st Hampshires, in the evening: 30 prisoners.', 'WP en Gold; Ellis p. 209'],
  ['gj-wn38', 'WN38, La Fontaine Saint-Côme', [-0.6051, 49.3388], 'Infantry post. Taken by the Hampshires with an AVRE after Le Hamel: 20 prisoners.', 'WP en Gold'],
  ['gj-btty-arromanches', 'Battery south of Arromanches (4 × 105 mm)', [-0.6200, 49.3330], 'Shelled by Emerald; its four guns abandoned without being fired. Position an estimate.', 'Ellis p. 209'],
  ['gj-wn37', 'WN37, Le Hamel: sanatorium and 75 mm casemate', [-0.5883, 49.3405], 'A 75 mm casemate walled to seaward, firing east along Jig; fortified houses and the sanatorium. Missed by the bombers and the run-in shoot; held until about 16:00-16:30. WN number as usually given.', 'Ellis pp. 171-174; Stacey p. 100; WP en Gold'],
  ['gj-wn36', 'WN36, Les Roquettes (customs house)', [-0.5780, 49.3423], '"A small well-wired post with several machine guns", rushed by the Hampshires on landing.', 'Ellis p. 174; WP en Gold'],
  ['gj-wn35', 'WN35, Hable de Heurtot', [-0.5515, 49.3452], 'Pillboxes behind the sea wall, cleared early by the 6th Green Howards with AVRE petards. WN number as usually given.', 'Ellis p. 176'],
  ['gj-btty-mont-fleury', 'Mont Fleury battery (4 × 12.2 cm)', [-0.5200, 49.3380], 'Four Russian 12.2 cm guns of the 1260th Coastal Artillery Battalion, one under concrete. Hit twelve times by Orion, never fired; taken without resistance. Position an estimate, south of the lighthouse.', 'Stacey p. 68; Ellis p. 176'],
  ['gj-wn34', 'WN34, Ver lighthouse (Mont Fleury)', [-0.5189, 49.3398], 'Taken by the 5th East Yorks: two guns and thirty prisoners. WN number as usually given.', 'Ellis p. 176'],
  ['gj-wn33', 'WN33, La Rivière: 88 mm casemate', [-0.5180, 49.3448], 'An 88 mm in a casemate firing west along King, and fortified houses. The gun was silenced by a Westminster Dragoons flail; the village cost the East Yorks six officers and 84 men.', 'Ellis p. 176; WP en Gold; normandywarguide.com'],
  ['gj-btty-ver', 'Ver-sur-Mer battery, Marefontaine (4 × 10 cm)', [-0.5295, 49.3228], '3rd Battery, Artillery Regiment 1716. Fired 87 rounds; bombed and shelled by Belfast; fifty taken by the 7th Green Howards.', 'Ellis pp. 176-177; Stacey p. 94'],
  ['gj-wn31', 'WN31, Courseulles west (Mike)', [-0.4650, 49.3368], 'Beach pillboxes west of the Seulles mouth, with a 75 mm casemate north of Vaux (destroyed by naval fire). Taken by B Company, Royal Winnipeg Rifles. WN number as usually given.', 'Stacey pp. 103-104'],
  ['gj-wn29', 'WN29, Courseulles east (Nan Green)', [-0.4590, 49.3360], '75 mm, 88 mm and 50 mm guns, knocked out by DD tanks at close range; reoccupied through tunnels. WN number as usually given.', 'Stacey p. 105'],
  ['gj-wn30', 'WN30, Courseulles town', [-0.4578, 49.3330], 'Blocks 1-12 of the Reginas\' plan; machine guns and mortars. WN number as usually given.', 'Stacey p. 105'],
  ['gj-wn28', 'WN28, Bernières', [-0.4224, 49.3350], 'Two 50 mm guns, two heavy mortars, eight machine guns behind a sea wall up to twelve feet high. WN number as usually given.', 'Ellis p. 182; Stacey p. 108'],
  ['gj-wn27', 'WN27, Saint-Aubin', [-0.3910, 49.3310], 'A 50 mm gun in a casemate (about 70 cases fired) and machine guns; held until about 18:00.', 'Stacey p. 108; WP en Juno'],
  ['gj-wn26', 'WN26, Langrune', [-0.3717, 49.3250], 'Fortified houses, minefields and road blocks; held out on 6 June against 48 Commando.', 'WP en Juno; Ellis p. 208'],
  ['gj-btty-beny', 'Bény-sur-Mer (Moulineaux) battery (4 × 10 cm)', [-0.4300, 49.2980], 'Artillery Regiment 1716; over 200 shells from Diadem; taken by the Chaudières. Position an estimate, north of Bény.', 'Ellis p. 208; Stacey pp. 68, 109'],
  ['gj-radar-douvres', 'Douvres radar station', [-0.4047, 49.2941], 'A Luftwaffe station with its own garrison; held out until 17 June.', 'Harrison p. 332'],
];

// Beach sector labels, at the middle of each sector on the sand (shore from the sea mask; sectors reckoned in the notes § 2).
export const sectors = [
  ['Item', [-0.6050, 49.3395]],
  ['Jig Green', [-0.5840, 49.3417]],
  ['Jig Red', [-0.5720, 49.3435]],
  ['King Green', [-0.5450, 49.3456]],
  ['King Red', [-0.5180, 49.3449]],
  ['Love', [-0.5000, 49.3427]],
  ['Mike Green', [-0.4850, 49.3406]],
  ['Mike Red', [-0.4680, 49.3377]],
  ['Nan Green', [-0.4560, 49.3359]],
  ['Nan White', [-0.4220, 49.3355]],
  ['Nan Red', [-0.3930, 49.3319]],
];

export const people = [
  P('graham', 'Major-General Douglas Graham', 'Commander, 50th (Northumbrian) Division', 'gb', [
    [T('6 04:30'), 'gj-bulolo'],
    [T('6 14:00'), 'gj-50-hq'],
  ], [
    [T('6 14:00'), 'arrives', 'Battle headquarters ashore (time an estimate; Ellis p. 212).', null],
    [T('6 20:45'), 'command', 'Halts the advance short of Bayeux for the night, to resume at daylight (Harrison p. 331; time an estimate).', null],
  ]),
  P('bucknall', 'Lieutenant-General Gerard Bucknall', 'Commander, XXX Corps', 'gb', [
    [T('6 04:30'), 'gj-bulolo'],
  ], [
    [T('6 15:00'), 'action', 'Goes ashore during the day to visit the 50th Division; XXX Corps HQ stays in Bulolo overnight (Ellis p. 212; time not recorded).', null],
  ]),
  P('keller', 'Major-General Rod Keller', 'Commander, 3rd Canadian Infantry Division', 'ca', [
    [T('6 04:30'), 'gj-hilary'],
    [T('6 11:45'), LOW_J],
    [T('6 12:30'), 'gj-3cdn-hq'],
  ], [
    [T('6 11:45'), 'leaves', 'Leaves Hilary with part of his staff (Stacey p. 111).', null],
    [T('6 14:35'), 'command', 'Conference with the 8th and 9th Brigades and the 2nd Armoured Brigade: no change of plan (Stacey p. 111).', [-0.4219, 49.3310]],
    [T('6 21:15'), 'command', 'Orders the brigades to hold for the night on ELM and to patrol for a counter-attack at first light (Stacey p. 111).', [-0.4219, 49.3310]],
  ]),
  P('stanier', 'Brigadier Sir Alexander Stanier', 'Commander, 231st Infantry Brigade', 'gb', [
    [T('6 09:40'), [-0.5800, 49.3410]],
    [T('6 12:00'), [-0.5828, 49.3383]],
    [T('6 18:00'), [-0.6100, 49.3250]],
    [T('7 01:00'), [-0.6100, 49.3250]],
  ], [
    [T('6 09:40'), 'arrives', 'Brigade headquarters has landed by the time 47 Commando comes ashore (Ellis p. 175). His movements are not in the notes; positions an estimate.', null],
  ]),
  P('knox', 'Brigadier F. Y. C. Knox', 'Commander, 69th Infantry Brigade', 'gb', [
    [T('6 08:20'), 'gj-7-gh'],
  ], [
    [T('6 08:20'), 'arrives', 'Drawn with the 7th Green Howards, his reserve battalion; where his headquarters was is not in the notes.', null],
  ]),
  P('senior', 'Brigadier R. H. Senior', 'Commander, 151st Infantry Brigade', 'gb', [
    [T('6 11:00'), 'gj-151-bde'],
  ]),
  P('pepper', 'Brigadier E. C. Pepper', 'Commander, 56th Infantry Brigade', 'gb', [
    [T('6 12:00'), 'gj-56-bde'],
  ]),
  P('foster', 'Brigadier Harry Foster', 'Commander, 7th Canadian Infantry Brigade', 'ca', [
    [T('6 08:30'), 'gj-cscot'],
  ], [
    [T('6 08:30'), 'arrives', 'Drawn with his reserve battalion; his headquarters\' moves are not in the notes (an estimate).', null],
  ]),
  P('blackader', 'Brigadier K. G. Blackader', 'Commander, 8th Canadian Infantry Brigade', 'ca', [
    [T('6 09:00'), [-0.4219, 49.3310]],
    [T('6 15:00'), [-0.4219, 49.3310]],
    [T('6 17:00'), [-0.4339, 49.2900]],
    [T('7 01:00'), [-0.4339, 49.2900]],
  ], [
    [T('6 14:35'), 'command', 'At Keller\'s conference: the 8th Brigade to push on to Bény-sur-Mer (Stacey p. 111). Other positions an estimate.', [-0.4219, 49.3310]],
  ]),
  P('cunningham', 'Brigadier D. G. Cunningham', 'Commander, 9th Canadian Infantry Brigade', 'ca', [
    [T('6 12:20'), [-0.4230, 49.3300]],
    [T('6 14:25'), [-0.4230, 49.3300]],
    [T('6 14:35'), [-0.4219, 49.3310]],
    [T('6 14:55'), [-0.4219, 49.3310]],
    [T('6 15:05'), [-0.4230, 49.3300]],
    [T('6 16:05'), [-0.4230, 49.3300]],
    [T('6 19:00'), 'gj-hli'],
  ], [
    [T('6 12:20'), 'arrives', 'Brigade signals that its commander has landed (Stacey p. 110).', [-0.4230, 49.3300]],
    [T('6 14:35'), 'command', 'At Keller\'s conference: the 9th to pass through on the code word "Kingston" (Stacey p. 111).', [-0.4219, 49.3310]],
  ]),
  P('hollis', 'CSM Stanley Hollis', 'Company sergeant major, D Company, 6th Green Howards', 'gb', [
    [T('6 06:05'), 'gj-6-gh'],
    [T('6 14:00'), 'gj-6-gh'],
    [T('6 14:10'), [-0.5506, 49.3164]],
    [T('6 14:30'), 'gj-6-gh'],
  ], [
    [T('6 08:41'), 'action', 'Rushes a by-passed pillbox firing his Sten, drops a grenade in, takes the rest prisoner and clears a trench: "he undoubtedly saved his Company from being fired on heavily from the rear" (VC citation; time an estimate).', [-0.5200, 49.3385]],
    [T('6 14:10'), 'wounded', 'Crépon: grazed on the right cheek by a sniper while engaging a field gun with a PIAT; then goes forward alone with a Bren to bring out two of his men (VC citation; time an estimate).', [-0.5506, 49.3164]],
  ]),
  P('phillips', 'Lieutenant-Colonel C. F. Phillips', 'Commanding officer, No. 47 (RM) Commando', 'gb', [
    [T('6 09:50'), [-0.5850, 49.3416]],
    [T('6 14:00'), 'gj-47-cdo'],
  ], [
    [T('6 09:50'), 'arrives', 'Separated from his men in the landing; Major Donnell takes command (WP en Gold).', null],
    [T('6 14:00'), 'command', 'Rejoins on the Meuvaines-Le Carrefour road (WP en Gold).', [-0.5994, 49.3328]],
  ]),
  P('moulton', 'Lieutenant-Colonel James Moulton', 'Commanding officer, No. 48 (RM) Commando', 'gb', [
    [T('6 08:43'), 'gj-48-cdo'],
  ]),
  P('nelson-smith', 'Lieutenant-Colonel H. D. Nelson Smith', 'Commanding officer, 1st Hampshires', 'gb', [
    [T('6 06:05'), 'gj-1-hamps'],
    [T('6 07:45'), [-0.5780, 49.3420]],
  ], [
    [T('6 07:45'), 'wounded', 'Hit with the naval FOO and a battery commander as the battalion turns on Le Hamel (Ellis p. 174; WP en Gold).', [-0.5780, 49.3420]],
  ]),
  P('mccormick', 'Lieutenant William McCormick', 'Troop leader, C Squadron, 1st Hussars', 'ca', [
    [T('6 17:00'), 'gj-1h-mccormick'],
  ], [
    [T('6 18:45'), 'action', '"Punctiliously saluted by a German soldier who evidently did not expect to meet the enemy so far inland" (Stacey p. 112).', [-0.5183, 49.2380]],
  ]),
  P('douglas-pennant', 'Commodore C. E. Douglas-Pennant', 'Naval commander, Force G', 'gb', [
    [T('6 04:30'), 'gj-bulolo'],
  ]),
  P('oliver', 'Commodore G. N. Oliver', 'Naval commander, Force J', 'gb', [
    [T('6 04:30'), 'gj-hilary'],
  ], [
    [T('6 07:10'), 'command', 'With the craft late in the rough sea, Force J\'s assault group commanders put H-hour back ten minutes (Stacey p. 100; time an estimate).', null],
  ]),
  P('meyer', 'Oberstleutnant Meyer (915th Grenadiers)', 'Commander, Grenadier-Regiment 915 (Kampfgruppe Meyer)', 'de', [
    [T('5 23:00'), 'gj-de-kgm-i-915'],
    [T('6 17:37'), [-0.5850, 49.3020]],
  ], [
    [T('6 17:37'), 'killed', 'Killed near Bazenville as his battalion runs into the British (Harrison p. 331; Ellis p. 210). The minute is an estimate; his first name is given as Karl or as Ernst.', [-0.5850, 49.3020]],
  ]),
];

export const moments = [
  M(T('6 05:37'), 'Longues against Bulolo', [
    'Ajax opens on the Longues battery (Ellis p. 163 says 05:30; WP 05:37). Before six its four 15 cm naval guns answer, at the headquarters ship Bulolo in Gold\'s lowering position. Silenced at 06:20, they fire again and push her seaward (Ellis p. 163).',
    'It takes Ajax and Argonaut until about 08:45 and 179 shells; two guns are knocked out by shells through their embrasures (Ellis p. 163; Stacey p. 95). It was the only coastal battery off Gold that really fought; on all of D-Day none scored a hit on a ship (Stacey p. 95).',
  ], [['Battery', '4 × 15 cm, garrison 184'], ['Shells to silence it', '179']], [-0.6200, 49.4000, 14]),
  M(T('6 07:27'), 'Gold: the wrong beach at Le Hamel', [
    'Wind and tide carry the 1st Hampshires east to les Roquettes. Their DD tanks are still at sea, and only five of ten Centaurs land, four of them soon hit. The Le Hamel casemate, walled to seaward and left out of the run-in shoot, sweeps Jig in enfilade; the CO, the naval FOO and a battery commander fall within minutes (Ellis pp. 174-175).',
    'A mile east, on King, the 69th Brigade lands punctually. A Westminster Dragoons flail silences the La Rivière 88, and the Green Howards clear Hable de Heurtot with AVRE petards (Ellis p. 176).',
  ], [['H-hour, Gold', '07:25']], [-0.5500, 49.3440, 7]),
  M(T('6 08:12'), 'Juno: late tide, mined obstacles', [
    'Held back ten minutes by the sea, the Canadian craft beach among the obstacles instead of short of them (Oliver, quoted in Stacey p. 101). The Winnipegs land at 07:49 under fire from 700 yards; at Bernières B Company of the Queen\'s Own touches down 200 yards too far east, in front of WN28, and loses 65 men in minutes until Herbert, Tessier and Chicoski rush the pillbox (Stacey pp. 104, 108).',
    'Force J loses or has damaged 90 of its 306 craft, most of them backing off the mined stakes (Ellis p. 179).',
  ], [['H-hour, 7th Brigade', '07:45'], ['H-hour, 8th Brigade', '07:55'], ['Craft lost or damaged', '90 of 306']], [-0.4350, 49.3370, 8]),
  M(T('6 08:41'), 'Hollis at Mont Fleury', [
    'Behind King Green, CSM Stanley Hollis of the 6th Green Howards rushes a by-passed pillbox that is firing into his company\'s rear, then clears a trench: the main beach exit is open (VC citation). Mont Fleury\'s four 12.2 cm guns, hit twelve times by Orion, never fire (Ellis p. 176).',
    'In the afternoon at Crépon he goes back alone, under fire, for two of his men. His is the only Victoria Cross of D-Day (VC citation via WP).',
  ], [], [-0.5250, 49.3380, 3]),
  M(T('6 16:07'), 'Le Hamel falls', [
    'After nearly nine hours an AVRE of the 82nd Assault Squadron fires a petard into the sanatorium and then into the back of the 75 mm casemate; the Hampshires clear Le Hamel house by house, and few of its defenders surrender (WP en Gold; Stacey p. 100).',
    'The naval reports call it the strongpoint that got no drenching fire, and the one that held longest (Stacey p. 100). The battalion goes on to WN38 and the Arromanches radar; Arromanches is cleared by 21:00 (Ellis p. 209).',
  ], [], [-0.6000, 49.3380, 5]),
  M(T('6 17:04'), 'Kampfgruppe Meyer at Bazenville', [
    'Sent toward Carentan in the night and called back across twenty miles, the 352nd Division\'s reserve reaches Villiers-le-Sec and Bazenville to find the 50th Division already there (Harrison pp. 320, 330; Ellis p. 210). It makes no concerted attack.',
    'Its assault guns knock out four tanks near Brécy, and Orion\'s shells scatter the armour in the evening (Ellis p. 211). Meyer is killed near Bazenville; of the whole Kampfgruppe about ninety men get away (Harrison p. 331).',
  ], [['Survivors', 'about 90']], [-0.5700, 49.2850, 6]),
  M(T('6 19:13'), 'Three Shermans to the railway', [
    'Lieutenant McCormick\'s troop of the 1st Hussars goes on past Creully and Camilly; a German soldier salutes him (Stacey p. 112). By Ellis\'s account the tanks reach the Bayeux-Caen railway at Bretteville-l\'Orgueilleuse, the day\'s final objective (Ellis p. 209).',
    'The sources differ: Stacey, from McCormick\'s own letter, takes one troop to the edge of Secqueville; Ellis has two troops almost to Carpiquet; Harrison speaks of armoured patrols as far as Bretteville. Finding no one behind them, they turn back to Camilly, probably the deepest of any seaborne Allied force that day.',
  ], [], [-0.5000, 49.2350, 7]),
  M(T('6 21:15'), 'The line at nightfall', [
    'Keller orders his brigades to hold where they stand on ELM: the 7th at Creully, Pierrepont and Le Fresne-Camilly, the 8th at Colomby and Anguerny, and the 9th\'s advanced guard in a "fortress" at Villons-les-Buissons (Stacey p. 111). The 50th Division stops short of Bayeux at Vaux-sur-Aure, Saint-Sulpice and Sommervieu, with 47 Commando on Point 72 (Ellis pp. 209-211).',
    'Langrune still holds, and about two and a half miles separate Juno from Sword (Ellis p. 208). The 3rd Canadian Division lost 340 killed, 574 wounded and 47 prisoners (Stacey p. 112).',
  ], [['Canadian casualties', '961'], ['50th Division', 'about 700 (WP)']], [-0.5500, 49.2900, 30]),
];
