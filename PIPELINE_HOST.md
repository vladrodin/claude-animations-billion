# Billion Counter, host-led: script format + pipeline (draft 25 Nov; owner decisions 26 Nov in §9)

**Base:** Finn's 10-minute story prompt (`_shared/finn-prompts-2026-11-09/10min-story.txt`) and the 2D rulebook
(`_shared/rules-2d/`). Their pace, camera, motion numbers, text-in-the-world, sound gate and render checks stay as they are.
**Changed:** the look (approved style B, `CHANNEL.md`) and everything the host brings. **Our twists:** §2.
Reference shot: `channel/look_test_b/out/look_test_b.mp4` (approved 25 Nov).

## 1. Finn → Billion Counter, side by side
| Finn | Billion Counter host-led |
|---|---|
| Unseen documentary narrator | **The host narrates everything**, in his own chatty voice: on screen on his page, or off screen over the story |
| Flat vector, no outlines, AI plates + cut-out sheet characters | **Marker Sketchbook**: fine-liner that boils, offset marker fills, paper and spiral. **Every person is code-drawn** on the host's rig (`hostParts`), so there are no character sheets or cut-outs |
| ~10 places a minute | Same: about 10 places a minute, a new angle every 3–4 s, something new every 2 s, nothing still over 1 s |
| Cards, tags, boards, stamps, banners | The same kit **hand-drawn in marker** (§5): it writes itself on, circles, underlines, scribbles out |
| Push between places, splat at chapters | **Hard cut** inside a place; a **page slide** between places; a **page turn** at chapters (§6) |
| Music beds | **A quiet PixelLab bed** (owner 27 Nov): chill, almost lo-fi, a bit groovy (jazz/funk), `mix.py --music <name>:-15`; effects and ambience as before. Never a take PixelLab flags as matching a catalog recording |
| ElevenLabs narrator at 170–180 wpm | **John** on eleven_v4 with rich per-line direction (owner 27 Nov); Kokoro `am_puck` as scratch while building. +16% (`post_tempo` 1.16), about 168 wpm (owner 27 Nov) |
| Burned-in subtitles banned | No subtitles in the host format: word cues instead (owner 26 Nov, §6c); Style D stays for the narrator format |

## 2. Our twists (what makes it ours)
1. **The host lives on the page.** He presents from his sketchbook page and leaves it whenever the story should fill the frame. He comes back in four ways: his own **set**, a **pop-in** from a frame edge, **tour guide** standing in the scene, or a **margin note** (a small sticky-note window of him reacting in a page corner). Target: on screen for about 25–35% of the runtime.
2. **The counter is a ledger.** It's written in marker in the corner; each new value goes under the old one, which is struck through, so the page keeps the money history. **The host reacts to it** (owner 25 Nov): he looks up, does a double-take, writes the value in himself on big beats, or winces when it drops. The narration never explains it with metaphors.
3. **Everything is drawn while you watch.** Tags, numbers, arrows and circles write on as they are named, at Finn's typing speeds. A new key place sketches itself in (lines in 0.3 s, marker fill in 0.15 s) the first time we see it.
4. **One cast, one build.** Everyone is built like the host (round head, dot eyes), told apart by skin, hair, clothes and build. They use his 12 expressions. People under allegations get a scribbled, faceless head.
5. **A running gag per episode**, planted in the first minute and paid off 3–4 times (the reference's best-liked trick). A **cold-open bank** of 6 types, never the same twice in a row. The **ending loops** to the opening, then a comment question and the host's sign-off (end of the video only).
6. **Margin doodles as asides.** A one-line joke can live as a tiny doodle or note in the page margin instead of a cut, so asides never stop the story.
7. **Sound signature:** a marker squeak on every write-on, a paper flip on page turns, a pen-cap click on the counter.

## 3. The script format (extends the current `script.txt` format; `scriptfmt.py` + `check_script.py` keep working)
Shots stay `= id | place | SIZE | secs | title`, with `@action`, `@cast`, `@angle`, `@cut "phrase"` and the story tags as now. New:
- **Only `HOST` speaks.** `HOST (emotion, pose): text`. Emotion is one of the 12; pose is from the pose set.
- `@host: set | off | popin-right | popin-left | guide <x> | note` says where he is during the shot. `@host "phrase": off` makes him leave on that word.
- `@act "phrase": <who> <emotion> <pose>` lands an acting change on a word (the host or a story person).
- `@mark "phrase": <what>` is a write-on: `write "$40,000"`, `circle <thing>`, `count heads`, `loop desks`, `scribble-out <thing>`, `tag "YEAR 1" at <thing>`.
- `@counter "phrase": <old> -> <new> | host: <reaction>` moves the ledger (sourced in `facts.json`). Reactions: `look`, `double-take`, `writes-it`, `wince`, `none`.
- `@gag <name>: plant | pay` marks the running gag; `@gag "phrase": <name> plant | pay` lands it on a word (vid4's form). `scriptfmt.py` reads both (26 Nov).
- `@turn "phrase": <chapter title>` is a page turn.

Example: the approved look test, written in this format.
```
= hello | host_page | WIDE | 4 | hello
@host: set
@angle: [page_wide] Wide: the host's page, the host centre-left; PushIn
@cut "forty thousand": [page_close] Medium: the host from the thighs up and the empty half of the page; PushIn
@act "Hey": HOST excited wave
@act "forty thousand": HOST grin point
@mark "forty thousand": write "$40,000" right of the host
@counter "forty thousand": $0 -> $40,000 | host: none
@mark "became": circle "$40,000"
@act "company": HOST smirk hips
@mark "company": doodle a building, tag "A COMPANY"
{hook}
HOST (excited, wave): Hey guys! Today we're finding out how forty thousand dollars became a company.

= year1 | first_office | WIDE | 4 | year one
@turn "Year one": Year 1
@host: off
@cast: founder (whiteboard), reporter (walks in with a box), engineer + intern (typing)
@angle: [office_wide] Wide: the whole office; Pan right
@mark "Year one": tag "YEAR 1" on the wall
@mark "Four people": count heads
@mark "two desks": loop desks
@cut "and one very busy": [board_close] Medium: the whiteboard and the founder; PushIn
@mark "busy": the board fills with marks
@act "whiteboard": founder excited pointup
HOST: Year one. Four people, two desks, and one very busy whiteboard.
@cut "And zero chairs": [office_wide2] Wide: the office again, wider
@host "And zero chairs": popin-right
@act "chairs": HOST deadpan crossed; intern cringe cringe
@mark "chairs": tag "CHAIRS: 0" on the floor
@gag chairs: plant
HOST (deadpan, crossed): And zero chairs.
```

## 4. Host rules (checked by `kit_b/check_host.py`, H0–H9)
- **H1 share:** the host is on screen for 25–35% of the runtime, and never more than 40 s in a row unless it's his set at a chapter break.
- **H2 emotion runs:** no emotion runs longer than ~20 s; each chapter uses at least 4 of the 12.
- **H3 acting on the word:** every `@act` and `@mark` phrase is found in the spoken text (and so lands on its word).
- **H4 the running gag** is planted in the first 60 s and paid off at least 3 times; no other gag repeats more than twice.
- **H5 serious beats:** shots tagged `{serious}` (a fall, allegations, deaths) use only `sympathetic`, `deadpan` or `thinking`, with no pop-in gags and no margin jokes.
- **H6 counter:** every `@counter` has a `{fact}`; the host's reaction is a visible action, never a narrated metaphor.
- **H8 feel and cause** (owner, 26 Nov): every shot carries `{aim: <feeling>}`, one of intrigue, tension, dread, relief, laugh, awe, sting or sympathy. No 3 fact-only lines in a row (lines with no stake, link or reaction). Every new beat opens on a link: *but*, *because*, *which means*, *meanwhile*, *then* or a stake. A cause is said only if `facts.json` gives it. The same `{aim}` may run at most 3 shots in a row. Checked by `kit_b/check_host.py` (aims, aim runs, so / and then fail; the fact-only test is a warning), plus the `thread_reader` and `story_listener` agents, who judge the feel.
- **H9 chapter hooks** (owner, 4 Dec, vid5): the last HOST line of every chapter (split at `@turn` and `# CHAPTER`) is a hook: a question, *but*, *until*, or a forward link (a link word such as *next*, *still*, *not yet*, *about to*; a teaser that leaves someone or something unnamed, such as *the man who*, *the one*, *of their own*; a jump forward such as *within four years*, *on a Wednesday*, *already*; or the next chapter's title). The last chapter is exempt (it ends on the sign-off). A narrator script with no HOST lines is read on its spoken lines.
- Plus the existing checks: `check_script.py` S0–S11, `check_voice.py`, `check_repeats.py`, `check_thread.py`, the lore checker and the line editor. The channel's narration rules still apply: outlets named by what they are, story events keep their dates, real people never get invented words.

## 5. Finn's graphics kit, redrawn in marker
| Finn | Ours |
|---|---|
| Date / place card | A hand-lettered page header ("NOV 2021 · SAN FRANCISCO") written on with a marker underline |
| Tag: line + pill | A marker arrow (drawn in 0.2 s) + hand-lettered caps, on a highlighter swipe |
| Number card that rolls up | The number writes on, then gets circled; big jumps go to the ledger |
| Red X | A coral scribble-out (3 fast strokes) |
| Stamp | A coral rubber stamp, slammed with Finn's kick |
| Banner | A full-width highlighter swipe with hand lettering |
| Speech bubble / thought cloud | Hand-drawn bubble; words only for the host and unnamed people |
| "?", "!", sweat, puffs, speed lines | Same, in marker (already in the host rig) |
Text still lives on the world: on the scene's own boards, screens and pages whenever it has them.

## 6. Camera, motion, transitions
- **Kept from Finn:** every shot moves (a 2–4% push or slow pan, ease-in-out); breathing, nods, blinks; walks with |sin| bob and ±0.035 rad rock; pops, springs, kicks and shakes with his exact numbers; 30 fps; 4 motion-blur subframes.
- **Ours:** characters and line boil on twos (15 fps); talking nods fade in and out with the line; IK poses blend over 0.35 s.
- **Level camera (owner 27 Nov):** no tilted (keystone / low / high angle) views: a low or high view keeps its gentle rise or sink, level (`LEVEL.low` / `LEVEL.high`, vid4 `p1.js`); the host's pop-ins stay where they are.
- **Overlays on clear space (owner 27 Nov):** word cues, name tags, headers and the counter keep 24 px from each other and from the frame edge, and sit on clear space, never on people, graphs, screens, shelves or the host; in a close two-shot with no clear wall, date and name tags go on a flat surface (the desk front) at the named person's side. A page element is wholly in or wholly out of every frame. `CHECK_LAYOUT()` (`kit_b/checks.js` `layoutCheck`) = 0 rows.
- **Transitions:** hard cut inside a place, on the word. **Page slide** between places (the page slides out left while the next slides in, 0.24 s, with a paper whoosh). **Page turn** at chapter breaks (0.6 s, with a paper flip), the chapter title hand-lettered on the new page.

### 6b. The host outside the scene (owner approved 26 Nov; code `kit_b/host_outside.js`, worked example `kit_b/tests/host_mix/`)
The scene stays its own full wide view (zoom ~1.0, its life playing); the host is a big paper cut-out over it with a soft shadow and the calm boil. Four layouts, each with a job:
- **E walk-on:** arriving in a new place or starting a chapter. He walks in from the side, explains, walks out, and the place is then seen whole.
- **A corner:** explaining a place while it plays (the longest hold). Big, in a bottom corner, opposite the action.
- **B pop-up:** a quick aside or reaction, 4 s at most. Springs up from the bottom edge, sinks out.
- **C side tap:** singling out one person. On one side, he reaches in and taps that person, who jumps.
- (D, the scene as a table he leans on, was dropped.)

He is **not in every shot**: H1 still holds (on screen 25–35% of the runtime, at most 40 s in a row), so roughly one shot in 3–4, wides only, mixed with the camera kit's shots.
**Placement follows the focus** (owner: "appear in a logical manner depending on what is the focus of the scene to not hide important elements"): he comes in on the side with the most empty room, away from the focus, at a height where his head misses signs and people; his arm reaches toward the focus.
**Sound before picture, then one render (27 Nov, owner: "you cannot do these kind of renders every time"):** `render.py --sound-only` + `mix.py --audio-only` must pass every designed moment before the one full render; after it, sound fixes are remixes on the same picture and picture fixes are `render.py --range A B` (a re-voiced line: `--from T`) (kit_b/README "Order of work"). **Preview first (30 Nov, owner: "improve the process... without losing quality"):** between the sound checks and the one render, `render.py --preview` makes `out/preview.mp4` (half size, one drawing a frame, ~4x cheaper); watch it whole and fix what it shows, so the final needs fewer `--range` passes. The final is still watched whole: the preview cannot show blur ghosts, pixel touches or the cut-frame blend.

**Check before rendering (26 Nov):** run `kit_b/precheck.py` on the page: `CHECK_COVER()`, `CHECK_CONTACT()` (no two story people touching, no background person in front of a story person or behind their head) `CHECK_LINES()` (a host line never before the thing it talks about, inside its shot, readable at ≤ 17 characters a second), `CHECK_ALIVE()` and `CHECK_LAYOUT()` (overlays apart, off the edge, on clear space) all at 0 rows, and its stills sheets looked at, before any full render. Beds use `bedGain` (`kit_b/sound_lufs.js`).
**Check before showing:** `CHECK_COVER()` in the page (`coverCheck`, every 0.2 s of each host shot) must return 0 rows for every host shot. It fails on any story person's head, more than 12% of a story person's body (except a tap target during the tap), any background person, any words (signs, seals, notices), and more than 3% of a keep box (the shot's focus prop).

### 6c. Alive, not stills: acting, word cues, emotion sounds, background gags (owner notes 26-27 Nov on vid4 Part 1; code `kit_b/acting.js`, worked example `kit_b/tests/acting/`)
1. **No subtitles.** Word cues instead: 1-3 words that slap or pop onto the scene on the word that says them (`cue`), numbers as numerals ("$124M"), Crayon-style checklists that tick in row by row (`checklist`, `tick`, `cross`). Never a sentence on screen; quote cards only a few key words.
2. **Something visible about every second**, written as cause -> effect (the cheque slides, his eyebrows go up, she grabs his arm). Line boil and camera moves do not count. **Automatic:** `CHECK_ALIVE()` in `precheck.py`: no gap over 1.8 s between heard actions inside a shot; a deliberate hold (a serious beat, a held look) is listed in the page's `quiet` with its reason.
3. **Acting:** reactions snap after a short anticipation and settle (`perform`, `REACT`); hands land ON what they touch (`reachPose`: grab, poke, take); props pass hand to hand (`handOver`); background people keep busy (`busy`: type, write, read, sip, sleep). People who stand close use poses that don't hit each other (`whoa1`).
4. **Sound on every visible action, and no sound without one** (`PROP_SND`, `reactEvents`, `busyEvents`, `cueEvents`).
5. **Emotion sounds** (owner 27 Nov): wordless human sounds for anyone, real people included (gasp, giggle, laugh, sigh, hmm, mm-hmm, hmph, grumble, ugh, ow, snore, yawn), never a word. One per reaction, levelled by `voxGain` (default -24 LUFS before the mix: under the narration, over the room tone); keep them off the narration's key word, in its gaps where possible. Files: `vox-*` + Mixkit humans in `_shared/sound-pack/sfx` (README).
6. **Background gags** (owner 27 Nov: "have fun with the environment", then: "you don't have to put focus on it, it can be something happening in the background that the viewer can choose to see"): office staff goofing off (a paper plane bonks a colleague, someone asleep at the desk), a cat in a home knocking a mug off or chasing something, a mug that overflows. **Background only:** the gag plays small, behind or beside the story people, inside a shot whose story beat is in front and holds the eye; the camera never frames, pushes to or cuts to the gag, no word cue sits on it, and its sounds sit about 8 dB under the story's (emotion sounds at about -32). Time its big moment just after the front beat lands, not on it. Only in light shots, never in a `{serious}` shot, never at a real person's misfortune or a victim's; set up and paid off inside the shot (or the same place's next shot); a link to the story is a bonus (the founder's gasp wakes the sleeper). About one per place block; turn the place's own walkers off (`extras: false`) when gag people are in. Not the running gag (`@gag`, H4) unless the script says so. Kit: `zzz`, `paperPlane`, `thrown`, `cat`.
7. **Mix:** `mix.py` masters by one fixed gain + limiter by default; a voiceless test page uses `--gain` at the episode's own gain (vid4 Part 1: +5) so effects sit as they will under the voice.

## 7. Stages (pipeline v4 order, owner-approved gates)
1. **Topic + research:** `facts.json` + `SOURCES.md`, beat sheet (`BEATS.md`), running gag and cold-open type picked.
2. **Script** in the format above → all checks (§4) → **confused-viewer read** → **script gate** on the notes page (`notes_view.py`).
   - **Confused-viewer read (required, owner 28 Nov):** this is an explainer, so a first-time viewer must never be left asking "wait, what is that / why did that happen?". On vid4 the fact, line, thread and listener reviewers all passed, yet the owner found 18 places that did not explain enough (slices, the FTX money, the SEC, export controls, the founders' votes...).
   - Before every script gate, run `.venv/bin/python _shared/toolkit/story_review.py <ep> --role confused_viewer` and give the brief to a fresh agent (Opus: it is a taste call) over the **whole** script, not just changed lines. Save the result as `build/review/confused_viewer.json`.
   - Every big gap (a term, number or cause the next lines depend on) is filled from `facts.json` (research first if the fact is missing), then the fact check and the line editor run on the new lines. The small gaps are listed for the owner on the notes page.
   - Run it again after any rewrite that adds or moves explanations.
   - **Rough act sketches (required, owner 28 Nov):** the owner can't judge a script from text alone, so the script gate is a watch, not a read. Every act gets a very rough sketch before the script is approved.
     - **What it shows:** each camera view as a quick marker sketch: stick figures where people stand, the key prop, the tags and numbers as they are said, and the ledger counter. No acting, camera moves or designed sounds, and no music. **Owner, 4 Dec: make them even rougher** (on vid4 neither the sketches nor the final render needed much from the owner, so this stage should cost less). The exact form is not agreed yet. Proposal: one plain card per view (view name and size, the 1–3 cue words or numbers, the counter value), generated straight from the script.
     - **Voice (owner, 4 Dec):** the real voice from the start, made the step 3 way: one Kai Drama 3 take per act, at 1.2x. Fish is cheap (the whole vid4 script is about $0.20 at the Drama 3 promo price until 14 Dec, about $1 after), so an act is simply regenerated when its script changes. (Until 4 Dec this was the free `s2.1-pro-free`, cast `voices_kai_free.json`, review only.)
     - **How it's made:** built from `script.txt` by one shared tool in `kit_b/`, never per episode. One act per chat. The whole video's free voice is generated once, and the voice check runs on it.
     - **What the owner gets:** one mp4 per act (cold open with Act I, End with Act VI) and the notes page, to see what's missing or doesn't make sense.
     - **After a change:** the owner's notes change the script; only the touched views are re-sketched and the touched acts' takes regenerated, and those acts are watched again.
     - **Approval:** the script is approved once every act's sketch is approved. Its act takes are then the final voice. Next comes the full-craft host animatic, parts 1–7 (steps 4–7).
3. **Voice: one take per act (owner, 4 Dec; replaces the line-by-line method below for every video from vid5).** On vid4 each take was cut into lines, its pauses capped at 0.5 s, each line sped up 1.25x and the lines re-joined with fixed gaps. That, plus direction tags written in different chats (about 20 per 100 words in the cold open, about 10 in Acts III–VI), made the emotion uneven between parts.
   - **Directions:** written for the whole script in ONE pass (one chat), at vid4 Act I's level: about 13 tags per 100 words in every act. `[short pause]` is not counted. The owner picked this over a toned-down 7.4 (A/B test, `vid4 (Anthropic)/voice_test_onetake/`). Each act must land within about ±2 of that; a check prints tags per 100 words per act and flags outliers.
   - **Take:** one Fish `drama-3` request per act (Kai, `voices_kai.json` voice, Fish's normal settings, `normalize` on). Lines of a shot are joined by a space, shots by a new line. The cold open goes with Act I and the End with the last act. Every pause stays as Kai performed it: no silence removal, no pause cap, no inserted gaps.
   - **Pace:** the whole act file at 1.2x (ffmpeg `atempo=1.2`), nothing cut. Owner's pick from 1.0 / 1.12 / 1.2 / 1.25 on 4 Dec, and the base for every video. On vid4 Act I it ran 123 s against the 119 s that shipped.
   - **Check:** transcribe each act take with faster-whisper `medium.en` against the script. Drama 3 can add words. A wrong or added word is fixed with Fish `/v1/audio/infill` on that span (keeps the same take; not yet tried), or the act is regenerated. vid4 Act I test: 0 added, dropped or wrong words in both takes.
   - **Timing:** the drawing follows the take. Word times come from the act take (whisper word times, or Fish's `/v1/tts/stream/with-timestamp`). Every `@cut`, `@act`, `@mark` and `@counter` lands on its word as before. The 1.85 s shortest-view rule keeps its early/late slip. A view that still can't fit gets a `[short pause]` in the direction, and the act is regenerated.
   - **Not built yet (4 Dec):** `eleven_voice.py` still cuts takes into lines, and the timeline builder (`vid4 (Anthropic)/host/build_timeline.py`) still lays lines out with gaps. Before vid5's voice: an act-take mode in the voice tool, and a shared `kit_b/build_timeline.py` that reads act takes.
   - The vid4 method, kept for reference: Kokoro `am_puck` as scratch while the part is built (word times with faster-whisper, diffed against the script). The final voice is **Kai** (owner, 27 Nov: replaces John; Fish Audio official voice `0db6e93af420470b9d9b9a886dbaa954`, no watermark) on **Fish `drama-3`** (owner, 27 Nov evening; $50/M bytes, ~$1 an episode; promo $10/M until 30 Nov): cast file `voices_kai.json` (`provider: fish`, Fish's NORMAL settings: no `fish_params`, `post_tempo` 1.25 = owner's pick, 27 Nov), directions `voice_direction_drama.json` (Drama 3 syntax: plain [directions], [short pause], [small laugh], `<emphasis>word</emphasis>` instead of CAPS). Never lower the temperature or use Fish's own speed setting: temperature 0.5 + prosody speed 1.3 made Kai "more AI and robotic" (owner, 27 Nov; Fish: temperature "controls expressiveness"), and +46% plain speed-up was "too fast". At the normal temperature Drama 3 sometimes ADDS words ("dollars" after "five billion", a made-up sign-off at a take's end): transcribe every line against the script (medium.en) and give each added or wrong word a single-line retake. Fish's "Auto Tag" is a website-editor button only (not in the API); we write our own directions. The free `s2.1-pro-free` cast is `voices_kai_free.json`, `_shared/toolkit/eleven_voice.py plan <ep> --voices voices_kai.json --part host/pN/part.json`, then `eleven_voice.py fish <ep> --voices voices_kai.json` (generates with FISH_AUDIO_API_KEY and ingests: tempo, lines cut at the real silence). A paid Fish model (drama-3, s2.1-pro) needs the owner's OK on the price first. A line the take garbles gets a single-line free retake (record it in the voice dir's RETAKES.json). (John, eleven_v4 at `post_tempo` 1.16, is kept in `voices.json` for reference.) Then **`.venv-voice/bin/python _shared/toolkit/voice_edges.py host/voice <ids>` must show 0 failed**: no word split across two lines (the vid4 "2019 ... teen" stutter) and each line's first and last word heard. Then `make_voice.py --skip-tts --only <shots>` and `build_timeline.py pN`. Gaps between lines default to 0.15 / 0.25 / 0.6 s (in a shot / between shots / at a chapter); `pause_after` adds a beat only where a view needs its 1.85 s or a sound must land in a pause. **Never cut a pause inside a line** (breaths: the owner hears it). These replace Finn's speed and pause rules in `_shared/rules-2d/STORY.md` for this channel (eleven_v4 ignores the speed setting).
4. **Places:** see decision 1 below.
5. **Shots, chapter by chapter:** one shot file per chapter, built from the script's `@` lines, then a contact sheet per chapter (one frame every 2 s). Each chapter goes to a fresh helper with a brief and the chapter's `CONTINUITY.md` (project rules).
   - **Block helpers, the lean way (owner, 1 Dec: "the most efficiency while keeping the quality"; measured on Part 4: 11 helpers, ~90 turns each, ~241M tokens, ~60% of turns spent reading files one piece at a time and ~21 on checks run one step at a time).** Same craft, same checks, same model (Opus), one block per helper:
     1. Once the stubs, `timeline.js` and every planned CONTINUITY row exist: `python3 "2D/Billion Counter/kit_b/scene_pack.py" <part dir> <block>.js` for each block → `<part dir>/packs/<block>.md` (~25K tokens: BRIEF.md whole, the CONTINUITY sections + own and neighbour rows + seams, the script lines, view/phrase/word times, every page name with its arguments and comment, places with options and marks, the reference block's function list; generated from the files, never hand-written). Re-run it if any of those change before the helper starts.
     1b. **Core pack + kitdoc (owner, 1 Dec: "Yes, build them"; token review 2).** On Part 6 the pack (35-40K tokens) was 43% of the draw helpers' tokens and they still ran ~70 greps of places.js / acting.js / rig.js; the fixers spent ~32% of theirs hunting code. The pack is now the CORE pack (~15-18K tokens: BRIEF whole, CONTINUITY, script, timing, lists, the bodies the row names, the places used with options and marks; the kit, pN.js and the reference blocks by NAME, pN.js with comments). Code on demand: `kit_b/kitdoc.py <part dir> NAME … place:NAME FILE:NAME` (one call for every name), `--find REGEX`, `--list FILE`. `scene_pack.py --full` still writes the old whole pack (byte-identical): use it for a block if a core-pack helper comes back weaker, and note it in HANDOFF.
     1c. **Templates + automatic first draft: THE STANDARD (owner, 2 Dec: "Make it a standard"; plan and measures `kit_b/TEMPLATES_PLAN.md`).** Block K of vid4 Part 6, rebuilt this way in the sandbox `host/p6k`: draw 2.5M + fix 0.8M = 3.3M tokens vs 5.6M (-41%), templated views the same look as the approved K. After the pack, for each block: `python3 "2D/Billion Counter/kit_b/draft.py" <part dir> <block>.js` (zero tokens; refuses to overwrite anything but a STUB) writes the block as `kit_b/templates.js` calls (tplCalendar, tplBoard, tplDocs, tplDoc, tplCard, tplDeskSign, tplLineup, tplWide, tplHostB, tplCams) for every view it recognises + `// HAND:` lines for the rest, and makes pN.html / chk.js / _q.js load templates.js. The draw helper POLISHES the draft (keeps the template calls, tunes settings, draws the HAND beats and gags); fixers run on **Sonnet** (`model: "sonnet"`). The main-chat look after the last fixer stays and checks the row's tags/cues word for word (K's draw helper had swapped one). Never edit templates.js for one block; a new recurring view = a new template (look test via `frame_hash.py check`) and a new rule in draft.py's `RULES`. Part 6 dry run: ~47 of 112 views recognised; grow the rules (clue pages, charts, tickers) as parts use them.
     2. The part's BRIEF.md says "read your pack" in place of the long "Read first" list, and names `blockcheck.py` as the check round.
     3. **Draw, then fix, in fresh helpers (owner, 1 Dec: replayed on Part 6's helpers, a fresh helper at ~150K instead of one helper growing to ~300K uses about half the tokens; a helper's own thinking stays in its context).** Per block: one `subagent_type: "scene-block"` DRAW helper (reads the pack, writes the block once, ONE check round, writes every row and visible fault into `packs/<block>.notes.md`, hands back), then `subagent_type: "scene-fix"` FIX helpers, each fresh (notes + pack + block file → fix all → check → repeat; hands back when clean or at ~150K with the notes updated; the main chat starts the next fixer from the notes). Short brief: block, pack path, notes path, anything decided since. Same Opus, same checks, 0 rows + clean sheets before a block counts as done; the fixer that finishes writes AS BUILT into CONTINUITY.
     3b. **The relay runs as a workflow (owner, 4 Dec: "Block relay workflow"; NOT YET TRIED on a real block).** In vid4, main chats were ~53% of all tokens (32 chats, ~17,000 steps at ~230K context each). A large part of that was the main chat starting each helper, reading its hand-back and starting the next. The workflow `Animation/.claude/workflows/bc-blocks.js` runs step 3 for every block of a part with no main-chat steps in between:
        - **Draw:** one `scene-block` helper (Opus) per block.
        - **Fix:** fresh `scene-fix` helpers on Sonnet, until a helper reports 0 rows, 0 faults and no TASTE items. There is always at least one fixer, so a fresh fixer rechecks and writes AS BUILT.
        - **Escalation:** a TASTE item, or two fixers in a row with no fewer rows + faults, sends the next fixer to Opus. After 2 Opus fixers with no progress, or 5 fixers in all, the block goes back to the main chat as not clean, with its notes.
        - **Pacing:** 4 blocks are in flight at once (they share the heavy-job lock).
        - **Same as before:** the same helper files, briefs (packs), checks and notes files.

        **Before it:** the main chat builds the packs and drafts (steps 1–1c) in one Bash call. **After it:** step 6 is unchanged. The main chat reruns blockcheck and looks at every sheet of every block, and anything it finds goes into `## To fix`, then the workflow is rerun for those blocks only.

        **Run:** `Workflow({ name: "bc-blocks", args: { part: "2D/Billion Counter/<video>/host/pN", blocks: ["pN_a.js", …], note: "<decided since the packs>", date: "<d Mon>" } })` (or `scriptPath` to that file). It returns per block: clean, rows, faults, TASTE items, sheet paths, fixers used and the round history. Measure the first run with `helper_tokens.py` against block K (2.4M) and Part 6's main chats.
     4. Check round = `python3 "2D/Billion Counter/kit_b/blockcheck.py" <part dir> <block>.js`: chk.js, then ONE page load (`blockcheck_page.py`) that runs CHECK_COVER / CHECK_CONTACT / CHECK_LAYOUT on that block's views only (the same per-view checks as precheck.py: proven to give the same rows on Part 5 Mythos and Raid, ~45 s instead of ~7 min) plus CHECK_ALIVE whole, and 3 stills per view + look sheets. The helper still looks at every sheet and crops every contact. Since 1 Dec every row prints `still:` (full size at its time), `crop:` when it gives a box and `where:` (the block file's lines it concerns); a fixer may recheck only the views it changed with `--views`, but the round that calls a block clean is always the whole block. The whole-part `precheck.py` still runs once in the main chat before the render.
     5. Run 3–4 helpers at a time rather than all 11: they share one heavy-job lock, so more at once only queue.
     5b. **Effort: default, never medium (owner, 1 Dec: "Yes, default").** Tested on vid4 Part 6: block I drawn at medium effort cost 3.3M but left 24 rows + 6 faults (tangled crowd) and 14.0M with its fixers, vs block K at default 3.9M + 1.7M = 5.6M. `scene-block-medium` is not used.
     5c. **Main chat hands off at ~150K, not ~300K (owner, 1 Dec: "Yes, build them").** Part 6's 2nd and 3rd main chats averaged ~200K over ~120 steps each (~50M tokens, about a quarter of the part). Write HANDOFF.md and start a new main chat at ~150K; the new one starts from HANDOFF + the notes files, and still does every look in step 6.
     6. **The main chat looks at the block's sheets after its last fixer, every block (STANDARD for every Billion Counter video, owner 1 Dec: "log this as the standard").** Rerun `blockcheck.py` (0 rows) and look at every sheet it lists, with `look.py crop` on any doubt; read each view against its `@cut` line. Anything wrong goes into `## To fix` of the notes and a fresh `scene-fix` runs. Sheets are shrunk JPGs for layout only: judge sharpness on the full-size stills.
        Measured on vid4 Part 6 block D (1 Dec): draw 2.8M + fixer 1.8M + fixer 1.0M = **5.6M tokens, 62 steps, ~23 min** vs 18.8–23M, 88–124 steps, ~100 min per block the old way (about −75%), 0 rows; this look caught 2 staging faults the fixer had passed (a blank calendar end, a map ring circling nothing).
6. **Sound:** effects from the events list, ambience beds, Finn's gate (voice 15 dB over the rest), −14 LUFS.
7. **Gate 1:** the full cut at full craft, waiting for the owner.
8. **Paid voice** (decided later, price shown first) → re-time → final render → upload pack.

## 8. Code to build (shared, never copied per episode)
**Done 26 Nov (kit session):** the first two items below are `kit_b/` (README there); `scriptfmt.py` reads the new lines. **The place kit is done too (26 Nov):** `kit_b/places.js` (17 places, 81 props, place life + extras, framings per place; camera kit with Finn's active moves in `stage.js`; uncommitted).
- Move the look-test code into a channel kit `2D/Billion Counter/kit_b/`: page and paper, host + cast rig, marker painter, the marker graphics kit (§5), the ledger counter, page slide/turn, camera, motion blur, events list and render/mix scripts.
- `check_host.py` (H1–H7), and teach `scriptfmt.py` the new `@host / @act / @mark / @counter / @gag / @turn` lines.
- A place kit (only if decision 1 is "code"): reusable marker places such as office, street, stage, bank, lab, courtroom and newsroom, plus props.

## 9. Owner decisions (26 Nov 2026)
1. **Places are drawn in code, like the look test** ($0). If an AI image would really help a place, Claude asks first with the prompt and the gem cost.
2. **Length stays 14–16 min** for now (about 160 wpm, 2,200–2,500 words).
3. **The sign-off is said only at the very end** of the video, after the comment question; never in the intro or mid-video. Wording still to pick.
4. **Episode 4 (Anthropic) is redone** in the host format from the approved v1.2 facts and beats, using **shape 6, The puzzle** (owner, 26 Nov): a company started to make AI safer became one of the fastest-growing AI companies — how? Each chapter is one clue; the answer comes back to the opening image. It must not copy Crayon Capital's Anthropic video (Oct 2026: childhood scenes, a future-valuation opening, an open-question ending).

## 10. Where the structure comes from (and what isn't measured yet)
- **Story order, hook and ending:** `SCRIPT_FORMULA.md`, measured 19 Nov on CEOzoned and Crayon Capital's NVIDIA videos (transcripts + top 40 comments): hook in ≤40 s, the counter as the spine, the ending pays off the opening.
- **Host voice, cold open and running gag:** Hey Historically, "The ENTIRE History of CHINA" (fXuWQg7uJKg); transcript and comments read, frames not analysed (`channel/look_v2/HOST_PROPOSAL.md` §2).
- **Pace, camera, motion and graphics:** Finn's prompt; general story rules: `_shared/rules-2d/STORY.md`.
- **Not measured, Claude's estimates:** the host's 25–35% screen share, the 20 s face limit, the bank of 6 cold-open types, and the running joke paid off 3–4 times (one reference only).

## 11. Story shapes (measured 26 Nov 2026; 38 videos from 12 channels, see `_research/story_shapes_A/B/C_*.md`)
**What the measurements say.** The channels that stay fresh (Hey Historically, OverSimplified, Crayon Capital, Johnny Harris) keep the brand fixed (host, look, title style, running gags) and change three things from video to video: **the opening, the engine that drives the chapters, and the ending**. Hey Historically: 5 videos read, 5 different openings. The rigid channels (Company Man, Magnates, ColdFusion, Sam O'Nella) change only the topic. Every successful video states its question within 20–90 s.

**Our set: 11 shapes.** Each sets the counter's path, the opening and the chapter engine. Pick the one that fits the true story.
| # | Shape | Opening → chapters → ending | Counter path | Proven by (views) |
|---|---|---|---|---|
| 1 | **Peak, then rewind** | biggest number now → the humble start → time order → back at the peak | top → 0 → climbs | Louis Vuitton 5.4M, J.P. Morgan 4.4M, Coca-Cola 1.6M, NVIDIA 1.4M |
| 2 | **What happened?** | the brand you remember → how it worked → the causes, one by one → the one big cause + host's verdict | high → falls | Chuck E. Cheese 6.4M, Kmart 5.4M |
| 3 | **Fall and comeback** | the peak → the collapse → "one person broke it, another saved it" → the repair | V shape | Little Caesars 4.1M, Nokia 2.7M |
| 4 | **The mask** (fraud, told straight) | money gone, "nobody could explain how" → the dream sold → the hiding → the cracks → the fall → where are they now | claimed value in ink vs real value in pencil, then crashes | Theranos 12.9M, Enron 8.8M, FTX 8.8M, Ponzi 4.6M |
| 5 | **Myth vs truth** | the famous version, then the host scribbles it out → what really happened → the myth returns at the end, corrected | follows the real story | Wolf of Wall Street 4.9M, Nietzsche (HH), Buffett 457K |
| 6 | **The puzzle** | an odd fact that shouldn't be true → each chapter one clue → the answer, back to the opening image | moves with each clue | McDonald's ice cream 13.6M, McRecession 2.7M, Dollar Tree 1.2M |
| 7 | **Nearly died N times** | "this company almost died __ times" → one numbered near-death per chapter, each faster than the last → the count pays off | dips to almost 0 at every chapter | China (HH, numbered cycle), "Disappeared 8 times" (HH), Pirate Bay 6.3M ("they thought it was over") |
| 8 | **The end first** | the last scene + a question → a chain of decisions, each causing the next problem → the same question, answered | ends where it began | Henry VIII 51M (OverSimplified) |
| 9 | **The ladder** | two numbers side by side → each chapter is one rung ($1M, $1B, $100B…) and what changed at that size | crosses one threshold per chapter | $25K vs $25M 7.1M (Harris), Rome (HH, one ruler per rung) |
| 10 | **The rivalry** | two companies, one prize → their roads side by side → the roads meet → who won and the cost | two counters racing | Rockefeller 1.8M (rival thread), How WW2 Began (HH, parallel roads) |
| 11 | **Follow the money** (added 4 Dec 2026 for vid5) | an everyday object that costs someone money ("every time you hit Enter, someone pays") → each chapter is one flow of cash, IN or OUT, with an "Officially… but the numbers say…" reveal and a cliffhanger last line → where the cash stands now + the runway clock | a cash ledger: IN and OUT columns, cash left settles after each chapter; ends on a runway clock (months the cash lasts) | MagnatesMedia "The INSANE Truth About OpenAI" 1.2M (numbered parts, cliffhanger endings, "publicly they said… but" reveals); the ledger and runway clock are our own design |

**Mixed separately from the shape (so two videos never match):**
- **Opening types:** stakes number · paradox · cold-open gag · end first · myth scribbled out · an everyday object · two numbers side by side.
- **Ending types:** back to the opening image · host's verdict + comment question · open question · where are they now · a joke "lesson" (OverSimplified style) · lessons list. The sign-off always comes last, at the very end.
- **Chapter titles** in two-word tags (Crayon style), always our own words.

**Rule (new check, H7):** a script must differ from each of the last 3 episodes in shape, opening type and ending type; the running gag is new every episode.
**Limits of this research:** the transcripts had no timestamps, so timings are estimates. Shapes 7–10 rest on 1–2 videos or chapter lists. None of the references uses a value counter, so the counter paths are our own design.
**Already used:** vid1 NVIDIA = shape 1; vid4 Anthropic = shape 6; vid5 OpenAI = shape 11 (owner approved 4 Dec, vid5 BEATS.md v3). The live list is `channel/episodes.json`. **Note:** Crayon Capital posted an Anthropic video in Oct 2026 (1.3M): childhood scenes, a future-valuation opening, an open-question ending. Our redo must take a different shape.
