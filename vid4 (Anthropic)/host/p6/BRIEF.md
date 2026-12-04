# Part 6 block brief (1 Dec 2026): read your pack, then only what it points to

Billion Counter ep 4 (Anthropic), host-format sketch animatic, Part 6 = Act VI "The Answer". Parts 1-5 are built on script v2.3 with
the same method (the owner approved Parts 1-2's craft). You build ONE block (one scene) of Part 6 (named in your task) in its own file, at the
same craft as Part 5's blocks. The voice is final (Kai v2.3, checked): never re-voice, never edit timeline.js or part.json.
Branch `fix/2d-step2-cleanup`: never switch branches, stash, reset or commit. Spend nothing (no PixelLab, no paid voice, no downloads).
**Heavy jobs take turns (owner 30 Nov: the Mac overheats):** EVERY headless-browser job (blockcheck, precheck, stills, anything that starts render.py)
goes through `bash _shared/toolkit/turn.sh <command>` with `--pages 2` where the tool takes it (blockcheck.py already does this for you); light `node`
checks (chk.js, _q.js) don't need it. Paths are from `Animation/2D/Billion Counter/`. Run tools from `Animation/` with `.venv/bin/python`.

## Read your pack (once, whole): `vid4 (Anthropic)/host/p6/packs/<block>.md`
It is generated from the files and holds everything you need to start: this brief, CONTINUITY.md's Timing / Decisions / Characters, YOUR row
and your neighbours' rows, the seams that name your block, your script shot(s) whole, your views' and phrases' times and every spoken word with its
time, every top-level name the page loads (kit + p6.js) with its arguments and comment, every place with its options, spots and bed, and the
function list of the earlier block(s) named in your row's last column. Do not re-read those files whole.
- After the pack, read only: the functions you copy from the reference block(s) (`grep -n` the name, then `sed -n a,bp`; copy into YOUR file
  with YOUR prefix; never edit Parts 1-5), and the start of the previous scene: `look.py sheet` of its last frames when that block is in (stills
  via render.py of THIS part's page), or for block A, `host/p5/out/p5_last.png` through `look.py small`.
- `PIPELINE_HOST.md` §6 / §6b / §6c and `kit_b/acting.js`'s header are summarised by the API section of your pack; open a section of them
  (`python3 _shared/toolkit/section.py FILE "heading"`) only if a name's comment there is not enough.
- **p6.js's Part 6 shared things** (one look everywhere; use them, never redraw them): `towerView(c, t, cast, o)` = THE stock-market tower (kit
  `tower`: time / board / flipAt / sticker / stickerPop / peel; read its comment for each block's time of day and board values), `shareCert` (a share
  certificate), `deskCal` (a tear-off desk calendar), `recBell` / `recWob` (the cold open's RECORD bell doodle), the analysts `an1` `an2` `an3`,
  and the counter `LED` / `T2T` / `T18T` / `T15T`. Part 5's shared things are still loaded (`pentaView`, `contract`, `redCard`, `anthFile`, the cast
  `hegseth` `of1` `of2` `gl1` `lin` `kaplan`, the traders `tf1-4` / `tfN` + `TF_M` / `tfBase`), as are Parts 1-4's (`cheque` `pie` `lever`
  `releasePedestal` `chatWin` `clueBox` `coinBag` `deskTop` `priceTag` `approxWrite` / `approxCue`, `officeView`, `BRK`, `exchangeView`, `SEVEN`).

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
  hand-back with its time and anchor sound. **Put it ~0.45 s after its word, in the pause** (Part 5's lesson: a hit cannot pass the punch check
  while the narrator's word sits in the 0.45 s before it). If no pause is long enough, say so in the hand-back (the main chat may add one).
- **Background gag** (only where your row allows one): small, behind/beside the story people, inside a shot whose story beat holds the eye;
  never framed, pushed to or cut to; no word cue on it; its sounds ~8 dB under the story's; friendly; set up and paid off in the shot; its big
  moment just after the front beat lands. None in a `{serious}`, tension or sting shot.
- **Timing only from the voice:** every action time comes from `T(shot, phrase)`, `wd(word, after)`, `V0(view)` / `V1(view)` (+ small offsets).
  Never a fixed second. Views stay where `timeline.js` puts them (ask the main chat if a view is too short).
- **Camera:** no tilted views (`LEVEL.low/high`, never `MOVE.low/high`). Across Part 6 at least 40% of views must be "active" (hand, pan, whip,
  shake, ots, level low/high, or a/b framing that differs): make at least half of YOUR views active and never 3 plain pushes in a row. Use a
  clear size change at hard cuts inside one place (no jump cuts: exact framing or a clear size change; unmoved people keep their spot).
  Frame people wholly in, wholly out, or cut below the chest (`frameCuts`; `ppl` on each view lets chk.js check it).
- **Overlays on clear space** (`CHECK_LAYOUT` 0 rows): cues, tags, headers keep 24 px from each other and from the frame edge and sit on clear
  space (never on people, screens, graphs, shelves, the host, or the counter at the top right, x > 1440, y < 188 on screen).
- **The host** only on his clue page / host page or OUTSIDE a wide (`HOSTS` entry: B pop-up, or A corner), placed on the side with room, his head
  clear of people and signs, his arm toward the focus; `CHECK_COVER` 0 rows. If the script puts him on a close-up or insert, make that view a wide
  (or medium) of the place he can stand outside of. No emotion sounds on him (he talks). His `@act` poses land on their words.
- Props a person holds stay in their hand across cuts or are visibly put down; nothing pops in or out at a cut.
- **Real people never talk** (wordless emotion sounds OK); unnamed people are generic, never likenesses; no logos or real mastheads (names only
  on pointer tags / word cues); never real song lyrics (blurred scribble lines only).

## Rules for your file
- Edit ONLY your block file `vid4 (Anthropic)/host/p6/p6_<block>.js` (it is a stub now: replace it whole) and your row of `CONTINUITY.md`
  (other helpers edit their own rows at the same time: change only your row, with a targeted edit, never rewrite the file).
  Prefix every top-level name with your block's prefix (`fl` filing, `sm` summer, `br` breakout, `pn` pentagon, `bk` books, `vo` votes, `ip` ipo,
  `od` open, `pr` protest, `cz` close, `sl` slide, `fx` ftx, `an` answer, `tk` ticker): all files share one global scope. Never redefine a name from
  p6.js or the kit (`at`, `T`, `wd`, `act`, `pie`, `lever`, `towerView`, `shareCert`, `deskCal`, `CP`…). Earlier parts' block-local names (`sg…`,
  `ra…`, `my…`, `cl5…`) do not exist here: copy what you need under YOUR prefix.
- Plug in through `VIEWS`, `HOSTS`, `B_FOCUS`, `ALIVE_QUIET`, `LAYOUT_OK`, `EVENT_BLOCKS`, `BEDS`, `LEDGER_FX` (p6.js header). Beds: only the ones your
  CONTINUITY row names, over the spans it names (one bed runs across a hard cut inside a place: it must never restart at a cut).
- Shared kit files (`kit_b/*`) and `p6.js` are NOT edited by you. If you need a change there, keep a block-local version and say so in the hand-back.

## How to check (all of it, every time; from `Animation/`)
- ONE command per check round: `python3 "2D/Billion Counter/kit_b/blockcheck.py" "2D/Billion Counter/vid4 (Anthropic)/host/p6" p6_<block>.js`
  (chk.js + precheck --checks-only + ~3 stills per view + look sheets, through turn.sh, printing only YOUR block's rows). Run it in the background
  (`run_in_background: true`) or as ONE Bash call with a long timeout; never check its log with separate steps.
  YOUR views must show no SHORT / CUT lines and 0 rows in CHECK_COVER, CHECK_CONTACT, CHECK_ALIVE, CHECK_LAYOUT. The active-share and framing
  totals are for the whole part (the main chat balances them), but keep your share as above. `node _q.js '<js>'` (in the p6 dir) runs any expression in the page.
  Other blocks may still be stubs or in progress (every stub draws a blank page, so the real `p6.html` boots from the start: test on it, never
  build a scratch harness page). If another block's file makes the page throw, tell the main chat rather than editing it.
- Then LOOK: every sheet blockcheck made (`look.py sheet` images, layout/staging), and `.venv/bin/python _shared/toolkit/look.py crop` at full size
  for every hand on a prop, grip, contact, overlap or pixel doubt. Extra stills around actions: `bash _shared/toolkit/turn.sh .venv/bin/python
  "2D/Billion Counter/kit_b/render.py" "2D/Billion Counter/vid4 (Anthropic)/host/p6/p6.html" --stills t1 t2 … --pages 2 --out <your scratch dir>`.
  Never open raw frames one by one; never judge pixel detail from a sheet; don't reopen unchanged images; look again after every redraw.
- Never a full render, `--preview`, `--sound-only` or a mix (the main chat does those once for the whole part).
- Sweep every view for: hands floating off what they hold, props popping across cuts, people cut by the frame edge, heads overlapping, cues on
  faces / screens / the counter, a gag stealing focus, text that isn't the source's words, anything that reads as a logo or a real masthead.

## Hand back (10-20 lines)
What each view now shows (one line each), the check lines for your views (chk + the four CHECK_* counts), your big beat (time + sound), anything
you could not do and why, kit / p6.js changes you would want, and your block's real end state (also written into your CONTINUITY.md row).
If your own context passes ~250K before you finish, stop, write `host/p6/notes_<block>.md` (done / left / files) and hand back.

## Keep your context small (Part 4's helpers ran 250-360K)
- The pack replaces the reading list: don't re-open what it holds. Read code by `grep -n` + `sed -n a,bp`; never print whole files or long logs.
  Batch independent reads and commands in one step.
- Stills: few and targeted; one `look.py sheet` per round, `look.py crop` for pixel checks; don't reopen unchanged images.
- Wait for heavy jobs with the Bash tool's `run_in_background: true` or one long call (never `sleep` loops, never separate log checks).
