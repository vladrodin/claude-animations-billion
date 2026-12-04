# p6_open.js (block H, prefix od): draw helper notes, 1 Dec

## Built
- `tower_morning` 207.02-210.29: LEVEL.low [1.4, 960, 620] (hard cut from G's record: board display ~730 px vs G's ~460, people ~1.5x), tower `time 'morning'`, board '$83.00', $83 sticker. Crowd odC3 500 (sleeper), odC1 640, odC2 880, odS2 1300, odS1 1500. NOVEMBER 19, 2026 swipeLabel on "next" (207.29). odC2 watch 207.37, points up on "trading" 208.63; odC1 phone up on "shares" +0.2, shutter 208.88; odS1 tie 207.82, raise 208.73; gag: odC3 asleep standing (zzz, snores 207.47 / 208.77), odC1 turns 209.18 and elbows him 209.43, he wakes 209.47 (gasp, ~8 dB under), odC2 laughs, odS2 nods 209.77.
- `clock_noon` 210.29-212.69: own insert (the tower's glass facade at the entrance), pan [1.06, 930 -> 990, 540]: clock r100 at (960,290) ticks 11:49 -> 11:50 on "noon" (210.61), sliding doors open 210.71, the queue (odS2 680, odS1 450, odW1 220, 230 px apart) walks in at 430 px/s from 210.86, hidden behind the right jamb (clip x < 1160).
- `board_111` 212.69-216.65: close [2.5 -> 2.56, 960, 366], hits at OD.hit. G's tile spin copied (odBoardSpin over a blank kit board): spin from "one" +0.12; '$111' + the blank last cell land on "eleven" (213.19-213.53), '.' 214.46, '5' 214.64, '0' = BIG BEAT 214.82 (0.45 s after "fifty." 214.37; "That" 214.97): drum-impact-subtle -10 + key-single -14 + sparkle-arcade + sparkles round the board + backs of 6 heads (screen space, bottom) throw arms up + vox-ahh. Phones go up on "values" (215.42) and "Anthropic" (216.04) with shutters.
- `value_2t` 216.65-220.59: wide [1.0 -> 1.03] hand 1.4, jolt on hit2. Host 'A' entry on p5's step-stool (copied: x 1660-1830, top 800), RIGHT, f -1, H 600, springs up at +0.02; the paper strip unrolls under the counter 216.75-216.95 (tabs 216.77 / 216.95), the ledger writes $2,010,000,000,000 at T2T+0.3 (p6.js), his pen aim follows it; shocked whoa 217.51 ("trillion." +0.3); hit2 218.155 (middle of the 0.41 s gap between "trillion." 217.95 and "Two." 218.36): coral ring + sparkle round the value, stool bounce, drum; excited whoa; 2 TRILLION cue slaps on "Two." (218.36); crowd (odC3/odC1/odC2, same marks as tower_morning) cheers on hit2 and after "Trillion."; stool bounces on "Trillion." 218.96.

## Decisions
- Crowd looks = G's ipC1/ipC2/ipS1/ipS2 copied under od (same colours/outfits); odS2 moved 1730 -> 1300 (1730 is cut by the 1.28 framing). Pavement 1000-1450 kept clear except odS2 (body edge ~1245, sticker ends 1240). The suits go in at noon, so value_2t shows only the three on the left (same spots as tower_morning: STAY).
- Tape strip + its ring live in H's LEDGER_FX (screen coords, x 1452-1896, y 114-192), KEPT to the part's end; the ledger is drawn AGAIN on top of the strip inside that FX with `LAYOUT` set to null for that pass (no duplicate 'counter' box). The ring fades at T18T. Do not move the strip's drawing to the world: it has to persist in every later view.
- No climb (unlike p5): the strip must be on before the ledger writes at T2T+0.3, and the view starts at T2T. No upward hops: the stool + host dip down instead (odBounce).
- (fixer) The host's arm reach (0.27H) can never rise above his own head top, so a host whose head is UNDER the strip cannot touch it: he stands BESIDE the strip (left of x 1452, facing right) with his head at strip height. He cannot follow all 18 characters: the pen starts it and the number runs on past his reach (the shocked whoa). Keep the strip unrolling left -> right from his hand (tabs at the left end first).
- (fixer) clock_noon walkers never enter at a frame edge (CUT check): they come out from behind the foreground column.
- '$111.50' has 7 characters in the kit's 8 cells: the kit puts it with pad 0 (left, empty last cell). OD_NEW = '$111.50 ' matches that so the hand-over from the spin to the kit board does not jump. J opens on the kit's '$111.50' too, so keep the kit string.
- No bed (G's road-traffic runs to V1('value_2t')).
- The kit car (tower life) drives by with no sound, as in G.

## To fix
none (clean 2 Dec 2026: tower_morning now LEVEL.low [1.4, 960, 620], board display ~730 px vs G's ~460 (closer, people ~1.5x bigger); whole-block blockcheck 0 rows). Older: blockcheck 0 rows; sheets 1-3 and full-size crops (nudge 209.43, queue 211.3/211.49, phones 216.5, host 216.98/217.2/217.7/218.62, 2 TRILLION) looked at.

## Fixed (fixer, 1 Dec)
- NOVEMBER 19, 2026 layout row: tower_morning framing LEVEL.low [1.4, 960, 620]; tag at (64,84).
- 2 TRILLION layout row: cue moved onto the paper margin above the inset, (380, 98) size 70.
- odC3/odC1 heads: odC3 moved 500 -> 400; odC1's elbow is now a reachPose (odNudge, fist on the sleeper's chest at world 490,700), key at OD.nudge - 0.35 so it lands ON the nudge (crop 209.43).
- Sleeper reads: slumped (hop 0.045H, rot 0.11), head down, bigger Z's (58) starting at his cap.
- clock_noon: tighter [1.2, 940 -> 990, 520], clock r145 at (960,240) (B_FOCUS updated).
- clock_noon crowd: 5 walkers (odS2 630, odS1 400, odW1 170, odW2 -60, odW3 -290, 230 apart) - the second wave walks out from behind a foreground stone column (world x 90-290); ppl only once past the column; steps start when each walker comes out.
- clock_noon 210.44: lead moved off the left jamb (630, body edge < 734); left jamb now drawn BEHIND the queue (it was drawn over them).
- value_2t pen arm: host moved LEFT of the counter column, facing right (feet 1320,655, f 1), head beside the strip (x < 1452, top ~55); his pen hand holds the strip's left end while it unrolls right, then chases the write-on until his arm runs out (the number outruns him -> shocked whoa). Whoa keys use whoa1 (back hand down) so nothing covers the board's right end (CHECK_COVER 217.7).
- board_111 '$111.50' left in the cells and value_2t's 0.2 s hit: kept per the main-chat decisions below.

## Main-chat decisions (1 Dec, after the draw)
- Times: timeline.js is the truth (tower_morning 207.02-210.29 etc.); the brief's numbers were the old ones.
- value_2t's hit stays ~0.2 s after "trillion." as a smaller accent (the block's BIG BEAT is board_111). No part.json pause: it would shift the finished blocks I..N and J.
- '$111.50' left in the 8 cells: keep (matches the kit and block J).
