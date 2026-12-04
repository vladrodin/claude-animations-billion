# Office block (p1_office.js) on Kai's voice: hand-over note (30 Nov, first helper stopped at its context limit)

Scratch dir: `SC=/private/tmp/claude-502/-Users-ameliasletgauer-Desktop-ClaudeFiles-Animation/36378d05-21cd-42fd-a860-fead1ed91406/scratchpad`
John's approved version backed up: `$SC/of/p1_office.john.js`. Heavy jobs only through `$SC/turn.sh <cmd>` (run_in_background, no polling).

## Done (all in `host/p1/p1_office.js`; nothing else edited)
- Header comment explains the 30 Nov changes. New word anchors (line ~17-18): wJan, wSis, wFdr, wAnd, wDol, wSl, wCo, wBut, wPrice, wAnth2, wPrice2.
- **slice_hand (NEW)**: top-down on the mission_pen desk (`deskTop(c, PB.marigold, 1950)`), camera `MOVE.pan([1.45, 960, 540], {d: 50})`
  (active: cheque_in/tallinn/cheque_cu are plain pushes, a 4th would fail chk). Paper pie on a white plate (`PP`, 7 slices PT.sun, the
  investors' slice index 1 coral). Tallinn's hand `talHand()` (grey sleeve CAST.tallinn.top, white cuff, skin) enters from the right on
  "get" (119.07 -> grip 119.39), slice lifts on "slice" 119.49 (grows 1.12x, shadow), turns -0.32 rad at 120.27, carried out right on
  "But" 120.68-121.06. Cue ANTHROPIC (white swipe, size 64) slaps at (880, 800) on "company" 119.97. Sounds: swoosh 119.10, paper-slide
  119.49, cue slap 119.97, paper-flick 120.27, swoosh 120.68. Constants object is `SLH` (renamed: `SH` clashed with p1_exchange.js).
- **Tallinn carries the slice into tag_close**: pose `off_slice` from 120.27 (`tSlHold`), `slicePiece()` drawn behind his right fist
  until `SLICE_GONE` 121.70 (hand at his chest = tucked into the jacket, sweep-small), then the notebook comes out at tBook 121.93 as before.
- **PRICE? is now a paper tag** (`priceTag`, `tagString`, `tagCrust`, `TAG`): hangs on a string from the coral slice's crust, hole at
  screen (800, 297); pops on "price" 128.36 (badge sound); twitches on "Anthropic" 132.23 in times (paper-flick -24).
- **tag_flip (NEW)**: `screenCU()` draws the wall screen up close at its own scale (`CU = {s: 5, f: [835, 266]}`; lines stay thin):
  wall, screen frame, pie (coral slice out, circled, ticked), tag. Anticipation 133.27, flips face down about its string on "price"
  133.49 (0.26 s, `tagFlipState`), settles; last frame = blank back face down. Sounds: swoosh 133.46, paper-flick -10 at 133.49.
  Framing chosen so the sum/its circle (below), the clock (right) and the room's top edge stay out of frame.
- **Retimed on Kai**: JANUARY 2021 tag on "January" 92.13. Gag: c4 already aiming at the siblings cut, throws 98.72 (gap after
  "sister"), plane lobs (arc 160) and plops into c2's mug 99.92 (gap after "co-founder", sound pop-bubble), she flinches/stares, c4
  cringes and DUCKS 100.84 (gap after "president"); c4's nervous chuckle DROPPED (no gap left: the 0.57 s gap holds Daniela's giggle);
  c2's hmph 101.42 (after the giggle, over "And they", ends before "write"). Daniela's mm-hmm starts 109.11 right after "profits." (tail
  0.2 s under "Now", crosses the cut). Dario's gasp moved to right after "dollars." (tGasp 117.74, gasp at 117.84). Dario's "hmm" moved
  from after "math:" (Kai gap 0.64 s, hmm 1.2 s would cover "price") to after "worth." 125.10 (covers "A company's"); the raise after
  "math:" is now silent + sweep-small. Dario steps aside later (`tStep` = tag_close + 0.85 = 122.03-122.93, steps 122.43/122.83).
  tag_close host keys (5.2 s view): shrug 121.23 -> hips 122.18 -> looks at the counter 122.66 -> AIM at the notebook 123.64
  (aim [1530, 650]) -> shrug after "worth" 125.07 -> pops down 125.83.
- Checks so far: `node chk.js` -> "views without drawing: []", "0 failed" (57 views, 53% active, longest plain-push run 3).
  `node _q.js` CHECK_ALIVE() for 91-135 s: [] (0 rows). Full event list with words under each: see the `_q.js` snippet idea below.

## Background job (precheck --checks-only, then stills of every office view)
Started with turn.sh; it was queued behind another helper's heavy job (pid 51213) when this note was written.
Logs: `$SC/of/pre1.log` (precheck), `$SC/of/st1.log` (stills); stills in `$SC/of/r1/still_<t>.png` at
92.3 94.0 96.2 97.5 98.5 99.3 99.95 100.5 101.2 101.7 102.6 106.5 108.3 109.3 110.2 111.0 112.5 114.2 115.5 116.5 118.1 119.05
119.1 119.3 119.45 119.65 119.95 120.2 120.45 120.75 120.95 121.15 121.2 121.45 121.65 122.0 122.5 123.0 123.8 124.4 125.3 126.3
126.45 127.8 128.5 129.3 129.5 130.9 132.35 132.75 132.8 133.3 133.52 133.58 133.65 133.8 134.1 134.6
RESULT (job finished 30 Nov, no page errors): CHECK_COVER 0 rows, CHECK_CONTACT 0 rows, CHECK_LAYOUT 0 rows, CHECK_ALIVE 2 rows,
both in OTHER blocks (report, don't fix): `title_page` 38.35-40.19 (gap 1.84, p1_open.js) and `clue_host` 163.5-165.37 (gap 1.87,
p1_clue.js). Office views: 0 rows on all four checks. All 58 stills rendered (stills exit 0) into `$SC/of/r1/`; NOT looked at yet
(step 2 below starts there; no need to re-render them unless the file changes).

## Left (in order)
1. (Done: precheck clean for the office views, see RESULT above.) Rerun it after any fix.
2. Look at the stills on `look.py sheet`s (<= 6 each) per view group; `look.py crop` at full size for: c4's hand + plane (98.5),
   the plane near c2's face/mug (99.3-99.95; plane path x 1564-1641, y 420-655, may pass in front of c2's face), Tallinn's hand
   on the slice crust in slice_hand (119.45-120.45: thumb/finger ellipses in `talHand` were placed by estimate; tune local offsets),
   the slice in Tallinn's fist at the tag_close cut (121.2, 121.45; `slicePiece` d = 0.4 for f -1), the notebook (122.0+), the host's
   AIM at the notebook (123.8), the tag + string on the screen (128.5, 130.9), the tag flip frames (133.3-134.6).
3. Seams: cheque_cu last (119.05) -> slice_hand first (119.1) -> slice_hand last (121.15) -> tag_close first (121.2);
   times last (132.75) -> tag_flip first (132.8); tag_flip last (134.6). Nothing may pop (cheque in Dario's hands, notebook not out
   before 121.93, slice in Tallinn's fist at 121.2).
4. Fix what the looks show; rerun chk + precheck checks; look again at every redrawn view.
5. Update CONTINUITY.md office lines only: line 10 (`tag_close` host now shrug -> hips -> look -> AIM -> shrug), the Dario / c1-c5 /
   Jaan Tallinn rows (lines 34, 36, 37: new times above, slice tucked into the jacket), the "(rework 27 Nov, p1_office.js ...)" scene
   row (line 51: add slice_hand, PRICE? tag, tag_flip, gag changes, gasp/hmm moves), the seam row line 60 (office -> exchange now
   tag_flip close -> exchange wide), and the Office 2021 rework row (line 79: views office_in .. tag_flip; real end state at 134.63).
   End state at 134.63: tag_flip close-up of the wall screen: pie top-right, slice 2 coral + standing out + circled + ticked, its tag
   FACE DOWN (blank back) on its string; counter `$ ???`; off screen Dario at 1320 facing left holding the $124M cheque by its edges,
   Tallinn at 1640 facing left holding the VALUE notebook (his slice tucked in his jacket); desks empty.
6. Hand back to the main chat (10-20 lines): each view, check lines, what slipped with Kai and the fix, not done, end state.

## Handy
- Events with the words under each: `cd host/p1 && node _q.js 'const e = events().events.filter(x => x[0] >= 91.4 && x[0] < 134.7); for (const x of e) console.log(x[0].toFixed(2), x[1], x[2].toFixed(1), WORDS.filter(w => w[1] < x[0] + 0.6 && w[2] > x[0]).map(w => w[0]).join(" "))'`
- Sound lengths measured (audible part after the mixer lands the attack): giggle 0.5 s, hmph 0.42, nervous chuckle 0.62, gasp 0.45,
  mm-hmm 0.9, hmm 1.2 (capped), pop-bubble 0.25, quick-swoosh 0.18, whoosh-air ~0.8, splash-small ~1 s (main splash 0.45 s in).

## Finished (30 Nov, 2nd helper)
Looked at all 58 r1 stills on sheets (`$SC/of/look/s1..s10.jpg`) plus full-size crops of every contact the note named; fixed what was
wrong, re-rendered only what changed (`$SC/of/r2`, `r3`, `r4`) and looked again. Only `p1_office.js` and the office lines of CONTINUITY.md edited.
- slice_hand pinch: the two finger blobs both sat ON the slice (read as two thumbs). Now the back of the hand sits outside the crust, the
  thumb lies on the slice, the index finger curls under it (`talHand(..., 'under')` drawn before the coral wedge). Crops 119.45 / 120.2 OK.
- tag_close slice: at r 40 it hid behind his fist (a coral sliver on the coral door). Now r 84, tip up and forward over the plant,
  shrinking into his jacket on the tuck (`slicePiece(..., k)`). Crops 121.2 / 121.6 OK; seam 121.15 -> 121.2 OK.
- PRICE? tag string: drawn under the tag it stopped at the tag's tip, 60 px short of the hole in the close-up. It is now drawn after the
  tag and ends in the hole (`tagHole`), on the wall screen and in tag_flip. Crops 128.5 / 134.6 OK.
- Dario's cheque touched Tallinn's VALUE notebook when shown (123.6-125). DSTEP 270 -> 265 and POSE.off_book r -0.04 -> -0.10: ~50 px gap.
  (250 let his curls peek into the times close-up's right edge, precheck CONTACT; 240 failed chk CUT.) Crops 123.8 / 129.4 OK.
- Gag: the plane's nosedive crossed c2's cheek (mug at 1650 sat right under her chin). Mug -> (1600, 716), just right of c4's laptop,
  lob arc 160 -> 140: passes ~20 px clear of her face, tail rests clear of her chin. Crops 99.75 / 99.95 OK.
- PRESIDENT tag now pops on "president" (100.39, badge sound -16), not 1.2 s early with DANIELA.
- Looked, no change needed: c4's hand + plane 98.5; notebook out 122.0; host AIM 124.4 (arm still rising at 123.8, lands on "Anthropic");
  tag on screen 130.9; tag_flip 132.8-134.6 (anticipation, flip on "price", blank back); seams 119.05 -> 119.1, 132.75 -> 132.8.
- Checks (final file): `node chk.js` -> views without drawing: [], 0 failed, no SHORT/CUT lines (57 views, 53% active). Precheck
  --checks-only (`$SC/of/pre4.log`): COVER 0, CONTACT 0, ALIVE 0, LAYOUT 0 rows, page errors none, "CHECKS: 0 rows, pass" (whole page).
- CONTINUITY.md office lines written (tag_close host, Dario, c1-c5, Tallinn, scene rows, office -> exchange seam, Office 2021 end state).

## Left (for a fresh helper; optional polish, not a check failure)
- Tallinn's notebook grip (tag_close 122.0-126.38, slices, times off screen): his fist sits behind the notebook's right edge and only a
  ~6 px sliver of it shows at full size (crop `$SC/of/look/g_1238b.png`, 123.8). Idea: draw a small skin thumb over the notebook's right
  edge after the notebook in `talCast` (e.g. ellipse at fist x - 4, y - 8, 6 x 10), then stills 122.0 / 123.8 / 126.45 + precheck.
- Not done by this helper: the office -> exchange slide frame (exchange block's first frame) on stills.
