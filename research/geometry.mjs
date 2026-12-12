// The ground and the period features of battle.yaml, from the open data the
// notes name (topography.md): the sea from OpenStreetMap's coastline, the
// woods, the rivers, the flooded meadows, the roads and railways of 1944, the
// towns and villages. Writes downloads/geometry.json: { areas, features,
// excludes }, each a list of YAML flow lines for assemble.mjs.
// Needs downloads/ (fetch.sh) and .terrain-cache/ (node tools/terrain.mjs).
//   node research/geometry.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { makeGrid } from './grid.mjs';

const here = (f) => fileURLToPath(new URL(f, import.meta.url));
const osm = (name) => JSON.parse(readFileSync(here(`downloads/osm/${name}.json`), 'utf8')).elements;
// The ground's frame: the relief's (terrain/terrain.json), so that the ground reaches as far as the hillshade.
const [W, S, E, N] = JSON.parse(readFileSync(here('../terrain/terrain.json'), 'utf8')).bbox;
const FRAME = { w: W, s: S, e: E, n: N };
const G = makeGrid(FRAME, 40);
// The battle's view (battle.in.yaml), for the detail kept near it.
const VIEW = (() => { const t = readFileSync(here('battle.in.yaml'), 'utf8'); const c = /center: \[([-\d.]+), ([-\d.]+)\]/.exec(t), z = /size_km: \[([\d.]+), ([\d.]+)\]/.exec(t); return { center: [+c[1], +c[2]], size_km: [+z[1], +z[2]] }; })();
const r5 = (p) => [+p[0].toFixed(5), +p[1].toFixed(5)];
const flat = (pts) => `[${pts.map((p) => `[${r5(p).join(', ')}]`).join(', ')}]`;
const poly = (rings) => `[${rings.map(flat).join(', ')}]`;
const q = JSON.stringify;
const areas = [], features = [], excludes = [];
const line = (e) => e.geometry.map((p) => [p.lon, p.lat]);
const tags = (e) => e.tags || {};

/** A relation's member ways stitched into closed rings, by role. */
function rings(rel, role) {
  const parts = rel.members.filter((m) => m.type === 'way' && m.geometry && (m.role || 'outer') === role).map((m) => m.geometry.map((p) => [p.lon, p.lat]));
  const out = [], same = (a, b) => a[0] === b[0] && a[1] === b[1];
  while (parts.length) {
    let r = parts.shift();
    for (let grew = true; grew && !same(r[0], r[r.length - 1]);) {
      grew = false;
      for (let k = 0; k < parts.length; k++) {
        const p = parts[k];
        if (same(r[r.length - 1], p[0])) r = r.concat(p.slice(1));
        else if (same(r[r.length - 1], p[p.length - 1])) r = r.concat(p.slice(0, -1).reverse());
        else if (same(r[0], p[p.length - 1])) r = p.concat(r.slice(1));
        else if (same(r[0], p[0])) r = p.slice(1).reverse().concat(r);
        else continue;
        parts.splice(k, 1); grew = true; break;
      }
    }
    if (r.length > 3) out.push(r);
  }
  return out;
}
/** An element's area as [outer rings, inner rings]. */
const areaOf = (e) => (e.type === 'way' ? [[line(e)], []] : [rings(e, 'outer'), rings(e, 'inner')]);

// ---- The sea: the coastline (OSM, the high-water line) drawn into the grid, and the sea flooded from the Channel up to it.
const coast = osm('coast');
const shore = G.grid();
for (const e of coast) if (tags(e).natural === 'coastline' && e.geometry) G.stroke(shore, line(e), 1);
const sea = G.flood([[-0.8, 49.8]], (c) => !shore[c]);
// The coastline cells on the sea's side go with the sea.
for (let pass = 0; pass < 2; pass++) {
  const grow = sea.slice();
  for (let c = 0; c < sea.length; c++) if (!sea[c] && shore[c]) { const i = c % G.NX; if ((i > 0 && sea[c - 1]) || (i < G.NX - 1 && sea[c + 1]) || sea[c - G.NX] || sea[c + G.NX]) grow[c] = 1; }
  sea.set(grow);
}
const seaShare = sea.reduce((a, b) => a + b, 0) / sea.length;
if (seaShare < 0.15 || seaShare > 0.6) throw new Error(`the sea floods ${(seaShare * 100).toFixed(0)} % of the frame: the coastline leaks`);
const seaRings = G.polygons(sea, 5, 15).flat();
features.push(`    - { kind: water, name: English Channel, aliases: ["the Channel", "Baie de la Seine", "the bay"], polygons: ${poly(seaRings)}, text: "The Baie de la Seine, between the Cotentin and the mouth of the Seine. The coast is drawn at high water; on the morning of 6 June the tide was low, and the landings crossed several hundred metres of bare sand.", source: "OpenStreetMap coastline (ODbL), the high-water line, traced on a 40 m grid", estimate: true, why: "Today's coastline: the harbours at Port-en-Bessin, Courseulles and Ouistreham have grown since, and the dunes at Utah have moved" }`);

// ---- Woods (OSM landuse=forest, natural=wood), on the grid so that adjoining pieces join; at least 4 ha.
const woodsG = G.grid();
for (const e of osm('woods')) {
  const t = tags(e);
  if (t.landuse !== 'forest' && t.natural !== 'wood') continue;
  const [outer, inner] = areaOf(e);
  if (!outer.length) continue;
  G.fill(woodsG, outer, 1);
  if (inner.length) G.fill(woodsG, inner, 0);
}
for (let c = 0; c < woodsG.length; c++) if (sea[c]) woodsG[c] = 0;
const woods = G.polygons(woodsG, 4, 20);
for (const p of woods) areas.push(`      - { kind: woods, polygons: ${poly(p)}, source: "OpenStreetMap woods (ODbL), on a 40 m grid", estimate: true, why: "Today's woods: most of the larger woods of the Bessin and the Cotentin stood in 1944; plantations since then are not told apart" }`);

// ---- Rivers, canals and named streams (OSM waterways), by name, cut to the frame. Names without the French
// article ("La Vire" is the Vire), which goes into the aliases.
const inFrame = ([x, y]) => x >= W && x <= E && y >= S && y <= N;
/** A line cut into its runs inside the frame. */
const clip = (l) => { const out = []; let run = []; for (const p of l) { if (inFrame(p)) run.push(p); else { if (run.length > 1) out.push(run); run = []; } } if (run.length > 1) out.push(run); return out; };
const bare = (n) => n.replace(/^(La |Le |Les |L')/, '');
const BIG = new Set(['La Vire', 'L\'Orne', 'La Douve', 'La Taute', 'La Dives', 'La Touques', 'La Seine', 'L\'Aure', 'L\'Aure Inférieure', 'La Seulles']);
const waterways = new Map();
for (const e of coast) {
  const t = tags(e);
  if (!e.geometry || !t.waterway || !t.name || (t.tunnel && t.tunnel !== 'no')) continue;
  const key = `${t.waterway === 'canal' ? 'canal' : t.waterway === 'river' ? 'river' : 'stream'}|${t.name}`;
  if (!waterways.has(key)) waterways.set(key, []);
  waterways.get(key).push(...clip(line(e)).map((l) => G.simplify(l, t.waterway === 'river' || t.waterway === 'canal' ? 12 : 25)));
}
let nRivers = 0;
for (const [key, lines] of waterways) {
  const [ww, name] = key.split('|');
  if (!lines.length) continue;
  const len = lines.reduce((a, l) => a + l.reduce((s, p, i) => (i ? s + Math.hypot((p[0] - l[i - 1][0]) * G.kx, (p[1] - l[i - 1][1]) * G.ky) : 0), 0), 0);
  if (ww === 'stream' && len < 5000) continue;   // the short ditches with names
  const shown = bare(name), aliases = shown !== name ? `, aliases: ${q([`the ${shown}`, name])}` : '';
  // Rivers: the main ones and the Caen canal (named on the map at every zoom); the rest are streams.
  const major = BIG.has(name) || /Caen à la Mer/i.test(name);
  const kind = major ? 'river' : 'stream';
  const width = /Caen à la Mer/i.test(name) ? 45 : major ? 30 : ww === 'river' ? 8 : 0;
  features.push(`    - { kind: ${kind}, name: ${q(shown)}${aliases}, lines: [${lines.map(flat).join(', ')}]${width ? `, width_m: ${width}` : ''}, source: "OpenStreetMap waterways (ODbL), today's course", estimate: true, why: "Today's course; the larger rivers were canalised or straightened in places before 1944 and little since" }`);
  nRivers++;
}

// ---- The surfaces of the wider rivers and estuaries (OSM water=river, canal, lagoon), as water.
const riverG = G.grid();
for (const e of coast) {
  const t = tags(e);
  if (t.natural !== 'water' || !['river', 'canal', 'lagoon', 'oxbow'].includes(t.water)) continue;
  const [outer, inner] = areaOf(e); if (!outer.length) continue;
  G.fill(riverG, outer, 1); if (inner.length) G.fill(riverG, inner, 0);
}
for (let c = 0; c < riverG.length; c++) if (sea[c]) riverG[c] = 0;
const riverAreas = G.polygons(riverG, 3, 15);
for (const p of riverAreas) features.push(`    - { kind: water, polygons: ${poly(p)}, source: "OpenStreetMap river surfaces (ODbL), on a 40 m grid" }`);

// ---- Wet ground (OSM natural=wetland: the marais of the Cotentin, the Bessin and the Dives) and sand (beaches, dunes).
const wetG = G.grid(), sandG = G.grid();
for (const e of coast) {
  const t = tags(e), g = t.natural === 'wetland' ? wetG : t.natural === 'beach' || t.natural === 'sand' ? sandG : null;
  if (!g) continue;
  const [outer, inner] = areaOf(e); if (!outer.length) continue;
  G.fill(g, outer, 1); if (inner.length) G.fill(g, inner, 0);
}
for (let c = 0; c < wetG.length; c++) { if (sea[c] || riverG[c]) wetG[c] = sandG[c] = 0; if (woodsG[c]) wetG[c] = 0; }

const roadEls = JSON.parse(readFileSync(here('downloads/osm/roads.json'), 'utf8')).elements;

// ---- The floods of 1944 (topography.md 3.1, 3.3): the ground below 3 m NGF in the Douve, Merderet and Taute
// valleys, the strip behind Utah and the lower Aure, below 4 m on the Dives, on IGN's bare-earth grid; only
// pieces of 25 ha or more, with the causeways (every road and railway across) left dry.
const ign = (() => {
  const m = JSON.parse(readFileSync(here('downloads/topography/rgealti-22m.json'), 'utf8')), b = readFileSync(here('downloads/topography/rgealti-22m.bin'));
  const d = new Float32Array(b.buffer, b.byteOffset, b.length / 4);
  return (lon, lat) => { const i = Math.floor(((lon - m.w) / (m.e - m.w)) * m.nx), j = Math.floor(((m.n - lat) / (m.n - m.s)) * m.ny); return i < 0 || j < 0 || i >= m.nx || j >= m.ny ? NaN : d[j * m.nx + i]; };
})();
const FLOODS = [
  // [west, south, east, north, below m NGF, what]
  [-1.50, 49.22, -1.15, 49.52, 3.0, 'Douve, Merderet, Taute and behind Utah'],
  [-1.09, 49.26, -0.905, 49.35, 3.0, 'the Aure below Trévières'],
  [-0.20, 49.12, -0.02, 49.30, 4.0, 'the Dives and the Divette'],
];
const floodG = G.grid();
for (let j = 0; j < G.NY; j++) for (let i = 0; i < G.NX; i++) {
  const c = j * G.NX + i; if (sea[c] || riverG[c]) continue;
  const [lon, lat] = G.lonlat(c);
  // East of the La Barquette lock the tide was kept in the channel by banks (Utah Beach to Cherbourg p. 25): no flood there.
  if (lon > -1.235 && lat < 49.355 && lon < -1.15) continue;
  for (const [w, s, e, n, below] of FLOODS) if (lon >= w && lon <= e && lat >= s && lat <= n) { const h = ign(lon, lat); if (h < below) floodG[c] = 1; break; }
}
for (const e of roadEls) {
  const t = tags(e); if (!e.geometry || !(['motorway', 'trunk', 'primary', 'secondary', 'tertiary'].includes(t.highway) || t.railway)) continue;
  G.stroke(floodG, line(e), 0, 0);
}
const floods = G.polygons(floodG, 25, 30);
for (const p of floods) areas.push(`      - { kind: flooded, polygons: ${poly(p)}, source: "IGN RGE ALTI (Etalab 2.0) below 3 m NGF (the Dives 4 m), on a 40 m grid; topography.md 3.3", estimate: true, why: "No map of the 1944 floods is open; the ground below this height matches the widths the 1945-47 histories give (Utah 1-2 miles, the Aure over a mile, the Merderet about 800 m)" }`);
for (let c = 0; c < wetG.length; c++) if (floodG[c]) wetG[c] = 0;
console.error(`floods ${floods.length} areas, ${Math.round(floodG.reduce((a, b) => a + b, 0) * 0.16)} ha`);

// ---- Modern works left out of the relief (topography.md 2.4): motorways and dual carriageways, quarries and tips.
const exG = G.grid();
for (const e of roadEls) {
  const t = tags(e); if (!e.geometry) continue;
  if (t.highway === 'motorway' || t.highway === 'trunk') G.stroke(exG, line(e), 1);
  else if (t.landuse === 'quarry' || t.landuse === 'landfill') { const [outer] = areaOf(e); if (outer.length) G.fill(exG, outer, 1); }
}
for (const p of G.polygons(exG, 2, 30)) excludes.push(`      - { name: "Modern road or quarry", polygon: ${flat(p[0])}, source: "OpenStreetMap motorways, trunk roads, quarries and tips (ODbL), on a 40 m grid", why: "Cuttings, embankments and pits made after 1944 (topography.md 2.4)" }`);
console.error(`excludes ${excludes.length}`);

// ---- The open plain of Caen (topography.md 4.1), from the Seulles past Creully to the Dives marsh and south
// of Caen; the bocage (the default ground) everywhere else. First in the list, so woods and floods lie on it.
areas.unshift(`      - { kind: winter-grain, polygons: [${flat([[-0.465, 49.345], [-0.20, 49.30], [-0.17, 49.19], [-0.10, 49.05], [-0.10, 48.88], [-0.45, 48.88], [-0.52, 49.10], [-0.56, 49.20], [-0.53, 49.28], [-0.48, 49.31], [-0.465, 49.345]])}], text: "The campagne de Caen: a limestone plain of big open fields with few hedges, under standing wheat and barley in June, and stone villages. Tanks could see and shoot across it for a mile or more.", source: "topography.md 4.1 (the IGN 1947 aerial photos); Harrison, Cross-Channel Attack, p. 181", estimate: true, why: "The edge of the plain drawn by eye from the 1947 photos: roughly the Seulles, with the Bessin's last hedges round Creully" }`);

const wet = G.polygons(wetG, 5, 20), sand = G.polygons(sandG, 1, 10);
for (const p of wet) areas.push(`      - { kind: marsh, polygons: ${poly(p)}, source: "OpenStreetMap wetland (ODbL), on a 40 m grid", estimate: true, why: "Today's wetland: the marshes of the valleys were grazed wet meadow in 1944 as now" }`);
for (const p of sand) areas.push(`      - { kind: sand, polygons: ${poly(p)}, source: "OpenStreetMap beaches and sand (ODbL), on a 40 m grid", estimate: true, why: "Today's beaches and dunes, above high water" }`);
console.error(`rivers and streams ${nRivers}, river surfaces ${riverAreas.length}, wet ground ${wet.length}, sand ${sand.length}`);

// ---- Towns and villages (OSM place nodes, at the centre the map gives them). The towns of 1944 are listed
// here, with a rough built-up radius (topography.md); every other commune centre is a village, drawn as a
// small patch of houses round its centre; hamlets only where the notes name them. Today's merged communes
// take their 1944 names.
const RENAME = { 'Carentan-les-Marais': 'Carentan', 'Cherbourg-en-Cotentin': 'Cherbourg' };
const TOWNS = {   // name: built-up radius in metres, 1944 (estimates; topography.md 4)
  Caen: 1800, 'Le Havre': 2500, Cherbourg: 1600, Bayeux: 700, 'Saint-Lô': 700, Lisieux: 800, Carentan: 500, Valognes: 500,
  'Isigny-sur-Mer': 350, Honfleur: 500, 'Trouville-sur-Mer': 500, Deauville: 450, 'Dives-sur-Mer': 350, Cabourg: 400, Ouistreham: 400,
  'Courseulles-sur-Mer': 350, 'Port-en-Bessin': 250, 'Arromanches-les-Bains': 220, 'Grandcamp-les-Bains': 250, 'Grandcamp-Maisy': 250, 'Sainte-Mère-Église': 300,
  'Saint-Vaast-la-Hougue': 300, 'Douvres-la-Délivrande': 350, 'Villers-Bocage': 350, Montebourg: 300, "Pont-l'Évêque": 400, Falaise: 600,
};
const places = JSON.parse(readFileSync(here('downloads/osm/places.json'), 'utf8')).elements;
const noted = (() => { try { return readFileSync(here('notes/all-names.txt'), 'utf8'); } catch { return ''; } })();
// A settlement's outline: a rough blob round its centre, the same every run (from its position), so it does not read as a drawn shape.
const octagon = ([lon, lat], r) => {
  let h = Math.abs(Math.round(lon * 1e5) * 31 + Math.round(lat * 1e5)) % 2147483647 || 1;
  const rnd = () => ((h = (h * 16807) % 2147483647) / 2147483647);
  const n = 14, ks = Array.from({ length: n }, () => 0.7 + rnd() * 0.5);
  const ring = ks.map((k, i) => { const a = (i / n) * Math.PI * 2; return [lon + (r * k * Math.cos(a)) / G.kx, lat + (r * k * Math.sin(a)) / G.ky]; });
  return [...ring, ring[0]];
};
const settled = [];
for (const e of places) {
  const t = tags(e); if (!t.place || !t.name) continue;
  const name = RENAME[t.name] || t.name, at = e.lat != null ? [e.lon, e.lat] : [e.center.lon, e.center.lat];
  if (!inFrame(at) || G.at(sea, at)) continue;
  const town = TOWNS[name];
  if (t.place === 'hamlet' && !noted.includes(name)) continue;
  settled.push({ name, at, town, pop: town ? 1e6 + town : Number(t.population) || (t.place === 'hamlet' ? 0 : 100) });
}
settled.sort((a, b) => b.pop - a.pop);   // the labels: towns first, then the larger villages
for (const p of settled) features.push(`    - { kind: ${p.town ? 'town' : 'village'}, name: ${q(p.name)}, polygon: ${flat(octagon(p.at, p.town || 160))}, source: "OpenStreetMap place (ODbL), at its centre", estimate: true, why: "${p.town ? 'The built-up area of 1944 as a circle of the radius estimated in geometry.mjs (TOWNS)' : 'A village of 1944 at its centre; its houses are not drawn one by one at this scale'}" }`);
console.error(`towns ${settled.filter((p) => p.town).length}, villages and hamlets ${settled.filter((p) => !p.town).length}`);

// ---- Roads: today's primary and secondary roads (the old routes nationales and the main departmental roads;
// the dual carriageways and motorways built since are left out), grouped by number. Railways: the lines in use
// and the closed ones with a name, both as they were laid (topography.md 5).
const roads = new Map(), rails = new Map();
for (const e of roadEls) {
  const t = tags(e); if (!e.geometry) continue;
  // Secondary roads only near the battle (the view and 10 km round it); farther out the main roads.
  const near = e.geometry.some((p) => Math.abs(p.lon - VIEW.center[0]) * G.kx < VIEW.size_km[0] * 500 + 10000 && Math.abs(p.lat - VIEW.center[1]) * G.ky < VIEW.size_km[1] * 500 + 10000);
  if (t.highway === 'primary' || (t.highway === 'secondary' && near)) {
    const key = `${t.highway}|${t.ref || t.name || ''}`;
    if (!roads.has(key)) roads.set(key, []);
    roads.get(key).push(...clip(line(e)).map((l) => G.simplify(l, 25)));
  } else if (t.railway) {
    const named = t.name && /^(Ligne|Ancienne ligne|Ancienne Ligne)/.test(t.name);
    if (t.railway === 'rail' ? t.service : !(['abandoned', 'disused', 'razed'].includes(t.railway) && named)) continue;
    if (t.railway === 'rail' && !named && t.usage !== 'main' && t.usage !== 'branch') continue;
    // Yard tracks, and the narrow-gauge line to Dives, closed in 1932 (topography.md 5.3).
    if (/^Voie [A-Z]$/.test(t.name || '') || /Caen à Dives/.test(t.name || '')) continue;
    const key = t.name || 'rail';
    if (!rails.has(key)) rails.set(key, []);
    rails.get(key).push(...clip(line(e)).map((l) => G.simplify(l, 15)));
  }
}
for (const [key, lines] of roads) {
  const [hw, ref] = key.split('|');
  if (!lines.length) continue;
  features.push(`    - { kind: road, name: ${q(ref || 'Road')}, named: false, lines: [${lines.map(flat).join(', ')}], width_m: ${hw === 'primary' ? 12 : 8}, source: "OpenStreetMap ${hw} roads (ODbL), today's course", estimate: true, why: "Today's road on the old line; bypasses round the towns built since 1944 are not told apart" }`);
}
for (const [name, lines] of rails) {
  if (!lines.length) continue;
  features.push(`    - { kind: railway, name: ${q(name === 'rail' ? 'Railway' : name)}, named: false, lines: [${lines.map(flat).join(', ')}], source: "OpenStreetMap railways (ODbL), in use or closed", estimate: true, why: "The line as laid; whether each closed line still ran in June 1944 is in topography.md" }`);
}
console.error(`roads ${roads.size} numbers, railways ${rails.size} lines`);

// The sea as a grid, for research/units/validate.mjs (which points of a land unit stand in the water).
writeFileSync(here('downloads/sea.json'), JSON.stringify({ frame: FRAME, cell: 40, nx: G.NX, ny: G.NY }));
writeFileSync(here('downloads/sea.bin'), sea);
writeFileSync(here('downloads/geometry.json'), JSON.stringify({ areas, features, excludes }));
console.error(`sea ${(seaShare * 100).toFixed(1)} % of the frame (${seaRings.length} rings), woods ${woods.length}`);
