# HANDOFF: OpenAI (vid5). 7 Dec: depth/3D kit move DONE (step 1, uncommitted); labels/cues PICKED: B bold + punch (kit_b/labels.js, opt-in, not wired yet), then depth on the act sketches, then the 12 3D moments

## Cold open rebuilt: option F (7 Dec, cold-open chat; owner: "Build F"; committed + pushed: billion `348e727` with the 6 Dec overnight vid5 work, shared `905e514` voice tools, shared main fast-forwarded to it)
- **Script approved as v1.3 (owner, 7 Dec: "Script looks good").** The 6 Dec proposed fixes (confused-viewer gaps, F98/F99) and the "but / therefore" pass are NOT applied; voice-timed length 15:21 (920.7 s, sketch/take act1-5).
- **script.txt v1.3:** the Cold open chapter is option F of `COLD_OPEN_OPTIONS.md` (3 shots, 74 words, ~30 s): open_meter
  (frame 1 = chat bubble tagged OPENAI + the burn meter racing = the plant; "Every second, OpenAI spends about fourteen hundred
  dollars of cash..." + "How long can it keep that up?"), open_enter ("Every time you hit Enter, someone pays."), open_promise
  (the 2015 promise in the host's words + the unchanged hand-off "the man who walks out on it"). Header: `# OPENING:
  cold-open-gag`, meter "paid 4 times". Chapters 1-End unchanged (diff-checked). Backup of the v1.2 file:
  /private/tmp/claude-502/s/877421795232/scratchpad/script_before_F.txt (scratch, may be cleared).
- **Owner decisions this chat:** no "Hey guys" greeting ("Remove the hey guys"); the title + thumbnail stop the scroll, the cold
  open confirms the click ("to stop scrolling, it's a thumbnail and title work"). Research behind F (19 top videos: Crayon
  Capital, Paper Billions, MagnatesMedia, How Money Works, Modern MBA; Tuan Le's storytelling article) is in COLD_OPEN_OPTIONS.md.
- **Checks on v1.3:** check_script 107/0 (13:12 est), check_host 26/0 (H4 plant 0:00 + 4 pays, H7 passes), check_voice 8/0,
  check_repeats 3/0. **check_thread 2 FAIL** (c1_start: Sam Altman is now first named there with Musk, no role, 2 new names
  in one shot; the old cold open had introduced him). A fix (split c1_start into c1_start "One of its backers is its future
  boss, Sam Altman." + c1_pledge "Another backer is a name you know even better: Elon Musk...") passes all five checkers on a
  scratch copy. **Applied** (owner: "Yes, do both"): all five checkers 0 failed (check_script 108, check_thread 47,
  check_voice 8, check_repeats 3, check_host 26).
- **Voice directions** (`voice_direction_drama.json`) rewritten for the new cold open + c1_start_3 / c1_pledge_1-2; old keys
  dropped (194 -> 190). Act 1 dry run: 3,251 bytes, 13.2 tags/100 words, $0.0325 promo. Backup of the old file:
  /private/tmp/claude-502/s/877421795232/scratchpad/voice_direction_drama_before.json (scratch).
- **Act 1 re-voiced (7 Dec, Fish WEBSITE, not the API):** the API answered HTTP 402 (wallet empty, nothing charged), so the owner
  approved the fish.audio text-to-speech page (Plus plan credits). Voice Kai (id 0db6e93a…, checked), model Drama 3, speed 1x, text =
  voice/act1_request.txt (3,251 chars) pasted as is. Cost ~3,300 website credits (247.1k -> 243.8k), logged in voice/COST.md (no $).
  The site returns 2 takes: **B passed** check_take (medium.en: 416 words, 0 added/dropped/wrong) and is now voice/act1_raw.mp3
  (193.3 s; act1_raw.txt = the text sent; act1_words.json + act1_check.json); act1_x1.20.mp3 = 161.1 s (atempo 1.2, as the tool does).
  A failed (said "contract" for "conflict", dropped "Officially, it's a quiet goodbye", added "cash flow") and is kept as
  act1_web_takeA.mp3. Old take archived as act1_raw_20261206-041748.* / act1_x1.20_20261206-041748.mp3 (241.4 s raw). Website takes
  are 128 kbps (API: 192). The act1_*_small.en.json files are the OLD take's and are stale.
- **Act 1 sketch re-timed (7 Dec):** `sketch.py build|stills|render <ep> --act 1 --take --words voice/act1_words.json` (from
  Animation/). 162.9 s (was ~201 s), 72 cues on their words, 6 views slipped (0.07-0.6 s) for 1.85 s, 0 need a [short pause]; the
  one "misheard" note (dollars) is whisper writing "$1400". All 50 stills / 9 sheets looked at; sketch/act1.mp4 rendered (1080p30,
  voice in, 4:50). Old video: sketch/act1_20261206-0434_oldvoice.mp4. Meter ends act 1 at ~$231k (= $1,427 x 162.9 s).
- **Act 1 drawing faults fixed (7 Dec, owner: "Yes, fix them"; kit_b/sketch.py + sketch.js, the other chat's uncommitted files,
  edited in place; backups /private/tmp/claude-502/s/877421795232/scratchpad/sketch.{js,py}.before):**
  1. **Counters only on their beats (the "Simpler screens" rule below is now BUILT in the sketch):** sketch.py money() writes
     `burn.show` (the shots holding a burn-meter @gag) and `ledgerShow` (each @counter move / PROMISED write / ledger note / ledger
     view / big ledger: 0.6 s before to 3 s after, gaps < 0.8 s merged); sketch.js `skSlide` slides the meter in from the left and the
     ledger in from the right over 0.5 s, away over 0.45 s after the window (the meter's own click-on stays its entrance at the plant).
     Act 1: meter 0.45-10.2 s only; ledger 48.4-54.3 s and 141.5-145.1 s only.
  2. open_meter/meter_first: a doodled chat bubble with OPENAI written in it (`skChatBubble`), the separate OPENAI tag dropped.
  3. open_enter/enter_key: a mitten on a sleeve comes down, presses ENTER (0.55 s in, holds 0.9 s), lifts; a chat bubble pops up.
  4. c1_reveal1 "a screenshot of an old email ... one line circled": the email card (SKIO2 email5 checked first for that phrase), and
     the "cash cow" line is ringed (the words were only in the quote, not the view text).
  5. c1_capped bank hall: the hall's own sign reads NON-PROFIT (skPlaceO bank name from "sign X" in the shot), no longer written over BANK.
  Safety: everything is gated on SK.io / SK.burn (vid5 only). vid4 act 2 rebuilt to scratch: sk.js + views.txt byte-identical; vid4
  sk.js has io false / no burn, so no new code runs; channel/look_test_b does not load sketch.js. All 50 act 1 stills looked at.
  Act 1 render with all 5 fixes: sketch/act1.mp4 = **sketch/take/act1.mp4** (the take set; same sk.js; old take-set act 1 kept as
  take/act1_20261206_oldvoice*). Frames checked in the video: meter slides away at 10.2 s, mitten tap + bubble 10.5-11.6 s, ledger
  on 49-54.3 s and 141.5-145.1 s, off otherwise.
  **Acts 2-5 (sketch/take/act2-5.mp4) are take-timed but still show both counters on every view** (built 6 Dec, before 1-5): rebuild
  each with `sketch.py build|stills|render <ep> --act N --take --words voice/actN_words_small.en.json --out <ep>/sketch/take/actN`
  (~5 min render each) when wanted.
- Also updated: BEATS.md (cold open, shape table, meter, time budget), `channel/episodes.json` vid5 opening = cold-open-gag.
- **Skipped (owner, 7 Dec: "Can you just not render them in the final renders?"):** re-rendering acts 2-5 take sketches with the counter fix; the rule goes into the FINAL scenes instead (see "Simpler screens" below). Any later sketch rebuild picks it up automatically.
- **Not done:**
  the thumbnail (none yet; its image should match F's first frame); a "but / therefore" pass on the 4 shots that open on
  "Then" / "And" (c1_musk, c4_control, c4_cliff, end_twist) from the article.

Repo: `2D/Billion Counter` (own git repo). Everything up to the 5 Dec sections is committed and pushed; the 6 Dec overnight work is NOT committed (see OVERNIGHT_REPORT.md).
Written at: billion `5ad9994` (6 Dec; was `a84d4d8` before the sketch wiring) (shared repo: `99598fe`, on branch `fix/2d-step2-cleanup`). The next chat runs `git -C "2D/Billion Counter" diff --stat 5ad9994 -- "vid5 (OpenAI)" kit_b` and reads only what changed.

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

## Sketch wiring (5 Dec, sketch-wiring chat): built, checked, committed and pushed as `5ad9994` (owner: "Yes, commit it", "Push")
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

## 3D moments and pace (decided 7 Dec, depth-test chat; billion `3995b45`)
The depth + 3D camera look test is done and committed: `kit_b/tests/depth/` (read its `HANDOFF.md`, top section "round 4 (CALM)"; the approved page is `fun/fun.html`).
- **Look:** STYLE 'ink' (hand-drawn: every 3D surface unlit in its 2D colours, bold marker outlines, paper background). No floor shadow. The presenter is a flat sprite in his exact 2D style.
- **Pace (new rule, shared `_shared/rules-2d/STAGING.md` § "Pace: the narration leads", committed `31a6beb`):** the narration sets the pace. Never pauses or re-speeding; entrances ~0.5 s with a soft settle, arrivals 0.8 s+ apart, one view per phrase, camera moves 1.2 s+. Applies to the WHOLE video, the 2D shots too. In the test it is `window.CALM` (test only, NOT in the kit; owner: "No it's fine" to a kit-wide default for now).
- **Two kinds of depth (owner, 7 Dec):**
  - **In-2D depth on EVERY 2D shot** (owner: "Yes, every 2D shot"): `kit_b/depth.js`. The flat drawings sit on stacked sheets at different distances (parallax as the camera moves), with soft focus on things close to the lens (like the blurred mug in the test's boardroom shot, `foreMug`), warm cut-out shadows, and hinge pop-ups. The test's act 3 on `fun.html` / `deep.html` shows it. In the test it is the non-FLAT `plan()` planes in `lt_depth.js` (`p`, `lift`, `blur`, `depthOnly`, `dof`, `focus`).
  - **12 real-3D moments** (`kit_b/popup3d.mjs`; owner on the list: "Add as many as you can where it makes sense"), each about 3-8 s, on its words:
    1. **Cold open, the Enter key (re-planned 7 Dec for cold open F, owner: "Make the Enter key the 3D beat"):** the WHOLE
       open_enter shot is the 3D moment, 10.2-13.43 s on the act 1 take (3.2 s; the old "page drops away, the meter starts
       ticking" no longer fits: the meter is on screen from frame 1 now and slides away at 10.2 s). Beats on the voice
       (sketch/take/act1/timing.json): 10.2 the giant ENTER key pops up out of the page (~0.5 s settle) · 10.35-11.55 "Every
       time you hit Enter" a low push-in on the key (one 1.2 s+ move) · 11.23 "Enter," his mitten presses it, the key sinks
       with a click + impact ticks · ~11.6 one chat bubble pops up out of it · 12.05-13.43 "someone pays" the camera pulls back
       and up to the host (presenter3D sprite) as he turns to the lens; then a plain cut to open_promise (2D). The script's
       two views (enter_key, host_lens) become this one moment; no spoken words change.
    2. **Every chapter turn (6):** a slow move along the timeline road to that chapter's landmark card (road + landmarks in `lt_fun.js`).
    3. **Ch 3 · Five Days:** the five days as a desk calendar whose pages flip past (Fri 17 → Wed 22 Nov).
    4. **Ch 3 · the staff letter:** "more than 700 of about 770" as about 700 tiny paper figures popping up around him while the camera pulls back.
    5. **Ch 3 · the exits:** a slow move along a long boardroom table while chairs empty one by one (Sutskever, Leike, Murati / McGrew / Zoph).
    6. **Ch 4 · DeepSeek:** a small DeepSeek card topples Nvidia's towering $600B bar like a domino; low angle.
    7. **Ch 4 · the two offers:** Musk's $97.4B card next to Altman's "$9.74 billion for Twitter" card; a pull back shows the tenfold size difference.
    8. **Ch 4 · Stargate "$500 billion":** the four on a pop-up stage, the burn meter bolted to the podium (meter pay 2); pull back to the promised data centres as dashed outlines (`promiseDraw` in `lt_fun.js`).
    9. **Ch 5 · the trial:** a pop-up courtroom page; a slow arc between the two lawyers' quote cards ("stole a charity" / "didn't get his way").
    10. **Ch 5 · the sandbox:** a small model figure climbs out over the wall of a literal sandbox on the page; low angle (OpenAI's own account, F95).
    11. **End · The Runway:** the tested beat (bars, runway clock, bills off the torn edge, pull back to him by the clock). Fix: the bills view is 1.25 s, under STAGING's 1.85 s.
    12. **End · the road ahead:** past NOW, four cards stand up for what's still open (the IPO "in 2027", Musk's appeal, the Times case, the board that's gone).
  - Left out on purpose: the 26% / 27% / 47% ownership split (another money graphic; story first). About one moment a minute is the ceiling; more and 3D stops feeling special.
- **Next (fresh chat, handoff at ~150K):** move the reusable 3D parts out of `tests/depth/lt_depth.js` / `lt_fun.js` into kit files (scene setup, camera helpers, ink style, road + landmarks, promise outlines, a precheck for text drawn inside 3D cards), then put the in-2D depth on the 2D shots and build the 3D moments one at a time, each shown as stills before any full render (owner: "Talk to me first before starting any renders").

## Simpler screens: the two counters show ONLY ON THEIR BEATS (owner, 7 Dec: "Show only on beats"; BUILT in the sketch 7 Dec, see the top section; still to carry into the drawn scenes)
Owner: "make the screen/scenes sometimes simpler because there are too many elements like the top right counter and the bottom
left counter. It's too much." Decision: both stay in the script, hidden by default. **Ledger** (top right): slides in on each of its
11 @counter moves, holds ~3 s, slides away (plus the end_cash big ledger). **Burn meter** (bottom left): shown only in its 5 @gag
beats (plant on the cold open's first frame + 4 pays; was 6 before the 7 Dec cold open F). Script words unchanged by this; the cold open was reworked separately (prompt:
`COLD_OPEN_PROMPT.md`). To build: sketch.js skOverlay (burnMeter / ledger calls ~line 597-604; another chat's uncommitted file:
coordinate) and the scene templates; timing per STAGING "Pace" (entrances ~0.5 s, exits never a plain cut).

## Labels / cues restyle: PICKED B bold + punch (owner, 7 Dec: "B bold + punch"); options built in the labels chat; nothing committed
- **Pick: `labelStyle('bold', { motion: 'punch' })` for vid5.** Not wired into any page yet: vid5 has no drawn scenes; wire it where vid5's scene pages / templates load the kit (after marks.js + acting.js), and fix the sketch name-tag anchor below. Then fingerprint check + precheck if shared code changes.
- New kit file `kit_b/labels.js` (opt-in, loaded by NO page yet): `labelStyle(look, { motion })` swaps the kit's `swipeLabel`
  (so `arrowTag` too) and `cue` for restyled ones with the same arguments; `labelStyle('marker')` puts the kit's own back.
  Looks: `'marker'` (A, today's), `'bold'` (B: type x1.15, stronger colours, solid colour tag with thick outline + ink drop block;
  cues as heavy outlined letters with an ink drop on a double swipe), `'cutout'` (C: coloured paper sticker with a white die-cut
  border, a tape strip, depth.js's warm lifted shadow; cues on a torn paper strip taped at both ends). Motions: `'pop'` (kit pop,
  calm.js pop when calmOn) or `'punch'` (slap from 1.35x with a small turn in 0.2 s, one small bounce, settled ~0.5 s, the swipe
  scribbles on, three impact ticks; a cut-out's shadow shrinks as it lands). Any look x any motion.
- Proof the default is untouched: marks.js / acting.js / paper.js / core.js have no diff; software-canvas hashes of real frames
  (fun.html, act 3 sketch, vid4 Part 5) are identical before loading labels.js, after loading it, and after cutout -> marker.
  So the look-test fingerprint check is not needed until a pick is folded into shared code.
- Stills sheets (no render, $0): `kit_b/tests/labels/sheets/` 1-4 same frames side by side A / B / C (fun.html, vid5 act 3 + act 5
  sketches, vid4 Part 5 as the cue-heavy host view: vid5 has no drawn host scenes yet), 5 close-ups, 6-8 entrance frames per
  look x motion (+0.03 ... +0.70 s). Rebuild: `kit_b/tests/labels/shoot.py fun act3 act5 p5` then `sheets.py` (.venv python).
  The REPORTED tag on fun.html is the test's own cream card (lt_depth.js popDraw), not swipeLabel; for B / C the stills swap it
  for the styled tag (harness only) to show how it would look once it uses the kit tag.
- Found on the sheets: an opaque tag (B or C) covers the top of the person's head on the sketch name tags (sketch.js skPeople
  anchors them at `xs[i] + Hh * 0.2, y - Hh * 0.78`; the see-through swipe hid it). Fix in sketch.js when a pick is made (another
  chat's uncommitted file: coordinate). C's WON'T CROSS strip sits close to the board's right edge (vid4 placement).
- Next: the owner picks a look + motion (or a mix). Then fold it in (opt-in or vid5+ default), rerun the look-test fingerprint
  check if shared drawing code changes, precheck the five tests/depth pages, then step 2 (the A/B question below is still open).

## NEXT (owner, 7 Dec, end of the kit-move chat): restyle the labels / tags and cue cards BEFORE any render (start here)
Owner: "Before renders, we need to adjust visuals, i think they are not catchy enough and the general style fo the labels or cues".
Answers to my questions: elements = **labels / tags** (marks.js `swipeLabel`, name tags, REPORTED / NOT A FORECAST style tags) and
**cue cards** (acting.js cues while the host talks); NOT headers, NOT quote cards. Directions to explore, all three: **bolder + more
colour** (thicker marker, colour fills, highlighter swipes, bigger type), **paper cut-outs** (lifted paper stickers / tape strips
with depth.js's warm lifted shadow, matching the new depth look), **punchier motion** (stamp / slap / scribble-on entrance with a
small bounce, still calm-paced per STAGING "Pace": ~0.5 s, arrivals 0.8 s+ apart).
- Do: read swipeLabel (marks.js) and the cue code (acting.js, `layoutRec(c, 'cue'…)` ~line 167) by name with kitdoc; build a style
  options page (opt-in styles, the current look untouched so the look-test fingerprints stay identical) and show the owner a
  STILLS sheet: the same real vid5 frames (e.g. act 3 c3_fired and act 5 end_cash from tests/depth, plus a cue-heavy host view)
  with each option side by side, plus a few motion frames per option. $0, no render. Wait for the owner's pick.
- Then fold the picked style in as opt-in (or default for vid5+ only), rerun the look-test fingerprint check if any shared drawing
  code changes: frame_hash.py check "2D/Billion Counter/channel/look_test_b/lt.html" look_test_b. Then step 2 (depth on the act
  sketches: the A/B question below is still open) can use the new labels.

## Depth + 3D, step 1 DONE (7 Dec, kit-move chat; NOT committed: owner commits only when asked)
Owner's brief (7 Dec): 1 move the reusable depth/3D parts into the kit; 2 in-2D depth on vid5's 2D shots, one act at a time, a stills
sheet per act, wait for OK; 3 the 12 real-3D moments one at a time, stills first, "Talk to me first before starting any renders";
4 after each render: mix, precheck, watch the frames. Never cut corners; ask before money; list files by name; no media in git.
- **Step 1 done.** New kit files: `kit_b/calm.js` (CALM timing as opt-in: `calmOn()`, `calmK()`, `springC`, `calmFade`, `gapCheck`),
  `kit_b/stage3d.js` (scene setup `stage3DBase(INK_LIGHT)` / `tornPage3D` / `pageSheet3D` / `deskProps3D` / boil helpers; cameras
  `polar`, `smooth5`, `camLerp`, `camLerpUp`, `camDrift`, `look3D`, `fogFollow`; `inkStyle` + `inkHull`; `timelineRoad`,
  `landmarkCards`, `promiseOutlines`; `presenter3D`; words in 3D cards: `cardText` + `cardCheck`). `kit_b/depth.js` gained
  `drawSheets(c, shot, t, { mv, dof, focus, planes })` + `SHEETS` presets + `sheets({ back, mid, near, front, lens })` + `DOF`: the
  way any shot declares its depth sheets (flat or deep from one declaration). `popup3d.mjs`: card()/decal() keep `userData.uv`
  (no pixel change). `precheck.py` runs `CHECK_CARDS`. README rows added; every new name lists in kitdoc (kitsrc api checked).
- **Proof the five test pages render the same:** software-canvas hashes of every 6th frame (151 of 906) + `events()` taken BEFORE
  the move and compared after (scratch script, frame_hash.hash_page): 0 of 151 frames differ and events() identical on all five pages. paper.js / core /
  rig / marks / ledger / stage untouched, so the look-test fingerprint check was not needed (lt.html loads only those).
- **Precheck on all five:** CHECK_LAYOUT 0 rows everywhere, no page errors; CHECK_CARDS 0 rows on fun (the approved page), flat,
  oner; 1 real row each on the superseded deep and cuts pages (the clock's "OUR MATHS · NOT A FORECAST" tag is ~5 px tall at
  19.5 s: seen on `tests/depth/deep/out/still_19.5.png`, an unreadable scribble). Left as is (old options); the check works.
- **Step 2, waiting on the owner:** vid5 has no drawn 2D scenes yet; its 2D shots are the auto act sketches (`sketch.js` from the
  script). Asked: A) depth in the sketch renderer now (each sketch view as back / mid / lens sheets via drawSheets; act 1 sheet
  first), recommended; or B) only in templates.js / draft.py for the real scenes later. Do not start step 2 before the answer.
- Uncommitted files of this step (name them when the owner says commit): kit_b/calm.js, kit_b/stage3d.js, kit_b/depth.js,
  kit_b/popup3d.mjs, kit_b/precheck.py, kit_b/README.md (also holds a 6 Dec overnight line), kit_b/tests/depth/{lt_depth.js,
  lt_fun.js, README.md, HANDOFF.md, flat/flat.html, deep/deep.html, oner/oner.html, cuts/cuts.html, fun/fun.html}, this HANDOFF.

## Where it stands (6 Dec, after the overnight script-gate run; NOTHING committed)
- Read `OVERNIGHT_REPORT.md` first: every step, the issues table, the held items with exact commands, every changed file, money ($0.1874 of $1.00).
- Voice: 5 Fish drama-3 act takes in `voice/` (1.2x: 201/112/162/217/259 s), checked clean with small.en + snippet re-checks (medium.en not on this Mac: held).
- Watch: `sketch/take/act1-5.mp4` (real voice, 16:01). Text-timed silent versions: `sketch/act1-5.mp4`. Card proposal: `sketch/proposal_cards/act2_cards.mp4`.
- New tools (uncommitted): `kit_b/build_timeline.py`, `sketch.py --take`, `_shared/toolkit/check_tag_density.py`, `check_take.py`, `eleven_voice.py acts`.

## Next step (owner, morning of 6 Dec)
1. Watch the 5 take-timed acts (the script gate). 2. Decide: medium.en download; the 5 proposed script fixes (confused-viewer gaps, F98/F99); card form vs current sketches; what to commit. 3. Then a fresh chat applies the notes, re-voices only touched acts (`eleven_voice.py acts … --act N --force`), rebuilds those sketches with `--take`, and fixes the receipt/meter total from the take lengths.

## (Done 6 Dec) The SCRIPT GATE chat (brief written 6 Dec, 00:45; runs overnight while the owner is away)
The owner set this up on 6 Dec: "Write a handoff for the script gate chat … when i come back in morning, i want to review all you did and you let me know what were the issues". So this chat runs **unattended**. Do every step you can, verify each one, and write a morning report. Never guess past a decision that belongs to the owner: hold that step and report it.

### Ground rules for the overnight run
- **No commits, no push.** The owner reviews in the morning and says what gets committed. Leave every change in the working tree and list each file in the report.
- **Paid voice (Fish `drama-3`): ALLOWED tonight, within the cap** (it would be held unless the line below said `Owner OK for Fish tonight: YES`; the owner said yes).
  - Estimate: the whole script is ~2,313 words + ~300 tags ≈ 17K characters. At the Drama 3 promo price ($10/M bytes, until 14 Dec) that is **≈ $0.17 for all 5 acts**, ≈ $0.85 at the $50/M full price. vid4 Act I (4,653 chars) cost ≈ $0.05.
  - **Cap if allowed: $1.00 in all**, retakes included. Record every request (act, characters, $) in `voice/COST.md`.
  - If held: do everything up to the request (directions, act texts, dry-run character counts and the price) so the morning is one command.
  - Owner OK for Fish tonight: YES (owner, 6 Dec ~00:50: "Yes, allow $1"; cap $1.00 in all, retakes included)
- **No other paid service** (no Jev, no ElevenLabs, no AI images). Opus agents for the review steps are fine.
- **Token rule:** at ~150K context, update this HANDOFF ("Overnight progress" below) and keep going from it in a fresh chat if the app allows it; otherwise stop cleanly with the report written.
- **Global rules hold:** no silent skips; verify every requirement; look at the outputs with real eyes (sheets, crops, listen-checks through whisper), not just "it ran".

### Steps (PIPELINE_HOST §7 steps 2–3, in this order)
1. **Catch up (cheap):** `git -C "2D/Billion Counter" log --oneline -3` should show `5ad9994` on top. Read PIPELINE_HOST §7 steps 2 and 3, `kit_b/README.md` (the sketch row), and `vid4 (Anthropic)/voice_test_onetake/README.md`.
2. **Facts before voice:** re-check F20, F21, F52 and F55 in `facts.json` against `SOURCES.md` and their sources. Record the verdict per fact in `FACTCHECK.md`. If one fails, propose the line fix in the report (don't rewrite approved spoken lines on your own; the owner approved v1.2).
3. **Confused-viewer read:** `build/review/confused_viewer.json` is dated 4 Dec 21:29, before v1.2's reviewer fixes. §7 says rerun it after any rewrite that adds or moves explanations. Check whether v1.2 added or moved any; if yes (or if you can't tell), rerun `.venv/bin/python _shared/toolkit/story_review.py "2D/Billion Counter/vid5 (OpenAI)" --role confused_viewer` (from `Animation/`) with a fresh Opus agent over the WHOLE script. Big gaps go in the report with a proposed fix from facts.json; don't edit the approved script. The two open owner items stay listed: compute-cost fact, "Musk owns Twitter, now X".
4. **Directions, ONE pass for the whole script:** write Drama 3 directions (vid4 syntax: `voice_direction_drama.json` = plain [directions], [short pause], [small laugh], `<emphasis>word</emphasis>`) for all of vid5 in this one chat, at ~13 tags per 100 words in EVERY act (`[short pause]` not counted), each act within ±2. Base the style on `vid4 (Anthropic)/voice_test_onetake/take_A.txt` (the owner's pick). Save as `vid5 (OpenAI)/voice_direction_drama.json` in vid4's format.
5. **Tag-density check (build, shared):** a small check that prints tags per 100 words per act and flags any act outside 13 ± 2. Put it next to the voice tools (`_shared/toolkit/`, e.g. a `check_voice.py` option or `check_tags.py`; that is the shared repo, so list it separately in the report). Test it on vid4 take A (should give 13.1) and take B (7.4), then on vid5.
6. **Act-take mode in `_shared/toolkit/eleven_voice.py` (build, shared):** one Fish request per act (cold open with act 1, End with act 5); lines of a shot joined by a space, shots by a new line; no line cutting, no pause cap, no inserted gaps; the whole file at 1.2x (`atempo=1.2`); `normalize` on; Fish's normal settings (never temperature or speed params). Cast file: a vid5 `voices_kai.json` copied from vid4's with `post_tempo` 1.2 and the act-take setting. Must have a **dry run** that writes each act's exact request text and prints characters + price without calling Fish. Keep the old line mode working for vid4 (run its plan on vid4 and compare: unchanged).
7. **Take check (build):** whisper `medium.en` per act take vs the script: added, dropped or wrong words. Test it now on vid4's `voice_test_onetake/take_A_raw.mp3` + `take_A_words.json` (report.json there says 0 errors: must match).
8. **`kit_b/build_timeline.py` (build, shared in kit_b):** act takes → word times at 1.2x → line and shot times that `sketch.py` reads instead of `--est` (every `@cut`, `@act`, `@mark`, `@counter` lands on its word; keep the 1.85 s shortest-view rule with its early/late slip; list any view that can't fit, as "needs a [short pause]"). Test it free on vid4 Act I take A (`take_A_x1.20.mp3` + word times): build vid4's act 1 sketch from it and check the cuts land on their words. Then teach `sketch.py` to use it (a `--take` mode, `--est` stays). vid4 act 2 views.txt must stay byte-identical without the new flag, and `frame_hash.py check channel/look_test_b/lt.html look_test_b` must stay "0 differ".
9. **vid5 `sketch/views.json` (cast palettes):** give every named person the right palette and `who`, as vid4's `sketch/views.json` does (e.g. Elon Musk is drawn as a woman in c1_start today). Check on the sheets.
10. **Rough act sketches, all 5 acts:** build them first with `--est` (text-timed, silent) using the current sketch tool. Don't invent the new "even rougher" form tonight (not agreed: put the proposal of one card per view in the report with one sample act rendered if cheap). Fix what's yours to fix (missing props that fall back to generic ones, e.g. the coin bag at c5_meter; long `[card]` banners under the ledger card, c1_reveal1). Make a look.py sheet per act and crop every doubt. Render act mp4s only if a render fits the night (act1.mp4 already exists, 83 MB, text-timed).
11. **If Fish was allowed:** generate the 5 act takes, run the take check (step 7), rebuild the sketches from the takes (step 8), and listen-check through the transcripts. If a word is wrong, regenerate that act once within the cap; otherwise report it.
12. **Morning report:** write `vid5 (OpenAI)/OVERNIGHT_REPORT.md`, plain and short:
    - What was done, step by step, each with how it was verified.
    - **Issues found** (the owner asked for these specifically): what, where (file:line or still), how serious, fixed or not.
    - What was held and why (Fish, script edits, anything needing the owner), and each decision the owner must make, with the exact command for the paid step.
    - Every file changed or created, split by repo (billion, shared), none committed.
    - Money spent (should be $0 unless Fish was allowed).
    Then update this HANDOFF: title, "Where it stands", and the next step.

### Overnight progress
(6 Dec, overnight chat, filled in as it goes)
- Step 1 done: `5ad9994` on top; §7 steps 2-3, kit README sketch row, onetake README read.
- Step 2 done: F20, F21, F52, F55 (+ F57/F58 maths) all hold; recorded as "Round 3" in FACTCHECK.md. No line changes.
- Step 3 done: v1.2 added explanations, so the confused-viewer read was rerun (fresh Opus): `build/review/confused_viewer.json` (23 findings, 5 major, 0 blockers). Old 4 Dec copy not kept in the repo.
- Step 4 done: `voice_direction_drama.json` (194 lines; acts 13.5 / 12.5 / 13.4 / 12.7 / 12.6 tags per 100 words; words checked identical to the script).
- Steps 5-7 done (shared repo): `_shared/toolkit/check_tag_density.py` (vid4 A 13.1, B 7.4 flagged; vid5 all pass), `eleven_voice.py acts` (act-take mode, dry run, cap, COST.md; vid4 line-mode plans identical before/after), `check_take.py` (vid4 take A 0 errors; 6 Dec: `--model`, numbers compared by value). vid5 `voices_kai.json` (post_tempo 1.2, take: act).
- Step 8 done (billion repo): `kit_b/build_timeline.py` + `sketch.py --take`; vid4 Act I take A cues land exactly; vid4 act 2 identical; frame_hash 0 differ.
- **whisper medium.en is NOT on this Mac** (only small.en cached; vid4's medium.en runs were elsewhere). Download (~1.5 GB) held for the owner; tonight's take checks are small.en = provisional.
- Step 11 Fish: 5 act takes made, $0.1874 total (voice/COST.md). small.en check + snippet re-checks: 0 real added/dropped/wrong words; flags were number formats and homophones. 1.2x lengths 201/112/162/217/259 s = 952 s. No retake.
- Next in this chat: wait for the views.json + sketch helper (steps 9-10), then rebuild the 5 sketches from the takes (`sketch.py --take --words voice/actN_words_small.en.json`), look, write OVERNIGHT_REPORT.md.
