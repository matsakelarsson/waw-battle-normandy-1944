// Gathers the sector modules (research/units/*.mjs: README.md there) into
// battle.yaml's units, people, moments, the strongpoints and batteries and the
// beach sectors (as features), and the weather. Prints JSON for assemble.mjs;
// warns on stderr of ids used twice and moments at one time.
//   node research/units.mjs > /dev/null   # just the warnings
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const SECTORS = ['day', 'utah', 'omaha', 'gold-juno', 'sword'];
const warn = (m) => process.stderr.write(m + '\n');
const mods = [];
for (const s of SECTORS) {
  const f = fileURLToPath(new URL(`units/${s}.mjs`, import.meta.url));
  if (existsSync(f)) mods.push({ sector: s, ...(await import(f)) });
  else warn(`units/${s}.mjs: not written yet`);
}
const { moments: chosen } = await import('./moments.mjs');

const units = [], people = [], ids = new Set(), pids = new Set();
const clean = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined && v !== null));
for (const m of mods) {
  for (const u of m.units || []) {
    if (ids.has(u.id)) { warn(`unit ${u.id} (${m.sector}) is in two modules: the second is left out`); continue; }
    ids.add(u.id);
    units.push(clean({
      id: u.id, side: u.side, name: u.name, short: u.short || undefined, named: u.short === null ? false : undefined, type: u.type,
      echelon: u.echelon || undefined, strength: u.strength || undefined, commander: u.commander || undefined,
      track: u.track.map((p) => clean({ t: p.t, at: p.at, facing: p.facing, frontage_m: p.frontage_m, depth_m: p.depth_m, state: p.state, strength: p.strength, note: p.note })),
    }));
  }
}
// A German unit given no facing at all faces the nearest sea, where the landings came from (without one the
// map turns a unit the way it next moves, so a battalion holding a stretch of coast lay across it).
const seaMeta = JSON.parse(readFileSync(new URL('downloads/sea.json', import.meta.url), 'utf8')), seaBin = readFileSync(new URL('downloads/sea.bin', import.meta.url));
const kx = 111320 * Math.cos((seaMeta.frame.s + seaMeta.frame.n) / 2 * Math.PI / 180), ky = 110540;
const isSea = (lon, lat) => { const i = Math.floor((lon - seaMeta.frame.w) * kx / seaMeta.cell), j = Math.floor((seaMeta.frame.n - lat) * ky / seaMeta.cell); return i >= 0 && j >= 0 && i < seaMeta.nx && j < seaMeta.ny && seaBin[j * seaMeta.nx + i] === 1; };
const toSea = ([lon, lat]) => { for (let r = 100; r < 40000; r *= 1.15) for (let a = 0; a < 360; a += 5) { const t = a * Math.PI / 180; if (isSea(lon + r * Math.sin(t) / kx, lat + r * Math.cos(t) / ky)) return a; } return 0; };
// And a facing holds while a unit stands still: a point with none would turn the unit toward where it goes
// next, hours before it goes.
const same = (a, b) => a && b && a.at[0] === b.at[0] && a.at[1] === b.at[1];
for (const u of units) {
  if (['ship', 'aircraft', 'landing-craft'].includes(u.type)) continue;
  let last = u.side === 'de' && !u.track.some((p) => p.facing != null) ? toSea(u.track[0].at) : null;
  u.track.forEach((p, i) => {
    if (i && !same(p, u.track[i - 1])) last = p.facing ?? null;   // moved: the map faces it the way it came
    else if (p.facing != null) last = p.facing;
    else if (last != null) p.facing = last;
  });
}

for (const m of mods) for (const p of m.people || []) {
  if (pids.has(p.id)) { warn(`person ${p.id} (${m.sector}) is in two modules: the second is left out`); continue; }
  pids.add(p.id);
  people.push(clean({ id: p.id, name: p.name, role: p.role, side: p.side, track: p.track.map(clean), events: p.events.length ? p.events.map(clean) : undefined }));
}
// A commander or a rider who is nowhere: dropped, with a warning.
for (const u of units) if (u.commander && !pids.has(u.commander)) { warn(`unit ${u.id}: commander ${u.commander} is in no module`); delete u.commander; }
for (const p of people) for (const s of p.track) if (s.with && !ids.has(s.with)) warn(`person ${p.id}: rides with ${s.with}, which is in no module`);

// Moments: the story as chosen in moments.mjs, from the sectors' candidates (by sector and time) or written there.
const pool = new Map();
for (const m of mods) for (const mo of m.moments || []) pool.set(`${m.sector} ${mo.t}`, mo);
const moments = [], times = new Set();
for (const c of chosen.length ? chosen : [...pool.keys()]) {   // none chosen yet: every candidate
  const mo = typeof c === 'string' ? pool.get(c) : c;
  if (!mo) { warn(`moments.mjs: no candidate moment "${c}"`); continue; }
  if (times.has(mo.t)) { warn(`two moments at ${mo.t}: "${mo.title}" left out`); continue; }
  times.add(mo.t);
  const v = mo.view;
  moments.push(clean({ t: mo.t, title: mo.title, body: mo.body, facts: mo.facts?.length ? mo.facts : undefined, view: v ? { center: [v[0], v[1]], size_km: [v[2], +(v[2] * 0.62).toFixed(1)] } : undefined }));
}
moments.sort((a, b) => (a.t < b.t ? -1 : 1));

// Strongpoints and batteries, and the beaches' sectors, as features.
const features = [];
const seen = new Set();
for (const m of mods) for (const [id, name0, at, text0, source] of m.posts || []) {
  // "(place an estimate)" and the like go from the name into the text.
  const hedge = /\s*\(([^)]*estimate[^)]*)\)/i.exec(name0), name = hedge ? name0.replace(hedge[0], '') : name0;
  const text = hedge ? `${text0 || ''} (${hedge[1]})`.trim() : text0;
  if (seen.has(name)) continue; seen.add(name);
  features.push(clean({ kind: /batter|Batterie|guns/i.test(`${name} ${id}`) ? 'battery' : 'strongpoint', name, at, text, source: source || `research/notes/${m.sector}.md` }));
}
for (const m of mods) for (const [name, at] of m.sectors || []) features.push({ kind: 'sector', name, at, source: `research/notes/${m.sector}.md, the sector's middle on the sand` });

const day = mods.find((m) => m.sector === 'day');
const weather = day?.weather ? clean({
  text: day.weather.text, source: day.weather.source,
  haze: day.weather.haze?.map(([t, amount]) => ({ t, amount })), sun: day.weather.sun?.map(([t, amount]) => ({ t, amount })), wind: day.weather.wind,
  fires: day.fires?.map(([name, at, radius_m, from, until, text]) => clean({ name, at, radius_m, from, until, text })),
}) : undefined;

process.stdout.write(JSON.stringify({ units, people, moments, features, weather }));
warn(`${units.length} units, ${people.length} people, ${moments.length} moments, ${features.length} posts and sectors`);
