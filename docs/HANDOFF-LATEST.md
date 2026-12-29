# AutoReel handoff: two Malayalam Instagram pages

**Read this first in a new Claude chat.** Written Mon 30 Nov 2026, 11:45 AM IST.
It covers access, the two pages, what is scheduled, how a reel is built, the design flow, the rules, and what to do next.
The same file is in the repo at `docs/HANDOFF-LATEST.md`.

---

## 0. Paste this as the first message in the new chat

> I run two Malayalam Instagram pages through my AutoReel pipeline in the GitHub repo **adhil-bit/insta-reel**.
> Please add that repo to this session (read and push access), clone it, and read `docs/HANDOFF-LATEST.md` first,
> then `HANDOFF.md`, `docs/reach-checklist.md`, `docs/design-roadmap.md` and the skill `.claude/skills/story-scenes/SKILL.md`.
> Use only the GitHub REST API through `gh api` (GraphQL is blocked). Never print or commit secrets.
> Page-2 posts need my approval; my own requests count as approval.
> Today's task: <what you want>.

Then attach any audio, photos or files the task needs. This session cannot browse the web unless web search is on.

---

## 1. Access and secrets

- **Repo:** `github.com/adhil-bit/insta-reel`. A new chat needs it attached (Claude asks to add it; approve).
- **All keys live in GitHub Actions secrets** (never in files or chat): `IG_ACCESS_TOKEN`, `IG_USER_ID` (page 1), `IG_ACCESS_TOKEN_2`, `IG_USER_ID_2` (page 2), `GEMINI_API_KEY`, `GEMINI_API_KEY_2`, `CRONJOB_API_KEY`, `CRON_TRIGGER_TOKEN`, `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`, YouTube `YT_*` (page 1 only). Optional: `ELEVENLABS_API_KEY`, `ELEVENLABS_VOICE_ID`.
- **Action for you:** an ElevenLabs API key was pasted in chat on 25 Nov. Revoke it in ElevenLabs and, if you want ElevenLabs in the pipeline, add a new one as the `ELEVENLABS_API_KEY` secret yourself.
- **Instagram token expiry:** page 1 renewed 29 Dec 2026, expires ~27 Feb 2027, renew by 20 Feb; page 2 token expires ~2 Jan 2027. Update the secrets when you renew.

---

## 2. The two pages

| | Page 1 | Page 2 |
|---|---|---|
| Handle | **@unexplored.truths** | **@kathayum.sathyangalum** (കഥയും സത്യങ്ങളും), renamed from @kathayum.charithravum |
| Genre | Hidden history, legends, mysteries. Kerala first, plus Indian and world mysteries | **Story first, then the psychology/science truth.** Malayalam movie references (words only), troll/meme culture, news, everyday life |
| Language on screen | English title + Malayalam subtitles | Everything in Malayalam |
| `IG_ACCOUNT` / job prefix | `"1"` / `jobs/<slug>` | `"2"` / `jobs/k2-<slug>` (the `k2-` prefix routes everything to page 2) |
| Posting | **1 a day, 7:04 AM IST** | **2 a day: 7:00 AM and 5:00 PM IST** (owner's latest rule) |
| History file | `history.json` | `history_2.json` |
| Voice | Gemini TTS (voice pool in `config.py`) | `"voice_provider": "auto"`: Gemini first (same voice as past reels), free Microsoft Midhun when the Gemini daily limit is out |
| Approval | Claude may schedule | **Owner approves each video**; owner's own request counts |

Never post the same reel on both pages. Never re-post a video. Never archive a reel within 7 days of posting.

---

## 3. What is scheduled right now (30 Nov 2026)

| When (IST) | Page | Reel (job slug) |
|---|---|---|
| Mon 30 Nov 3:00 PM | 1 | `hanno-pope-elephant-v3` |
| Mon 30 Nov 5:00 PM | 2 | `k2-iffk-scarcity-v3` |
| Tue 1 Dec 7:00 AM | 2 | `k2-romancham-ideomotor-v2` |
| Tue 1 Dec 7:04 AM | 1 | `velu-thampi-kundara-v2` |
| Tue 1 Dec 5:00 PM | 2 | `k2-hypnic-jerk-v2` |
| Wed 2 Dec 7:04 AM | 1 | `bhangarh-fort-v3` |
| Thu 3 Dec 7:04 AM | 1 | `akkamma-cheriyan-v3` |
| Thu 3 Dec 5:00 PM | 2 | `k2-kannur-night-legends` (Microsoft voice; narration text given to the owner to record) |

**Gaps to fill:** page 2 has nothing on Wed 2 Dec (both slots), Thu 3 Dec 7:00 AM, and anything from Fri 4 Dec. Page 1 has nothing from Fri 4 Dec.
Check the live list any time: dispatch `cron-oneoff.yml` with `reel=--list` and read the `job: insta-reel once …` lines in its log.

---

## 4. How the pipeline works

```
jobs/<slug>/script.json + anim_0..N.js
   └─ render-one.yml (inputs: job, account)  →  main.py render jobs/<slug>
        1 topic/script   (already written in script.json)
        2 relief map     (if "relief" set: Sentinel-2 satellite + DEM 3D map replaces scene N)
        3 voice          (narration.mp3 + narration_cuts | auto | edge | elevenlabs | gemini)
        4 scenes         (each anim_i.js rendered frame-by-frame in headless Chromium, with the text overlay)
        5 assemble       (cine pass: push-in, overlay layer, grade, vignette; follow end card)
        6 sound + thumbnail + export
   └─ GitHub release tagged <slug> with reel.mp4, caption.txt, cover.jpg, thumbnail.jpg, script.json, render-log.txt
cron-oneoff.yml (reel, when_ist)  →  cron-job.org one-shot  →  post-reel.yml at that minute  →  Instagram
```

### Workflows you will use (dispatch with `gh api`)
```bash
R=repos/adhil-bit/insta-reel/actions/workflows
# render one job (page 2: account=2). Parallel runs are fine.
gh api -X POST $R/render-one.yml/dispatches -f ref=main -f 'inputs[job]=SLUG' -f 'inputs[account]=2'
# schedule at an exact IST minute (k2- slugs post to page 2 automatically)
gh api -X POST $R/cron-oneoff.yml/dispatches -f ref=main -f 'inputs[reel]=SLUG' -f 'inputs[when_ist]=2026-12-04 07:00'
# delete timers whose title contains TEXT (title = "insta-reel once SLUG YYYY-MM-DD HH:MM IST")
gh api -X POST $R/cron-oneoff.yml/dispatches -f ref=main -f 'inputs[reel]=--delete' -f 'inputs[when_ist]=once SLUG 2026'
# list timers
gh api -X POST $R/cron-oneoff.yml/dispatches -f ref=main -f 'inputs[reel]=--list' -f 'inputs[when_ist]=x'
# post right now
gh api -X POST $R/post-reel.yml/dispatches -f ref=main -f 'inputs[reel]=SLUG' -f 'inputs[action]=post' -f 'inputs[account]=2'
```
Download a render to check it:
```bash
id=$(gh api repos/adhil-bit/insta-reel/releases/tags/SLUG --jq '.assets[]|select(.name=="reel.mp4")|.id')
gh api -H "Accept: application/octet-stream" repos/adhil-bit/insta-reel/releases/assets/$id > reel.mp4
```
Other workflows: `relief-build.yml` (prebuild a relief map), `fetch-images.yml` (licensed Wikipedia/Commons photos with credits), `research.yml`, `stats.yml`, `check-account-2.yml`. The automatic daily renderer `render-jobs.yml` is **paused**; render with `render-one.yml`.

### Gotchas
- **Releases are immutable.** A re-render needs a **new slug** (`-v2`, `-v3` …). Copy the job folder, render, then move the timer: delete `once OLDSLUG 2026`, schedule the new slug at the same time.
- **Only move a timer after the new release really exists.** `gh api` prints a "Not Found" body on 404, so check for a numeric asset id, not just non-empty output.
- **Length 30–35 s.** If a render runs long, add a factor to `speed.json` (`{"slug": 1.08}`), applied at post time, max 1.25.
- `cron-oneoff` titles are matched by substring when deleting: include `once ` and the year so `slug` does not also match `slug-v2`.
- GraphQL is blocked: `gh workflow run` and `gh pr create` fail; use `gh api` REST.
- Package registries (npm, pip) may be blocked in the Claude sandbox; GitHub clones work. GitHub Actions itself has full internet.
- After a local test render, `git checkout history_2.json` before pushing.

---

## 5. Job format (`jobs/<slug>/script.json`)

Key fields: `account`, `style` ("naadu"), `design` (kit name), `category`, `english_sub`, `headline`, `accent_words`, `thumbnail_ml`, `thumbnail_accent`, `hook_voiceover`, `scenes[]` (`voiceover`, `caption`, `highlight`, `kicker`, `labels`), `opening` (globe place), `relief` (location map), `sound_plan`, `voice_provider`, `topic.sources`, `fact_check`, `reach` (checklist score), `instagram_caption`, `caption_final` (overrides the caption at post time, no re-render), `hashtags` (5 topic tags), `series` ("സത്യം #14").

**Scene files:** `anim_0.js` is the hook/cover, then one file per scene. Each file = the shared header (copy lines 1–98 of an existing job's `anim_0.js`, e.g. `jobs/dyatlov-pass/anim_0.js`) + your helper functions + `window.renderFrame = function (t) { … }`. Canvas 1080×1920; `t` in seconds; `DURATION` is set per scene. Everything must be driven by `t` (no timers, no randomness without the seeded `rand`).

**Recorded narration (e.g. ElevenLabs or your own voice):** put `narration.mp3` in the job folder, run `python3 scripts/narration_cuts.py jobs/<slug> --write` to find the line boundaries (writes `narration_cuts`), then render. The video cuts at the pauses.

**Preview scenes locally:** `python3 tools/preview.py jobs/<slug> out.jpg` (contact sheet, a few frames per scene).

---

## 6. Design flow

### 6.1 Every reel opens on the 3D globe (owner's rule, 28 Nov 2026)
`pipeline/lib/globe3d.js` (kit `G3`, three.js r128). Whole Earth with stars and atmosphere glow, a dive to the story's place, the Kerala outline drawing itself on (only when the place is in Kerala), a pin with a label chip. Reference look: explain.the.planet; React Three Fiber / drei patterns (Stars, Sparkles, fresnel rim) ported to plain three.js; like Remotion, every value comes from `t`.
- Set in script.json: `"opening": {"type": "globe", "lat": 11.965, "lon": 75.345, "label": "VELLIKKEEL", "sub": "KANNUR · KERALA", "arcs": [...]}`. No opening = the relief place, else Kerala. `"type": "none"` turns it off.
- While the globe shows, headlines turn white (so light-paper designs stay readable).
- Mid-reel 3D map beat: `G3.place(g, t, DURATION, {lat, lon, pins: [{lat, lon, label, at}], arcs: [{from, to, at, dur}]})`, or `G3.draw(g, t, {keys: [{t, lat, lon, alt, tilt, head}], pins, arcs, kerala, yShift})` for a custom camera path. `alt` ≈ 4.5 whole Earth, 0.5 a state.
- Coastlines only (Natural Earth 1:50m); **no national borders**, so a disputed India boundary is never drawn.

### 6.2 Location map (relief)
`"relief": {"scene": 1, "lat", "lon", "town" (Malayalam), "district", "kicker", "from": "kannur" | false, "look": "night" | "ink", "region": {...} for places outside Kerala}`. Satellite (Copernicus Sentinel-2, credited) + painted DEM relief. Use it only as the in-between location scene.

### 6.3 Design kits (`pipeline/lib/designs.js`): set `"design"` per reel, never reuse the previous one on the same page
| design | kit | look |
|---|---|---|
| newsprint | `NEWS` | cream paper, halftone clippings, red marker (light design) |
| casefile | `CASE` | dark desk, manila folder, polaroids, red string, stamps |
| album | `ALBUM` | black album page, sepia photos, white handwriting |
| vhs | `VHS` | night-vision camcorder footage |
| forensic | `LAB` | forensic HUD, x-ray, evidence markers |
| mural | `MURAL` | Kerala mural wall paint (light) |
| shadow | `SHADOW` | Tholpavakoothu shadow-puppet screen |
| blueprint | `BP` | white lines on blue, dimensions |
| chalk | `CHALK` | blackboard, chalk lines |
| woodcut | `WOOD` | linocut black + red on cream (light) |
| palmleaf | `PALM` | thaliyola palm-leaf manuscript |
| mind | `MIND` | page 2 signature: navy + electric blue, one amber accent |

Other kits: `SK` (flat Kerala story scenes: sky, palms, houses, boats, people, sea), `G` helpers in the shared header (person, crowd, sky moods, mist, loopZoom), `FX` (shots, tints, noise), `TOON` (below), `gsap` (GSAP 3).

### 6.4 Cartoon characters (`pipeline/lib/cartoon.js`, kit `TOON` + GSAP)
`TOON.char(g, x, y, s, {...TOON.SATHYAN, talk, walk, wave, point, mood}, t)`, moods calm, happy, shock, think, sad, smug. Move with `TOON.motion(start, [{at, dur, to, ease: 'back.out(1.7)'}])` (a paused GSAP timeline sought to `t`). `TOON.bubble`, `TOON.mark` (! ? sweat heart zzz spark). Page 2's recurring characters: **Sathyan** (blue checked shirt, spectacles) and his niece **Minnu**.

### 6.5 Layout and motion rules
- Text stays inside **y 300–1500**. Headline at the top, subtitles near the bottom. Keep drawings mostly in the middle band.
- **Share line mid-reel** (spoken + a small on-screen chip), never only at the end.
- Constant slow movement (the cine pass adds push-in, overlay layer, grade, vignette automatically). Change the visual when the narration changes idea. Loop ending: the last line echoes the hook.
- Sound plan on every reel (`sound_plan`: drone + heartbeat/gong/shimmer layers).
- Plan with `docs/design-methods.md`, `docs/design-system.md`, `docs/design-refs/`. Future templates and calendar: `docs/design-roadmap.md` (Fable): ticket, chat, theyyam, matchbox, comic, pixel, thermal, collage.

---

## 7. Content rules

1. **Reach checklist** (`docs/reach-checklist.md`, owner's 7 rules): relatability, one emotion, usefulness, identity, conversation starter, curiosity, simplicity. Minimum 5/7; curiosity, simplicity and the closing one-word-answer question are required. Caption ends with that question, then ONE share line naming the person ("ആ ഓവർതിങ്കർ ഫ്രണ്ടിന് അയച്ചു കൊടുക്കൂ").
2. **Hook** under ~10 words, staccato beats, held-back answer. Use "നിങ്ങൾക്കറിയാമോ?", never "നിങ്ങൾ ഊഹിക്കില്ല".
3. **30–35 s**, about 55–65 Malayalam words over hook + 5 scenes.
4. **Facts:** sources in `topic.sources`; legends told as "people say"; both sides on contested history. No web search in most sessions, so mark anything uncertain to verify.
5. **Images:** real photos only with an allowed licence, credited on screen and in the caption. No film stills, clips, actor photos, songs or brand logos: films and brands in words only. Never Apple Maps imagery. Satellite/Google Earth only with credit.
6. **People:** no identifiable private people; don't name private houses or owners in ghost stories; don't turn victims (e.g. acid-attack survivors) into monsters; respect real tragedies.
7. **Hashtags:** 5 topic tags, no generic ones.
8. Don't copy other pages' artwork, characters, music, captions or watermarks; take the technique only.

---

## 8. Content plan and references

- **Page 2 ideas:** Claude Doc "@kathayum.sathyangalum: what's working on 6 Malayalam pages + 30 new reels" (https://claude.ai/artifact/UW9VNwXY9t4DMruk18s7DD); repo summary `docs/kathayum-sathyangalum/competitor-study.md`. Six story shapes that work: two shops A vs B, a year + place + age, same place across years, dumb/average/smart, confession, Part 1/Part 2 myth.
- **Page 2 month plan:** `docs/kathayum-sathyangalum/ideas.md`, `design_reference.md`, `kathayum-sathyangalum-december-2026.xlsx` (dates shifted; now 2 a day), Fable calendar in `docs/design-roadmap.md` §3.1 (9–26 Dec).
- **Page 1 topics:** `docs/topic-bank.md` (owner's list; mark DONE when posted), page-1 calendar in `docs/design-roadmap.md` §3.2.
- **Account brief:** Claude Doc "@kathayum.sathyangalum: account brief" (https://claude.ai/artifact/RnwCpfsQo8CQneFjMQwJvt).
- Owner's Kannur legend list (30 Nov): used Vellikkeel, Valapattanam bridge, the kolam silver hand. Still unused: Pappinisseri 3 AM bell house, Payyambalam (Palliyamoola) mother and child, Parsi bungalow (needs real history), Dharmasala in the 60s (needs sources). Not to use: the "pardah" acid-attack legend; the Thalassery grave-robbing accusation (unverifiable).

---

## 9. Next steps

1. **Page 2, Wed 2 Dec and Thu 3 Dec 7:00 AM, then from Fri 4 Dec:** 2 reels a day from the 30-idea list and the roadmap, each with the globe opening; use Sathyan/Minnu (TOON) where a character story fits.
2. **Page 1 from Fri 4 Dec:** 1 reel a day at 7:04 AM from the topic bank / roadmap.
3. If the owner sends recorded narration for `k2-kannur-night-legends`: make `k2-kannur-night-legends-v2` with `narration.mp3` + `scripts/narration_cuts.py --write`, render, then move the Thu 3 Dec 5:00 PM timer.
4. Decisions waiting on the owner: one signature look for page 2 (2 reels in 3 on a "stage" kit + Sathyan) vs a different look every reel; a 55–65 s length test.
5. Stale docs to refresh: `docs/VIDEO-ONLY-GUIDE.md` and the December spreadsheet still say page 2 posts once a day at 8:04.
