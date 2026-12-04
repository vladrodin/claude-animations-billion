# Block K Slide (p6_slide.js `sl`): draw notes (1 Dec)

Views are 1 s later than the brief's list (timeline.js): tower_grey 258.02 .. analyst_signs 277.50. All times are word-relative.

## Built
- tower_grey (258.02-259.87): wide, hand-held [1.0]; HARD CUT from J's office. Grey tower, board ` $97.17 `, $83 sticker on. A gust tumbles confetti (V0+0.06), sweeper slSw (1700, 905, facing left) sweeps every 0.8 s, the coral balloon on the bollard (560, 885) deflates and drops on "last." (slDefl 259.27, lands ~260.0).
- calendar_5 (-261.72): desk top, p6.js deskCal NOV 2026, five pages tear off 19 -> 24 (flips from V0+0.1, step 0.1; lands 260.53 with a small shake); torn pages tumble off up-right; NOVEMBER 24, 2026 tag on "November" (260.19).
- board_82 (-264.45): close on the board [2.1 -> 2.15, 960, 470], hand-held. Tiles 2, 3, 5 flap from "under" (261.91), tile 6 spins; sticker corner twitches on "debut" (262.47); BIG BEAT slHit = "price." end + 0.45 = 263.54 (before "That's" 263.69): last tile lands '8' + sticker rips to peel 0.7 + jolt 6; sounds key-single -14, drum-impact-subtle -10, paper-page-big -16. Corner flutters after (paper-flick 264.14).
- value_15t (-266.69): the square wide [1.0 -> 1.04]; host B pop-up LEFT (x 230, H 1050), sympathetic -> cringe at T15T+0.3 (counterReaction wince shake), out at V1-0.62 (before "Reports"). Counter lifts to $1,500,000,000,000 (p6.js LED); K's coral circle (seed 6781) at slCirc 265.49, kept to the part's end (checked in a crop: it draws round the new value).
- sell_slip (-268.90): desk insert, seven SELL slips (3,378,378 / SHARES) fan out like cards from a stack, from "Reports" (+0.1, step 0.14); cue 3,378,378 SHARES EACH slaps on "each" (267.56).
- slip_value (-272.61): closer on the fan [1.6 -> 1.66], hand-held; approxCue ~$280 MILLION on "two" (268.90); a ~$280M sticker pops onto each slip from "million" (step 0.15); the slips flutter after "shares." (271.42).
- banks (-275.28): panelled room, long desk; bankers slB1 640 / slB2 960 / slB3 1280 (feet 910, H 460, clipped above the desk's back edge y 715 except a box round the writing hand) sign one flattened slip each in turn from "planned" (272.63, step 0.33); PLANNED tag on "planned"; slB3 coughs into his fist after "debut." (273.98, throat-clear -30), the other two glance at him; slB1 slides his slip in (274.68).
- analyst_signs (-277.50): the square [1.28 push, 750, 560]: board $82.78 + the peeled sticker behind; an1 250, an2 440, an3 1360 (p6.js). Tag CANACCORD GENUITY · BROKER on "Canaccord" (275.30); an3 raises his eyebrows at the board on "still"; an2 lifts the BUY card on "rates" (276.36), card kicks on "buy" (276.89); an1 deadpan nod after "buy." (277.17).

## Decisions
- Board tiles drawn here (slBoard = J's czBoard approach, kit board passed as 8 spaces); tile ink #E9D9A8 = the kit's unlit (grey) board colour so L's kit '$82.78' board matches. Spin cell 6, as J.
- Sticker peel uses the kit's o.peel (0 -> 0.08 on "debut" -> 0.7 on the hit, + wind flutter), kept peeled in value_15t and analyst_signs (L's value_now shows it peeled).
- No G crowd: five days later the square is empty but for the party's leftovers (confetti, the balloon) and a sweeper: "the party doesn't last" is shown, not a gag (no gag allowed in K). The sweeper is only ever wholly in (wides) or wholly out (board close, analyst_signs).
- analyst_signs is staged at the tower so the deadpan BUY sits under the $82.78 board (the understatement joke); only an2 holds a sign (row: "one holds up a sign BUY").
- Beds: road-traffic V0(tower_grey)..V1(value_15t) (one bed across the calendar insert, no restart at board_82's cut) and again over analyst_signs; none in the desk inserts / banks (row names only road-traffic).
- Host LEFT per the row and the Characters table (script says "under the ledger"; the row says LEFT): he faces right, looking up (lookAt 0.85) toward the counter.
- Views made active: tower_grey (hand), calendar_5 (shake), board_82 (hand + hit), slip_value (hand), banks (pan) = 5 of 8; never 3 plain in a row.
- Emotion sounds: only slB3's quiet cough (row: "a banker's quiet cough in a gap at most"); host none.

## To fix
none (clean 1 Dec 2026: blockcheck 0 rows, all 4 sheets + full-size crops looked at)

## Fixed (fixer, 2 Dec)
- slip_value: frame [1.3 -> 1.38, 960, 560] (was 1.6 -> 1.66: left chip cut); fan breathes (+-0.022 rad, outer slips most) so it moves all 3.7 s. Both end chips inside the frame (stills 271.0, 272.7).

## Fixed (fixer, 1 Dec)
- CHECK_CONTACT banks: bankers spread to 540 / 940 / 1380 (slips 640, 1040, 1280); window moved to 1300, 300, 300 x 260 (clears the counter).
- CHECK_CONTACT analyst_signs: an1 moved to 190.
- Sweeper: broom top now in front of him (x + f*34, 0.62 H) and the handle + head drawn after the figure, through both fists.
- calendar_5: torn pages start at the page's own spot and fly right and down (py = page centre - 120d + 800d^2): never near the counter.
- board_82: frame [2.0, 975, 434] -> [2.04, 975, 431]: the board band sits below the counter; sticker still in frame.
- board_82 rip: peel 0.94 (flutter +-0.04) + slRipGlass paints the glass over the kit's offset coral in the cut corner. L must follow (see CONTINUITY AS BUILT).
- board_82 spin digits '3615920947' (no 8): $82.78 completes only on the hit.
- Fan: pivot (960, 1280), R 700, 0.24 rad a slip; number, SHARES and the ~$280M sticker moved to the slip's left (visible) part: all seven read.
- BUY card: drawn before an2 (her fist on its corner), hand target 588, 520 (clear of her head); edge-on at her side before the raise (scale 0.16 -> 1).

## Main-chat decisions (1 Dec, after the draw)
- Times: timeline.js is the truth (tower_grey 258.02 .. analyst_signs -277.50).
- K -> L seam: block L (p6_ftx.js value_now) opens on the board '$82.78', time 'grey', the $83 sticker peeled ~0.45. Keep K's end on that peel (or, if you must change it, write the exact value into your AS BUILT row so L can follow).
