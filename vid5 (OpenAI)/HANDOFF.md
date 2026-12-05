# HANDOFF: OpenAI (vid5), script v1.2 read + kit built; next: rough act sketches

Repo: `2D/Billion Counter` (own git repo). vid5 research, fact check and approved beats are committed (4 Dec, "Billion Counter vid5: fact check + approved beats"); diff against that commit (`git -C "2D/Billion Counter" log -1 -- "vid5 (OpenAI)"`).
Written at: the billion commit \"Billion Counter vid5: script v1.2\" (4 Dec); the next chat diffs vid5 against `git -C \"2D/Billion Counter\" log -1 --format=%h -- \"vid5 (OpenAI)/script.txt\"`.

## The video (owner, 4 Dec 2026)
- **Title:** "OpenAI Is (Finally) Getting What It Deserves"
- **Idea, in the owner's words:** follow the money in and out of OpenAI with a running counter: who put the billions in, what running ChatGPT costs, what it earns, and how long the cash lasts.
- **Reference:** MagnatesMedia, "The INSANE Truth About OpenAI" (youtube.com/watch?v=dsDcQmJHwQc, 40 min, 1.2M views). It has 10 numbered parts. Every part ends on a cliffhanger line, and the reveal engine is "Publicly they said X. But the truth was very different", plus ironic callbacks ("Remember: the name OpenAI was chosen because..."). The ending covers where things stand now, a last twist, and a link to the next video.
- **Story first, money second** (owner, 4 Dec, after BEATS v1): "not make accents on the cash value, but on the story and facts that happened and play around that. The cash value is secondary" — an all-money video gets boring fast. Chapters are built on events (people, decisions, fights); figures only sharpen an event; the ledger and burn meter stay in the background.
- **No fairness or neutrality layer** (owner: "we do not care about that"): no fairness table, no fairness reviewer. The normal fact check and a source for every figure stay.

## Format (proposed; the owner has not yet said yes to the details)
- **Counter = a cash ledger:** IN and OUT columns with a cash-left line that settles after each chapter. The big beat is a **runway clock** (months the cash lasts). This needs a kit change: ledger.js has no IN/OUT mode yet.
- **Running gag:** a **burn meter** (a taxi-style meter ticking at the sourced spend per second). The host glances at it and double-takes; the end shows the spend during the video.
- **Reveals:** "Officially... but the numbers say...". The official line is written neatly, then the sourced figure writes itself underneath and the ledger moves. There is a cliffhanger last line in every chapter, which could become a `check_host.py` rule.
- **Draft chapter path (research decides):**
  - open: "every time you hit Enter, someone pays"
  - 1: the promise (non-profit pledges vs what was paid)
  - 2: the big cheques
  - 3: the bill (compute)
  - 4: the earnings
  - 5: the gap (losses, commitments)
  - end: the runway clock and where things stand now
- **H7:** this must differ from vid4 (shape 6, paradox opening, verdict-question ending, Doug gag). The plan is a new shape, "follow the money": an everyday-object opening and a where-now ending. Add it to PIPELINE_HOST §11 and `channel/episodes.json`.
- **Reuse** vid4's OpenAI-related places, cast and templates where they fit, but don't retell vid4's OpenAI scenes the same way.

## Pipeline rules decided 4 Dec (see PIPELINE_HOST §7)
- **Voice:** one Fish Drama 3 take per act. Directions are written in ONE pass at about 13 tags per 100 words (vid4 Act I level), and the whole act file is sped up to 1.2x with nothing cut. The paid voice is used from the sketch stage on.
  - Not built yet: an act-take mode in `eleven_voice.py`, a tag-density check, and a shared `kit_b/build_timeline.py` that reads act takes.
- **Sketches:** even rougher. The form isn't agreed; my proposal is one card per view, generated from the script.
- **Parts:** the `bc-blocks` workflow (`Animation/.claude/workflows/bc-blocks.js`) runs draw, then fix. It has not yet been tried on a real block.
- **Production map:** https://claude.ai/artifact/7oEEM1yobG8x8MKJUVh7Q6 (source: `process_map/index.html`).

## Where it stands (4 Dec, end of the fact-check + beats chat)
- **Research done** (Round 1, Sonnet): `facts.json`, `SOURCES.md`, `research/open_questions.md`.
- **Fact check done** (`FACTCHECK.md`):
  - Round 2: blind Sonnet check on live pages. 72 money claims: 30 confirmed, 40 relabel (reported / projected / our maths), 2 cut (F18, F42), plus a 12-item cut list of single figures.
  - Round 3: the main chat re-opened the five lean-on figures live, and all match.
  - Every claim in `facts.json` now has `verdict` / `label` / `checked`.
- **Conflicts settled:**
  - The Q3 2026 operating loss has two measures: $10.9B adjusted (WSJ) and $13.5B including stock pay (FT). Say both.
  - The 2025 loss: $20.92B operating, about $38.5B net (mostly a one-off non-cash charge). "$8B" is cut.
  - The latest round: $30B was the target at $1.25T pre-money (CNBC). About $11B closed first (Bloomberg). The target was then cut to $20B (FT, 1 Dec). The last closed round is $122B at $852B post-money (company).
- **Gaps filled or closed:**
  - The 2021 Microsoft investment is real, but its amount was never disclosed (the ledger shows $ ???).
  - 2022: revenue $28M and loss about $540M (reported).
  - 2023: only run-rates exist.
  - Altman's ads quote: "uniquely unsettling" is confirmed, and "last resort" is the Irish Times' report. Say "in 2024 at Harvard" (the date is unsettled).
- **Story events sourced** (Round 2b, Sonnet, live pages): F73–F97, 25 events, 2018–2026:
  - Musk's exit and OpenAI's account of it; GPT-2 held back; the ChatGPT launch; GPT-4;
  - the five days in Nov 2023; the NYT and Musk suits; the 2024 departures and "Sky";
  - Stargate, DeepSeek, the $97.4B bid, the non-profit keeping control, GPT-5's backlash;
  - the ads, the Musk trial, the sandbox breakout, the 2026 departures.
  - The main chat re-checked 8 key quotes on the saved pages, and all match.
  - Not sourced: Musk's own account of his exit, any reason for the firing beyond "not consistently candid", and the full 2026 departure count.
  - F96 (Anthropic's incident) did not involve OpenAI. Don't use it as a joint event.
- **`BEATS.md` v3** (story first; the owner folded The Exodus in and kept 15 min, 4 Dec):
  - 6 chapters (The Promise · The Button · Five Days · The Fight · Last Resort · The Runway), each built on events, with a time budget per chapter (~15 min, ~2,400 words);
  - the departures are a montage at the end of Five Days; the lawsuits open The Fight; the "Sky" voice (F86) is cut for time;
  - at most 2 ledger moves and 1 money reveal per chapter; the money comes forward only at the end (runway clock, late July 2028, our maths);
  - 7 reveals, mostly about decisions and promises; a cliffhanger last line per chapter;
  - 53 claim ids, all existing, none cut.
- **H7:** shape 11 was added to PIPELINE_HOST §11 and `channel/episodes.json` (vid5 entry). `check_host.py` H7 passes on a header stub against vid2–vid4.
- **Nothing committed** (owner: commit only when told).

## Approved and still open
- **Approved (owner, 4 Dec, "Looks good" on BEATS v3):** the story-first balance; shape 11, the Enter-key opening, the where-now ending and the burn-meter gag; 6 chapters at 15 min.
- **Also approved (owner, 4 Dec, "yes to all"):**
  - the full ledger: RAISED / SPEND / CASH LEFT, plus the PROMISED strip (needs a `ledger.js` IN/OUT mode);
  - a cliffhanger rule (H9) to add to `check_host.py`;
  - keeping the 2028 runway path (late July 2028, our maths);
  - re-checking F20, F21, F52 and F55 before voice.

## Script (4 Dec, script chat): `script.txt` v1.2, reviewed, all checks pass
- Host format, 51 shots, 2,313 words, check_script estimate 13:37 (target 13:00-15:00, = ~15 min at 160 wpm). Header: SHAPE 11 / everyday-object / where-now / burn-meter.
- Passing: check_script S0-S11, check_host H0-H8 (host share 25%: at the floor, keep it there), check_voice, check_repeats, check_thread. H9 checked by hand: every chapter's last line is a hook.
- Hand rules checked: max 2 ledger moves per chapter (1:2, 2:2, 3:0, 4:2, 5:2, end:1), 1 money reveal per chapter, never 2 figures in a line or 3 figure lines in a row, labels said aloud.
- Ledger encoding: one @counter chain, each value = the row that moves + its newest entry (rows not summed; only CASH LEFT shows a total, from F55). The kit chat reads this.
- Choices made in this chat (tell the owner): F74's "we and Elon decided ... for-profit entity" quote is NOT in facts.json, so Reveal 1 uses "Elon wanted majority equity..." + the "cash cow" email instead. Ch 3's cliffhanger now says Musk is "already in court" (his suit, Feb 2024, comes before the Sep 2024 for-profit report); ch 4 opens with {jump: back}. F17 ($122B committed, Mar 2026) added to ch 5 so CASH LEFT >$100B makes sense. "The Times case is still running" dropped (not in facts.json). Stargate's Son/Ellison and the trial lawyers are shown by name tag, not said (name load). Added sourced detail for time: Microsoft's undisclosed 2021 cheque, Azure exclusivity, Brockman's "I quit", Leike's first line, Murati's and Altman's September quotes, Ellison's Texas sites, GPT-5's "way dumber", the judge's "dismiss on the spot", ads in 40+ countries, Altman's "ill-advised moment to go public".
- Reviewers (fresh helpers, prompts in `build/review/prompts/`, answers in `build/review/*.json`): lore_checker, line_editor, thread_reader (Sonnet), story_listener, confused_viewer (Opus; required by PIPELINE_HOST §7 before the script gate). All five ran and v1.2 applies their fixes: all 18 lore points (e.g. 'not since' dropped, FT/Information labels, 'within four years', 'says he'll appeal'), pronoun fixes, the rival named (Anthropic), the $1,400/s line says what it is, the poem gag paid off, DeepSeek and the sandbox tied back, the round put in time order, Ellison named. The end burn line says 'over a million dollars'; the mark's exact figure is recomputed from the final runtime x $1,427/s at the voice stage. Open small items for the owner: why AI costs so much is only implied (no compute-cost fact in facts.json); 'Musk owns Twitter, now X' is common knowledge, not in facts.json.

## Kit chat (4 Dec): all five items built and tested, NOTHING committed (owner: commit only when told)
Code is shared in `kit_b/` (never per episode); the clock and meter sit in `kit_b/ledger.js`, which every page already loads.
- **Ledger IN/OUT mode** (`ledger.js`: `ledgerIO`, `ledgerParse`, `ledgerIOEvents`): `ledger()` switches to it by itself when any value starts with RAISED / SPEND (or OUT) / CASH LEFT / PROMISED, so vid5's @counter chain is read as written (all 9 values parse; `'(empty)'` is skipped).
  - It is a small card in the top-right corner (scale 0.8, x up to 1892, y 28 to ~290, inside the 24 px layout margin). Each row shows its newest entry: the amount in marker, then the words and note small in pencil, with labels (REPORTED / COMMITTED / OUR MATHS / EXPECTED / PLEDGED) in coral caps. Earlier entries stay as pencil tally marks, and the big view spells them out in a history line. The previous entry lifts away as the new one writes on, and the newest move gets the marigold highlighter.
  - **Colour code (owner, 4 Dec: "green for raised or gained and red for wasted, spent"):** RAISED amounts, names and tallies are green; SPEND (was OUT) is red, with a minus sign added. Owner, 5 Dec: only the numbers carry colour, no band or highlighter behind them. CASH LEFT is ink with a marigold letter fill. Labels (REPORTED...) are purple, so red only means spent. Review: `kit_b/tests/money/out/review_colours.jpg`.
  - CASH LEFT shows "$ ???" in pencil until its entry arrives. The PROMISED strip is a dashed pencil box marked "not added in". Its entries come from `o.promised = [{t, v}]`, because the script writes them with @mark lines, not @counter.
  - Big view: `o.big = {at, x, y, s, back}` slides the card to the middle and grows it 1.9x (end_cash). - Old single-number mode: no code path changed (only a switch line). vid2–vid4 values never start with a row name. Look-test `frame_hash.py check` on the new Chrome (build 1255): 22 of 318 frames differ (138–156, 169–176), sounds the same. The **committed** ledger.js gives the **same 22 frames**, so Chrome caused them, not this change. Owner said "do what you think is best" (5 Dec): `kit_b/reference/look_test_b.json` re-recorded on build 1255, then `check` = 0 of 318 differ, events same. Uncommitted; commit it with the kit change when told.
- **Runway clock** (`runwayClock(c, t, x, y, r, o)`, `runwayClockEvents`): `o.t0` writes the face on (rim, then 12 ticks). With no `o.hands` it stays an empty face (the open_stakes and c5_cliff plants). `o.hands` pops the hands and a full marigold "cash" disc, plus the tag OUR MATHS · NOT A FORECAST (F57). `o.run = [t0, t1]` spins the hands (fast, then slowing), empties the disc and rolls a month window from SEP 2026; it stops on `o.stop` ('JULY 2028') in coral with a kick. Sounds: one wall-clock tick per month, then a soft impact.
- **Burn meter** (`burnMeter(c, t, cfg, o)`, `burnMeterEvents`, `burnTotal`, `burnShort`):
  - A taxi-yellow meter bottom-left, above the subtitle band (x 36–366, y 836–948), with an odometer in coral digits at $1,427/s (F58). Digits that change faster than ~18 a second blur.
  - cfg: `on` (pops in, the flag flips out, starts from $0.00); `race` windows (shake, every digit blurs, speed lines; the value stays true); `sticky [t0, t1]` (yellow "LATER" note slapped on, peeled off: c2_demo → c5_meter); `bolted [t0, t1]` (the corner is empty and the scene draws it with `{scene: true, x, y, s, bolts: true}`: c4_stargate); `big` (1.7x in its corner: end_meter); `final` (a receipt "THIS VIDEO ≈ $X · OUR MATHS" pops above it, X = rate × `cfg.end`, the real runtime).
  - Use the receipt for end_meter's "≈ $1.28M" @mark instead of writing it by hand. The script's "$1,427 / SEC" tag "under the meter" would sit on the subtitles, so place it above the meter.
- **H9** in `check_host.py` (PIPELINE_HOST §4 and the README updated to H0–H9): chapters split at @turn and `# CHAPTER`, and the last chapter is exempt. A hook is a question, *but*, *until*, or a forward link. Forward links are link words (next, still, not yet, about to...), teasers (the man who, the one, of their own, already, within N years, on a Wednesday, exactly when) or the next chapter's title. A script with no HOST lines is read on its narrator lines.
  - vid5: all 6 pass (Cold open "the man who", ch1 "within four years", ch2 "is exactly when", ch3 "the man who", ch4 "the one", ch5 question).
  - Report only (scripts not changed): vid4 flags 6 of 8 (cold open, a1/a3/a4/a5 clues, a6_filing); vid3 flags 4 of 7 (title, a2_drift, a3_imac, a5_five); vid2 flags 3 of 7 (cold_2, title, a2_close_partner). vid4 now shows 3 failed checks instead of 2.
- **notes_view.py** (`_shared/toolkit`, shared repo): the default heading is now "NAME · script notes".
- **Rendering note:** `.venv`'s Playwright had moved to Chromium build 1255 and the browser cache was empty, so renders failed. With the owner's OK, `playwright install chromium chromium-headless-shell` was run (4 Dec). `_shared/toolkit/tk.py` pinned `CHROME` to chromium-1254, so it now picks the newest installed build (a shared-repo change). All test stills were re-rendered on the new build (`kit_b/tests/money/out/review_sheet.jpg`).
- **Test:** `kit_b/tests/money/` (money.html + money.js, 22 s, vid5's real chain). Stills: `render.py … --stills 1.2 4.0 8.8 13.5 14.6 16.4 17.6 19.0`. Checked on sheets and crops: ledger rows and labels, the lift-away, the "$ ???" handover, the big slide out and back, clock plant/run/stop, meter flag/race/sticky slap and peel/big/receipt/bolted on a podium.
- **vid5 checks rerun after the kit:** check_script 100/0, check_voice 8/0, check_repeats 3/0, check_thread 31/0, check_host 26/0 (H9 passes; same two warnings as before).

## Exact next step
1. **Owner:** kit look approved (5 Dec: "Yes, looks good", after the no-background colour change). Kit committed + pushed (billion `ee4ab3b`, shared `99598fe`); the no-background change is not committed yet. Owner, 5 Dec: EARNED row removed, OUT renamed SPEND (ledger.js still reads OUT/SPENT as SPEND); script.txt's 4 @counter lines + ledger note changed to SPEND; five checkers rerun: 100/8/3/31/26, 0 failed.
2. **Sketch wiring (not done; it was not on this chat's list):** `sketch.js` already gets the IN/OUT ledger through the switch in `ledger()`, but it does not pass `promised` or `big` and draws no meter or clock. Before the act sketches, teach `sketch.py`/`sketch.js` to read the PROMISED @mark lines, the burn-meter @gag/@cut states and the clock views, or draw them in the act pages.
3. Then the script gate (PIPELINE_HOST §7): rough act sketches plus Fish act takes (one directions pass at ~13 tags/100 words). Re-check F20, F21, F52 and F55 before voice.
