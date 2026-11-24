# CEO channel: format (picked by the owner, 19 Nov 2026)
Base: CEOzoned's format ("The ENTIRE History of X", one company or founder, start to today), made animated in the look in _archive/denny-test/STYLE.md.

## Our twist: the value counter (direction B)
- A company-value counter runs through the whole video. It sits in a corner and jumps at each turning point: founding, first hit, IPO, near-death, boom.
- Every number on the counter is a sourced figure with a date (market cap, a funding round or a sale price). If no figure exists for a moment, the counter does not move.

## Thumbnail: then → now (direction B)
- Split frame. Left: the founder young, at the origin place (Denny's booth, garage...), year in the top corner. Right: the founder today, on a dark brand-colour field with a rising line, year in the top corner.
- One yellow bar at the bottom: "$0 → $X TRILLION" (start value → value today), in Anton.
- Faces stay clear of all text. It has to read at phone-feed size (336x189).
- Mock: _research/thumbs/mock_B.png. Studies: _research/ceozoned_board.jpg, _research/rivals_board.jpg.
- Founders must be recognisable: signature hair and clothes (Jensen: swept grey hair now, black hair in 1993, leather jacket, no glasses; Warren Buffett: swept white hair + glasses + navy suit + red tie in later eras, brown hair without glasses as a boy/teen).

## Animation Source of Truth (mandatory for ALL Billion Counter episodes, locked 21 Nov 2026)
Every Billion Counter episode MUST be built from the exact same animation foundation as NVIDIA (`2D/Billion Counter/vid1 (NVIDIA)/animatic/`):
- **Rig & motion:** `2D/Heists/kit/flat.js` + `2D/Billion Counter/kit/fig.js` (`fig()` on twos `twos(c.t)` via `P(lookName, ...)` and `seated()`). Never draw static busts without legs/IK arms.
- **Brief & quality bar:** Follow `2D/Billion Counter/vid1 (NVIDIA)/animatic/BRIEF.md` (worked example: `2D/Billion Counter/vid1 (NVIDIA)/animatic/angles/a0_open.js`):
  - **Act every line:** something moves in every cut, and every key prop/stamp/tag/reaction lands on its exact spoken word via `c.since('word')`. Never ship static slide cards with a slow zoom.
  - **Grounded cast:** feet on the floor with `shadowAt(x, y, w)`, `seated()` behind tables, real walking (`walk: true`), IK arms (`L`, `R`, `holdR`), brows/blinks/sweat/expressions matching the narration.
  - **Per-act angle files:** Split the episode into per-act files (`a0_open.js`, `a1_*.js`, `a2_*.js`, ...) animated in parallel with full craft, verified via `node --check` + `render.py --shots ... --tag ...` before full render.
- **Voice & subtitles:** Algrow Stealth 2.0 `Carter` (`speaking_rate=1.05`), silence-snapped splits + fades (`split_read.py`), Style D subtitles (bold outline, no box, hard sentence breaks, **numerals for all spoken numbers/years/dollar amounts/percentages**, e.g. `2026`, `$1.22 trillion`, `99%`), `-14 LUFS` mastered mix, true peak under -1 dBTP in the final mp4 (`mix_animatic.py`).
- **Proportionate life & cue sheets before render:** Any ambient life added to a scene MUST be sensible and proportionate to the cast (never draw tiny toy cars/trains smaller than characters). Always present updated cue/contact sheets to the owner BEFORE rendering a full MP4.
