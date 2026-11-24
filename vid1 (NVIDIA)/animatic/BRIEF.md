# Brief: draw your views for the NVIDIA animatic (code-drawn, free)

Folder: `2D/Billion Counter/vid1 (NVIDIA)/animatic/` (repo root = `2d-animation-research/`). Python = `.venv/bin/python` at the repo root (from this folder: `../../../../.venv/bin/python`).
This is the Heists animatic method (2D/Heists/vid1 (Brinks-Mat)/animatic/BRIEF_ANGLES.md) applied to the channel "The ENTIRE History of X", look: flat vector, round cream heads, motion on twos (2D/Billion Counter/kit/fig.js).

## What you are making
The script `../script.txt` is approved (words AND camera plan). Every shot has `@angle: [name] desc` (the view that opens the shot) and
`@cut "phrase": [name] desc` (the picture cuts to that view when the narrator says that phrase). `cuts.json` lists every cut with its time:
`{t, shot, angle, desc}`. Your job: one drawing per cut of YOUR shots, matching its `desc` and what the narration says while it is on screen.
A view lasts ~3 s, so it must read at once: one clear idea, one clear action, timed to the words.

## How it works
- Register one drawing per cut in YOUR file only: `def('shot:angle', c => { ... }, {push:[z0,z1], focus:[x,y]})`. ALWAYS use the `shot:angle`
  key (angle names repeat across acts). Exception: `booth_wide` is already shared (a0_open.js) – reuse it, don't redefine it.
- `c`: `t` (episode seconds), `tc` (seconds since this cut), `u` (0..1 through the cut), `dur`, `start`, `shot`, `desc`,
  `c.w('word')` = time the first word starting with that text is spoken in this shot (1e9 if not found; pass a 2nd arg to search from a later time),
  `c.since('word') = t - w(word)`. Time actions to words: a stamp lands on `c.since('denied')`, a tag pops with `tag(x, y, 'TEXT', c.since('million') / 0.35, 28)`.
- Optional per view: `push:[z0,z1]` slow zoom across the cut (default [1,1.04]); `focus:[x,y]` zoom centre; `cam: c => ({x, y, z, rot})` for a pan/track;
  `whipIn: 1|-1` whip-pan smear into the cut (use rarely, for energy). Close-ups = draw big, or push from ~1.4-1.8 on a focus point.
- Kit (read the headers): `kit.js` (cast P()/LOOK, seated(), props, places BG.*, txt/otxt), `../../../Heists/kit/flat.js` (rr, fs, circ, ell, line, poly,
  glow, tag, shadowAt, nightSky, rain, ease, lerp, clamp, easeOutBack, rnd, twos...), `../../kit/fig.js` (the figure). NOTE kit.js redefines
  `mug, stamp, cash, card` (card = a graphics card here). `../sketch/sketch.html` has the earlier one-picture-per-shot sketch: its `SH` table shows how each
  place/shot was first drawn – reuse ideas and code from it.
- The worked example: `angles/a0_open.js` (cold open + title). Read it first. Look at it with
  `../../../../.venv/bin/python render.py --shots cold_1,cold_2,title --tag ex` → `sheet_ex_0.jpg`.
- If you need helpers, put them in YOUR file with YOUR prefix on every top-level name (all files share one global scope). Prefixes:
  a1_thirty.js → `t1_`, a2_war.js → `w2_`, a3_ai.js → `ai3_`, a4_rocket.js → `r4_`, a5_fall.js → `f5_`. Never edit kit.js, index.html, a0_open.js or other agents' files.
  If one place appears in many of your shots (the lab, the Sega office, Wall Street...), write ONE set function for it and reuse it so the place looks the same in every view.
- Check your work: `../../../../.venv/bin/python render.py --shots id1,id2,... --tag YOURPREFIX` → `stills/cut_*.jpg` + `sheet_YOURPREFIX_*.jpg`
  (one still per cut, 62% through it). It prints PAGE ERRORS: fix every one. `node --check angles/yourfile.js` for syntax.
  Look at your sheets AND at single stills at full size (Read the jpg). To check motion, render a few times inside one cut: `--stills t1,t2,t3` (stills/t*.jpg).
  Iterate until every cut reads clearly. Do not render the full video.

## Rules (owner's, from the approved script)
- **Narrator only.** Real people never speak: no speech bubbles with words, mouths never talk (mouth 'smile' | 'flat' | 'o' for surprise only).
- **Jensen's look by era:** `jkid` (age 9, Kentucky), `jteen` (15, Denny's apron), `j93` (1990s–2000s engineer/CEO, black hair), `jnow` (grey hair + black leather
  jacket) from the DGX-1 shot (a3_dgx) onwards. No glasses on Jensen ever.
- **Faces match the narration:** worry when it goes wrong, relief on "They survive", a small smile at the money. Expressions via eyes ('dot','wide','down','shut') + mouth.
- **Act V (the fall) is told straight:** no gags at all. Alice Huang and the second woman appear ONLY as faceless silhouettes (`silhouette()`), always with a
  REPORTED / NOT PROVEN tag where the desc says so. Never show anything about the affairs beyond what the desc says. The spying claim is never shown as fact.
- Gags only where the desc asks for one (the fake moustache, the cheque bouncing off the counter, the gamer's bow...). Keep them quick and visual.

## Quality bar (owner's notes from earlier videos)
- **Act every line:** something moves in every cut, and the main action lands on its word. No cut is a still picture with a slow zoom.
- **Grounded:** people stand ON the floor (feet at the floor line; `shadowAt(x, y, w)` under them), props sit on surfaces, held things are at the hand.
  Seated people: use `seated()` so arms go over the table.
- **Whole people:** never crop a head at the frame edge; if a person is in view, their whole head is in view. No floating limbs or bodies cut by the frame in odd places.
- **Overlay zones – keep clear:** the value counter sits top-right (x > 960, y < 125 on screen) and subtitles sit at the bottom (y > 630 on screen). No faces, tags or
  key text there. Remember a push/zoom moves things: check the stills.
- **Text:** never runs off screen or overlaps faces; tags are short (1-4 words, in CAPITALS like the examples). Numbers from the narration become props/tags.
- **No jump cuts:** two cuts in a row in the same place must differ clearly in size or angle (wide → close, front → over-the-shoulder...).
- **One look per place:** same wall colours and furniture positions in every view of a place, so cuts feel like one set.
- **Code hygiene:** never put code after a `//` comment on the same line; run `node --check` after every change.

## When done, report
Which shots you drew (all cuts of your shots must exist: render your sheet and make sure no still says "not drawn yet"), anything you could not do,
and anything in the kit that is missing or broken. Keep the report short.
