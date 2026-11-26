# Test 3: the host-outside layouts mixed (26 Nov 2026, not committed)
Owner: "mix all except D". Clip `out/host_mix.mp4` (22.4 s; stand-in lines as subtitles, no voice; effects + room sound) · sheet `out/host_mix_sheet.jpg`.
1. **E walk-on**, street: walks in low on the right, "Meet the founder." points at him, "He had one idea." presents, walks out.
2. **A corner**, office: "This was his first office." "Two people. One desk." points at the desk.
3. **No host**, office two-shot: "They never stopped typing." (the host is not in every shot)
4. **B pop-up**, bank: pops up low, head under the counter top, "Then the bank said yes." points at the vault as it opens, "Five million." arms open, sinks out.
5. **C side tap**, courtroom: on the LEFT (the empty side), "And this reporter?" taps her back, she jumps; "She wanted it all back." host laughs.
Helpers, moved into the kit 26 Nov as `kit_b/host_outside.js` (hostOver, toScreen, aimPose, popUp, walkOn, tapBurst, poses bigshow/ledge/summon). When to use which layout is my proposal (below), not yet OKed:
- E: entering a new place or starting a chapter; he leaves, so the place is then seen whole.
- A: explaining a place while it plays (the longest hold); corner opposite the action.
- B: a quick aside or reaction (≤ 4 s), then he sinks out.
- C: singling out one person in the scene.
- Plain shots (no host) in between, as now. Never over a story person's face.

## Placement follows the focus (owner, 26 Nov: "appear in a logical manner depending on what is the focus of the scene to not hide important elements")
Audit of the first cut found 3 misses, all fixed in this render:
- street: his head covered the BOOKS sign -> he stands lower (feet y 1640), presents instead of pointing up into the signs.
- bank: his head hid the teller walking behind the glass -> pops up lower (x 520, y 1610), head stays under the counter top.
- courtroom: he covered the two people at the door and the gallery, and his head touched the lawyer -> moved to the empty left side and taps the reporter (the nearest person on that side).
Rule used: he comes in on the side with the most empty room, away from the focus, at a height where his head misses signs and people; the arm reaches toward the focus.

## The automatic check: `coverCheck` in kit_b/host_outside.js, run as `CHECK_COVER()` in the page
Every 0.2 s of each host shot it renders the shot with parts switched on and off and measures what sits under the host's outline (shadow ignored). It fails on: any story person's head; more than 12% of a story person's body (except a tap target during the tap); any background person (walkers, standing extras); any words (signs, seals, notices); a focus box (here the vault) more than 3%.
First cut: E words, B a background person, C background people + the lawyer's head (A was fine), the same 3 misses found by eye. Now: E, A, B, C all 0 rows.
A page opts in by drawing through `castOn(name)` per story person and `placeO(options, noWordsOptions)` (use ' ' not '' for no words: places.js falls back on empty strings).
Known: no voice yet; the lamp post on the street is partly behind him (a prop, not checked).
