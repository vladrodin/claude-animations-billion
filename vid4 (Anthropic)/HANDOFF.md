# HANDOFF: Anthropic (vid4), host-format sketch animatic

Updated 27 Nov 2026 (chat 2: owner answers, acting kit, Part 1 rework, then the owner's round-2 notes). Nothing committed; Part 1 is NOT approved.
Branch `fix/2d-step2-cleanup` (never switch branches, stash or reset). Spend nothing without the owner's OK on the exact cost.

## Where it stands
Part 1 (cold open + Act I "Clue 1 · The Rule") is reworked and re-voiced: John (eleven_v4) at +16%, funk take 3, "A worry" cut,
2:17. **APPROVED by the owner 27 Nov** ("Approve Part 1") and committed on fix/2d-step2-cleanup. Next: Part 2 in a NEW chat.

## Owner notes on Part 1 (26 Nov evening): status after chat 2 (26 Nov night)
1. Subtitles → word cues: **tools built** (`kit_b/acting.js`: `cue`, `tick`, `cross`, `checklist`, `cueEvents`); NOT yet in p1.js.
   Drop `SUBS` from p1.js's drawVideo; place 1–3-word cues on the scene per shot.
2. "No price, no answer. I tried." **cut** from script.txt (+ its @cut no_sum / @act). Side effect: check_repeats R1 failed
   ("hundred"/"million" ×3 in 60 words) → a1_seriesB line 2 is now **"Most of it is FTX's own money."** (the FTX $500M tag still shows
   the number). Owner not yet told before this chat's report: flagged in the report.
3. 0:42 tilted page turn: **not done** (p1.js / stage.js pageTurn; every turn lands full-frame and straight).
4. 1:15 jump cut boxes → walk_out: **not done** (one shot or a clear size change).
5. TIME card: **done in script** (`"It all comes down to trust" Dario Amodei, TIME, 2024`); p1.js card drawing still to update.
6. Still vibe: **tools built** (`acting.js`: `perform`/`actFig` reactions, `turnAt`, `reachPose` grab/poke/take, `handOver`, `slideTo`,
   `busy` background business, `snap` hold-then-snap). Test video `kit_b/tests/acting/out/acting_test.mp4` (21.8 s) **awaiting the owner**.
   Then write each Part 1 shot as a mini cause → effect with them.
7. More SFX: **tools built** (`PROP_SND`, `reactEvents`, `busyEvents`, `cueEvents`); apply in p1.js events().
8. Narration speed: **done**: `# VOICES: HOST=am_puck@1.12`; Part 1 re-voiced (other parts' wavs are still 1.05: re-voice each part when built).
   Timeline rebuilt: Part 1 now **137.2 s** (was 152), 54 views; `times` view 1.78 s (< 1.85, fix in p1 rework).
9. Doug: **cut everywhere** (open_doug, a4_doug, end_doug shots, the a2_chatgpt and a5_seriesH lines, CAST, header). Old Doug wavs moved
   to the session scratchpad (not in the repo). check_host **H4 now FAILS** (rule: every episode plants a running gag): asked the owner.
- Pauses: script lines split at "And they lock it away." (open_paradox_2) and "With market pressure…" (a1_dario_5); part.json
  `pause_after` open_paradox_1 and a1_dario_4 = 0.3 (on top of the 0.3 s line gap). The padlock / money bag sounds should land IN the gap.
- Script checks after edits: check_script 107/0, check_voice 8/0, check_thread 48/0, check_repeats 0 fails, check_host 23/24 (H4).
  open_paradox `{aim}` intrigue → awe (the Doug cut left 4 "intrigue" shots in a row, H8; the shot ends on the shocked record line).

## Reference pace (measured 26 Nov, 0.25 s frame-diff scan in the built-in browser; memory `billion-counter-alive-not-stills`)
| | Crayon Capital "The Biggest Hack in History Just Happened" | Paper Billions "Why the AI Bubble Is Finally Popping" | Our Part 1 |
|---|---|---|---|
| cuts / min | ~16 (whole video) | ~23–24 (0–4 min + 10:00–11:30) | ~21 |
| median shot | 3 s | 2.3–2.5 s | 2.5 s |
| longest still | 3.75 s | ~2 s | 1–2 s |
Owner: PB feels alive but a bit too fast → aim between. What both have that we lack: one visible action about every second inside the shot
(Crayon: safe opens and fills, checklist ticks in item by item, people turn and react, camera slides to the next object;
PB: stacks grow, prices tick, queues, props pop into hands, black cards with type-on lines). No subtitles in either.
Method for re-measuring: YouTube watch page → pause → seek every 0.25 s → draw to a 96×54 canvas → count changed pixels; skip ads by hand
(hidden pane stalls ad playback). The Crayon handle is `@Crayon_Capital` (`@CrayonCapital` is an empty lookalike).

## Files (Part 1)
- Page `host/p1/p1.html` + `p1.js` (shared kit loaded from `../../../kit_b/`, never copied); parts list `host/p1/part.json`.
- Timeline/subtitles: `host/build_timeline.py p1` → `host/p1/timeline.js` (VO, END, SHOTS, BEATS, subtitles).
- Voice: `host/voice/make_voice.py` (+ `make_voice_say.py`) → wavs, `words.json`, `talk.js`, `diff.txt` (whisper slips: "pulls"→"pools", "corporation"→"cooperation", "board"→"bod").
- Checks: `node host/p1/chk.js` (run from `host/p1/`), `.venv/bin/python "2D/Billion Counter/kit_b/precheck.py" <page>` → must be 0 rows.
- Render/mix: `kit_b/render.py <page>`; `kit_b/mix.py <part dir> --name anthropic_p1 --design "<vid4>/sound/moments.json"` (must print "beds: OK").
- Output: `host/p1/out/anthropic_p1.mp4` (2:32), `part1_keyframes.jpg`, `mix_report.json`. Continuity: `host/p1/CONTINUITY.md`.
- Sound: `sound/catalog.json`, `sound/moments.json` (brake = hero; padlock, record bell, money bag = features). Beds now `bedGain(f, -39)` in p1.js.
- Sound-only remix: dump `events()` to `out/sfx.json` without re-rendering (scratchpad helper; worth adding `--sound-only` to kit render.py).

## Kit changes (shared `2D/Billion Counter/kit_b/`, uncommitted)
- 26 Nov chat 1: `host_outside.js` (`o.talk` / `o.talkW`), `render.py` (writes `out/shots.json`), `mix.py --design`.
- 26 Nov chat 2: **`acting.js` (new)** + `tests/acting/` (page, NOTE.md, out/acting_test.mp4); README row.
  **`mix.py`: the designed master (fixed gain + limiter) is now the DEFAULT** (owner); `--loudnorm` = old path (look test audio);
  `--gain <dB>` = master a voiceless test at an episode's gain (sound-design `design.py master(fixed_gain=)` added for it).
- Any change to core/paper/rig/marks/ledger/stage must keep `frame_hash.py check "2D/Billion Counter/channel/look_test_b/lt.html" look_test_b` at "318 frames: 0 differ | events same".

## Decisions already made (keep)
- Host speaks only from his own page or from OUTSIDE a wide story view (A corner / B pop-up). Door aside pops in LEFT, "slices" aside is an A corner LEFT.
- Real people never talk (wordless emotion sounds OK); SBF faceless; no logos. Music = PixelLab funk take 3 (`bc4-c3`). Sounds only for visible actions.
- Fixes made after watching render 1: padlock now snaps inside its close-up; title bar 420–1500 under the text; clue header x 1030, close-up frame starts x 1000.

## Owner add-ons (27 Nov, this chat): built, in the test video, not yet in p1.js
- **Emotion sounds** ("a small grinch when angry"): wordless human sounds for anyone, real people included (owner: "Wordless sounds OK"),
  never a word. `acting.js` `VOX` / `voxEvents` / `voxGain` (-24). 13 free Mixkit humans + cat downloaded (owner OK) and 10 PixelLab
  vox-* sounds made (owner OK'd up to 12 gens; **10 spent, 2 left**), all in `_shared/sound-pack/sfx` (README lists them).
- **Fun with the environment** (office goofing off, a cat at home): `zzz`, `paperPlane`, `thrown`, `cat`; rules in PIPELINE_HOST §6c
  (light shots only, never on a story beat or a {serious} shot, never at a real person's or victim's misfortune, paid off in the shot).
  Owner 27 Nov (later): **gags are background only**, something the viewer may choose to watch: never framed or cut to, sounds ~8 dB under.
  Test shot E restaged: the founders sign a contract in front ("SIGNED"), the paper plane plays small behind them.
- **New render rule** (owner: "check if you need new render rules"): `CHECK_ALIVE` (no gap > 1.8 s inside a shot) in precheck.py;
  CHANNEL.md + PIPELINE_HOST.md updated (no subtitles in the host format, emotion sounds, gags, §6c).

## Earlier rounds on Part 1 (26–27 Nov, all done; condensed 27 Nov)
- 26 Nov answers: Doug CUT everywhere; ~0.3 s narration pause before the padlock click and the bag drop; designed master = mix.py default;
  old `sketch/` folder: still not asked. Open with the owner: H4 running gag (Claude suggests skipping for vid4).
- Rework (5 Opus block helpers, brief `host/p1/REWORK_BRIEF.md`, end states in CONTINUITY.md): p1.js split into p1_open / p1_lab /
  p1_office / p1_exchange / p1_clue (shared global scope: block-prefixed names); background gags (lab sleeper, office paper plane).
- Round 2: CHECK_LAYOUT (kit_b/checks.js) fixed 14 rows; no tilted views; mission_pen close-up; record bell rings twice; coin jingles
  on each big cheque amount; kids-yay on "money." (0:53); whole-film watch fixed GPT-3 text overprint, $ signs, board under the card.
- Known, not changed: drawVideo motion-blur sub-frames blend two views at a hard cut (kit-wide).

- 27 Nov sound/voice choices (details: memory `billion-counter-voice-music`, artifact 4o4Q9fCBA2vbSwjXqRASpy): library music all rejected;
  VOICE = John (`OEHTkiHZj6OczWZHu0Aj`, eleven_v4, rich tags in `voice_direction.json`); MUSIC = PixelLab lo-fi funk. Funk take 2 (c2) was
  refused by PixelLab's loop step as a catalog match → never use it; owner chose to regenerate: `sound/music_pixellab/c3.mp3`, `c4.mp3`
  (10 gens; 1-4 kHz share 1.2 % / 0.8 %, far clearer than c1/c2's 5-6 %; copies `_shared/sound-pack/music/bc4-c3/c4.mp3`). Loop the winner (4 gens, OK'd).
- 27 Nov John voiced Part 1 (OK'd, 3,417 chars x3 = 10,251 pool chars): `voices.json` (voice_dir host/voice, narrators HOST), 2 jobs,
  raw takes `host/voice/eleven_raw/`, Kokoro lines kept in `host/voice/kokoro_p1/`. All 27 lines pass V1; every line checked with
  whisper medium.en (first/last words, edges) — "dollars", "A worry", "2020" are spoken. Part 1 is now 162.5 s (was 136.8).
  Shared `eleven_voice.py`: `--part`, `voice_dir`, `narrators`; the take's last line runs to the end of the file; lines are cut at the
  quietest point between words (midpoint cuts clipped "profits"/"dollars"). Brink's-Mat/Knightsbridge plans unchanged (regression).
- Re-timing for John: `build_timeline.py` reads whisper digits/homophones in the script's spoken form (395/413 tokens matched).
  `p1_open.js` actions use `opWd(line, word)` (the fixed `opW` offsets were Kokoro's); `p1_exchange.js` X0 maps the old times through
  `X_WARP` (Kokoro word times → John's). The `tallinn` close-up is back (it had been folded): tags on the desk front; Dario's cheque lift
  now waits for the `cheque_cu` cut. New life in John's pauses: padlock rattle on "Because", "!" by the bell on "EVER", "?" by the $ ??? on
  "nobody says". chk 0 failed, precheck 0 rows, 55 stills + 8 close stills looked at. Old Kokoro cut: `host/p1/out/round2_kokoro/`.
- 27 Nov after the John render: record bell failed its punch bar (narration under it) → the ring moved to the beat after "EVER"
  (25.495 s, PASS 6.2 dB); the chat window now pops on "They have a chatbot" (script's own @cut; it popped 0.6 s late on an empty page).
  Owner: "you cannot do these kind of renders every time" → kit_b `render.py --sound-only` + `mix.py --audio-only` (every sound check,
  no picture, ~35 s), full renders keep 5 s segments (`out/video_segments/`), `render.py --range A B` re-draws only those, `--adopt`.
  Rule: checks + sound-only mix BEFORE the one render; after it, only remixes (`-c:v copy`) and `--range` fixes (memory `render-efficiency`).

- 27 Nov owner: "narration a bit too slow" → plain 16% speed-up (voices.json `post_tempo` 1.16, re-ingested from the raw takes, free;
  1.0 lines kept in `host/voice/john_100/`). Pause cutting inside lines was tried and REJECTED ("we hear the audio cuts off").
  Added gaps: part.json gap_in 0.15, gap_shot 0.25, gap_chapter 0.6; pause_after title_2 0.55 (lab_desk >= 1.85 s), a1_leave_3 0.65,
  a1_seriesA_3 0.55. Part 1 = 138.2 s. Fixes: eleven_voice.py matched years only on whisper's side (a1_dario_6 lost "in 2019"):
  script words now get spoken forms too; build_timeline lets a view arriving by a turn/slide start early (its transition after the
  last word + 0.12 s); p1_exchange X_WARP remapped to the new word times. chk 0 failed, precheck 0 rows, 55 stills looked at,
  sound-only mixes: 4/4 moments PASS. Audio sent: `host/p1/out/p1_audio_16pct_funk3.mp3` / `_funk4.mp3`.
- 27 Nov owner on that audio: (1) "A worry," CUT (script + voice_direction now "At a research lab in San Francisco, in 2020.";
  title_2.wav = the take trimmed before "At", 15 ms fade; untrimmed copy `host/voice/john_100/title_2_116_with_worry.wav`;
  RE-INGESTING the take brings "A worry," back: re-trim at the dip before "At"); WORRY tag, its sound and worried face removed;
  the title banner now writes at 70 chars/s so it reads 1.25 s. (2) "stutter at 1:05 for 2019": the line cut fell inside "nineteen"
  (whisper glued the pause onto "In"); `eleven_voice.py` quiet_cut now searches into the neighbouring words; every line edge
  scanned for split words (scratchpad fragments.py logic: 0 of 27). (3) MUSIC = funk take 3 (`bc4-c3`, PixelLab 9d5704e9).
  Its loop was made (4 gens): `_shared/sound-pack/music/bc4-c3-loop1/2.mp3` + `bc4-c3-loops.json` (loop points; catalog check
  passed). A loop take is a NEW performance: Part 1 (137.3 s) uses plain c3; owner to hear a loop before Parts 2+ use it.

## Exact next step
1. DONE: Part 1 approved 27 Nov and committed.
2. Part 2 voice: after each ingest `_shared/toolkit/voice_edges.py host/voice <ids>` = 0 failed (PIPELINE_HOST §7 step 3).
3. Only after Part 1 is approved: commit it (with kit_b/acting.js, tests/acting, rules), then a NEW chat for Part 2 (Act II), from
   `host/p1/CONTINUITY.md`'s end states, reusing REWORK_BRIEF.md's rules from the start (word cues, acting, emotion sounds, background gags).
