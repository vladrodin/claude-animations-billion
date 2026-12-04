# Part 6 fixes (1 Dec): brief for a fix helper (one block file each)

Two viewers watched Part 6 and listed faults. You fix the faults in ONE block file (named in your task), so a viewer would no longer see them.
Run everything from `Animation/` (`/Users/ameliasletgauer/Desktop/ClaudeFiles/Animation`).

## Read first (only these)
- Your pack `2D/Billion Counter/vid4 (Anthropic)/host/p6/packs/<block>.md` (the brief, rules, your row as it was planned, timings, API). Your row
  as BUILT: `grep -n "^| <letter> " "2D/Billion Counter/vid4 (Anthropic)/host/p6/CONTINUITY.md" | cut -c1-4000`.
- Your faults: the lines in your task (from the watch notes in `host/p6/out/`).
- Your block file, by function (grep for the view ids), not whole.

## Rules
- Branch fix/2d-step2-cleanup. Never switch branches, stash, reset or commit. Other helpers share this folder.
- Edit ONLY your block file and your CONTINUITY row. Never p6.js, part.json, timeline.js, the kit (`kit_b/`), other blocks.
  If a fix needs a change outside your file, stop and say exactly what in your hand-back.
- Never move a designed sound moment's contact time or its sound event (the BIG BEATs named in the rows) unless your task says so.
  Views' start/end times come from the timeline: never change them.
- Every visible action keeps a sound (no gap over 1.8 s inside a view). Spend nothing.
- If a fault looks wrong to you (the viewer misread it), find exactly what is on screen (a crop) before deciding; say so in the hand-back with the
  crop's finding. Never leave a fault silently.

## Check (all of it, one command per round)
NEVER wrap blockcheck in `turn.sh`: it takes the heavy-job lock itself; an outer wrap deadlocks (1 Dec, two fixers stuck).
`python3 "2D/Billion Counter/kit_b/blockcheck.py" "2D/Billion Counter/vid4 (Anthropic)/host/p6" p6_<block>.js [--views v1 v2] [--at t1 t2 ...]`
(chk + precheck rows for your views + stills + sheets): 0 rows for your views, no SHORT/CUT. Then LOOK at every fixed spot as a viewer: sheets for
layout, `look.py crop` for contact / edges / text. Is it clearly better, nothing new broken?

## Hand back (under 20 lines)
Per fault: fixed how (one line) / or why not. Files changed. Anything outside your file the main chat must do. Then add one line to your block's
CONTINUITY row starting `**Fixes (1 Dec):**` (a targeted edit of your row only, never rewrite the file).
