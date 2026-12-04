# p6_answer.js (block M, prefix `an`): notes from the draw helper (1 Dec)

## Built
- OPEN_OLD: Part 5's last frame (p5 fight_numbers at 239.944, its camera MOVE.hand([4.0,1680,905],{hand:0.6})): page + host + MORE THAN DOUBLED cue from the copied cl5 code (an5*), Part 5's clock hard-coded as `an5K` (read from p5 in node). Still at 0.001 vs `host/p5/out/p5_last.png`: mean diff 1.5 levels. Turn still at 0.3 shows it lifting.
- clue_all 289.56-291.54 (wide, hand): the host walks from Part 5's mark 840 to his Part 6 mark 440 (w0 V0+0.02, 0.55 s, faces left while walking, turns back); excited hips on "solve" (290.13); thinking chin at V0(box1)-0.25, eyes to the boxes.
- box1..box4 (closes alternating x2.4 hand / x1.9 push / x2.4 hand / x1.9 pan): on "Clue N" a marigold multiply wash glows over the box (settles to a light tint that stays) and a marigold knot pops at the box's left edge under its grey number (1030, 360+124i); on the key word (costs 293.14 / anyway 296.22 / buy 298.58 / code 301.76) the knot fills teal with a white tick.
- box5 302.82-305.50 (a x2.4 on box 5 -> b x1.55 (1300,575)): "Clue five" wash + knot; on "not" (303.62) ONE teal line draws down through the five knots (each pops as it passes), swings under box 5 and climbs a zigzag up the free paper (x 880-980) to the RECORD bell (recBell x0.7 at 885,312), which pops in on "Pentagon" (304.46) with the cold open's RECORD tag (700,420).
- host_verdict 305.50-307.35 (medium x1.75 hand + shake hit): BIG BEAT 305.85 = "climb." end 305.40 + 0.45: the line lands on the clapper, the bell rings (recWob, shake 9) - sounds service-bell -9 + drum-impact-subtle -14. He looks up (raised, 305.89), turns to the lens on "answer" (306.22, smirk, arms crossed), caps his marker (coral cap) at 306.69 (lock-tap).
- all_lines 307.35-309.40 (wide, LEVEL.high x1.06): ALL 5 slaps on "five" under box 5; a marigold pulse runs the whole line 307.45-308.60, knots/boxes flash as it passes, small ring at the bell; he watches, looks back to us at 308.72.
- brake_box 309.40-313.12 (close x2.0 push on box 2): box 2 flashes on "brake"; "cost" (310.05) a coral brake bar slams across the line in the gap under box 2; "billions" (310.46) the line shivers (never breaks); "investors" (311.44) a pulse runs down from knot 1, knocks the bar off at 311.79, goes on; knot 2 flashes on "coming." (312.20).
- money_line 313.12-317.26 (close x1.8 pan, boxes 1-4): box 1 flashes on "Better AI"; "money" (314.06) a $ coin slides down the line from knot 1 into knot 3 (clink 315.0); "keeps" (315.23) a second into knot 4 (ding 316.24).
- fight_line 317.26-322.46 (close x2.6 pan up the climb, a y770 -> b y400): stamps LAWSUIT (317.30), FTX ("crypto" 318.25), PENTAGON ("Pentagon" 319.44) land left of the climb (page ink, kept); "none of it stops the climb": a pulse climbs 320.46-321.26 to the bell, small ring.
- market_turn 322.46-324.59 (medium x1.5 -> x1.62): deadpan shrug on "the stock market" (322.50), marker capped; "market" (323.12) the line creeps on past the bell; "turn." (324.00) it dips (coral); he glances at the dip, back to us at 324.40. End state: host at 440, deadpan shrug, look to us, marker capped; page: five tinted boxes with teal-ticked knots, the line, three stamps, the bell + RECORD tag, the coral dip.

## Decisions
- The host's Part 6 mark is 440 (`const CP = {x:440,...}` unprefixed: chk.js reads CP for views whose drawing source contains `cluePage`, hence the name `ancluePage`). He walks there in clue_all so the paper between him and the boxes is free for the climb, the stamps and the bell. `an5CP` (840) is Part 5's mark for the copied code / OPEN_OLD.
- The bell sits beside the host (not top right) because the big beat (0.45 s after "climb.") falls 0.35 s into host_verdict: the bell must be inside host_verdict's medium. The line goes DOWN the knots (1->5) and then CLIMBS the zigzag, so the climb (the money) reads upward; the stamps sit beside the climb.
- Knots sit at x 1030 under each box's grey number: the only column clear of every title and doodle.
- "@act 'Clue one': thinking point" not done: he is out of frame in box1 (the row allows skipping). Box views alternate x2.4 / x1.9 so consecutive box cuts change size.
- Part 5's MORE THAN DOUBLED cue is drawn only in OPEN_OLD (a word cue, not page ink), as Part 5 left Part 4's cues off its page.
- a6_answer_2 ghost words: every anchor is a real word (L1 uses wd('climb.', Clue five) = the real 305.20-305.40 word).
- No beds (row names none), no gag, no emotion sounds. Copied code: p5_clue.js lines 19-281, 288-313, 336-383 (cl5->an5, CP->an5CP), an5HostState's talkW replaced by 0 (Part 5's voice had ended).
- (fixer, 1 Dec) Counter corner (screen x>1440, y<188) vs Part 5's page: right-side doodles fill every box row to x ~1756, so a close keeps the corner clear only when its page band (fy-540/z .. fy-352/z) sits in the top margin (y < ~250, under the coral DATA/CHIPS loop whose top is y ~255) or in the clear band between boxes 1 and 2 (y 373-467). The framings below are solved for that; THE CLUES (page box 1018-1275, 180-256) is either wholly in with 24 px or wholly out. Do not move a view without redoing that sum.
- (fixer, 1 Dec) The host's right edge is x ~593 (chin pose): views that leave him out keep their left edge >= ~605 (box5, money_line, fight_line). RECORD (page 686-822, 389-431) is wholly in or wholly out of every view.
- (fixer, 1 Dec) The line leaves box 5 by its left edge (970,868) instead of swinging under it (so box5's column view can hold the swing); the stamps sit on the climb's top half (fight_line no longer pans the whole climb).

## To fix
none (clean 2 Dec)

## Fixed
- CHECK_LAYOUT 16 rows -> 0: box2 MOVE.push([1.9,1380,420]) (THE CLUES wholly in); box5 one column view {a:[1.46,1262,527], b:[1.47,1262,526]}; host_verdict hand([2.0,510,395]) and market_turn {a:[1.95,505,390], b:[2.05,505,386]} (THE CLUES out, bell under the counter); brake_box push([2.0,1440,425]); money_line pan([1.5,1260,470],{d:30}); fight_line {a:[1.95,1100,422], b:[2.05,1100,420]}; ALL 5 cue to (745,800).
- Bell under/against the counter in host_verdict + market_turn: re-framed lower/left, bell top >= 40 px under the counter, no struck row across it.
- Counter over box content in box2/box3/box4/brake_box/money_line/fight_line: box3 x2.6 (fy 595), box4 pan x2.06 (fy 632) put the corner over the clear band between boxes 1-2; the others over the top margin (crops: 294.91, 297.61, 300.21, 317.41 clear).
- Bell cut by the left edge in brake_box/money_line: brake_box frames it wholly out (left edge 960), money_line wholly in.
- fight_line stamps size 30 -> 36, moved up the climb (LAWSUIT 805,650 / FTX 800,565 / PENTAGON 780,478); market_turn's capped marker clears PENTAGON (crop 322.61).
- (fixer, 2 Dec) The counter is the ledger at x>1440, y<188; rows stand ~20 px apart (no clear gap), so box3/box4/box5/money_line/fight_line are framed x1.5, fx ~1262, fy <= ~490 (450 for money_line/fight_line): corner over the top margin, box 1 art whole. box3 {1.5->1.52, fy 478-480}, box4 {1.52->1.5, 482-488}, box5 {1.48->1.47, 488->492}, money_line {1.5, 450-452}, fight_line {1.5->1.55, 452-450}. Higher fy or x1.9+ puts the counter back over a row. This supersedes the older box3/box4 x2.6/2.06 notes.

- (main chat, 2 Dec) box2 now ends on box3's exact framing ({a:[1.46,1262,474], b:[1.5,1262,478]}; was MOVE.push 1.9 = a 1.27x near-jump into box3). box1 -> box2 is a clear size change; box2-box5 hold one framing while the highlight walks down. blockcheck 0 rows; main-chat look passed.
