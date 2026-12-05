# HANDOFF: OpenAI (vid5), script v1.2 + money kit approved, sketch wiring built (5 Dec, not committed: owner to OK); next: rough act sketches + Fish act takes

Repo: `2D/Billion Counter` (own git repo). Everything below is committed and pushed (5 Dec).
Written at: billion `a84d4d8` (shared repo: `99598fe`, on branch `fix/2d-step2-cleanup`). The next chat runs `git -C "2D/Billion Counter" diff --stat a84d4d8 -- "vid5 (OpenAI)" kit_b` and reads only what changed.

## The video (owner, 4 Dec 2026)
- **Title:** "OpenAI Is (Finally) Getting What It Deserves"
- **Idea, in the owner's words:** follow the money in and out of OpenAI with a running counter: who put the billions in, what running ChatGPT costs, what it earns, and how long the cash lasts.
- **Reference:** MagnatesMedia, "The INSANE Truth About OpenAI" (youtube.com/watch?v=dsDcQmJHwQc, 40 min, 1.2M views). It has 10 numbered parts. Every part ends on a cliffhanger line, and the reveal engine is "Publicly they said X. But the truth was very different", plus ironic callbacks ("Remember: the name OpenAI was chosen because..."). The ending covers where things stand now, a last twist, and a link to the next video.
- **Story first, money second** (owner, 4 Dec, after BEATS v1): "not make accents on the cash value, but on the story and facts that happened and play around that. The cash value is secondary" — an all-money video gets boring fast. Chapters are built on events (people, decisions, fights); figures only sharpen an event; the ledger and burn meter stay in the background.
- **No fairness or neutrality layer** (owner: "we do not care about that"): no fairness table, no fairness reviewer. The normal fact check and a source for every figure stay.

## Format (approved with BEATS v3 and the kit look)
- **Counter = a cash ledger:** RAISED / SPEND rows and a CASH LEFT line, plus a pencil PROMISED strip never added in (built: see Money kit). The big beat is the **runway clock**, stopping on JULY 2028 (our maths).
- **Running gag:** the **burn meter**, a taxi meter ticking at $1,427/s (F58); the host glances at it and double-takes; the end shows the spend during the video ("over a million dollars" said; the exact figure only on the receipt).
- **Reveals:** "Officially... but the numbers say...". Every chapter ends on a hook (now checked by H9).
- **H7:** this must differ from vid4 (shape 6, paradox opening, verdict-question ending, Doug gag). The plan is a new shape, "follow the money": an everyday-object opening and a where-now ending. Add it to PIPELINE_HOST §11 and `channel/episodes.json`.
- **Reuse** vid4's OpenAI-related places, cast and templates where they fit, but don't retell vid4's OpenAI scenes the same way.

## Pipeline rules decided 4 Dec (see PIPELINE_HOST §7)
- **Voice:** one Fish Drama 3 take per act. Directions are written in ONE pass at about 13 tags per 100 words (vid4 Act I level), and the whole act file is sped up to 1.2x with nothing cut. The paid voice is used from the sketch stage on.
  - Not built yet: an act-take mode in `eleven_voice.py`, a tag-density check, and a shared `kit_b/build_timeline.py` that reads act takes.
- **Sketches:** even rougher. The form isn't agreed; my proposal is one card per view, generated from the script.
- **Parts:** the `bc-blocks` workflow (`Animation/.claude/workflows/bc-blocks.js`) runs draw, then fix. It has not yet been tried on a real block.
- **Production map:** https://claude.ai/artifact/7oEEM1yobG8x8MKJUVh7Q6 (source: `process_map/index.html`).


## Where it stands (5 Dec)
- **Research + fact check done:** `facts.json` (every claim has verdict / label / checked), `SOURCES.md`, `FACTCHECK.md`, `research/open_questions.md`. Story events F73–F97 sourced. Settled conflicts and gaps are in `FACTCHECK.md`; key ones: 2025 loss = $20.92B operating (~$38.5B net, "$8B" cut); Q3 2026 loss = $10.9B adjusted (WSJ) / $13.5B with stock pay (FT), say both; the 2021 Microsoft amount was never disclosed ($ ???). F96 (Anthropic's incident) did not involve OpenAI.
- **`BEATS.md` v3 approved** (owner, 4 Dec): 6 chapters (The Promise · The Button · Five Days · The Fight · Last Resort · The Runway), ~15 min, story first; at most 2 ledger moves and 1 money reveal per chapter; cliffhanger last line per chapter.
- **`script.txt` v1.2 approved** (owner: "looks good"): host format, 51 shots, 2,313 words, ~13:37 estimate, host share 25% (at the floor, keep it). Five reviewers ran (`build/review/`); their fixes are in v1.2. 5 Dec: the four @counter lines say SPEND instead of OUT (no spoken words changed).
- **Five checkers on vid5 (5 Dec):** check_script 100/0, check_voice 8/0, check_repeats 3/0, check_thread 31/0, check_host 26/0 (H9 passes).
- **Open small items for the owner** (from the script chat): why AI costs so much is only implied (no compute-cost fact in facts.json); "Musk owns Twitter, now X" is common knowledge, not in facts.json. Re-check F20, F21, F52 and F55 before voice.

## Money kit (kit chat, 4–5 Dec): built, approved, committed
All code is shared in `kit_b/ledger.js` (every page already loads it). Owner approved the look on 5 Dec ("Yes, looks good"). Test page: `kit_b/tests/money/` (22 s, vid5's real chain); review pictures in its `out/` (`review_sheet.jpg`, `review_ledger_closeup.png`, `review_ledger_big.png`, `review_colours.jpg`).
- **Ledger, RAISED / SPEND mode** (`ledgerIO`, `ledgerParse`, `ledgerIOEvents`): `ledger()` switches to it when any value starts with RAISED / SPEND / CASH LEFT / PROMISED (OUT and SPENT are read as SPEND). Owner, 5 Dec: **EARNED removed, OUT renamed SPEND.**
  - Small card top-right (scale 0.8, inside the 24 px margin). Each row shows its newest entry (amount in marker, words small, labels REPORTED / COMMITTED / OUR MATHS / EXPECTED / PLEDGED in purple caps); earlier entries are tally marks; the old entry lifts away as the new one writes on.
  - **Colours:** RAISED green, SPEND red with a minus sign; only the numbers and row names are coloured, no band or highlight behind them (owner, 5 Dec). CASH LEFT is ink with a marigold letter fill and shows "$ ???" until its sourced entry.
  - PROMISED: dashed pencil strip marked "not added in", fed by `o.promised = [{t, v}]` (the script writes these as @mark lines). Big view: `o.big = {at, x, y, s, back}` slides it to the middle and grows it 1.9x (end_cash).
  - Old single-number mode (vid2–vid4) unchanged. The look-test fingerprints (`kit_b/reference/look_test_b.json`) were re-recorded on Chrome build 1255 (owner: "do what you think is best"); check = 0 of 318 differ.
- **Runway clock** (`runwayClock(c, t, x, y, r, o)`): `o.t0` draws the face; no `o.hands` = empty face (open_stakes, c5_cliff plants); `o.hands` adds hands, a marigold cash disc and the tag OUR MATHS · NOT A FORECAST (F57); `o.run = [t0, t1]` runs it down from SEP 2026 and stops on `o.stop` ('JULY 2028') with a kick.
- **Burn meter** (`burnMeter(c, t, cfg, o)`): taxi meter bottom-left above the subtitles (x 36–366, y 836–948), $1,427/s (F58). cfg: `on`, `race` windows, `sticky [t0, t1]` ("LATER" note, c2_demo → c5_meter), `bolted [t0, t1]` (the scene draws it on the Stargate podium with `{scene: true, x, y, s, bolts: true}`), `big` (end_meter), `final` (receipt "THIS VIDEO ≈ $X · OUR MATHS", X = rate × `cfg.end`, the real runtime). Use the receipt for end_meter's figure. The script's "$1,427 / SEC" tag "under the meter" would cover the subtitles: place it above the meter.
- **H9** in `check_host.py`: each chapter's last host line must be a hook (question, but, until, or a forward link); the End is exempt. Report only on older videos: vid4 flags 6, vid3 4, vid2 3 (their scripts were not changed).
- **Shared repo:** `notes_view.py` default heading is "NAME · script notes"; `tk.py` now finds the newest installed Playwright Chrome (build 1255 installed 4 Dec with the owner's OK).

## Sketch wiring (5 Dec, sketch-wiring chat): built and checked, NOT committed (commit only on the owner's word)
Changed: `kit_b/sketch.py`, `kit_b/sketch.js`, one line in `kit_b/ledger.js`, `kit_b/README.md`. What `sketch.py` now reads (see its docstring):
- **Acts:** numbered chapters ("2 · The Button") are acts, like "ACT II". vid5 = act 1 Cold open + ch 1 (191 s est), act 2 ch 2 (110 s), act 3 ch 3 (165 s), act 4 ch 4 (197 s), act 5 ch 5 + End (282 s); ~937 s in all at 170 wpm.
- **Plates:** openai_office, board_room, court_room, gov_hall, test_lab and trading_floor map to the kit places office, boardroom, courtroom, govroom, lab and trading.
- **`--est`:** times a sketch from the text (170 wpm, silent voice.wav) before any voice exists. All checks so far used it (no voice yet, $0).
- **Ledger:** RAISED / SPEND entries carry across acts (tally marks); PROMISED @marks feed `o.promised` (not written as marks); end_cash's "full-size ledger" views set `o.big` (back to the corner at burn_bars); "under the ledger" pencil notes (2021: $ ???) are written small under the card.
- **Burn meter:** on at "someone pays"; sticky c2_demo "not look" to the c5_meter peel; races on meter_race, after the peel, and on bag_vs_meter; bolted to a podium in c4_stargate; huge at end_meter; the "on the meter" @mark is the receipt (rate x runtime: $1.34M on the 937 s estimate; the script's "$1.28M" note must be recomputed from the final runtime). Close-ups of the meter show a big copy mid-page. The "$1,427 / SEC" tag sits above the meter.
- **Runway clock:** empty face at open_stakes and c5_cliff (c5_cliff writes itself on); hands at clock_runs, run until clock_stop, stops on JULY 2028; end_sign's clock shows it stopped.
- **Fixes found by looking:** the bolted podium meter wore the LATER sticky (it is a different meter and the joke reads its digits) → `ledger.js`: no sticky on a `bolts` copy; long top marks ran under the ledger card → shrunk/moved left in IO mode; "The Runway" banner hid behind the big ledger → above it; the host stood on the huge end meter → moved right.
- **Checks:** stills + sheets in `sketch/act1/stills/`, money moments in `sketch/act{1,2,4,5}/check/` (sheet.jpg, full-size crops); vid4 act 2 rebuilds byte-identical; look-test fingerprints re-checked after the ledger.js line.
- **Not the money kit, seen on the sheets (for the sketch round):** sketch.py gives people kit palettes by order, so e.g. Elon Musk is drawn as a woman in c1_start; vid4 fixed that per episode with `sketch/views.json` (`pal`, `who`). vid5 has no views.json yet. Many vid5 props fall back to the generic ones (e.g. the coin bag at c5_meter is not drawn). Long non-quote `[card]` banners (y 230, full width) can run under the ledger card's right end (c1_reveal1, still 108.6). Act 1 silent movie: `sketch/act1.mp4` (text-timed).

## Exact next step
1. **The script gate** (PIPELINE_HOST §7): rough act sketches + Fish act takes (one take per act, ~13 tags/100 words, 1.2x whole-file). Re-check F20, F21, F52 and F55 before voice. Still to build: the act-take mode in `eleven_voice.py`, the tag-density check, `kit_b/build_timeline.py` (act takes → line times for `sketch.py` instead of `--est`), and a vid5 `sketch/views.json` (cast palettes).
