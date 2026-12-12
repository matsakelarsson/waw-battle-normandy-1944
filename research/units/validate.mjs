// Checks one sector module (README.md): errors (must be none) and warnings (look at each).
//   node research/units/validate.mjs research/units/<sector>.mjs
import { readFileSync } from 'node:fs';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
const mod = await import(pathToFileURL(resolve(process.argv[2])).href);
const here = (f) => fileURLToPath(new URL(f, import.meta.url));
const errors = [], warnings = [];
const E = (m) => errors.push(m), Wn = (m) => warnings.push(m);
const SIDES = ['us', 'gb', 'ca', 'de'], TYPES = ['infantry', 'airborne', 'armour', 'artillery', 'engineers', 'cavalry', 'headquarters', 'ship', 'landing-craft', 'aircraft'];
const ECH = ['company', 'battalion', 'regiment', 'brigade', 'division', 'corps', 'army', null], STATES = ['formed', 'moving', 'engaged', 'routed', 'destroyed', 'gone'];
const START = '1944-06-05T23:00', END = '1944-06-07T01:00';
const min = (t) => Date.parse(t + 'Z') / 60000;
// The sea (research/geometry.mjs).
const seaMeta = JSON.parse(readFileSync(here('../downloads/sea.json'), 'utf8')), sea = readFileSync(here('../downloads/sea.bin'));
const atSea = ([lon, lat]) => { const f = seaMeta.frame, i = Math.floor(((lon - f.w) / (f.e - f.w)) * seaMeta.nx), j = Math.floor(((f.n - lat) / (f.n - f.s)) * seaMeta.ny); return i >= 0 && j >= 0 && i < seaMeta.nx && j < seaMeta.ny ? sea[j * seaMeta.nx + i] === 1 : true; };
const inView = ([lon, lat]) => lon > -1.95 && lon < 0.39 && lat > 48.89 && lat < 49.83;
const kx = 72500, ky = 110540, dist = (a, b) => Math.hypot((a[0] - b[0]) * kx, (a[1] - b[1]) * ky);
const ids = new Set(), people = new Set((mod.people || []).map((p) => p.id));
for (const u of mod.units || []) {
  const who = u.id;
  if (!/^[a-z0-9][a-z0-9-]*$/.test(u.id)) E(`${who}: id must be kebab-case`);
  if (ids.has(u.id)) E(`${who}: id used twice`); ids.add(u.id);
  if (!SIDES.includes(u.side)) E(`${who}: side ${u.side}`);
  if (!TYPES.includes(u.type)) E(`${who}: type ${u.type}`);
  if (!ECH.includes(u.echelon ?? null)) E(`${who}: echelon ${u.echelon}`);
  if (u.commander && !people.has(u.commander)) Wn(`${who}: commander ${u.commander} is not in this module's people (fine if another sector has them)`);
  const sea_ = u.type === 'ship' || u.type === 'landing-craft', air = u.type === 'aircraft';
  let prev = null, landed = false;
  for (const p of u.track) {
    if (!STATES.includes(p.state)) E(`${who} ${p.t}: state ${p.state}`);
    if (!(p.t >= START && p.t <= END)) E(`${who} ${p.t}: outside ${START}–${END}`);
    if (!Array.isArray(p.at) || p.at.length !== 2 || !p.at.every(Number.isFinite)) { E(`${who} ${p.t}: at must be [lon, lat]`); continue; }
    if (!inView(p.at)) Wn(`${who} ${p.t}: [${p.at}] is outside the map's ground`);
    if (prev && p.t <= prev.t) E(`${who} ${p.t}: not after the point before (${prev.t})`);
    const wet = atSea(p.at);
    if (sea_ && !wet && p.state !== 'gone') Wn(`${who} ${p.t}: a ship on land at [${p.at}] (fine in a harbour or river mouth: check)`);
    if (!sea_ && !air) { if (!wet) landed = true; else if (landed && p.state !== 'gone') Wn(`${who} ${p.t}: in the sea at [${p.at}] after landing`); }
    if (prev && !air) {
      const km = dist(prev.at, p.at) / 1000, h = (min(p.t) - min(prev.t)) / 60;
      const kmh = km / h;
      if (!sea_ && landed && kmh > 8 && !['gone'].includes(p.state)) Wn(`${who} ${prev.t}→${p.t}: ${km.toFixed(1)} km in ${(h * 60).toFixed(0)} min (${kmh.toFixed(0)} km/h): on foot about 4 km/h, tanks or lorries more; check`);
      if (prev.state === 'formed' && km > 0.15) Wn(`${who} ${prev.t}: 'formed' yet ${km.toFixed(1)} km away at ${p.t}: it creeps there the whole time; add a point where it set off`);
    }
    prev = p;
  }
  if (!u.track.length) E(`${who}: no points`);
}
const times = new Set();
for (const m of mod.moments || []) {
  if (times.has(m.t)) E(`moment ${m.t}: two moments at one time`); times.add(m.t);
  if (!(m.t >= START && m.t <= END)) E(`moment ${m.t}: outside the battle`);
  if (!m.title || !m.body?.length) E(`moment ${m.t}: needs a title and paragraphs`);
  if (m.view && (m.view.length !== 3 || !inView(m.view))) E(`moment ${m.t}: view is [lon, lat, km]`);
}
for (const p of mod.people || []) {
  for (const s of p.track) if (s.with && !ids.has(s.with)) Wn(`${p.id}: rides with ${s.with}, not in this module (fine if another sector has it)`);
  for (const e of p.events) if (!['wounded', 'killed', 'captured', 'command', 'arrives', 'leaves', 'action'].includes(e.kind)) E(`${p.id}: event kind ${e.kind}`);
}
console.log(`${(mod.units || []).length} units, ${(mod.people || []).length} people, ${(mod.moments || []).length} moments, ${(mod.posts || []).length} posts`);
console.log(`errors (${errors.length}):\n${errors.map((e) => '  ' + e).join('\n')}`);
console.log(`warnings (${warnings.length}):\n${warnings.map((e) => '  ' + e).join('\n')}`);
process.exit(errors.length ? 1 : 0);
