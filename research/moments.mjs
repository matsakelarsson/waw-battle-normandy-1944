// The story: which of the sectors' candidate moments are told, by
// "<sector> <time>" (research/units/<sector>.mjs), and moments written here with
// M() from units/lib.mjs. units.mjs sorts them by time.
import { M, T } from './units/lib.mjs';

const ALL = ['day', 'utah', 'omaha', 'gold-juno', 'sword'];
const all = [];
for (const s of ALL) for (const m of (await import(`./units/${s}.mjs`)).moments || []) all.push(`${s} ${m.t}`);

// Told twice: Mallard is told from the Orne (sword 20:55).
const LEFT_OUT = new Set(['day 1944-06-06T20:57']);

export const moments = [
  M(T('5 23:00'), 'The night before', [
    'At 04:15 on 5 June, at Southwick House near Portsmouth, Eisenhower made his final decision: the invasion, put off once for the weather, would go in on 6 June (Battle Summary 39, p. 177). By evening the minesweepers were off the Normandy coast, close enough to make out single houses ashore, and nobody saw them (p. 83).',
    'At 21:15 the BBC broadcast the second line of Verlaine\'s poem with the other messages to the Resistance. German listeners caught it, and the Fifteenth Army east of the Orne warned of an invasion within 48 hours; the Seventh Army, which held this coast, was not alerted (Stacey, p. 120). The first American troop carriers took off at 22:30; at 22:56 the Halifaxes towing Howard\'s six gliders left Tarrant Rushton. At 23:31 RAF Bomber Command opened its attack on the coastal batteries.',
  ], [['Moon', 'nearly full, behind heavy cloud'], ['Wind', 'west-south-west, force 5']], [-0.78, 49.36, 100]),
  ...all.filter((k) => !LEFT_OUT.has(k)),
];
