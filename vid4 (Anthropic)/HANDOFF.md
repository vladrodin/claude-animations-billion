# HANDOFF: Anthropic (vid4), host-format sketch animatic

Updated 30 Nov 2026 (side session of the BC vid4 chat: Parts 1-3 rebuilt on script v2.3 + the Kai v2.3 voice). Earlier: 28 Nov sketch chat
(act sketches), 28 Nov Part 3 chat, 27 Nov Parts 1-2 approved and committed (John / Kai).
Branch `fix/2d-step2-cleanup` (never switch branches, stash or reset). Spend nothing without the owner's OK on the exact cost.

## Where it stands
Script v2.3 APPROVED (owner 30 Nov). Parts 1-5 built on it with the Kai v2.3 voice, each rendered, watched whole and fixed: **all awaiting
the owner** (owner calls in STATUS). **Part 6 in progress (1 Dec chat, the lean way): see "1 Dec: Part 6" below.**

## Owner notes on Part 1 (26 Nov evening): all applied in the rework (approved 27 Nov)
Word cues instead of subtitles, acting kit, more SFX, faster narration, Doug cut, pauses before the padlock/bag. Still open with the owner:
check_host H4 (every episode plants a running gag) FAILS since the Doug cut; Claude suggested skipping it for vid4.

## Reference pace (26 Nov; table in memory `billion-counter-alive-not-stills`): Crayon ~16 cuts/min, Paper Billions ~23, our Part 1 ~21: aim
between; one visible action about every second inside a shot, no subtitles. Crayon's handle is `@Crayon_Capital`.

## Files (Part 1)
- Page `host/p1/p1.html` + `p1.js` (shared kit loaded from `../../../kit_b/`, never copied); parts list `host/p1/part.json`.
- Timeline/subtitles: `host/build_timeline.py p1` → `host/p1/timeline.js` (VO, END, SHOTS, BEATS, subtitles).
- Voice: `host/voice/make_voice.py` (+ `make_voice_say.py`) → wavs, `words.json`, `talk.js`, `diff.txt` (whisper slips: "pulls"→"pools", "corporation"→"cooperation", "board"→"bod").
- Checks: `node host/p1/chk.js` (run from `host/p1/`), `.venv/bin/python "2D/Billion Counter/kit_b/precheck.py" <page>` → must be 0 rows.
- Render/mix: `kit_b/render.py <page>`; `kit_b/mix.py <part dir> --name anthropic_p1 --design "<vid4>/sound/moments.json"` (must print "beds: OK").
- Output: `host/p1/out/anthropic_p1.mp4` (2:46 on v2.3), `part1_keyframes.jpg`, `mix_report.json`. Continuity: `host/p1/CONTINUITY.md`.
- Sound: `sound/catalog.json`, `sound/moments.json` (brake = hero; padlock, record bell, money bag = features). Beds now `bedGain(f, -39)` in p1.js.
- Sound-only remix: `render.py <page> --sound-only --pages 2`, then `mix.py <part dir> --audio-only ...` (no frames drawn).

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

## Owner add-ons (27 Nov): wordless emotion sounds (`voxEvents`, -24), background gags ~8 dB under, never framed; CHECK_ALIVE (git history)

## Rules from the earlier Part 1 rounds (26-27 Nov; full text in git history): NEVER music `bc4-c2` (catalog match); unheard takes/loops flagged
to the owner; library music rejected. No pause cutting inside voice lines (gaps only from part.json; re-ingesting title_2.wav brings back "A worry,").
Checks + `render.py --sound-only` + `mix.py --audio-only` BEFORE the one render; after it only remixes and `--range`. Hits sit in pauses.

## 27 Nov evening: HOST VOICE IS NOW KAI (owner: "use kai")
Fish Audio voice Kai on **drama-3** (owner: "use the audio drama"), directions `voice_direction_drama.json`. The steady version (temp 0.5,
Fish speed 1.3) was "more AI and robotic" (kept in `build/eleven/kai_steady_v1/`): the owner picked the UNTOUCHED take (Fish's normal
settings, no fish_params) at **+25%** (`post_tempo` 1.25). Parts 1-2 lines in `host/voice_kai/`: 38 lines, all checks 0 failed,
retakes a1_leave_3 + a2_google_2, 5 lines levelled to John's balance (`host/voice_kai/RETAKES.json`); $0.12. Part 2 plays from
`host/voice/` (swapped in chat 3); Part 1 stays John. Swap = copy voice_kai wavs over host/voice, `make_voice.py --skip-tts --only <shots>`,
`build_timeline.py p1/p2`, re-check word-timed actions, chk + precheck, sound-only mix. Previews: `host/voice_audition/fish/kai_parts/`.

## Part 2 (Act II "Clue 2 · The Brake"): **APPROVED by the owner 27 Nov**, committed (full round-by-round notes in git history of this file)
- Files: `host/p2/` = `p2.html`, `p2.js` + blocks `p2_brake` / `p2_window` / `p2_exchange` / `p2_google` / `p2_clue` (brief `host/p2/BRIEF.md`, end states
  `host/p2/CONTINUITY.md`), `part.json`, `timeline.js`, `chk.js`. Sound `sound/moments_p2.json`. Output `host/p2/out/anthropic_p2.mp4` (round 3 = Kai natural).
- Rules learned: designed hits sit in narration pauses; music `--music bc4-c3:-15@65.4`; office bed `P2_BED_AT -41` + low-pass 1800 (owner: typing too loud);
  `build_timeline.py` part.json `open_turn`. Part 1's office bed is louder (-32.6 LUFS, no low-pass): ask the owner whether to level it too.
- Open (owner "not now"): every office scene restarts `office-ambience` from 0 s (fix: bed start offset). Wish list: kit `swipeLabel` "~", a running pose,
  a held-mug helper. Known: the ANTHROPIC wall text sits under the counter's corner in the day office (CHECK_LAYOUT passes).

## Owner, 27 Nov late: "Do fully the video until the end" (decisions, same evening)
- Build Parts 3-7 back to back, ONE chat per part (Part 3 = Act III, 4 = Act IV, 5 = Act V, 6 = Act VI, 7 = End), each fully checked + ONE
  render; the owner watches each as it lands; commit a part only after the owner's OK. One heavy job at a time (owner: "ease on the core usage").
- Voice for Parts 3-7 on Kai now, sign-off wording, the August ruling line, F38: all DONE (Voice chat section below). The answer's verdict
  ("All five, working together...") stays as written.
- Music ($0): rotate the funk takes already made (bc4-c3 at other offsets, bc4-c4, bc4-c3-loop1/2; never bc4-c2); the owner hears them in
  each part's render. Part 1 -> Kai: ask the owner when the parts are joined.

## Voice chat, 27 Nov late: DONE, superseded by `host/voice_kai_v23/` (30 Nov; full notes in git history of this file)
- Old Parts 3-7 takes in `host/voice_kai/` ($0.17). Shared kit (uncommitted): `_shared/toolkit/voice_edges.py` words() spells 100+, decimals, "%".

## Part 3 (Act III "Clue 3 · The Rent"): first built 28 Nov on the old script (rebuilt 30 Nov on v2.3, below; full notes in git history)
- Page `host/p3/p3.html` + p3.js + 7 block files (launch, rent, landlord, trust, music, street, clue), `BRIEF.md`, `CONTINUITY.md`.
- `build_timeline.py` (shared by Parts 1-3): possessive fallback ("Perry's"); view lengths subtract the next view's slide/turn.
- mix.py: a moment's "db" REPLACES the hero tier's +4 (hero +2 = db 6). Hits 0.3-0.6 s after whisper's word ends (the voice rings on).
- Owner to know: trustees drawn generic; no truck reverse-beep in the free pack (engine sound used). Office bed restarting at slides: open.

## Script v2.2 (28 Nov, same chat as Part 3): owner "some parts are not explaining enough" -> "All 10"
- 10 explanation gaps filled in `script.txt` (diff: `build/review/gaps_28nov_diff.txt`; v2.1 in `build/script_v2.1_before_28nov.txt`); facts F42-F51
  + 16 new SOURCES rows from `research_gaps_28nov.md`. Checks 0 failed except S7 length (~16:09 est.). Readers: lore (3 softened), line editor
  (applied), confused viewer (`build/review/confused_viewer.json`: 9 more major gaps, awaiting the owner). Notes page `review/script_notes.html`.
- v2.3 (same chat): owner "Only do big ones" -> 8 big confused-viewer gaps filled (F52-F56, research_gaps2_28nov.md, before-copy build/script_v2.2_before_bigfix.txt); 15 small gaps skipped by owner. Est. 17:09 vs 13-15 target: owner call. Unverified pre-existing: "first big AI lab ... classified work" (BBC page blocked).
- AFTER the owner approves v2.3 (= all act sketches approved): re-voice only the changed lines with Kai (quote cost first), rebuild Parts 1-3 shots they touch, then Part 4+.

## Rough act sketches (28 Nov, sketch chat): the script gate is now a watch (PIPELINE_HOST §7 step 2)
- Shared tool (kit_b, README row): `sketch_voice.py` (free voice) + `sketch.py` / `sketch.js` (the sketch). Per-episode overrides `sketch/views.json`.
- **Free voice DONE for the whole v2.3 script**: 175 lines in `host/voice_kai_free/` (Kai, Fish `s2.1-pro-free`, $0, cast `voices_kai_free.json`
  via the copy `sketch/voice_free/cast_free.json`). 31 takes reused, 144 voiced (19 requests), 18 lines retaken single-line (`host/voice_kai_free/RETAKES.json`).
  - Trap found: `voice_direction.json` is keyed by line id and v2.3 inserted lines, so 7 entries held another line's OLD words
    (a1_seriesA_2/3, a1_seriesB_2, a2_ftx_2, a2_google_1/2/3). The tool keeps only directions whose words match. **`voice_direction_drama.json` (paid voice) has
    26 such stale entries + 21 lines with none: rebuild it from v2.3 before any paid re-voice** (some stale entries are old-text edits, not shifts).
  - The free model SPEAKS pose words in tags ("[shocked, whoa]" -> "Whoa! ..."): retakes use the emotion only (`sketch/voice_free/direction_retake.json`).
  - Checks: word check at ingest 0 failed; every line transcribed (medium.en) vs the script (`sketch/voice_free/check.json`): every remaining
    difference is whisper's (it invents "Thanks for watching" on line tails; proven by line lengths and by re-hearing each clip's last seconds:
    every line ends on its own last word); `voice_edges.py` 175 lines, **1 failed: a6_open_2 "Two. Trillion."** (3 takes; its first 0.6 s
    alone is the word "Two": the written pause trips SPLIT. Owner 28 Nov: "keep it as it is": the pause stays, this SPLIT is an accepted false alarm).
- **Act I sketch DONE, awaiting the owner**: `sketch/act1.mp4` (cold open + Act I, 2:25, 1080p30, voice only, -16.6 LUFS), 52 views, render 4.2 min.
  Script notes: "Wait." close-up 1.2 s; the lever view at "They have a chatbot" never shows (next cut on the same word); poses not acted.
- **Act II sketch DONE**: `sketch/act2.mp4` (1:23). Script notes: Google cheque 1.1 s, "screens go dark" 0.7 s.
- **Act III sketch DONE (30 Nov)**: `sketch/act3.mp4` (2:11). Script notes: Daniela's switch view 0.1 s; studio wide never shows.
- **Act IV sketch DONE (30 Nov)**: `sketch/act4.mp4` (3:03). One look per person (header cast order + `views.json` "pal"). Script notes: lawyers-arrive and
  $1B run-rate views never show; 61.5 and 183 timed from the text. Kit note (shared ledger.js, not fixed): counter comma after "183" squeezed.
- **Act V sketch DONE (30 Nov), awaiting the owner**: `sketch/act5.mp4` ("The red lines", 3:21, 1080p30, -16.9 LUFS), 74 views. New props: towers,
  old-vs-new tag, pledge frame (lift, rewrite), checklist + locked lever, pinned sheets, runners, contract (red lines / clean / ANY LAWFUL USE),
  camera/drone X cards, Caribbean + contractor maps, say-cards, scissors, signed letter, chain of command, phone post, columned building, folder,
  foreign-files drawer, stamps (two-word, "over/beside" a second stamp), week of crossed days, circled month, cage + MYTHOS, patched code wall,
  press release, price arrow through red lines. pal: Hegseth = investor look, Rita Lin = banker look. Script notes: Hegseth's second post on screen
  0.26 s; "On March 5th", "Judge Rita Lin", "nine hundred sixty-five" timed from the text.
- **Act VI + End sketch DONE (30 Nov), awaiting the owner**: `sketch/act6.mp4` (4:57, 1080p30, -16.4 LUFS), 110 views. Tower place now takes its time
  of day, board price and $83 sticker from the words; clue boxes glow with their own emblem; one line joins the five boxes (stamps, RECORD bell, dip).
  New props: test pen, red-light racks, wall socket, prospectus, column sheet, year bars, IOU stack, share certificate, ballot box, gold/orange tags,
  sell slips, protest/signers, big screen, passports, flip board, clock; day-of-month and "+N days" calendars. Jacob Coxon = ex4 look.
  Script notes: "cash mountain" 0.22 s, sales column 0.6 s; Pentagon corridor and the academics' statement view never show (next cut on the same
  words); "Each co-founder now" and "On November 24th" timed from the text. Acts I-V mp4s were rendered before these sketch.js keyword additions.
- How to rebuild an act, from `Animation/`:
  `.venv/bin/python "2D/Billion Counter/kit_b/sketch.py" stills "2D/Billion Counter/vid4 (Anthropic)" --act N` -> look at `sketch/actN/stills/sheet_*.jpg`
  (every view shows what its line says? fix with a keyword in sketch.js or a `sketch/views.json` override), then `sketch.py render ... --act N --pages 2`
  -> `sketch/actN.mp4`; watch it whole. `sketch/actN/views.txt` lists each view's time and any warnings. Voice is done: do not re-voice.
- After a script change: `sketch_voice.py voice <ep>` re-voices only changed lines (free), then `check <ep> <ids>`, `voice_edges.py`, re-render the act.

## 30 Nov: Parts 1-3 rebuilt on script v2.3 + Kai v2.3: DONE, awaiting the owner (full notes in git history of this file)
- `host/p1..p3/out/anthropic_p1..3.mp4` (2:46 / 1:39 / 2:29); each part's `CONTINUITY.md` opens with AS BUILT (times, fixes, end state).
  Moments P1 4/4, P2 5/5, P3 7/8. Music P1 `bc4-c3-loop1:-15`, P2 `bc4-c3:-15@44.6`, P3 `bc4-c4:-15`.
- OPEN_OLD: each part opens on the previous part's last frame, constants in the NEXT part's clue file. **A change to a part's end =
  update those + `render.py --range 0 1` on the next part.**
- mix.py `-shortest` drops last frames: count frames after every mix; fix = remux video_only.mp4 + the mix wav with explicit `-map`.
- render.py: 1 s segments, `--range`, `--from T`, `--preview` (960x540, 1 drawing a frame, ~4x cheaper): watch it whole before ONE final.
- Owner calls (STATUS): soft rent coin (P3), paper patch behind the counter (kit, all parts), host share. Known: 2 Part 1 office
  close-ups show a strip of blank paper.
- Kit follow-ups (not done): serverRack lights RNG; mix.py `-shortest`; stage.js `drawVideo` 50/50 blend on the frame just before a cut
  (drop its `cut === undefined` guard; frame_hash will differ at cuts: owner OK); `fedup` steam static.
- Heavy jobs take turns: every headless-browser job through `bash _shared/toolkit/turn.sh <cmd>` (--pages 2).

## 30 Nov: Part 4 built (`host/p4/out/anthropic_p4.mp4` 3:35), awaiting the owner; details in `host/p4/CONTINUITY.md` AS BUILT.

## 1 Dec: Part 5 (Act V "The red lines") built on v2.3 + Kai v2.3: DONE, awaiting the owner
- `host/p5/out/anthropic_p5.mp4` 4:00, 7198 frames, 12/12 moments PASS, beds OK, -14.15 LUFS, music `bc4-c3-loop1:-15@50` (from 1:56 into
  Part 5 the loop plays a stretch the owner has not heard). End state + last frame for Part 6: `host/p5/CONTINUITY.md` AS BUILT, `host/p5/out/p5_last.png`.
- Pauses added (part.json): 1.6 s after "under review." (the stamped memo is a card to read), 0.6 s after "position.", 0.4 s after "sixty-five billion.".
- Sound lesson: a hit cannot pass while the narrator's word sits in the 0.45 s before it (punch is measured against that window, voice included):
  put big hits ~0.45 s after the word, in the pause. The law-book beat became the POLICY binder slam after "policy." for this reason.
- Two watches (preview, then final) by 2 Opus watch helpers each (`host/p5/WATCH_BRIEF.md`); fixes by one-block helpers (`FIX_BRIEF.md`).
- Open: CHECK_CONTACT row at Mythos holes 212.00 s (anti-alias cells on a code line while my1 moves; every spacing tried trips it; no visible touch):
  owner 1 Dec "Accept it" (false alarm). Kit fix idea: render contact masks with one subframe (no motion blur) or drop cells far from both people's ink.
- Pentagon room: the wall emblem is moved in p5.js `pentaView` (50 px up, x0.875) for every Pentagon view; Dario is shown from behind (kit `mv.ots`).

## 1 Dec: Part 6 (Act VI "The answer") PAUSED by the owner (1 Dec, after batch 1); first chat stopped at ~280K (300K rule)
- Set up (DONE): a6_*.wav copied from `host/voice_kai_v23` into `host/voice`; make_voice --skip-tts --only a6_*; `build_timeline.py p6`: END 332.80 s,
  108 views. part.json pauses: a6_breakout_4 +1.0 (Coxon's quote card gets its own view `quote_coxon`), a6_protest_2 +1.6 (the academics'
  statement card inside `pledge_fade`), a6_summer_3 +1.0 (B's blackout beat holds; added after B was built). END now 333.80 s; packs of the 10 unstarted blocks rebuilt after it. a6_answer_2 has whisper ghost words after "climb." (13.86 s into the line): never anchor on them.
- `host/p6/` (DONE): p6.js (Part 5's shared file + Part 6 counter LED/T2T/T18T/T15T, analysts an1-3, towerView, shareCert, deskCal, recBell/recWob;
  props test-rendered OK), p6.html, chk.js, _q.js, 14 stub blocks, BRIEF.md (read your pack + blockcheck), CONTINUITY.md (14 planned rows A-N +
  seams), packs/, WATCH_BRIEF.md, FIX_BRIEF.md (lean: pack + blockcheck).
- Batch 1 STARTED by the first chat (scene-block, Opus, background): A filing, B summer, G ipo, J close. Their results land in their CONTINUITY rows
  (AS BUILT text) and block files; the first chat records their hand-backs/tokens below if they finish before it closes.
- Owner, 1 Dec (via the token-review chat, "Yes, do both"), for the 10 blocks not started (C D E F H I K L M N):
  1. Packs REBUILT with the new scene_pack.py (kit lists, code of every backticked name in the row, p6.js whole): 35-40K tokens each, 0 NOT FOUND.
     Optionally re-run a block's pack with `--ref p5_raid.js:raK,raNR ...` to put the exact reference functions in (check names with grep -n first).
  2. ONE medium-effort test: run I Protest with `subagent_type: "scene-block-medium"` (compare with G IPO, both 7 views, default effort). Same brief,
     same checks, 0 failed rows. When both are done: one stills sheet of each side by side for the owner, and record each helper's steps, peak context
     and output tokens here. Every other block stays on `scene-block` until the owner judges the test.
- Remaining batches: batch 2 = C breakout, D pentagon, E books, F votes; batch 3 = H open (after G), K slide (after J), I protest (MEDIUM test),
  L ftx; batch 4 = M answer (owns OPEN_OLD = Part 5's last frame), N ticker. Short helper brief: block, pack path, anything decided since
  (see the first chat's batch-1 briefs: file, prefix, pack, "edit only your file + row", the one blockcheck command, 0 rows before hand-back).
- Git (owner, 1 Dec): Animation/ is now 4 repos; 2D/Billion Counter/ has its own. Use `git -C <folder>`, never `git add -f` from Animation/; read `_shared/GIT.md` before any commit (`bash _shared/toolkit/repos.sh` lists them).
- Tell H open and K slide (and L ftx if it flips the board): kit `PROPS.flipBoard` shows the NEW text before the tiles flip; G worked around it in p6_ipo.js (own tile spin over a blank board): copy that, or fix the kit once (frame_hash check). Match G's tower cameras/crowd marks (its row).
- Helper tokens (to compare with Part 4's ~241M for 11 helpers, ~22M each): G ipo DONE (0 rows; big beat sticker slap 191.55; host 6.2 s in record; its row records tower cameras + crowd marks for H/J/K; 124 tool calls, 116 min, ~324K peak context). J close DONE (0 rows; host A corner in worry_card since B pop-up HY 1610 cut his chest; its $97.17 big beat is mid-line in a6_close_1 so the 7 shows only ~0.25 s before the cut: judge at the preview; 96 tool calls, 101 min, ~283K peak context). B summer DONE (0 rows; 88 tool calls, 98 min, ~319K peak context); A filing interim 73 calls / ~291K.
- TEST of draw-then-fix (owner, 1 Dec: "test on 1 scene"): D pentagon DONE, 0 rows, sheets reviewed by the main chat. Draw 18 steps / peak
  212K / 2.8M; fixer 1 26 / 94K / 1.8M (cleared all rows + 9 faults); main-chat sheet review found 2 more (calendar_back ended on a blank
  page; map ring circled nothing) -> fixer 2 18 / 73K / 1.0M. TOTAL 5.6M vs B/G/J 18.8-23M each (about -75%). Keep the main-chat sheet look
  after the last fixer: it caught what the fixer passed. Bed: Part 5's real -37 (row D AS BUILT). Other blocks wait for the owner.

- 2nd Part 6 chat (1 Dec, draw-then-fix): A filing, C breakout, E books, F votes DONE (0 rows, main-chat sheet look passed; A needed a 2nd fixer
  for a raise lost in tfN's fringe, found by the main-chat look). Tokens (steps / peak / total): A fix1 58/126K/5.3M + fix2 28/88K/1.7M;
  C draw 24/241K/4.5M + fix1 40/129K/4.0M = 8.5M; E draw 31/223K/5.3M + fix1 40/125K/3.7M = 9.0M; F draw 31/221K/5.3M + fix1 30/108K/2.4M = 7.7M
  (fixers were cut by an app restart / network error and resumed, which adds some re-read). Decisions: E drops the analysts' gasp (off screen);
  big beats that land <0.3 s before a cut moved to ~+0.25-0.28 after the word (A pie, E -$104B). OPEN: B->C hall-hum bed dips at 63.41 (mix.py
  can't start a bed mid-file): merge at the sound pass. Batch 3 running: H open, I protest (MEDIUM test), K slide, L ftx; then M, N.
  part.json: a6_ftx_1 +0.6 pause added (L's big beat after "2023."), timeline rebuilt END 334.36 s (only M, N moved); packs L/M/N re-made.

- Batch 3+ (same chat): K slide DONE (draw 28/208K/3.9M + fix 26/94K/1.7M = 5.6M; main-chat look passed). L ftx DONE (draw 16/151K/1.8M
  + fix1 25/76K/1.4M + fix2 13/59K/0.6M = 3.8M; fix2 matched K's end: sticker peel 0.94 + flutter + glass patch fxRipGlass/slRipGlass).
  H open DONE: draw 24/204K/3.7M + fix1 50/131K/4.8M = 8.5M; main-chat look passed (judge at preview: host on a step-stool INSIDE the scene in value_2t to reach the counter strip) (decisions in packs/p6_open.notes.md: value_2t hit stays ~0.2 s as a small accent; $111.50 left).
  I protest (MEDIUM test): draw 21/213K/3.3M left 24 rows + 6 faults (K default: 2 rows + 9 faults); fixer 1 (default) running.
  Draw-stage sheets saved for the owner's side-by-side: host/p6/out/medium_test/{I_draw,K_draw}/. M answer draw running (owns OPEN_OLD).
  N ticker not started. Helper ids/tokens: run the tok script in the 2nd chat's scratchpad or re-measure from the session's subagents/ dir.

- Final state of the 2nd Part 6 chat (1 Dec, late): ALL 14 blocks drawn and at 0 rows. Main-chat sheet look PASSED: A B C D E F G H J K L.
  UPDATE (end of chat): M, I (after fix2) and N (fix2 0.4M: end present toward ANT) looked at and PASSED: all 14 blocks DONE.
  Medium test shown to the owner (out/medium_test/side_by_side.jpg), owner, 1 Dec: "Yes, default" -> every draw/fix helper stays on default effort; scene-block-medium is retired.
  (superseded:) Still to look at (main chat): M answer (fix1 done, 0 rows on my rerun; 7 sheets in out/blockcheck/p6_answer/ not yet looked at),
  I protest after fix2 (far crowd prFar added; 0 rows; look at out/blockcheck/p6_protest/ sheets: does `protest` read as a crowd?),
  N ticker fix2 running (end present hand = Part 7's OPEN_OLD); then look at N's sheets.
  Tokens: I draw(MEDIUM) 21/213K/3.3M + fix1 71/173K/8.4M + fix2 30/114K/2.3M = 14.0M  vs  K draw(default) 3.9M + fix 1.7M = 5.6M.
  -> medium drew cheaper but left 24 rows + 6 faults (K: 2 + 9) and cost 2.5x overall. Show the owner: draw sheets side by side
  (out/medium_test/I_draw + K_draw) + these totals; recommend staying on default effort.
  M draw 28/227K/4.9M + fix1 53/170K/6.3M = 11.2M; N draw 18/166K/2.4M + fix1 31/90K/2.1M (+ fix2 running).
  H fix1 was 4.8M (50 steps). Several fixers passed the ~150K cap (I fix1 173K, M fix1 170K): brief them harder on the cap.
  Then: seams (one look.py sheet per seam, 13 seams), whole-act key-frame sheet, chk + precheck.py 0 rows, sound pass (merge B->C
  hall-hum dip at 63.41), --preview watched whole (WATCH_BRIEF), fixes, ONE render (note render time vs Part 5's ~17 min / 7,186 frames:
  kit streak-skip speed-up landed), watch final whole. part.json changed today: a6_ftx_1 +0.6 (END 334.36 s).

- 3rd Part 6 chat (1 Dec, finishing): seams 13/13 + P5->A + N end looked at (`host/p6/out/seams/`), whole-act sheet `seams/whole_act.jpg`: no drift.
  ONE seam fix: G->H the two suits swapped sides (H moved ipS2 for framing): p6_open.js odS1 1300 / odS2 1500 now keep G's order (0 rows).
  Sound pass: `sound/moments_p6.json` (14 big beats: 4 hero screens_dark / loss_stamp / sticker_slap / bell_verdict, 10 feature) 14/14 PASS;
  B->C hall hum = ONE bed (p6.js `mergeBeds` joins touching identical beds); 4 short beds raised (D bbc_desk/calendar_back, I no_comment2, K analyst_signs)
  from < -40 LUFS into -30..-38; -14.1 LUFS, -2.4 dBTP. part.json: a6_books_3 +0.3 (END 334.7) so the -$104B stamp sits 0.45 s after "billion!"
  (p6_books.js bkK.hit +0.45; it failed at +0.28: punch -6.4). Music `--music bc4-c3-loop2:-15@120` (every take already played in P1-P5;
  115-215 s of it overlaps Part 4): judge at the preview. mix: `mix.py <p6> --name anthropic_p6 --design sound/moments_p6.json --music bc4-c3-loop2:-15@120`.
  Whole-part precheck: 2 rows fixed (B screens_on c4/c5 subframe touch: c4 x 1135->1120; J close_board CLOSE tag 23 px from the edge after the
  +0.3 shift: x 446->471) -> chk + precheck 0 rows; all 12 precheck sheets looked at. Preview render started (`out/preview_run.log`).
  OWNER (1 Dec): "ease on the cores": heavy jobs 2 pages / one at a time (`turn.sh`, `--pages 2`), fixers 2 at a time, ffmpeg -threads 2.
  Preview DONE (`out/preview.mp4`, 4.9 min on 4 pages). Watches: `out/watch_0-168.md` (6 MUST + 5 MINOR), `out/watch_167-end.md` (5 MUST + 7 MINOR).
  Owner questions answered by the watchers: step-stool reads well; N lever_again wide reads (busy but clear); A pie beat at +0.24 feels right; bed 10-20 dB
  under the voice (pleasant? needs the owner's ear); J's 7 too short (fixing).
  Main chat: counter on dark hall views -> p6.js `ledCard` (paper card behind the counter on mythos_us/sealed/cable_creep/alarm/pause_sign): stills
  61.5 63.5 72.4 77.7 87.5 to LOOK AT (queued); then rerun chk + precheck --checks-only.
  Fixers (scene-fix, FIX_BRIEF, 2 at a time, blockcheck via turn.sh): RUNNING G ipo (counter on bun hair in big_buyers; counter hides board's last
  digit in share_stack; minor off-centre board) and J close (false 7 landing + 0.35 s hold; minor board centring).
  TO START: C breakout (sealed->cable_creep jump cut MUST; quote_coxon pin on "N" minor) | D pentagon (door_shut "DE" sign cut; ruling_desk BLOCKED
  over SUPPLY CHAIN RISK: minors) | E books (analyst_shrug host covers "~$94B ON PAPER"/-$104B + "?" on tag MUST; prospectus empty desk 2.9 s MUST;
  ious bare 0.5 s, ious/iou_turn/ious_up ~1.35x size jumps: minors) | F votes (ballot: clock behind the counter's "$380" MUST; buyers: the queue
  dropping grey shares missing MUST) | I protest (protest_wide->protest 1.15x jump cut MUST) | L ftx ("$1.3B OUT" finishes 0.08 s before the cut:
  both lines by ~279.0 MUST) | H open (morning wide only ~1.15x G's: make clearly wider, minor) | K slide (slip_value 3.7 s still + "~$280M" chip
  cut by edge, minor) | M answer (counter over box 2's top edge 297-305, counter on box 1 art 314-322: frame lower/left, minors) | N ticker (banner
  into the counter tape 325-330; loose red arc stub + lever knob only in the last frame = Part 7's OPEN_OLD: minors).
  After every fixer: main-chat look at its sheets (standard), then chk + precheck 0 rows, then ONE full render on --pages 2 (background), watch whole.
  ledCard DONE and looked at (61.5/63.5/72.4/77.7/87.5: counter readable, card fades with the slide).
  PAUSED BY THE OWNER (1 Dec, "pause"), after asking about time and tokens (estimate: fixes 2.5-3.5 h / ~25-50M tokens; render ~35-45 min on 2 pages).
  G and J fixers were already running when paused (see their notes files). Do not start C E F I L / minors until the owner resumes.
  DEADLOCK (my brief's fault): I told the fixers to wrap blockcheck in turn.sh; blockcheck already takes the lock -> stuck. Owner OK'd the kill;
  FIX_BRIEF now says never wrap. J: edited (one flap run to 7 at czHit, jolt 12 px) but NOT checked: next fixer runs blockcheck
  `--at 243.67 244.13 244.35 244.42 244.5 244.6 244.75` and crops (packs/p6_close.notes.md). $111.50 stays 7-on-8 flaps (shared board, matches H).
  G ipo fixer DONE (0 rows, its sheets looked at by the fixer): big_buyers camera y 655->570 + tag BIG INVESTMENT FIRMS to (56,330);
  share_stack y 640->500 (whole board clear of the counter; trade-off: ipC1/ipC2 now cut below the knee, wider zoom cuts ipS1 or shows the paper
  edge: judge in the final). Board flaps left (kit places.js, shared). Its note: record ~204.2 the host's red "!" sits over the coral billboard
  with the bell rope through it (reads; look). STILL TO DO for G: the main-chat look at out/blockcheck/p6_ipo/ sheets (standard), not done (paused).
  PAUSED HERE. Resume order: main-chat look G; fixer J (check only); then C E F I L (MUST), then D H K M N (minors), 2 fixers at a time, unwrapped.

## Lessons from Parts 4-5 (now built into the kit, 1 Dec)
- Stubs draw a blank page per view (no scratch harness pages). Measured on Part 4: ~60% of helper turns were single file reads and
  ~21 were checks run one at a time -> `kit_b/scene_pack.py` + `kit_b/blockcheck.py` + the `scene-block` helper (PIPELINE_HOST §7 step 5).

## Exact next step
0. Owner watches Parts 1-5 and answers the open calls in STATUS. Notes = remixes or `render.py --range` only; commit after the OK.
   Script v2.3 APPROVED 30 Nov; `host/voice_kai_v23/` = the whole script on Kai: use it for every part, never re-voice.
1. Part 6: CONTINUE in a new chat from "1 Dec: Part 6" above (the owner stopped the first Part 6 chat on 1 Dec, 17:15, to fix speed and
   tokens). Batch 1: B summer, G ipo, J close DONE; A filing UNFINISHED (73 calls, stopped mid-fix).
   NEW WAY for every block from here (PIPELINE_HOST §7 step 5, owner 1 Dec): DRAW then FIX in fresh helpers.
   - A filing: first run blockcheck on it yourself, write `host/p6/packs/p6_filing.notes.md` (## Built from its CONTINUITY row,
     ## Decisions, ## To fix = the rows + what the sheets show), then start a `scene-fix` helper on it.
   - Batches 2-4 (C D E F / H I K L / M N): one `scene-block` DRAW helper per block, then fresh `scene-fix` helpers from its notes
     until 0 rows + clean sheets (each fixer hands back at ~150K). 3-4 helpers at a time. Packs are already rebuilt (1 Dec).
   - Medium-effort test (owner OK'd ONE block): draw I protest with `scene-block-medium`, and K slide (similar size, 8 views) with
     `scene-block`; fixers default for both. Record steps / peak / tokens of each draw + its fixers below, and show the owner one stills
     sheet of each side by side.
   - Blockcheck now checks only the block's own views (same rows, ~45 s instead of ~7 min). A render speed-up in kit_b is being
     proved frame-identical in the token-review chat: do not edit kit_b/*.js meanwhile.
   Then as Part 5: chk + precheck 0 rows, seam sheets, sound pass (big hits ~0.45 s after their word),
   `--preview` watched whole by 2 watch helpers (`host/p6/WATCH_BRIEF.md`), fixes (`FIX_BRIEF.md`), ONE render, watch the final whole, fix with
   --range/--from. Write AS BUILT into host/p6/CONTINUITY.md and the helpers' total tokens here (vs Part 4's ~241M).
2. Part 7 the same way; then join the 7 parts into one film and check it whole.
   TOKEN TRIAL (owner, 1 Dec: "Yes, build them"; tools built in the token-review-2 chat): Part 7's packs are the new CORE pack
   (`scene_pack.py`, ~15-18K tokens vs 35-40K; `--full` = the old pack), helpers fetch code with `kit_b/kitdoc.py`, blockcheck rows
   print still / crop / where, fixers may recheck `--views` (the clean round is whole), main chats hand off at ~150K (CLAUDE.md).
   Measure Part 7's first block (draw + fixers: steps / peak / total, as in the Part 6 lines above) against Part 6's per block
   (draw 1.8-5.3M, fixers 0.6-8.4M, ~5.6-9M a block) and the main-chat look's findings. If a core-pack helper comes back weaker,
   rerun that block with `--full` and note it here. Measure with `python3 _shared/toolkit/helper_tokens.py` (that chat's helpers + main thread).
- If a note changes Part 5's last frame, Part 6's OPEN_OLD must follow.
- Kit follow-up (not done, needs the 13-min frame_hash look test): contactCheck counts GPU anti-alias side effects (Part 4 workaround in p4.js;
  Part 5 holes row above); move a fix into kit_b/checks.js.
