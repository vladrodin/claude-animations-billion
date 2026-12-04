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
- 4th Part 6 chat (2 Dec, resumed: "continue part 6 with these new committed rules"): no stubs left, so no draft.py/draw helpers. Main-chat look G
  ipo sheets PASSED. Fixers now `scene-fix` on Sonnet, 2 at a time. J: czHit moved to ~0.1-0.2 s after "seventeen." (pause impossible:
  mid-line) so the final 7 holds >= ~0.6 s; one flap run. Running: J close, C breakout. Queue: E F I L (MUST), then D H K M N (minors).
  Owner, 2 Dec: "you can use 4 pages to go faster" -> final render --pages 4, up to 4 fixers at a time.
  Status: G J C F DONE (main-chat look passed). E (host sliver -> drop host in analyst_shrug), I ("100+" tag on pr4's face) 2nd pass;
  L, D running. F: judge the small buyer queue (161.6-165.4) at the preview.
  Later: E I D L K N DONE too (main-chat look passed). K: sell_slip -> slip_value ~1.45x push (judge at preview). N's LAST FRAME CHANGED
  (Part 7 OPEN_OLD must follow): close camera [2.05, 672, 505] (was 2.35/630/488), no red arcs, lever shaft visible, ANT board + host + 2026.
  H 2nd pass running (morning wide still the same on-screen size as G record); M running.
  PAUSED BY THE OWNER (2 Dec, "pause"). State: ALL 12 fix blocks done except the last look at M. H DONE (tower_morning LEVEL.low
  [1.4,960,620], board ~730 px vs G's ~460; 0 rows). M fixer DONE (counter clear; box3-5 one framing ~1.5) + main chat edited box2 to
  end on box3's exact framing (was 1.9 -> 1.5 near-jump); blockcheck 0 rows. TO DO on resume: look at scratchpad-free sheet of M
  294.9/295.1/297.7/297.85 (rerun blockcheck p6_answer.js --at those), add M's notes/CONTINUITY line for the box2 change; then chk +
  precheck 0 rows, preview (--pages 4), 2 watchers, fixes, ONE render --pages 4, watch whole, AS BUILT, helper_tokens.py.
  Judge at preview: F small buyer queue, K sell_slip->slip_value ~1.45x, C pan page-edge strip, J 7 hold ~0.68 s.
- RESUMED (owner "continue"), 4th chat end (~150K, handing off): M look PASSED (box1->box2 clear change, box2->box3 exact framing;
  notes + M row updated). Whole part: chk.js 0 failed, precheck.py CHECKS 0 rows (out/precheck_2dec.log, 12 sheets out/precheck/ NOT YET
  LOOKED AT). Sound: render --sound-only + mix --audio-only: 14/14 moments PASS (close_9717 now 244.09), -14.1 LUFS / -2.4 dBTP;
  quietest bed office-ambience 22.1 at -39.8 (aim -30..-38): judge by ear at the preview.
  OWNER, 2 Dec: "Yes" = SKIP the second preview (fixes were small and checked block by block; whole part 0 rows): go straight to the
  ONE final render. Tokens this chat: helpers 12.3M (15 Sonnet runs, 0.4-2.3M each) + MAIN 22.6M (ran to 286K, past the 150K hand-off).
  EXACT NEXT (new chat): 1) look at the 12 precheck sheets; 2) ONE final render `render.py p6.html --pages 4` (background) + mix
  (cmd above, without --audio-only); 3) 2 Sonnet watchers on the FINAL (WATCH_BRIEF.md, halves 0-168 / 167-end) + the judge-at-preview
  list above; 4) scene-fix (Sonnet) per block for MUSTs, re-draw with `render.py --range`, remix; 5) AS BUILT in host/p6/CONTINUITY.md;
  helper_tokens.py totals. Estimate given to the owner: ~1 h, ~3-5M tokens. Hand off at ~150K. Commit only at the owner's OK (host/p6 is untracked).
  4th-chat fixers (all Sonnet): J C C2 E E2 F I I2 L D H H2 K M N = 15 runs, ~42-97K peak context each.
- 5th chat (2 Dec): FINAL BUILT, awaiting the owner: out/anthropic_p6.mp4 5:34.67 (10040 frames, -14.1 LUFS, 14/14 moments). 1 MUST
  (C 74 s bottom strip) fixed + --range re-draw; 4 MINORS left for the owner; details host/p6/CONTINUITY.md AS BUILT. Tokens: main 4.6M,
  helpers 6.3M (2 watchers 5.9M, 1 fixer 0.4M). NEXT: owner review; commit only on the owner's OK; Part 7 OPEN_OLD follows N's new last frame.

## Lessons from Parts 4-5 (now built into the kit, 1 Dec)
- Stubs draw a blank page per view (no scratch harness pages). Measured on Part 4: ~60% of helper turns were single file reads and
  ~21 were checks run one at a time -> `kit_b/scene_pack.py` + `kit_b/blockcheck.py` + the `scene-block` helper (PIPELINE_HOST §7 step 5).

## 2 Dec: Part 7 (End) + film join + new watch method (owner task, 2 Dec; chat 5f57ebcc main hit ~190K during setup -> handed off)
- Owner's task (whole text in that chat's first message): A) build Part 7 like Part 6 (draft -> scene-block CORE pack -> Sonnet scene-fix -> main
  look; chk + precheck 0 rows; seam sheet vs Part 6's last frame; sound pass; ONE render; mix with `--design` as the full path from Animation/;
  count frames after mix.py, remux video_only.mp4 + mix.wav with explicit -map if -shortest dropped any; record tokens per block (TOKEN TRIAL)).
  B) join Parts 1-7 into one film (current files; Parts 1-5 still await the owner) + one sheet of every seam between parts. C) watch the whole film
  the NEW way: write `_shared/toolkit/watch_prep.py` (shared; per range, 0 tokens: 1 fps frames at 960 px in sheets of 6 via look.py sheet; an fps=6
  sheet around every camera move/pan and every cut from SHOTS (frame before/after each cut); a cut-time list); copy host/p6/WATCH_BRIEF.md to a
  film-level brief with ONLY these changes: one Sonnet watcher per ~85 s, ranges overlapping ~3 s (~15 watchers, 3-4 at a time), watchers open
  the ready sheets; quality kept: same 1 fps frames same size, same fps=6 checks on every move, look.py crop for every pixel doubt, and each
  watcher LISTENS (extract its range's audio, judge sound vs picture in plain words, ebur128 numbers as evidence). Then MUST faults -> Sonnet
  scene-fix per block, render --range, remix, main-chat look. Baseline: Part 6 final watch 5.9M (4.0M + 1.9M, peaks 160K / 119K, ~40 images each)
  = ~17.6K tokens per second of video. D) report: Part 7 (picture first), watch cost (total M, K/s vs 17.6K, peak per watcher, faults), whether
  the main-chat look caught anything the watchers missed; if quality looks weaker, rerun that range the old way. Run helper_tokens.py at the end;
  write results here. Never touch host/p6k. Commit nothing without the owner's OK (_shared/GIT.md first). Short plain answers, numbers, picture first.
- DONE (chat 5f57ebcc): host/voice end_question_1 / end_signoff_1 were OLD placeholder takes: replaced by voice_kai_v23's (make_voice --skip-tts
  --only end_question,end_signoff; only those two talk curves changed; voice_edges 0 failed). `host/p7/`: part.json (lead 0.8, tail 2.4, open_turn),
  timeline.js (END 9.29: turn 0-0.60, host_ask 0.60-4.56, page_close_wide 4.56-9.29), p7.js (= p6.js, header + counter settled at
  $1,500,000,000,000 circled seed 6781), p7.html / chk.js / _q.js (chk.js: framings >= min(5, views)), BRIEF.md, FIX_BRIEF.md, CONTINUITY.md
  (row A End = the plan), packs/p7_end.md (CORE, ~16K tokens), `host/p6/out/p6_last.png` (Part 6's final frame 10040, the OPEN_OLD reference).
- draft.py got host_ask wrong (tplHostB pop-up over an undefined `enWide`: the host is ON his clue page); the draw helper was told to replace it.
  Follow-up (not done): draft.py RULES for host/clue-page views.
- Draw helper DONE (chat 5f57ebcc): 20 steps / peak 132K / 2.0M in / 40K out / 18 images (TOKEN TRIAL row: Part 7 A draw 2.0M vs Part 6
  draws 1.8-5.3M). Hand-drawn both views; OPEN_OLD = Part 6's ticker page at 334.659 (crop-matched to p6_last.png on host/knob/board); clue page
  copied from p6_answer.js; five coral loops 1.20-2.52; COMMENTS cue; cover lands 6.90 (drum-impact-subtle + body-fall-sand + papers-moving);
  counter stays on the closed cover. blockcheck 0 rows. Its `## To fix` (notes file): 1) counter circle touches box 1's DATA/CHIPS loop
  (try camera [1.25, 1150, 520]); 2) presenting hand hides box 3's "3." 3.22-~4.75 (palm x < 990); 3) MAIN CHAT, p7.js: Part 6's last frame
  has a panel (+ a grey piece at its left) behind $1,500,000,000,000 that Part 7's counter lacks: likely H open's taped paper strip under the
  counter (p6_open.js LEDGER_FX, "KEPT to the part's end"): copy it into p7.js's LEDGER_FX settled, then crop-compare p6_last.png vs p7 0.0;
  4) minor: marker cap crosses his face outline from 0.6 (Part 6's chin pose). No point-at-the-lens pose in the kit (he presents instead):
  judge in the main look whether "points at the lens" needs a block-local point.
- Main chat 5f57ebcc total: 36 steps / peak 200K / 5.4M in.
- 2nd chat (2 Dec, this file's section; started from chat 5f57ebcc): fault 3 DONE in p7.js (H's taped strip settled, seeds 6380-6382, drawn
  before K's circle; crop vs p6_last.png matches). Fixers (Sonnet): #1 camera [1.25,1150,520], ENPRES, chin cap: 0 rows (46K tokens reported);
  main look then caught 2 faults blockcheck passed (point hand on box 4's frame; 'open' hand = a ring at his chest) -> #2 block-local right arm
  enRArm/enRPose/enRDEF + a real palm (0 rows, 129K) but points 2-5 folded to his chest (shoulder x 912 vs box frame x 1000: no room) ->
  MAIN DECISION: mark CP x 840 -> ~760 -> fixer #3: CP (750, 940), COMMENTS cue x 540, computed points (fingertip x 985), palm re-angled.
  MAIN LOOK DONE (blockcheck 0 rows; all sheets; crops of the 5 points, palm 4.0, wave 5.2): PASSED. Boxes 2-3 points keep a slight elbow
  bend (shoulder 25-105 px from those titles) but read clearly; accepted. Block A is CLEAN.
  TOKENS (TOKEN TRIAL, Part 7 A): draw 2.0M (chat 5f57ebcc) + fixers 0.6M / 2.4M / 1.6M = 6.6M for the block (Part 6: ~5.6-9M a block).
  The main look caught 2 rounds of faults the fixers' 0-row checks passed (hand on a frame; ring hand; folded points).
  Main chats: 5f57ebcc 5.4M (peak 200K) + f604f0a1 10.8M (peak 211K, past the 150K hand-off: fixer waits kept it open).
- Built for A/B/C (untracked, not committed): `sound/moments_p7.json` (cover_shut hero at 6.90, anchor drum-impact-subtle);
  `kit_b/join_parts.py` (concat video_only.mp4 stream copy + each mix.wav trimmed to its picture length, AAC once; writes
  host/film/film_parts.json + seams_sheet.jpg); `_shared/toolkit/watch_prep.py` (per ~85 s range: 1 fps sheets of 6 at 960 px + full/ PNGs
  for crops, cuts_NN.jpg before|after, move_<t>_<kind>.jpg at 6 fps for slides/turns/pans>30px/zooms>6%/shake hits, audio.wav,
  loudness.txt, index.md with cuts/moves/sfx cues/voice starts; tested on Part 6 r03: 95 s CPU, 274 MB per range);
  `host/film/WATCH_BRIEF.md` (p6 brief + only the owner's changes: ready sheets, crops, listening, film counter list).
- Music for Part 7: Part 6 ran `bc4-c3-loop2` from 120 s (track 284.6 s, loops with 1 s crossfade) -> Part 7 picks up at ~@127.5.
  mix.py fades music in 1.5 s / out 3 s per part, so every join has a music dip: the watchers judge it at the joins.
- NEXT (new chat): p7 chk.js + precheck.py 0 rows ->
  `render.py p7.html --sound-only` + `mix.py <p7> --audio-only --name anthropic_p7 --design "<vid4>/sound/moments_p7.json"
  --music bc4-c3-loop2:-15@127.5` (moment PASS, beds OK) -> ONE render `bash _shared/toolkit/turn.sh .venv/bin/python
  "2D/Billion Counter/kit_b/render.py" <p7.html> --pages 2` (background) + the same mix without --audio-only; count frames (279 at 9.29 s
  + tail?) and remux -map if -shortest dropped any; seam sheet p6_last vs p7 0.0 -> B) join_parts.py host p1..p7 --out
  host/film/anthropic_film.mp4 + look at seams_sheet.jpg -> C) watch_prep.py host/film/film_parts.json --out host/film/watch (background,
  ~25 min) -> ~15 Sonnet watchers (3-4 at a time) on rNN with host/film/WATCH_BRIEF.md -> MUSTs: scene-fix per block + render --range +
  remix + rejoin -> D) report + helper_tokens.py (chats 5f57ebcc + this one).

- 3rd chat (2 Dec, A+B DONE, C running): p7 chk 0 failed + precheck 0 rows. Sound: cover_shut FAILED as hero (punch 5.7/8 dB: 'time.' ends
  just before 6.90) -> tier feature (the 'soft shut' intent), paper-page-big 0 / wood-hard-hit -5 / db 6: PASS 5.5/5, phone 4.3/4. ONE render
  279 frames; mix -shortest dropped 4 -> remuxed -map (279 / 9.30 s). Seam p6_last vs p7 0.0 (p7/out/seam_p6_p7.jpg + seam_counter.jpg): match.
  join_parts.py fix: resolve() host/out (concat list had relative paths). Film host/film/anthropic_film.mp4 36388 frames 1212.93 s = parts sum;
  seams_sheet.jpg: all 6 joins carry on (pose, page, counter). watch_prep: 14 ranges r01-r14 (3.2 GB), Sonnet watchers r01-r04 started,
  r05-r14 next (4 at a time); notes host/film/watch/rNN.md.
- WATCH RESULTS (r01-r12 back, r13/r14 running; notes host/film/watch/rNN.md; 3 watchers sent back once for skipped move sheets / listening:
  r03 10 moves, r01 1, r04 3 -> later briefs say "EVERY move sheet, opened X of Y"). MUST faults (main chat confirmed each on frames):
  1) r07 ~571.9-574.4 film = p4 `sliver` 157.92-160.39 (p4_seriesF.js sfSliverView, mv a [1.35,900,430] b [1.45,960,545]): left half
     empty, the $183B tag cut by the top edge, the sliver lands ON the bottom frame edge, tiny. Fix: reframe (less zoom / camera lower-left)
     so tag (with string) + floor + sliver sit inside the frame with room; sliver bigger. Look to keep: the snap on "less", <1% tag.
  2) r08 ~658.5-675 film = p5 pledge_down / roadmap / realistic / quote_kaplan / new_frame (p5 part times ~29.3-47.6): the spot where the
     pledge hung is a flat pale-mint rectangle, no edge, reads as a hole/render gap. Fix: a faded-wallpaper patch WITH an outline/shadow +
     a nail (reads "something hung here"), same place in every view of that wall; new_frame drops the new pledge onto it.
  3) r10 ~847.0-848.3 film = p5 cheque_h 216.665-219.245 (part 4.24..): cheque slides off at ~217.9 and the desk is empty ~1.3 s under
     "a giant new round values Anthropic at". Fix: the cheque stays (settles, then a small push/press) until the cut at 219.245.
  4) FILM SOUND (main chat, all joins): 5 of 6 joins have ~1.5-2.4 s near-silence (-40..-98 dB RMS; p4->p5 digital silence) = each part's
     2.4 s tail (host still on his clue page) + mix.py's 3 s music fade-out / 1.5 s fade-in. Breaks "keep the bed" (no-music-cut rule).
     Not fixed yet: needs an owner call (carry the bed across the join vs a short designed breath with a soft bed).
  Main look false alarm: counter "$183000" was the comma tucked under the 3 at sheet size; crop at 3x shows "3,000": fine.
  MINOR polish (many, in rNN.md): hits on words (p3/p4/p5 several), hot vox/coin/dial sfx, near-empty first frames of cheque views,
  host head over clue rows (clue pages 2 & 4), r09 contract_clean pen slides away (reads as pushed off: ok).
- ALL 14 WATCHERS BACK (r13/r14: no MUST; ending reads + sounds like an ending). WATCH COST (helper_tokens.py, chat 68e51ffb): 14 Sonnet
  watchers 26.9M in (1.2-2.5M each, peaks 125-156K, 37-56 images each) = 22.2K/s of film vs Part 6's 17.6K/s: NOT cheaper (+26%).
  Why: 85 s ranges still give ~45 images each (dense move/cut sheets), and each watcher re-reads its ~130K context every step. Quality:
  watchers found 3 MUST + ~50 MINOR; 3 of 14 skipped required sheets in round 1 and had to be sent back. Main look caught the join
  silences (no single watcher saw all joins). Main chat 68e51ffb: 89 steps, peak 234K (past 150K: the watcher reports alone are ~40K), 14.7M.
- FIXERS RUNNING (Sonnet scene-fix, started from the notes files above): p4 sliver (host/p4/packs/p4_seriesF.notes.md), p5 cheque_h
  (host/p5/packs/p5_seriesH.notes.md), p5 pledge patch (host/p5/packs/p5_rsp.notes.md). Packs built for those 3 blocks.
- p5 cheque_h fixer DONE (blockcheck --views cheque_h 0 rows): cheque stays to the cut (settle, rock, 3% push-in); lift cues whoosh-fast +
  paper-flick removed (the remix must pick that up). Main-chat crop at 218.8 + its sheet still TO DO. Other 2 fixers still running.
- p4 sliver fixer DONE (--views sliver 0 rows): camera a [1.12,990,500] b [1.18,1000,520], tag SF_ST [800,20], floor 800 (~180 px
  band), sliver 1.8x; timings unchanged. Main-chat sheet + crops (tag top, landing, empty left?) still TO DO. p5 pledge fixer DONE (blockcheck 0 rows on
  pledge_wall/pledge_down/roadmap/realistic/quote_kaplan/new_frame): only rpPatch changed (hatched pale fill, dust outline, shadow lines,
  nail + streak), RP_PBOX [1162,238,296,394] (was wider than the old frame); new pledge covers it. Main-chat crops TO DO (nail in
  quote_kaplan not seen close up by the fixer). ALL 3 FIXERS DONE -> start NEXT below with the main-chat crops.
- OWNER DECISION (2 Dec, "music carry on"): the music bed CARRIES ON under every join between parts (no fade-out/fade-in dip, no
  near-silence at a join). Build it: mix.py per-part fades must not reach the joins (e.g. a --no-fade-in/--no-fade-out option used for
  inner joins, with each part's @offset chosen so the bed is continuous, or join_parts.py laying one continuous film-length bed under
  the joined voice+sfx stems); where two parts use different tracks, a ~1-2 s crossfade at the join. Then measure all 6 joins again
  (0.25 s RMS +-4 s: no window under ~-30 dB) and have the join watchers listen.
- NEXT (new chat): when each fixer reports, the main chat crops every fixed spot itself (lesson: fixers' 0-row checks missed faults twice)
  + looks at the blockcheck sheets -> `render.py <pN.html> --range A B --pages 2` (turn.sh, background) for p4 sliver 157.92-160.39 and
  p5 pledge views ~29.3-47.9 + cheque_h 216.665-219.245 -> remix p4/p5 with their own music args (p4: see host/p4/CONTINUITY.md; p5:
  `--music bc4-c3-loop1:-15@50` + `--design sound/moments_p5.json`) -> frame count + remux -map -> rejoin (join_parts.py) -> watch_prep
  `--only` the 3 affected ranges (r07, r08, r10) -> one Sonnet watcher each confirms "gone" -> D) owner report. ASK THE OWNER: join
  silences (carry the music bed across part joins in join_parts/mix vs keep a short breath with a soft bed). helper_tokens.py on
  68e51ffb + the new chat; then write the final numbers here.

- 4th chat (2 Dec, chat bcf4d104): 1) MAIN LOOK at the 3 fixes (fresh blockcheck, 0 rows each + crops): cheque_h OK (stays to the cut,
  218.8 crop clean); pledge patch OK (hatched + outline + nail/wire streak in quote_kaplan; roadmap's patch top sits under the counter);
  sliver: reframe OK (tag inside, sliver lands on the floor) BUT after the snap the tag's top edge, hole top and string tie were clipped
  away (string hung loose) - cause: sfCrack's clip closed with a slanted line from (-80s,-10s) to the crack top. Fixed here (p4_seriesF.js:
  the cut runs straight up from the crack; crack ink starts at the shoulder y=20s); recheck 0 rows + crops OK.
  2) --range renders done: p4 157.92-160.39 (6452 fr), p5 29.3-47.9 + 216.665-219.245 (7198 fr).
  3) MUSIC ACROSS JOINS built: kit_b/mix.py --no-fade-in / --no-fade-out / --music-in NAME@POS [--xf-in S] / --music-out NAME@POS
  [--xf-out S] (equal-power crossfade with the neighbour's track, levelled like the own bed; off unless named: old args remix
  BIT-IDENTICAL for all 7 parts, p5 differs only 217.6-219.0 = cheque lift cues removed). Part 4's bed = bc4-c3-loop2:-15 (found by
  signal match; now @6). Per-part args (all --audio-only, --design sound/moments[_pN].json):
  p1 --music bc4-c3-loop1:-15 --music-out bc4-c3@44.6 | p2 --music bc4-c3:-15@44.6 --no-fade-in --no-fade-out |
  p3 --music bc4-c4:-15 --music-in bc4-c3@143.4 --music-out bc4-c3-loop2@6 --xf-out 6 | p4 --music bc4-c3-loop2:-15@6 --no-fade-in
  --music-out bc4-c3-loop1@50 | p5 --music bc4-c3-loop1:-15@50 --no-fade-in --music-out bc4-c3-loop2@120 --xf-out 6.5 |
  p6 --music bc4-c3-loop2:-15@120 --no-fade-in --music-out bc4-c3-loop2@127.5 | p7 --music bc4-c3-loop2:-15@127.5 --no-fade-in.
  (c4 and loop1 fade out by themselves over their last ~6 s, hence the 6 s crossfades at 3->4 and 5->6.) All -14.1/-14.2 LUFS, beds
  OK, moments PASS except p3 rent_coin FAIL (punch 4.3: SAME on the unchanged old mix = pre-existing, not touched). Backups of the old
  mixes: scratchpad only. Part mp4s remuxed -map (frames = video_only for all 7). 4) Rejoined: 36388 frames; seams_sheet all 6 carry
  on. Joins 0.25 s RMS +-4 s: worst -31.9 / -30.9 / -30.8 / -30.2 / -27.9 / -26.7 dB (were -54.9 / -39.8 / -97.6 / -43.4 / -68.0 /
  -33.3); the few windows just under -30 are the bed alone at its normal pause level (mid-part pauses measure the same).
  5) watch_prep --only 2 4 5 7 8 10 11 14 (round-1 notes kept in watch/round1/); 8 Sonnet re-watchers (briefs: brief_common + per-range
  checks), r07/r08/r10/r02 first, then r04/r05/r11/r14.
  RE-WATCH RESULTS (rNN.md; all opened every sheet/cuts/move sheet): r07 sliver GONE (MINOR: left still emptyish, sliver thin);
  r08 pledge patch GONE (MINOR: patch edge crisp, nail under counter in roadmap/realistic); r10 cheque GONE; joins r02/r04/r05/r11:
  no silence, no clash, bed present. BUT r08 found a 14 ms exact-zero gap + DC step at 629.02: cause = every part's mix.wav was
  32-800 samples off its picture (voice END vs frames/30), join_parts zero-padded/trimmed; harmless while the bed faded, a tick now.
  FIX: mix.py --to-picture (mix = exactly the picture's frames; opt-in) + join_parts.py WARNING when a mix is >1 ms off. Remix of
  all 7 with --to-picture + remux + rejoin started (log scratchpad rejoin2.log; joins.py now also prints exact-zero runs + biggest
  sample step at each join). OPEN OWNER CALL: the ~2.4 s before each join (host on his clue page, no voice) is the bed alone at its
  normal pause level (~-28..-34 dB RMS, ~12-14 dB under speech); r08 + r11 watchers call it still a dip, r02/r05 call it the normal
  pause level. Option: lift the bed +6 dB over each part's last ~2.5 s (mix.py, joined parts only) vs keep it.
  DONE after that: --to-picture remix of all 7 (no length WARNING, frames all match, 36388) + join_parts.py now fades 3 ms each side of
  every inner join (the parts' waveforms never meet: the step at each join was ~0.145 at +1.3 ms, now 0.063-0.080 vs the second's 99th
  pct 0.024-0.077; exact-zero runs 0). Film rejoined; joins min RMS -27.1..-31.7 dB; film -14.1 LUFS, true peak -0.3 dBFS (AAC).
  NEXT: -> watch_prep --only 8 11 14 on the new film -> r14 watcher
  (brief_r14.txt) + a short join re-listen for r08/r11 (and r02/r04/r05 joins by numbers) -> owner report. Token numbers still TO DO:
  helper_tokens.py on 68e51ffb + bcf4d104. MINORs new this round: r02 ~84.5 strategy view starts near-empty; r04 ~301.37 truck cut
  identical frame both sides, ~332.3 boardroom chair squeezed to a sliver for a moment.
  TOKENS (helper_tokens.py): chat 68e51ffb main 14.7M + 14 watchers 26.9M (22.2K/s). Chat bcf4d104 (so far): main 85 steps, peak 240K,
  14.8M; 7 re-watchers 11.3M (1.2-1.8M each, peaks 128-147K, 40-56 images) = ~18K/s for ~627 s watched. r14 not yet run.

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
2. Part 7 + film join + film watch: IN PROGRESS, see "2 Dec: Part 7" above.
   TOKEN TRIAL (owner, 1 Dec: "Yes, build them"; tools built in the token-review-2 chat): Part 7's packs are the new CORE pack
   (`scene_pack.py`, ~15-18K tokens vs 35-40K; `--full` = the old pack), helpers fetch code with `kit_b/kitdoc.py`, blockcheck rows
   print still / crop / where, fixers may recheck `--views` (the clean round is whole), main chats hand off at ~150K (CLAUDE.md).
   Measure Part 7's first block (draw + fixers: steps / peak / total, as in the Part 6 lines above) against Part 6's per block
   (draw 1.8-5.3M, fixers 0.6-8.4M, ~5.6-9M a block) and the main-chat look's findings. If a core-pack helper comes back weaker,
   rerun that block with `--full` and note it here. Measure with `python3 _shared/toolkit/helper_tokens.py` (that chat's helpers + main thread).
- If a note changes Part 5's last frame, Part 6's OPEN_OLD must follow.
- Kit follow-up (not done, needs the 13-min frame_hash look test): contactCheck counts GPU anti-alias side effects (Part 4 workaround in p4.js;
  Part 5 holes row above); move a fix into kit_b/checks.js.
