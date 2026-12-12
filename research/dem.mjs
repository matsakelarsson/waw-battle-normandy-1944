// Today's elevation (Copernicus GLO-30, the tiles tools/terrain.mjs keeps in
// .terrain-cache/) as a grid over a frame, for working out the low ground
// (the flooded meadows) and the sea's edge. GLO-30 is a surface model: over
// open meadow it is the ground, in woods and towns it stands higher.
//   const z = await demGrid(G, frame)   // Float32Array, one value per cell of G (research/grid.mjs)
//   node research/dem.mjs <lon> <lat>   // one point
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { fromFile } from 'geotiff';

const cache = fileURLToPath(new URL('../.terrain-cache/', import.meta.url));
const name = (lat, lon) => `Copernicus_DSM_COG_10_${lat >= 0 ? 'N' : 'S'}${String(Math.abs(lat)).padStart(2, '0')}_00_${lon >= 0 ? 'E' : 'W'}${String(Math.abs(lon)).padStart(3, '0')}_00_DEM`;

async function tilesFor(frame) {
  const tiles = [];
  for (let lat = Math.floor(frame.s); lat <= Math.floor(frame.n); lat++) for (let lon = Math.floor(frame.w); lon <= Math.floor(frame.e); lon++) {
    const f = `${cache}${name(lat, lon)}.tif`;
    if (!existsSync(f)) { if (existsSync(`${cache}${name(lat, lon)}.sea`)) continue; throw new Error(`${f} missing: run node tools/terrain.mjs first`); }
    const image = await (await fromFile(f)).getImage();
    const [w, s, e, n] = image.getBoundingBox(), width = image.getWidth(), height = image.getHeight();
    const px = (x) => ((x - w) / (e - w)) * width, py = (y) => ((n - y) / (n - s)) * height;
    const x0 = Math.max(0, Math.floor(px(frame.w)) - 1), x1 = Math.min(width, Math.ceil(px(frame.e)) + 2);
    const y0 = Math.max(0, Math.floor(py(frame.n)) - 1), y1 = Math.min(height, Math.ceil(py(frame.s)) + 2);
    if (x1 <= x0 || y1 <= y0) continue;
    const [data] = await image.readRasters({ window: [x0, y0, x1, y1] });
    tiles.push({ w, s, e, n, px, py, x0, y0, ww: x1 - x0, hh: y1 - y0, data });
  }
  return tiles;
}
function sample(tiles, lon, lat) {
  const t = tiles.find((q) => lon >= q.w && lon < q.e && lat > q.s && lat <= q.n);
  if (!t) return 0;   // open sea
  const i = Math.min(t.ww - 1, Math.max(0, Math.floor(t.px(lon) - t.x0))), j = Math.min(t.hh - 1, Math.max(0, Math.floor(t.py(lat) - t.y0)));
  return t.data[j * t.ww + i];
}
export async function demGrid(G, frame) {
  const tiles = await tilesFor(frame), z = new Float32Array(G.NX * G.NY);
  for (let j = 0; j < G.NY; j++) for (let i = 0; i < G.NX; i++) { const [lon, lat] = G.back([i + 0.5, j + 0.5]); z[j * G.NX + i] = sample(tiles, lon, lat); }
  return z;
}
export async function demAt(points) {
  const xs = points.map((p) => p[0]), ys = points.map((p) => p[1]);
  const tiles = await tilesFor({ w: Math.min(...xs), e: Math.max(...xs), s: Math.min(...ys), n: Math.max(...ys) });
  return points.map(([lon, lat]) => sample(tiles, lon, lat));
}
if (process.argv[1] === fileURLToPath(import.meta.url)) console.log((await demAt([[Number(process.argv[2]), Number(process.argv[3])]]))[0]);
