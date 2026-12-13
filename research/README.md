# Research for the Normandy landings (6 June 1944)

`downloads/` is git-ignored (about 630 MB). Rebuild it with:

```sh
sh research/fetch.sh            # fetch what is missing
REFETCH=1 sh research/fetch.sh  # fetch everything again
```

`fetch.sh` runs each block in `fetch.d/*.sh` in turn. They send the
User-Agent `battle-map-research/1.0`. Each block fetches into
`downloads/<topic>/`, and its comments say what each file is.

## Notes

Every claim is marked attested (written 1944–47), modern or inferred, with
page or line references into the downloads.

| File | What it holds |
|---|---|
| `notes/day.md` | The whole day across the front: the decision, the alarms in the German command hour by hour, the clock rule, light, moon, tide and weather, the fleet and its bombardment, the air plan stream by stream, the German reserves (21st Panzer, 12th SS, Panzer Lehr) and their orders. |
| `notes/utah.md` | Utah Beach and the 82nd and 101st Airborne: the drops stick by stick, the gathered groups, Ste-Mère-Église, La Fière, the causeways, the 4th Division and the German 709th and 91st Divisions and 6th Parachute Regiment. |
| `notes/omaha.md` | Omaha and Pointe du Hoc: the sectors and draws, each company's landing, the strongpoints WN 59–74, the destroyers, the climb off the beach, the 352nd Division's day. |
| `notes/gold-juno.md` | Gold and Juno: the 50th and 3rd Canadian Divisions battalion by battalion, the commandos, Port-en-Bessin, the 716th Division's strongpoints, Kampfgruppe Meyer. |
| `notes/sword.md` | Sword and the 6th Airborne: the bridges, Merville, the Dives bridges, the commandos and Lord Lovat, the 3rd Division, Hillman, the 21st Panzer's counter-attack, Mallard. A gazetteer of placed points. |
| `notes/topography.md` | The ground of 1944: elevation (RGE ALTI against GLO-30), modern works, the coast, the floods and how to draw them, rivers and bridges, bocage and plain, towns, the roads and railways of 1944, the German defences, the sea. |

## Downloads

| Folder | Block | What |
|---|---|---|
| `osm/` | `osm.sh` (queries in `queries/`) | OpenStreetMap over the terrain frame: coast and water, woods, places, defences, roads and railways. |
| `day/`, `utah/`, `omaha/`, `gold-juno/`, `sword/` | the block of the same name | The texts each set of notes cites: the official histories, war diaries, reports, Wikipedia articles. |
| `topography/` | `topography.sh` | IGN's RGE ALTI as a 22 m grid (`rgealti-22m.{json,bin}`, read by `terrain.mjs` and `geometry.mjs`), the 1947 aerial photographs and 1947 maps, EMODnet depths, atlantikwall.co.uk strongpoint positions. |

## How the battle is made

- `geometry.mjs` turns the downloads into the ground: the sea (OSM coast, on
  a 40 m grid in `grid.mjs`), woods, rivers and streams, wet ground and sand,
  the floods (RGE ALTI below 3 m, the Dives 4 m, in boxes round each valley;
  every road and railway across left dry), the open plain, towns and
  villages, roads, railways, and the modern works left out of the relief.
  It also writes `downloads/sea.{json,bin}` for the unit checks.
- `units/<sector>.mjs` hold the units, people, candidate moments, strongpoints
  and batteries (`posts`) and beach sector names of each sector, written from
  its notes with the helpers in `units/lib.mjs`; `units/README.md` gives the
  format. `node research/units/validate.mjs research/units/<sector>.mjs`
  checks one: ids, times, units on land and at sea, speeds.
- `moments.mjs` chooses the story from the candidate moments.
- `units.mjs` gathers the sectors: German units with no facing face the sea,
  a facing holds while a unit stands still.
- `assemble.mjs` runs them all and fills `battle.in.yaml`'s placeholders into
  `../battle.yaml`.
- `npm run tracks` then checks the tracks (enemies close, friendly blocks over
  each other, speeds, events away from their person). What it finds that the
  battle means (aircraft and ships faster than troops, a headquarters aboard
  its ship) is listed with the reason in `check-allow.txt`.
- `dem.mjs <lon> <lat>` prints the GLO-30 height at a point.

## What could not be fetched

- No open, georeferenced copy of the 1944 GSGS military maps, and no open map
  of the 1944 floods.
- The 3rd Division's and its brigades' war diaries, Ford's and Zaloga's
  books, Kieffer's own account, and the Feuchtinger and Richter manuscripts
  (B-441, B-621).
