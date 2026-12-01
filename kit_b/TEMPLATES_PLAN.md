# Shot templates + automatic first draft: build plan (owner, 1 Dec 2026: "Yes, build it")

## Why (measured 1 Dec, token review 2)
- A Billion Counter part costs ~100-200M tokens (Part 6: helpers in chats 2-3 = 91.5M, main chats 2-3 = 50M, first chat's B/G/J
  ~20M each the old way). Nearly all of it is helpers WRITING bespoke drawing code (trial block K: 26K characters for ~20 s,
  81K output tokens) and fixers RE-READING it while nudging marks. Rendering costs no tokens.
- Trimming what helpers read is worth ~5%: trial of block K in sandbox `vid4 (Anthropic)/host/p6k` with the core pack + kitdoc +
  blockcheck pointers = draw 3.1M + fixer 2.2M = 5.3M vs the original 5.6M, and the main-chat look still found `sell_slip` /
  `slip_value` emptier than the approved K (bare surface, one lone slip, "3,378,378 SHARES EACH" tag missing).
- So the lever is structural: recurring views come from kit templates, a script builds the first draft from script.txt with NO
  tokens (like `kit_b/sketch.py` already does for the rough act sketches), and Claude only writes the unique beats and checks.

## Goal
Cut a block's tokens by well over half (target: block K <= ~2.5M total incl. fixers, vs 5.6M), same look, same checks, owner's
pace (~21 cuts/min) unchanged. Unique gags/beats stay hand-made so videos don't turn samey (inauthentic-content rule).

## Steps (one session; hand off at ~150K per CLAUDE.md)
1. **Inventory (Sonnet helper, mechanical):** across vid4 host/p1..p6 block files, list each view's type (by what it draws:
   board/price flip, calendar/date flip, documents on a desk top-down, people line-up / crowd at marks, counter hit, host pop-up
   A/B/C/E, tag/quote card, chart/line, place wide with life). Count views per type and tokens/characters of code per type.
   Use `kit_b/kitdoc.py --list`, blockinfo, not whole-file reads. Output: a table; pick the 5-8 types covering the most views.
2. **Templates in the kit** (`kit_b/templates.js`, new file, loaded after acting.js): one function per type taking a settings
   object (words/times via `wd()`, place, marks, camera move, tags, sounds), built FROM the best existing block code (G's tile
   spin for flipBoard's early-text bug, D's deskCal, A/E's trading floor, J's board, etc.). Never change existing kit drawing:
   a new file only, so the look test stays identical — still run `frame_hash.py check` (13 min, background) before showing.
3. **Auto first draft** (`kit_b/draft.py <part dir> <block>.js`): reads the block's CONTINUITY row, script @-lines, timeline
   word times; writes `pN_<block>.js` as template calls for every view whose type it recognises, a clearly marked
   `// HAND:` stub for the rest, and the events (sounds) the templates imply. Zero tokens. Then blockcheck must load it.
4. **Helper changes:** `scene-block` becomes "polish the draft": read core pack + draft, write only the HAND views + gags, adjust
   template settings, one check round, notes. `scene-fix` test on **Sonnet** for checklist rows (owner rule: Sonnet for fixed-
   checklist work); main-chat look after the last fixer stays (it is the safety net for taste faults).
5. **Measure on block K** in the existing sandbox `host/p6k` (it holds today's trial K: save it as `p6_slide.trial1.js`,
   reset `p6_slide.js` to the stub in this plan's appendix, restore K's planned CONTINUITY row from `host/p6/packs/p6_slide.md`
   "YOUR row", delete `packs/p6_slide.notes.md`). Draft -> polish helper -> fixer(s) -> main-chat look. Count with
   `python3 _shared/toolkit/helper_tokens.py <session id>`. Compare stills with the approved K (render.py --stills at
   259.25 261.1 263.38 265.0 266.84 269.06 272.75 275.73 277.3 on host/p6 vs host/p6k; look.py sheet --cols 2).
6. **Owner gate:** one page/sheet: each template's look + block K side by side + the token numbers. Templates become standard
   only after the owner's OK; then PIPELINE_HOST §7 step 5, kit_b/README, agents, memory.

## Constraints
- Real Part 6 (`host/p6`) is PAUSED at its preview fixes (owner, 1 Dec); do not touch it. Sandbox `host/p6k` is for trials.
- Heavy jobs one at a time, `--pages 2` (owner: "ease on the cores"); blockcheck takes the lock itself (never wrap it in turn.sh).
- Uncommitted from the token-review-2 chat (commit only with the owner's OK, by name): Billion Counter repo `kit_b/kitdoc.py`,
  `kit_b/kitsrc.py`, `kit_b/scene_pack.py`, `kit_b/blockcheck.py`, `kit_b/blockcheck_page.py`, `kit_b/blockinfo.py`,
  `kit_b/README.md`, `PIPELINE_HOST.md`, `vid4 (Anthropic)/HANDOFF.md`, this file; shared repo `CLAUDE.md`,
  `.claude/agents/scene-block.md`, `.claude/agents/scene-fix.md`, `_shared/toolkit/helper_tokens.py`. Read `_shared/GIT.md` first.

## Appendix: block K's original stub (`host/p6k/p6_slide.js`)
```js
// STUB (main chat, 1 Dec): block `sl` (slide). Draws a blank page per view so the page boots; its helper replaces this file whole.
Object.assign(VIEWS, Object.fromEntries(['tower_grey', 'calendar_5', 'board_82', 'value_15t', 'sell_slip', 'slip_value', 'banks', 'analyst_signs'].map(id => [id, { mv: { a: [1.0, 960, 540], b: [1.0, 960, 540] }, draw: c => paperB(c, 6) }])));
```

## Status 2 Dec (steps 1-5 done, step 6 = owner gate; nothing committed)
- Built: `kit_b/templates.js` (9 templates: tplCalendar, tplBoard, tplDocs, tplDoc, tplCard, tplDeskSign, tplLineup, tplWide, tplHostB + tplCams),
  `kit_b/draft.py`, demo `kit_b/tests/templates/`. frame_hash check: 318 frames, 0 differ, events same.
- Inventory (395 views): side-session notes `inventory_views.md`. draft.py dry run on Part 6's other 13 blocks: ~47/112 views get a template.
- Block K in p6k: draw 2.5M (Opus, polish) + fix 0.8M (Sonnet) = 3.3M vs 5.6M original / 5.3M trial 1 (-41%; goal 2.5M not reached).
  Main-chat look: fixer skipped 2 sheets (rechecked: 0 rows) and the helper had swapped the row's "3,378,378 SHARES EACH" cue (restored).
  Open taste points for the owner: square gags differ (bunting + sweeper, less confetti), an2 smiles under BUY (approved: deadpan).
- Owner sheet: `vid4 (Anthropic)/host/p6k/out/templates_owner/owner_sheet.jpg`. Agents scene-block (1b) / scene-fix (6) edited, conditional on a DRAFT.

## Status 2 Dec, later (levers 1-2, owner: "go ahead"; nothing committed)
- Lever 1: `.claude/agents/scene-block.md` Budget section (one pack read, ONE kitdoc call, edits in 1-2 batches, blockcheck in the foreground,
  all sheets in one look, no full stills, ~100K cap that hands unchecked items on). Lever 2: draft.py grows (plan only, tplCams clue pages,
  tickers, new `tplChart`, doc/card branches that were counted but fell to HAND, wide + tag, extras off in board/host views);
  frame_hash 318 frames 0 differ. Part 6 dry run: 48 (true; the old log said 52) -> 75 of 108 views templated.
- Block K in p6k (trial 2): draw 1.6M (19 steps, peak 110K) + fix 0.8M (Sonnet) = **2.4M** vs 3.3M / 5.6M. Blockcheck 0 rows; main-chat
  look: wall chart in `banks` turned to 'down' (it rose while the price slides). Saved: p6_slide.templates1.js (+ notes).
  Owner sheet: `vid4 (Anthropic)/host/p6k/out/templates_owner/owner_sheet_v2.jpg`. Taste for the owner: the new K's gag is a sinking balloon +
  confetti (the approved K has the sweeper + bunting), so the square is quieter.
