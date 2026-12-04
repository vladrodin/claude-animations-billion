# p6_ftx.js (block L) notes, draw helper, 1 Dec

Real view times (timeline.js; the task brief's were 1 s early): slide 277.50-277.74, orange_tag 277.74-279.83, estate_cart -282.59, value_now -285.05, two_tags_end -288.36.

## Built
- orange_tag: close, hand-held [2.0,760,430]->[2.06,760,424], dark exchange (exchangeView state 'dark', taped BANKRUPT door) with a faint ceiling light; an orange tag (FTX slice orange, the coral slice wedge drawn on it) drops in on a string on "FTX's" (278.31); $500M IN writes on "five" (278.93), $1.3B OUT on "million?" (279.37).
- estate_cart: medium pan [1.5,860->1010,640]: Part 4's cash cart (esCart look copied: 3 stacks + top bundle, ~$1.3 BILLION card) at x 820; SOLD cue slaps on the floor on "Sold" (279.86); a rope from off right snaps taut at 280.03, the cart jolts and rolls (ease-in) out of frame right by 282.37; 2024 tag on "2024." (281.01).
- value_now: close, hand-held on THE tower's board [2.0,960,470]: towerView time 'grey', board '$82.78', sticker '$83', peel 0.45 (corner flutters on gusts at 282.67 and "Anthropic" 283.92); coral loop round $82.78 + LOW cue on "low," (283.00 / 283.12).
- two_tags_end: wide dark exchange [1.0,960,540]->[1.05,930,540]: tiny $18 BILLION tag (sgTag look, s 0.9, x 560) already hanging; giant $1.5 TRILLION tag (s 3.3, x 1180) drops in on "over" (285.13); ×80+ writes between on "eighty" (285.36); arrow small->giant on "times" (285.71); loop round the small tag on "price" (286.37); 2023 tag on "2023." (287.39); BIG BEAT 288.24: the giant tag jolts down 30 px on its string + burst lines + camera hit (drum-impact-subtle -8, wood-hard-hit -16, paper-flick -18).

## Decisions
- No people, no host, no gag, no emotion sounds, NO bed (the dark exchange is empty; Part 4's crowd-talking bed was its customers' murmur, nobody is here).
- Big beat: the row wants ~0.45 s after "2023." but "2023." ends 288.21 and the view ends 288.36 (page turn next). FX.beat = min(end+0.45, V1-0.12) = 288.24, which has the word in the 0.45 s before it: the main chat should add a ~0.6 s pause after "2023." in part.json (a6_ftx_1); the beat then moves itself to 288.66.
- value_now: K is still a stub; peel now follows K's AS BUILT (~0.94 + flutter + glass patch); keep it in step with K if K changes. The board is static (no flip in L), so the kit flipBoard early-text issue does not arise.
- FTX orange = hexMix(PB.coral, PB.marigold, 0.42); the slice wedge on it = coral (Part 2's slice).
- Tags copied from p5_seriesG.js sgTag (fxTag), cart from p4_estate.js esCart/esBundle (fxCart/fxBundle, same seeds).
- Active views: orange_tag hand, estate_cart pan, value_now hand, two_tags_end a/b differ + hit.

## To fix
none (clean 1 Dec 2026)

## Fixed (fixer, 2 Dec preview watch)
- orange_tag tag text unreadable at the cut: tag now drops at "FTX's" start - 0.3 (278.29), $500M IN writes at start - 0.14, $1.3B OUT at start + 0.06, write rate 70; both lines fully written by 278.9 and hold ~1.2 s to the cut at 280.13. Write sounds moved with the lines (they use FX.in500/out13). Blockcheck whole block 0 rows.

## Fixed (fixer, 1 Dec)
- CHECK_LAYOUT x4 (SOLD/2024 overlap, busy, frame edge): camera lowered to [1.5,860->1010,700]; SOLD (560,992) and 2024 (800,996) sit on the page strip under the room, inside the frame for the whole pan, 0 rows.
- Cart through the table: cart now starts at x 520 (clear floor left of the table), deck 822 (wheels 914, just nearer than the table foot 912, above the room edge ~930); rope slack follows. Seen at full size parked (279.98) and rolling past in front (281.21).
- two_tags_end arrow (y 716): checked at full size, clear of ×80+ and the table top; left as is.
- K -> L seam (fixer 2, 1 Dec): value_now peel 0.45 -> fxPeel (0.94 + K's 0.04 flutter, gusts slap the corner down and back) + fxRipGlass (K's glass patch copied); crops of 283.82 / 282.74 beside K's 264.30 / 277.45 read the same, blockcheck 0 rows.
- Beat: with the +0.6 s pause FX.beat = 288.66 by itself; stills 288.68 / 288.76 / 288.81 show the jolt, burst lines and hit.

## Main-chat decisions (1 Dec, after the draw)
- DONE by the main chat: part.json pause_after a6_ftx_1 +0.6 s; timeline rebuilt (END 334.36 s; only views after "2023." moved: M and N, not built yet). Your packs re-made. The big beat should now sit 0.45 s after "2023." by itself: check it with a still on the beat.
- value_now's peel follows K's AS BUILT (done: ~0.94 + slRipGlass copy).
