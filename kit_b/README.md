# Billion Counter kit B (Marker Sketchbook, host-led)

The shared code for every host-led episode (PIPELINE_HOST.md §8). Built on 26 Nov 2026 from the approved look test
(`channel/look_test_b/`) and the host rig (`channel/look_v2/host.js`, `host_styles.js`, `host_scenes.js`). Episodes load these
files; they never copy them. `channel/look_v2/` stays as the record of the 25 Nov A/B/C look review (its pages still use its own files).

## Files (load in this order)
| File | What it holds |
|---|---|
| `core.js` | W×H, maths, `rng`, `layer`, IK, `subtitle` (Style D), Finn's curves: `E`, `since`, `pop`, `springIn`, `kick`, `shake`, `twos` |
| `paper.js` | palette `PB`, `castPal`, `BOIL`, the marker painter `mshape` / `mtext` / `wobble` / `streaks`, the page `paperB` + `spiral`, `shadowE` |
| `rig.js` | host + cast rig `hostParts` (12 `EXPR`, `POSE`, `BUILD`), `CAST` / `CASTDEF` / `person`, `paintFig` (marker), acting: `act`, `life`, `talkW`, `mouthAt`, `hostFig`, `castFig`, `walkAt` |
| `marks.js` | §5 marker graphics: `writeOn`, `circleOn`, `drawOn`, `underlineOn`, `fillMarks`, `countHeads`, `swipeLabel`, `arrowTag`, `header`, `numberOn`, `scribbleOut`, `stamp` (+ `stampShake`), `banner`, `bubble` (say / think), `exclaim` (? ! !?), `shoutLines`, `popIn` |
| `ledger.js` | the counter ledger `ledger(c, t, entries)` (strike, write-on, lifts a row from the 3rd value, shrinks long values to fit), `ledgerEvents`, the host's reactions `counterReaction(kind, t, back)` (look, double-take, writes-it, wince, none), `penProp` |
| `places.js` | the place kit (§8 item 3, 26 Nov): 17 marker places drawn in code (`PLACES`: office, street, stage, bank, lab, courtroom, newsroom, boardroom, trading, govroom, corridor, exchange, tower, serverhall, studio, forum, officefront), 81 props (`PROPS`), `roomShell`, `skyShell`, `drawPlace`, the place palette `PT` and panel `ROOM`; place life (`LIFE`, background extras `ex1`–`ex6`, `extraWalk` / `extraIdle`, `standsOf`); framings `frameOf` + `INSERTS` and the cut check `frameCuts`. See "Places" and "Camera" below |
| `stage.js` | `shotAt`, `camAt` / `withCam`, `drawVideo` (4-subframe motion blur, sharp overlays + subtitles), `pageTurn` (0.6 s), `pageSlide` (0.24 s, smears itself: list it in `sharp`), `SND`, `stepEvents`, `kitBoot`; the camera kit (Finn's active moves): `drawShot`, `shotCam`, `MOVE` (push pull pan hand low high whip shake ots), `handAt`, `shakeAt`, `keystone`, `otsShoulder`, `whipFx` |
| `host_outside.js` | the host presenting from outside the scene (PIPELINE_HOST.md §6b; load after `places.js`): `hostOver` (big paper cut-out over the wide scene, soft shadow, calm boil via `drawBig`), `toScreen`, `aimPose` / `aimAt` / `shoulderOf` (an arm that reaches toward a point of the scene), `popUp` (B), `walkOn` (E), `tapBurst` (C), `talkAt` / `talkWt`, `atT`; poses `ledge`, `bigshow`, `summon`; the cover check `coverCheck` with `castOn` / `placeO` / `RENDER`. See "Host outside the scene" below |
| `acting.js` | (26 Nov, vid4 Part 1 notes: "still vibe", "remove the subtitles", "more sound effects"; load last; a new file, so no existing page changes) ACTING: `perform(o, [[kind, t0, opts]…], t)` reactions with anticipation → snap → settle (`REACT`: surprise raise worry laugh shake nod flinch nudged slump facepalm scratch cheer; `opts.pose` / `expr` / `D` override), `actFig` (castFig + reactions + squash), `turnAt` (snap round to look), `snap` / `snapTo` (hold-then-snap), `handPos` / `handOf` (where a hand is), `reachPose` (a hand lands ON a point: grab, poke, take), `handOver` / `slideTo` (props moving between people), `busy` (background business: type write read glance sip nodalong) + `busyEvents`; new faces `raised worried proud`, poses `facepalm nudge give headscratch whoa1` (one-hand whoa when someone stands close). 27 Nov (owner: emotion sounds + office fun): EMOTION SOUNDS `VOX` (wordless gasp, giggle, laugh, sigh, hmm, mm-hmm, hmph, grumble, ugh, ow, snore, yawn per reaction, male/female), `voxGain(file, at=-24)`, `voxEvents(list, voice)` (reaction opts `vox`, `voice`, `voxAt`); face `asleep`, poses `whoa1`, `flick` (a throw's follow-through); `busy('sleep')` with snores; GAGS `zzz`, `paperPlane`, `thrown` (an arc that lands), `cat` (a house cat for home scenes); ALIVE CHECK `aliveCheck(events, shots, {maxGap 1.8, quiet})`, a page wraps it as `CHECK_ALIVE()` (precheck runs it). Rules: PIPELINE_HOST §6c. WORD CUES in place of subtitles: `cue` (slap / pop / write, 1–3 words, highlighter swipe, pops out at `until`), `tick`, `cross`, `checklist` (Crayon-style rows ticking in); sounds `cueEvents`, `reactEvents`, `PROP_SND` (cheque, paper, pen, coins, box, step, grab, tap…). Worked example + test video: `tests/acting/` |
| `checks.js` | page checks before any render (load after `host_outside.js`): `layoutCheck` (27 Nov: word overlays apart by 24 px, 24 px off the frame edge, not on busy drawing; boxes come from `layoutRec` in core.js, which cue / swipeLabel / header / ledger call, and `RENDER.labels = false` draws a frame without them), `contactCheck` (two story people touching, a background person walking in front of a story person or behind their head), `lineCheck` (a line never before the thing it talks about, inside its shot, ≥ 1 s and ≤ 17 characters a second). The page wraps them as `CHECK_CONTACT()` / `CHECK_LINES()` next to `CHECK_COVER()` (pattern: `demo/demo.js`) |
| `templates.js` | (2 Dec, owner: "Make it a standard"; load AFTER acting.js; `kit_b/TEMPLATES_PLAN.md`) SHOT TEMPLATES built from approved block code, each returning a bundle `{ draw, ev, ppl? }` placed with `tplUse(id, bundle, mv)`: `tplCalendar` (tear-off desk calendar), `tplBoard` (split-flap price board, last tile spins and lands on the hit), `tplDocs` (N documents fan out / slide in on a desk, stickers, cue), `tplDoc` (one document slides in, lines write on, stamp slams), `tplCard` (a card slides in, lines, underline, pin), `tplDeskSign` (people behind a long desk sign in turn, cough, push), `tplLineup` (people at marks reacting, one lifts a card), `tplWide` (a place + the block's far/near layers), `tplHostB` (HOSTS entry for the host pop-up + sounds), `tplCams` (one drawer, many camera views); helpers `tplWho`, `tplTag`, `tplDesk`, `tplBed`. Never edited for one block. Demo: `tests/templates/tpl.html` |
| `depth.js` | (6 Dec, owner: "Test options 1 and 2"; a LOOK TEST, not approved yet; opt-in, load after stage.js; no existing page loads it) option 1 of the papercraft depth review (xikhar/papercraft, MIT): `drawDepth(c, mv, shot, t, planes, o)` draws one shot as stacked sheets (`{ draw, p, lift, blur }`: parallax p, 1 = focus plane; lift = how far a sheet stands off the one below), so they part as the camera moves, each lifted sheet drops a short soft shadow in a warm colour away from the light (upper left) and shows a pale edge on its lit side, and far sheets soften (`o.dof`); `lifted(c, lift, fn)` for overlays (ledger, burn meter); `flapRise` / `flapFall` (papercraft's FlapSpring as pure functions of time) + `hingeUp` (a card rising on its base hinge); `MOVE.truck`. paper.js's `shadowE` now reads its default colour from `SHADOW_COL` (black, as before; depth.js tints it while it draws). Test: `tests/depth/` |
| `popup3d.mjs` | (6 Dec, LOOK TEST, opt-in ES module; three.js r187 in `vendor/three/` (MIT, from npm), loaded through an import map: pattern `tests/depth/deep/deep.html`) option 2: `PaperStage` (renderer, papercraft's matte paper material and PCSS soft shadows, the light set, the sketchbook page as a 2D canvas) + `card({ canvas, shape, w, h })` (our marker drawings printed on cards with thickness, standing on a base hinge) + `setHinge(g, p)` + `standee({ canvas, w, h })` (6 Dec, owner: "render my presenter on the floor walking and pointing": the host rig redrawn each frame onto a die-cut figure that stands on the page, cut along its own outline with a cream cut edge, its shadow in his shape; worked example `hostStandee` in `tests/depth/lt_depth.js`) + `drawTo(c, { tilt })` (renders into the kit's 2D frame with a tilt-shift band), so overlays, render.py, precheck and mix are unchanged |
| `draft.py` | (2 Dec) `<part dir> <block>.js [--out F] [--force]`: a block's FIRST DRAFT from its CONTINUITY row, script @-lines and timeline words, zero tokens: template calls + `// HAND:` lines + sounds + beds; makes the page load templates.js. Run after scene_pack.py, before the draw helper (PIPELINE_HOST §7 step 5, 1c) |
| `sound_lufs.js` | generated by `sound_lufs.py` (re-run after adding sounds): `SFX_LUFS` (measured loudness of every sound in `_shared/sound-pack/sfx`) and `bedGain(file, at = -60)`, the bed gain that puts every room at the same quiet level |
| `scene_pack.py` | (1 Dec) `<part dir> <block>.js` → `<part dir>/packs/<block>.md`: everything one block helper needs in one file (BRIEF, CONTINUITY sections + rows + seams, script lines, times, the page's names and places generated from the code, the reference block's names). PIPELINE_HOST §7 step 5 |
| `blockcheck.py` | (1 Dec) `<part dir> <block>.js [--at t…] [--views …] [--no-stills]`: one helper's whole check round in one step (chk.js, precheck --checks-only, 3 stills per view, look sheets), printing only that block's rows; exit 1 on any row; since 1 Dec (token review 2) every row also prints `still:` (full size at its time, same page load), `crop:` when it gives a box, `where:` the file's lines it concerns, and repeats of one fault print once with every time |
| `kitdoc.py` | (1 Dec, token review 2) `<part dir> NAME … | place:NAME | FILE:NAME | --find REGEX | --list FILE`: the code of any kit / pN.js / earlier block name with file:line, a place's options + marks + code, or names by topic, all in one call (replaces grep/sed on kit files) |
| `kitsrc.py` | (1 Dec) the source readers shared by scene_pack.py and kitdoc.py (kit_files, api, code_body, places) |
| `precheck.py` | **run before every full render**: every `CHECK_*` the page defines (`CHECK_COVER`, `CHECK_CONTACT`, `CHECK_LINES`, `CHECK_ALIVE`, `CHECK_LAYOUT`) (exit 1 on any row), then one still from the middle of each shot as sheets (`out/precheck/sheet_N.jpg`) to watch as a viewer. ~2 min checks + ~1 min stills for a 2-min page, against ~17 min per full render |
| `render.py` | page → `out/video_only.mp4` (30 fps, 1080p, kept as 1 s segments in `out/video_segments/`; 5 s before 30 Nov) + `out/sfx.json` + `out/voice.json`; `--stills t …`, `--sound-only`, `--preview` (a quick half-size, unblurred watch copy before the one final render), `--range A B` (re-draw only those seconds), `--from T` (a timing change from second T on: keep the earlier segments, re-draw the rest; 30 Nov), `--adopt`. Frames are drawn in parallel blocks, one browser each (`_shared/toolkit/blocks.py`; `--pages N`, default half the cores, fewer when another render is running) and stay PNG (JPEG turns see-through pixels into grey specks) (27 Nov) |
| `mix.py` | voice + effects + beds, voice-over-background check, master by ONE fixed gain + limiter to −14 LUFS (default since 26 Nov; `--design moments.json` adds designed moments, `--loudnorm` = the old two-pass loudnorm, the look test's audio; `--gain <dB>` = master a voiceless test at an episode's own gain; `--music name[:dB][@s]` = a music bed from `_shared/sound-pack/music` (`@s` starts it s seconds in), −17 dB under the voice while talking, +4 dB in pauses, off unless named; a bed may carry a 5th field `{"lp": Hz}`, a soft low-pass on that bed, e.g. vid4 Part 2's office keyboard clicks), mux → `out/<folder name>.mp4`; reports each bed's level in the final (BEDS TOO LOUD above −28 LUFS) |
| `sketch_voice.py` + `sketch.py` + `sketch.js` | (28 Nov) the **rough act sketch** stage (PIPELINE_HOST.md §7 step 2: the script gate is a watch). `sketch_voice.py voice <ep>` voices every new or changed line with Kai on Fish's FREE `s2.1-pro-free` (cast `voices_kai_free.json`; refuses any other model; keeps only directions whose words still match the line, reuses unchanged takes), `check <ep>` transcribes every line (medium.en) vs the script + word times, `retake <ep> <id>` = a single-line free retake; then `_shared/toolkit/voice_edges.py <ep>/host/voice_kai_free` to 0 failed. `sketch.py build|stills|render <ep> --act N` turns `script.txt` into `<ep>/sketch/actN.mp4` (1080p30, voice only): one plain view per `@angle`/`@cut`, cut on its word: place, named people, key prop (keyword table in sketch.js), tags, `@mark`s at their word, the ledger, the host per `@host`, a grey line saying what the finished view shows; a view the kit can't draw = labelled box + stick figure. `stills` = one still per view + look.py sheets. Overrides per episode: `<ep>/sketch/views.json`. Act 1 = cold open + Act I; the End rides with the last act; an act chapter is "ACT II · …" or (vid5) "2 · …". **5 Dec (vid5 sketch wiring):** `--est` times a sketch from the text (170 wpm, silent) before any voice exists; the money kit (`ledger.js`) is read from the script: RAISED/SPEND entries carry across acts, `@mark "PROMISED …"` feeds the pencil strip, a "full-size ledger" view sets `o.big`, the burn meter's cfg comes from `@gag burn-meter plant` + view/@action words (sticky note over / peels … off the meter, racing, bolted to the podium, now huge, the "on the meter" mark = the receipt), "under the meter" tags sit above it, and the runway clock is an empty face on "clock face with no hands" views and runs from "hands spin" to "hands stop on JULY 2028". Older episodes are unchanged (vid4 act 2 rebuilds byte-identical) |
| `check_host.py` | H0–H9 on a host-format `script.txt` (PIPELINE_HOST.md §4, §11), using `channel/episodes.json` for H7 |
| `frame_hash.py` | reference test: hashes every frame (software canvas, exact) + `events()` of a page; `reference/look_test_b.json` is the approved look test |
| `demo/` | `demo.html`: every graphic, a 6-value ledger, the 4 reactions, a page slide and a page turn, then the 17 places with two cast members in each, shot with the camera kit: a wide, then a hard cut to a close-up / over-the-shoulder / insert / two-shot / full, each place's own animation playing in the second shot (page slides or whip-pans between, 13.6–117 s). The host presents from outside (PIPELINE_HOST §6b, `host_outside.js`) on 8 of the 17 wides: E walk-on (office, govroom), A corner (stage, boardroom, studio), B pop-up (bank, corridor), C side tap (courtroom); his lines are subtitles (no voice); ~32% of the runtime. `CHECK_COVER()` in the page must return 0 rows for every host shot. Sounds: effects plus each place's bed at `bedGain(file)` (`sound_lufs.js`). Render `render.py demo/demo.html`, mix `mix.py demo --name places_demo` → `out/places_demo.mp4`. `o.lifeOff` shifts a place's extras so a walker doesn't pass under the host, behind a cast member's head or across an insert's focus (the demo's values were found by searching with `CHECK_CONTACT`); trading `o.traders` picks which standing traders show (their heads sit at a standing person's head height). `precheck.py demo/demo.html`: `CHECK_COVER`, `CHECK_CONTACT` (with `B_FOCUS`, each insert's focus box) and `CHECK_LINES` all 0 rows. `check_frames.js` (node, from `kit_b/`): every place shot against `frameCuts` for the cast and standing extras + the camera rules (≥ 40% active, no 4+ pushes in a row, views ≥ 1.85 s). `life.html`: each place with its life on, plus the quiet states (view i from t = 100 i, stills at 100 i + 2, 100 i + 6 …). `spots.html`: every place and its main variants (33 views, view i at t = i + 0.5) with a person on every standing mark, labelled (the collision check for marks) |
| `tests/look_test/script.txt` | §3's example (the look test in script form): a fixture for `scriptfmt.py` and `check_host.py` |

## A video page
```html
<canvas id="c" width="1920" height="1080"></canvas>
<script src="…/kit_b/core.js"></script> … paper, rig, marks, ledger, stage, places, host_outside …
<script src="voice/talk.js"></script><script src="video.js"></script><script>kitBoot();</script>
```
`video.js` defines `END`, `VO` (line starts; voice files `voice/<key>.wav`), `SHOTS = [[id, t0, t1], …]`, a `frame(c, t)` that draws
the world (use `drawShot(c, MOVE.hand(frameOf('lab', 'close', 'mid')), shot, t, q => drawPlace(q, …))`, or the plain `withCam(c, camAt(CAM[id], shot, t), …)`), `draw(t)` → `drawVideo(X, t, {shots, frame, overlay, subs, sharp})`,
and `events()` → `{events: [[t, file, dB], …], beds: [[file, t0, t1, dB], …]}`. `channel/look_test_b/lt.js` is the worked example.
**Line boil:** pass `boil: BOIL_CALM` to `drawVideo` on every new page (owner, 26 Nov: "less jittery, it hurts the eye"): the hand-drawn
lines wobble half as far (`BOIL_AMP` 0.5) and re-roll 7.5 times a second instead of 15. `drawShot` divides the wobble by the zoom, so a
close-up boils no more on screen than a wide; anything drawn much bigger than scene size (a big host) should scale `BOIL_AMP` down the same
way. Without `boil`, drawVideo keeps the approved look test's boil (15 a second, full size), so the look test stays identical.

## Places (`places.js`)
A place is a story panel on the page, the look test's `roomBack()` made general: paper + spiral, wall from y 150 to the horizon y 740,
floor to y 930 (`ROOM`). People stand with feet at y 860–930, H 400–460 (far marks, behind furniture, are a bit smaller).
Each place draws in layers so people can stand behind furniture:
```js
drawPlace(c, 'bank', t, { name: 'FIRST BANK', vault: E((t - 3) / 0.8) }, { far: c => castFig(c, 'banker', …), near: c => drawFig(c, hostFig(…), PB, 5) });
// = PLACES.bank.back(c, t, o) -> far -> PLACES.bank.mid(c, t, o) -> near -> PLACES.bank.front(c, t, o)
const [x, y, H, layer] = PLACES.bank.spots.teller2;     // standing marks, checked free of furniture on demo/spots.html
```
| Place | Options (`o`) | Marks (`spots`) | Bed (suggested) |
|---|---|---|---|
| `office` | `desks` [[x, w]…], `board` (doodle), `view` city/sky/night/rival (+ `lit` 0..1 floors lit across the street), `door` sign, `time`, `plant`, `night`, `plants` (plant-filled), `screen` words / `draw` (a wall screen in place of the whiteboard), `screens: false` (all dark), `pledge` words (+ `pledgeLines`: a framed pledge in place of the bookcase) | desk1, desk2 (far, behind desks); board, left, mid | office-ambience |
| `street` | `signs` [3], `cols` [3], `car` (passes every `carEvery` s, `carAt`, `carCol`), `night`, `hydrant` | left, mid, right, bench, far | road-traffic |
| `stage` | `screen` words or `draw(c, x, y, w, h)`, `logo` (podium), `podium` x / false, `crowd`, `lights` | podium (far, behind lectern); center, left, right | crowd-talking |
| `bank` | `name`, `vault` 0..1 open, `windows`, `bags`, `time`, `guard` (true: a guard by the vault at x 1335, or an x) | teller1, teller2 (far, behind glass); customer, vault | office-ambience |
| `lab` | `screen` words (default a neural-net picture), `board` (a big empty whiteboard instead), `formula`, `racks`, `view`, `bench` (false / `'desks'`: a desk of screens), `door` (words or '': a door in place of the shelf), `night` | bench1, bench2 (far, bench); desk (far, with `bench: 'desks'`), door; racks, left, mid | office-ambience |
| `courtroom` | `seal` words, `label` (bench front), `flags` [2 colours], `notice`, `rail` (bar across the front), `tables` (two lawyer tables in front) | judge, witness (far); lawyerL, lawyerR, accused | crowd-talking (+ gavel-wood) |
| `newsroom` | `headline` or `draw`, `ticker`, `tag` (BREAKING), `logo`, `camera`, `onAir` | anchor1, anchor2 (far, behind desk); left, right | office-ambience (+ tv-news-sting) |
| `boardroom` | `chairs` (7), `tags` (chairs with a gold key tag), `locked` (padlock on the door), `view`, `art`, `night` | head (far, behind the table); left, right | office-ambience |
| `trading` | `board` (split-flap words) + `flipAt` (s), `label`, `tv`/`tvDraw`, `tv2`/`tv2Draw`, `tone` green/red/mix/off (desk screens), `door` words, `mail` | trader1, trader2 (far, behind the desk row); mid, right, door | crowd-talking |
| `govroom` | grey conference room, long table away from camera: `end` head (flags) / foot (reverse view: door + windows), `flags`, `screen`, `papers` | head (far, table end); footL, footR | office-ambience |
| `corridor` | grey corridor, wall of 8 screens: `labels` {i: words}, `off` [i…] dark screens, `end` (far door words) | near, mid, far (smaller down the corridor), right | office-ambience |
| `exchange` | glossy coin-chart floor: `red` 0..1 (screens turn red in order), `state: 'dark'` (closed), `taped` (+ `sign`, default BANKRUPT), `table`, `chair` x (a rolling chair) | tableL, tableR (far, behind the table); left, right | crowd-talking |
| `tower` | a generic curved stock-market tower on a square (no logos): `time` night/morning/grey, `board` + `flipAt`, `ticker`, `sticker` words + `peel` 0..1 + `stickerPop` (extra scale for the slap) | left, mid, right, far | road-traffic |
| `serverhall` | `racks` 0..1 (how full), `door` 0..1 (loading door) + `truck` 0..1, `sign` (loading door), `hallSign`, `cage` (+ `cageLabel`), `pen` (glass test room, + `penSign`), `cables` | penIn (far, inside the pen); left, mid, right, door | office-ambience |
| `studio` | recording studio: `records` (gold records), `laptop` / `laptopDraw` | desk (far, behind the mixing desk); left, right | — |
| `forum` | a wall of message-board posts, votes ticking: `rate`, `title` | left, mid, right | — |
| `officefront` | street outside an office building, closed glass door: `name`, `door` words, `night` | door, crowd1–6 (protesters: `PROPS.placard`) | road-traffic |

All places take `wall`, `floor` (colours) and `page` (paper seed). Signs, screens and tickers carry the episode's own words (text on the world, §5).
Place life runs on twos like the cast: server lights, the lit node on the lab screen, the ticker, ON AIR's glow, monitor-wall tints; the street
car moves smoothly (camera-like, motion-blurred). Flags and seals belong to no real country or court.
**Props** (`PROPS.*`), floor props take `(c, x, y, o)` at their bottom centre (`o.s` scale, `o.seed`, `o.col`), wall props a box `(c, x, y, w, h, o)`:
office `desk laptopBack monitor mug chair whiteboard window shelf plant boxes box clock door cabinet frame chart briefcase papers phone`;
stage `curtain valance screen podium mic spotCone stageLight heads`; bank `column vault counter moneyBag cash coins goldBars safe bankSign`;
lab `serverRack netScreen labBench flask (cone/beaker/tube) microscope`; court `judgeBench witnessBox seal flag gavel rail`;
news `newsDesk tvCamera onAir ticker monitorWall`; street `building car tree lamp hydrant parkBench placard`;
second set `pledge hangPlant laptop (front-facing, chat window by default) calendar padlock keyTag ballotBox flipBoard tv mailbox tradeDesk rollerDoor truckBack cage glassPen coinScreen tape goldRecord speaker foam console post`. An episode builds a new place from
`roomShell(c, {wall, floor, wallPat: panels|tiles|stripes, floorPat: boards|tiles|checks})` + props, in its own `video.js`; a place that
more than one episode needs goes into `places.js`.
**Life** (owner, 26 Nov: "make sure there is life in scenes that require life"). Busy places move on their own: clocks tick, flags wave, trees and
hanging plants sway, stage heads bob and spotlights drift, screens flick (trading desks, exchange charts, coin screens, monitor wall), the ON AIR
tally blinks, mixing-desk faders move, sky windows' clouds drift, a corridor light flickers, steam rises off the office mug, lab flasks bubble, a
fresh forum post flashes, cars pass on the street and the tower square. Background extras (`ex1`–`ex6`, unnamed, never speak) walk in and out past
the panel edge (never popping in): office (with a box), bank, lab (clipboard), newsroom, street (far pavement, both ways), corridor (across
the far end), exchange, tower, server hall (pushing a cart), office front; extras stand and act in the trading floor (4 traders behind the far
desk row) and the courtroom (clerk, bailiff by the door). Extras are drawn behind every story person and sized from their floor line on the marks'
scale (`exH(y)`), so nobody reads as a child. **`life: false`** stills a place the story has emptied (no motion, no extras); **`extras: false`**
keeps the motion but no people. Quiet states have no extras on their own: exchange `state: 'dark'`, office `screens: false`, trading `tone: 'off'`;
the boardroom, govroom, stage, studio and forum have motion only. Standing extras are listed by `standsOf(place, o)` for `frameCuts`.

## Camera (stage.js + places.js; rules-2d STAGING "Camera" and "Shots and framing")
```js
const f = frameOf('courtroom', 'close', 'judge');                 // [zoom, focus x, focus y]: wide | full | medium | close | two [a, b] | insert key
drawShot(c, MOVE.low(frameOf('courtroom')), shot, t, q => drawPlace(q, 'courtroom', t, o, who));
drawShot(c, MOVE.ots(frameOf('office', 'medium', 'mid'), { ots: { key: 'engineer', side: 'r' } }), shot, t, q => …);
frameCuts(f, [PLACES.courtroom.spots.witness, ...standsOf('courtroom', o)]);   // [] = nobody cut down a side or through the head
```
`MOVE`: `push` / `pull` (3.5%), `pan` (`d` px, `dir`), `hand` (Finn's handheld 1.5–4, for suspense), `low` / `high` (angle, `tilt` ±0.12), `whip`
(whip-pan in over 0.2 s: use it on a place or time jump, with `SND.swoosh`), `shake` (`hits: [[t, px]]`, Finn's decay, for slams, stamps, gavels),
`ots` (the back of a cast member's head and shoulder, soft, in the near corner; leave that person out of the frame). Any move also takes `roll`
(a slight Dutch tilt) and overrides `a` / `b`. The zoom rises just enough that handheld, shake, roll and tilt never show past the page.
Inserts per place (`INSERTS`): office board / pledge / desk; street shops / bench; stage screen / podium; bank vault / cash / sign; lab board / flasks /
microscope; courtroom gavel / seal / bench; newsroom screen / onair / wall; boardroom lock / chart / chairs; trading board / tv / door / mailbox; govroom
seal / papers; corridor end / screens; exchange screens / door; tower board / ticker / sticker; serverhall racks / door / cage / pen; studio console /
records / laptop; forum posts; officefront door. Close-ups cap at zoom 2.8 and inserts at 3 (past that the marker lines turn heavy). A frame is fine
when each person is wholly in, wholly out, or cut below the chest; run `frameCuts` (or the demo's `check_frames.js` pattern) on every planned shot.

Seeds: `rng(seed)` gives near-equal first draws for neighbouring seeds; a prop that varies by seed spreads it first (see `post`).
Cost: a place frame renders in about 250 ms (4 blur subframes + PNG), the ledger page about 115 ms: a 15-minute episode is about 2 h of render.

## Host outside the scene (`host_outside.js`, owner approved 26 Nov)
Layouts A corner, B pop-up, C side tap, E walk-on (roles and the placement-by-focus rule: PIPELINE_HOST.md §6b). Worked example:
`tests/host_mix/host_mix.js` (all four, mixed with a plain shot); `tests/host_over/` keeps the five-option review (with D table, dropped) and its own copy of the helpers as the record.
- Draw the shot with `drawShot` at zoom ~1.0, then `hostOver(c, { x, y, H, f, ...act(atT(shotStart, keys), twos(t)) }, t, talkWindows)` in screen coordinates.
- Point at the focus: `aimPose('aimX', hostOptions, 'r', toScreen(MV, shot, t, px, py))` each frame, then use `'aimX'` as the pose.
- B: `y: y0 + (1 - popUp(d, tIn, tOut)) * 640`. E: `const w = walkOn(d, { from, to, inDur, outAt, outDur, H, face })`, then pass `x: w.x, f: w.f, hop: w.hop, rot: w.rot`. C: `tapBurst(c, t, tapTime, x, y)` and shake the tapped person.
- **Cover check (gate before showing):** draw each story person inside `if (castOn('name'))` and pass the place options through `placeO(options, noWordsOptions)`. Use `' '`, not `''`, for "no words" (places.js falls back on empty strings: `o.notice || 'SILENCE'`). Then build a `COVER` table per host shot (`{ view, cast: [names], mv, keep: [[x0, y0, x1, y1, label]], allow: [{ who, from, to }] }`) and run `CHECK_COVER()` in the page. It must return 0 rows for every host shot.
- Don't name a helper `at`: places.js has `at()`.

## Commands (from `Animation/`)
```
.venv/bin/python "2D/Billion Counter/kit_b/render.py" "<folder>/page.html" --sound-only  # sfx/voice/shots .json only, no frames (seconds)
.venv/bin/python "2D/Billion Counter/kit_b/mix.py" "<folder>" --design <moments.json> --audio-only   # every sound check, no video needed
.venv/bin/python "2D/Billion Counter/kit_b/render.py" "<folder>/page.html" --preview  # quick watch copy: out/preview.mp4 (960x540, 1 drawing a frame, ~4x cheaper)
.venv/bin/python "2D/Billion Counter/kit_b/render.py" "<folder>/page.html"            # full render: out/video_segments/ (1 s each) -> video_only.mp4
.venv/bin/python "2D/Billion Counter/kit_b/render.py" "<folder>/page.html" --from 65  # a timing change (re-voiced line): keep 0-65 s, re-draw the rest
.venv/bin/python "2D/Billion Counter/kit_b/render.py" "<folder>/page.html" --range 23 26   # a picture fix: re-draw only the segments touching 23-26 s
.venv/bin/python "2D/Billion Counter/kit_b/render.py" "<folder>/page.html" --adopt    # an old single-file render -> segments (keyframe cuts, no re-encode)
.venv/bin/python "2D/Billion Counter/kit_b/mix.py" "<folder>"                          # -> out/<folder>.mp4 at -14 LUFS
.venv/bin/python "2D/Billion Counter/kit_b/check_host.py" "<episode folder>"           # H0-H9 (add --write for build/host_check.json)
.venv/bin/python "2D/Billion Counter/kit_b/frame_hash.py" check "2D/Billion Counter/channel/look_test_b/lt.html" look_test_b
```
**Every kit change must keep the look test identical:** run the `frame_hash.py check` line above (about 13 min, 3 software-canvas
browsers). GPU canvases read back 2–4 random frames a little differently on every run, so the hash runs in software; the renders
themselves still use the normal (GPU) browser, exactly as the approved look test was made.

## Not yet in the kit
- A pen-cap click for the ledger (§2 sound signature): no such file in `_shared/sound-pack/sfx/`; `ledgerEvents(…, {click: 'name'})` takes one when it exists.
- Back views of people: an over-the-shoulder uses a soft head-and-shoulder shape (`otsShoulder`), not the rig.
- Ambience for a lab or server room (a hum) and a street-crowd bed: not in `_shared/sound-pack/sfx/` (the table above suggests the nearest).
- The host does not blink: `life()` computes blinks but, as in the approved look test, only the cast uses them (changing it would change the look test).

## Order of work for a page (26 Nov, after the places demo needed two full renders)
1. Build the page; `node demo/check_frames.js`-style framing check (people cut at the frame edge).
2. `precheck.py page.html`: every check at 0 rows (cover, contact, lines), then look at every sheet as a viewer (poses, staging, words).
   Fix and re-run until both are clean. Pixel doubts: `look.py crop` on the still.
3. **Sound before picture** (owner 27 Nov: "you cannot do these kind of renders every time"): `render.py --sound-only`, then
   `mix.py --audio-only` (with `--design`/`--music`): every designed moment PASS, `beds: OK`. A fail found here costs seconds;
   found after the render it cost a second 9-min render (vid4 Part 1's record bell).
4. **Preview before the render** (owner 30 Nov: "speed up... without losing quality"): `render.py --preview` -> `out/preview.mp4`
   (half size, one drawing a frame, with the sound from step 3). Watch it whole and fix every staging / timing / what-is-where fault
   it shows, then re-run the checks. It cannot show blur ghosts, pixel touches or the cut-frame blend: step 6 still watches the final.
5. Only then `render.py` (ONE full render) and `mix.py` (bed levels from `bedGain`; the mix report must say `beds: OK`).
6. Watch the finished video once at full size before showing it.
7. **Fixes after the render never re-render the whole film:** a sound-only fix is a remix on the same picture; a picture fix is
   `render.py --range A B` (only the 1 s segments it touches, then a join without re-encoding). If the film's length changed
   (a re-voiced line, a moved cut), --range refuses: use `--from T` (T = a few seconds before the first changed view).
