// Omaha Beach and Pointe du Hoc (V Corps, Force O and Bombarding Force C), from research/notes/omaha.md.
// Sources in brackets: OB = Omaha Beachhead (1945); SUA = Small Unit Actions (1946), "Pointe du Hoe";
// Harrison = Cross-Channel Attack (1951); Morison = vol. XI (1957). German report times from the
// 352nd Division's records are given one hour earlier than Harrison and OB print them (the
// coordinator's rule, after Stacey and Ellis).
import { U, P, M, T } from './lib.mjs';

const BN_WAVE = { frontage_m: 400, depth_m: 600 };
const BN_LINE = { frontage_m: 400, depth_m: 150 };
const CO_WAVE = { frontage_m: 300, depth_m: 500 };
const CO = { frontage_m: 150, depth_m: 60 };
const REGT = { frontage_m: 1200, depth_m: 600 };
const BB = { frontage_m: 32, depth_m: 175 }, CL = { frontage_m: 20, depth_m: 170 };
const DD = { frontage_m: 11, depth_m: 110 }, AP = { frontage_m: 18, depth_m: 140 };

export const units = [
  // ---------------------------------------------------------------- commands
  U('omaha-v-corps', 'us', 'V Corps headquarters', 'V Corps', 'headquarters', 'corps', null, 'omaha-gerow', [
    [T('6 02:51'), [-0.8800, 49.5560], 'formed', 'Aboard USS Ancon in the transport area, 23,000 yards off the beach (OB p. 38).', { frontage_m: 200, depth_m: 150 }],
    [T('6 20:30'), [-0.8800, 49.5560], 'moving', 'Gerow and the advance headquarters leave the Ancon for shore (OB p. 101).'],
    [T('6 21:20'), [-0.8640, 49.3760], 'moving', 'Run in by boat to Easy Red; place an estimate.'],
    [T('6 21:30'), [-0.8640, 49.3640], 'formed', 'Ashore at the E-1 draw; place an estimate (Morison p. 152: Gerow signals "within an hour").'],
  ]),
  U('omaha-1-div-hq', 'us', '1st Infantry Division headquarters', '1 Div', 'headquarters', 'division', null, 'omaha-huebner', [
    [T('6 11:30'), [-0.8629, 49.3672], 'formed', 'Advance command post under Brig. Gen. Wyman in the entrance of the E-1 draw; time an estimate (OB pp. 85, 101).', { frontage_m: 300, depth_m: 200 }],
    [T('6 19:00'), [-0.8629, 49.3672], 'formed', 'Huebner and the division command group land on Easy Red and join Wyman at the E-1 command post (OB p. 101).'],
  ]),
  U('omaha-29-div-hq', 'us', '29th Infantry Division headquarters', '29 Div', 'headquarters', 'division', null, 'omaha-gerhardt', [
    [T('6 17:05'), [-0.8900, 49.4500], 'moving', 'Gerhardt leaves the destroyer escort Maloy of Force B to set up his command post ashore (Morison p. 151).', { frontage_m: 200, depth_m: 150 }],
    [T('6 18:30'), [-0.9025, 49.3770], 'formed', 'Command post near the Vierville exit; time an estimate. He takes over the 29th Division only on 7 June (OB pp. 122, 127).'],
  ]),

  // ---------------------------------------------------------------- 116th RCT
  U('omaha-a-116', 'us', 'A Company, 116th Infantry', 'A/116', 'infantry', 'company', 200, 'omaha-fellers', [
    [T('6 04:30'), [-0.9000, 49.5520], 'moving', 'Boats leave the Thomas Jefferson, 25 minutes early (OB p. 38).', CO_WAVE],
    [T('6 06:20'), [-0.9040, 49.3900], 'moving', 'One of six LCAs founders 1,000 yards out (OB p. 45).'],
    [T('6 06:36'), [-0.9040, 49.3826], 'engaged', 'Grounds 30 yards short of the obstacles in front of the Vierville draw, Dog Green, under fire from WN71–73 (OB p. 45).', CO],
    [T('6 06:51'), [-0.9042, 49.3805], 'routed', '"Fifteen minutes after landing, Company A was out of action for the day"; every officer down, perhaps two-thirds lost (OB p. 47).', { strength: 70 }],
    [T('6 08:00'), [-0.9042, 49.3805], 'routed', 'Survivors work up to the sea wall with the tide (OB p. 47).'],
    [T('6 14:00'), [-0.9042, 49.3805], 'routed', '"The exhausted remnants of Company A" are the only infantry Cota finds at D-1 (OB p. 95).'],
  ]),
  U('omaha-1-116', 'us', '1st Battalion, 116th Infantry (B, D and headquarters companies)', '1/116', 'infantry', 'battalion', 500, null, [
    [T('6 05:15'), [-0.9000, 49.5520], 'moving', 'Lowered from the transports; place an estimate.', BN_WAVE],
    [T('6 07:00'), [-0.9040, 49.3826], 'engaged', 'B Company lands scattered over a mile either side of the Vierville draw; D follows in fragments; the command group lands under the cliffs west of Dog Green (OB pp. 50–51).', BN_LINE],
    [T('6 07:30'), [-0.9094, 49.3799], 'engaged', 'Headquarters pinned under the cliffs by snipers most of the day; B and D remnants mixed with A at the water (OB p. 51).'],
    [T('6 16:00'), [-0.9094, 49.3799], 'engaged', 'Commander and remnants start up from Charlie Beach; time an estimate (OB p. 95).'],
    [T('6 18:30'), [-0.9100, 49.3712], 'formed', 'Commander reports to Canham southwest of Vierville; place an estimate (OB p. 95).'],
    [T('7 00:30'), [-0.9102, 49.3709], 'formed', 'Remnants in defence west and southwest of Vierville with the 5th Rangers (OB p. 95).'],
  ]),
  U('omaha-c-116', 'us', 'C Company, 116th Infantry', 'C/116', 'infantry', 'company', 200, null, [
    [T('6 05:15'), [-0.8950, 49.5520], 'moving', 'Lowered from the transports; place an estimate.', CO_WAVE],
    [T('6 07:10'), [-0.8905, 49.3780], 'moving', 'Lands 1,000 yards east of the Vierville exit on Dog White, "a mislanding that was to work out to ultimate advantage" (OB p. 50).', CO],
    [T('6 07:20'), [-0.8905, 49.3752], 'formed', 'Behind the timber sea wall with five or six casualties, sections together (OB p. 50).'],
    [T('6 07:50'), [-0.8905, 49.3748], 'engaged', 'Bangalore gap in the wire across the promenade road (Pvt. Lambert killed, 2d Lt. Schwartz fires it) (OB p. 61).'],
    [T('6 08:30'), [-0.8902, 49.3717], 'formed', 'On top of the bluff, a few hundred yards into the fields, about six casualties since the wall (OB p. 61).'],
    [T('6 10:10'), [-0.8902, 49.3717], 'moving', 'Sets off west along the bluff top; time an estimate (OB p. 93).'],
    [T('6 10:20'), [-0.8935, 49.3728], 'moving', 'Moving west along the bluff top toward Vierville; time an estimate (OB p. 93).'],
    [T('6 10:50'), [-0.9050, 49.3742], 'moving', 'Enters Vierville with B/5th Rangers, Cota close behind; no resistance (OB p. 94).'],
    [T('6 11:50'), [-0.9135, 49.3768], 'engaged', '500 yards west of Vierville on the coast road, stopped by hedgerow machine guns (OB p. 94).'],
    [T('7 00:30'), [-0.9135, 49.3768], 'formed', 'Still on the coast road west of Vierville with the 5th Rangers (OB pp. 94–95).'],
  ]),
  U('omaha-2-116', 'us', '2nd Battalion, 116th Infantry (F, G, H and headquarters companies)', '2/116', 'infantry', 'battalion', 700, 'omaha-bingham', [
    [T('6 04:30'), [-0.8850, 49.5520], 'moving', 'First-wave boats leave the transports (OB p. 38).', BN_WAVE],
    [T('6 06:31'), [-0.8800, 49.3742], 'engaged', 'F lands in front of the les Moulins draw (D-3); G scattered east of Dog Red; H and headquarters at 07:00 (OB pp. 47, 51).', BN_LINE],
    [T('6 07:00'), [-0.8800, 49.3714], 'engaged', 'At the shingle in front of D-3; half of F\'s eastern sections lost (OB pp. 47, 51).'],
    [T('6 08:30'), [-0.8800, 49.3714], 'engaged', 'Bingham gets 50 men of F into trenches by the three-storey house; his push up the bluff east of D-3 is stopped (OB p. 52).'],
    [T('6 10:30'), [-0.8745, 49.3698], 'moving', 'Bingham\'s group works east along the beach (OB p. 97).'],
    [T('6 12:00'), [-0.8770, 49.3660], 'moving', 'Inland to the northwest edge of Saint-Laurent; place an estimate (OB p. 97).'],
    [T('7 00:30'), [-0.8790, 49.3642], 'formed', 'Command group with a handful of G and F at the head of the D-3 draw; the rest scattered from Colleville to Vierville (OB p. 98).'],
  ]),
  U('omaha-e-116', 'us', 'E Company, 116th Infantry', 'E/116', 'infantry', 'company', 200, 'omaha-madill', [
    [T('6 04:30'), [-0.8700, 49.5520], 'moving', 'Boats leave the transports for Easy Green (OB p. 38).', CO_WAVE],
    [T('6 06:31'), [-0.8460, 49.3632], 'engaged', 'Lands a mile east of its sector: four sections on Fox Green, two on Easy Red (OB pp. 40, 48).', CO],
    [T('6 07:00'), [-0.8460, 49.3623], 'engaged', '60 men of three sections reach the shingle; Capt. Madill killed (OB p. 48).', { strength: 120 }],
    [T('6 08:00'), [-0.8400, 49.3610], 'moving', 'Sections move east to join the assault on the F-1 strongpoint (OB p. 75).'],
    [T('6 08:45'), [-0.8345, 49.3564], 'engaged', 'With Klenk\'s party of L/16 below the F-1 strongpoint (WN60) (OB p. 75).'],
    [T('6 09:30'), [-0.8507, 49.3603], 'moving', 'Two sections follow G/16 inland; place an estimate (OB p. 98).'],
    [T('6 12:30'), [-0.8512, 49.3534], 'engaged', 'With G/16 at the German bivouac west of Colleville; later withdraw toward it by a misunderstanding (OB p. 98).'],
  ]),
  U('omaha-3-116', 'us', '3rd Battalion, 116th Infantry', '3/116', 'infantry', 'battalion', 870, null, [
    [T('6 05:30'), [-0.8800, 49.5520], 'moving', 'Lowered from the transports; place an estimate.', BN_WAVE],
    [T('6 07:30'), [-0.8740, 49.3725], 'moving', 'Lands 5–10 minutes late, all east of les Moulins on Easy Green and the edge of Easy Red; light losses (OB p. 51).', BN_LINE],
    [T('6 07:40'), [-0.8740, 49.3698], 'formed', 'At the shingle; sections of different companies landed on top of each other (OB p. 52).'],
    [T('6 08:20'), [-0.8740, 49.3696], 'moving', 'I, K and L cross the flat by small groups; M pinned in a gully by E-1 fire (OB pp. 63–64).'],
    [T('6 09:00'), [-0.8745, 49.3668], 'moving', 'On top of the bluff; a hedgerow 200 yards inland (OB pp. 63–64).'],
    [T('6 12:00'), [-0.8790, 49.3628], 'engaged', 'L and parts of I at the northwest edge of Saint-Laurent, at the head of the D-3 draw; held there all afternoon (OB p. 97).'],
    [T('7 00:30'), [-0.8790, 49.3628], 'engaged', 'Still at the head of the draw; M came up in the afternoon (OB p. 98).'],
  ]),

  // ---------------------------------------------------------------- Rangers
  U('omaha-c-2-rgr', 'us', 'C Company, 2nd Ranger Battalion', 'C/2 Rgr', 'infantry', 'company', 64, 'omaha-goranson', [
    [T('6 04:30'), [-0.9100, 49.5520], 'moving', 'Two LCAs leave the transports (OB p. 38).', CO_WAVE],
    [T('6 06:45'), [-0.9080, 49.3850], 'engaged', 'Lands just west of the Vierville draw, beach sector Charlie; an antitank gun and a machine gun hit both craft (OB p. 47).', CO],
    [T('6 06:50'), [-0.9085, 49.3825], 'engaged', 'At the foot of the 90-foot cliff after losing 35 of 64 men (OB p. 47).', { strength: 30 }],
    [T('6 07:30'), [-0.9105, 49.3817], 'moving', 'All up the cliff 300 yards west by bayonet holds and toggle ropes (1st Lt. Moody) (OB p. 75).'],
    [T('6 08:00'), [-0.9075, 49.3812], 'engaged', 'At the "fortified" house; attacks on the WN73 trenches, joined by a section of B/116 (OB p. 77).'],
    [T('6 17:00'), [-0.9067, 49.3811], 'formed', 'Occupies the strongpoint "toward the end of the afternoon"; 69 German dead found there; time an estimate (OB p. 77).'],
  ]),
  U('omaha-ab-2-rgr', 'us', 'A and B Companies, 2nd Ranger Battalion', 'A-B/2 Rgr', 'infantry', 'company', 130, null, [
    [T('6 05:15'), [-0.9013, 49.5541], 'moving', 'Lowered with the 5th Rangers (Ranger Force B); place an estimate.', CO_WAVE],
    [T('6 07:00'), [-0.9000, 49.4100], 'moving', 'Waiting off shore for word from Pointe du Hoc (OB p. 52).'],
    [T('6 07:15'), [-0.8990, 49.4060], 'moving', 'No word by 07:15: in toward Dog Green (OB p. 52).'],
    [T('6 07:35'), [-0.8965, 49.3800], 'engaged', 'Lands on the edge of Dog Green; one of five craft sunk by a mine (OB p. 53).', CO],
    [T('6 07:40'), [-0.8955, 49.3764], 'engaged', 'About 35 of A and 27 of B reach the sea wall (OB pp. 53, 77).', { strength: 62 }],
    [T('6 08:30'), [-0.8960, 49.3748], 'moving', 'Up the bluff through the wrecked villas; enemy trenches taken (6 prisoners, 6 killed) (OB p. 78).'],
    [T('6 14:00'), [-0.8995, 49.3732], 'moving', 'With the 5th Rangers along the coast road toward Vierville; place an estimate (OB p. 93).'],
    [T('6 15:00'), [-0.9035, 49.3752], 'formed', 'In Vierville; time an estimate (OB p. 93).'],
    [T('6 21:00'), [-0.9035, 49.3752], 'moving', 'Moves out to the defence of Vierville with the 5th Rangers; time an estimate (OB p. 95).'],
    [T('7 00:30'), [-0.9100, 49.3752], 'formed', 'West and southwest of Vierville; place an estimate (OB p. 95).'],
  ]),
  U('omaha-5-rgr', 'us', '5th Ranger Battalion', '5 Rgr', 'infantry', 'battalion', 450, 'omaha-schneider', [
    [T('6 05:15'), [-0.8950, 49.5520], 'moving', 'Lowered into 14 LCAs (Ranger Force B); place an estimate.', BN_WAVE],
    [T('6 07:00'), [-0.8927, 49.4125], 'moving', 'Waiting off shore for the success signal from Pointe du Hoc (OB p. 52).'],
    [T('6 07:15'), [-0.8955, 49.4080], 'moving', 'Starts in toward Dog Green; Schneider sees the beach and swings the flotilla east (OB pp. 52–53).'],
    [T('6 07:45'), [-0.8905, 49.3780], 'moving', '13 of 14 craft touch down together on Dog White (OB p. 53).', BN_LINE],
    [T('6 07:55'), [-0.8905, 49.3752], 'formed', 'At the sea wall with 5–6 losses, behind C/116 (OB p. 53).'],
    [T('6 08:10'), [-0.8905, 49.3748], 'engaged', '"Tallyho": four gaps blown, across the flat at the double (OB p. 61).'],
    [T('6 08:30'), [-0.8905, 49.3732], 'formed', 'On the bluff top, platoons disordered; 8 men lost (OB p. 61).'],
    [T('6 10:20'), [-0.8910, 49.3728], 'moving', 'Moves south to go round Vierville; time an estimate (OB p. 93).'],
    [T('6 10:40'), [-0.8930, 49.3714], 'engaged', 'Stopped at the coastal highway by hedgerow machine guns; four hours of flanking attacks (OB p. 93).'],
    [T('6 14:00'), [-0.8930, 49.3714], 'moving', 'Gives up southward and follows the highway into Vierville (OB p. 93).'],
    [T('6 15:00'), [-0.9050, 49.3742], 'formed', 'In Vierville; time an estimate.'],
    [T('6 16:40'), [-0.9050, 49.3742], 'moving', 'Moves west to C/116; time an estimate.'],
    [T('6 17:00'), [-0.9155, 49.3744], 'engaged', 'Comes up to C/116 west of Vierville; an attack is planned, then called off (OB p. 94).'],
    [T('6 21:00'), [-0.9155, 49.3744], 'moving', 'Falls back to hold Vierville, Canham\'s main force for its defence; time an estimate (OB p. 95).'],
    [T('7 00:30'), [-0.9100, 49.3725], 'formed', 'Defensive positions west and southwest of Vierville, "the weakest part of the beachhead" (OB p. 95).'],
  ]),
  U('omaha-parker-5-rgr', 'us', 'Parker\'s platoon, A Company, 5th Ranger Battalion', null, 'infantry', 'company', 24, null, [
    [T('6 08:30'), [-0.8900, 49.3724], 'moving', 'Off the bluff alone, heading southwest round Vierville (OB p. 93).', CO],
    [T('6 10:00'), [-0.9095, 49.3700], 'engaged', 'Stopped by hedgerow fire near the Château de Vaumicel (OB p. 93).'],
    [T('6 12:00'), [-0.9095, 49.3684], 'formed', 'At the château with a platoon of B/116 (OB p. 94).'],
    [T('6 14:30'), [-0.9095, 49.3684], 'moving', 'Leaves for the Ranger assembly area, then goes on toward Pointe du Hoc with 12 prisoners (OB p. 96).'],
    [T('6 17:00'), [-0.9517, 49.3730], 'moving', 'Through Englesqueville on side roads; time an estimate (OB p. 96).'],
    [T('6 19:00'), [-0.9760, 49.3845], 'engaged', 'Stopped short of the Point, nearly surrounded, fights its way out; place an estimate (OB p. 96).'],
    [T('6 21:00'), [-0.9880, 49.3905], 'gone', 'Joins the 2nd Rangers\' highway position at about 21:00 (OB p. 96).'],
  ]),

  // ---------------------------------------------------------------- Pointe du Hoc
  U('omaha-def-2-rgr', 'us', 'D, E and F Companies, 2nd Ranger Battalion (Rudder)', '2 Rgr', 'infantry', 'battalion', 225, 'omaha-rudder', [
    [T('6 04:30'), [-0.9500, 49.5520], 'moving', 'Ten LCAs leave the transports; one swamps, a supply boat sinks (SUA).', CO_WAVE],
    [T('6 06:30'), [-0.9330, 49.4030], 'moving', 'Heading for Pointe de la Percée, the wrong point; course corrected west (SUA; OB p. 88).'],
    [T('6 06:50'), [-0.9600, 49.4010], 'moving', 'Running west a few hundred yards off the cliffs under fire; a DUKW hit by 20-mm fire (SUA).'],
    [T('6 07:10'), [-0.9870, 49.3972], 'engaged', 'Nine LCAs touch down 40 minutes late on a 500-yard front east of the Point; rockets fired at once (SUA; OB p. 88).', { frontage_m: 450, depth_m: 30 }],
    [T('6 07:20'), [-0.9877, 49.3966], 'engaged', 'First Rangers over the cliff edge within ten minutes, Satterlee sweeping the top (SUA).'],
    [T('6 07:45'), [-0.9885, 49.3962], 'engaged', 'All teams up; the casemates are empty; Rudder\'s command post on the cliff top; parties go inland (SUA; OB p. 91).', { frontage_m: 300, depth_m: 200, strength: 100 }],
    [T('6 08:00'), [-0.9885, 49.3962], 'engaged', 'A dozen men sent at the antiaircraft position west of the Point are captured but one; a second party is cut down by shellfire (OB p. 91).'],
    [T('6 14:00'), [-0.9885, 49.3962], 'engaged', 'Two counterattacks from the direction of Saint-Pierre-du-Mont stopped, one by the last mortar; noon message "mission accomplished — need ammunition and reinforcements" (OB p. 91; SUA).'],
    [T('7 00:30'), [-0.9885, 49.3962], 'engaged', 'Holding the tip of the Point, snipers in the ruins (SUA).'],
  ]),
  U('omaha-hwy-2-rgr', 'us', 'Rangers at the highway (parties of D, E and F, 2nd Rangers)', null, 'infantry', 'company', 60, null, [
    [T('6 07:50'), [-0.9888, 49.3945], 'moving', 'Small parties head south across the cratered ground past the farm on the exit road (SUA).', CO],
    [T('6 08:10'), [-0.9880, 49.3911], 'formed', 'About 36 of D and E and a dozen of F at the Grandcamp–Vierville road; position in the fields south of it; place an estimate (OB pp. 90–91).', { frontage_m: 400, depth_m: 150 }],
    [T('6 21:00'), [-0.9880, 49.3911], 'formed', 'Parker\'s platoon of the 5th Rangers joins; Rudder keeps the force out for the night (OB p. 96; SUA).', { strength: 85 }],
    [T('6 23:30'), [-0.9890, 49.3900], 'engaged', 'First German night attack, with whistles and shouts, on the angle between D and E south of the road (SUA).'],
    [T('7 01:00'), [-0.9890, 49.3900], 'engaged', 'Second, stronger attack; the third, about 03:00, will break the position (SUA).'],
  ]),

  // ---------------------------------------------------------------- 16th RCT
  U('omaha-2-16', 'us', '2nd Battalion, 16th Infantry', '2/16', 'infantry', 'battalion', 870, null, [
    [T('6 04:30'), [-0.8500, 49.5520], 'moving', 'First-wave boats leave the transports (OB p. 38).', BN_WAVE],
    [T('6 06:31'), [-0.8460, 49.3650], 'engaged', 'E and F drift east onto Fox Green, scattered over 800 yards; one section each on Easy Red (OB p. 48).', BN_LINE],
    [T('6 07:00'), [-0.8530, 49.3665], 'engaged', 'G lands on its target 500 yards west of E-3; most of its 63 casualties of the day come on the sand (OB pp. 53–54).'],
    [T('6 07:30'), [-0.8530, 49.3638], 'engaged', 'G at the shingle, blowing gaps in the wire (OB p. 66).'],
    [T('6 08:30'), [-0.8540, 49.3602], 'moving', 'G on the bluff crest by the little draw Dawson cleared (OB p. 69).'],
    [T('6 09:30'), [-0.8530, 49.3510], 'engaged', 'Two hours\' fight for the German bivouac a quarter-mile west of Colleville (OB p. 98).'],
    [T('6 12:30'), [-0.8495, 49.3522], 'engaged', 'Into the first houses at the west edge of Colleville; on the defensive till about 15:00 (OB p. 98).'],
    [T('7 00:30'), [-0.8495, 49.3522], 'formed', 'Still at the west edge of Colleville (OB pp. 98, 100).'],
  ]),
  U('omaha-spalding-e-16', 'us', 'Spalding\'s section, E Company, 16th Infantry', null, 'infantry', 'company', 30, 'omaha-spalding', [
    [T('6 04:30'), [-0.8550, 49.5520], 'moving', 'First-wave boat leaves the transports (OB p. 38).', { frontage_m: 30, depth_m: 20 }],
    [T('6 06:35'), [-0.8530, 49.3665], 'engaged', 'Lands on Easy Red by the ruined house; 31 men (OB p. 66).', { frontage_m: 60, depth_m: 30 }],
    [T('6 06:45'), [-0.8530, 49.3638], 'engaged', 'Gap blown in the wire above the shingle; held by mines at the foot of the slope (OB p. 66).'],
    [T('6 08:30'), [-0.8545, 49.3594], 'moving', 'On top of the bluff beside G; a lone Polish machine gunner taken (OB p. 69).', { strength: 23 }],
    [T('6 09:00'), [-0.8605, 49.3625], 'engaged', 'Turns west and comes on the rear of the E-1 strongpoint (WN64) (OB p. 69).'],
    [T('6 11:00'), [-0.8615, 49.3640], 'formed', 'WN64 neutralized after two hours, 21 prisoners, no losses; joined by others of E, ordered south (OB p. 71).'],
    [T('6 11:20'), [-0.8615, 49.3640], 'moving', 'Sets off south; time an estimate (OB p. 71).'],
    [T('6 12:00'), [-0.8560, 49.3497], 'moving', 'At the coastal highway with Hicks\'s 50 men of E (OB p. 100).'],
    [T('6 16:00'), [-0.8538, 49.3513], 'formed', 'Falls back toward Colleville; time an estimate (OB p. 100).'],
  ]),
  U('omaha-1-16', 'us', '1st Battalion, 16th Infantry', '1/16', 'infantry', 'battalion', 870, null, [
    [T('6 05:40'), [-0.8550, 49.5520], 'moving', 'Lowered from the Samuel Chase; place an estimate (OB p. 40, photograph).', BN_WAVE],
    [T('6 07:40'), [-0.8580, 49.3685], 'moving', 'Lands on time between E-1 and E-3 (OB p. 54).', BN_LINE],
    [T('6 08:00'), [-0.8580, 49.3652], 'engaged', 'At the shingle; A Company loses 48 men to mines and fire below WN64 (OB pp. 54, 73).'],
    [T('6 09:00'), [-0.8560, 49.3640], 'moving', 'B and C head for G/16\'s gap (OB p. 73).'],
    [T('6 09:30'), [-0.8545, 49.3602], 'moving', 'B and C on the crest (OB p. 73).'],
    [T('6 13:00'), [-0.8572, 49.3528], 'engaged', 'B and C at the coastal highway near the German bivouac, clearing snipers (OB p. 100).'],
    [T('6 22:00'), [-0.8579, 49.3502], 'formed', '300 yards further south by dark; place an estimate (OB p. 100).'],
  ]),
  U('omaha-3-16', 'us', '3rd Battalion, 16th Infantry', '3/16', 'infantry', 'battalion', 870, null, [
    [T('6 04:30'), [-0.8350, 49.5520], 'moving', 'First-wave boats leave the transports (OB p. 38).', BN_WAVE],
    [T('6 07:00'), [-0.8290, 49.3610], 'engaged', 'L lands 30 minutes late beyond Fox Green under the cliff-like bluff; K on Fox Green; I lost toward Port-en-Bessin (OB pp. 49, 54).', BN_LINE],
    [T('6 07:10'), [-0.8292, 49.3584], 'formed', 'L, 125 men, the only first-wave company fit to act as a unit, reorganizes under the bluff on Fox Red (OB p. 49).'],
    [T('6 07:40'), [-0.8292, 49.3584], 'moving', 'L sets off west under the bluff; time an estimate (OB p. 73).'],
    [T('6 08:00'), [-0.8340, 49.3568], 'engaged', 'L moves west below the F-1 strongpoint and goes up the draw; I lands (OB pp. 54, 73).'],
    [T('6 09:00'), [-0.8325, 49.3548], 'formed', 'WN60 stormed with tanks, mortars and a destroyer; 31 prisoners (OB p. 75).'],
    [T('6 14:00'), [-0.8325, 49.3548], 'moving', 'About 100 men move inland; patrols to Cabourg captured; time an estimate (OB p. 101).', { strength: 300 }],
    [T('6 15:00'), [-0.8174, 49.3496], 'engaged', 'Into le Grand-Hameau; Germans hold Cabourg (OB p. 101).'],
    [T('7 00:30'), [-0.8174, 49.3496], 'formed', 'Blocking the coastal highway at le Grand-Hameau; 17 tanks came up in the evening (OB p. 101).'],
  ]),

  // ---------------------------------------------------------------- tanks
  U('omaha-741-dd', 'us', '741st Tank Battalion, B and C Companies (DD tanks)', '741 DD', 'armour', 'company', 160, null, [
    [T('6 05:40'), [-0.8500, 49.4140], 'moving', 'Launched 6,000 yards out at H-50 into 3–4-foot waves (OB p. 39).', { frontage_m: 1000, depth_m: 200 }],
    [T('6 06:00'), [-0.8500, 49.3950], 'gone', 'Struts break, screens tear, engines flood: 27 of 32 founder; 2 swim in, 3 more beached from an LCT (OB p. 39).'],
  ]),
  U('omaha-741', 'us', '741st Tank Battalion (survivors and A Company)', '741 Tk', 'armour', 'battalion', 100, null, [
    [T('6 05:45'), [-0.8560, 49.4000], 'moving', 'A Company\'s LCTs and the surviving DDs run in; two of A\'s tanks lost far out (OB p. 42).', { frontage_m: 600, depth_m: 300 }],
    [T('6 06:30'), [-0.8526, 49.3677], 'engaged', 'The surviving third of the battalion lands between E-1 and E-3 and fights from the water\'s edge (OB p. 42).', { frontage_m: 800, depth_m: 50 }],
    [T('6 10:50'), [-0.8492, 49.3640], 'engaged', 'Taylor orders all tanks to E-3 at 11:00 (OB p. 81).'],
    [T('6 11:15'), [-0.8455, 49.3625], 'engaged', 'Only three arrive; two knocked out going up E-3 (OB p. 81).', { frontage_m: 200, depth_m: 50 }],
    [T('6 16:45'), [-0.8575, 49.3667], 'moving', 'All remaining tanks ordered inland by E-1 at 17:00 (OB p. 104).'],
    [T('6 17:30'), [-0.8650, 49.3620], 'moving', 'Up the E-1 exit road (OB p. 104).'],
    [T('6 20:00'), [-0.8745, 49.3605], 'engaged', 'Four join the failed attempt on Saint-Laurent before dark; place an estimate (OB p. 104).'],
  ]),
  U('omaha-743', 'us', '743rd Tank Battalion', '743 Tk', 'armour', 'battalion', 300, null, [
    [T('6 05:45'), [-0.8900, 49.4000], 'moving', 'LCTs carry all 32 DDs in, the officers judging the sea too rough to launch (OB p. 39).', { frontage_m: 1500, depth_m: 300 }],
    [T('6 06:25'), [-0.8900, 49.3765], 'engaged', 'B (Dog Green) loses its commander\'s LCT and 8 of 16 tanks; C on Dog White and A with eight dozers on Dog Red/Easy Green land intact (OB pp. 31–32, 42).', { frontage_m: 2500, depth_m: 50 }],
    [T('6 09:30'), [-0.8915, 49.3782], 'engaged', 'Along the shingle and promenade road firing at the bluffs; Carmick shoots where they shoot (OB p. 81).'],
    [T('6 20:30'), [-0.8985, 49.3784], 'moving', 'Up the D-1 exit toward Vierville; time an estimate (OB p. 106).', { frontage_m: 100, depth_m: 600 }],
    [T('6 21:30'), [-0.8986, 49.3730], 'formed', 'Bivouac near Vierville; place an estimate (OB p. 106).', { frontage_m: 400, depth_m: 300 }],
  ]),
  U('omaha-b-745', 'us', 'B Company, 745th Tank Battalion', 'B/745', 'armour', 'company', 80, null, [
    [T('6 16:30'), [-0.8345, 49.3592], 'moving', 'Lands on Fox Green (OB p. 106).', CO],
    [T('6 18:30'), [-0.8345, 49.3580], 'moving', 'Up the new F-1 road; time an estimate.'],
    [T('6 20:00'), [-0.8340, 49.3530], 'formed', 'On the high ground above F-1, three tanks lost to mines (OB p. 106).'],
  ]),

  // ---------------------------------------------------------------- engineers
  U('omaha-setf', 'us', 'Special Engineer Task Force (gap teams of the 146th and 299th Engineer Combat Battalions and Navy demolition units)', 'Gap teams', 'engineers', 'battalion', 1000, null, [
    [T('6 04:55'), [-0.8700, 49.5520], 'moving', 'Demolition teams start in on LCMs (Morison p. 120).', BN_WAVE],
    [T('6 06:33'), [-0.8650, 49.3695], 'engaged', 'Sixteen teams land among the obstacles, half of them late, most carried east (OB p. 42).', { frontage_m: 3500, depth_m: 100 }],
    [T('6 07:00'), [-0.8650, 49.3690], 'engaged', 'Six gaps blown, four of them on Easy Red, and three partial; only one marked (OB p. 43).'],
    [T('6 08:00'), [-0.8650, 49.3680], 'formed', 'Tide over the obstacles; survivors wait at the shingle; 41 percent casualties for the day (OB p. 43).', { strength: 600 }],
    [T('6 14:00'), [-0.8650, 49.3690], 'engaged', 'Back to the obstacles on the falling tide (OB p. 102).'],
    [T('6 20:00'), [-0.8650, 49.3690], 'formed', '13 gaps open and marked; about 35 percent of the obstacles cleared (OB p. 103).'],
  ]),

  // ---------------------------------------------------------------- follow-up regiments
  U('omaha-18', 'us', '18th Infantry (1st Division)', '18 Inf', 'infantry', 'regiment', 3100, null, [
    [T('6 09:30'), [-0.8660, 49.4000], 'moving', 'First wave past the line of departure; congestion off Easy Red (OB p. 81).', REGT],
    [T('6 10:15'), [-0.8634, 49.3650], 'engaged', '2/18 lands just west of E-1; 22 LCVPs, 2 LCI(L)s and 4 LCTs lost on the obstacles (OB p. 83).'],
    [T('6 11:30'), [-0.8640, 49.3637], 'engaged', 'With a destroyer, takes the last pillbox at E-1: 20 prisoners (OB p. 83).'],
    [T('6 13:00'), [-0.8582, 49.3611], 'moving', '1/18 and 3/18 land, delayed by the 115th landing on top of them; Wyman gives them the 16th\'s missions (OB pp. 85, 100).'],
    [T('6 15:00'), [-0.8540, 49.3470], 'engaged', '2/18 passing west of G/16 toward Colleville; 1/18 clearing the head of E-1 (OB p. 100).'],
    [T('7 00:30'), [-0.8480, 49.3428], 'formed', '2/18 500 yards south and southeast of Colleville; 1/18 near the Saint-Laurent–Colleville road; 3/18 short of the highway (OB pp. 100–101).'],
  ]),
  U('omaha-115', 'us', '115th Infantry (29th Division)', '115 Inf', 'infantry', 'regiment', 3100, null, [
    [T('6 11:00'), [-0.8700, 49.4000], 'moving', 'LCIs miss their control vessel for Dog Red and Easy Green and head east (OB p. 84).', REGT],
    [T('6 11:45'), [-0.8650, 49.3636], 'engaged', 'All three battalions land together on Easy Red at E-1, on top of the 18th (OB pp. 84–85).'],
    [T('6 14:00'), [-0.8610, 49.3625], 'moving', 'Off the beach, mostly east of the draw, men hand-carrying their heavy weapons (OB pp. 85, 97–98).'],
    [T('6 16:00'), [-0.8729, 49.3580], 'engaged', '2/115 fights a German company in Saint-Laurent all afternoon; Slappey goes inland to find his battalions (OB pp. 85, 98).'],
    [T('6 21:30'), [-0.8790, 49.3566], 'formed', 'Drawn south of Saint-Laurent near the Formigny road after naval shells hit the village at dusk; place an estimate (OB p. 98).'],
  ]),
  U('omaha-26', 'us', '26th Infantry (1st Division)', '26 Inf', 'infantry', 'regiment', 3100, null, [
    [T('6 13:00'), [-0.8600, 49.5520], 'moving', 'Arrives in the transport area with Force B (OB p. 101).', REGT],
    [T('6 17:30'), [-0.8500, 49.5000], 'moving', 'Ordered to land at 18:00 near E-3; time of setting off an estimate (OB p. 101).'],
    [T('6 19:00'), [-0.8440, 49.3650], 'moving', 'Landing near E-3 (OB p. 101).'],
    [T('6 21:00'), [-0.8445, 49.3612], 'formed', 'Ashore (OB p. 101).'],
    [T('6 22:00'), [-0.8445, 49.3612], 'moving', 'Battalions start inland; time an estimate (OB p. 101).'],
    [T('7 00:30'), [-0.8789, 49.3493], 'moving', '3/26 moving to the Saint-Laurent–Formigny road, 2/26 behind it; 1/26 east of E-3; place an estimate (OB p. 101).'],
  ]),

  // ---------------------------------------------------------------- German units
  U('omaha-de-wn-d1', 'de', 'Strongpoint garrisons WN70–WN74 at the Vierville draw (726th and 916th Grenadier Regiments)', 'WN 70–74', 'infantry', 'company', 250, null, [
    [T('5 23:00'), [-0.9020, 49.3770], 'formed', 'Garrisons of WN70 to WN74 round the Vierville draw (D-1); company split estimated (en Wikipedia: five companies in 15 strongpoints).', { frontage_m: 2000, depth_m: 200, facing: 330 }],
    [T('6 06:30'), [-0.9020, 49.3770], 'engaged', 'Enfilade fire wrecks A/116 on Dog Green (OB p. 45).'],
    [T('6 09:48'), [-0.9020, 49.3770], 'engaged', 'McCook blows the WN74 cliff guns off the face (Morison p. 144).'],
    [T('6 13:00'), [-0.9050, 49.3800], 'engaged', 'D-1 strongpoints silenced by Texas and McCook; 30 surrender to engineers on the beach (OB p. 95; Morison p. 148). WN73 still fights the Rangers.', { frontage_m: 400, strength: 100 }],
    [T('6 17:00'), [-0.9067, 49.3811], 'destroyed', 'WN73 taken by C/2nd Rangers "toward the end of the afternoon"; 69 dead found (OB p. 77). WN74 surrenders to Rangers after 16:25 (Morison p. 144).'],
  ]),
  U('omaha-de-wn-d3', 'de', 'Strongpoint garrisons WN66–WN69 at les Moulins and Saint-Laurent', 'WN 66–69', 'infantry', 'company', 200, null, [
    [T('5 23:00'), [-0.8795, 49.3690], 'formed', 'WN66 and WN68 either side of the les Moulins draw (D-3), WN69 inland at Saint-Laurent; estimate.', { frontage_m: 600, depth_m: 600, facing: 330 }],
    [T('6 06:30'), [-0.8795, 49.3690], 'engaged', 'Fire from both sides of D-3 shatters F/116 (OB p. 47).'],
    [T('7 00:30'), [-0.8795, 49.3690], 'engaged', 'Les Moulins draw "still barred by enemy resistance in the weakening strongpoints" at dark (OB p. 106).', { strength: 100 }],
  ]),
  U('omaha-de-wn-east', 'de', 'Strongpoint garrisons WN60–WN65 (E-1, E-3 and F-1 draws)', 'WN 60–65', 'infantry', 'company', 450, null, [
    [T('5 23:00'), [-0.8430, 49.3618], 'formed', 'WN65 and WN64 at E-1, WN62 and WN61 at E-3, WN60 at F-1; artillery observers of AR 352 in WN61 and WN62 (de Wikipedia).', { frontage_m: 2600, depth_m: 200, facing: 340 }],
    [T('6 06:30'), [-0.8430, 49.3618], 'engaged', 'Crossfire on Fox Green and the east of Easy Red (OB p. 48).'],
    [T('6 09:00'), [-0.8430, 49.3618], 'engaged', 'WN60 stormed by L/16; WN61 lost (OB p. 75; en Wikipedia).', { frontage_m: 1800, strength: 300 }],
    [T('6 11:30'), [-0.8438, 49.3610], 'engaged', 'WN64 and WN65 at E-1 gone; WN62 at E-3 still firing (OB pp. 71, 83).', { frontage_m: 400, strength: 120 }],
    [T('6 15:00'), [-0.8438, 49.3610], 'destroyed', 'Carmick and Frankford comb the Colleville draw; prisoners led down (Morison p. 145). de Wikipedia gives 14:35 for the end of WN62.'],
  ]),
  U('omaha-de-2-916', 'de', 'II. Bataillon, Grenadier-Regiment 916 (352nd Infantry Division)', 'II/916', 'infantry', 'battalion', 600, 'omaha-goth', [
    [T('5 23:00'), [-0.8700, 49.3480], 'formed', 'Behind the beach between Saint-Laurent, Colleville and Formigny; place an estimate (en Wikipedia; Harrison p. 320).', { frontage_m: 2500, depth_m: 1500 }],
    [T('6 07:30'), [-0.8700, 49.3480], 'moving', 'Companies go forward to the bluffs and villages; time an estimate.'],
    [T('6 09:00'), [-0.8719, 49.3515], 'engaged', 'Small groups dug in along hedgerows stop the scattered American parties short of their objectives (OB p. 92).'],
    [T('6 18:00'), [-0.8700, 49.3552], 'engaged', 'Still holding Saint-Laurent and Colleville; reports infiltration to the line Colleville–Louvières–Asnières (OB p. 113, German time adjusted).'],
    [T('6 23:00'), [-0.8805, 49.3446], 'engaged', 'Pulled back toward Formigny, where its headquarters troops hold on 7 June; place an estimate (en Wikipedia). The divisional engineer battalion joins in the evening (Harrison p. 334).'],
  ]),
  U('omaha-de-2-915', 'de', 'II. Bataillon, Grenadier-Regiment 915, with an anti-tank company (sent from Kampfgruppe Meyer)', 'II/915', 'infantry', 'battalion', 700, null, [
    [T('6 10:00'), [-0.7800, 49.2950], 'moving', 'Split off from Kampfgruppe Meyer\'s march toward Crépon when Kraiss sees a threat to Bayeux from Saint-Laurent; with 12 self-propelled 75-mm anti-tank guns; place an estimate near Tour-en-Bessin (Harrison p. 330, German time adjusted).', { frontage_m: 100, depth_m: 1000 }],
    [T('6 12:40'), [-0.8400, 49.3420], 'moving', 'Comes up southeast of Colleville; place an estimate (Harrison p. 330).'],
    [T('6 13:10'), [-0.8465, 49.3478], 'engaged', 'Counterattacks at Colleville: G/16 fights on the defensive until about 15:00, "the nearest approach on D Day to a German counterattack made in any strength" (OB p. 98). Reported stopped with heavy losses (Harrison p. 330).', { frontage_m: 600, depth_m: 200 }],
    [T('6 19:00'), [-0.8460, 49.3454], 'moving', 'Falls back toward Formigny, where it is on 7 June; time an estimate (en Wikipedia). Harrison p. 338 contradicts himself on this battalion.', { strength: 450 }],
    [T('6 21:00'), [-0.8934, 49.3366], 'formed', 'At Formigny; place an estimate.'],
  ]),
  U('omaha-de-1-914', 'de', 'I. Bataillon, Grenadier-Regiment 914 (or II.: the sources differ)', 'I/914', 'infantry', 'battalion', 600, null, [
    [T('5 23:00'), [-0.9800, 49.3760], 'formed', 'South of the coast road between Saint-Pierre-du-Mont and Cricqueville; place an estimate. Harrison p. 322 names the 1st Battalion, en Wikipedia the 2nd behind Pointe du Hoc.', { frontage_m: 1500, depth_m: 800 }],
    [T('6 13:00'), [-0.9800, 49.3760], 'moving', 'Moves on the Point; time an estimate.'],
    [T('6 14:30'), [-0.9815, 49.3894], 'engaged', 'Counterattacks on the Point from the direction of Saint-Pierre-du-Mont, stopped by the Rangers\' mortar (OB p. 91).', { frontage_m: 600, depth_m: 200 }],
    [T('6 22:00'), [-0.9880, 49.3860], 'moving', 'Works through the orchards south of the Rangers\' highway position; place an estimate (SUA).'],
    [T('6 23:30'), [-0.9890, 49.3880], 'engaged', 'First night attack on the highway force; the second at about 01:00 (SUA).'],
    [T('7 01:00'), [-0.9890, 49.3885], 'engaged', 'Second attack on the D–E angle (SUA).'],
  ]),
  U('omaha-de-ar-352', 'de', 'Artillerie-Regiment 352 (battalions firing on Omaha)', 'AR 352', 'artillery', 'regiment', 1200, null, [
    [T('5 23:00'), [-0.8700, 49.3307], 'formed', 'Three 105-mm battalions and one 150-mm (OB p. 27); batteries never located on D-Day; drawn behind Surrain–Formigny, place an estimate.', { frontage_m: 3000, depth_m: 1000 }],
    [T('6 06:30'), [-0.8700, 49.3307], 'engaged', 'Observers in WN61 and WN62 direct fire on the beach (de Wikipedia).'],
    [T('6 17:00'), [-0.8700, 49.3307], 'engaged', 'The afternoon shelling, heaviest from Easy Green east, "probably due to the 352d Divisional Artillery" (OB pp. 101–102, 110).'],
    [T('7 00:30'), [-0.8700, 49.3307], 'engaged', 'Still in action (OB p. 108).'],
  ]),
  U('omaha-de-pi-352', 'de', 'Pionier-Bataillon 352', 'Pi 352', 'engineers', 'battalion', 500, null, [
    [T('6 18:00'), [-0.9478, 49.2514], 'moving', 'The division\'s last reserve leaves Saint-Martin-de-Blagny to join the 916th (Harrison p. 334); time an estimate.', { frontage_m: 100, depth_m: 600 }],
    [T('6 23:30'), [-0.8989, 49.3367], 'formed', 'Near Formigny under the 916th; place an estimate.'],
  ]),

  // ---------------------------------------------------------------- Force O and Bombarding Force C
  U('omaha-ancon', 'us', 'USS Ancon (headquarters ship: Hall, Gerow)', 'Ancon', 'ship', null, null, 'omaha-hall', [
    [T('6 01:15'), [-0.8800, 49.8000], 'moving', 'Leads the Force O transports down Channel 3 (Morison p. 118).', AP],
    [T('6 02:51'), [-0.8800, 49.5560], 'formed', 'Anchors in the transport area, 11 miles off shore (OB p. 38; Morison p. 119).'],
    [T('7 01:00'), [-0.8800, 49.5560], 'formed', null],
  ]),
  U('omaha-jefferson', 'us', 'USS Thomas Jefferson (transport, 116th RCT)', 'T. Jefferson', 'ship', null, null, null, [
    [T('6 01:15'), [-0.9000, 49.8000], 'moving', null, AP],
    [T('6 03:00'), [-0.9000, 49.5560], 'formed', 'Lowers all its craft in 66 minutes; they leave the rendezvous at 04:30 (OB p. 38).'],
    [T('7 01:00'), [-0.9000, 49.5560], 'formed', null],
  ]),
  U('omaha-chase', 'us', 'USS Samuel Chase (transport, 16th RCT)', 'S. Chase', 'ship', null, null, null, [
    [T('6 01:15'), [-0.8500, 49.8000], 'moving', null, AP],
    [T('6 03:00'), [-0.8500, 49.5560], 'formed', 'Rail-loads its landing craft (Morison p. 119).'],
    [T('7 01:00'), [-0.8500, 49.5560], 'formed', null],
  ]),
  U('omaha-henrico', 'us', 'USS Henrico (transport, 16th RCT)', 'Henrico', 'ship', null, null, null, [
    [T('6 01:15'), [-0.8350, 49.7900], 'moving', null, AP],
    [T('6 03:00'), [-0.8350, 49.5600], 'formed', 'In the eastern line of transports; place an estimate (Morison p. 119).'],
    [T('7 01:00'), [-0.8350, 49.5600], 'formed', null],
  ]),
  U('omaha-empire-javelin', 'gb', 'HMS Empire Javelin (landing ship, infantry)', 'E. Javelin', 'ship', null, null, null, [
    [T('6 01:15'), [-0.9150, 49.7900], 'moving', null, AP],
    [T('6 03:00'), [-0.9150, 49.5600], 'formed', 'Troops go down canvas "helter-skelters" into the craft (Morison p. 119); place an estimate.'],
    [T('7 01:00'), [-0.9150, 49.5600], 'formed', null],
  ]),
  U('omaha-augusta', 'us', 'USS Augusta (flagship, Western Naval Task Force: Kirk, Bradley)', 'Augusta', 'ship', null, null, 'omaha-kirk', [
    [T('6 01:15'), [-0.9300, 49.8000], 'moving', 'Kirk\'s flagship, with Bradley aboard, comes to the Omaha area; place an estimate.', CL],
    [T('6 03:30'), [-0.9300, 49.5650], 'formed', 'Off the beaches by the transport area; landing craft pass her (OB p. 39). Kirk sends his gunnery officer and one of Bradley\'s staff in a PT boat to look (Morison p. 150).'],
    [T('7 01:00'), [-0.9300, 49.5650], 'formed', null],
  ]),
  U('omaha-texas', 'us', 'USS Texas (battleship; flag of Rear Adm. Bryant)', 'Texas', 'ship', null, null, 'omaha-bryant', [
    [T('6 01:15'), [-0.9200, 49.8000], 'moving', 'Leads the western bombardment column behind HMS Glasgow (Morison p. 118).', BB],
    [T('6 04:30'), [-0.9300, 49.4280], 'formed', 'At her station in the western fire support area; place an estimate (Morison p. 120).'],
    [T('6 05:50'), [-0.9300, 49.4280], 'engaged', 'Opens on Pointe du Hoc with 14-inch and on the west side of the Vierville draw (Morison p. 121; SUA).'],
    [T('6 11:40'), [-0.9300, 49.4280], 'moving', 'Bryant brings her closer in (Morison p. 148).'],
    [T('6 12:15'), [-0.9150, 49.4020], 'engaged', '12:23–12:30: six 14-inch shells into the Vierville exit strongpoints; later fire on Longueville and Formigny; 421 rounds of 14-inch in the day (Morison p. 148).'],
    [T('7 01:00'), [-0.9150, 49.4020], 'formed', null],
  ]),
  U('omaha-arkansas', 'us', 'USS Arkansas (battleship)', 'Arkansas', 'ship', null, null, null, [
    [T('6 01:15'), [-0.8200, 49.8000], 'moving', 'Leads the eastern column (Morison p. 118).', BB],
    [T('6 04:30'), [-0.8100, 49.4120], 'formed', 'Eastern fire support area; place an estimate.'],
    [T('6 05:30'), [-0.8100, 49.4120], 'engaged', 'Fired on by a battery near Port-en-Bessin; at 05:52 shifts to les Moulins; 350 rounds of 12-inch in the day (Morison pp. 121–122, 148).'],
    [T('7 01:00'), [-0.8100, 49.4120], 'formed', 'At dusk a Ju 88\'s bomb falls 35 yards away (OB p. 111).'],
  ]),
  U('omaha-glasgow', 'gb', 'HMS Glasgow (cruiser)', 'Glasgow', 'ship', null, null, null, [
    [T('6 01:15'), [-0.9100, 49.8000], 'moving', 'Leads the column to the western fire support area (Morison p. 118).', CL],
    [T('6 04:30'), [-0.9050, 49.4320], 'formed', 'Western area; place an estimate.'],
    [T('6 05:52'), [-0.9050, 49.4320], 'engaged', '219 rounds on the bluff above les Moulins, then targets south of Grandcamp; 505 rounds of 6-inch (Morison pp. 122, 149).'],
    [T('7 01:00'), [-0.9050, 49.4320], 'formed', null],
  ]),
  U('omaha-montcalm', 'gb', 'FS Montcalm (French cruiser; flag of Contre-Amiral Jaujard)', 'Montcalm', 'ship', null, null, null, [
    [T('6 01:15'), [-0.8000, 49.8000], 'moving', null, CL],
    [T('6 04:30'), [-0.7900, 49.4060], 'formed', 'Eastern area; place an estimate.'],
    [T('6 05:30'), [-0.7900, 49.4060], 'engaged', 'Answers the Sainte-Honorine guns, fires on Port-en-Bessin, then six targets behind the west end of the beach; 174 more rounds later (Morison pp. 123, 149).'],
    [T('7 01:00'), [-0.7900, 49.4060], 'formed', null],
  ]),
  U('omaha-georges-leygues', 'gb', 'FS Georges Leygues (French cruiser)', 'G. Leygues', 'ship', null, null, null, [
    [T('6 01:15'), [-0.8100, 49.8000], 'moving', null, CL],
    [T('6 04:30'), [-0.8300, 49.4100], 'formed', 'Eastern area; place an estimate.'],
    [T('6 05:50'), [-0.8300, 49.4100], 'engaged', 'Shells the bluffs at E-3, where the cemetery is now; more targets later than Montcalm (Morison pp. 122, 149).'],
    [T('7 01:00'), [-0.8300, 49.4100], 'formed', null],
  ]),
  U('omaha-satterlee', 'us', 'USS Satterlee (destroyer)', 'Satterlee', 'ship', null, null, null, [
    [T('6 04:00'), [-0.9700, 49.4400], 'moving', 'To her station off Pointe du Hoc; place an estimate.', DD],
    [T('6 06:30'), [-0.9850, 49.4190], 'engaged', '2,500 yards off the Point, sweeps the cliff top as the Rangers come in; shore fire control contact at 07:28 (SUA).'],
    [T('6 17:23'), [-0.9850, 49.4190], 'engaged', '70 percent of her ammunition fired, 164 salvos (SUA).'],
    [T('6 17:30'), [-0.9850, 49.4190], 'moving', 'Relieved by Barton and Thompson (Harrison p. 322).'],
    [T('6 18:30'), [-0.9500, 49.4600], 'formed', null],
  ]),
  U('omaha-talybont', 'gb', 'HMS Talybont (Hunt-class destroyer)', 'Talybont', 'ship', null, null, null, [
    [T('6 05:30'), [-0.9700, 49.4350], 'engaged', 'Bombards Pointe du Hoc from 2.7 miles (SUA).', DD],
    [T('6 06:45'), [-0.9750, 49.4120], 'engaged', 'Closes and rakes the cliff positions for 15 minutes as the Rangers run in on the wrong course (SUA).'],
    [T('6 07:15'), [-0.9750, 49.4120], 'formed', null],
  ]),
  U('omaha-thompson', 'us', 'USS Thompson (destroyer)', 'Thompson', 'ship', null, null, null, [
    [T('6 05:40'), [-0.9330, 49.4140], 'engaged', '2,200 yards off Pointe de la Percée; 163 rounds before and after H-hour (Morison p. 121).', DD],
    [T('6 11:00'), [-0.9370, 49.4050], 'engaged', 'Takes apart the radar station west of Pointe de la Percée (Morison p. 147).'],
    // She lies to off Easy Red while she fires, comes about there, and steams back west to les Moulins.
    [T('6 11:40'), [-0.8550, 49.3760], 'engaged', 'Off Easy Red: a villa, then a rocket battery silenced after noon (Morison p. 147).', { facing: 118 }],
    [T('6 12:20'), [-0.8550, 49.3760], 'engaged', 'The rocket battery silenced, she moves west (Morison p. 147); the time an estimate.', { facing: 288 }],
    [T('6 13:00'), [-0.8790, 49.3810], 'engaged', 'Off les Moulins; fire again at 14:03 (Morison p. 147).'],
    [T('6 17:20'), [-0.9300, 49.4040], 'engaged', '12 rounds seal an observation slot on Pointe de la Percée; 638 rounds in the day (Morison p. 147).'],
    [T('6 18:30'), [-0.9884, 49.4150], 'formed', 'Relieves Satterlee off Pointe du Hoc (Morison p. 147).'],
  ]),
  U('omaha-mccook', 'us', 'USS McCook (destroyer)', 'McCook', 'ship', null, null, null, [
    [T('6 05:30'), [-0.9050, 49.4200], 'engaged', 'Fires on pillboxes and anti-tank guns at the Vierville exit (Morison p. 121); place an estimate.', DD],
    [T('6 09:33'), [-0.9150, 49.4050], 'engaged', 'Takes on two guns set into the cliff (WN74); 15 minutes later one falls onto the beach, the other blows up (Morison p. 144).'],
    [T('6 10:30'), [-0.9150, 49.3925], 'engaged', 'Within 1,300 yards of the beach between Vierville and Pointe de la Percée (Morison p. 144).'],
    [T('6 12:10'), [-0.9100, 49.3900], 'engaged', 'With Texas on the D-1 strongpoints; reports Germans leaving their concrete to surrender (OB p. 95).'],
    [T('6 16:25'), [-0.9150, 49.3925], 'engaged', 'Germans on the cliff wave a white flag; told to surrender to the Rangers; about 975 rounds in the day (Morison p. 144).'],
    [T('6 17:30'), [-0.9150, 49.3925], 'formed', null],
  ]),
  U('omaha-carmick', 'us', 'USS Carmick (destroyer)', 'Carmick', 'ship', null, null, null, [
    [T('6 05:40'), [-0.8900, 49.4200], 'engaged', '250 rounds on the bluff between Vierville and les Moulins (Morison p. 122); place an estimate.', DD],
    [T('6 08:30'), [-0.8970, 49.3860], 'engaged', 'Ranging the beach up to 900 yards off; fires where the tanks on the promenade road fire (OB p. 81; Morison p. 145).'],
    // From 13:30 she barely moves (1.3 km in four hours): her head comes round slowly from her course in to the way she edges.
    [T('6 13:30'), [-0.8450, 49.3720], 'engaged', 'Called to the Colleville exit to help Frankford; troops then advance up it; 1,127 rounds in the day (Morison p. 145).', { facing: 112 }],
    [T('6 17:20'), [-0.8620, 49.3760], 'engaged', 'Hunts the battery shelling E-1, without success (OB p. 102).', { facing: 290 }],
    [T('6 19:00'), [-0.8620, 49.3760], 'formed', null, { facing: 290 }],
  ]),
  U('omaha-frankford', 'us', 'USS Frankford (destroyer; Capt. Sanders, Comdesron 18)', 'Frankford', 'ship', null, null, null, [
    [T('6 05:00'), [-0.8700, 49.5450], 'formed', 'Screening the transport area (Morison p. 145).', DD],
    [T('6 08:50'), [-0.8700, 49.5450], 'moving', 'Sanders comes in and orders all destroyers close in (Morison p. 143).'],
    [T('6 09:20'), [-0.8500, 49.3720], 'engaged', 'Firing in shoal water up to 800 yards off the beach (Morison p. 145).'],
    [T('6 13:30'), [-0.8440, 49.3700], 'engaged', 'Clears an emplacement holding up troops at the Colleville exit, with Carmick (Morison p. 145).'],
    [T('6 17:55'), [-0.8500, 49.3720], 'moving', 'Back to the screen after 343 rounds (Morison p. 145).'],
    [T('6 19:00'), [-0.8700, 49.5450], 'formed', null],
  ]),
  U('omaha-emmons', 'us', 'USS Emmons (destroyer)', 'Emmons', 'ship', null, null, null, [
    [T('6 05:37'), [-0.7600, 49.3700], 'engaged', '3,000 yards off Port-en-Bessin, straddled by a battery and silences it with 18 rounds (Morison p. 145).', DD],
    [T('6 15:37'), [-0.8150, 49.3700], 'engaged', 'Silences a mortar battery behind Fox Green; then knocks down the Colleville church tower used for spotting; 767 rounds (Morison p. 146); place an estimate.'],
    [T('6 17:00'), [-0.8150, 49.3700], 'formed', null],
  ]),
  U('omaha-doyle', 'us', 'USS Doyle (destroyer)', 'Doyle', 'ship', null, null, null, [
    [T('6 05:40'), [-0.7900, 49.3800], 'engaged', 'Silences a 75-mm battery west of Port-en-Bessin; 300 rounds on the easternmost Fox Green strongpoint before H-hour (Morison pp. 122, 146).', DD],
    [T('6 10:48'), [-0.7900, 49.3800], 'moving', 'Ordered to close the beach (Morison p. 146).'],
    [T('6 11:20'), [-0.8600, 49.3770], 'engaged', 'Off Easy Red, firing on every gun seen shooting; 558 rounds (Morison p. 146).'],
    [T('6 18:00'), [-0.8600, 49.3770], 'formed', null],
  ]),
  U('omaha-baldwin', 'us', 'USS Baldwin (destroyer)', 'Baldwin', 'ship', null, null, null, [
    [T('6 05:40'), [-0.8400, 49.3950], 'engaged', 'Before H-hour on Fox Green, through the smoke (Morison p. 122); place an estimate.', DD],
    [T('6 08:20'), [-0.8650, 49.3920], 'engaged', 'Hit by two shells from a battery east of Port-en-Bessin, 2,700 yards off: the only bombardment ship hit (Morison p. 147).'],
    [T('6 22:30'), [-0.8650, 49.3880], 'formed', 'Off the Easy beaches till dark, 660 rounds (Morison p. 147).'],
  ]),
  U('omaha-harding', 'us', 'USS Harding (destroyer)', 'Harding', 'ship', null, null, null, [
    [T('6 05:40'), [-0.8350, 49.3950], 'engaged', 'Before H-hour on the Fox Green strongpoints (Morison p. 122); place an estimate.', DD],
    [T('6 10:30'), [-0.8700, 49.3800], 'engaged', 'Patrols close in, carrying Rear Adm. Cook and Maj. Gen. Hardy to watch; 457 rounds (Morison p. 146); place an estimate.'],
    [T('6 18:00'), [-0.8700, 49.3800], 'formed', null],
  ]),
  U('omaha-barton', 'us', 'USS Barton (destroyer)', 'Barton', 'ship', null, null, null, [
    [T('6 13:00'), [-0.9700, 49.4300], 'moving', 'Comes to support the Rangers; place an estimate.', DD],
    [T('6 14:30'), [-0.9850, 49.4100], 'engaged', 'Her boat tries to take off the Rangers\' wounded and is driven off by machine-gun fire (SUA).'],
    [T('6 17:30'), [-0.9850, 49.4150], 'engaged', 'Relieves Satterlee off the Point with Thompson (Harrison p. 322).'],
  ]),
];

export const people = [
  P('omaha-gerow', 'Maj. Gen. Leonard T. Gerow', 'Commander, V Corps', 'us', [[T('6 02:51'), 'omaha-ancon'], [T('6 20:30'), 'omaha-v-corps']],
    [[T('6 20:30'), 'leaves', 'Leaves the Ancon for shore with his advance headquarters (OB p. 101).', [-0.8800, 49.5560]],
     [T('6 21:30'), 'action', 'Signals Bradley: "Thank God for the United States Navy!" (Morison p. 152).', null]]),
  P('omaha-huebner', 'Maj. Gen. Clarence R. Huebner', 'Commander, 1st Infantry Division, commanding the whole assault', 'us', [[T('6 02:51'), 'omaha-ancon'], [T('6 19:00'), 'omaha-1-div-hq']],
    [[T('6 15:00'), 'action', 'Answers Rudder via a destroyer: "No reinforcements available" (SUA).', null],
     [T('6 19:00'), 'arrives', 'Lands on Easy Red and joins Wyman at the E-1 command post (OB p. 101).', [-0.8629, 49.3672]]]),
  P('omaha-wyman', 'Brig. Gen. Willard G. Wyman', 'Assistant commander, 1st Infantry Division', 'us', [[T('6 11:30'), 'omaha-1-div-hq']],
    [[T('6 13:00'), 'command', 'Turns each battalion of the 18th Infantry onto the 16th\'s missions as it lands (OB pp. 85, 100).', [-0.8629, 49.3672]]]),
  P('omaha-gerhardt', 'Maj. Gen. Charles H. Gerhardt', 'Commander, 29th Infantry Division', 'us', [[T('6 17:05'), 'omaha-29-div-hq']],
    [[T('6 17:05'), 'leaves', 'Leaves the destroyer escort Maloy for shore (Morison p. 151).', null]]),
  P('omaha-cota', 'Brig. Gen. Norman D. Cota', 'Assistant commander, 29th Infantry Division', 'us', [
    [T('6 07:30'), [-0.8900, 49.3765]], [T('6 07:40'), [-0.8900, 49.3750]], [T('6 08:40'), [-0.8905, 49.3738]], [T('6 09:00'), [-0.8908, 49.3730]],
    [T('6 10:20'), [-0.8935, 49.3728]], [T('6 10:55'), [-0.9050, 49.3742]], [T('6 13:10'), [-0.9045, 49.3765]], [T('6 13:40'), [-0.9042, 49.3796]],
    [T('6 14:30'), [-0.8800, 49.3712]], [T('6 15:30'), [-0.8650, 49.3670]], [T('6 18:00'), [-0.8740, 49.3600]], [T('7 00:30'), [-0.8776, 49.3596]]],
    [[T('6 07:30'), 'arrives', 'Lands on Dog White in LCVP 71 with Canham\'s command group (OB p. 53).', [-0.8900, 49.3765]],
     [T('6 07:45'), 'action', 'Walks the crowded sea wall urging officers to "jar men loose" (OB p. 59).', [-0.8900, 49.3750]],
     [T('6 08:40'), 'action', 'A mortar burst halfway up the bluff kills two men beside him and knocks him and his aide down (OB p. 61).', [-0.8905, 49.3738]],
     [T('6 10:55'), 'action', 'Into Vierville close behind C/116 (OB p. 94).', [-0.9050, 49.3742]],
     [T('6 13:40'), 'action', 'Walks down the silenced Vierville draw to the beach with four or five men, taking five prisoners (OB p. 95).', [-0.9042, 49.3796]],
     [T('6 15:30'), 'action', 'At E-1 with news of the 116th; agrees with Wyman to send a battalion of the 115th against Saint-Laurent (OB p. 85).', [-0.8650, 49.3670]]]),
  P('omaha-canham', 'Col. Charles D. W. Canham', 'Commander, 116th Infantry', 'us', [
    [T('6 07:30'), [-0.8900, 49.3765]], [T('6 07:40'), [-0.8900, 49.3750]], [T('6 09:00'), [-0.8900, 49.3748]], [T('6 09:30'), [-0.8908, 49.3730]],
    [T('6 11:30'), [-0.8990, 49.3732]], [T('6 12:00'), [-0.9050, 49.3742]], [T('6 12:30'), [-0.9100, 49.3712]], [T('7 00:30'), [-0.9100, 49.3712]]],
    [[T('6 07:30'), 'arrives', 'Lands on Dog White with Cota (OB p. 53).', [-0.8900, 49.3765]],
     [T('6 07:50'), 'wounded', 'Hit in the wrist walking behind the sea wall; carries on (OB p. 59).', [-0.8900, 49.3750]],
     [T('6 12:30'), 'command', 'Command post southwest of Vierville, isolated; learns at 18:30 what happened at the Vierville exit (OB p. 95).', [-0.9100, 49.3712]]]),
  P('omaha-taylor', 'Col. George A. Taylor', 'Commander, 16th Infantry', 'us', [
    [T('6 08:15'), [-0.8540, 49.3665]], [T('6 08:25'), [-0.8535, 49.3638]], [T('6 09:30'), [-0.8545, 49.3610]], [T('7 00:30'), [-0.8545, 49.3610]]],
    [[T('6 08:15'), 'arrives', 'Lands on Easy Red with the second headquarters section; the first lost its executive officer and 35 men (OB p. 71).', [-0.8540, 49.3665]],
     [T('6 08:25'), 'action', '"Two kinds of people are staying on this beach, the dead and those who are going to die — now let\'s get the hell out of here" (OB p. 71).', [-0.8535, 49.3638]],
     [T('6 09:30'), 'command', 'Command post just below the bluff crest; sends groups up G/16\'s route; at 11:00 orders all tanks to E-3 (OB pp. 73, 81).', [-0.8545, 49.3610]]]),
  P('omaha-rudder', 'Lt. Col. James E. Rudder', 'Commander, Provisional Ranger Force and 2nd Ranger Battalion', 'us', [[T('6 04:30'), 'omaha-def-2-rgr']],
    [[T('6 07:10'), 'arrives', 'His LCA 888 is the first to beach under the Point (SUA).', [-0.9870, 49.3972]],
     [T('6 07:10'), 'command', 'Orders the 5th Rangers to land at Vierville (SUA).', null],
     [T('6 12:30'), 'action', '"Located Pointe du Hoe — mission accomplished — need ammunition and reinforcements — many casualties" (SUA).', [-0.9885, 49.3962]],
     [T('6 14:00'), 'wounded', 'Wounded twice during the fighting (Harrison p. 322); times not given.', [-0.9885, 49.3962]]]),
  P('omaha-schneider', 'Lt. Col. Max F. Schneider', 'Commander, 5th Ranger Battalion', 'us', [[T('6 05:15'), 'omaha-5-rgr']],
    [[T('6 07:20'), 'command', 'Sees Dog Green and swings the Ranger flotilla east onto Dog White (OB p. 53).', null],
     [T('6 08:05'), 'command', '"Tallyho": each platoon to make its own way inland (OB p. 61).', [-0.8905, 49.3750]]]),
  P('omaha-goranson', 'Capt. Ralph E. Goranson', 'Commander, C Company, 2nd Rangers', 'us', [[T('6 04:30'), 'omaha-c-2-rgr']], []),
  P('omaha-lomell', '1st Sgt. Leonard G. Lomell', 'D Company, 2nd Rangers', 'us', [[T('6 04:30'), 'omaha-def-2-rgr'], [T('6 07:50'), 'omaha-hwy-2-rgr'], [T('6 08:45'), 'omaha-hwy-2-rgr'], [T('6 09:00'), [-0.9910, 49.3880]], [T('6 09:15'), 'omaha-hwy-2-rgr']],
    [[T('6 07:10'), 'wounded', 'Hit in the side by a machine-gun bullet bringing in a box of rope; keeps going (SUA).', [-0.9870, 49.3972]],
     [T('6 09:00'), 'action', 'With S/Sgt. Jack E. Kuhn finds five 155-mm guns camouflaged 250 yards down a lane and disables two with thermite (SUA).', [-0.9910, 49.3880]],
     [T('6 16:00'), 'action', 'Sees about 50 Germans with machine guns and a mortar pass through an orchard (SUA).', [-0.9880, 49.3905]]]),
  P('omaha-spalding', '2d Lt. John M. Spalding', 'Section leader, E Company, 16th Infantry', 'us', [[T('6 04:30'), 'omaha-spalding-e-16']], []),
  P('omaha-dawson', 'Capt. Joseph T. Dawson', 'Commander, G Company, 16th Infantry', 'us', [[T('6 07:00'), [-0.8530, 49.3665]], [T('6 07:30'), [-0.8530, 49.3638]], [T('6 08:00'), [-0.8540, 49.3610]], [T('6 08:30'), 'omaha-2-16']],
    [[T('6 08:00'), 'action', 'Crawls ahead alone and kills the machine-gun crew at the head of the little draw with a grenade, opening the 16th\'s way up (OB pp. 66–69).', [-0.8540, 49.3610]]]),
  P('omaha-bingham', 'Maj. Sidney V. Bingham Jr.', 'Commander, 2nd Battalion, 116th Infantry', 'us', [[T('6 07:00'), 'omaha-2-116']], []),
  P('omaha-fellers', 'Capt. Taylor N. Fellers', 'Commander, A Company, 116th Infantry', 'us', [[T('6 04:30'), 'omaha-a-116']],
    [[T('6 06:45'), 'killed', 'Killed with every officer of his company at the water\'s edge on Dog Green (OB p. 47).', [-0.9040, 49.3810]]]),
  P('omaha-madill', 'Capt. Laurence A. Madill', 'Commander, E Company, 116th Infantry', 'us', [[T('6 04:30'), 'omaha-e-116']],
    [[T('6 06:50'), 'killed', 'Hit twice going back for mortar ammunition: "Senior non-com, take the men off the beach" (OB p. 48).', [-0.8460, 49.3625]]]),
  P('omaha-mullins', 'Lt. Col. Thornton L. Mullins', 'Commander, 111th Field Artillery Battalion', 'us', [[T('6 08:00'), [-0.8800, 49.3714]], [T('6 09:30'), [-0.8790, 49.3714]]],
    [[T('6 08:00'), 'action', '"To hell with our artillery mission. We\'ve got to be infantrymen now" (OB p. 80).', [-0.8800, 49.3714]],
     [T('6 09:30'), 'killed', 'Killed by a sniper at les Moulins while directing a tank\'s fire, already twice wounded; time an estimate (OB p. 80).', [-0.8790, 49.3714]]]),
  P('omaha-hall', 'Rear Adm. John L. Hall Jr.', 'Commander, Force O', 'us', [[T('6 01:15'), 'omaha-ancon']],
    [[T('6 11:37'), 'action', 'The first good news reaches him: Germans coming out of their positions to surrender (Morison p. 150).', null]]),
  P('omaha-kirk', 'Rear Adm. Alan G. Kirk', 'Commander, Western Naval Task Force', 'us', [[T('6 01:15'), 'omaha-augusta']], []),
  P('omaha-bradley', 'Lt. Gen. Omar N. Bradley', 'Commander, First US Army', 'us', [[T('6 01:15'), 'omaha-augusta']],
    [[T('6 10:00'), 'action', 'With the news from Omaha bad, considers sending Force B to Utah or the British beaches (Morison p. 150).', null]]),
  P('omaha-bryant', 'Rear Adm. Carleton F. Bryant', 'Commander, Bombarding Force C (Omaha gunfire support)', 'us', [[T('6 01:15'), 'omaha-texas']],
    [[T('6 09:50'), 'command', '"Get on them, men! Get on them! They are raising hell with the men on the beach" (Morison p. 143).', null]]),
  P('omaha-kraiss', 'Generalleutnant Dietrich Kraiss', 'Commander, 352nd Infantry Division', 'de', [[T('5 23:00'), [-0.8731, 49.2425]], [T('7 01:00'), [-0.8731, 49.2425]]],
    [[T('6 10:00'), 'command', 'Sees a two-pronged threat to Bayeux from Saint-Laurent and Meuvaines; splits II/915 off Kampfgruppe Meyer for Colleville (Harrison p. 330, German time adjusted).', null],
     [T('6 23:00'), 'action', 'Reports to Marcks about 1,200 casualties, "a total loss of men and equipment" in the coastal positions (Harrison p. 334, German time adjusted). Command post at Le Molay-Littry as commonly given.', null]]),
  P('omaha-goth', 'Oberst Ernst Goth', 'Commander, Grenadier-Regiment 916', 'de', [[T('5 23:00'), 'omaha-de-2-916']],
    [[T('6 08:00'), 'action', 'His regiment reports the landings frustrated but asks for reinforcements against the naval fire (Harrison p. 320); his command post is not given in the texts used.', null]]),
];

export const moments = [
  M(T('6 05:41'), 'The DD tanks go down', [
    'At 05:40, 6,000 yards out, the 741st Tank Battalion launched its 32 swimming tanks into 3–4-foot waves. Struts broke, canvas screens tore and engines flooded: two swam ashore and three more were landed from an LCT whose ramp had jammed (Omaha Beachhead p. 39).',
    'Off the west half of the beach the officers of the 743rd judged the sea too rough and carried all their tanks to the sand. The 16th Infantry would land on the east half with a third of its tanks (Omaha Beachhead pp. 39, 42).',
  ], [['DD tanks launched', '32'], ['reached the beach', '5']], [-0.8500, 49.4000, 8]),
  M(T('6 06:36'), 'Dog Green', [
    'A Company, 116th Infantry, grounded 30 yards short of the obstacles in front of the Vierville draw, under fire from the strongpoints on both sides of it and from the cliffs toward Pointe de la Percée. Men dived under water or went over the sides; "fifteen minutes after landing, Company A was out of action for the day" (Omaha Beachhead pp. 45–47).',
    'On its right, C Company of the 2nd Rangers lost 35 of 64 men crossing 250 yards of sand; the survivors climbed the 90-foot cliff with bayonets and toggle ropes and by 07:30 were fighting the strongpoint behind the "fortified" house (Omaha Beachhead pp. 47, 75).',
  ], [['A/116 losses', 'perhaps two-thirds'], ['C/2nd Rangers', '35 of 64 lost on the sand']], [-0.9050, 49.3810, 2.5]),
  M(T('6 07:10'), 'Pointe du Hoc', [
    'Steered toward Pointe de la Percée by mistake, Rudder\'s nine LCAs ran three miles west under the cliffs and touched down forty minutes late. Rockets carried grapnels and wet ropes to the cliff top; with Satterlee and Talybont sweeping the edge, the first Rangers were up within ten minutes (Small Unit Actions, "Pointe du Hoe").',
    'The casemates were empty: the six 155s had been moved. Because the landing was late, the 5th Rangers and two companies of the 2nd, waiting off shore for the signal, were sent to Omaha instead (Omaha Beachhead p. 88).',
  ], [['Rangers', 'about 225'], ['cliff', '85–100 ft']], [-0.9880, 49.3955, 2]),
  M(T('6 07:52'), 'Off Dog White', [
    'Where grass fires smoked the bluff between the Vierville and les Moulins strongpoints, C Company, 116th Infantry, blew the wire across the promenade road at about 07:50 and climbed with few losses. Cota and Canham walked the sea wall telling officers to "jar men loose"; at 08:10 the 5th Rangers followed on Schneider\'s "Tallyho" (Omaha Beachhead pp. 59–61).',
    'By 09:00 some 600 men were on top. The Rangers\' tradition that Cota told them "Rangers, lead the way!" here is not in Omaha Beachhead, Harrison or Morison (Omaha Beachhead p. 93).',
  ], [['up the bluff by 09:00', 'about 600 men']], [-0.8910, 49.3745, 2]),
  M(T('6 08:16'), '"Two kinds of people"', [
    'Colonel George Taylor landed on Easy Red at 08:15 and found men still hugging the shingle: "Two kinds of people are staying on this beach, the dead and those who are going to die — now let\'s get the hell out of here." He sent them up the little draw 500 yards west of E-3, where Captain Dawson of G Company had killed a machine-gun crew with a grenade (Omaha Beachhead pp. 66–71).',
    'Lieutenant Spalding\'s section turned west along the crest and took the E-1 strongpoint (WN64) from behind; at the east end L Company, 16th Infantry, stormed WN60 by 09:00 (Omaha Beachhead pp. 69–75).',
  ], [], [-0.8520, 49.3620, 3]),
  M(T('6 09:05'), 'The guns found', [
    'At about 09:00 First Sergeant Leonard Lomell and Staff Sergeant Jack Kuhn walked down a hedged lane 250 yards south of the coast road and into a camouflaged battery: five 155-mm guns laid toward Utah Beach, ammunition stacked, no crews. Lomell put thermite grenades in two recoil mechanisms; a second patrol finished the rest and fired the powder (Small Unit Actions, "Pointe du Hoe").',
    'The guns the whole Omaha plan had feared were out of action two and a half hours after H-hour (Omaha Beachhead p. 91).',
  ], [['guns', '5 × 155 mm']], [-0.9895, 49.3900, 1.5]),
  M(T('6 09:50'), '"Get on them, men!"', [
    'From about 08:00 destroyers had begun to close on their own; Captain Sanders ordered them all in, and at 09:50 Admiral Bryant called over the radio: "Get on them, men! Get on them! They are raising hell with the men on the beach, and we can\'t have any more of that!" (Morison p. 143).',
    'Scraping bottom 800–1,300 yards off, they fired where tanks fired (Carmick), blew guns off the cliff (McCook) and broke the E-1 strongpoints, which fell about 11:30 (Morison pp. 143–145; Omaha Beachhead pp. 81–83). "Without that gunfire we positively could not have crossed the beaches" (1st Division chief of staff, Morison p. 149).',
  ], [['McCook', 'about 975 rounds'], ['Carmick', '1,127 rounds']], [-0.8800, 49.3850, 9]),
  M(T('6 12:35'), '"Hurled back into the sea"', [
    'The 352nd Division told Seventh Army that the assault had been thrown back into the sea, with fighting only at Colleville (Omaha Beachhead p. 113; the German time is given one hour earlier than printed there).',
    'By then the E-1 draw was open and men were going inland along the bluffs; Vierville had been taken before 11:00 and the Vierville draw would be silenced by Texas and McCook within the hour. The beachhead at midnight was hardly a mile and a half deep, and V Corps had lost about 2,400 men (estimates 2,000–3,000) (Omaha Beachhead pp. 95, 108; Harrison p. 330).',
  ], [['V Corps losses', 'about 2,400 (2,000–3,000)'], ['352nd losses', 'about 1,200 (Kraiss at midnight)']], [-0.8700, 49.3620, 8]),
];

export const posts = [
  ['omaha-wn59', 'WN59, Sainte-Honorine-des-Pertes', [-0.7998, 49.3539], 'Strongpoint east of the landings; artillery observers of AR 352 (de Wikipedia).', 'atlantikwall.co.uk'],
  ['omaha-wn60', 'WN60, east of F-1', [-0.8323, 49.3552], 'Two 75-mm guns, a Renault turret, mortars, 20-mm Flak. Stormed by L/16 and others about 09:00; 31 prisoners (Omaha Beachhead p. 75).', 'atlantikwall.co.uk; OSM'],
  ['omaha-wn61', 'WN61, east side of E-3', [-0.8392, 49.3594], 'An 88-mm and a 50-mm gun, Renault turrets. Knocked out by a DD tank about 07:10 (de Wikipedia); reported lost by German observers by about 09:00 (en Wikipedia).', 'atlantikwall.co.uk; OSM'],
  ['omaha-wn62', 'WN62, west side of E-3', [-0.8476, 49.3600], 'Two 75-mm casemates, two 50-mm guns; artillery observers. Still firing in the afternoon; the Colleville draw cleared after Carmick and Frankford\'s fire (Morison p. 145).', 'atlantikwall.co.uk; OSM'],
  ['omaha-wn63', 'WN63, Colleville (company command post)', [-0.8462, 49.3495], 'A 75-mm gun. Held all day; G/16 stopped at the edge of Colleville (Omaha Beachhead p. 98).', 'atlantikwall.co.uk'],
  ['omaha-wn64', 'WN64, east side of E-1', [-0.8618, 49.3642], 'Two 75-mm guns, mortars, 20-mm Flak. Taken from the rear by Spalding\'s section by midmorning; 21 prisoners (Omaha Beachhead p. 71). Position from one source only.', 'atlantikwall.co.uk'],
  ['omaha-wn65', 'WN65, west side of E-1 (le Ruquet)', [-0.8637, 49.3644], 'An 88-mm gun in a casemate, a 50-mm gun. Reduced about 11:30 with a destroyer\'s fire; 20 prisoners (Omaha Beachhead p. 83).', 'atlantikwall.co.uk; OSM'],
  ['omaha-wn66', 'WN66, east of les Moulins (D-3)', [-0.8787, 49.3701], 'Two 75-mm guns, three Renault turrets, mortars, anti-tank ditch. Still holding at dark (Omaha Beachhead p. 106).', 'atlantikwall.co.uk'],
  ['omaha-wn68', 'WN68, west of les Moulins (D-3)', [-0.8803, 49.3702], 'Infantry weapons and a tank turret. Still holding at dark (Omaha Beachhead p. 106).', 'atlantikwall.co.uk'],
  ['omaha-wn69', 'WN69, Saint-Laurent (rockets)', [-0.8817, 49.3609], 'Rocket battery inland; one near Saint-Laurent was put out by I/116\'s mortars and a naval shell (Omaha Beachhead p. 97).', 'atlantikwall.co.uk'],
  ['omaha-wn70', 'WN70, Hamel-au-Prêtre', [-0.8953, 49.3749], 'Infantry weapons. Found wrecked by naval fire and almost abandoned in the afternoon (Omaha Beachhead pp. 95–96).', 'atlantikwall.co.uk'],
  ['omaha-wn71', 'WN71, east bluff of the Vierville draw (D-1)', [-0.9028, 49.3782], 'Two 75-mm guns, mortars, 20-mm Flak. Silenced by naval fire 12:00–13:00 (Omaha Beachhead p. 95).', 'atlantikwall.co.uk'],
  ['omaha-wn72', 'WN72, mouth of the Vierville draw (D-1)', [-0.9042, 49.3792], 'Two 88-mm guns, a 50-mm gun, anti-tank wall. Texas and McCook 12:00–13:00; 30 prisoners (Omaha Beachhead p. 95; Morison p. 148).', 'atlantikwall.co.uk; OSM'],
  ['omaha-wn73', 'WN73, west bluff of the Vierville draw ("fortified house")', [-0.9067, 49.3811], 'Fought by C/2nd Rangers and a section of B/116 all day; occupied late afternoon, 69 German dead (Omaha Beachhead p. 77).', 'atlantikwall.co.uk; OSM'],
  ['omaha-wn74', 'WN74, le Bec, toward Pointe de la Percée', [-0.9183, 49.3881], '75-mm guns in the cliff, enfilading the beach. McCook knocked them out about 09:48; the garrison surrendered to Rangers after 16:25 (Morison p. 144).', 'atlantikwall.co.uk'],
  ['omaha-stp74a', 'Radar station, Pointe et Raz de la Percée', [-0.9395, 49.3944], 'Taken apart by Thompson about 11:00 (Morison p. 147).', 'atlantikwall.co.uk'],
  ['omaha-pdh-battery', 'Pointe du Hoc battery', [-0.9894, 49.3979], 'Six 155-mm gun positions, casemates and open pits, and an observation post at the tip; the guns had been moved out before the bombing (Small Unit Actions). Taken by the 2nd Rangers from 07:10.', 'Wikidata'],
  ['omaha-pdh-guns', 'Pointe du Hoc guns, field position (place an estimate)', [-0.9910, 49.3880], 'Five 155-mm guns found camouflaged 250 yards down a lane south of the coast road about 09:00 and disabled by Lomell and Kuhn (Small Unit Actions). Position ±250 m.', 'Small Unit Actions (distance); inferred'],
  ['omaha-maisy', 'Maisy battery', [-1.0674, 49.3731], 'Believed four 155-mm howitzers, in fact mobile field guns (Omaha Beachhead p. 23). Bombed by mediums before H-hour and by fighter-bombers in the day (Omaha Beachhead pp. 29, 111).', 'atlantikwall.co.uk; Wikidata'],
];

// Beach sector labels, at the middle of each sector on the sand (boundaries inferred: notes §2.2).
export const sectors = [
  ['Charlie', [-0.9130, 49.3858]],
  ['Dog Green', [-0.9005, 49.3793]],
  ['Dog White', [-0.8913, 49.3757]],
  ['Dog Red', [-0.8825, 49.3727]],
  ['Easy Green', [-0.8738, 49.3697]],
  ['Easy Red', [-0.8600, 49.3658]],
  ['Fox Green', [-0.8400, 49.3606]],
  ['Fox Red', [-0.8250, 49.3566]],
];
