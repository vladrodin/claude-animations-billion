# Brief: draw your views for the Anthropic animatic (code-drawn, free)

Folder: `2D/Billion Counter/vid4 (Anthropic)/animatic/` (repo root = `ClaudeFiles/Animation/`). Python = `../../../../.venv/bin/python` from this folder.
This is the NVIDIA animatic method (`../../vid1 (NVIDIA)/animatic/BRIEF.md`, read it once) for episode 4, "The Entire History of Anthropic, Told by Its Price Tag".
Look: flat vector, round cream heads, motion on twos (`../../kit/fig.js` on `../../../Heists/kit/flat.js`). Final video is 1920x1080, but you draw on the
same 1280x720 layout as NVIDIA (the engine scales 1.5x).

## What you are making
`../script.txt` is approved (words AND camera plan). Every shot has `@angle: [name] desc` (the view that opens the shot) and
`@cut "phrase": [name] desc` (the picture cuts to that view when the narrator says the phrase). `cuts.json` lists every cut with its time
`{t, shot, angle, desc}`. One drawing per cut of YOUR shots, matching its `desc` and what the narration says while it is on screen.
A view lasts ~2.4 s on average, so it must read at once: one clear idea, one clear action, timed to the words.

## How it works (same engine as NVIDIA)
- Register one drawing per cut in YOUR file only: `def('shot:angle', c => { ... }, {push:[z0,z1], focus:[x,y]})`. ALWAYS the `shot:angle` key.
- `c`: `t`, `tc` (s since the cut), `u` (0..1 through the cut), `dur`, `start`, `shot`, `desc`, `c.w('word')` (time that word is spoken in this shot,
  1e9 if not), `c.since('word') = t - w(word)`. Time every action to its word: `stamp(x, y, 'SUED', c.since('sues') / 0.3)`, `tag(x, y, 'MAY 2021', c.tc / 0.35, 28)`.
- Optional per view: `push:[z0,z1]` (default [1,1.04]), `focus:[x,y]`, `cam: c => ({x,y,z,rot})`, `whipIn: 1|-1` (rarely). Close-ups = draw big, or push 1.4-1.8.
- KIT: read the header of `kit.js` FIRST: the cast looks (`P('dario', {...})`), the places (`BG.office(t)`, `BG.trading(t)`, `BG.tower(t,{mood})`...)
  and the recurring props (`cheque`, `priceTag`, `pieChart`, `flipText`, `tradeBoard`, `towerBoard`, `sticker83`, `magazine`, `paperFront`, `notebook`,
  `balance`, `dial`, `chatWin`, `terminal`, `brakeLever`, `releaseButton`, `deskCal`, `wallCal`, `padlock`, `tv`, `phoneScreen`, `courtBench`, `pentTable`...).
  Then the flat.js header (`tag`, `shadowAt`, `calendar`, `clock`, `deskLamp`, `glow`...) and fig.js header (the figure).
  **Every place recurs across acts and is drawn by several people: ALWAYS use the kit's BG.* place and its marks (LAB, OFFICE, TRADE, TOWER, COURT,
  PENT, NEWS...). Never redraw a place your own way.** Use the kit props for recurring objects (the pie chart, cheques, price tags, the brake lever, the
  big boards), so they look the same in every act. A close-up of a place = the same BG pushed in (push/focus) or a crop of it, not a new design.
- Worked example (the NVIDIA one, same API): `../../vid1 (NVIDIA)/animatic/angles/a0_open.js`, and the plate-staging example
  `../../vid1 (NVIDIA)/animatic/angles/p_wall_street.js` (figures standing on a painted plate at the right scale: s ~0.55 on the street plate, ~0.8-0.95 indoors, feet at y 600-615).
- Helpers: in YOUR file, every top-level name starts with YOUR prefix (all files share one global scope). Never edit kit.js, index.html, other agents' files.
- Check: `node --check angles/yourfile.js`, then `../../../../.venv/bin/python render.py --shots id1,id2,... --tag YOURPREFIX` -> `stills/cut_*.jpg` +
  `sheet_YOURPREFIX_*.jpg` (one still per cut, 62% through it). Fix every PAGE ERROR. Look at your sheets AND single stills at full size (Read the jpg;
  stills are 1920x1080). Check motion inside a cut with `--stills t1,t2,t3` (seconds) -> `stills/t*.jpg`. Iterate until every cut reads. Never render the video.

## Episode rules (owner, 24 Nov 2026 — these override everything)
- **Narrator only.** Real people never speak: no worded speech bubbles, mouths never talk (`mouth: 'smile' | 'flat' | 'o'` for surprise only).
- **Never point at the value counter** (top-right overlay). No arrows, glances or close-ups toward it. Every `value_*` view shows an in-world thing
  (a trading board, a newspaper, a tag), as its desc says.
- **Sam Bankman-Fried only ever appears as a faceless silhouette** (`faceless(x, y, s, '#20222c', 1)`), never a face, never a name on his body except the
  desc's name tag beside him. Protesters, experts, hackers, lawyers, estate staff, officials are unnamed. Hackers = faceless silhouettes.
- **Venezuela and Iran: plain maps only** (`BG.maps('caribbean')` + `mapVenezuela(u)`, `BG.maps('gulf')`), with the REPORTED tag. No explosions,
  no soldiers, no weapons, no raid pictures, no aircraft attacking. The drone in a4_lines is a plain icon with an empty seat and a red X.
- **Strict neutrality.** In `{serious}` shots (a1_ftx, a2_18b, a3_hack, a4_raid, a4_demand, a4_side, a4_trump, a5_breakout, a5_pentagon) no gags, no
  comic poses, no comic sounds. Neither side looks foolish or villainous: Hegseth, the official, Dario, the judges all get calm, neutral faces.
  Gags only where the desc asks (the shrug doodle, the programmer's feet up, the analysts' shrug) and kept small.
- **Every tag in the desc is shown**, word for word in CAPITALS: REPORTED, REPORTED BY ANTHROPIC, ANTHROPIC'S FIGURES, BY SOME MEASURES, THEY SAY, NO COMMENT,
  dates, name tags (DARIO AMODEI, PETE HEGSETH, DEFENSE SECRETARY...). Attribution tags must be readable for ≥1 s.
- **News outlets** (Fortune, TIME, TechCrunch, The New York Times, Wall Street Journal, BBC) are generic publications (`magazine()`, `paperFront()`,
  `BG.newsdesk`) with their name in plain type and a kind tag (FORTUNE · BUSINESS MAGAZINE, TIME · NEWS MAGAZINE, TECH NEWS SITE). No real logos, mastheads
  or brand colours for ANY company (Anthropic, OpenAI, Google, Amazon, Microsoft, Nvidia, Reddit, FTX, Palantir): plain words only.
- **Nothing on screen says "today".** Dates are exact (NOVEMBER 24, 2026).
- **Dario's look:** `dario` (curly dark hair, blue sweater) up to 2023; `dario26` (2026: greyer curls, dark blazer) from Act IV on. No glasses.
- Quote cards (`[card "\"...\""]` in the script) are drawn by the engine as a dark box over the LOWER middle of the frame (y ≈ 400-590) during the view
  whose desc says "the quote card types on". In those views keep the key picture (a face, the prop) ABOVE y ≈ 390.

## Quality bar (owner's notes from NVIDIA and earlier videos)
- **Act every line:** something moves in every cut, and the main action lands on its word. No still picture with a slow zoom.
- **Grounded:** feet on the floor (`shadowAt(x, y, w)` under them), props on surfaces, held things at the hand (`R:[x,y]` / `holdR`). Seated: `seated()`.
- **Whole people:** never crop a head at the frame edge (watch your push/zoom); no floating limbs or bodies cut in odd places.
- **Overlay zones – keep clear:** counter top-right (x > 960 and y < 125) and subtitles bottom (y > 630). No faces, tags or key text there (after push!).
- **Text:** never off screen, never over a face; tags 1-4 words in CAPITALS; numbers from the narration become props/tags.
- **No jump cuts:** two cuts in a row in the same place must differ clearly in size or angle (wide -> close, front -> reverse).
- **One look per place** (use the kit), **faces match the narration** (worry, relief, a small smile), proportionate props (no toy cars smaller than people).
- **Code hygiene:** never put code after a `//` comment on the same line; `node --check` after every change.

## Then: sound for your shots (same session, after your drawings pass)
Follow `../../vid1 (NVIDIA)/animatic/SOUND_BRIEF.md` with these changes: write `sfx_events/YOURPREFIX.json`; **no music at all** (this channel uses
ambience beds + effects only); one place bed per place stretch (office murmur, trading-floor crowd, server hum, city traffic...) at -18..-22;
effects only for what is SEEN, anchored to the word/cut your code uses. `{serious}` shots: few, soft sounds, nothing comic. Counter and act-card
sounds are central (don't add them). Check: `python3 -c "import json; json.load(open('sfx_events/YOURPREFIX.json'))"`, then
`../../../../.venv/bin/python sfx_plan.py` (must print no error for your anchors; don't run mix_animatic.py, the director does).

## Report (short)
Which cuts you drew (render your sheet; no still may say "not drawn yet"), anything you could not do, kit problems, the sfx count.
