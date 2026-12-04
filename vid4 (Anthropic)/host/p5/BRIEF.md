# Part 5 block brief (30 Nov 2026): read this whole file, then only the files it names

Billion Counter ep 4 (Anthropic), host-format sketch animatic, Part 5 = Act V "Clue 5 · The Red Lines". Parts 1-4 are built on script v2.3 with
the same method (the owner approved Parts 1-2's craft). You build ONE block (one scene) of Part 5 (named in your task) in its own file, at the
same craft as Part 4's blocks. The voice is final (Kai, checked): never re-voice, never edit timeline.js or part.json.
Branch `fix/2d-step2-cleanup`: never switch branches, stash, reset or commit. Spend nothing (no PixelLab, no paid voice, no downloads).
**Heavy jobs take turns (owner 30 Nov: the Mac overheats):** EVERY headless-browser job (precheck, stills, anything that starts render.py) goes
through `bash _shared/toolkit/turn.sh <command>` with `--pages 2` where the tool takes it; light `node` checks (chk.js, _q.js) don't need it.
Paths are from `Animation/2D/Billion Counter/`. Run tools from `Animation/` with `.venv/bin/python`.

## Read first (only these)
1. `vid4 (Anthropic)/host/p5/CONTINUITY.md`: the decisions, the cast, YOUR block's row (start / planned end) and the seams.
2. `vid4 (Anthropic)/script.txt` lines 767-1000 (Act V): YOUR shot's `@angle`, `@cut`, `@act`, `@mark`, `@host`, `@counter`, `{aim}`, `{serious}` lines and the words.
3. `vid4 (Anthropic)/host/p5/p5.js` (shared, ~260 lines: read the parts you need with `section.py` or `grep -n`): the cast incl. Part 5's people
   (`hegseth`, `kaplan`, `lin`, `of1`, `of2`, `gl1`) and Part 4's traders (`tf1-4`/`tfN` + `TF_M` / `tfBase`); `T` / `wd` word lookups; props
   `cheque` `pie` `lever` `releasePedestal` `chatWin` `clueBox` `coinBag` `deskTop` `priceTag` `approxWrite` / `approxCue` (a drawn "~"),
   `officeView`, `BRK`; **Part 5's shared props: `pentaView` (the Pentagon room), `contract`, `redCard`, `anthFile` (THE file + its stamps)**;
   the counter `LED` / `T380` / `T965`; `hostOutside`; how a block plugs in (header comment); and `timeline.js` (`SHOTS`, `PH`, `WORDS`: view
   times and every word's time; `node _q.js 'console.log(SHOTS.filter(s=>s[1]>50&&s[1]<64))'` prints them).
4. `PIPELINE_HOST.md` §6, §6b and §6c (camera, the host outside the scene, ALIVE: acting / word cues / emotion sounds / background gags).
5. `kit_b/acting.js` header comments, and the worked example `kit_b/tests/acting/acting_test.js`.
6. The Part 4 block(s) named in your CONTINUITY row (the craft bar, and code to adapt: copy into YOUR file with YOUR prefix; never edit
   Parts 1-4). Read only the parts of it you need (grep for the function), not the whole file. `kit_b/places.js` for your place's options (each place's comment line lists them).

## What the owner asks of every shot (notes 26-27 Nov on Parts 1-2; all still hold)
- **No subtitles.** Word cues: 1-3 words that slap/pop/write onto the scene ON the word that says them (`cue`), numbers as numerals ("$450M",
  "~$1B"), checklists that tick in (`checklist`, `tick`, `cross`). Never a sentence on screen (quote cards: key words only, the source's exact words).
- **Alive, not stills:** something visible about every second, written as cause -> effect (the cheque slides, her eyebrows go up, he grabs it).
  Reactions with anticipation -> snap -> settle (`perform`/`actFig`/`REACT`), hands that land ON what they touch (`reachPose`), props passed hand
  to hand (`handOver`, `slideTo`), people turning to look (`turnAt`), background business (`busy`). Line boil and camera pushes are not life.
  `CHECK_ALIVE`: no gap over 1.8 s between heard actions inside a view; a deliberate hold goes in `ALIVE_QUIET` with its reason.
- **A sound on every visible action, and no sound without one** (`PROP_SND`, `reactEvents`, `busyEvents`, `cueEvents`, `stepEvents`).
  Emotion sounds (wordless, `voxEvents`, `voxGain` -24) for anyone, one per reaction, in the narration's GAPS, never on a key word.
  Fight-style hits are dry (no reverb tails). Name your block's big beat (the one sound that should be designed and land hardest) in your
  hand-back with its time and anchor sound; put it in a narration pause where the timing allows (owner pattern: designed hits sit in pauses).
- **Background gag** (only where your row allows one): small, behind/beside the story people, inside a shot whose story beat holds the eye;
  never framed, pushed to or cut to; no word cue on it; its sounds ~8 dB under the story's; friendly; set up and paid off in the shot; its big
  moment just after the front beat lands. None in a `{serious}`, tension or sting shot.
- **Timing only from the voice:** every action time comes from `T(shot, phrase)`, `wd(word, after)`, `V0(view)` / `V1(view)` (+ small offsets).
  Never a fixed second. Views stay where `timeline.js` puts them (ask the main chat if a view is too short).
- **Camera:** no tilted views (`LEVEL.low/high`, never `MOVE.low/high`). Across Part 5 at least 40% of views must be "active" (hand, pan, whip,
  shake, ots, level low/high, or a/b framing that differs): make at least half of YOUR views active and never 3 plain pushes in a row. Use a
  clear size change at hard cuts inside one place (no jump cuts: exact framing or a clear size change; unmoved people keep their spot).
  Frame people wholly in, wholly out, or cut below the chest (`frameCuts`; `ppl` on each view lets chk.js check it).
- **Overlays on clear space** (`CHECK_LAYOUT` 0 rows): cues, tags, headers keep 24 px from each other and from the frame edge and sit on clear
  space (never on people, screens, graphs, shelves, the host, or the counter at the top right, x > 1440, y < 188 on screen).
- **The host** only on his clue page or OUTSIDE a wide (`HOSTS` entry: B pop-up, or A corner), placed on the side with room, his head clear of
  people and signs, his arm toward the focus; `CHECK_COVER` 0 rows. No emotion sounds on him (he talks). His `@act` poses land on their words.
- Props a person holds stay in their hand across cuts or are visibly put down; nothing pops in or out at a cut.
- **Real people never talk** (wordless emotion sounds OK); SBF is faceless; unnamed people are generic, never likenesses; no logos or real
  mastheads (names only on pointer tags / word cues); never real song lyrics (blurred scribble lines only).

## Rules for your file
- Edit ONLY your block file `vid4 (Anthropic)/host/p5/p5_<block>.js` (it is a stub now: replace it whole) and your row of `CONTINUITY.md`
  (other helpers edit their own rows at the same time: change only your row, with a targeted edit, never rewrite the file).
  Prefix every top-level name with your block's prefix (`sg` seriesG, `rp` rsp, `ln` lines, `ra` raid, `dm` demand, `ps` side, `tp` trump,
  `ct` court, `my` mythos, `sh` seriesH, `cl5` clue): all files share one global scope. Never redefine a name from p5.js or the kit (`at`, `T`,
  `wd`, `act`, `pie`, `lever`, `contract`, `CP`…). Part 4's block-local names (`tq…`, `ru…`, `cl4…`) do not exist here: copy what you need under YOUR prefix.
- Plug in through `VIEWS`, `HOSTS`, `B_FOCUS`, `ALIVE_QUIET`, `LAYOUT_OK`, `EVENT_BLOCKS`, `BEDS`, `LEDGER_FX` (p5.js header). Beds: only the ones your
  CONTINUITY row names, over the spans it names (one bed runs across a hard cut inside a place: it must never restart at a cut).
- Shared kit files (`kit_b/*`) and `p5.js` are NOT edited by you. If you need a change there, keep a block-local version and say so in the hand-back.

## How to check (all of it, every time; from `Animation/`)
- `cd "2D/Billion Counter/vid4 (Anthropic)/host/p5" && node chk.js`: your views must show no SHORT / CUT lines; the active-share and framing
  totals are for the whole part (the main chat balances them), but keep your share as above. `node _q.js '<js>'` runs any expression in the page.
- `bash _shared/toolkit/turn.sh .venv/bin/python "2D/Billion Counter/kit_b/precheck.py" "2D/Billion Counter/vid4 (Anthropic)/host/p5/p5.html" --checks-only`:
  read the rows for YOUR views (other blocks may still be stubs or in progress; every stub draws a blank page, so the real `p5.html` boots from the start: test on it,
  never build a scratch harness page. If another block's file makes the page throw, tell the main chat rather than editing it): CHECK_COVER, CHECK_CONTACT, CHECK_ALIVE, CHECK_LAYOUT must have 0 rows for YOUR views.
  Use `--checks-only` (no stills). Several helpers share this Mac: every heavy job through `turn.sh` (it waits its turn), never a full render,
  `--preview`, `--sound-only` or a mix (the main chat does those once for the whole part).
- Stills of YOUR views only: `bash _shared/toolkit/turn.sh .venv/bin/python "2D/Billion Counter/kit_b/render.py" "2D/Billion Counter/vid4 (Anthropic)/host/p5/p5.html" --stills t1 t2 … --pages 2 --out <your scratch dir>`
  (~3 per view, more around actions), then look with `.venv/bin/python _shared/toolkit/look.py sheet OUT.jpg IMG…` (layout/staging, ≤6 per sheet) and
  `look.py crop` at full size for every hand on a prop, grip, contact, overlap or pixel doubt. Never open raw frames one by one; never judge pixel
  detail from a sheet; don't reopen unchanged images; look again after every redraw.
- Sweep every view for: hands floating off what they hold, props popping across cuts, people cut by the frame edge, heads overlapping, cues on
  faces / screens / the counter, a gag stealing focus, text that isn't the source's words, anything that reads as a logo or a real masthead.

## Hand back (10-20 lines)
What each view now shows (one line each), the check lines for your views (chk + the four CHECK_* counts), your big beat (time + sound), anything
you could not do and why, kit / p5.js changes you would want, and your block's real end state (also written into your CONTINUITY.md row).
If your own context passes ~250K before you finish, stop, write `host/p5/notes_<block>.md` (done / left / files) and hand back.

## Keep your context small (Part 4's helpers ran 250-360K)
- Read only what this brief and your CONTINUITY row name, by section (`python3 _shared/toolkit/section.py FILE --list`, then the sections you need;
  `grep -n` + `sed -n a,bp` for code). Never print whole files or long logs. Batch independent reads in one command.
- Stills: few and targeted; one `look.py sheet` per round, `look.py crop` for pixel checks; don't reopen unchanged images.
- Wait for heavy jobs with the Bash tool's `run_in_background: true` (never `sleep` loops).
