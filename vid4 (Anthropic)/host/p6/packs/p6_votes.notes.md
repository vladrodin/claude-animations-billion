# p6_votes.js (block F, prefix vo): draw notes (1 Dec)

## Built
- `ballot` 156.87-161.26, medium, hand-held ([1.45, 750, 600]): the ballot box (glass, in front of chair 2) falls onto the table at "filing" +0.05 (157.19);
  the two waiting buyers (voB1 at x 400, voB2 at x 205, each holding a small grey share) raise their brows; "?" pops right of the gauge at "question" +0.1;
  chair 5 creaks round on "who" (159.45); IN CHARGE? slaps on the wall on "charge" (160.08).
- `buyers` 161.26-165.80, wide, slow pan; host A corner RIGHT (x 1700, H 880): thinking present from the cut ("Buyers"), points at the box on "not".
  voB1 tosses his share (release 161.43, lands in the slot 161.93, on "shares"); SHARES writes + ticks; voB2 lobs his (162.29 -> 162.84, on "control");
  CONTROL + cross on "not"; voB1 shrugs "hm" at 163.32 (gap after "control."); a third grey share flies in from off-frame left (163.99 -> 164.59,
  the queue goes on past the frame) over voB2, who ducks (the gag). The box ends 15% grey (barely fills).
- `small_stack` 165.80-168.12, insert (shake): the boardroom table side-on; the founders' 4-sheet stack, FOUNDERS tag 165.92; SMALL PART on "small"
  (166.24); the 30-sheet pile drops in and thuds on "part" (166.59, camera jolt, small stack hops); its top sheet slides off at 167.72 (gap after "Anthropic.").
- `gold_share` 168.12-172.56, close, hand-held ([2.4, 1020, 600]): the gold FOUNDER LLC box slides in to the front of chair 5 (168.17-168.62);
  FOUNDERS tag on "own" (168.78); lid pops on "special" (169.70), a gold share rises and hovers, flies into the slot after "share." (170.85 -> 171.30);
  the box fills gold to half (171.30-171.80, ding).
- `half` 172.56-176.12, medium on the wall gauge ([1.5, 1135, 470] -> [1.55, 1125, 465]); host B pop-up RIGHT (x 1690, H 1100), shocked whoa from the
  cut ("fifty"), AIM at the needle on "voting". Needle swings to 0.485 from "fifty" (172.56), 50.1% writes (172.61), it trembles; BIG BEAT: the needle
  slams past the half line at 175.73 (= "power." end 175.28 + 0.45; "And" starts 175.76): gear-metal-lock -10 + drum-impact-subtle -8 + wood-hard-hit -14,
  frame jolt, the gold side flashes; coral loop round 50.1% at 175.81.
- `trust_keys` 176.12-178.40, close, pan ([1.9, 985 -> 1035, 640]): the four trust keys (1-4 on chairs 0, 1, 3, 4); LONG-TERM BENEFIT TRUST on "trust"
  (176.18); keys swing in a ripple on "2023" (176.75) and again in the gap (177.60).
- `board_tally` 178.40-182.18, insert, hand-held: BOARD SEATS card writes on; 7 chair icons (4 slate, 3 light); 4 ticks across "elects most of the board"
  (178.45, 178.76, 179.11, 179.62); bracket + MOST PICKED BY THE TRUST (179.90); the gold FOUNDER LLC box pops on "votes" (180.46); gold loops round
  seats 5-7 on "decide", "who", "fills" (181.00, 181.42, 181.76).
- `other_seats` 182.18-184.35, wide, LEVEL.low([1.02, 960, 540]): gold FOUNDERS plates pop onto chairs 2, 5, 6 (182.22, 182.42, 182.72); voB1 looks
  up; the head chair (6) creaks round on "certain" (183.32); voB2 nods; the gold in the box glints on "matters" (183.94).
- Bed: office-ambience (part level) ONE bed V0('ballot') -> V1('other_seats'). Emotion sound: only voB1's vox-hmm (scratch) at 163.32.

## Decisions
- Room = Part 3's boardroom exactly: kit `boardroom` with `chairs: 0`, the 7 chairs redrawn at trCX spots (voChair = trChair), Part 3's 4 keys on
  chairs 0, 1, 3, 4 numbered 1-4 (voKey = trKey; trK used chairs 0, 1, 3, 4), the pendant lamp on (voLamp = trLamp). Board = 4 trust + 3 others,
  so the tally card is 4 ticks + 3 gold loops and other_seats plates go on the 3 un-keyed chairs (2, 5, 6).
- The ballot box sits in front of chair 2 and the gold box in front of chair 5 ON PURPOSE: those are the only two places on the table that hide no key.
  The gold FOUNDERS plates stand on a short stick above the chair tops so chair 2's plate shows above the box.
- The gauge is a fixed wall prop (over the framed print) in EVERY room view from the start, needle at 0 until `half`, then 50.1% + loop kept
  (so nothing pops at the cuts; it also sets up the payoff in the wides).
- Buyers queue on the far LEFT (x 370 H 420 / 175 since the 1 Dec fix: voB1 right edge 471 < trust_keys left 475 < key 1 at 500; spacing 195 = no contact; ballot left 60 < voB2 left 77) so every later framing either holds them wholly or leaves them wholly out: gold_share and half frames
  were chosen for that (left edges > 480). They TOSS (not reach) because a buyer next to the box put his head over it; the third share from
  off-frame left implies the queue goes on. The gag = voB2 ducking that share (sounds -30/-34, ~8+ dB under).
- Host: buyers A corner RIGHT (row), half B pop-up RIGHT (gauge on the left wall). No emotion sounds on him.
- Block-local cast voB1 (suit) / voB2 (sweater, petite), seeds 611/612; poses POSE.voWind / POSE.voLob.

## To fix
none (clean 2 Dec 2026)

## Fixed (fixer, 1 Dec)
- CUT half / trust_keys voB1 at the left edge: buyers moved to voB1 x 370 H 420, voB2 x 175 (spacing 195 kept); half a/b [1.5, 1150, 470] -> [1.55, 1140, 465]; trust_keys a vertical pan [1.9, 982, 660] -> [1.9, 984, 618] (voB1 wholly out, key 1 wholly in).
- ballot frame moved to [1.45, 722, 600] (voB2 wholly in after the move), IN CHARGE? to x 1210.
- CHECK_CONTACT buyers (shrug hand on voB2's face): plain 'scratch' head-scratch, hand on his own head.
- gold_share lid through FOUNDERS + layout row: tag moved onto the table front (1150, 775); gold share hovers at (1130, 545); the lid shuts again 0.3 s after the gold fills (soft wood hit), so it no longer pokes through chair 5's plate in other_seats.
- other_seats plate over the 50.1%: gauge box bottom 582 -> 502, 50.1% + loop moved ABOVE the gauge (760, 246); plates at y 536 on a shorter stick (show above the box lid, clear of the gauge).
- half AIM: aim point the gauge's top-right [970, 268]: the arm now rises up-left toward the gauge (crop 175.97).
- ballot box: s 0.92, outline lw 4.5, white glass glints, marigold slot plate; grey shares drawn as 3 small grey certificates lying in the bottom; gold layer on them to ~half.
- held shares: cert at the hand point, rot 0.5 (crop 161.2: in the fist).
- third share: size 0.2, start [40, 600], arc 110: flies over the gauge's white box (crop 164.4), clear of the "?".
- trust_keys tag size 30 at (1025, 530) (clear of the counter and the gauge).
- small_stack: 7 sheets + a propped certificate face (SHARE) on top; FOUNDERS tag left of the stack (250, 690).

## Fixed (preview watch, 2 Dec)
- ballot clock behind the counter: ballot frame [1.45, 722, 600] -> [1.2, 800, 600] (clock now left of the counter, crop 157.3 clear); other_seats LEVEL.low x 960 -> 925; buyers pan [1.04, 925] -> [940].
- buyers queue: three buyers in a row (voB1 x398 H310, voB3 x238 H310 new, voB2 x100 H300; smaller so they fit the strip left of the table without touching), each drops a grey share (VO_ALL: voB1, voB3, voB2, then 3 flying in from off-frame left: the queue goes on, voB2 ducks the first). Box grey 0.04 per share (6), still barely fills. Sounds per toss. Two rows deep did not pass CHECK_CONTACT.
