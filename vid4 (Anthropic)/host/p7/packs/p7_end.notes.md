# p7_end.js (block A End) notes, draw helper 2 Dec

## Built
- OPEN_OLD (turn 0-0.60): Part 6's last frame = `enTkPage(q, 334.659)` under `MOVE.shake([2.05, 672, 505], hits [[enTkBeat, 8]])`, shot ['ticker_ant', 329.97, 334.66]. Crop pairs vs `host/p6/out/p6_last.png` (host face, knob/shaft, ANT board) match (only boil-level differences).
- host_ask 0.60-4.56, full (`MOVE.hand([1.33, 1192, 538])`): the clue page (THE CLUES, boxes 1-5 as Part 5 left them + MORE THAN DOUBLED as coral page ink at (1650, 916)); host at CP (840, 930). 0.6 thinking chin (left fist + capped marker); from "five" (1.20) five coral loops round the box titles, 0.27 s apart, 0.24 s each (last done 2.52, before "most?" ends 2.72), his right arm points at each title (snap); 2.77 hang; "Tell" 3.22 grin + `present`, look at us; "comments." 3.66 cue COMMENTS (628, 560) + a coral down arrow under it.
- page_close_wide 4.56-9.29, wide (`MOVE.shake([1.0, 960, 540], hits [[enBeat, 6]])`): whole page, loops stay; "Keep" 4.57 grin + kit wave (on twos) through "See you next time."; "time." 6.31 the cover swings down from the spiral (top binding), lands at enBeat = 6.90 (BIG BEAT); dust puffs; closed cover (kraft `#E3CFA4`, inked border, KEEP COUNTING + coral underline, a tally of five; no logo) holds to 9.29 (ALIVE_QUIET).
- Sounds: arm snap swoosh 1.10; marker-line x5 on the loops; present swoosh 3.22; pop on COMMENTS; short-wind-swoosh 4.57 and 5.86 (wave); whoosh-air + paper-page-big 6.31 (cover swing); BIG BEAT 6.90 drum-impact-subtle -14 + body-fall-sand + papers-moving flutter. No emotion sounds, no beds.

## Decisions
- Draft's tplHostB / enWide removed (main chat: the host stands ON his clue page). No templates fit; both views hand-drawn.
- Copied code: p6_ticker.js lines 26-146 (tk -> enTk) with Part 6's clock hard-coded (node in p6, 2 Dec); p6_answer.js lines 24-365 (an5 -> enA5, AN5 -> ENA5), drawn at `enTC5 = twos(239.944)`. Not Part 6's ancluePage marks (row: boxes as Part 5 left them).
- CP = (840, 930, 640) per the row (p6_answer used 440).
- Capped marker stays in his LEFT fist all block (Part 6's hand); the right arm points / presents / waves, so no hand swap is needed.
- "Point at the lens": the kit has no toward-camera point; a foreshortened point read as pointing UP at box 1, so `present` (the row's act "grin present") is used.
- The counter stays on the closed cover (p7.js overlay, not faded).
- Big beat: 6.90 = "time." end (6.55) + 0.35 (0.59 s after the word starts), the cover landing; anchor drum-impact-subtle.

## Fixed (2 Dec)
- Camera [1.25,1150,520]; ENPRES reachPose r [960,640] 'open' (palm left of boxes, '3.' visible); ENCHIN pen angle 0.5 (cap beside chin, now rests on his sleeve edge). blockcheck 0 rows.

## To fix
none (clean 2 Dec)

## To fix (main-chat look, 2 Dec, after fixer 1; blockcheck 0 rows but the crops show)
- 3.22-4.75 (host_ask, into page_close_wide): the ENPRES 'open' hand draws as a ring with two crossing lines held at his chest (crop of still_4.0 at 560,520,520,400): no palm, no fingers, reads as clutching his chest, not inviting us to comment; his elbow pushes into box 3's left border (x ~650-690, y ~600). Needs a clear open-palm 'over to you' gesture: palm visible and toward us / toward the COMMENTS cue (628,560), arm clear of every box (elbow and hand x < 990 and off the box borders), readable at a glance on the 1 fps sheet.
- 2.3-2.77 (host_ask, pointing at box 4 then the hang): the pointing hand lands ON box 4's left frame line and its finger points down, not at the title (crop of still_2.58 at 560,520,520,400). Keep each point's fingertip ~10-20 px left of the box border, aimed at the box's title, for all five points.
- Keep fixer 1's camera [1.25,1150,520] and the chin pose (OK in the main look).

## Fixed (round 2, 2 Dec)
- The kit's right arm (elbow 80 px out over box 3, ring 'open' hand) is replaced in p7_end.js by `enRArm` (+ `enRPose`, `enRDEF`): own shoulder/elbow/hand, elbow always inside (x < 990). Points ENB0-4: fingertip 10-25 px left of the frame (x 1000), aimed up-right/right/down-right at each title; each point now snaps in 0.2 s so the fingertip lands before the next. Present (ENPRES) and wave: a raised open palm (palm, 4 fingers, thumb toward his body) at x < 990, clear of every box. blockcheck 0 rows; crops at 1.33-2.41, 4.0, 4.41, 4.71 looked at.

## To fix
none (clean 2 Dec, round 2)

## (done round 3) To fix (main-chat look 2, 2 Dec, after fixer 2; blockcheck 0 rows)
- Points 2-5 (ENB1-ENB4, 1.47-2.5) no longer read as points: the arm folds against his chest, fingertip ~170 px short of the boxes (crops of stills 1.62 / 1.89 / 2.16 at 500,400,400,600). Cause: at CP x 840 his shoulder is at x ~912 and the box frames at x ~1000, so a straight arm cannot fit. MAIN CHAT DECISION: move his mark left to CP x ~760 (y 930 unchanged; the row's CP was a plan, Part 7 opens on a turn, no seam), and the COMMENTS cue + its arrow left with him (~540, still clear of him and >= 24 px inside the frame edge). Then ENB1-ENB4 = real points: arm nearly straight (upper arm and forearm within ~25 deg of the shoulder->title line), fingertip 10-25 px left of the box frame, aimed at each title; ENB0 (box 1, arm up) stays a point the same way.
- Minor: the ENPRES palm at 4.0 overlaps his face outline (cheek/chin): keep it beside the face, not on it.
- Keep everything else (camera [1.25,1150,520], chin pose, timing, sounds, wave, cover).

## Fixed (round 3, 2 Dec)
- CP now (750, 940) (x 840 -> 750, y +10 so the shoulder sits nearer the middle of the five titles); COMMENTS cue + arrow moved from x 628 to 540 (clear of head and body, inside the frame). page_close_wide uses CP via enPpl: only the host moves.
- ENB0-4 are computed points (enRPose): fingertip aimed at (985, title y - 22; box 5: -36), finger along the arm's line, per-box arm length enKSA [1.2,.95,.9,1.05,1.25]; the elbow is re-solved while one point snaps to the next (no folded blend). Box 1, 4, 5 are near straight; box 2 and 3 stay bent at the elbow (geometry: the shoulder is only ~25-100 px above/below those titles, so a straight arm cannot end 10-25 px short of the frame from one mark). If the owner wants them straighter: TASTE (a small step back for boxes 2-3).
- ENPRES palm: [41,-73,-80] and a shorter thumb: clear of the face outline and of box 2's frame (crop 4.0).
