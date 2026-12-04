# Block C (Landlord) v2.3: hand-back note (helper, 30 Nov, context limit)

## Done
- `p3_landlord.js`: the six v2.3 views are drawn after racks_in: package 47.89, money_in 49.74, chips_in 52.45, cheque_g 55.38, cloud_bill 59.32, years_4 63.26–67.17. The code is the v2.3 block from line 266 to the end, using seeds 4100–4343. VIEWS, HOSTS.years_4 and EVENT_BLOCKS (sounds) are all in.
  - The old views are unchanged. The only change to old code is in ldCloud (lines 39–45): it now multiplies by the `ldLK` line factor, which is 1 by default, so the old views draw the same.
  - The four approved views were re-checked after the retiming: OK.
- Big beat: chips_in rack surge at ldCBoom (≈53.53, the pause after "chips."). Sounds: whoosh-air swell, then gear-metal-lock (anchor) + drum-impact-subtle, then sparkle-arcade, with the camera jolt. truck_bump is kept. No bed is pushed.
- Google: no logo. A GOOGLE pointer tag plus a plain cloud in Part 2's Google blue (#4F86C6), and a violet-sleeved generic hand. OCTOBER 2023 appears on "A month later". All numbers are numerals.
- First scoped check run (`$SP/mine.py`, my views only, before the ribbon fix):
  - COVER 0, CONTACT 0, ALIVE 0, LAYOUT 2 rows (listed below).
  - `chk2.js`: 0 failed. Host on screen 29.5 / 150.5 s (20%); years_4 adds 2.5 s.
- Fixed after that run (not re-shot yet): in package and money_in the ribbon covered the cheque's amount. Now LD_BAND y 754 h 17, LD_BOW y 762, a shorter tag string, and the AMAZON arrow ends on the cheque face. The bow now draws only once the band has wrapped.
- Stills viewed and OK: package, money_in (apart from the ribbon, fixed), cheque_g, cloud_bill, years_4 (apart from the rows below). Seam racks_in → package and seam cloud_bill → years_4: OK.
- CONTINUITY.md block C row: updated with the v2.3 views and REAL END 67.17.

## Left (in this order)
1. **chips_in surge looks wrong (seen in the v1 stills):**
   - The flash is a hard grey box: line 384 `c.fillRect(560,250,800,540)`. Replace it with a radial white gradient centred near (960,500).
   - The glow shows as flat mint stripes: ldRackArt line 283 draws a hard rect. Make it a soft glow (shadowBlur or a radial gradient behind the rack).
   - Tiny dark dots appear at 54.00: in lines 385–386, draw a star only when s > 6.
2. **LAYOUT row, chips_in t=53:** "AMAZON sits on busy drawing (5%)". Planned fix: in line 387, move the arrowTag start from [110,420] to [110,470], away from the wall/floor line.
3. **LAYOUT row, years_4 t=67.06:** "1 TENANT sits on busy drawing (5%)". In line 485 the cue sits at (940,255), on the ceiling trusses and a light fixture. Move it into the clear wall band above the racks. In the end framing that band is screen y ≈ 290–365, x < 1100; the lights are at y ≈ 240–255 and the rack tops at y ≈ 374. Then check with `look.py crop`.
   - Also at 67.10, the left edge of the 2 LANDLORDS box (1290,700) is only ≈10 px from wk1's shrug hand (≈1104,670 screen). Options: wk1 x 1100 → ~1070 (LD_W1Y; the host aim, ppl and keep all use LD_W1Y; if you move him, update the CONTINUITY row's x), or nudge the cue.
4. Re-shoot stills plus scoped checks after the fixes. Use one batched call through the new wrapper, in the background:
   `turn.sh .venv/bin/python $SP/mine.py "<p3.html>" --checks --stills <dir> <times…>`
   - Times: package 48.6, 49.4; money_in 50.6, 51.6; chips_in 53.40, 53.55, 53.75, 54.00; years_4 66.10, 67.10.
   - COVER/CONTACT/ALIVE/LAYOUT must be 0 rows. Then run `node chk2.js` (light, no wrapper).
5. Full-size crops (`look.py crop`), not done yet:
   - cheque_g: the hand on the sticker at 57.12.
   - money_in: the cheque pushing the rack.
   - package: wk1's thumbs-up.
   - years_4: the host's AIM arm and wk1's scratch/shrug hands at 66.10 and 67.10, and both clouds on the RENT DUE sign.
6. Two calls to make on sight:
   - cloud_bill: the bill fills the left half and the right half is bare wall (only the BATCH tag). Judge whether it reads as empty.
   - years_4 at 64.90: the pull-back frame is heavily blurred. Check that this is only the kit's motion blur and not too strong.
7. Whole-block sheet: key frames of every C view, at most 6 per sheet. Then the SubagentHandback report to the main chat.

## Files
- Mine: `host/p3/p3_landlord.js`, and block C's row in `host/p3/CONTINUITY.md`.
- Scratch tools (`$SP` = `/private/tmp/claude-502/-Users-ameliasletgauer-Desktop-ClaudeFiles-Animation/36378d05-21cd-42fd-a860-fead1ed91406/scratchpad/ld`):
  - `chk2.js`: run from the p3 dir with `node $SP/chk2.js`. It is the real chk.js minus a crash on other blocks' undrawn views.
  - `mine.py`: COVER/CONTACT/ALIVE/LAYOUT checks scoped to block C's views, plus stills.
  - `v1/`: the first stills and sheets.
- The real `chk.js` and the full `precheck.py` crash on other blocks' undrawn views (for example "no view drawing for fair_use"), which is why the scoped tools exist.
- Not mine, but now stale: the CONTINUITY seam row "C → D (47.44)" should read 67.17.
- Wanted kit changes (not made):
  - A per-time camera curve in shotCam/MOVE. years_4 had to build its own inner camera (ldYCam/ldYIn).
  - A global line-weight factor for mshape. The `ldLK`/`ldSh` work-around exists because of it.

## Finished (30 Nov, second helper)
- Items 1-7 done. Scoped checks for all 10 C views: COVER 0, CONTACT 0, ALIVE 0, LAYOUT 0; chk2.js 0 failed, no SHORT/CUT lines.
- chips_in surge: the flash is a radial white bloom (centre 960,500, r 560-720, 0.3 s); the glow is a radial mint falloff round the bay plus a halo on
  every lit LED; sparks draw only while r > 10 and fade (all gone by 53.98). AMAZON tag start [110,470] as planned.
- years_4: 1 TENANT at (900,326) in the wall band over wk1. wk1 moved x 1100 -> 1030 (LD_W1Y; the planned 1070 still overlapped: measured, his shrug
  hand reaches 1116 at x 1070). Hand to 2 LANDLORDS: 32-33 px. CONTINUITY row C updated.
- Call 1, cloud_bill: read as empty (55% bare wall for 4 s). Rebuilt as a close-up IN the hall (own framing z 2.1 on (1096,379) inside the push):
  racks left, wk1 head to chest at his years_4 spot looking up at the bill, the bill right; eyebrows up on "three" (silent), hand to chin 62.12
  (sweep-small -28), ending on years_4's first pose. THE BATCH tag moved to the top left, arrowed to the bill.
- Call 2, years_4 64.90 blur: only the kit's 4-subframe blur (~16 px at the single fastest frame of the 0.6 s pull); face readable. Kept.
- Found + fixed (block-local): the kit's serverRack LEDs use the 1st Park-Miller output, so every kit rack is fully lit before ~48 s and fully dark
  from ~51 s (cloud_bill, years_4, money_in's background racks were all dark). `ldLit`/`ldLeds` paint this block's rack LEDs (~60% lit, staggered
  blink) in package, money_in, chips_in, cloud_bill, years_4. Approved views untouched. Kit fix wanted: discard the 1st rng output in serverRack.
- Crops looked at: cheque_g sticker hand, money_in cheque/rack + ribbon, package thumbs-up, chips_in 54.00 (no specks), years_4 shrug hands, host AIM
  hand, scratch hand, both clouds on RENT DUE, 1 TENANT, cloud_bill chin hand. Seams: racks_in->package, cheque_g->cloud_bill, cloud_bill->years_4,
  years_4 (67.15) -> boardroom (67.45, counter matches). Stills: $SP/v2-v5.
