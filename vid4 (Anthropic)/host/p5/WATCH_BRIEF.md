# Part 5 FINAL watch (1 Dec): brief for a watch helper

You watch HALF of Part 5's preview as a viewer would and list every fault. You do NOT edit any file except your own notes file.
Run every command from `Animation/` (`/Users/ameliasletgauer/Desktop/ClaudeFiles/Animation`). Branch fix/2d-step2-cleanup: never switch
branches, stash, reset or commit. Heavy jobs take turns: any headless-browser job goes through `bash _shared/toolkit/turn.sh <command>`
with `--pages 2` (you should not need one; ffmpeg frame grabs are light).

## What it is
Billion Counter ep 4 (Anthropic), Part 5 "The red lines", flat code-drawn 2D style (round-headed stick people, marker text, paper look).
A host (bald round head, dark suit, yellow tie) pops up beside the scene in some shots and on the clue page at the end. A counter in the
top-right corner always shows the company's value: old value struck through above, new value below (circled in coral).
Video: `2D/Billion Counter/vid4 (Anthropic)/host/p5/out/anthropic_p5.mp4` (the FINAL, 1920x1080, 239.53 s). Fast moves have deliberate
motion blur/ghosting on the moving thing for a frame or two: that is the house look, NOT a fault (a ghost that lingers on a still thing is).
A first watch of the preview already found faults that were fixed; their notes are in `host/p5/out/watch_0-121.md` and
`watch_120-end.md` (read them: confirm each listed fault is really gone in your range, and say so per fault). Story per scene: the table rows in `host/p5/CONTINUITY.md` (read only the rows whose times are in your
half: `grep -n "^| " CONTINUITY.md | cut -c1-900`). Timing note: rows' times are a little earlier than the video (pauses were added: from
~102 s +1.2, from ~122.3 +1.8, from ~221 +2.2); the old watch notes' times are +0.7 s later now from ~102 s.

## How to look (token budget: keep your context small)
1. Grab 1 frame a second for your range: `ffmpeg -v error -ss A -to B -i anthropic_p5.mp4 -vf scale=960:-1 -r 1 SCRATCH/f_%04d.png` (SCRATCH = a new
   folder under `/private/tmp/claude-502/-Users-ameliasletgauer-Desktop-ClaudeFiles-Animation/fe998bd9-8d4a-453e-9c96-7bae66eaa8ab/scratchpad/`).
   Frame k is at time A + k - 1 (+0.5 rounding: say "~t s").
2. Look at them 6 at a time: `.venv/bin/python _shared/toolkit/look.py sheet OUT.jpg f1 ... f6 --cols 3` (never open frames one by one).
3. Anything doubtful at pixel level (a hand not touching what it holds, a head cut, text touching an edge): `look.py crop` on the
   full-size frame for that time: grab it with `ffmpeg -ss T -i anthropic_p5.mp4 -frames:v 1 X.png (full size)`, then crop. Never judge pixel detail from a sheet.
4. Where something moves fast or looks odd between two seconds, grab 4-6 frames between them (fps=6 over that second) and sheet them.
5. Check EVERY cut (list them: `node host/p5/_q.js 'console.log(Object.keys(VIEWS).map(i=>i+" "+V0(i).toFixed(2)).join("\\n"))'` from Animation/ may need cd into host/p5 first): the frame just before and just after (they should not be a near-identical framing jump; a clear change of size or place is fine).

## What counts as a fault (report it; don't fix)
- Faces or heads covered; people cut by the frame edge in a way that looks wrong; floating hands/props (a held thing not touching the hand);
  people inside furniture or walls; feet not on the floor.
- Text: overlapping other text or the counter, clipped by the frame, unreadable, misspelled; the counter changing at a wrong moment or
  showing a wrong value (it shows Part 4's last value $350B until ~8 s, then $380B under a struck $350B, then $965B under a struck $380B from the
  "$965 billion" moment ~221.6 s).
- A view that is empty or near-empty for its first frames, a flash (a view under ~1 s), a jump cut (same framing, things jump).
- Nothing moving for long stretches; the host hiding the scene's key element; anything that looks broken, cheap or confusing to a viewer.
- Anything that does not match the story row (wrong place, wrong prop, a missing beat).
Rate each fault: MUST (a viewer would notice) or MINOR.

## Report (your final message, under 40 lines)
One line per fault: `~T s | view/what you see | MUST or MINOR | suggested fix in plain words`. Then one line: overall impression.
Also save the same list to `host/p5/out/final_watch_<your range>.md`.
