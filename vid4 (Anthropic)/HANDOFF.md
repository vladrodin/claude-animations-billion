# HANDOFF: Anthropic (vid4), host-format sketch animatic

Updated 27 Nov 2026 (chat 3: Part 2 APPROVED by the owner and committed). Part 1 approved + committed (John); Part 2 approved + committed (Kai natural).
Branch `fix/2d-step2-cleanup` (never switch branches, stash or reset). Spend nothing without the owner's OK on the exact cost.

## Where it stands
Part 1 (cold open + Act I "Clue 1 · The Rule") is reworked and re-voiced: John (eleven_v4) at +16%, funk take 3, "A worry" cut,
2:17. **APPROVED by the owner 27 Nov** ("Approve Part 1") and committed on fix/2d-step2-cleanup. Next: Part 2 in a NEW chat.

## Owner notes on Part 1 (26 Nov evening): all applied in the rework (approved 27 Nov)
Word cues instead of subtitles, acting kit, more SFX, faster narration, Doug cut, pauses before the padlock/bag. Still open with the owner:
check_host H4 (every episode plants a running gag) FAILS since the Doug cut; Claude suggested skipping it for vid4.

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

## 27 Nov evening: HOST VOICE IS NOW KAI (owner: "use kai")
Fish Audio official voice Kai on **drama-3** (owner: "use the audio drama"), directions `voice_direction_drama.json`.
**Later 27 Nov the owner found that version "more AI and robotic"** (temp 0.5, top_p 0.6, Fish speed 1.3, post_tempo 1.17; kept in
`build/eleven/kai_steady_v1/`). Owner picked the UNTOUCHED drama-3 take (Fish's normal settings) at **+25%** (`post_tempo` 1.25;
+46% was too fast). `voices_kai.json` now has no fish_params. `host/voice_kai/` rebuilt from those takes (no new spend for the takes):
38 lines, word check 0 failed, voice_edges 0 failed, every line transcribed vs script; retakes a1_leave_3 ("Amode") and a2_google_2
(added "dollars"), 5 lines levelled to John's balance (`host/voice_kai/RETAKES.json`). Kai is now slower than John:
Part 1 preview 2:40 (John 2:17), Part 2 1:18 (was 1:05), all voice 223.8 s (was 185.9). **Part 2 is now on this natural Kai
(chat 3, 27 Nov evening: re-copied, re-timed, rendered; see the Part 2 section).** Free-model version kept in `host/voice_kai_free/` (`voices_kai_free.json`). Spent $0.12 of Fish API credit. Part 2 swapped into `host/voice/` 27 Nov (chat 3, see the Part 2 section);
Part 1 not yet. Swap = copy voice_kai wavs over host/voice, `make_voice.py --skip-tts --only <shots>`, `build_timeline.py p1/p2`,
re-check word-timed actions (p1_open opWd, p1_exchange X_WARP), chk + precheck, sound-only mix. Previews: `host/voice_audition/fish/kai_parts/`.

## Part 2 (Act II "Clue 2 · The Brake"): built 27 Nov (chat 3); round 3 = KAI NATURAL voice + levelled sound; **APPROVED by the owner 27 Nov** ("Approve Part 2"), committed
- Files: `host/p2/` = `p2.html`, `p2.js` (shared cast/props/hooks) + blocks `p2_brake` / `p2_window` / `p2_exchange` / `p2_google` / `p2_clue`
  (5 Opus helpers, brief `host/p2/BRIEF.md`, real end states + decisions in `host/p2/CONTINUITY.md`), `part.json`, `timeline.js`, `chk.js`, `_q.js`.
  Sound: `sound/moments_p2.json` (5 moments). Output: `host/p2/out/anthropic_p2.mp4` + `mix_report.json`.
- **Round 3 (27 Nov evening): Kai NATURAL** (owner: steady Kai "more AI and robotic"). 11 a2_* wavs copied from `host/voice_kai/` (bytes
  identical; make_voice --skip-tts left them untouched), voice_edges 11 / 0 failed, timeline END 77.81 (was 64.85), same 23 views. All 59 word
  lookups land on the same words. Fixes for the new pace (CONTINUITY.md note): screens_red pan d 70 / y 416, tape strips wait for the view,
  BANKRUPT staple waits out Kai's breath after "bankruptcy." (47.43), GOOGLE at the cut + 0.1, Daniela's slump ends before her turn, host
  `pointup` deadpan on "head start" (2 s still hold), yank "no." + 0.4 (the word rings 0.24 s past its whisper end). chk 0 failed, precheck 0
  rows, frame_hash 318/0 (no kit change since). ONE full render (77.8 s, 2334 frames, ~4 min) + mix: moments brake 9.1 / pistol 12.2 /
  staple 13.6 / ding 5.6 / bag 6.7 punch, all PASS; loudness of each hit within 0.5 dB of round 2; -14.10 LUFS / -2.02 dBTP; beds OK. Final
  file: no blank frames, frame jumps only at cuts, 23 mid-view frames looked at, whisper medium.en hears every script word. Old cuts:
  `out/round1_anthropic_p2.mp4` (John-era levels), `out/round2_kai_steady/` (steady Kai + levelled sound); steady-Kai voice in
  `host/voice/kai_steady_p2/`.
- Rounds 1-2 (superseded): round 1 = steady Kai, 64.85 s (Kai's pace un-folded the script's `tests` and `dark_floor` views); John's Part 2
  kept in `host/voice/john_p2/`. Designed hits always sit in narration pauses (owner pattern); music `--music bc4-c3:-15@65.4` (take 3 from
  65.4 s, owner "later section"). `build_timeline.py`: part.json `open_turn` (a part opens with a page turn from the previous part's last page).
  Part 1 stays John until the owner asks.
- **Round 2 (owner: "normalize the sounds ... the typing is a bit too loud and long ... the money bag drop is too loud too"):** the "typing"
  = the office BED's key clicks. p2.js `P2_BED_AT -41` + `P2_BED` office `{ at: -40, lp: 1800 }` (clicks standing out 3.2/s -> 1.3/s);
  moments_p2.json bag_lands +5/dip -8 -> -4/-5 (-4.5 dB), pistol_bang 0/-6 -> -6/-4. **Part 1 has the same office bed, louder (-32.6 LUFS,
  71 s, no low-pass)**: ask the owner whether to level it too.
- Kit (committed with Part 2): `mix.py --music name[:dB][@s]` (start offset); `mix.py` beds take an optional 5th field `{lp: Hz}`
  (Part 1 audio checked bit-identical with old/new mix.py; frame_hash 318 / 0 differ, events same); `places.js` office `steam: false`.
- Open (owner 27 Nov: "not now"): every office scene restarts `office-ambience` (one 42 s file) from 0 s (Part 2 plays its first 9 s three
  times; the office is in all 6 acts) -> fix later with a bed start offset (continue where the last stretch stopped). Music: one 150 s
  track (bc4-c3) so far; Part 2 replays a stretch Part 1 used -> offer per-part takes (a1/a2/b1/b2/c1/c2, c3 loops) when Part 3 starts.
- Wish list: kit `swipeLabel` "~" (Marker Felt draws it as a tick; p2.js `approxWrite`/`approxCue` draw a tilde), a running pose, a held-mug
  helper. Known: the ANTHROPIC wall text sits under the counter's corner in the day office (CHECK_LAYOUT passes: the counter is an overlay).

## Exact next step
1. Part 2 is approved and committed (`host/p2/out/anthropic_p2.mp4`, 1:18, Kai natural). Later notes on it: sound as remixes (`render.py --sound-only` +
   `mix.py`), picture with `render.py --range A B`; no new full render.
2. Part 1 → Kai: only when the owner asks (the parent chat raises it): copy voice_kai a1/open/title wavs, `make_voice.py --skip-tts --only`,
   `build_timeline.py p1`, re-check word-timed actions (p1_open opWd, p1_exchange X_WARP), chk + precheck, sound-only mix, then one render.
3. Part 3 (Act III) in a NEW chat from `host/p2/CONTINUITY.md`'s end states and `host/p2/BRIEF.md`'s rules.
