# Anthropic (Billion Counter ep. 4): status

Title (owner's pick): **The Entire History of Anthropic, Told by Its Price Tag**. Upload pack folder: `../channel/upload/5_anthropic/` (not started).
One row per stage. "Waiting for you" means built and checked, not approved. Only the owner moves a row to "approved".
Last updated: 24 Nov 2026.

| Stage | State | Date | File | Notes |
|---|---|---|---|---|
| Topic + title | picked by the owner | 24 Nov | | |
| Sources + facts | done | 24 Nov | `SOURCES.md`, `facts.json` (F01–F40), `FACTCHECK.md` | Every claim read on an opened page; 18 claims cut (list in FACTCHECK); blind fact-check round: 27/37 confirmed, 10 flags all resolved, 2 missing setbacks added (`build/review/factcheck_blind.json`) |
| Beats | done | 24 Nov | `BEATS.md` v1 | Motifs: the $83 sticker, the brake, FTX's $500M; neutrality ledger of wins vs setbacks |
| Script v1.2 (your notes + Crayon Capital extract) | **approved** (owner, 24 Nov) | 24 Nov | `script.txt`, notes page https://claude.ai/artifact/MUfFWfEQgK1KMsAMagQzm9 | 58 shots, 2,431 words (~16.2 min at 150 wpm). check_script 99/99. Reviews: blind fact-check, thread reader, story listener, line editor, lore checker. See "Script checks" |
| Free sketch animatic (Kokoro, 1080p30) | next | | `animatic/` | Script approved 24 Nov |
| Paid art (Mage plates) | not started | | | Needs the owner's OK with an exact cost; reuse NVIDIA/Apple plates where places recur |
| Paid voice (Algrow Carter) | not started | | | Last step, owner's OK only |
| Upload pack | not started | | `channel/upload/5_anthropic/` | |

## Script checks
Script v1.2: 58 shots, 301 cuts, **2,431 narration words**. That is ~16.1 min at the channel's 150 wpm; Kokoro's am_michael ran ~157 wpm on Apple, about 15.4 min.
Started at 2,508 words; trimmed lines are listed in `BEATS.md` ("Changes in v1"). Every view lasts 4.9 s or less at 150 wpm, giving a new angle every 3–4 s. Check outputs are in `build/*_check.txt`.

| Check | Result | Flags left, and why each is accepted |
|---|---|---|
| `check_script` | 99/99 pass | none |
| `check_voice` | 6/7 | V6 on the title, "This is the entire history of Anthropic, told by its price tag": "told" is a past participle inside your title wording, not a tense switch |
| `check_repeats` | R1/R2 only | every flag left is a spoken number ("billion", "dollars", "eighty", "fifty"…) or the title motif "price tag"; no ordinary word repeats are left |
| `check_thread` | T1, T2, T3, T4 only (T7 fixed) | T1: the narrator is never named (the channel style since NVIDIA); the tool now also reads "US" as "us". T2: Dario is introduced as "a physicist… vice president of research at OpenAI" and only becomes CEO when he founds the company. T3: a known quirk; it reads months, cities and first names of people in `# CAST` as strangers (all 104 checked by hand). T4: a quirk that counts aliases ("Dario Amodei", "Dario", "Amodei") as separate new names |

Reviews (blind agents, prompts in `build/review/`, answers in `build/review/*.json`):
- **Fact-check round 2**: 27/37 confirmed. All 10 flags were resolved, and 2 missing setbacks were added (the dropped safety pledge and the test breakouts). See `FACTCHECK.md`.
- **thread_reader, story_listener, line_editor**: every point was applied (≈95 line changes). This fixed the Trump timing, the Pentagon February/October contradiction, the Act III card's promise and the paper-loss explanation, and replaced a pro-company joke.
- **lore_checker** (118 statements against ~48 pages): "highly accurate". It flagged 6 lines (a wrong year, the order of the pitch-deck leak, "lawyers" instead of the estate, an overstated contract claim, a paraphrase put in the Pentagon's mouth, and a missing "Anthropic declines to comment"). All 6 are fixed; see `FACTCHECK.md` Round 3.

## Crayon Capital extract (24 Nov), applied in v1.2
`CRAYON_EXTRACT.md`. Eight transcripts (6 strong, 2 weak) and the top comments, using the method in your channel-launcher file.
- **Collision:** Crayon published "The Rise of Anthropic Explained Like You're 5" on 16 Oct (1.25M views). Its top comment, with 672 likes, calls it "an 18 min commercial for Anthropic's IPO". Ours differs:
  - neutral, with both sides of every dispute;
  - continues past the IPO and the slide below $83;
  - shares no 6-word run of wording with theirs.
  The title and thumbnail must make that difference obvious.
- **Applied:**
  - the title line now teases the conflict ("A fraud, a fight with the Pentagon, a stack of lawsuits, and the biggest stock market debut ever"), and the end pays it off;
  - valuation is explained in one picture (one slice's price × the number of slices);
  - Act II ends on a foreshadow line ("Someone is watching that number very closely.").
- **Ending (your call, 24 Nov):** keep the comment question ("Is Anthropic worth more than its sticker price? Tell me what you think in the comments."), even though Crayon's strong videos end on irony and a quote.

## Open questions for the owner
1. **Disclosure.** Claude, the model that researched and wrote this script, is made by Anthropic. The script is written to be strictly neutral
   (see `BEATS.md`, neutrality ledger), but you may want a line in the video description saying the script was drafted with an AI model made by
   the company it covers. Your call.
2. ~~A moving ending~~: resolved by your note (upload date unknown). The ending is now told as dated events (19 and 24 Nov) and reads true on any upload day. The last counter value ($1.5T on 24 Nov) is a dated figure; refresh it only if you want the end to show a later price.

## Your notes on v1 (24 Nov), all applied in v1.1
- Upload date unknown → no "today" lines; see BEATS.md v1.1.
- "nobody even writes on it" was unclear → removed, along with every line and close-up that pointed at the counter.
- "I'll be keeping score." → removed.
- "Who is Fortune?" → "The business magazine Fortune", plus an on-screen tag. TIME and TechCrunch got the same treatment.

## Cost so far
0 gems, $0. Research, fact-checks and reviews by subagents only (no paid tools). No voice, no images. Nothing committed.
