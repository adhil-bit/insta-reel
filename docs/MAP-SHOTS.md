# Map shot catalogue (10 Dec 2026)

Which animated map shot to use for which story. "Ready" shots exist in `pipeline/lib/` today; "to build" ones are
the next kit additions. Every shot keeps the hook text zone (y < 480) clear of pins and labels.

| # | Shot | What the viewer sees | Best for | Kit |
|---|------|----------------------|----------|-----|
| 1 | Diorama block | Satellite terrain cut out as a block, strata on the walls, props on top | Hook of a place reel | Ready: `PLANET.frame({block: 1})` |
| 2 | Crisp vector close-up | MapLibre night/day map, every OSM house extruded, pins drawn in Malayalam | Towns, junctions, streets (Kothayi, Payyanur) | Ready: `VMAP.frame` |
| 3 | Route draw-on | A route draws itself between two places, distance counts up, traveller dot | "A to B: one hour by road, two days on foot" | Ready: `PLANET.frame({paths, marker})` |
| 4 | Globe dive | Globe spins to Kerala, dives to the place | Opening for a far-away or world-scale story | Ready: `globe3d.js` opening |
| 5 | Props vanish | Houses/palms on the terrain pop in, then disappear scene by scene | Emptying villages, lost settlements (Chathamangalam) | Ready: `props` with `n` per scene |
| 6 | Water rise | Water rises over the terrain from one level to another | Dam towns, floods, submerged temples | Ready: `water: {from, to}` |
| 7 | Cutaway cross-section | The terrain block splits and shows what is under the ground: a tunnel, a well, a tomb | Kuttikol tunnel, surangas, rock-cut caves | To build (next: Mon 14 Dec) |
| 8 | Radius ripple | Rings spread from a place with distance labels: 5 km, 15 km, 40 km | "15 km from Payyanur", "60 km from Kannur" | To build (next: Tue 15 Dec) |
| 9 | Guess the place | Terrain shown with no label for 3 s, then the pin drops | Quiz openers (32x on @explainverse.club) | To build (one-line preset) |
| 10 | Then and now wipe | Two satellite dates of the same place, a wipe line moves across | Quarries, erosion, new roads, vanished forests | To build (needs a second Sentinel date) |
| 11 | Contour rise | Elevation bands light up from sea level to the hilltop | Hills, forts on heights, "2,500 m?" checks | To build (shader toggle) |
| 12 | Night lights | Night theme, only the roads and a few windows lit, camera slow push | Legends, 3 AM stories, haunted places | Ready: `VMAP.frame({theme: 'night'})` |

Rules that hold for all of them:
- Place name in the first words of the hook; the map shows that place by second 2.
- No label inside the hook zone; pins drop after the hook text has landed.
- Labels are drawn by our pins (MapLibre cannot shape Malayalam).
- Credit line on every map scene: Copernicus Sentinel-2 / Copernicus DEM / © OpenStreetMap contributors.
