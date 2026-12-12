// Writes battle.yaml: battle.in.yaml with @@AREAS@@, @@FEATURES@@ and
// @@EXCLUDES@@ filled in from geometry.mjs (the sea, woods, water, roads, towns:
// research/notes/topography.md)
// Needs downloads/ (fetch.sh).
//   node research/assemble.mjs && node research/check.mjs
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import YAML from 'yaml';
const here = (f) => new URL(f, import.meta.url);
const run = (f) => execFileSync('node', [fileURLToPath(here(f))], { encoding: 'utf8', maxBuffer: 1 << 28, stdio: ['ignore', 'pipe', 'inherit'] });
run('geometry.mjs');
const { areas, features, excludes } = JSON.parse(readFileSync(here('downloads/geometry.json'), 'utf8'));
let s = readFileSync(here('battle.in.yaml'), 'utf8');
for (const [k, v] of [['EXCLUDES', excludes], ['AREAS', areas], ['FEATURES', features]]) {
  if (!s.includes(`@@${k}@@`)) throw new Error(`battle.in.yaml has no @@${k}@@`);
  s = s.replace(`@@${k}@@`, () => v.join('\n'));
}
// Units, people, moments, posts and weather from the sector modules (units.mjs).
const U = JSON.parse(run('units.mjs'));
const block = (v, indent) => YAML.stringify(v, { lineWidth: 0, flowCollectionPadding: false }).trimEnd().split('\n').map((l) => ' '.repeat(indent) + l).join('\n');
const flowFeatures = U.features.map((f) => `    - ${YAML.stringify(f, { lineWidth: 0, collectionStyle: 'flow' }).trim()}`);
for (const [k, v] of [['POSTS', flowFeatures.join('\n')], ['UNITS', U.units.length ? block(U.units, 2) : '  []'], ['PEOPLE', U.people.length ? block(U.people, 2) : '  []'], ['MOMENTS', block(U.moments, 2)], ['WEATHER', U.weather ? `weather:\n${block(U.weather, 2)}` : '']]) {
  if (!s.includes(`@@${k}@@`)) throw new Error(`battle.in.yaml has no @@${k}@@`);
  s = s.replace(`@@${k}@@`, () => v);
}
if (/@@[^@]+@@/.test(s)) throw new Error(`an unknown placeholder: ${/@@[^@]+@@/.exec(s)[0]}`);
writeFileSync(here('../battle.yaml'), s);
console.log('written', s.split('\n').length, 'lines,', Math.round(s.length / 1024), 'KB');
