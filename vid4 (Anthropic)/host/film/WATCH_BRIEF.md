# Whole-film watch (2 Dec): brief for a watch helper (one ~85 s range each)

Copied from `host/p6/WATCH_BRIEF.md` (Part 6's watch, 1 Dec). Changes, owner task 2 Dec ("cheaper, quality kept"): one Sonnet watcher per
~85 s range of the joined film (ranges overlap ~3 s); everything you look at is READY (made by `_shared/toolkit/watch_prep.py`, 0 tokens):
you open sheets, you do not grab frames. Same checks as before: 1 fps frames at the same size, 6 fps around every move, the frame before and
after every cut, `look.py crop` for every pixel doubt, and you LISTEN to your range.

You watch ONE range of the joined film as a viewer would and list every fault. You do NOT edit any file except your own notes file. Run every
command from `Animation/` (`/Users/ameliasletgauer/Desktop/ClaudeFiles/Animation`). Branch fix/2d-step2-cleanup: never switch branches, stash,
reset or commit. You need no headless browser.

## What it is
Billion Counter ep 4 (Anthropic), the whole ~20-minute film = Parts 1-7 joined (Part 1 cold open + clue 1, 2 the brake, 3 the rent, 4 the
coder, 5 the red lines, 6 the answer, 7 the end: the host asks which clue mattered most, "tell me in the comments", the sketchbook closes).
Flat code-drawn 2D style (round-headed stick people, marker text, paper look). A host (bald round head, dark suit, yellow tie) pops up beside
the scene in some shots and stands on his clue page / host page between acts. A counter in the top-right corner always shows the company's
value: old value struck through above, new value below (circled in coral). Fast moves have deliberate motion blur/ghosting on the moving
thing for a frame or two: that is the house look, NOT a fault (a ghost that lingers on a still thing is).
Film: `host/film/anthropic_film.mp4` (1920x1080, 30 fps). Your range folder: `host/film/watch/rNN/` (named in your task).
Story per scene: each part's table rows in `host/pN/CONTINUITY.md` (times there are PART times: film time = part start + part time; part
starts are in your `index.md` and `host/film/film_parts.json`). Read only the rows in your range:
`grep -n "^| [A-Z] " "2D/Billion Counter/vid4 (Anthropic)/host/pN/CONTINUITY.md" | cut -c1-1200`. If your task names earlier watch notes,
confirm each listed fault is really gone in your range, and say so per fault.

## How to look (everything is ready in your range folder; keep your context small)
1. Read `index.md` first: your range, the parts in it, every cut, every move/shake/transition, every sound cue, every voice-line start.
2. Open `sheet_NN.jpg` (6 frames a sheet at 960 px, 1 a second, labelled `t0123` = film second 123). Look at EVERY sheet, once each.
3. Anything doubtful at pixel level (a hand not touching what it holds, a head cut, text touching an edge): `look.py crop` on the full-size
   frame in `full/` (`full/t0123.png`, 1920 px): `.venv/bin/python _shared/toolkit/look.py crop full/tNNNN.png OUT.png X Y W H`. Never judge
   pixel detail from a sheet. For a time between seconds: `ffmpeg -v error -ss T -i host/film/anthropic_film.mp4 -frames:v 1 X.png`, then crop.
4. Open every `move_<t>_<kind>.jpg` (6 frames at 6 fps, 1 s around the move): pans, zooms, shakes, slides, page turns. Anything else that
   looks odd between two seconds: grab 6 frames at fps=6 yourself (`ffmpeg -ss A -t 1 -i FILM -vf fps=6,scale=960:-1 X_%d.png`) and sheet them.
5. Open every `cuts_NN.jpg`: each row is the frame just before | just after a cut (no near-identical framing jump; a clear change of size or
   place is fine). The joins between parts are in the list too.
6. LISTEN to your range: `audio.wav` is its sound. The sound must match what is seen: a sound on every visible action (the cue list in
   `index.md` says what plays when), none without one; big hits land in pauses, not on the narrator's words; the voice is clear over music and
   effects; no clicks, gaps or level jumps at the joins. Evidence: `loudness.txt` (ebur128 summary, max momentary LUFS per second, silences);
   for a spot, `ffmpeg -v error -ss T -t D -i audio.wav -af ebur128 -f null -` or `astats`. Say what you hear in plain words.

## What counts as a fault (report it; don't fix)
- Faces or heads covered; people cut by the frame edge in a way that looks wrong; floating hands/props (a held thing not touching the hand);
  people inside furniture or walls; feet not on the floor.
- Text: overlapping other text or the counter, clipped by the frame, unreadable, misspelled, not the source's words on a quote card; a logo or
  real masthead; the counter changing at a wrong moment or showing a wrong value. It changes on these words, old value struck, new one
  circled: "Nobody announces" ($ ???), "about five billion" $5,000,000,000, "eighteen billion" $18,000,000,000, "sixty-one and a half"
  $61,500,000,000, "one hundred eighty-three" $183,000,000,000, "about three hundred fifty" $350,000,000,000, "three hundred eighty"
  $380,000,000,000, "nine hundred sixty-five" $965,000,000,000, "about two trillion" $2,010,000,000,000 (with a taped paper strip, kept to
  the end), "one point eight" $1,800,000,000,000, "one point five trillion" $1,500,000,000,000 (kept circled to the film's end).
- A view that is empty or near-empty for its first frames, a flash (a view under ~1 s), a jump cut (same framing, things jump).
- Nothing moving for long stretches; the host hiding the scene's key element; anything that looks broken, cheap or confusing to a viewer.
- Anything that does not match the story row (wrong place, wrong prop, a missing beat).
- At a join between parts: the counter, host or page must carry on (same value, same strip/circle); no jump in sound level.
Rate each fault: MUST (a viewer would notice) or MINOR.

## Report (your final message, under 40 lines)
One line per fault: `~T s (film time) | view/what you see | MUST or MINOR | suggested fix in plain words`. Then the sound in 2-3 plain lines
(what you heard, with the numbers). Then one line: overall impression.
Also save the same list to `host/film/watch/rNN.md`.
