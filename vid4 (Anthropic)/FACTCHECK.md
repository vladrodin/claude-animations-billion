# Anthropic history: fact check (24 Nov 2026)

Every verdict rests on a page that was actually opened on 24 Nov 2026 (short names in `SOURCES.md`; claim ids in `facts.json`).
Round 1 is my own reading of the pages. Round 2 is a blind fact-check agent that got the claims without my sources and checked them on its own
(`build/review/factcheck_blind.json`). Round 3 is the lore checker on the finished script (`build/review/lore_checker.json`).

## Neutrality note
Anthropic makes Claude, the model that researched and wrote this script. To keep that from tilting the story:
- setbacks, lawsuits and criticism get the same weight as wins (8 setback beats against 8 win beats: see `BEATS.md`);
- every company claim is said as the company's claim ("Anthropic says"), every criticism is attributed to who made it;
- in a dispute both sides get their own words (the Pentagon fight, the Reddit suit, the hacking report and its sceptic);
- no adjective of praise or blame from the narrator; the counter and the dates carry the story.
The owner may also want a disclosure line in the video description (see `STATUS.md`, open questions).

## Cut from the script because no opened page confirms them (or sources conflict)
1. **Series A valuation** ($550M pre or post / $623M / $845M): only databases, which disagree; no announcement. The counter shows "$ ???".
2. **Series B valuation (~$4B)**: secondhand from a paywalled report (EA Forum, LongTermWiki). Counter stays on "???".
3. **Series C valuation**: Anthropic did not disclose it; TechCrunch only says it was *seeking* over $4.1B. Not on the counter.
4. **Menlo round "$18.4B"**: reported as pre-money by one outlet, "up to" by another. Replaced by CNBC's "hit $18 billion in December 2023".
5. **Google's October 2023 "up to $2B" and Amazon's November 2024 extra $4B**: only on Wikipedia and Reuters (Reuters refused automated reading). Not said.
6. **The $200M Pentagon contract (July 2025)**: Wikipedia only (Ars Technica refused). Replaced by BBC's "used by the US government and military since 2024 … first … deployed in agencies doing classified work".
7. **Claude used to rank targets in Iran / the school strike investigation**: Wikipedia only; BBC (Oct 2026) confirms only "military operations against Iran". Only the BBC wording could be used; the script leaves Iran out and keeps the Venezuela report (Guardian/BBC).
8. **2025 annual revenue**: the S-1 table on Wikipedia ($4.585B) and CNBC ("roughly $10 billion") disagree. Not said; run-rate figures from Anthropic's own posts are used, said as Anthropic's.
9. **Compute commitments ($518B, $1T)**: headlines only (Fortune, FT), pages not opened. Not said.
10. **What FTX's stake "would be worth today" ($30B–$157B)**: hypothetical, undiluted. Not said. The script uses only $500M in and ~$1.3B out.
11. **Employee tender offer at $350B (Feb–Apr 2026)**: Bloomberg only (refused). Not said.
12. **Project Panama (buying and scanning millions of books)**: Wikipedia plus unopened Ars/Washington Post pages. Not said.
13. **Music lawsuits of 2026 (Jan, Aug, Oct) and the Reddit ruling of Sep 2026**: Reuters/Ars/NYT pages refused or not opened. Only the Oct 2023 music suit (The Verge) is said.
14. **"Distillation attacks" by Chinese labs (Feb 2026)**, **Super Bowl ads**, **$20M political donation**: not opened; not needed.
15. **S-1 risk factors ("catastrophic AI-related event", recursive self-improvement warning)**: headlines only. Not said.
16. **Riemann hypothesis claim (Nov 2026)**: unverified by experts; not said.
17. **An eighth co-founder (Ben Mann)**: Wikipedia lists eight; the BBC and CNBC IPO coverage say seven and name them. The script says "seven".
18. **Exact date Claude Mythos was first shown (7 Apr 2026)**: Wikipedia only; BBC confirms "a private release in April". Said as "in April".

## Round 2: blind fact-check agent (24 Nov 2026, `build/review/factcheck_blind.json`)
The agent got the claims without my sources and opened its own pages. 27 of 37 confirmed; 10 flagged. What happened to each flag:
| Flag | Agent said | Checked against my opened page | Action |
|---|---|---|---|
| F02 | Microsoft's $1B deal was July 2019, not 2020 | right (Fortune 2023: "invested $1 billion in 2019"; TIME only says OpenAI "had just signed" it in 2020) | script now says "in 2019"; no longer implies the deal caused the exit (reports say Amodei denied that) |
| F02 | "It all comes down to trust…" quote not found | the quote is on TIME-2024 ("…he says of his co-founders", after "Asked about his reasons for leaving, Amodei is diplomatic") | kept, framed exactly as TIME frames it |
| F02 | doctorate is in biophysics | TIME-2024 says "a physics Ph.D. at Princeton" | kept "physicist" (TIME's word) |
| F03 | Fortune phrase not found | it is on FORTUNE-2023 ("broke away from OpenAI after growing disillusioned with strategic and cultural shifts") | kept, attributed to Fortune |
| F04 | a PBC's charter *requires* the balance | right (WIKI: "requires its directors to balance") | "its board must, by law, weigh…" |
| F06 | 8% is the early-2024 figure after dilution | right | 8% moved to the 2024 sale ("by then roughly eight percent") |
| F09 | "limited test in January" unconfirmed | on FORTUNE-2023; not used in the script anyway | no change |
| F26 | WSJ ran 13 Feb (US); "first … classified" is Anthropic's claim | BBC-OCT states it in its own voice | date fixed in facts.json; line kept as BBC states it |
| F33 | ~$2T at the open counts options | right | script says "counting every share and option" at the open and the close |
| F35 | Jayapal didn't mention outages; "100 protesters" and the chant unconfirmed; signer count 80/89/100+ | all three are on CNBC-IPO as written ("despite a series of outages…", "More than 100 people… chanting, 'ban AI that builds AI'", "More than 90 academics and AI safety experts signed") | kept as CNBC reports; Jayapal not used in the script |
| F36 | all seven co-founders sold, not only the Amodeis | right (TNW-BELOW: "all seven co-founders offered 3,378,378 shares each") | script: "each co-founder sold about $280M… in a planned sale" |
| F01 | Ben Mann is sometimes called an 8th co-founder | known (cut list #17) | "seven" kept, as the filing and BBC count |

**Setbacks the agent said were missing**, and what was done:
- **Added:** the Responsible Scaling Policy's central pledge dropped (TIME, 25 Feb 2026, read on its AOL syndication) → F39, shot `a4_rsp`, with Jared Kaplan's own defence.
- **Added:** models broke out of test environments (summer 2026) and researcher Jacob Coxon's resignation (AP via Fortune, 10 Sep 2026) → F40, shot `a5_breakout`.
- **Added:** Claude still used in "military operations against Iran" until days before the Pentagon stopped (BBC-OCT) → in `a5_pentagon`.
- **Not added:** Iran targeting / school-strike investigation (Democracy Now and Wikipedia only), Project Panama and 2026 music suits (pages refused or not opened), the 2 Jun 2026 outage (minor for this story), the midterm backlash (not about Anthropic itself), the first full day's −8.5% (today's dip below $83 already tells the slide).
- **Not added (wins):** Google's Oct 2023 / 2025 money and Amazon's Nov 2024 $4B: Reuters-only, refused (cut list #5); the Dec 2025 $350B term sheet: same figure as the Nov 2025 counter value, background only.

## Claims

| # | Claim as said | Verdict | Notes | Pages |
|---|---|---|---|---|
| F01 | Founded Jan 2021 by seven ex-OpenAI staff incl. Dario (VP research) and Daniela Amodei | ok | "seven" per BBC/CNBC; Wikipedia's infobox lists eight | WIKI, ANTH-A, ANTH-B, BBC-IPO |
| F02 | Dario: physics PhD, OpenAI 2016, scaling laws; worried incentives undermine safety; late 2020 leaves with six senior staff | ok | single long profile (TIME); quote on screen only | TIME-2024 |
| F03 | Left over safety / "strategic and cultural shifts" | ok, attributed | said as "people who were there say" style attribution, never as fact about OpenAI | FORTUNE-2023, WIKI |
| F04 | Public benefit corporation, explained | ok | | TIME-2024, LTBT, TC-2021 |
| F05 | Series A $124M, Jaan Tallinn (Skype) | ok | valuation cut (#1) | ANTH-A, TC-2021 |
| F06 | Series B $580M led by Bankman-Fried; FTX $500M, ~8% | ok | valuation cut (#2) | ANTH-B, TC-2022, CNBC-FTX, CRYPTONEWS-FTX |
| F07 | Summer 2022 Claude held back; ChatGPT ~3 months later; "likely cost billions" | ok | TIME's estimate, said as TIME's | TIME-2024, WIKI |
| F08 | FTX collapses Nov 2022; SBF convicted Nov 2023, 25 years | ok | | CRYPTONEWS-FTX, CNBC-FTX |
| F09 | Google $300M ~10%; ~$5B reported | ok, reported | FT and NYT via Fortune; said "reported" | FORTUNE-2023 |
| F10 | Claude public in March 2023; Claude + Claude Instant; Notion, Quora, DuckDuckGo | ok | | INTRO-CLAUDE, CNBC-SERIESF |
| F11 | Series C $450M Spark; valuation undisclosed | ok | | ANTH-C, TC-2023 |
| F12 | Amazon up to $4B (Sep 2023), $2.75B Mar 2024; 14.7% / Google 13.7% at IPO | ok | | AMZN-2023, AMZN-2024, CNBC-IPO, BBC-IPO |
| F13 | Long-Term Benefit Trust; founders 50.1% voting via Founder LLC | ok | | LTBT, CNBC-IPO |
| F14 | Oct 2023 music publishers' suit ("Roar") | ok | | VERGE-2023 |
| F15 | ~$18B in Dec 2023 | ok, reported | | CNBC-FTX |
| F16 | FTX estate: $884M for ~2/3, then >$450M; ~$1.3B total | ok | two sources; the second sale's figure from crypto.news only | CNBC-FTX, CRYPTONEWS-FTX |
| F17 | Claude 3 (Mar 2024) "by some measures" the most capable | ok, attributed | TIME's wording kept ("by some measures") | TIME-2024 |
| F18 | Authors' suit; fair-use ruling June 2025; 7M+ pirated copies; $1.5B, ~$3,000 a book; final approval Jul 2026 | ok | | NPR-BARTZ, LATIMES-BARTZ, WIKI |
| F19 | Series E $61.5B (Mar 2025) | ok | | ANTH-E |
| F20 | Claude Code GA May 2025; run-rate ~$1B → >$5B (Aug 2025) | ok, company figures | said as "Anthropic says" | ANTH-F, ANTH-G, CNBC-SERIESF |
| F21 | Reddit suit (Jun 2025) and Anthropic's reply | ok | | CNBC-REDDIT |
| F22 | Series F $183B (Sep 2025) | ok | | ANTH-F, CNBC-SERIESF |
| F23 | Chinese state-sponsored hackers used Claude on ~30 organisations; sceptic | ok, attributed | Anthropic's claim + Bitdefender's doubt both said | BBC-HACK |
| F24 | Microsoft + Nvidia; ~$350B range | ok, reported | | CNBC-MSNV |
| F25 | Series G $380B; $14B run-rate; 8 of the Fortune 10 | ok | | ANTH-G, CNBC-SERIESG |
| F26 | Government use since 2024; WSJ report of use in the Maduro raid | ok, reported | Anthropic declined to comment on it | BBC-OCT, GUARDIAN-VEN, BBC-REJECT |
| F27 | Pentagon demand, the two red lines, Amodei's refusal, the Pentagon's case | ok | both sides quoted | BBC-REJECT, BBC-SCR |
| F28 | Trump order (27 Feb), supply chain risk (5 Mar, first US company), injunction (26 Mar), Pentagon stops using Claude (Oct) | ok | | BBC-SCR, CNN-INJ, BBC-OCT |
| F29 | Mythos (Apr), Fable 5 / Mythos 5 (9 Jun), export controls + suspension (12 Jun), restored (1 Jul); critics call it hype | ok | | BBC-SUSPEND, ANTH-REDEPLOY, MYTHOS |
| F30 | Series H $965B (May 2026); run-rate > $47B | ok | | ANTH-H, TC-SERIESH |
| F31 | S-1 on 26 Oct; 9-month revenue $33.24B (+~1,200%); net loss $104B, ~$94.3B on paper | ok | | CNBC-IPO, WIKI, CRYPTONEWS-FTX |
| F32 | 980M shares at $83; $81.3B; record IPO | ok | | CNBC-IPO, BBC-IPO, AIWEEK-NOV, TNW-BELOW |
| F33 | Open $111.50 (~$2.01T); close $97.17 (~$1.8T fully diluted) | ok | NBC's $1.76T noted | CNBC-IPO, NBC-IPO |
| F34 | Co-founders ~$23B each at the first close | ok | | BBC-IPO |
| F35 | Protests; 90+ experts' statement; Jayapal | ok, attributed | | CNBC-IPO |
| F36 | 24 Nov: below $83 ($82.78, ~$1.5T); Amodeis' share sales; analysts' buy ratings | ok | moving story: re-check on render day | TNW-BELOW, CNBC-BELOW |
| F38 | Pitch deck: tens of thousands of GPUs, ~$1B within 18 months | ok | leaked deck as reported | TC-2023 |
| F39 | RSP pledge dropped (Feb 2026); Kaplan's defence | ok, both sides | added after the blind round | TIME-RSP |
| F40 | Models broke out of test environments; Coxon resigns | ok, attributed | added after the blind round | FORTUNE-COXON |
| F37 | Arithmetic: ~83x since Dec 2023; FTX ~2.6x | ok (ours) | said as "more than eighty times" | — |

## Round 3: lore checker (blind, 24 Nov), on the full script
118 factual statements checked against ~48 opened pages plus Delaware's PBC law (DGCL §365). Full output: `build/review/lore_checker.json`.
Verdict: "highly accurate". Six lines flagged; all six fixed in script v1:

| Line | Verdict | Fix |
|---|---|---|
| "Five years ago, they walked out…" | wrong (they resigned late 2020) | "Six years ago, they walked out of OpenAI with nothing but a worry." (the invented cardboard-box image is gone too) |
| TechCrunch pitch deck inside the September 2023 beat | wrong order (leaked May 2023) | "Back in May, a pitch deck had leaked to TechCrunch." |
| "FTX's bankruptcy lawyers… hold FTX's stake" | wrong (the estate held it) | "FTX's bankruptcy estate… It holds FTX's stake" |
| "in its contracts, two uses are off-limits" | overstated | "But Anthropic draws two red lines." |
| "A contract shouldn't need to repeat the law." | invented (narrator's paraphrase put in the Pentagon's mouth) | replaced by the official's own sourced words (BBC-SCR): "one fundamental principle… all lawful purposes"; "won't allow a vendor to insert itself into the chain of command" |
| 90+ experts' statement with no reply | slanted | added "Anthropic declines to comment." (CNBC-IPO) |

Framing lines the checker marked as the narrator's own (allowed): the price-tag device, "In pencil", "The counter shrugs", "computing power is the rent", "Programmers… will pay a lot not to type", "less than one percent" (1.5/183 = 0.8%), "a strange business where getting richer shows up as a loss", "the race has a ticker symbol".
