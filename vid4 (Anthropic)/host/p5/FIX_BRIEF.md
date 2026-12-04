# Part 5 preview fixes (1 Dec): brief for a fix helper (one block file each)

Two viewers watched Part 5's preview and listed faults. You fix the faults in ONE block file (named in your task), so a viewer
would no longer see them. Run everything from `Animation/` (`/Users/ameliasletgauer/Desktop/ClaudeFiles/Animation`).

## Read first (only these)
- `2D/Billion Counter/vid4 (Anthropic)/host/p5/BRIEF.md` sections "What the owner asks of every shot", "Rules for your file",
  "How to check", "Keep your context small" (use `python3 _shared/toolkit/section.py FILE "heading"`; never cat whole files).
- Your block's row in `host/p5/CONTINUITY.md` (`grep -n "YOUR BLOCK NAME" CONTINUITY.md | cut -c1-2500`).
- Your faults: the lines in your task (taken from `host/p5/out/watch_0-121.md` / `watch_120-end.md`). Round 2 (final watch, `final_watch_0-121.md` / `final_watch_120-end.md`):
  from ~102 s on, the current page is **0.4 s later** than the final-watch times (a pause was lengthened after the watch).
- Your block file, by section/function (grep for the view ids), not whole.

## Rules
- Branch fix/2d-step2-cleanup. Never switch branches, stash, reset or commit. Other sessions share this folder.
- Edit ONLY your block file. Never p5.js, part.json, timeline.js, the kit (`kit_b/`), other blocks, CONTINUITY.md's other rows.
  If a fix needs a change outside your file, stop and say exactly what in your hand-back.
- Never move a designed sound moment's contact time or its sound event (the hits listed in the CONTINUITY timing note: pen down,
  POLICY binder, SUPPLY CHAIN RISK, BLOCKED, UNLAWFUL, padlock, $965B, line B breaks, $380B flip, red lines, UNDER REVIEW,
  pledge stamp). Views' start/end times come from the timeline: never change them.
- Every visible action keeps a sound (the stillness check counts sound events: no gap over 1.8 s inside a view).
- Heavy jobs take turns so the Mac doesn't overheat: every headless-browser job (stills, precheck) goes through
  `bash _shared/toolkit/turn.sh <command>` with `--pages 2`. Light node checks (`node chk.js` in host/p5) don't need it.
- Spend nothing. No new paid art or sounds.
- If a fault looks wrong to you (the viewer misread it), find exactly what is on screen (a crop) before deciding; say so in the
  hand-back with the crop's finding. Never leave a fault silently.

## Check (all of it)
1. `node chk.js` in host/p5: 0 failed.
2. Stills of every fixed spot, before and after the fix moment: `bash _shared/toolkit/turn.sh .venv/bin/python
   "2D/Billion Counter/kit_b/render.py" "2D/Billion Counter/vid4 (Anthropic)/host/p5/p5.html" --stills t1 t2 ... --pages 2`
   (files land in host/p5/out/still_<t>.png; other helpers write there too: use your own times only). Look with
   `.venv/bin/python _shared/toolkit/look.py sheet OUT.jpg imgs... --cols 3` for layout and `look.py crop` for pixel detail
   (contact, edges, text touching). Scratch files go in
   `/private/tmp/claude-502/-Users-ameliasletgauer-Desktop-ClaudeFiles-Animation/fe998bd9-8d4a-453e-9c96-7bae66eaa8ab/scratchpad/<your block>/`.
3. Look at your fix as a viewer: is it clearly better, nothing new broken (covered faces, floating hands, text on the counter or the
   frame edge, empty frames)?
The main chat runs the full precheck after all helpers finish.

## Hand back (under 20 lines)
Per fault: fixed how (one line) / or why not. Files changed. Anything outside your file the main chat must do. Then add one line
to your block's CONTINUITY row starting `**Preview fixes (1 Dec):**` (a targeted edit of your row only, never rewrite the file).
