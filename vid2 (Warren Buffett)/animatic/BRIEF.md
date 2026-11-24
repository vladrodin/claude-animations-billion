# Brief: animate your act for the Warren Buffett animatic (Billion Counter source of truth)

Folder: `2D/Billion Counter/vid2 (Warren Buffett)/animatic/` (repo root = `ClaudeFiles/Animation/`). Python = `.venv/bin/python` at repo root.
This follows the exact **NVIDIA / Heists source of truth** (`2D/Billion Counter/vid1 (NVIDIA)/animatic/BRIEF.md`, `2D/Billion Counter/kit/fig.js`, `2D/Heists/kit/flat.js`): flat vector, round cream heads, motion on twos (`twos(c.t)`), grounded feet with shadows, 2-bone IK arms reaching for props, word-timed actions (`c.since('word')`), and real life in every single cut.

## Non-negotiable Quality Bar (same as NVIDIA `BRIEF.md`)
1. **Act every line:** Something MUST move in every cut, and key actions/props/tags/stamps MUST land on their exact spoken word via `c.since('word')`. **ZERO static slide cards with a slow zoom.**
2. **Real `fig.js` acting via `P()`:** Use `P(lookName, {x, y, s, f, t: c.t, pose, walk, look, eyes, mouth, L, R, holdR, rise})` and `seated(list, tableFn)`. Never draw static busts.
   - Use `walk: true` with `x = lerp(x0, x1, ease(u))` whenever someone enters/crosses.
   - Use `L: [x,y]` / `R: [x,y]` and `holdR: (hx, hy) => ...` so hands actually hold bottles, newspapers, checks, books, envelopes, and iPhones.
   - Use `brows(hp(k, o), up, anger)` and `sweat(hx, hy, s, c.t)` for real emotional acting (fear on Cities Service drop, fury on Seabury Stanton's 12.5¢ insult, quiet grief on Charlie's empty chair).
3. **Buffett's eras (strictly match age):**
   - `wkid6` (age 6, 1936 grocery & Coke wagon)
   - `wkid11` (age 11, 1942 Cities Service stock)
   - `wteen` (age 14–15, paper route, pinball, farm)
   - `wyoung` (age 20–39, Columbia, GEICO knock, Omaha partnership, AmEx, Berkshire spite buy, National Indemnity)
   - `wmid` (age 41–65, Charlie Munger, See's Candies, Washington Post, 1985 billionaire, Coca-Cola, Salomon Brothers)
   - `wold` (age 65–95, GEICO 1996, dot-com, 2008 crisis, million-dollar bet, Apple, Charlie farewell, Greg Abel handover, Omaha porch)
4. **Narrator only:** Real people never speak (no speech bubbles with dialogue, mouths never `'talk'` — only `'smile'`, `'flat'`, `'o'`, or `''`). Sourced quotes appear as clean animated on-screen text timed to words.
5. **Overlay safe zones:** Keep the top-right counter (`x > 940, y < 125`) and bottom subtitles (`y > 615`) completely clear of faces and key text.
6. **Prefix all helpers** in your file so global names never collide:
   - `a0_open.js` → `op_`
   - `a1_paperboy.js` → `p1_`
   - `a2_spite.js` → `s2_`
   - `a3_charlie.js` → `c3_`
   - `a4_guardian.js` → `g4_`
   - `a5_snowball.js` → `n5_`
7. **Always verify before finishing:**
   - Run `node --check 2D/Billion Counter/vid2 (Warren Buffett)/animatic/angles/<yourfile>.js` (0 syntax errors).
   - Register every single `shot:angle` key for your assigned shots in `cuts.json` (0 missing).
   - Never edit `kit.js`, `index.html`, or another animator's file.
