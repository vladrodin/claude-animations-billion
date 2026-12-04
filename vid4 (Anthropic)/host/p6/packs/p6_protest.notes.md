# p6_protest.js (block I, prefix `pr`): draw helper notes, 1 Dec

## Built
- `protest_wide` (220.84-223.94, LEVEL.low wide z 1.0): officefront street, ANTHROPIC over the glass door; pr1 (330) + pr4 (1360) stand, back row prb1-4 (430, 660, 1260, 1490, y 800) behind; pr2 walks in from the left (-60 -> 560, V0 .. V0+1.86), pr5 from the right (1980 -> 1600); every placard goes up (prMid -> prUp) from "celebrating" (222.47 +0.05..0.38); first chant pump at "celebrating." end +0.45.
- `protest` (-227.41, MOVE.hand z 1.35): same crowd + a foreground row of heads (PROPS.heads); placards pump every 0.62 s (PR_BEATS); SAN FRANCISCO tag on "San" (224.49); 100+ slaps on "hundred" (226.16).
- `placard` (-230.17, MOVE.shake z 1.9 on 600,470): pr2's bust + her big placard BAN AI THAT / BUILDS AI; pumps + small jolts on "ban" 227.41, "AI" 228.04, "builds" 228.78, then +0.72 / +1.34.
- `signers` (-233.37, MOVE.pan z 1.05): a hall, two long tables (back one on a riser), 10 seated academics prA0-9 (front row x 330..1530 y 905 H 390 f 1; back row x+150, y 765 H 330 f -1), a long statement strip along both tables with faint old signatures, the scroll end hanging to the floor at the left; they sign in turn (front/back alternating, left to right) from "Over" +0.12, every 0.29 s (pen in hand, reachPose onto the strip, signature strokes on); 90+ slaps on "ninety" (230.51).
- `pledge_fade` (-237.53, z 2.0 -> 2.07 on 1290,420 + jolt): Anthropic's office (drawPlace office + OFFO2, no ANTHROPIC wall sign), Part 5's NEW pledge frame (rpFrame 'new', same seeds 5060), the brake lever upright at the left (BRK); THEY SAY on "quietly" (233.37); the frame's words fade to 50 % on "weakened" (233.75); the quote card slides on at "pledges" (234.78), pin, "NOT A SAFE / AI COMPANY" (exact words) type on 235.10 / 235.26; BIG BEAT 235.60 (= "pledges." end 235.15 + 0.45): coral underline under AI COMPANY lands, drum-impact-subtle -10 + stamp-thud -22 + camera jolt 5; 90+ ACADEMICS AND AI-SAFETY EXPERTS writes 236.02; NOVEMBER 2026 in the band 236.70; card on screen 2.75 s.
- `no_comment2` (-239.38, MOVE.push z 3.1 on 960,650): close on the glass door, ANTHROPIC band above; placard reflections bob in the glass on the beats; tag ANTHROPIC: NO COMMENT on "declines" (238.07+0.05); a blind rolls down behind the glass on "comment" (238.72 -> 239.05). End: door shut, blind down.

## Decisions
- {serious}, aim sympathy: no gag, no comic poses, no emotion sounds used (allowed: quiet ones only). Protesters 'prSet' (fedup without steam, determined) once their placard is up; academics 'deadpan'.
- Placard words: only the protesters' chant BAN AI THAT / BUILDS AI; other placards are a coral X or unreadable marker scribbles (no invented slogans).
- (back row removed 1 Dec, see below) The heads row is scenery (always drawn, not in ppl / castOn); the front four + the ten academics are story people.
- pledge_fade: the office drawn with drawPlace (not officeView) so the ANTHROPIC wall sign (1680,302) is not cut by the frame edge / near the counter; the lever is drawn upright ({payoff: brake3}: the brake beside the weakened pledge). Kit pledge (option ' ') is covered by the copied frame.
- The quote card is in page coordinates (moves with the camera push), placed so the frame's OUR PLEDGE title stays visible above it.
- Beds: road-traffic + crowd-talking (bedGain -47, the chant) from V0(protest_wide) to V1(placard), and again over no_comment2 (back on the street); none in the hall or office (the row names only the street beds).
- Big beat: 235.60, card underline, 'drum-impact-subtle' -10 + 'stamp-thud' -22 (the pause after "pledges." runs to 237.35, so it is clean).

- (fix 1 Dec) Marks: pr1 365 (walks in -60 -> 365), pr2 620 (stands), pr4 1310, pr5 1550 (walks in 1980 -> 1550). They are boxed in by the framings:
  `protest` MOVE.hand 1.33 (pr1 / pr5 wholly in), `placard` shake 2.2 on 675,470 (pr1 + pr2 busts, pr4 out), `no_comment2` push 4.3 on 960,680
  (pr2 / pr4 fists and sticks wholly out). Moving anyone, or a zoom, brings back CUT / contact rows: recheck all three views together.
- (fix 1 Dec) No back row: wherever prb1-4 stood their heads met the front heads / raised fists, or the street's edge (ROOM x 80..1840) or a
  closer view cut them down the side. The crowd's size = walk-ins + `protest`'s foreground heads.
- (fix 1 Dec) Raised pose prUp r = [0.12, -0.25] (the kit's cheer arm, beside the head, not over the face). The sign is drawn at prHand()
  (handOf with life()'s rot / sy) + f*0.02H, so the stick runs into the drawn fist.
- (fix 1 Dec) Face EXPR.prSet = 'fedup' without its steam puffs (block-local; puffs were comic for {serious} and sat on the sticks).
- (fix 1 Dec) pr2's placard 240 x 140 (fs 34) so it clears pr1's; signers: front x 240..1560 step 330 (y 905 H 380), back x+165 at y 700
  H 300 on a raised back table (top 560); the back row signs 12-52 px in front of its own body.
- (fix 1 Dec) Card x 1165 (clear of the wall clock), its pin at the top RIGHT corner (clear of NOVEMBER 2026); THEY SAY at 930,522.

- (fixer 2, 1 Dec) The far crowd (`prFar`, PR_FAR) is scenery: cast prc0-5 (hazed tones), never in ppl / castOn, drawn before the front four.
  Geometry: the front heads fill the y 460-650 band, and the far feet can't go above the building base (760), so far heads cannot sit
  "higher" than the front heads; they sit in the same band, either clear (the side groups, x < 260 and > 1660) or decisively half
  hidden behind a front head (460 behind pr1, 712 behind pr2, 1205 behind pr4, 1395 behind pr4): never tangent. Signs only in the side
  groups (in the middle they stacked behind the front four's). Door x 780..1140 stays clear. Cheats: `placard` drops x < 260 (frame-edge
  slivers), `no_comment2` drops the two 'door' ones (they would sit at its frame edge). Moving any far x needs a crop on every street view.

## To fix
none (clean 2 Dec, jump-cut fix: `protest` = MOVE.hand [1.9, 1340, 590], a 1.9x close on pr4 + pr5; pr1/pr2 are out of frame there, 1.6 centred or on 1235 gave CUT rows; SAN FRANCISCO tag 1010,486, 100+ at 985,388 (upper left glass, clear of every face, placard and the counter); protest -> placard shows other people, not a near-jump; whole block 0 rows)

## Fixed (1 Dec, fixer)
- CUT protest (pr1 left / pr5 right): marks 365 / 1550, zoom 1.35 -> 1.33.
- CUT no_comment2 (pr2 left / pr4 right): push 4.3 on 960,680; marks 620 / 1310 put their fists and sticks wholly out; tag moved to 775,782.
- CHECK_CONTACT protest_wide pr1-pr2: pr1 now walks in (to the nearer mark); pr2 stands; nobody crosses.
- CHECK_CONTACT signers: rows spaced (330 / +165) and the back row raised (y 700, table top 560), back-row signing in front of its own body.
- Crowd too tight / two-headed / stacked placards / left face cut in `placard`: back row removed, marks spaced, pr2's placard smaller, placard reframed (2.2 on 675,470).
- pr2's fist off her stick + arms over faces: prUp beside the head (kit cheer arm), the sign follows prHand() (life rot/sy) + 0.02H; crop 228.79: stick into the fist.
- no_comment2 back-row people at the edges: back row gone; the 4.3 close shows no one.
- pledge_fade pin on NOVEMBER 2026: pin to the top right corner (crop 237.38 clear); card moved to x 1165 (it also overlapped the wall clock).
- THEY SAY vs the lever knob: tag at 930,522; crop 233.52: clear of the whiteboard ledge and the knob (36 px).
- Seam H -> I: crops 219.5 vs 220.99: counter `$2,010,000,000,000` circled + H's tape strip, `$965,000,000,000` struck: identical.
- Placard grips (protest_wide / protest / placard): crops 223.79 and 228.79: each stick runs into its fist. Blind landing: crop 239.1: the bar sits on the door's bottom frame.
- Also: the protesters' 'fedup' steam puffs (comic, sitting on the sticks) replaced by prSet (no puffs).
- (fixer 2) Crowd read as 4 people: added `prFar` (14 hazed far protesters, cast prc0-5, scenery, H 260-282 at y 776-798) behind the front four; blockcheck 0 rows; crops 222.39 / 225.68 / 227.25 read as a crowd, no far head tangent to a front head.
