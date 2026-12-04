# HANDOFF: OpenAI (vid5), beats approved; next: script

Repo: `2D/Billion Counter` (own git repo). vid5 research, fact check and approved beats are committed (4 Dec, "Billion Counter vid5: fact check + approved beats"); diff against that commit (`git -C "2D/Billion Counter" log -1 -- "vid5 (OpenAI)"`).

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
  - the full ledger: RAISED / EARNED / OUT / CASH LEFT, plus the PROMISED strip (needs a `ledger.js` IN/OUT mode);
  - a cliffhanger rule (H9) to add to `check_host.py`;
  - keeping the 2028 runway path (late July 2028, our maths);
  - re-checking F20, F21, F52 and F55 before voice.

## Exact next step
1. In a new chat, write `script.txt` from the approved `BEATS.md` v3 (story first: events lead, money stays in the background, follow its time budget), in host format (PIPELINE_HOST §3) with the header lines `# SHAPE: 11 follow the money / # OPENING: everyday-object / # ENDING: where-now / # GAG: burn-meter`. The host never says "meter" or "ledger" (H6). There must be no "so" and no "and then" in HOST lines (H8). Run `check_host.py` and `check_script.py`.
2. Kit (a separate kit chat): `ledger.js` IN/OUT rows + runway clock + burn meter; H9 in `check_host.py` (the last HOST line of each chapter is a hook: a question, "but", "until", or a forward link).
