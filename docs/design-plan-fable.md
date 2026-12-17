# Ink notebook, next generation (NBX): design plan

Branch `fable-designs` · kit `pipeline/lib/ink_plus.js` (global `NBX`) · demos `jobs/demo-nbx-mystery`, `jobs/demo-nbx-psych`

The house style stays: cream paper, ink drawn live by a brush, red stamps, one red word. What changes is
everything around the brush: what is on the paper at frame 1, what moves after the brush stops, where the
camera is, and what the drawings are *of*.

| | Preview |
|---|---|
| Before (current ink reel) | `docs/design-previews/before-k2-lottery-near-miss-v2.jpg` |
| Mystery demo, default sheet (t = 0, 2, 6.8 s) | `docs/design-previews/nbx-mystery.jpg` |
| Mystery demo, story beats (t = 0.6, 2.6, 6.4 s) | `docs/design-previews/nbx-mystery-beats.jpg` |
| Psychology demo, default sheet | `docs/design-previews/nbx-psych.jpg` |
| Psychology demo, story beats | `docs/design-previews/nbx-psych-beats.jpg` |
| Every NBX object on one page | `docs/design-previews/nbx-vocabulary.jpg` |

In the default sheets the first column of scenes 1 to 5 is black (grey on the twist scene, where the
pipeline's flash sits on top): that is the ink wipe at t = 0, not an error.

## 1. What is wrong today, and the fix for each

| Problem (seen in the current reels) | Fix | Where in NBX |
|---|---|---|
| Frame 1 is nearly blank paper with a faint pencil ghost. Nothing to stop the thumb. | **Pre-roll.** The hero object starts drawing *before* t = 0 (`ink(-1.3, 0.8, ...)`), so frame 1 already shows a bold, half-inked subject, and the brush is visibly finishing it. | negative `t0` in `layer.ink` |
| The first 3 s have one event (a rectangle is drawn). | **Three beats in 3 s**: (1) object lands, (2) something moves or rolls (walker, number roll), (3) the camera snaps to the one detail and a red mark hits it. | `S.cam`, `roll`, `ring`, `stamp`, `S.shake` |
| After the brush finishes the frame is a still picture; viewers leave at 8 to 12 s. | **Idle motion is mandatory.** Every finished group keeps a small loop: palms sway, boats bob, a flame flickers, steam rises, the line itself "boils" (two cached jitter variants swapped 5 times a second). | `motion` option, `flame`, `steam`, `water`, `birds`, `boil` |
| No camera: every scene is a flat page seen from the same distance. | **Paper camera** with 2 to 4 parallax layers: slow push-in, sideways pan, snap zoom on the twist, pull-back on the closing question, a shake when something happens. | `S.cam`, `S.layer(depth)`, `S.shake` |
| Stick figures and rectangles. No sense of place. | **Vocabulary**: filled ink silhouettes with a paper-white mundu, tiled-roof house, palms, vallam, fort, bungalow, tea shop; and for the mind pages a brain, ticket, phone, coins, crowd, scale. | section 3 |
| Labels land on the subtitle bar or run off the edge. | `NBX.tag`, `write`, `stamp`, `kicker` clamp themselves into the safe band (y 600 to 1450); chat bubbles grow to fit their text; `NBX.guides(g)` draws the band while designing. | `SAFE`, `tag`, `guides` |
| Scenes do not connect; each cut restarts attention from zero. | **Continuity devices** (section 4): ink wipe out and in, one carried object, chapter ticks. | `wipeIn/wipeOut`, `ticks` |
| Statistics appear as plain text. | Number roll (odometer), highlighter, hand-drawn ring, cross, underline, arrow. | `roll`, `hilite`, `ring`, `cross`, `underline`, `arrow` |

## 2. Rules for every scene

1. **Frame 1 is a poster.** Hero object at least half drawn at t = 0. Never a wipe-in on the hook (scene 0).
2. **One event per scene, in the same shot.** The door opens, the beam settles, the region lights up. The
   event is at 30 to 45 % of the scene so it lands under the key word of the narration.
3. **Something moves in every frame.** After the last brush stroke at least two idle loops are running and
   the camera is still travelling.
4. **Depth.** Far wash or ridge (depth 0.3 to 0.5), hero (1), optional foreground palm or figure (1.7).
   Foreground may leave the frame; the hero stays inside y 600 to 1450.
5. **Colour is scarce.** Black ink, grey wash, one warm wash for light, red only for the thing the viewer
   must look at. A scene has one red event.
6. **Text on paper is short** (1 to 3 words) and goes through `tag`, `write` or `stamp`.
7. **Night scenes** use `tone: ['#1f2a3a', 0.55]`: the paper stays paper, the edges go cool and dark, and a
   lantern glow reads as light.
8. Every value comes from `t`. No state between frames; the renderer may ask for frames in any order.

## 3. Reusable vocabulary

All builder objects take `(b, x, y, scale, options)` with (x, y) at the base centre, and return anchor points
(door, window, hand, flame, number slot) so that flames, labels and props can be attached.

**Kerala places and things**: `house` (two-tier tiled roof, veranda pillars), `palm`, `boat` (`canopy`,
`man`), `fort` (bastion, gate), `bungalow` (hill bungalow, hanging shutter), `teaShop`, `teaGlass`, `lantern`
(neutral light, the default), `oilLamp` (plain clay lamp, only when the story calls for one), `tunnel`,
`doorFrame` + `doorLeaf`, `scroll`, `ola` (palm-leaf manuscript), `ground`, `moon`, ridges and washes.

**People**: `person` with poses `stand walk point hold carry up think slump sit`, `kind: 'woman'`, any
height; `crowd` (rows of heads and shoulders, grey for the back row).

**Mind, money, media**: `brain` (anchors: reward, front, back), `ticket` (generic, no real branding),
`phone` + `bubbles` (chat, typing dots), `coins`, `notes`, `coin` (spinning), `thought`, `qmark`.

**History and science** (added with the first four real reels): `ship` (plain sails), `church` (one small
cross on the gable, nothing larger), `tomb` (floor stone with rail), `seal` + `sign` (generic ancient signs),
`mudCity`, `key`, `padlock`, `slab` (two-script stone; `dash: true` = never found), `car`, `magnet`, `peaks`,
`signboard`, `crater`; live: `pool` (water whose colour changes with t), `meteor`, `microbes`, `fieldLines`;
`person` also takes `kind: 'pants' | 'coat'` and `hat: true`. `tag(..., { free: true })` skips the safe-band
clamp when the label is drawn inside a moved or rotated group.

**Live pieces** (drawn every frame, cheap): `flame`, `steam`, `birds` (`bat: true`), `water`, `ripples`,
`rain`, `footprints`, `magnifier`, `pulse`, `eyes`, `burst`, `splat`, `beam`.

**Marks**: `roll`, `hilite`, `underline`, `ring`, `cross`, `arrow`, `write`, `tag`, `kicker`, `stamp`
(slams down with an ink burst), `ticks`.

Not in the kit, on purpose: maps, globes, satellite imagery, logos, real faces, film stills, mascots.

## 4. Scene-to-scene continuity

- **Ink wipe.** `wipeOut` on a scene and `wipeIn` on the next: a loaded brush sweeps left to right, covers
  the frame in the last 0.2 s, and keeps sweeping to uncover the next scene. Scene 0 has no wipe-in; the
  last scene has no wipe-out.
- **A carried object.** One prop travels through the reel and sits at a similar place on screen across a
  cut: the lantern in the mystery demo (gate, door, tunnel, desk), the ticket in the psychology demo (hook,
  hand, board, brain, scale).
- **Chapter ticks.** `NBX.ticks(g, i, 6, t)` draws six small dashes at y 540; the current one is red and
  fills during the scene. The viewer always knows how close the answer is.
- **Camera rhyme.** Hook pushes in, middle scenes drift sideways in alternating directions, the twist
  snaps, the last scene pulls back.
- **Same ground line.** Keep the horizon near y 1250 to 1350 from scene to scene so that the eye does not
  have to search after the cut.

## 5. Recipes

| # | Recipe | What happens | Use it when | Demo |
|---|---|---|---|---|
| 1 | **Night Gate** | Place is half-inked on frame 1 under a moon wash; fast push-in; a walker with a lantern crosses to a dark opening; a red question glows inside; stamp. | Hook of any mystery, legend, lost place. | mystery 0 |
| 2 | **Object Hero** | One big object fills the band at frame 1; its number rolls in; shake, snap zoom to one detail, red ring, stamp. | Hook built on a number, a document, a single thing. | psych 0 |
| 3 | **Postcard Pan** | Four parallax layers (sun, hills, village, foreground palm), slow sideways pan, boat drifting, water moving. | "Where are we": the establishing scene. Replaces every map. | mystery 1 |
| 4 | **The Door** | One object, one event: the door creaks open with a camera shake, bats leave, eyes blink in the dark, footprints appear. | The turn of a story: a discovery, an intrusion, "that night". | mystery 2 |
| 5 | **Cut-away** | Cross-section of ground or wall; a small figure travels inside; a dashed measure line and a number roll. | Tunnels, wells, hidden rooms, anything with a size or a depth. | mystery 3 |
| 6 | **Evidence Desk** | A scroll or palm leaf; the magnifier reads it line by line, a red cross per line; stamp. | "The records say", a fact check, a debunk. | mystery 4 |
| 7 | **Character + Thought** | A figure in a real place; a thought cloud opens and fills with what he hopes or fears. | Introducing the person of a page-2 story. | psych 1 |
| 8 | **Compare Board** | Two numbers or lists checked item by item (green ticks, then the red cross with a shake); the consequence slides in. | Near miss, before and after, expected against actual. | psych 2 |
| 9 | **Inside the Head** | The brain breathes; the event flies in on a red arrow; one region lights up and keeps pulsing; label with a leader line. | Any "the brain does X" truth. | psych 3 |
| 10 | **The Scale** | A balance starts tilted (what we feel) and settles level, or the other way (what is true). | Probability, fairness, two choices, a bias. | psych 4 |
| 11 | **Tea-shop / Phone Question** | The closing question is asked in a tea shop (page 1) or arrives as a chat on a buzzing phone with a crowd behind (page 2). Pull-back camera. | Last scene, the comment prompt. | mystery 5, psych 5 |

## 6. Writing a scene

```js
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 12, wipeIn: true, wipeOut: true });      // tone: ['#1f2a3a', 0.55] for night
S.cam([[0, 450, 1010, 1.05], [D, 640, 1000, 1.1]]);                  // [time, lookAtX, lookAtY, zoom, 'out'?]
const far = S.layer(0.45), mid = S.layer(1), near = S.layer(1.75);
far.ridge(1020, 120, 'rgba(70,100,80,0.30)');
mid.wash({ r: [-260, 1285, 1700, 190] }, NB.BLUE, 0.34, { t0: 0.3, dur: 1.2 });
mid.ink(0.3, 1.7, b => { NBX.house(b, 330, 1250, 0.92); NBX.ground(b, -220, 1320, 1256); });
mid.ink(1.0, 1.9, b => NBX.palm(b, 640, 1256, 0.84), { pivot: [640, 1256], sway: 0.014, pen: false });
mid.live((g, t) => NBX.water(g, -200, 1300, 1300, 1440, t));
window.renderFrame = t => S.render(g, t, (g, t) => { NBX.ticks(g, 1, 6, t); });   // overlay = screen space
```

- `layer.ink(t0, t1, fn, motion)`: strokes and fills recorded in `fn` are painted in order between t0 and
  t1 with the brush tip visible. After t1 the group is one cached image. `motion`: `{ pivot, sway, bob,
  drift, breathe, hz, phase, fn(t) -> { dx, dy, rot, s, a }, pen: false, ghost: 0, boil: false }`.
- `layer.wash(shape, colour, alpha, { t0, dur })`: wet bleed (soft blotchy pool that spreads). Shapes:
  `{ e: [cx, cy, rx, ry] }`, `{ r: [x, y, w, h] }`, `{ p: [[x, y], ...] }`.
- `layer.live(fn, motion)`: per-frame drawing in the layer's space; give it the same motion object as an
  ink group to make a number or flame ride on that group.
- Labels that point at something go in `layer.live` (they move with the camera); stamps and big questions
  go in the overlay callback of `S.render`.
- `NBX.now(g, b => ...)` paints a builder object immediately, for things that walk.
- Timing: seconds. Use fractions of `D` for story beats and absolute seconds for the hook.

## 7. Cost

2 CPU cores, software canvas, 210 frames at 1080 x 1920, cinematic pass on:

| Scene | ms per frame |
|---|---|
| current ink scene (`k2-lottery-near-miss-v2` 1) | 20 |
| NBX psychology scenes | 24 to 27 |
| NBX mystery scenes (4 layers, night tone, lantern glow) | 31 to 43 |

No per-pixel JavaScript. Finished ink, washes, ridges and the night tone are cached on offscreen canvases
(washes and ridges at half resolution); a blur filter runs once, when a wash is first built.

## 8. Adopting it

- `pipeline/animate.py`: one more entry in `EXTRA_JS` loads `ink_plus.js` into every animation page
  (render, preview, thumbnail, carousel all use the same template). Old scenes are unaffected: `NB`, `SK`
  and `scenes.js` are untouched.
- `tools/preview.py`: optional third argument, three sample times (`0.6,2.6,6.4`).
- `main.py`: a job whose script.json has `"demo": true` is skipped by `render-pending` and left out of the
  waiting lists, so the two demo folders cannot be rendered or queued by accident.
  `python main.py render jobs/demo-nbx-mystery` still works when asked for by name.
- To write the next real reel in this style: copy the `anim_N.js` of the recipe you need from a demo job,
  change coordinates and text, run `python3 tools/preview.py jobs/<slug> /tmp/sheet.jpg`.

## 8b. First real reels in NBX (branch `nbx-mystery`)

| Job | Sheet (t = 0, 2.8, 6.4 s) |
|---|---|
| `jobs/indus-script-unread` | `docs/design-previews/indus-script-unread.jpg` |
| `jobs/vasco-empty-grave-kochi` | `docs/design-previews/vasco-empty-grave-kochi.jpg` |
| `jobs/lonar-pink-lake` | `docs/design-previews/lonar-pink-lake.jpg` |
| `jobs/magnetic-hill-ladakh` | `docs/design-previews/magnetic-hill-ladakh.jpg` |

Ink wipe: used once per reel only, 0.13 s, on the cut into the "ഇത് അറിയാമോ?" scene; every other cut is plain.
New recipes that came out of these: **Colour Flood** (a `pool` changes colour from one shore, Lonar 0 and 2),
**Impact** (meteor, shake, the crater is brushed in where it hit, Lonar 1), **Process Cut-away** (a level, a
colour and a count all driven by t, then reversed, Lonar 4), **True Level** (show what the eye sees, draw a
red level line, swing the whole picture to its real tilt, Magnetic Hill 3), **Carried Away** (an object
leaves on an arc, a dashed outline stays, Vasco 4).

Do not name a scene variable `W` or `H`: the cinematic pass shares the scene's scope and needs the frame size.

## 9. Not done, worth doing next

- Run one real reel of each page through the full pipeline (voice, subtitles, title) and check the title
  and subtitle overlap on the phone; the demos were checked on contact sheets only.
- The ink wipe is a hard black frame at the cut. If retention drops at cuts, shorten it to 0.13 s or wipe
  only on act changes.
- Add objects as stories need them (temple pond, church front, mosque front, bus, school bench, snake
  boat, elephant). Each is 10 to 20 lines in `ink_plus.js`.
