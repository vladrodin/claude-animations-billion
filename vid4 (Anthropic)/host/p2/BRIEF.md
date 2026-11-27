# Part 2 block brief (27 Nov 2026): read this whole file, then only the files it names

Billion Counter ep 4 (Anthropic), host-format sketch animatic, Part 2 = Act II "Clue 2 · The Brake". The owner approved Part 1 (same method)
on 27 Nov. You build ONE block of Part 2 (named in your task) in its own file, at the same craft as Part 1's blocks.
Branch `fix/2d-step2-cleanup`: never switch branches, stash, reset or commit. Spend nothing (no PixelLab, no paid voice, no downloads).
Paths are from `Animation/2D/Billion Counter/`. Run tools from `Animation/` with `.venv/bin/python`.

## Read first (only these)
1. `vid4 (Anthropic)/host/p2/CONTINUITY.md`: the decisions, the cast, YOUR block's row (start / planned end) and the seams.
2. `vid4 (Anthropic)/script.txt` lines 243-346 (Act II): your shots' `@angle`, `@cut`, `@act`, `@mark`, `@host`, `{aim}`, `{serious}` lines and the words.
3. `vid4 (Anthropic)/host/p2/p2.js` (shared: cast, `T` / `wd` word lookups, props `cheque` `pie` `lever` `releasePedestal` `chatWin` `clueBox`
   `coinBag` `deskTop`, `officeView` / `exchangeView`, `BRK`, the counter `LED` / `T5B`, `hostOutside`, how a block plugs in) and `timeline.js`
   (`SHOTS`, `PH`, `WORDS`: the view times and every word's time).
4. `PIPELINE_HOST.md` §6, §6b and §6c (camera, the host outside the scene, ALIVE: acting / word cues / emotion sounds / background gags).
5. `kit_b/acting.js` header comments, and the worked example `kit_b/tests/acting/acting_test.js`.
6. Part 1's block that is closest to yours, as the craft bar and for code to adapt (copy into YOUR file with YOUR prefix; never edit Part 1):
   brake + window blocks -> `host/p1/p1_office.js` (office, cast acting, cheque slide, gag) and `host/p1/p1_open.js` (the lever, padlock);
   exchange -> `host/p1/p1_exchange.js` (`exchangeView`, the `slice` view's pie screen, B_FOCUS); google -> `host/p1/p1_office.js`;
   clue -> `host/p1/p1_clue.js` (the clue page, the walk-along writing, the marker in his fist) — Part 2's clue page continues it.
   `kit_b/places.js` for the office / exchange options (`night`, `view: 'rival'` + `lit`, `red`, `state: 'dark'`, `taped` + `sign`, `chair`).

## What the owner asks of every shot (Part 1 notes, 26-27 Nov; all still hold)
- **No subtitles.** Word cues: 1-3 words that slap/pop/write onto the scene ON the word that says them (`cue`), numbers as numerals ("$300M",
  "~10%"), checklists that tick in (`checklist`, `tick`, `cross`). Never a sentence on screen (quote cards: key words only, the source's exact words).
- **Alive, not stills:** something visible about every second, written as cause -> effect (the envelope slides, her eyebrows go up, he grabs it).
  Reactions with anticipation -> snap -> settle (`perform`/`actFig`/`REACT`), hands that land ON what they touch (`reachPose`), props passed hand
  to hand (`handOver`, `slideTo`), people turning to look (`turnAt`), background business (`busy`). Line boil and camera pushes are not life.
  `CHECK_ALIVE`: no gap over 1.8 s between heard actions inside a view; a deliberate hold goes in `ALIVE_QUIET` with its reason.
- **A sound on every visible action, and no sound without one** (`PROP_SND`, `reactEvents`, `busyEvents`, `cueEvents`, `stepEvents`).
  Emotion sounds (wordless, `voxEvents`, `voxGain` -24) for anyone, one per reaction, in the narration's GAPS, never on a key word.
  Name your block's big beat (the one sound that should be designed and land hardest) in your hand-back with its time and anchor sound.
- **Background gag** (block D only): small, behind/beside the story people, inside a shot whose story beat holds the eye; never framed, pushed
  to or cut to; no word cue on it; its sounds ~8 dB under the story's; friendly; set up and paid off in the shot; its big moment just after the
  front beat lands. None in a `{serious}`, tension or sting shot.
- **Timing only from the voice:** every action time comes from `T(shot, phrase)`, `wd(word, after)`, `V0(view)` / `V1(view)` (+ small offsets).
  Never a fixed second. Views stay where `timeline.js` puts them (don't edit timeline.js or part.json; ask the main chat if a view is too short).
- **Camera:** no tilted views (`LEVEL.low/high`, never `MOVE.low/high`). Across Part 2 at least 40% of views must be "active" (hand, pan, whip,
  shake, ots, level low/high, or a/b framing that differs): make at least half of YOUR views active and never 3 plain pushes in a row. Use a
  clear size change at hard cuts inside one place (no jump cuts: exact framing or a clear size change; unmoved people keep their spot).
  Frame people wholly in, wholly out, or cut below the chest (`frameCuts`; `ppl` on each view lets chk.js check it).
- **Overlays on clear space** (`CHECK_LAYOUT` 0 rows): cues, tags, headers keep 24 px from each other and from the frame edge and sit on clear
  space (never on people, screens, graphs, shelves, the host, or the counter at the top right, x > 1440, y < 188 on screen).
- **The host** only on his clue page or OUTSIDE a wide (`HOSTS` entry, B pop-up), placed on the side with room, his head clear of people and
  signs, his arm toward the focus; `CHECK_COVER` 0 rows. No emotion sounds on him (he talks).
- Props a person holds stay in their hand across cuts or are visibly put down; nothing pops in or out at a cut.

## Rules for your file
- Edit ONLY your block file `vid4 (Anthropic)/host/p2/p2_<block>.js` (it is a stub now: replace it whole) and your row of `CONTINUITY.md`.
  Prefix every top-level name with your block's prefix (`br` brake, `wn` window, `ex` exchange, `gg` google, `cl` clue): all files share one
  global scope. Never redefine a name from p2.js or the kit (`at`, `T`, `wd`, `act`, `pie`, `lever` …).
- Plug in through `VIEWS`, `HOSTS`, `B_FOCUS`, `ALIVE_QUIET`, `LAYOUT_OK`, `EVENT_BLOCKS`, `BEDS`, `LEDGER_FX` (p2.js header). Your room's bed goes in
  `BEDS` for your views only (`[file, V0(first), V1(last)]`; gain defaults to `bedGain(f, -39)`).
- Shared kit files (`kit_b/*`) and `p2.js` are NOT edited by you. If you need a change there, keep a block-local version and say so in the hand-back.

## How to check (all of it, every time; from `Animation/`)
- `cd "2D/Billion Counter/vid4 (Anthropic)/host/p2" && node chk.js`: your views must show no SHORT / CUT lines; the active-share and framing
  totals are for the whole part (the main chat balances them), but keep your share as above. `node _q.js '<js>'` runs any expression in the page.
- `.venv/bin/python "2D/Billion Counter/kit_b/precheck.py" "2D/Billion Counter/vid4 (Anthropic)/host/p2/p2.html" --checks-only`: read the rows for
  YOUR views (other blocks may still be stubs or in progress): CHECK_COVER, CHECK_CONTACT, CHECK_ALIVE, CHECK_LAYOUT must have 0 rows for them.
  Use `--checks-only` (no stills): five helpers share this Mac (memory: one heavy job at a time, don't overheat).
- Stills of YOUR views only: `.venv/bin/python "2D/Billion Counter/kit_b/render.py" "2D/Billion Counter/vid4 (Anthropic)/host/p2/p2.html" --stills t1 t2 … --out <your scratch dir>`
  (~3 per view, more around actions), then look with `.venv/bin/python _shared/toolkit/look.py sheet OUT.jpg IMG…` (layout/staging, ≤6 per sheet) and
  `look.py crop` at full size for every hand on a prop, grip, contact, overlap or pixel doubt. Never open raw frames one by one; never judge pixel
  detail from a sheet; don't reopen unchanged images; look again after every redraw.
- Do NOT run a full render, `--sound-only` or a mix: the main chat does those once for the whole part.
- Sweep every view for: hands floating off what they hold, props popping across cuts, people cut by the frame edge, heads overlapping, cues on
  faces / screens / the counter, a gag stealing focus, text that isn't the source's words, anything that reads as a logo or a real masthead.

## Hand back (10-20 lines)
What each view now shows (one line each), the check lines for your views (chk + the four CHECK_* counts), your big beat (time + sound), anything
you could not do and why, kit / p2.js changes you would want, and your block's real end state (also written into your CONTINUITY.md row).
If your own context passes ~250K before you finish, stop, write `host/p2/notes_<block>.md` (done / left / files) and hand back.
