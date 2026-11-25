# Billion Counter: handoff (26 Nov 2026, from the new-look session)

## Done (owner-approved)
- **Look:** style B, Marker Sketchbook, host-led. Look test: `channel/look_test_b/` (`lt.js`, `render_lt.py`, `mix_lt.py`; video `out/look_test_b.mp4`). Host and cast rig: `channel/look_v2/host.js`, `host_styles.js`, `host_scenes.js`. Committed in `dec0ef9`.
- **Channel rules:** `CHANNEL.md` (look, host, counter, voice, captions, owner decisions of 25–26 Nov).
- **Script format + pipeline:** `PIPELINE_HOST.md`.
  - §3: new script lines `@host / @act / @mark / @counter / @gag / @turn`.
  - §4: host checks H1–H6.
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
1. **vid4 script, host format:** rewrite `vid4 (Anthropic)/script.txt` from v1.2 into the §3 format with the puzzle shape.
   - Plant the running joke in the first 60 s.
   - Run all the existing checks (`check_script.py`, `check_voice.py`, `check_repeats.py`, `check_thread.py`, the lore checker, the line editor).
   - Then the script gate on `notes_view.py`.
2. **Channel kit `kit_b/`:** move the look-test code into a shared kit, covering:
   - page, rig, marker painter;
   - the marker graphics kit from §5;
   - the ledger counter;
   - page slide and turn;
   - camera, blur, events, render and mix.

   Then write `check_host.py` (H1–H7) and teach `scriptfmt.py` the new `@` lines. Every kit change must keep the look test identical: re-render it and compare frames.
