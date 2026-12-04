# Part 6 watch (1 Dec): brief for a watch helper

You watch HALF of Part 6's video (preview or final: named in your task) as a viewer would and list every fault. You do NOT edit any file
except your own notes file. Run every command from `Animation/` (`/Users/ameliasletgauer/Desktop/ClaudeFiles/Animation`). Branch
fix/2d-step2-cleanup: never switch branches, stash, reset or commit. Heavy jobs take turns: any headless-browser job goes through
`bash _shared/toolkit/turn.sh <command>` with `--pages 2` (you should not need one; ffmpeg frame grabs are light).

## What it is
Billion Counter ep 4 (Anthropic), Part 6 "The answer" (Act VI: the filing, the switch-off, the breakout, the Pentagon, the books, the votes, the
stock-market debut, the protest, the slide, FTX, the answer on the clue page, the brake's ticker). Flat code-drawn 2D style (round-headed stick
people, marker text, paper look). A host (bald round head, dark suit, yellow tie) pops up beside the scene in some shots and is on his clue page /
host page at the end. A counter in the top-right corner always shows the company's value: old value struck through above, new value below
(circled in coral). Fast moves have deliberate motion blur/ghosting on the moving thing for a frame or two: that is the house look, NOT a fault
(a ghost that lingers on a still thing is).
Video: named in your task (`host/p6/out/...mp4`, 1920x1080). Story per scene: the table rows in `host/p6/CONTINUITY.md` (read only the rows whose
times are in your half: `grep -n "^| [A-N] " host/p6/CONTINUITY.md | cut -c1-1200`). If your task names earlier watch notes, confirm each listed
fault is really gone in your range, and say so per fault.

## How to look (token budget: keep your context small)
1. Grab 1 frame a second for your range: `ffmpeg -v error -ss A -to B -i VIDEO -vf scale=960:-1 -r 1 SCRATCH/f_%04d.png` (SCRATCH = a new folder
   under `/private/tmp/claude-502/-Users-ameliasletgauer--claude-spares-spare-RnGiuM/ce99c1f9-9dfb-4308-9f71-5e970f816b87/scratchpad/`).
   Frame k is at time A + k - 1 (+0.5 rounding: say "~t s").
2. Look at them 6 at a time: `.venv/bin/python _shared/toolkit/look.py sheet OUT.jpg f1 ... f6 --cols 3` (never open frames one by one).
3. Anything doubtful at pixel level (a hand not touching what it holds, a head cut, text touching an edge): `look.py crop` on the full-size frame
   for that time (`ffmpeg -ss T -i VIDEO -frames:v 1 X.png`), then crop. Never judge pixel detail from a sheet.
4. Where something moves fast or looks odd between two seconds, grab 4-6 frames between them (fps=6 over that second) and sheet them.
5. Check EVERY cut in your range (`cd "2D/Billion Counter/vid4 (Anthropic)/host/p6" && node _q.js 'console.log(SHOTS.map(s=>s[0]+" "+s[1].toFixed(2)).join("\n"))'`):
   the frame just before and just after (no near-identical framing jump; a clear change of size or place is fine).
6. Listen too for your range: the sound must match what is seen (a sound on every visible action, none without one; big hits land in pauses,
   not on the narrator's words). Extract the audio of a spot with ffmpeg if needed; say what you hear in plain words.

## What counts as a fault (report it; don't fix)
- Faces or heads covered; people cut by the frame edge in a way that looks wrong; floating hands/props (a held thing not touching the hand);
  people inside furniture or walls; feet not on the floor.
- Text: overlapping other text or the counter, clipped by the frame, unreadable, misspelled, not the source's words on a quote card; a logo or
  real masthead; the counter changing at a wrong moment or showing a wrong value (it opens on $965B circled under a struck $380B; $2,010,000,000,000
  on "about two trillion" ~216 s with a taped paper strip; $1,800,000,000,000 on "one point eight" ~245 s (+0.3 s after 138 s since the 1 Dec sound pass); $1,500,000,000,000 on "one point five trillion" ~264 s).
- A view that is empty or near-empty for its first frames, a flash (a view under ~1 s), a jump cut (same framing, things jump).
- Nothing moving for long stretches; the host hiding the scene's key element; anything that looks broken, cheap or confusing to a viewer.
- Anything that does not match the story row (wrong place, wrong prop, a missing beat).
Rate each fault: MUST (a viewer would notice) or MINOR.

## Report (your final message, under 40 lines)
One line per fault: `~T s | view/what you see | MUST or MINOR | suggested fix in plain words`. Then one line: overall impression.
Also save the same list to the notes file your task names (`host/p6/out/<watch>_<range>.md`).
