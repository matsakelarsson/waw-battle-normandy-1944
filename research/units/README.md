# Units, people and moments, by sector

One module per sector, written from its notes file (`research/notes/<sector>.md`):
`utah.mjs`, `omaha.mjs`, `gold-juno.mjs`, `sword.mjs`, `day.mjs` (the fleet's
flagships and heavy ships not in a sector, the air, the German command).
`research/units.mjs` gathers them for `assemble.mjs`. Check a module with

    node research/units/validate.mjs research/units/<sector>.mjs

which prints its errors (must be none) and its warnings (each to be looked at:
fix it, or say in the unit's note why it is right).

## The module

```js
// One line on what this is, from which notes.
export const units = [ /* U(...) */ ];
export const people = [ /* P(...) */ ];
export const moments = [ /* M(...) */ ];
```

Build them with the helpers from `./lib.mjs` (import { U, P, M, T } from './lib.mjs'):

- `U(id, side, name, short, type, echelon, strength, commander, points)`:
  - `id`: kebab-case, unique across all sectors: prefix with the sector (`utah-1-8`, `omaha-a-116`, `gj-5-ey`, `sw-9-para`, `de-352-916`).
  - `side`: `us`, `gb` (British, with the French, Polish and Norwegian ships and commandos), `ca`, `de`.
  - `name`: as the map's pop-up shows it ("1st Battalion, 116th Infantry"); `short`: the label on the map ("1/116"), or `null` for none.
  - `type`: `infantry`, `airborne` (paratroops and glider infantry), `armour`, `artillery`, `engineers`, `cavalry` (reconnaissance), `headquarters`, `ship`, `landing-craft`, `aircraft`.
  - `echelon`: `company`, `battalion`, `regiment`, `brigade`, `division`, `corps`, `army`, or `null` (ships, aircraft).
  - `strength`: men (ships: crew, or `null`); `commander`: a person id from `people`, or `null`.
  - `points`: a list of `[time, [lon, lat], state, note, extra]`:
    - `time`: `T('6 06:30')` (6 June 06:30), `T('5 23:40')`, `T('7 00:30')`. The battle runs from 5 June 23:00 to 7 June 01:00. UTC+2 throughout.
    - `state`: `formed`, `moving`, `engaged`, `routed`, `destroyed`, `gone` (from then on not drawn: drowned with its craft, taken prisoner, left the frame).
    - `note`: what the pop-up says at that time, with the source in brackets: `"Lands 2,000 yards south of the planned beach (Utah Beach to Cherbourg p. 43)."` or `null`.
    - `extra` (optional): `{ facing, frontage_m, depth_m, strength }`. `facing` in degrees clockwise from north (without it the unit faces the way it moves). `frontage_m`/`depth_m` carry on to later points until changed (lib.mjs writes them on every point).
- `P(id, name, role, side, track, events)`: `track` is a list of `[time, [lon, lat]]` or `[time, '<unit id>']` (riding with that unit); `events` a list of `[time, kind, text, [lon, lat] | null]`, kinds `wounded`, `killed`, `captured`, `command`, `arrives`, `leaves`, `action`. A person riding with a unit that goes `gone` needs a `leaves` event. People off the map (Rommel at Herrlingen) are not given a track: put what they did into the moments or a unit's note instead.
- `near(place, east, north)`: a point that many metres from a named place, for a unit set beside another at the same place (`near(SME, 200, -150)`), so the place stays named in the source.
- `M(time, title, paragraphs, facts, view)`: a moment of the story. `paragraphs`: a list of strings, plain English, with sources in brackets; `facts`: a list of `[label, value]` or `[]`; `view`: `[lon, lat, km across]`, where the map should look. Two moments may not share a time.

## How to draw them

- **The first point is when the unit appears.** A unit is not drawn before its first point.
  - Paratroops: first point at the drop, where they came down (the drop zone, or the scatter where the notes say so); a second point where the leader gathered them.
  - Glider infantry: first point at the landing.
  - Seaborne assault battalions: first point at the lowering position, state `moving`, `{ frontage_m: 400, depth_m: 600 }` (the boat waves); the next point at the touchdown on the beach at its time; then up the beach.
  - Follow-up units: first point where they landed, at the time.
- **Hold before a move.** Between points a unit moves in a straight line at an even pace. If it stood still and then moved, give a point where it stood (when it started moving), so it does not creep for hours.
- **Sizes**: battalion about 400 × 150 m in line, 100 × 600 m in column; a company 150 × 60; a regiment or brigade 1,200 × 600; a division at rest (headquarters, reserve) 2,000 × 1,500. Ships: battleship `{ frontage_m: 32, depth_m: 175 }`, cruiser 20 × 170, destroyer 11 × 110, transport 18 × 140, LST 15 × 100; landing-craft waves 300 × 500. Aircraft are drawn as one plane per formation.
- **Side by side**: two friendly blocks are not drawn over each other for long (`npm run tracks` finds them): units at one place stand beside or behind each other, a few hundred metres apart.
- **Water**: a land unit must not stand in the sea after it has landed, nor in a river away from a bridge or ford (the validator warns of the sea and of a straight move across a big river).
- **Positions** are to 4 decimals, of a named place you looked up (keep the place in the note). An estimate says so in the note ("place an estimate").
- **German positions** before the landings: their posts, from the notes. Strongpoints (WN) are not units: they are drawn as features from the notes (list them in the module as `export const posts = [[id, name, [lon, lat], text, source]]`).
- Notes for the pop-up are short (one or two sentences) and sourced; the moments carry the story.
