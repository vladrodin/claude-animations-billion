# vid5 overnight report: the script gate run (6 Dec 2026, about 03:40–05:30)

Short version: all 12 HANDOFF steps ran. The 5 Fish act takes are made ($0.1874 of the $1.00 cap). They check clean, and every act now has a rough sketch mp4 timed to the real voice. **Nothing is committed or pushed.** Two things are held for you: the whisper medium.en download, and script fixes for the confused-viewer gaps.

**Watch first:** `sketch/take/act1.mp4` … `act5.mp4`, real Kai voice at 1.2x, 16:01 in all. The text-timed versions (`sketch/act1.mp4` … `act5.mp4`, silent) are kept for comparison.

## What was done, step by step, and how it was checked

| # | Step | Result | How it was verified |
|---|---|---|---|
| 1 | Catch up | `5ad9994` on top. Read §7 steps 2–3, the kit README sketch row and the onetake README. | git log |
| 2 | Facts before voice | **F20, F21, F52, F55 all hold.** F57's July 2028 and F58's $1,427/s maths re-done and hold. Recorded as "Round 3" in `FACTCHECK.md`. | A helper re-opened all 8 source pages live (quotes are in FACTCHECK) and ran one search per fact for anything after 1 Dec. Nothing newer changes a figure. |
| 3 | Confused-viewer read | v1.2 had added explanations, so it was rerun. **23 findings: 0 blockers, 5 major, 18 minor.** Saved to `build/review/confused_viewer.json`. | A fresh Opus agent read the whole-script brief from `story_review.py`. Its verdict: the story is clear on one viewing, and the hook is answered at 12:21. |
| 4 | Directions, one pass | `voice_direction_drama.json`, 194 lines. **Tags per 100 words: 13.5 / 12.5 / 13.4 / 12.7 / 12.6** (target 13 ± 2). | A script checked every line's words, with tags removed, against script.txt: 0 mismatches. Style follows vid4 take A. |
| 5 | Tag-density check | `_shared/toolkit/check_tag_density.py` (named so because `check_tags.py` already exists: it is the Pixel tag check). | vid4 take A gives 13.1, take B gives 7.4 and is flagged, vid5 passes every act. |
| 6 | Act-take mode | `eleven_voice.py acts`: dry run, a cap, COST.md, 1.2x atempo, `--force` keeps the old take. New cast file `vid5/voices_kai.json` (post_tempo 1.2, `take: act`). | vid4 line mode: `plan` before and after the edit, 24 runs each time, identical. Rebuilding vid4 Act I in act mode reproduces `take_A.txt` byte for byte. The paid path was tested with Fish mocked out (cap, keep, force). |
| 7 | Take check | `_shared/toolkit/check_take.py`. Tonight I added `--model` and number matching by value ("fourteen hundred" = "$1400", "a hundred" = "100"). | vid4 take A and take B: 0 errors (matches report.json). A doctored words file is caught (added "dollars", a sign-off, a dropped word, 2019 → 2018). |
| 8 | `kit_b/build_timeline.py` + `sketch.py --take` | Built. Sketches can now be timed from act takes; `--est` is unchanged. | vid4 Act I take A: 62 cues, 0.000 s off their whisper words, 1 slip, 0 needing a pause. vid4 act 2 views, sk.js and voice are byte-identical without the flag. vid4 acts 1–6 and vid5 `--est` acts 1–5 give identical files (44/44). `frame_hash check`: 318 frames, 0 differ. |
| 9 | vid5 `sketch/views.json` | Every named person has a look. Musk is a man in a charcoal suit, Altman wears a grey sweater, Sutskever is bald with a beard, Trump has a navy suit and red tie. Mira Murati, Sarah Friar and Fidji Simo are drawn as women. 6 new looks were added to sketch.js. | The helper looked at every act's sheets. I looked at act 1 sheet 01 and act 5 sheet 14. |
| 10 | Rough act sketches | All 5 acts rebuilt with `--est`, and all 5 mp4s re-rendered (191 / 110 / 165 / 197 / 282 s). Props added: Enter key, coin bag at c5_meter, jar, price tag, chair, drawer, mailbox, gavel, reveal card. The c1_reveal1 email banner is now a wrapped card clear of the ledger. "ANTHROPIC REPLIES" now says "OPENAI REPLIES". The calendar shows days. | Sheets were read per act. vid4 act 2 rebuild is byte-identical, and its stills are the same apart from 1–5 pixels of graphics noise. `frame_hash`: 0 differ. |
| 10b | "Even rougher" proposal (not built into the tool) | Act 2 as one card per view: `sketch/proposal_cards/act2_cards.mp4` + sheets, made by its own small `cards.py`. | I looked at sheet 01: each card shows the view name, shot size, 1–3 cues, the ledger row and the times. |
| 11 | Fish act takes | 5 takes, **$0.1874 in all**. At 1.2x: 201 / 112 / 162 / 217 / 259 s (952 s). **No retake was needed.** | The take check ran with small.en (see Held). It flagged 0 / 6 / 0 / 8 / 12 items. I then cut every flagged spot out and re-transcribed it on its own with a prompt that makes whisper write numbers as words. **Every spot matches the script.** The flags were number formats ("$13 billion" for "thirteen billion"), homophones (too/two, one/won) and spellings (Leike/Lika, Murati/Marathi). No added "dollars", nothing dropped, no made-up words. |
| 11b | Sketches timed from the takes | `sketch/take/act1–5` + mp4s (203 / 114 / 164 / 219 / 261 s, voice in every file, about −16.4 dB mean). | The timeline reports 374 cues on their words (87 + 40 + 54 + 79 + 114). In acts 2 and 5 the full small.en pass had skipped "Ooh" and the Malone line, which the snippets prove are spoken. I spliced the snippet word times in (`voice/act2|5_words_small.en_patched.json`) and rebuilt; those views now land. I looked at the act 2 and act 5 sheets. |

## Issues found
| What | Where | How serious | Fixed? |
|---|---|---|---|
| **whisper medium.en is not on this Mac.** Only small.en is cached; vid4's medium.en runs must have happened elsewhere. During tonight's build a helper's test started the ~1.5 GB Hugging Face download on its own. It failed after 21 min, the partial file was removed, and the tool now stops with a message instead of downloading. | `check_take.py`, `build_timeline.py` | Medium: tonight's take checks are small.en, so provisional (backed up by the snippet checks) | Held: needs your OK to download |
| Why the charity suddenly needs investors in 2019 is never said | 2:16, c1_capped | Major gap | No. Proposed line below (new fact F98, sourced) |
| The poem "let's just not look for now" never pays off | 4:04, c2_demo | Major gap | No. Proposal below |
| Sutskever is named at the return before we know he was on the board | 4:58, c3_return_3 | Major gap (answered later, at 5:29) | No. Proposal below |
| Who pays Stargate's 500 billion, and how it ties to the burn | 7:12, c4_stargate | Major gap | No. Proposed line below (new fact F99, sourced) |
| "The plan" in the open letter: Musk's bid or the for-profit change? | 8:16, c4_control_2 | Major gap (answered later, at 8:32) | No. Proposal below |
| "Five days" vs the card dated 29 Nov (the official note a week later) | c3_return | Minor | No. Change the card label only (e.g. "DEAL: WED 22 NOV · NOTE: 29 NOV") |
| The line says July but the card says August for the sandbox breakout. The event was July; OpenAI's post is dated 26 Aug. | c5_sandbox card | Minor | No. Change the card to "OpenAI, July 2026 (post 26 Aug)" |
| "This laptop" at the end: no laptop is set up before it | end_meter_2, 13:17 | Minor | Partly: the sketch shows a laptop doodle closing. The cold open draws a keyboard, not a laptop: draw a laptop there in the animatic |
| End receipt "≈ $1.34M" uses the 937 s text estimate. The real runtime is 960.8 s, which gives about $1.37M. The live meter shows only ~$1.29M at the end in the take version (~$1.32M in `--est`), so meter and receipt disagree by ~4%. | kit burn meter / sketch.py cfg.end | Minor now, must be right before render | No. The receipt should come from the take lengths, and the meter should count from "someone pays" with the take offsets |
| `open_enter/tap` lasts 1.05 s, 0.80 s short of the 1.85 s rule ("needs a [short pause]"). `c4_gpt5/dunce` is 0.01 s short. | act 1 ~5 s, act 4 | Minor | No. Add `[short pause]` after "Tap." in the direction and regenerate act 1 (~$0.04), or accept |
| "Tap. An answer" comes out joined, heard as "tap and answer" | act 1, 5.3 s | Small: listen and judge | No |
| Five @cut lines have no description (`[stars]`, `[light_off]`, `[paper_drop]`, `[wsj]`, `[boo]`), so their text joins the next cut | script.txt @ lines | Minor (sketch only) | No: approved script lines |
| Act 5 views corridor3, corridor4 and jar_wide are never shown (folded into the shot's first cut) | c5_lightcap, c5_malone, c5_round | Minor | No: script cue order |
| No host drawn on host_wink (fallback box) | act 5, ~257 s | Minor | No |
| Some views are still the bare place (exams, GPT-5 box, letter seals, easel chart, piggy bank). `@mark "circle the Enter key"` writes the word "the" instead of a circle. The calendar repeats its date 3 times. | act 1 still 4.04 / 15.37 and others | Cosmetic (rough sketch) | No |
| Pace differs per act: 8.2 letters/s (act 1) up to 9.7 (act 5) | voice takes | Normal Drama 3 spread; act 4 only looks slow because its numbers are long words | Nothing to fix |

### Proposed script fixes (NOT applied; the approved spoken lines are untouched)
1. **2:16, after c1_capped_1** (F98, OpenAI LP post, opened live 6 Dec): add *"Its reason: it'll need to invest billions in computing power and AI supercomputers."* This also closes your open "compute-cost fact" item.
2. **7:12, after c4_stargate_3** (F99, OpenAI's Stargate post): add *"It's a new company, building the data centers for OpenAI. OpenAI is one of the funders."*
3. **4:58, c3_return_3:** *"Ilya Sutskever, the chief scientist who sat on the board that fired him, is no longer on it."* (F81/F84: CNN, "central role in the dramatic firing")
4. **8:16, c4_control_2:** *"…to look into the plan to turn OpenAI into a for-profit."* (F91)
5. **4:04, the poem:** either a later line that pays it off (the c5_meter peel already reads the meter: add *"Remember that poem? This is the bill we didn't look at."*), or cut "for now". Your taste call.
After any of these: the fact check and the line editor on the new lines, then regenerate only the touched act (about $0.02–0.05 each).

## Held, and the decisions you need to make
1. **Download whisper medium.en (~1.5 GB, from Hugging Face, one time).** It is the standard for the take check, and tonight's checks used small.en. Then rerun the checks (free):
   ```
   cd ~/Desktop/ClaudeFiles/Animation && .venv-voice/bin/python -c "from faster_whisper import WhisperModel; WhisperModel('medium.en')"
   for n in 1 2 3 4 5; do .venv-voice/bin/python _shared/toolkit/check_take.py "2D/Billion Counter/vid5 (OpenAI)/voice/act${n}_raw.mp3" --ep "2D/Billion Counter/vid5 (OpenAI)" --act $n; done
   ```
2. **Script fixes 1–5 above:** yes, no or reword. Each touched act is regenerated with:
   ```
   .venv/bin/python _shared/toolkit/eleven_voice.py acts "2D/Billion Counter/vid5 (OpenAI)" --voices voices_kai.json --act N --force --cap 1.00
   ```
   (paid, about $0.02–0.05 per act at the promo price until 14 Dec; `--force` keeps the old take under a time-stamped name)
3. **Add F98 and F99 to facts.json?** They are written up under "Proposed new facts" in FACTCHECK.md.
4. **The "even rougher" form:** cards (`sketch/proposal_cards/act2_cards.mp4`) or the current sketches?
5. **Watch the 5 take-timed acts.** That is the script gate. Your notes change the script, and only the touched acts get re-voiced.
6. **What gets committed** (nothing is yet).

## Files changed or created (none committed)
**Billion Counter repo** (`2D/Billion Counter`):
- New: `kit_b/build_timeline.py`
- Changed: `kit_b/sketch.py` (`--take`, `--out`), `kit_b/sketch.js` (6 looks, vid5 props, OPENAI/CHATGPT labels, calendar, cheque amount, card wrap; only for RAISED/SPEND episodes or keys older episodes never use), `kit_b/README.md`
- vid5 changed: `HANDOFF.md`, `FACTCHECK.md` (Round 3 + proposed F98/F99)
- vid5 new: `OVERNIGHT_REPORT.md`, `voice_direction_drama.json`, `voices_kai.json`
- vid5 new: `voice/` (act1–5 `_request.txt`, `_raw.txt`, `_raw.mp3`, `_x1.20.mp3`, `_words_small.en.json`, `_check_small.en.json`; act2/act5 `_words_small.en_patched.json`; `COST.md`)
- vid5 new: `sketch/views.json`, `sketch/act1–5/` (rebuilt) + `act1–5.mp4`, `sketch/take/act1–5/` + mp4s, `sketch/proposal_cards/`
- vid5 rerun (build/ is gitignored, so not in git): `build/review/confused_viewer.json` (overwritten; the 4 Dec copy is only in the scratchpad), `build/review/packet.md`, `build/review/prompts/confused_viewer.md`
- vid4 new: `sketch/act1_take/` (the timeline test: stills, `cue_check.txt`, timing.json)
- vid4: `sketch/act2/sk.js` shows as modified. A rebuild this morning rewrote it. It equals today's no-flag build; the difference from HEAD was already there before tonight.

**Shared repo** (`Animation`, branch `fix/2d-step2-cleanup`):
- Changed: `_shared/toolkit/eleven_voice.py` (+126 lines: the `acts` command; the file also had uncommitted keep_pauses/sample_rate edits from before tonight, not touched)
- New: `_shared/toolkit/check_tag_density.py`, `_shared/toolkit/check_take.py`

## Money spent
**$0.1874**, all Fish `drama-3` at the $10/M promo price: act 1 $0.0387, act 2 $0.0215, act 3 $0.0328, act 4 $0.0402, act 5 $0.0542 (`voice/COST.md`). Cap was $1.00. No other paid service was used: no Jev, no ElevenLabs, no AI images. Opus/Sonnet helper agents ran the reviews and builds.
