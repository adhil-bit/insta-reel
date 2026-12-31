# Brief: redraw Instagram reels in the owner's favourite INK style
The owner rejected our cartoon look ("human cartoon looks cheap") and wants the look of the reel jobs/rome-pepper-gold. Reference frames: /home/claude/work/rome.jpg (Read it first). Repo: /home/claude/insta-reel.
Your job folders already have script.json. Write anim_0.js .. anim_5.js there (anim_0 = hook, anim_1..5 = scenes[0..4]). Timing and sentence beats B (fractions of D) with the narration for every scene: /home/claude/work/beats_jan.txt. The voice is not recorded yet: D is an estimate, so express all times as fractions of D or beats, and keep fixed-length moves short.

## Look (must match rome-pepper-gold)
- Cream paper, black brush lines drawn LIVE by the pen in the first ~1.2 s, soft watercolour washes, one or two muted colours per reel (ochre, terracotta, sage, slate blue) plus the red accent. Paper labels (NBX.tag), red stamp (NBX.stamp), handwriting (NBX.write), rings, arrows, odometer numbers (NBX.roll).
- OBJECTS AND PLACES TELL THE STORY: a chest pours coins, a tree falls, a letter unrolls, a scale tips. One clear metaphor and one clear action per scene, readable with the sound off.
- PEOPLE: avoid them. When the story truly needs someone: small solid-black faceless silhouettes with white cloth (NBX.person, NBX.crowd) as in the Rome reel, at most 1-3, secondary to the object. Hands alone are fine. Never: faces with eyes or smiles, cartoon characters, mascots, animals or objects with faces, NBX.face, NBX.pal, NBX.brain with a face, bright flat colours, thick sticker outlines, emoji.
- Premium feel: confident line weight, real structure and detail in the hero object, generous empty paper, asymmetry, parallax camera drift, small secondary motion (dust, leaves, rain, water, birds, smoke). Every sentence beat visibly changes something, right up to the end of the scene. Each scene has a different composition and scale (wide, close, cutaway, top view, macro).
- No maps, globes, logos, real likenesses, gore, bodies, or deity iconography.

## Kit
Read the header and function list of pipeline/lib/ink_plus.js (global NBX, on top of NB in scenes.js), docs/design-plan-fable.md, and all of jobs/rome-pepper-gold/anim_*.js, plus jobs/vasco-empty-grave-kochi/anim_3.js and jobs/magnetic-hill-ladakh/anim_0.js. Start each file as they do (NB.use('inkwash') ...). Build custom objects with the builder (b.poly, b.curve, b.loop, b.fill, b.hatch ...). Do NOT use studio.js / ST. Everything is a pure function of t; no Math.random. Do not edit the kit.

## Layout
Title overlay y 190-600 (keep it empty of ink apart from faint wash), subtitles y 1500-1620, so the hero drawing and labels live in x 70-1010, y 640-1440, large and centred enough. Check camera zoom does not push labels off the sides (in the reference some labels touch the edge: do better). Labels must not overlap the hero, each other, or the title. Malayalam labels: spell exactly as in script.json, few and big (44+). Frame 0 of anim_0 is the cover: the main drawing must ALREADY be complete at t=0 (use negative start times as in the Rome reel), striking, not blank paper. Other scenes should show something recognisable within 0.3 s.

## Facts
Draw only what script.json and its key_facts say. Legends look dreamlike (faint grey/lilac wash).

## Check
python3 tools/stills.py jobs/<slug> /home/claude/work/i_<slug>.jpg "" .03,.4,.65,.95   then open with Read. Improve at least twice; be a tough critic: would this look hand-crafted and expensive on a phone? 2 CPU cores are shared by several designers, so render selectively. Scratch files only in /home/claude/work with your slug in the name.
Finish each job completely before the next, in the order given. Do not edit script.json or anything outside your job folders. Do not commit, push, build on GitHub, schedule or post. Final report: under 150 words, only problems and doubts.
## Lessons from the last batch
- Finished models to match or beat: jobs/woolpit-green-children-ink, jobs/karinthalam-chambers-ink, jobs/k2-chitty-commitment-ink, jobs/pazhassi-enemy-letter-ink (all anim files). Also jobs/rome-pepper-gold.
- Never name a constant W or H (the page effects use them). The effects pass adds up to 1.13x zoom and pan: keep labels within x 130-950. Labels must stay fully on screen in the last frame. Do not switch the effects off.
- NBX.write may drop the first letter of some Malayalam vowels: check it. Roll numbers wide in size need room.
- After each finished job create the file /home/claude/work/done_SLUG.
