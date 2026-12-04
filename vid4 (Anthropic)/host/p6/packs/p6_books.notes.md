# p6_books.js (block E "Books"): draw notes (scene-block helper, 1 Dec)

## Built
- prospectus (120.53-124.84): one of the floor's desks seen from above (deskTop '#C9CFD8': mug, a paper, a pen). OCTOBER 26, 2026 tag on "October" (121.00); the prospectus (teal cover, ANTHROPIC / PROSPECTUS) falls from "goes" (122.69) and thuds on "public" (122.99, camera jolt). The pen jumps and rolls, the coffee ripples, and the cover lifts a hair on "finally" (124.32).
- book_open (-126.79): hand-held z1.3. The cover swings open on "sees" (124.88); SALES (left page) writes on on "books." (125.50) and LOSS (right page) at 125.81; the ribbon settles.
- calendar_9 (-129.71): a deskCal pad on the desk; JAN..SEP 2026 tear off and fan out from "first" (126.81, every 0.16 s); a coral bracket under them on "2026" (127.96); the pad now reads OCT; the pad hops at 128.91.
- sales_col (-132.53): the SALES page. $33.24B writes on on "thirty" (129.74), NINE MONTHS on "billion" (130.24), a teal ring on "dollars" (131.51), an up arrow on "up" (132.05).
- bar_up (-136.12): a medium of a flip-chart easel on the trading floor (paper 1300-1800 x 380-800, page SALES). The 2025 bar is a stub; the 2026 bar shoots up on "twelve" (132.56) and the ~1,200% cue slaps on the floor at the left (132.58). On "loss?" (135.09) a dashed coral bar and "?" appear under the axis. tf3 types behind.
- loss_col (-138.44): the LOSS page. Grey/coral rows scrawl in on "One hundred four" (136.16, 136.36, 136.56) and a double total line on "billion." (136.92). BIG BEAT at 138.235 (0.45 s after "billion." ends at 137.78): -$104B stamps down (stamp(), t0 = hit - 0.12) with 'stamp-thud' -10, 'impact-big' -14, 'body-fall-heavy' -18 and a camera shudder (hits 10).
- pencil_far (-142.50): the easel's LOSS page (a thin coral top, a big pencil part in grey hatching, -$104B label) with the floor around it, LEVEL.low [1.7,1355,560]. Host A corner LEFT (x 250, H 880): thinking chin on "Don't panic"; from 139.53 his hand AIMs at the pencil part, with an eraser smudge + crumbs on "about" (139.69) and again on "billion" (140.32). ~$94B ON PAPER (approxCue) slaps on the pencil part on "on" (141.41); back to chin at 141.96; he sinks at 141.90+.
- ious (-144.34): a desk from above. Ten IOU slips land on a stack from "Some" (142.61, every 0.13 s); a VALUE meter (thermometer) beside it climbs one notch a slip.
- iou_turn (-147.71): closer, z1.6. The top slip flips on "turn" (144.36) and becomes a shareCert (sparkle burst at 144.72); it hops on "When" (145.62); the meter climbs on "climbs" (146.83).
- ious_up (-150.15): a pan, z1.2. The meter ticks on "IOUs" (147.90); six more slips land on the certificate from 148.07; the meter jumps with a 'coin-ding' on "more" (149.08).
- ledger_cost (-153.02): a ledger sheet (SALES $33.24B / COST / LOSS -$104B). The COST bar (grey hatching) grows from "count" (150.57) to "cost"; COST is ringed coral at 151.96; a small IOU slip slides in and tucks onto the bar end at 152.28.
- analyst_shrug (-156.63): the whole floor, LEVEL.high z1.0. an1 (front of the near desk, x 340) reads the open prospectus in his front hand; an2 (x 660) is beside him. Host B pop-up RIGHT (x 1770, H 1050) is confused; all three shrug on "business" (153.45; an1 +0.08, an2 +0.14). an1 turns a page on "shows" (155.08); an2 scratches her head with a 'vox-hmm' after "loss." (156.40). Gag: tf3 reaches (153.65), grabs (153.95), lobs (154.27), the ball bonks off the bin's rim (154.67) and lands on the floor (155.09), then tf3 shrugs (155.21). Its sounds are -32..-36.
- Bed: crowd-talking -38, ONE bed over the whole block (V0 prospectus .. V1 analyst_shrug).

## Decisions
- Floor copied from p6_filing.js (fl -> bk: board $965B, TVs, far desk redraw, the bin + A's old ball). No mailbox in E (A's prop only). Floor people in E: tf3 (far row, typing) and an1 / an2 in front of the near desk. tf1 / tf2 / tf4 / tfN are away: their spots fall under the host's A corner in pencil_far, or beside the analysts.
- Every insert is "one of the floor's desks from above" (deskTop in the trading desks' steel grey), so the bed runs unbroken.
- The easel (1300-1800) is the "big chart on the floor". Its page is SALES in bar_up and LOSS in pencil_far / analyst_shrug (it flips while we are on the loss_col insert). It stands right so the host's A corner LEFT has room, and so the B pop-up RIGHT in analyst_shrug may cover it, since it is not a keep box there.
- pencil_far's framing keeps an1/an2 wholly out (left edge ~790 page). Moving the analysts right or zooming out will put them in frame and cut them.
- Gag = A's paper-ball gag again, but this time it misses: it bonks off the rim, and tf3 shrugs, echoing the front shrug. It is only in analyst_shrug, after the front beat.
- LAYOUT_OK pencil_far for '   $94B ON PAPER': the row puts that tag ON the pencil part.
- an1's one-hand shrug pose POSE.bkShrug1 (the front hand keeps the book).
- Not done: the row's "analysts' gasp at -$104B". an1/an2 are off screen from 136.12 to 153.02, and a sound needs a visible action. Either a fixer shows them (for example a cutaway is not in the script), or the main chat drops it.

## To fix
none (clean 2 Dec)

## Fixed (fixer, 1 Dec)
- CHECK_CONTACT an1/an2 (5 rows): an1 moved 340 -> 270, an2 660 -> 680 (book ends ~501, an2's front hand ~554); pencil_far still clear of an2.
- CHECK_LAYOUT bar_up 1,200%: cue moved onto the chart's blank paper left of the 2026 bar (page 1450,560).
- CHECK_LAYOUT analyst_shrug $94B ON PAPER: LAYOUT_OK entry (the tag stays on the easel's pencil part; props don't pop at cuts).
- Host B in analyst_shrug: x 1800, H 1000, own pose POSE.bkHShrug (palms a bit higher than 'shrug'): head + near hand in frame, clear of the bin and the gag (H 1180 put his arm over the bin); keep box moved to the book [360,580,520,720].
- sales_col: framed on the SALES page [1.6,726,470] -> [1.66,728,474]; the $33.24B / NINE MONTHS / ring / arrow moved up 60 so the right page's LOSS header stays clear of the counter.
- loss_col: framed on the LOSS page MOVE.shake([1.6,1194,556]); the stamp lands whole (138.29).
- sales_col arrow: bold (lw 12), head starts 0.1 s after the shaft.
- bar_up "?" bar moved to x 1562 (clear of 2025 / 2026).
- pencil_far rubs: a pale wiped patch + grey zig-zag rub marks + pink crumbs; the host's pointing hand goes to each rub spot and wiggles (HOSTS aimScreen). Still a pointing hand (hostOutside always aims with 'point', no thumb pose).
- Red "?" count: tf3 shrugs 'raised' (3 "?" now).
- Gag crop-checked 154.4-155.3: arc in front of the easel, bonk on the rim's left, the ball now drops back to the open floor left of the easel (BK_BALLEND 1240,874), clear of the host.
- Big beat: hit = "billion." end + 0.28 (138.065, sounds with it), 0.38 s before the cut; pencil_far's easel page carries the same -$104B stamp (replaces the small label), so it opens on it.
- Analysts' gasp: dropped (main chat).

## Main-chat decisions (1 Dec, after the draw)
- The analysts' gasp at -$104B: DROP it (sounds only for what is seen; they are off screen then). Do not bring them in just for the gasp.
- Big beat -$104B: the cut comes only ~0.2 s after the stamp lands, so the result is a flash. Make it read without changing part.json/view times: land the stamp earlier in the pause (~+0.25-0.30 after "billion.", sounds with it) and/or let the next view open on the stamped -$104B still visible (same chart, the stamp already there). Take an extra still just after the hit to check.

## Fixed (2 Dec, preview-watch fixer)
- analyst_shrug: host B x 1850, H 600 (clear of easel text, '?' off the tag).
- prospectus: book slides in from the right from V0+0.6 (on desk by ~121.6), drops on 'goes', thud on 'public' unchanged.
- ious: 3 old slabs + a top slip already on the stack at frame 0 (stack base lowered 3 slabs for new slips).
- iou_turn z2.0->2.1 (clearly closer than ious_up 1.2).

## Fixed (2 Dec, main-chat look fixer)
- analyst_shrug: host B pop-up dropped (HOSTS entry + host:true removed); his 3 sweep-small sounds (pop-in, shrug, sink) removed. The analysts' shrugs (+0.1/+0.16), page, scratch+hm, gag keep the sound gap under 1.8 s. Corner clean at 153.47/155.12/156.78.
