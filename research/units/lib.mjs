// Helpers for the sector modules (README.md in this folder).
/** T('6 06:30') → '1944-06-06T06:30' (June 1944). */
export const T = (s) => { const m = /^([567]) (\d\d):(\d\d)$/.exec(s); if (!m) throw new Error(`time "${s}": write it as "6 06:30"`); return `1944-06-0${m[1]}T${m[2]}:${m[3]}`; };
/** A unit; frontage and depth carry on from point to point (the format holds them only at their point). */
export function U(id, side, name, short, type, echelon, strength, commander, points) {
  let fr = null, dp = null;
  const track = points.map(([t, at, state, note, extra = {}]) => {
    if (extra.frontage_m != null) fr = extra.frontage_m;
    if (extra.depth_m != null) dp = extra.depth_m;
    return { t, at, state, note: note ?? undefined, facing: extra.facing, frontage_m: fr ?? undefined, depth_m: dp ?? undefined, strength: extra.strength };
  });
  return { id, side, name, short, type, echelon, strength, commander, track };
}
export const P = (id, name, role, side, track, events = []) => ({ id, name, role, side, track: track.map(([t, w]) => (typeof w === 'string' ? { t, with: w } : { t, at: w })), events: events.map(([t, kind, text, at]) => ({ t, kind, text, at: at ?? undefined })) });
export const M = (t, title, body, facts = [], view = null) => ({ t, title, body, facts, view });
/** A point `east` and `north` metres from a named place: near(SME, 150, -80) keeps the place's name in the source. */
export const near = ([lon, lat], east, north) => [+(lon + east / (111320 * Math.cos((lat * Math.PI) / 180))).toFixed(4), +(lat + north / 110540).toFixed(4)];
