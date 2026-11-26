# Billion Counter: handoff (26 Nov 2026, from the new-look session)

## Done (owner-approved)
- **Look:** style B, Marker Sketchbook, host-led. Look test: `channel/look_test_b/` (`lt.js` on the kit since 26 Nov; video `out/look_test_b.mp4`). Host and cast rig: `channel/look_v2/host.js`, `host_styles.js`, `host_scenes.js`. Committed in `dec0ef9`.
- **Channel rules:** `CHANNEL.md` (look, host, counter, voice, captions, owner decisions of 25–26 Nov).
- **Script format + pipeline:** `PIPELINE_HOST.md`.
  - §3: new script lines `@host / @act / @mark / @counter / @gag / @turn`.
  - §4: host checks H0–H8 (H7 in §11).
  - §7: stages.
  - §9: owner decisions.
  - §11: 10 measured story shapes plus check H7.
- **Research:** `_research/story_shapes_A_history_hosts.md`, `_B_company_channels.md`, `_C_explainers.md`.
- **Review page:** https://claude.ai/artifact/PzfCDhskEL3YaXgSuMCsf2

## Owner decisions to keep
- Places are drawn in code, like the look test. If an AI image would really help, ask first with the prompt and the gem cost.
- Length is 14–16 min at about 160 wpm.
- Only the host speaks.
- "Today" is fine in the host's own talk; story events keep their dates.
- The host reacts to the counter visibly, never with a narrated metaphor.
- The final voice is decided later; use Kokoro `am_puck` 1.05 for now.
- The sign-off is said only at the very end of the video. The wording is still to pick.
- Every episode uses one of the 10 story shapes and differs from each of the last 3 episodes in shape, opening and ending, with a new running joke each time (protection against YouTube's inauthentic-content rule).
- **vid4 (Anthropic) is redone as shape 6, "The puzzle":** a company started to make AI safer became one of the fastest-growing AI companies — how? Each chapter is one clue, and the answer comes back to the opening image. Use the approved v1.2 facts and beats (`vid4 (Anthropic)/script.txt`, `facts.json`, `SOURCES.md`). It must not copy Crayon Capital's Anthropic video (Oct 2026, 1.3M views: childhood scenes, a future-valuation opening, an open-question ending).

## Open
- The sign-off wording.
- The final voice.
- Not yet measured: the host's screen share, the 20 s face limit, and the counter paths (they're our own design).

## Next steps (one stage per session)
1. **vid4 script, host format: v2.1 APPROVED by the owner 26 Nov, committed `13e1998`** (next for vid4: the sketch/animatic stage in the host format; still open: sign-off wording, title, F38 date fix, the 28 Aug retaliation ruling; v2.1 answers the owner's feel-and-cause note, rule H8; notes page https://claude.ai/artifact/UEsSXMSVepfCJBL6gFC7ug; details and open questions in `vid4 (Anthropic)/STATUS.md`). Commit after the owner approves. Was: rewrite `vid4 (Anthropic)/script.txt` from v1.2 into the §3 format with the puzzle shape.
   - Plant the running joke in the first 60 s.
   - Run all the existing checks (`check_script.py`, `check_voice.py`, `check_repeats.py`, `check_thread.py`, the lore checker, the line editor).
   - Then the script gate on `notes_view.py`.
2. **Channel kit `kit_b/`: everything built so far, grouped (26 Nov, sessions 5–7). Owner approved the places + demo and asked to commit the kit (26 Nov).** Usage: `kit_b/README.md`.
   - **Base kit** (session 5): `core.js`, `paper.js`, `rig.js`, `marks.js` (§5 graphics), `ledger.js` (counter + host reactions), `stage.js`, `render.py`, `mix.py`. The look test runs on it: 318/318 frames identical, audio byte-identical.
   - **Script tools** (session 5): `scriptfmt.py` reads the six `@` lines; the checkers read HOST lines; `kit_b/check_host.py` H0–H8 (vid4 v2.1 passes, warnings only).
   - **Places** (session 6): `places.js`, 17 code-drawn places + 81 props, with life (motion, background extras), standing marks, framings (`frameOf`, `INSERTS`, `frameCuts`). Camera kit in `stage.js` (`drawShot`, `MOVE`: push, pull, pan, handheld, low/high, whip, shake, over-the-shoulder). Calm line boil `BOIL_CALM` for every new page.
   - **Host outside the scene** (session 7, owner approved): layouts A corner, B pop-up, C side tap, E walk-on (D table dropped), placed by the shot's focus, `CHECK_COVER()` = 0 rows before showing. Code `host_outside.js`; rules `PIPELINE_HOST.md` §6b.
   - **Pre-render checks** (26 Nov, after the demo needed two full renders): `checks.js` (`contactCheck`: people touching, a background person in front of someone, behind a head or over an insert's focus, a head peeking in at the bottom of the frame; `lineCheck`: a line before its moment, outside its shot, faster than 17 characters a second), `precheck.py` (every check + a stills sheet per shot, ~3 min), `sound_lufs.py` → `sound_lufs.js` (`bedGain`), `mix.py` reports bed levels. Order of work: README end. Trading has `o.traders`.
   - **Latest clips** (on disk only; the repo keeps no video):
     - Places + camera demo, rebuilt 26 Nov: `kit_b/demo/out/places_demo.mp4` (1:57, calm boil, sheet `demo/out/demo_sheet.jpg`). Host outside on 8 of the 17 wides (E/A/B/C, 32% of the runtime), two cast members per place, `precheck.py`: cover, contact and lines all 0 rows; `check_frames.js` 0 failed. Effects + place beds (`bedGain`, −31.7 to −36.1 LUFS in the final, mix report `beds: OK`), no voice, host lines as subtitles.
     - Host outside, approved: `kit_b/tests/host_mix/out/host_mix.mp4` (A/B/C/E mixed). Earlier rounds: `tests/host_over/` (the five options), `tests/host_outside/` (taped board, test 1).
     - Look test: `channel/look_test_b/out/look_test_b.mp4`.
   - **Approved (owner, 26 Nov):** the places' look and the rebuilt demo (host outside, camera kit, pre-render checks).
   - **Open:** beds still differ ~4 dB after `bedGain` (crowd-talking's opening is louder than its average); vid2/vid3 entries in `channel/episodes.json` to confirm; no pen-cap click, lab-hum or street-crowd sound; the host doesn't blink; vid4's notes page to regenerate; archive `channel/look_v2/`?; a place frame renders in ~250 ms (~2 h per 15-min episode).
   - **Next step:** vid4's sketch/animatic stage in the host format (one chapter per session, `CONTINUITY.md` per act).
