# OpenAI money story: fact check (4 Dec 2026)

Billion Counter ep. 5, "OpenAI Is (Finally) Getting What It Deserves". Round 1 = the research helper (4 Dec 2026): 68 claims, read through a page tool that returned summaries, so no quote or number was trusted. Round 2 = this blind check (4 Dec 2026): every source re-fetched live as raw text (curl, tags stripped, grep for the exact phrase or number), WebFetch for CoinDesk (curl got HTTP 429), plus new sources found by search. Short names are in `SOURCES.md`; claim ids are in `facts.json` (now with `verdict`, `label`, `checked`, `cut_reason`). This video has no fairness layer by the owner's decision, so none is judged here.

Result: 71 claims (F01-F68 plus new F69-F71): **30 confirmed, 39 relabel, 2 cut**. Individual figures inside claims were also cut (listed below). Money figures moved this week: re-check burn, round size and run-rate on render day.

## Cut from the script (no live page gives it, or it is not safe)
1. **F18 / F56 (SaaStr part): "$37B immediate cash", "2-2.5 years of runway".** One blog's estimate, no named outlet. Say only that OpenAI calls the $122B "committed capital".
2. **F42: NYT legal costs ($28M, AP)** never opened; not an OpenAI cost.
3. **$11.5B / "more than $12B" OpenAI Q3 2025 loss (F30).** The Register divides Microsoft's $3.1B hit by 27%, but the stake was 32.5% that quarter and $3.1B / 0.325 = $9.5B; the $12B does not reproduce. Use only Microsoft's $3.1B.
4. **"About $8B" as a 2025 loss (F29).** FT-attributed via Gizmodo/TNW/RTTNews but measure unclear (losses / operating / net) and not rebuildable from the statements ($8.78B is the 2024 operating loss). Not for the screen.
5. **$17.2B paid to Microsoft in 2025 (F28):** Zitron newsletter only (repeated by Gizmodo with attribution to him).
6. **Q1/Q2 2026 revenue and loss ($5.7B/$6.7B, $9.3B/$12.3B) from KuCoin blog (F46).** Aggregator. Only Q3 and the adjusted Q2 $10.1B are kept (via Unite.AI/Reuters).
7. **"~$50B annualized at end-November, nearly 20% below Q4 outlook" (F47/F66/F67): OODA Loop brief**, no outlet named on the page. Replaced by Reuters/FT: almost $50B for **September**.
8. **$130B cash and "end-2025 assets $50B, half cash" (F55):** not opened / Zitron only.
9. **$750B commitments (F39):** 24/7 Wall St. page, no attribution (the page does not cite The Information).
10. **$305B May 2026 projection (F53):** CryptoBriefing analysis only. **The Decoder "$39B positive cash flow 2030" (F54), Axios ad projections $2.5B/$100B (F48), 800M weekly users headline (F49):** not opened.
11. **"~$2B" for the 2021 Microsoft investment (F69):** no page gives any figure.
12. **"$96B partner debt" (F22):** the FT page says "almost $100 billion"; $96B appears nowhere.

## Round 2: blind fact check
| Flag | Round 1 said | Live page says | Action |
|---|---|---|---|
| F01 | "expect to spend only a small fraction" | "although we expect to only spend a tiny fraction of this" | quote fixed |
| F11 | SoftBank's second tranche is $30B | Fortune: the second tranche of $30B is $22.5B SoftBank + $7.5B syndicate; first was $7.5B SoftBank + $2.5B syndicate | text fixed |
| F13 | $500B from an employee share sale | CTV page has only the headline "OpenAI now worth US$500 billion"; no sale size | relabel, no sale size |
| F20 | $1.25T valuation | CNBC: "$1.25 trillion **pre-money**", "does not include new capital raised" | pre-money added |
| F22 | $96B partner debt; "$4B facility undrawn" | "almost $100 billion"; "$4 billion credit facility ... yet to draw" (FT via Irish Times) | fixed |
| F25 | leak from Microsoft docs | Register: docs obtained by blogger Ed Zitron; FT also saw them; Microsoft: "the numbers aren't quite right" | attribution added |
| F28 | $20.92B / $38.5B via Zitron, FT-verified | Zitron says FT verified; free outlets RTTNews ($20.92B op loss, "nearly $39 billion" net), Gizmodo ($38.5B, $41.55B non-cash) and TNW (FT: $34bn spent) carry the figures | kept as reported, with free-outlet pages |
| F30 | $11.5B / $12B OpenAI loss | $3.1B is Microsoft's own number; 32.5% stake gives $9.5B | $11.5B/$12B cut |
| F32 | $300B Oracle: OpenAI did not state it | SiliconAngle says "OpenAI today confirmed" the $300B yet also "has not revealed the specifics"; source is WSJ | reported, not company |
| F37 | CoreWeave 8-K "through 31 May 2031" | 8-K blocked (403); press release says "up to ... $22.4 billion"; no 2031 date | press release used, date dropped |
| F40 | Altman via Axios | Willison page quotes Altman at "a wide-ranging dinner with ... reporters"; Axios link is the underlying report | attribution fixed |
| F41 | "judge accepted it" | Judge: "prepared to dismiss on the spot"; jury: nine jurors, unanimous, "filed too late" | fixed |
| F46 | Q3 loss $10.9B vs $13.5B unreconciled; Q1/Q2 via KuCoin | Unite.AI (WSJ/Reuters): $10.9B vs $10.1B, "adjusted operating margin" -109% vs -150%; CoinDesk (FT): $13.5B "including stock-based compensation" | settled below; Q1/Q2 cut |
| F47 | WSJ via OODA: $50B end-Nov | OODA names no outlet; Reuters/FT: almost $50B for **September**, down from "approaching $70 billion" | replaced |
| F50 | "about $200B by 2030" | on Fortune (WSJ documents) as written | confirmed |
| F53 | "$115B" from a paywalled Information headline, Sep 2025 | Fortune (12 Nov 2025) states it, attributed to The Information | kept, reported |
| F55 | $100B cash | PYMNTS: "more than $100 billion in cash on its balance sheet, per the report" (The Information) | kept, reported |
| F63 | May 2024 Harvard, "last resort" | Irish Times: May 2024; Tubefilter: October 2024 fireside chat; Windows Central (4 Dec 2024): "recent" HBS interview | date unsettled |
| F64 | Altman: "doesn't have or want guarantees" | NBC: Altman on X 6 Nov 2025 "neither has nor wants guarantees for its data centers"; Friar LinkedIn quote confirmed | fixed with NBC, Register, TechCrunch |
| F23 | search summary only | Fortune/AP 25 Mar 2026 opened: $1B over next year; $25B in Oct 2025 "without providing a time frame" | upgraded |
| F43 | "company figure" | via eWeek (Friar's post, 18 Jan 2026), page opened | confirmed |
| F09 | Register's reading | Register quotes the 10-Q text; wording matches | confirmed |
| F12 | $7.5B + $22.5B | SoftBank release matches; Dec 26 date | confirmed |
| F61 | $7.5B cost of revenue vs $8.7B Azure | the two do not reconcile (inference spend > total cost of revenue) | warning added |

## Conflicts settled
**1. Q3 2026 loss: $10.9B vs $13.5B. Settled as two measures of the operating loss.**
- **$10.9B** = "operating loss widened to $10.9 billion from $10.1 billion", adjusted operating margin -109% (Q3 revenue about $10B x 1.09 = $10.9B). Source: WSJ, 10 Nov 2026, relayed by Reuters/Unite.AI (free page opened). Our reading: an adjusted figure that leaves out stock-based pay.
- **$13.5B** = "about $13.5 billion in operating losses last quarter, **including stock-based compensation**", FT via CoinDesk (1 Dec 2026).
- Script may say: "OpenAI's operating loss for the third quarter was reported at $10.9 billion by the WSJ, or about $13.5 billion with stock pay, the FT reports." Never one number alone. The KuCoin Q2 figure ($12.3B incl. stock pay) has the same gap to $10.1B (adjusted), but that page is an aggregator.

**2. The 2025 loss: three measures (all from leaked statements; OpenAI published nothing).**
- **Loss from operations $20.92B** on $13.07B revenue and $34B costs (RTTNews; our arithmetic 13.07 - 34 = -20.93). Cleanest number for the burn story.
- **Net loss attributable to OpenAI about $38.5B** (Gizmodo; RTTNews "nearly $39 billion"; TNW "around $39bn"), driven by a one-time, non-cash $41.55B fair-value loss from the for-profit conversion. Total net loss before noncontrolling interests was $60.35B (Zitron only).
- **"About $8B"**: FT-attributed, "once you strip out all of the stuff that should be one-time costs" (Gizmodo). Measure unclear (three outlets call it three things); not for the screen.
- Script may say: "$20.9 billion operating loss, about $38.5 billion net (mostly an accounting charge), reported from leaked statements."

**3. Latest round: $11B vs $20B vs $30B. Three different things, with dates.**
- **$30B**: the original target. CNBC 22 Oct 2026: "up to $30 billion" at $1.25T **pre-money**, "close to finalizing". Bloomberg (Nairametrics 7 Nov): first aimed at "at least $30 billion" at about $1.4T. CoinDesk: sought $30B in September.
- **$11B**: money received. Bloomberg via Nairametrics, 7 Nov 2026: "approximately $11 billion" wired 6 Nov as the **first close** at $1.25T.
- **$20B**: the revised target. Nairametrics: could reach "as much as $20 billion" (target cut to $15-20B); FT via CoinDesk, 1 Dec: "struggling to close ... up to $20 billion".
- No page says it has closed. Script may say: "Reported 1 December: OpenAI has taken about $11 billion of a round it now hopes will reach $20 billion, down from a $30 billion target, at a $1.25 trillion pre-money valuation." The last **closed** round is $122B committed at $852B post-money (31 Mar 2026, company).

## Gaps filled
- **2021 Microsoft investment (F69):** it happened (Microsoft: "previous investments in 2019 and 2021"; Fortune/Bloomberg "invested again in 2021") but **no amount or date was ever disclosed**. GeekWire (the page that discusses it) refused our fetch (403). Say "an undisclosed second investment in 2021". Microsoft's total: $13B committed, $11.6B funded (filing).
- **2022 / 2023 (F70):** 2022 loss "doubled to around $540 million" and 2022 revenue "just $28 million" (The Information via free outlets: SiliconAngle, Decoder, Fortune). 2023: only run-rates ($80M a month in Aug 2023, Fortune; $2B ARR, Friar). **No booked 2023 revenue or loss found.**
- **Altman "ads ... last resort" (F63):** words confirmed on Irish Times ("uniquely unsettling", "a last resort"), Windows Central ('I think that "ads-plus-AI" is sort of uniquely unsettling to me', which it attributes to Harvard) and Tubefilter. **Venue Harvard; date unsettled (May vs October 2024).** No transcript or video page found (the HBS write-up of his 1 May 2024 talk has no ads passage). Say "in 2024".
- **New:** 2025 net-loss structure (F71); Reuters/FT September run-rate (in F47); NBC/Register/TechCrunch for the "backstop" episode (F64).

## Paywall calls
Kept only because a free page I opened states the figure, attributed (label: reported):
- **The Information:** $45B 2026 burn, $40B 2027, >$100B cash, $35B/$105B revenue (PYMNTS, 1 Dec; OpenAI "did not immediately reply"); $115B through 2029 (Fortune); H1 2025 $4.3B/$2.5B/$17.5B (Reuters via The Star); 70%/52% compute margin (Fortune).
- **WSJ:** $10.9B Q3 operating loss (Unite.AI via Reuters); $200B 2030 / $74B 2028 losses (Fortune); $1.5M stock pay (Fortune via Yahoo); $85B 2028 burn (TechCrunch); Oracle $300B (SiliconAngle).
- **FT:** $13.5B Q3 loss and the target cut (CoinDesk); $278B / $856B (Tech Times); $34bn 2025 spend (TNW); September ~$50B run-rate (Reuters, Bloomberg Law); $4B facility (Irish Times).
- **Bloomberg:** $11B first close (Nairametrics); Q3 revenue $10B (Bloomberg Law page, partly shown).
- **Cut because no free page states it:** the figures in cut list items 5-9.
- The Information headline "$115B through 2029" and Bloomberg/The Information originals were not used directly.
- **Weakest kept items:** F56 runway "~2028" and F53 $278B rest on Tech Times, a second-hand summary of the FT (it says Bloomberg confirmed). F47's $35B/$105B rests on one PYMNTS paragraph.

## The five lean-on figures
1. **$1B pledged vs $133.2M donated (F01/F02/F59):** "committed $1 billion, although we expect to only spend a tiny fraction" (OpenAI, 11 Dec 2015) vs "total amount donated ... through 2021 was only $133.2 million" (TechCrunch, 17 May 2023, from tax filings). 13.3% = our arithmetic. **Confirmed.**
2. **2025 operating loss (F28/F29/F51/F61):** $20.92B on $13.07B revenue (RTTNews, leaked statements; reported). **Relabel.** Net about $38.5B, mostly non-cash.
3. **2026 burn about $45B (F52/F58):** The Information via PYMNTS, 1 Dec; "about 80% higher" than earlier projection; OpenAI has not confirmed. Meter $1,427/s, $5.14M/hr, $123.3M/day checked. **Relabel: reported + our arithmetic.**
4. **Cash about $100B (F55/F57):** "more than $100 billion ... at the end of the third quarter" (The Information via PYMNTS). **Relabel: reported.** Runway 2.2 years simple (our arithmetic).
5. **Latest valuation (F17/F20/F21):** closed round **$852B post-money**, $122B committed (OpenAI, 31 Mar 2026, **confirmed**); newer round **$1.25T pre-money** (CNBC), first close about $11B, target cut to $20B (reported, 1 Dec).

## Claims
| # | Claim (short) | Verdict | Notes (quote found, measure, label) | Pages |
|---|---|---|---|---|
| F01 | 2015 non-profit, $1B committed | confirmed | "unconstrained by a need to generate financial return"; "committed $1 billion ... tiny fraction"; company | OAI-2015 |
| F02 | $133.2M donated 2015-21, 13.3% | confirmed | "only $133.2 million"; "$3,066" in 2021; 13.3% our arithmetic ✓; TC reading of filings | TC-MUSK |
| F03 | Musk share ~$15M, max $57.4M | confirmed | "$57.4 million" = 133.2 - 75.8 ✓; "order of $50 million"; $248,295, $14,105 ✓ | TC-MUSK |
| F04 | Other early money | confirmed | YC Research "never gave a single dollar"; $30M in three $10M gifts; Altman $3,784,637; cloud $2.3M/$7.9M/$30.6M ✓ | TC-MUSK |
| F05 | Capped-profit 2019 | confirmed | "capped at 100x"; "ahead of generating returns for investors"; 11 Mar 2019 | OAI-LP |
| F06 | Microsoft $1B 2019 | confirmed | "investing $1 billion"; "exclusive cloud provider"; 22 Jul 2019 | MSFT-2019, REG-SPEND |
| F07 | Microsoft 2023 multibillion | confirmed | "multiyear, multibillion dollar"; "previous investments in 2019 and 2021" | MSFT-2023 |
| F08 | Semafor $10B, 75%, 49/49/2 | relabel: reported | "could change, and the deal could fall apart"; $29B ✓ | SEMAFOR-2023 |
| F09 | Microsoft $13B / $11.6B | confirmed | 10-Q text quoted by Register; filing | REG-MSFT |
| F10 | Oct 2024 $6.6B at $157B | confirmed | Thrive ~$1.3B per NYT; splits reported | TC-2024 |
| F11 | Mar 2025 $40B at $300B | relabel: reported | tranche wording fixed; SoftBank "up to $40.0 billion committed on March 31, 2025" | FORT-2025, SB-2025 |
| F12 | SoftBank $22.5B, $41.0B, 11% | confirmed | "fully funded"; 7.5 + 22.5 = 30 ✓; 41 - 11 = 30 ✓ | SB-2025 |
| F13 | $500B valuation | relabel: reported | headline only; no sale size | CTV-500, REUTERS-H1 |
| F14 | Recap: Foundation 26%, MS 27%, 47% | confirmed | "26% equity stake ... approximately $130B"; sums to 100 ✓ | OAI-STRUCT |
| F15 | Microsoft post Oct 2025 | confirmed | "$135 billion", "27 percent", "$250B", "2032", "expert panel" all found | MSFT-2025 |
| F16 | Feb 2026 $110B, $730B pre | confirmed | "$35 billion will arrive ... when certain conditions are met"; "round remains open" | TC-2026-02 |
| F17 | Mar 2026 $122B, $852B | confirmed | "committed capital"; "$4.7 billion"; "$3 billion from individual investors"; company | OAI-122B |
| F18 | SaaStr $37B cash | cut | blog estimate | SAASTR |
| F19 | S-1, "not decided on timing", 2027 | confirmed | CNBC prints OpenAI's whole post; Friar quote | CNBC-IPO, TC-IPO, CNBC-UAE |
| F20 | Oct/Nov 2026 round | relabel: reported | pre-money; $11B first close | CNBC-UAE, NAIRA-11B |
| F21 | 1 Dec FT: struggling | relabel: reported | FT-attributed: target cut. IPO H1 2027, debt: CoinDesk unattributed | COINDESK, PYMNTS-45B |
| F22 | Debt | relabel: reported | "$4 billion credit facility ... yet to draw"; "almost $100 billion" | IRISH-DEBT, OAI-122B |
| F23 | Foundation $25B / $1B | confirmed | "$1 billion over the next year"; $25B "without ... time frame" | FOUND-SEARCH |
| F24 | 2024 $3.7B rev, $5B loss | relabel: reported | NYT docs; "doesn't include equity-based compensation" | FORT-2024, TC-2024 |
| F25 | $8.7B Azure inference | relabel: reported | 8.7 / 3.7 = 2.35x ✓; Microsoft disputes | REG-SPEND |
| F26 | 20% rev share, $454.7M, $865.9M | relabel: reported | all found; 10% by decade end (The Information via TC) | REG-SPEND, TC-SHARE |
| F27 | H1 2025 $4.3B / $2.5B | relabel: reported | Reuters via The Star: "Reuters could not immediately verify" | REUTERS-H1 |
| F28 | 2025 actuals | relabel: reported | see Conflicts 2 | RTT-2025, GIZMODO, TNW-34B |
| F29 | 2025 arithmetic, 3 losses | relabel: our arithmetic | -20.93 ✓; $8B not for screen | RTT-2025, GIZMODO |
| F30 | Microsoft $3.1B hit | relabel: filing | $11.5B/$12B cut | REG-MSFT |
| F31 | $1.5M stock pay x 4,000 | relabel: reported | WSJ via Fortune; 46.2% of revenue; $6B our arithmetic ✓ (45.9% of $13.07B) | FORT-SBC |
| F32 | Stargate / Oracle | relabel: reported | "4.5 gigawatts", "over 5 gigawatts"; $300B = WSJ via SiliconAngle | OAI-ORACLE, SILICONANGLE-ORACLE |
| F33 | Nvidia LOI $100B | confirmed | "letter of intent"; "intends to invest up to $100 billion" | OAI-NVDA |
| F34 | AMD 6 GW | confirmed | "up to 160 million shares" | OAI-AMD |
| F35 | Broadcom 10 GW | confirmed | "second half of 2026, to complete by end of 2029" | OAI-AVGO |
| F36 | AWS $38B | confirmed | "continued growth over the next seven years" | AWS-38B |
| F37 | CoreWeave $22.4B | confirmed | 11.9 + 4 + 6.5 = 22.4 ✓; press release | CRWV-PR |
| F38 | Azure $250B | confirmed | "incremental $250B of Azure services" | MSFT-2025 |
| F39 | $1.4T / $600B / $856B | relabel: reported | $750B cut | TC-ALTMAN, CNBC-UAE, TECHTIMES-278 |
| F40 | Compute margin 70%; "profitable on inference" | relabel: reported | Fortune: OpenAI "didn't release the figures" | FORT-MARGIN, WILLISON-ALTMAN |
| F41 | Musk v. OpenAI | confirmed: court | unanimous, "filed too late"; appeal to Ninth Circuit | TC-MUSK-VERDICT |
| F42 | NYT legal costs | cut | not opened | |
| F43 | ARR $2B/$6B/$20B+ | confirmed | "more than $20 billion"; run-rate, not revenue | EWEEK-ARR, TC-ALTMAN |
| F44 | Booked revenue 3.5x | relabel: reported | 13.07 / 3.7 = 3.53 ✓ | FORT-2024, RTT-2025, TNW-34B |
| F45 | $2B a month, 900M, 50M | confirmed | 2 x 12 = 24 ✓ | OAI-122B |
| F46 | 2026 quarters | relabel: reported | see Conflicts 1 | BGOV-Q3, UNITE-Q3, COINDESK |
| F47 | Run-rate, 2026-27 forecasts | relabel: reported | Sept ~$50B; $35B/$105B | ZAWYA-50B, PYMNTS-45B |
| F48 | Ads $1B run-rate | confirmed | "less than 200 days"; "over 40 countries" | OAI-ADS, IRISH-ADS |
| F49 | Weekly users | confirmed | 900M; >1B; 800M cut | OAI-122B, OAI-ADS |
| F50 | Company projections | relabel: reported | "$200 billion in annual revenue by 2030" | FORT-PROJ, TECHTIMES-278 |
| F51 | Loss history | relabel: reported | 38.5 / 13.07 = 2.95 ✓; 20.92 / 13.07 = 1.60 ✓ | RTT-2025, GIZMODO |
| F52 | Burn 2026-28 | relabel: reported | "$45 billion", "80%", "$40 billion", "$85 billion", "$74 billion" found | PYMNTS-45B, YAHOO-45B, TC-IPO, FORT-PROJ |
| F53 | $115B / $278B | relabel: reported | $305B cut | FORT-PROJ, TECHTIMES-278 |
| F54 | Cash-flow positive 2029-30 | relabel: reported | "at least four more years" | FORT-PROJ, TC-IPO |
| F55 | Cash >$100B | relabel: reported | $130B cut | PYMNTS-45B |
| F56 | Runway "~2028" | relabel: projected | second-hand (Tech Times); SaaStr cut | TECHTIMES-278 |
| F57 | Runway arithmetic | relabel: our arithmetic | 2.2 / 2.5 yrs ✓; path ends late July 2028 ✓ | |
| F58 | Burn meter | relabel: our arithmetic | $1,426.94/s, $5.137M/hr, $123.29M/day ✓; $663/s ✓; $1,371/s ✓ | |
| F59 | Reveal 1: pledge vs filings | relabel: our arithmetic | 13.3% ✓ | |
| F60 | Reveal 2: mission, 26%/47% | confirmed | | OAI-LP, OAI-STRUCT |
| F61 | Reveal 3: "profitable on inference" | relabel: reported | cost of revenue $7.5B vs $8.7B Azure: do not pair | WILLISON-ALTMAN, RTT-2025 |
| F62 | Reveal 4: Pro plan price | confirmed | "I personally chose the price" | TC-PRO |
| F63 | Reveal 5: ads "last resort" | relabel: reported | date unsettled (May vs Oct 2024) | IRISH-ADS, WINCENTRAL, TUBEFILTER |
| F64 | Reveal 6: guarantees | relabel: reported | Altman X post and Friar LinkedIn via NBC | NBC-BACKSTOP, REG-BACKSTOP |
| F65 | Reveal 7: Microsoft 11.6x | relabel: our arithmetic | 135 / 11.6 = 11.64 ✓ | MSFT-2025, REG-MSFT |
| F66 | Reveal 8: ads vs subscribers | relabel: our arithmetic | 50/900 = 5.6% ✓ | OAI-ADS, ZAWYA-50B |
| F67 | Reveal 9: "business that scales" | relabel: reported | $50B end-Nov claim replaced by September | EWEEK-ARR, ZAWYA-50B |
| F68 | Reveal 10: IPO | relabel: reported | $13.5B vs $10.9B named | COINDESK |
| F69 | 2021 Microsoft investment | confirmed | amount never disclosed | MSFT-2023, FORT-2023-01 |
| F70 | 2022 / 2023 | relabel: reported | $540M loss, $28M revenue (2022) | SA-2023-05, FORT-2023-08 |
| F71 | 2025 net-loss structure | relabel: reported | $41.55B non-cash | GIZMODO, ZITRON |

## Not opened or refused
GeekWire (403), TechSpot (403), Quartz (403), Search Engine Land (403), CoreWeave 8-K on sec.gov (403; press release used), The Information (paywalled headline only), CTV/AP (headline only), Bloomberg Law Q3 page (partial). CoinDesk gave HTTP 429 to curl; read through WebFetch.

## Round 3: main-chat spot-check of the five lean-on figures (4 Dec 2026)
Opened live (curl, raw text, phrase search) by the main chat, independent of Round 2:
| Figure | Live page, exact words | Verdict |
|---|---|---|
| $1B pledge (F01) | OAI-2015: "these funders have committed $1 billion, although we expect to only spend a tiny fraction of this in the next few years" | confirmed |
| $133.2M donated (F02) | TC-MUSK: "the total amount donated to OpenAI's nonprofit from its inception through 2021 was only $133.2 million" | confirmed (filing analysis) |
| 2025 operating loss (F28) | RTT-2025: "a widening operating loss of $20.92 billion in 2025, compared to $8.78 billion in 2024"; "net loss of nearly $39 billion … included a one-time accounting charge"; source "newly leaked financial statements" | reported |
| 2026 burn ~$45B (F52) | PYMNTS-45B: "OpenAI expects to burn $45 billion in cash this year … about 80% higher … The Information reported Tuesday (Dec. 1), citing unnamed sources" | reported |
| Cash >$100B (F55) | PYMNTS-45B: "At the end of the third quarter, OpenAI had more than $100 billion in cash on its balance sheet, per the report" | reported |
| Latest valuation (F17, F20) | OAI-122B: "$122 billion in committed capital at a post money valuation of $852 billion"; CNBC-UAE: "up to $30 billion funding round at a $1.25 trillion pre-money valuation, according to people familiar"; NAIRA-11B: "approximately $11 billion … first close" | $852B confirmed (company); $1.25T pre-money reported |
All five agree with Round 2. Added F72 (PYMNTS/FT: investors worried after Anthropic's >$100B IPO) for the end twist.

## Round 2b: story events (4 Dec 2026)

Every page opened live 4 Dec with curl into its own folder, tags stripped, phrases searched by script. TC-BROCKMAN and TC-ADS: curl refused (403), read with WebFetch (extract, not whole page). Facts: F73-F97 in `facts.json`. Allegations are said as claims by whoever made them.

| # | Event (short) | Verdict | Exact words found | Pages |
|---|---|---|---|---|
| 1 | Feb 2018 Musk leaves board (F73) | confirmed (company) | "As Tesla continues to become more focused on AI, this will eliminate a potential future conflict for Elon" (OpenAI blog, via CNBC/Fortune, 21 Feb 2018); "Musk will continue to advise and donate to the nonprofit" | CNBC-MUSK18, FORTUNE-MUSK18 |
| 1b | Mar 2024 OpenAI posts Musk emails (F74) | confirmed (OpenAI's claim) | "Elon wanted majority equity, initial board control, and to be CEO."; "Elon wanted us to merge with Tesla or he wanted full control."; "attach to Tesla as its cash cow" (Musk email as quoted by OpenAI, Feb 2018) | OAI-MUSK24 |
| 2 | Feb 2019 GPT-2 held back (F75) | confirmed (company) | "Due to our concerns about malicious applications of the technology, we are not releasing the trained model." ("too dangerous" not on the page) | OAI-GPT2 |
| 3 | 30 Nov 2022 ChatGPT; 1M users (F76) | confirmed (Altman's claim) | "During the research preview, usage of ChatGPT is free."; Altman: "ChatGPT launched on wednesday. today it crossed 1 million users!" (5 Dec 2022) | OAI-CHATGPT, ENT-1M |
| 3b | 100M users (F77) | relabel: reported (UBS estimate) | "Data compiled in a study by UBS reported the chatbot had managed to reach 100 million monthly active users by January" | REG-UBS |
| 4 | Mar 2023 GPT-4 (F78) | confirmed (company) | "GPT-4 is a large multimodal model (accepting image and text inputs, emitting text outputs)" | OAI-GPT4 |
| 5a | 17 Nov 2023 Altman fired; Brockman quits (F79) | confirmed (board's stated reason) | "he was not consistently candid in his communications with the board, hindering its ability to exercise its responsibilities"; Brockman "based on today's news" | OAI-LEADERSHIP, ENGADGET-LETTER, TC-BROCKMAN |
| 5b | 20 Nov Microsoft offer; staff letter (F80) | relabel: reported | "Microsoft has assured us that there are positions for all OpenAI employees at this new subsidiary should we choose to join."; "more than 700, according to Bloomberg ... approximately 770 employees" | FORTUNE-NADELLA, ENGADGET-LETTER, CBS-ALTMAN, REG-STAFF |
| 5c | Altman returns, new board (F81) | confirmed (company) | "posted on X ... at 1 a.m. EST on Wednesday" (22 Nov); "I am returning to OpenAI as CEO." "The new initial board will consist of Bret Taylor (Chair), Larry Summers, and Adam D'Angelo." (29 Nov) | TECHTARGET-RETURN, OAI-RETURNS |
| 6 | 27 Dec 2023 NYT sues (F82) | confirmed (court: NYT's claims) | "copyright infringements at the paper alone could be worth billions" (AP/PBS); "billions of dollars in statutory and actual damages" (CNBC); OpenAI: "without merit" | PBS-NYT, CNBC-NYT, OAI-NYT |
| 7 | 29 Feb 2024 Musk sues (F83) | confirmed (court: Musk's claims) | "OpenAI, Inc. has been transformed into a closed-source de facto subsidiary of the largest technology company in the world: Microsoft" | FORTUNE-MUSKSUES |
| 8a | 14 May 2024 Sutskever leaves (F84) | confirmed (company) | "Ilya and OpenAI are going to part ways."; "project that is very personally meaningful to me" | OAI-PACHOCKI, CNN-LEIKE |
| 8b | May 2024 Leike quits (F85) | confirmed (his own post, reported) | "safety culture and processes have taken a backseat to shiny products." | CNN-LEIKE, CTV-LEIKE |
| 8c | 20 May 2024 Sky voice (F86) | confirmed (claims of both sides) | "After much consideration and for personal reasons, I declined the offer," (Johansson); "we have paused using Sky's voice in our products" (Altman) | NHPR-SKY |
| 9 | 25 Sep 2024 Murati exits; for-profit plan (F87) | confirmed; plan = reported (anonymous source) | "because I want to create the time and space to do my own exploration." (Murati); "OpenAI's board is considering plans to restructure the firm to a for-profit business, according to a source who asked to remain anonymous" | FORTUNE-MURATI, REG-MURATI, CNBC-MURATI |
| 10a | 21 Jan 2025 Stargate at the White House (F88) | relabel: reported | "SoftBank CEO Masayoshi Son joined Mr. Trump for the announcement, along with Sam Altman of OpenAI and Larry Ellison of Oracle"; "expected to commit $500 billion" | CBS-STARGATE, FORTUNE-STARGATE |
| 10b | 27 Jan 2025 DeepSeek (F89) | relabel: reported | "Nvidia lost nearly $600 billion in market value Monday as tech stocks plunged amid fears that Chinese artificial intelligence firm DeepSeek leapfrogged U.S. dominance in AI development." | NBC-DEEPSEEK, FORTUNE-DEEPSEEK |
| 11 | 10 Feb 2025 $97.4B bid; Altman's reply (F90) | confirmed (WSJ-reported bid; reply quoted) | "No thank you but we will buy twitter for $9.74 billion if you want." | FORTUNE-97, ALJAZ-97, MACRUMORS-97 |
| 12 | 5 May 2025 nonprofit keeps control (F91) | confirmed (company) | "We made the decision for the nonprofit to stay in control after hearing from civic leaders and having discussions with the offices of the Attorneys General of California and Delaware" | OAI-STRUCTURE, NY1-MAY25, REG-MAY25 |
| 13 | Aug 2025 GPT-5 backlash (F92) | relabel: reported | "OpenAI has brought back GPT-4o after a weekend of user protests - mostly about removal of model choice"; Altman "it's back! go to settings and pick 'show legacy models'" | REG-GPT5, ENGADGET-GPT5, OAI-GPT5 |
| 14a | Apr 2026 Musk trial opens (F93) | confirmed (court: lawyers' claims) | "we are here today because the defendants in this case stole a charity" (Molo); "We're here because Mr. Musk didn't get his way at OpenAI" (Savitt); "scheduled to take three weeks" | PBS-TRIAL, NPR-TRIAL, FOX-TRIAL |
| 14b | Ads announced Jan, test Feb 2026 (F94) | confirmed (company) | "In the coming weeks, we're also planning to start testing ads in the U.S. for the free and Go tiers"; TC: "beginning to test ads in the U.S." (9 Feb) | OAI-ADS, TC-ADS |
| 14c | Jul 2026 sandbox breakout / Hugging Face (F95) | confirmed (company's own account) | "OpenAI models circumvented controls designed to isolate them from the internet and compromised parts of OpenAI's internal research infrastructure and Hugging Face's systems."; "an unprecedented cyber incident" | OAI-HF, FORTUNE-HF, ALJAZ-HF |
| 14d | 30 Jul 2026 Anthropic's separate disclosure (F96) | confirmed (company, reported) | "three of its artificial intelligence models accessed the open internet during cybersecurity testing and gained unauthorized access to the systems of three real organizations"; "In none of these situations did Claude exfiltrate itself or deliberately attempt to escape its test environment" | FOX-ANTH, DEFPOST-ANTH |
| 14e | 2026 departures (F97) | confirmed (reported) | Simo: "I had to go on medical leave after a severe exacerbation of a chronic illness"; Lightcap leaving to "start something new"; Malone "has left after seventeen months" | STAR-SIMO, FORTUNE-LIGHTCAP, TECHRADAR-MALONE |

Events not sourced or only partly sourced:
- Musk's own side of the Feb 2018 exit and of OpenAI's emails (Bloomberg 17 Feb 2019 page, paywalled, was not used; OpenAI's account is attributed to OpenAI).
- Guardian GPT-2 piece, AP/Reuters ChatGPT-1M pieces, NPR/TechCrunch/Axios/Time pages: refused (403/406). The Time and Bloomberg Sutskever pages were not used.
- The 1M-users-in-5-days figure rests on Altman's own post (via Entrepreneur India); no wire-service page was opened. Altman's later 31 Mar 2025 "five days" recollection was seen only in a search summary.
- Why the board fired Altman beyond "not consistently candid": no page opened gives specifics; do not state any.
- Total count of 2026 senior departures (12-14 in search summaries; Business Insider, Dealroom, Semafor) not opened; Bill Peebles, Kevin Weil, Kate Rouch, Joshua Achiam, Denise Dresser exits not opened.
- The Oct 2025 recap (F14 covers it); no extra pages added.
- Trial evidence beyond opening statements (testimony days) not sourced; verdict stays F41.
- A headline on the Al Jazeera page ("Apple files lawsuit accusing ChatGPT maker OpenAI of stealing trade secrets") was seen but the article was not opened; not used.

## Round 3: re-check before voice (6 Dec 2026, overnight script-gate run)
Every source re-opened live on 6 Dec (WebFetch) plus one web search per fact for anything newer than 1 Dec. **All four hold; no spoken line changes.**

| Fact | Verdict | Live page says (6 Dec) | Newer than 1 Dec | Script |
|---|---|---|---|---|
| F20 | holds (reported) | CNBC-UAE: "close to finalizing", up to $30B, "$1.25 trillion pre-money", "does not include new capital raised", "people familiar". NAIRA-11B: "approximately $11 billion", wired "as of Friday, November 6", "as much as $20 billion", first aim "at least $30 billion at ... approximately $1.4 trillion" (Bloomberg) | no report of the round closing; still open, backers given more time | c5_round_3/4/5 match |
| F21 | holds (reported), wording note | COINDESK: "struggling to close a private funding round of up to $20 billion", "lowering its fundraising target from $30 billion to as much as $20 billion" (FT, Tuesday); IPO "first half of 2027", "plans to tap debt markets". PYMNTS-45B: "struggling to wrap up a $20 billion round" (FT) | one result says the FT first reported the cut around 30 Oct; the line states the struggle on 1 Dec as a state, so it stays accurate | c5_round_6 kept |
| F52 | holds (reported) | PYMNTS-45B: "expects to burn $45 billion in cash this year", "about 80% higher", "another $40 billion in 2027", unnamed sources, no reply from OpenAI. YAHOO-45B: "$25 billion OpenAI itself estimated in February", "has not confirmed". TC-IPO: "$85 billion" 2028 (WSJ). FORT-PROJ: "roughly $74 billion in operating losses in 2028" | nothing new; secondary coverage adds Q1 2026 burn was $3.7B (spend weighted to H2) | c5_meter_1/2 match |
| F55 | holds (reported) | PYMNTS-45B: "more than $100 billion in cash on its balance sheet" at end Q3 (The Information). REUTERS-H1: "about $17.5 billion in cash and securities" (H1 2025) | no newer cash figure | end_cash_2 matches |
| F57 | holds as illustration | our maths: $100B − Q4 2026 ($45B/4 = $11.25B) − 2027 $40B = $48.75B; ÷ $85B/yr (2028) = 0.574 yr ≈ 209 days → ~27-28 Jul 2028 | risk: if Q4 2026 burn is above a quarter of $45B (H2-weighted), every extra ~$8.5B moves the date ~5 weeks earlier; "more than $100B" is a floor and the open round adds up to ~$9B | "around late July 2028 ... our maths ... Not a forecast" covers it |
| F58 | holds | $45B ÷ 31,536,000 s = $1,426.94/s | — | "over a million dollars" true for any runtime > 701 s; recompute the ≈$ receipt from the final runtime |

### Proposed new facts for the confused-viewer gaps (6 Dec; NOT yet in facts.json, owner to OK)
- **F98 (proposed, company statement):** OAI-LP, 11 Mar 2019, opened live 6 Dec: "We’ll need to invest billions of dollars in upcoming years into large-scale cloud compute, attracting and retaining talented people, and building AI supercomputers." Answers why the charity needed investors (gap at 2:16) and closes the open "compute-cost fact" item.
- **F99 (proposed, company statement):** OAI-STARGATE (new source: https://openai.com/index/announcing-the-stargate-project/, 21 Jan 2025, opened live 6 Dec): "The Stargate Project is a new company which intends to invest $500 billion over the next four years building new AI infrastructure for OpenAI in the United States." "The initial equity funders in Stargate are SoftBank, OpenAI, Oracle, and MGX." "SoftBank and OpenAI are the lead partners for Stargate, with SoftBank having financial responsibility and OpenAI having operational responsibility." Answers who pays for Stargate (gap at 7:12).
