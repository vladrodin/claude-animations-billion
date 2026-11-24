# Brief: stage one NVIDIA scene on its new painted background (colour pass test)

The NVIDIA animatic (approved, 2D/Billion Counter/vid1 (NVIDIA)/animatic/) is code-drawn. Its colour pass puts painted backgrounds under the
same code characters, props, labels and charts. You get ONE painting and ONE scene (a shot with several views).

## Files
- Painting: `2D/Billion Counter/vid1 (NVIDIA)/art/img/<plate>.jpg` (2688x1536 = 16:9; engine units are 1280x720, so divide by 2.1). LOOK AT IT (Read the jpg) and
  measure the floor line, walls, furniture, window, blank sign/screen/whiteboard positions in 1280x720 units. Write them as a const at the top of your file.
- Engine: `animatic/index.html` (def(name, draw, {push, focus, cam, whipIn}), context c: t, tc, u, dur, start, w(word), since(word)), kit.js
  (cast LOOK/P(), props, BG, and the new `plBg(name, z, px, py, blur, dim, sx, sy)`: draws the painting so its point (px,py) sits at screen (sx,sy) zoomed z).
  `IMG.<plate>` is loaded. Figures: ../../kit/fig.js (round heads, on twos).
- The scene's current drawings: in `animatic/angles/a*.js` (find `def('<shot>:`). Read them fully, plus the helpers they call.
- Write ONLY `animatic/angles/p_<plate>.js`. It loads after all act files, so a `def('<shot>:<angle>', …)` there REPLACES the old view.
  Copy each view's code into it and change it there; never edit the act files, kit.js or index.html.

## What to change
1. Replace the code background (BG.*, wallRoom, sky, op_stage's own set drawing, etc.) with the painting via plBg. Closer views = a crop/zoom of the
   same painting (plBg with z>1 centred on the part being looked at), blurred (2-4 px) when a prop or face is the subject in front of it. One painting per place,
   the same furniture in every view (no code furniture duplicating painted furniture; remove code desks/shelves/screens the painting already has,
   or move code things ONTO the painted ones: words on the blank sign/whiteboard/screen, boxes on the painted shelves, etc.).
2. Put every figure on the painted floor: feet on the floor at a sensible depth, scaled to the room (a standing adult ~ as tall as a door is high minus a bit;
   measure the painted door/desk/chair). Nobody stands inside furniture, walks through a desk, or floats. Seated people sit on painted chairs or code chairs placed in front.
3. Code characters/props get a light tint so they sit in the paint (e.g. X.filter brightness(0.92) saturate(0.9) around figure draws only; keep labels crisp).
4. Keep ALL timing, actions, words, labels, counter, camera push/focus exactly as they are (the narration and sounds are fixed and timed to them).
   Exception: positions may move to fit the painting; when the same people appear in consecutive views they keep matching positions (no jump cuts).
5. Owner rules: whole heads and bodies in frame (no cropped legs unless a clear close-up), expressions match the narration, every action has its end,
   labels never cover faces, nothing under the value counter (top right ~ x>960, y<110), sounds are already timed to the actions so don't retime them.

## Check (required)
`cd 2D/Billion Counter/vid1 (NVIDIA)/animatic && ../../../../.venv/bin/python render.py --stills T1,T2,...` (times in seconds within your shot's range, 2-3 per view,
including mid-action moments) writes stills; find where it writes them (read render.py) and LOOK at every still. Fix and re-check until clean:
no collisions, no floating feet, no duplicated furniture, consistent positions between views, text readable, painting fills the frame (no edges showing on pushes).
Do NOT render the video (one heavy job at a time; I render the clip).

Report in 6 lines: what you changed per view, the measured floor line, anything you could not make work, and the stills you checked.
