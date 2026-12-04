# p6_pentagon.js (block D) — notes from the draw helper (1 Dec)

## Built
- label_off (98.76-101.29): close, hand-held, on the corridor's far door (redrawn bigger, with a glass pane). The SUPPLY CHAIN RISK sticker is on the door. The reader blinks red on "Winning". A red strike on "strikes" (99.55). The sticker peels on "label." (100.42), falls at 100.68 and lands on the floor at 101.03.
- door_shut (101.29-105.25): medium of the corridor's end, slow pan right. The door stays shut and the struck sticker lies at its foot. The reader blinks red on "doesn't" (101.31). NO RESTART slaps on "restart" (102.55). Through the glass, a CLAUDE badge lies on a desk; it is circled on "Claude" (103.61).
- ruling_desk (105.25-107.10): top-down on the grey desk, panning left. THE file (anthFile: risk, blocked and unlawful all at -100), the calendar on AUG, the phone. The official's hand comes in at 105.30. Tag LATE-AUGUST DEADLINE on "late" (105.50). The hand pushes the file aside on "deadline" (106.06, slideTo 0.4 s), lets go at 106.48 and leaves by 106.88.
- oct_calendar (107.10-109.42): close on the calendar (F_PNCAL [2.1,1380,480]), slow push. AUG to SEP to OCT, starting 107.12. Tag OCTOBER 2026 on "October" (107.20). The phone lights with a chat bubble on "official" (108.02).
- unplug (109.42-112.26): close, hand-held, on the screen wall (kit screen 3 = CLAUDE). A worker's navy sleeve comes in at 109.45, grips the plug at 109.85 and tugs on "Anthropic's" (110.58; the screen flickers). BIG BEAT at PN_POP = 111.71, 0.45 s after "products.", in the 0.64 s pause: the plug pops, sparks, the screen goes dark with a collapsing line, and the camera jolts. Sounds: pop-hard -8 + drum-impact-subtle -8 + light-switch -14 + tape-switch -14.
- bbc_desk (112.26-116.46): Part 5's newsroom, the same newsreader (pnNR = raNR look, seed 4801), medium, slow pan. REPORTED BY THE BBC on "BBC" (112.36). She squares her papers on "hears" (112.70). Worried face from "thing" (113.62). On "Claude" (114.88) she turns to the screen, and the dim Gulf map on it brightens as a CLAUDE chat icon pops (114.94).
- map_iran (116.46-118.42): the Gulf map on the whole panel (dark sea, one land shape, no borders or names), slow push. The icon pulses on "operations" (116.78). A coral ring round Iran and the tag REPORTED on "Iran" (118.00 / 118.08).
- calendar_back (118.42-120.30): the calendar close again (oct_calendar's framing, hand-held). A coral back-arrow draws on "until" (118.45). Five pages land back on over OCT (118.54-119.19). DAYS BEFORE slaps on "days" (119.04). End state: the calendar with a blank page on top, the arrow and the cue.

## Decisions
- The far door was redrawn bigger (870-1050 x 390-640, over the kit's 120x220 door) with a glass pane, so the badge inside can read. Only this block uses the corridor in Part 6.
- The sticker is struck, then peels off and lies on the floor: "the court struck the label down". The door stays shut and the reader stays red: "the Pentagon does not come back".
- The map is the studio's news graphic: the same picture is shown on the newsroom screen in bbc_desk and full panel in map_iran. There is no dotted line or route from Claude to Iran (it could read as a strike); there are no explosions, names or borders.
- Calendar months: AUG (the deadline) to SEP to OCT. calendar_back shows the OCTOBER 2026 month page; the ring's days (22 -> 15) are illustrative, not a claimed date (no date in the script); DAYS BEFORE carries the meaning.
- Beds: the row says "-44 (Part 5's Pentagon level)", but Part 5's Pentagon blocks (p5_lines / p5_side) actually use bedGain('office-ambience', -37) with lp 900. I used that, from slide:label_off through unplug as one bed. The newsroom bed (null, as p5_raid) runs over bbc_desk and map_iran. The Pentagon bed again under calendar_back.
- {serious}: no host, no gag, no emotion sounds.
- Hands: the official's sleeve is of1's grey with of1's skin. The worker is unnamed, with a navy sleeve and dark skin (#8D5A3B).
- Active views: 6 of 8 (hand ×3, pan ×3); oct_calendar and map_iran are plain pushes, never 3 in a row.

## To fix
none (clean 2 Dec 2026)

## Fixed (fixer 3, 2 Dec)
- door_shut pan a [1.7,990,520] -> b [1.75,1030,515]: the wall sign's "DE" is out of frame. ruling_desk: BLOCKED (size 46 at 100,100) and UNLAWFUL (size 40 at -90,160) are drawn in pnFile at offsets (anthFile there draws only SUPPLY CHAIN RISK); all three read; stamp times unchanged (all long since stamped).

## Fixed (fixer 2, 1 Dec)
- calendar_back: the calendar now shows its dated OCTOBER 2026 month page (days 1-31, Oct 1 a Thursday); a coral ring on the 22nd hops back one day at a time (from "until", 0.09 s a hop, wall-clock-tick -28/-30) to the 15th, shading the 7 days it passes. The blank pages and paper flicks are gone (pnCalMonth; pnCal/pnDayGrid stay for oct_calendar).
- map_iran: the ring is rotated 0.31 and centred on the Gulf's north (Iran) coast, half land half sea, dur 0.25 so it closes before the cut; faint wave ticks on the sea (map_iran only, o.waves) so the dark reads as water. bbc_desk's screen picture is unchanged.

## Fixed (fixer 1)
none (clean 1 Dec 2026)

## Fixed (fixer, 1 Dec)
- NO RESTART cue y 262 -> 290 (CHECK_LAYOUT); bbc_desk: a page turn on "thing" (lift + paper-flick -24) (CHECK_ALIVE).
- Sticker drawn flat (coral double border + mtext SUPPLY CHAIN / RISK, 164x60), no stamp() holes; reads at full size.
- unplug: plug stays in the socket until PN_U.grip; bigger plug (44x50 + strain relief), fist grips its lower right (PN_GRIP 30,20); payoff pulls to (436-440, 752-758), in frame; prongs show under the plug after the pop.
- ruling_desk: hand scale 1.3 + sleeve w 92 (still of1's grey), push point fx + 276 (fingers on the file edge), touch 1192.
- Studio screen: map zoomed to the Gulf (w/1500, centred on map 1227,300), icon x1.6, dim 0.3; map: land #6E8EA6, sea #141C2C, coast #D4E4EE, icon 2.4 + CLAUDE 42.
- Turn on "Claude": f stays 1, look -1.4 (eyes left to the screen) + head tilt rot -0.07.
- calendar_back: blank day pages carry a faint 7x5 day grid (pnDayGrid). Item 9 (AUG/SEP touch mid-flip) left as normal flip.
