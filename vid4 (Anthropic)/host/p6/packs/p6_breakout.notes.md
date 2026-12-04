# p6_breakout.js (block C "Breakout"): draw helper notes, 1 Dec

## Built
- test_pen (63.66-67.05): hall wide, pan. Glass pen (kit `pen`) with its own TESTING sign hanging on strings + a door outline (690-800). Cage ajar with MYTHOS card exactly as B left it (static copy of smMesh/smRack). wk1 (B's end spot 1050, open padlock in right fist) walks to the roller door (1720) from `brA+0.3`, turns back left at arrive+0.2. Engineer `brEng` (x 300) arms crossed -> eyebrows up on "OpenAI" -> taps the glass on "report". Tag SUMMER 2026 on "summer".
- two_releases (67.05-70.97): desk insert, hand-held. Two PRESS RELEASE sheets slide in; tags ANTHROPIC / OPENAI at the view's first beat (+0.42/+0.62); ALARMING slaps on "alarming"; highlight on "models"; glass-box doodle on "tested", rack doodle on "setups".
- sealed (70.97-73.75): close [2.8,760,735] push. Caution tape strips slap on "sealed" and "off"; tag SEALED OFF after "off"; pen rack flares on "But"; glowing cable noses out under the door on "got out".
- cable_creep (73.75-75.61): close pan [2.6,830,720]. Cable slides across the floor and plugs into wall rack slot 6 (x 926) on "into".
- alarm (75.61-79.75): medium [1.6,1000,560] with jolt. Rack 6 lights go red one by one "into other organisations' computers"; BIG BEAT `BR_BIG` = "computers." end + 0.45 = 77.34 s (pause to "Anthropic" 77.69): beacon bursts on and spins; sounds message-pop -10 (blip) + wood-hard-hit -10 (rack thunk) + drum-impact-subtle -6, then a blip every 0.6 s.
- loose_cable (79.75-82.25): insert behind the pen: cable from the pen's back pane plugged into a wall socket; MISCONFIGURED on "configured"; coral loop on "wrong"; pulses from wrong+0.3; spark at the plug on "got".
- three_racks (82.25-84.97): another aisle, LEVEL.low; three racks, beacons on at three+0.05 / +0.42 / three end+0.3; tag 3 ORGANISATIONS on "organisations".
- pause_sign (84.97-90.05): close push [2.0,560,640]. Engineer flips the TESTING sign to PAUSED on "pausing" (`BR_FLIP0`); glow, red lights and beacon die (`BR_OFF`); his slump + quiet sigh in the gap after "tests."; note with the cold-open brake lever pops on "race", lever pulls back on "braked"; tag SEPTEMBER 2026 on "September".
- coxon (90.05-92.31): own hall-corner room, medium hand-held. Coxon (`brCox`, generic, beard, grey hoodie) behind a desk, typing; tag JACOB COXON on "Jacob"; closes laptop on "Coxon" end; side-steps and puts the laptop in a box on "both"; slump + quiet sigh after "labs,".
- coxon_door (92.31-94.17): close [2.1,1150,670] + jolt. He steps out of the hall doorway carrying the box (laptop edge visible), door swings shut on "quits" (`BR_SLAM`, the hall hum bed ends there); QUITS cue; shoulders drop on "writes".
- race_track (94.17-96.02): wide pan; two runners (rpRunner copy) neck and neck; finish line slides in from the right and glows, flares on "superintelligence".
- quote_coxon (96.02-98.52): dmCard-style card: header JACOB COXON, SEPTEMBER 2026; "…GAMBLING" on "gambling", "WITH OUR LIVES" (coral) on "with", underline after "lives".

## Decisions
- wk1 walks off to the roller door in test_pen so he is wholly out of every later hall close (he would otherwise stand right in front of rack 6, the alarm rack). brEng stays at x 300 all block.
- The PAUSED sign is a flip of a sign hanging on the pen since test_pen (no prop pops in; the engineer flips it).
- The "real rack" is wall slot 6 (x 926-1042), right next to the cage; the beacon sits on it from test_pen on (unlit), so nothing pops.
- three_racks, loose_cable, coxon, coxon_door are block-local compositions in the hall's colours (the main hall wall is full of the pen / cage / door).
- ANTHROPIC / OPENAI tags land at two_releases' first beat: the names are said before the cut (64.89-66.22).
- Bed: hall hum office-ambience lp 600 at bedGain -32, from slide:test_pen start to the door slam. Note: B's own hall bed ends at 63.41 and mine starts there: same file, a new entry (may audibly restart; B cannot be edited by me; the main chat may merge them).
- Copied under `br`: smMesh/smRack/smLabel/smLock (p6_summer.js), rpRunner (p5_rsp.js), dmCard (p5_demand.js).

## To fix
none (clean 2 Dec 2026)

- Fixed 2 Dec: cable_creep mv {a:[1.7,1000,680], b:[1.7,1005,560]}: ends on alarm's exact first camera (no jump cut), starts 1.65x below sealed's 2.8, MYTHOS sign clear of the counter throughout; brEng and wk1 stay wholly out; quote_coxon pin moved to card x+170 (bar's empty left part).

## Fixed (fixer, 1 Dec)
- CUT alarm brEng: alarm camera a [1.7, 1005, 560] / b [1.75, 1005, 552]: brEng wholly out left, wk1 + his lock wholly out right.
- CHECK_LAYOUT SUMMER 2026: tag x 110 -> 170.
- CHECK_LAYOUT ALARMING busy: cue y 165 -> 92 (on the clear paper above the desk, off the desk edge).
- CHECK_LAYOUT JACOB COXON: tag x 395 -> 450.
- pause_sign reach: sign BR_SG moved to (526, 574) (all views, it hangs there from test_pen); brEng's open hand lands ON its bottom-left corner (crop 85.12).
- pause_sign brake note: page (935, 600), scaled 0.8: on clear wall below the counter, clear of sign and tape.
- test_pen tap: fist knocks the pen's front glass at (428, 690), contacts at the two tap sounds (BR_TAP+0.08/+0.26), white ripples + ink knock ticks ahead of the knuckles.
- test_pen padlock: at the seam identical to B (same hand, same hang: B's own lock also hangs near the floor, crops 62.4 vs 63.7); from BR_W1.go his fist lifts to his hip (pose2 brW1R) so the lock rides clear of the floor while he walks.
- race_track: runners in separate lanes (y 745 / 868, x ~700 / ~870, lead swaps ±22), H 270/300, thick bent arms with hands and bent legs.
- coxon laptop: dark lid (#3E4552) with a lit mint screen and a soft glow: "closes a laptop" reads (crop 90.2).
- coxon_door carry: crop 93.24: kit carry, fingertips under the box, laptop edge on top: reads as held (kept, per main-chat decision).
- two_releases: settled sheets read PRESS RELEASE (69.0).

## Main-chat decisions (1 Dec, after the draw)
- Hall-hum bed at the B -> C seam (63.41): do not touch p6_summer.js. If the kit's bed entry can start at an offset into the file (seek/offset option), start C's entry where B's leaves off so the loop runs on unbroken; if not, leave it as is and say so here: the main chat merges the two at the sound pass.
- coxon_door carry: the kit's normal carry look is OK if the box reads as held (hands on its sides at full-size crop); don't redraw the kit carry.
- Bed offset (fixer, 1 Dec): kit_b/mix.py has no start-offset for a bed (it always plays the file from 0 with a 0.6 s fade in/out), so C's hall-hum entry stays as is: B's bed fades out at 63.41 and C's fades in there (a short dip). The main chat merges them at the sound pass.

## Fix 2 Dec (final watch): cable_creep start camera [1.7,1000,680] -> [1.7,1000,596] (cream paper strip along the bottom for the first ~0.6 s; checked at 73.76 crop, 0 rows). End unchanged [1.7,1005,560] = alarm start.
