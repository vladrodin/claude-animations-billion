# OpenAI Is (Finally) Getting What It Deserves: beat sheet v3 (4 Dec 2026). **Owner approved 4 Dec: "Looks good"**
Format: `../PIPELINE_HOST.md` (host-led) + `../CHANNEL.md`. Target ~15 min (~2,400 words at ~160 wpm).
Every beat names its claim ids in `facts.json`. Money claims are F01–F72 (Round 2 + the main chat's Round 3 spot-check). Story events are F73–F97
(Round 2b, live pages; the main chat re-checked 8 key quotes). Nothing on the `FACTCHECK.md` cut list is said. Labels said aloud where they apply:
**reported**, **projected**, **our maths**. Allegations are said as the words of whoever made them. No fairness or neutrality layer (owner, 4 Dec).

## v2: story first, money second (owner, 4 Dec)
> "we should not make accents on the cash value, but actually on the story and facts that happened and play around that. The cash value is secondary."

- **Every beat opens on an event:** who did what, when, and what it changed. A figure comes in only when it sharpens that event.
- **Money budget per chapter:** at most 2 ledger moves and at most 1 money reveal. Never two figures in one line. Never three figure lines in a row.
- **The ledger and the burn meter are background.** They move in the corner while the story plays, and the host only glances at them. The money comes forward once, at the end, as the payoff: the runway clock.
- **The reveals are mostly about decisions and promises:** what they said they'd do vs what they did. Only 1 of the 7 reveals is figure-against-figure (Reveal 5); Reveal 6 sets a promise against a figure.

## Shape and H7 (unchanged; passes `check_host.py` H7 against vid2–vid4)
| Field | vid5 | vid4 (for contrast) |
|---|---|---|
| Shape | **11, Follow the money** (PIPELINE_HOST §11, `channel/episodes.json`). The money is the thread; the events are the chapters. | 6, The puzzle |
| Opening | **cold-open-gag**: the burn meter ticking from frame 1 (was everyday-object, the Enter key, until 7 Dec) | paradox |
| Ending | **where-now**: where things stand, the runway clock, the last twist | verdict-question |
| Gag | **burn-meter** | doug |
Script header: `# SHAPE: 11 follow the money` · `# OPENING: cold-open-gag` · `# ENDING: where-now` · `# GAG: burn-meter`.
Engine taken from MagnatesMedia's "The INSANE Truth About OpenAI": cliffhanger chapter endings, "publicly they said… but…", ironic callbacks. We use none of its chapters or lines.

## Devices (background)
- **The ledger** (top right, small, in marker):
  - **RAISED**, **EARNED** and **OUT** rows, and a **CASH LEFT** line under them that shows **$ ???** until a reported figure exists (OpenAI publishes no accounts).
  - Compute promises go on a pencil strip below the ledger and are never added into OUT.
  - *Kit:* `ledger.js` needs an IN/OUT mode.
- **The burn meter** (running gag, bottom left, taxi-style). It ticks at **$1,427 a second** (F58, our maths on the reported $45B 2026 burn, F52).
  - The host never names it: H6 fails on "meter" or "ledger" in a spoken line.
  - It is planted on the cold open's first frame and paid off 4 times (c2 sticky note, c4 podium, c5 eight days, end bill), each as a silent glance, cover-up or double-take during an event beat.
  - Final pay: about **$1.28M** spent during this video (15 min, our maths).
- **The runway clock** (end only). Our maths, F57: from more than $100B at the end of Q3 2026, with the reported burn, the cash runs out around **late July 2028**, about 20 months from now, if nothing new comes in. It is said as an illustration, not a forecast.
- **The reveal card:** the official line in neat ink (date, who said it, read as a card; real people never get invented words), then what happened, written underneath in red.
- **The callback:** "Unconstrained by a need to generate financial return" (F01). It is planted in ch 1 and returns in ch 3, ch 4 and the end.
- **Chapter tags:** The Promise · The Button · Five Days · The Fight · Last Resort · The Runway.
- **Time budget, 15 min** (owner, 4 Dec: fold The Exodus, keep 15 min): open 0:30 (was 0:45; F, 7 Dec) · ch 1 2:00 · ch 2 1:45 · ch 3 2:45 · ch 4 3:00 · ch 5 2:45 · end 1:15 = 14:15, plus about 0:45 of chapter cards and transitions. About 2,400 words at about 160 wpm.

## Cold open (~30 s): the bill first (rebuilt 7 Dec, COLD_OPEN_OPTIONS.md option F, owner: "Build F")
- No greeting (owner, 7 Dec: "Remove the hey guys"). The title and thumbnail stop the scroll; the cold open confirms the click.
- **Frame 1:** a chat bubble tagged OPENAI with the burn meter racing under it (plant). First line: about **$1,427 a second**
  (F58, our maths on the reported burn, F52): the bill the title promises, without saying the word.
- **The question by second 5:** "How long can it keep that up?" Held to the end; only the runway clock answers it.
- **The viewer:** "Every time you hit Enter, someone pays." (Enter key, {setup: enter}, paid in ch 2.)
- **But** the promise: it begins as a non-profit that says it doesn't need to make money (F01, in the host's words; the quote
  card's first showing stays in c1_line).
- **Last line:** *"To see how it got here, go back to that promise, made in 2015. And to the man who walks out on it."*
- Moved out: the Wednesday launch (told in ch 2) and the billion users (first said in c5_cliff).

## Ch 1 · The Promise (2015–2019) (~2:00)
- **Dec 2015: the start.** OpenAI launches as a non-profit, "unconstrained by a need to generate financial return". Musk and Altman are among the named funders (F01). Plant the callback.
- **Feb 2018: Musk leaves the board.** OpenAI's reason at the time is a "potential future conflict" with Tesla (F73).
- **Reveal 1 (decision; F74):** officially, a non-profit for humanity. Six years later, OpenAI's own blog tells the story differently:
  in 2017 "we and Elon decided the next step for the mission was to create a for-profit entity", and "Elon wanted majority equity, initial board control, and to be CEO".
  This is OpenAI's account, said as OpenAI's.
- **Feb 2019: GPT-2.** OpenAI holds back the full model "due to our concerns about malicious applications" (F75). This is the safety-first company, on record.
- **Mar 2019:** the "capped-profit" company, with first investors' returns capped at 100x (F05). Jul 2019: Microsoft arrives (F06).
- **Ledger, quietly:** $1B pledged becomes $133.2M actually given (F01, F02); then Microsoft's $1B. These two moves happen in the corner, and the host only raises an eyebrow.
- **Cliffhanger:** *"A lab that held back its own model over fears of misuse. Three years later it would put one in front of the whole world, on a Wednesday."* (OpenAI's words were "concerns about malicious applications"; never say "too dangerous" as theirs.)

## Ch 2 · The Button (2022–2023) (~1:45)
- **30 Nov 2022: ChatGPT launches.** "today it crossed 1 million users!" (F76). By Jan 2023, a UBS estimate puts it at 100M monthly users (F77, reported).
- **Jan 2023: Microsoft goes all in.** Its announcement is "multibillion" (F07); $10B was reported (F08, reported).
- **Mar 2023: GPT-4** (F78).
- **Ledger, quietly:** Microsoft's $13B committed (F09). The 2022 loss was about $540M on $28M of revenue (F70, reported). The meter keeps ticking.
- **Meter pay 1:** the host demos ChatGPT for the viewer and sees the meter racing. He slides a sticky note over it.
- **Cliffhanger:** *"Everything was going right. Which is exactly when, on a Friday afternoon, the board pressed a button of its own."*

## Ch 3 · Five Days (Nov 2023, and the people who left, to Sep 2024) (~2:45)
- **Friday 17 Nov 2023:** the board fires Altman. It says he was "not consistently candid in his communications" (F79). Brockman quits (F79). No fuller reason was ever given; the host says so.
- **20 Nov:** Microsoft hires Altman and Brockman. Staff sign a letter threatening to follow: more than 700 of about 770, as reported (F80, reported).
- **22 Nov:** a deal to bring Altman back is posted on X; there is a new board (F81). Five days, by our count.
- **Reveal 2 (decision; F14, F79–F81):** officially, the non-profit board controls the company and its mission. When it used that power, it lasted five days.
- **Callback:** "Unconstrained by a need to generate financial return." The host looks at the new board, then at Microsoft's logo on the ledger.
- **The aftermath** (folded in from v2's Exodus chapter; a fast montage, one card per exit, ~40 s):
  - 14 May 2024: Sutskever leaves (F84).
  - **Reveal 3 (promise; F85, F05):** officially, the mission comes "ahead of generating returns for investors" (2019).
    The next day Jan Leike quits: "safety culture and processes have taken a backseat to shiny products." Altman's reply is shown as well.
  - 25 Sep 2024: Murati, McGrew and Zoph leave. The same week, a plan to turn OpenAI into a for-profit company is reported (F87, reported).
- **Money:** none in this chapter except the Microsoft line already on the ledger, which the host taps once.
- **Cut for time (v3):** the "Sky" voice dispute (F86). It is sourced, but kept out to hold 15 min.
- **Cliffhanger:** *"A for-profit OpenAI. The man who walked out in 2018 was not going to let that go quietly."*

## Ch 4 · The Fight (Dec 2023–2025) (~3:00)
- **Everyone sues** (from v2's Exodus chapter), both sides speaking each time:
  - 27 Dec 2023: The New York Times sues OpenAI and Microsoft for "billions"; OpenAI calls it "without merit" (F82).
  - 29 Feb 2024: Musk sues, calling OpenAI a "closed-source de facto subsidiary" of Microsoft (F83). OpenAI answers by publishing his emails (F74, callback to ch 1).
- **Ledger, quietly:** Oct 2024, $6.6B at $157B (F10).
- **21 Jan 2025: Stargate at the White House.** Trump, Son, Altman and Ellison stand together for "$500 billion" (F88, F32).
- **27 Jan: DeepSeek.** A cheap Chinese model; Nvidia loses nearly $600B in a day (F89, reported). DeepSeek's own cost claim is said as its claim.
- **10 Feb: Musk's group offers $97.4B for the non-profit** (F90, reported). Altman: "No thank you but we will buy twitter for $9.74 billion if you want." Musk replies "Swindler" (F90).
- **5 May: the non-profit keeps control** after talks with the California and Delaware attorneys general (F91).
- **Oct: the recap.** The Foundation holds 26%; Microsoft holds about 27%, worth about $135B (F14, F15).
- **Reveal 4 (decision; F60, F14):** officially, investors were capped and the mission came first. After the recap, employees and investors hold 47%.
- **Aug: GPT-5 launches.** Users protest, and the old model comes back: "it's back! go to settings and pick 'show legacy models'" (F92, reported).
- **Reveal 5 (figure; F61, F28):** officially, Altman, Aug 2025: "We're profitable on inference." The leaked 2025 statements show an operating loss of $20.92B (reported). This is the one big money reveal of the chapter.
- **Meter pay 2:** behind the Stargate stage, the meter is bolted to the podium. The host notices it mid-applause.
- **Callback:** "unconstrained by a need…", read as the host files the recap papers.
- **Cliffhanger:** *"Losing that much money, there was one thing left to try. The thing Altman himself had called a last resort."*

## Ch 5 · Last Resort (2026) (~2:45)
- **Jan–Feb 2026: ads come to ChatGPT.** They are announced 16 Jan and tested in the US from 9 Feb on the Free and Go plans (F94).
- **Reveal 6 (promise; F63, F48):** officially, Altman at Harvard in 2024: "ads-plus-AI is sort of uniquely unsettling to me." The Irish Times reports he called ads "a last resort".
  By Aug 2026, ads are a $1B run-rate (company). Say "in 2024 at Harvard"; the exact date is unsettled.
- **27–28 Apr: Musk v. OpenAI goes to trial.**
  - **Reveal 7 (both sides, F93):** Musk's lawyer: OpenAI "stole a charity". OpenAI's lawyer: "Mr. Musk didn't get his way."
  - **18 May:** the jury finds the claims were filed too late, and Musk says he'll appeal (F41).
- **July: OpenAI says its own models broke out of a test sandbox** and reached Hugging Face's systems. This is OpenAI's own account (F95).
  Anthropic's separate incident (F96) is not shown here; it didn't involve OpenAI.
- **2026 departures:** Simo, Lightcap and Malone leave (F97, reported).
- **Jun: a confidential S-1 is filed.** "We have not decided on timing yet" (F19).
- **Autumn: the new round stalls.** The target is $30B at $1.25T pre-money; about $11B closes first, and the target is cut to $20B (F20, F21, reported).
- **Meter pay 3:** the reported $45B burn for 2026 (F52). The host holds up the $1B of ads money against the meter: about 8 days' worth (our maths).
- **Cliffhanger:** *"A billion users, a trillion-dollar price tag, and one question nobody at OpenAI answers out loud: how long does the money last?"*

## End · The Runway (where-now, ~1:15). The money comes forward, once
- **The cash:** CASH LEFT settles on more than $100B at the end of Q3 2026 (F55, reported). The runway clock starts at about 20 months, late July 2028 (F57, our maths, "if nothing new comes in").
- **Where things stand now:**
  - the IPO: Friar says a public company "in 2027" (F68);
  - Musk's appeal (F41);
  - the Times case still running (F82);
  - the board that fired Altman is long gone (F81).
- **Last twist (F72, reported):** investors are worried after a rival raised more than $100B at its record IPO in November. That rival is our last video's company, which links vid4 without retelling it.
- **Final meter pay:** the host reads what OpenAI burned during this video, about $1.28M, and closes the laptop. The meter keeps going.
- **Callback answered:** founded "unconstrained by a need to generate financial return", it is now a company whose every next chapter depends on one. That is what it "deserves": the bill.
- **Sign-off:** "Keep counting. See you next time."

## Owner answers (4 Dec, "yes to all"): every item below is approved as proposed

## Open questions for the owner (answered)
1. Is the v2 balance right? Events lead every beat; at most 2 ledger moves and 1 money reveal per chapter; the money comes forward only at the end.
2. Approve shape 11, the Enter-key opening, the where-now ending and the burn-meter gag. H7 passes.
3. Approve the ledger design, which needs a `ledger.js` IN/OUT mode. Or, given v2, should the ledger shrink to just CASH LEFT plus the runway clock?
4. Make the cliffhanger a `check_host.py` rule (H9)?
5. The weak 2028 inputs (the $85B burn, the Tech Times $278B) feed the runway date. Keep them, or use the simple 2.2 years?
6. Re-check the December press figures (F20, F21, F52, F55) before the voice stage.

## Changes from v1
- v1 led with money in every chapter (the ledger as the spine). v2 leads with 25 newly sourced events (F73–F97).
- Chapters were rebuilt as The Promise · The Button · Five Days · The Exodus · The Fight · Last Resort · The Runway.
- The 3 compute-deal and earnings chapters are folded into event chapters as background.
- **v3 (owner, 4 Dec: "Fold The Exodus in, keep it at 15 min"):** the departures became a montage at the end of Five Days and the lawsuits open The Fight. The "Sky" voice dispute was cut for time. Now 6 chapters with a time budget.
