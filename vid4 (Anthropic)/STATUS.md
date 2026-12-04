# Anthropic (Billion Counter ep. 4): status

Title (owner's pick): **The Entire History of Anthropic, Told by Its Price Tag**. Upload pack folder: `../channel/upload/5_anthropic/` (ready, 4 Dec).
One row per stage. "Waiting for you" means built and checked, not approved. Only the owner moves a row to "approved".

**4 Dec 2026: FILM APPROVED by the owner ("It's pretty good… we can ship it").** `host/film/anthropic_film.mp4`: Parts 1-7 joined 2 Dec, 20:13, 1920×1080, 30 fps, 36,388 frames, -14.1 LUFS, true peak -0.3 dBFS. Owner decisions, 4 Dec:
- Voice kept as is: 175 separate Kai lines (27 Nov + 30 Nov takes, all +25%); the owner noted the lines are not one continuous take and the emotion tags vary between the two batches, and chose not to redo it as a single take.
- The final re-watch of 1123-1213 s (r14) and the join re-listens after the last rejoin: **skipped by the owner**. That range passed its round-1 watch before the final remix.
- Every open call below (rent coin, counter backing, host on-screen %, bed level before joins, run time) is left as built.
- Disclosure line about Claude/Anthropic: left out of the description.
- Upload pack done: chapter times, `anthropic_captions.srt` (579 cues), fields in `upload_fields.md`. **The owner uploads to YouTube.** Nothing uploaded yet.

Last updated: 4 Dec 2026 (film approved, upload pack ready). Before that: 30 Nov 2026 (Parts 1-3 of the host sketch animatic rebuilt on script v2.3 and the Kai v2.3 voice, awaiting the owner). Earlier: 27 Nov, Parts 1 and 2 approved on the old script.

| Stage | State | Date | File | Notes |
|---|---|---|---|---|
| Topic + title | picked by the owner | 24 Nov | | |
| Sources + facts | done | 24 Nov (F41 + F38 fix 27 Nov) | `SOURCES.md`, `facts.json` (F01–F41), `FACTCHECK.md` | Every claim read on an opened page; 18 claims cut (list in FACTCHECK); blind fact-check round: 27/37 confirmed, 10 flags all resolved, 2 missing setbacks added (`build/review/factcheck_blind.json`) |
| Beats | done | 24 Nov | `BEATS.md` v1 | Motifs: the $83 sticker, the brake, FTX's $500M; neutrality ledger of wins vs setbacks |
| **Script v2.2: 10 explanations added (your note "not explaining enough")** | **approved** (owner, 30 Nov, with v2.3) | 28 Nov | `script.txt` (v2.1 kept as `build/script_v2.1_before_28nov.txt`), notes page `review/script_notes.html`, sources `research_gaps_28nov.md` + facts F42-F51 | Added: what a funding round is, why FTX collapsed, the cloud package deal (Amazon + Google), the $18B jump, what a board is + the trust's purpose, where the lyrics case stands, what "sales pace" means, what replaced the safety promise, how the test breakout happened, the IPO price vs the first trade (+ two light lines). Checks: check_script 118/119 (run time ~16:09 estimated, target 13-15), check_voice, check_repeats, check_thread 0 failed; fact check (no line wrong, 3 softened), line editor applied, confused-viewer read found 9 more gaps (your call). Not done yet: re-voice of the changed lines, rebuild of Parts 1-3. |
| **Script v2.3: 8 more explanations (your note "Only do big ones")** | **approved** (owner, 30 Nov: watched the act sketches, "Looks good") | 28 Nov | `script.txt` (v2.2 kept as `build/script_v2.2_before_bigfix.txt`), notes page `review/script_notes.html` (v2.3), sources `research_gaps2_28nov.md` + facts F52-F56 | Added: how the founders keep control with a small stake, what the court win does and does not do, why the FT and NYT figures for Google differ, who led the $18B round, that most of the FTX round was FTX money, how the Maduro raid relates to the red lines (no report links them; Pentagon review), who the IPO papers went to (the SEC) and how shares relate to slices, what export controls meant and how Fable 5 / Mythos came back. Checks: check_script 124/125 (run time ~17:09 estimated, target 13-15: your call), check_voice, check_repeats, check_thread 0 failed; fact check + line editor applied (court line softened to "strikes down the label"). The 15 small gaps were skipped as you asked. Not done: re-voice of the changed lines, rebuild of Parts 1-3. |
| **Rough act sketches of script v2.3 (new stage, owner 28 Nov)** | **APPROVED by the owner 30 Nov ("Looks good, do the final renders"): script v2.3 approved**; paid re-voice of the 33 changed lines DONE 30 Nov (row "Host voice v2.3") | 30 Nov | `sketch/act1.mp4` (cold open + Act I, 2:25); `sketch/act2.mp4` (Act II, 1:23); `sketch/act3.mp4` (Act III, 2:11); `sketch/act4.mp4` (Act IV, 3:03); `sketch/act5.mp4` (Act V, 3:21); `sketch/act6.mp4` (Act VI + End, 4:57); free voice for the whole script `host/voice_kai_free/` (175 lines, $0; "Two. Trillion." fails the edge check on its written pause: owner accepted it, "keep it as it is"); tool `../kit_b/sketch.py` (how to run: `HANDOFF.md`) | Owner: review the script by watching rough stick sketches of every act, free Kai voice ($0). Script v2.3 is approved only after every act sketch is. Rule: `../PIPELINE_HOST.md` §7 step 2. |
| **Script v2.1, host format, shape 6 "The puzzle"** | **approved** (owner, 26 Nov) | 26 Nov | `script.txt` (v2.0 kept as `build/script_v2.0_final.txt`, v1.2 as `script_v1.2_narrator.txt`), notes page https://claude.ai/artifact/UEsSXMSVepfCJBL6gFC7ug | Rewritten for your note ("facts after facts… it should be this happened, but it caused this, therefore this"): every shot carries one `{aim}` feeling, beats link by but / because / which means, the host reacts after big numbers, and the puzzle answer now says how the brake fits. 64 shots, 2,560 words (~16 min at 160 wpm). See "Script v2.1 checks" below |
| **Script v2.0, host format, shape 6 "The puzzle"** | superseded by v2.1 | 26 Nov | `script.txt` (v1.2 kept as `script_v1.2_narrator.txt`), notes page https://claude.ai/artifact/UEsSXMSVepfCJBL6gFC7ug | 64 shots, 2,511 words (~15.7 min at 160 wpm). Only HOST speaks. New running joke: Doug the snail (planted 0:29, paid off 4×). See "Script v2.0 checks" below. The v1.2 animatic below is now superseded by the host format |
| Script v1.2 (your notes + Crayon Capital extract) | **approved** (owner, 24 Nov) | 24 Nov | `script.txt`, notes page https://claude.ai/artifact/MUfFWfEQgK1KMsAMagQzm9 | 58 shots, 2,431 words (~16.2 min at 150 wpm). check_script 99/99. Reviews: blind fact-check, thread reader, story listener, line editor, lore checker. See "Script checks" |
| **Host sketch animatic, Part 1 of 7 (cold open + Act I "Clue 1 · The Rule")** | **approved** (owner, 27 Nov) | 27 Nov | `host/p1/out/anthropic_p1.mp4` (2:17), page `host/p1/p1.html`, handover `HANDOFF.md` | Reworked from the owner's notes (word cues, acting, emotion sounds, background gags); voice John (ElevenLabs eleven_v4, rich tags) at +16% speed, "A worry" cut; music PixelLab funk take 3 (`bc4-c3`, loop made for later parts). Checks: chk 0 failed, precheck 0 rows, 4/4 designed sound moments pass, −14.3 LUFS; whole film watched. |
| **Host sketch animatic, Part 2 of 7 (Act II "Clue 2 · The Brake")** | **approved** (owner, 27 Nov) | 27 Nov | `host/p2/out/anthropic_p2.mp4` (1:18), page `host/p2/p2.html`, handover `HANDOFF.md` | Five blocks (brake, window, exchange, Google, clue page) built to Part 1's bar, decisions and end states in `host/p2/CONTINUITY.md`. Voice Kai natural (Fish Audio drama-3, +25%; Part 1 stays John until you ask). Your round-2 sound notes applied: office keyboard clicks softened, money bag and pistol quieter. Music `bc4-c3` from its second section. Checks: chk 0 failed, precheck 0 rows, 5/5 designed sound moments pass, −14.1 LUFS; whole film watched. |
| **Host sketch animatic, Part 3 of 7 (Act III "Clue 3 · The Rent")** | **built, awaiting the owner** | 28 Nov | `host/p3/out/anthropic_p3.mp4` (1:40), page `host/p3/p3.html`, handover `HANDOFF.md` | Seven blocks (the launch, the rent, the landlords, the trust, the music lawsuit, the street, the clue page), each by its own helper to Part 2's bar; end states in `host/p3/CONTINUITY.md`. Voice Kai (the Part 3 takes, never re-voiced). Music: funk take 4 (`bc4-c4`), new to you. Checks: chk 0 failed, precheck 0 rows, whisper hears every word, no blank frames; 7 of 8 designed sound moments pass. Your call: the coin dropping into the RENT DUE slot (end of the part) measures a little soft because "computing" runs right up to it; louder coin, or leave it (it is a remix, no re-render). |
| **Host sketch animatic Parts 1-3 rebuilt on script v2.3 + the Kai v2.3 voice** | **built, awaiting the owner** | 30 Nov | `host/p1/out/anthropic_p1.mp4` (2:46), `host/p2/out/anthropic_p2.mp4` (1:39), `host/p3/out/anthropic_p3.mp4` (2:29); end states in each part's `CONTINUITY.md` (AS BUILT v2.3 section first) | Part 1 now on Kai (owner 30 Nov: "Yes, use Kai"). Shots the new lines touch rebuilt, one helper per scene. Every part: chk 0 failed, precheck COVER / CONTACT / ALIVE / LAYOUT 0 rows, sound-only mix before ONE render, watched whole, the watch's faults fixed with `--range` re-renders. Designed sound moments: Part 1 4/4, Part 2 5/5, Part 3 7/8 PASS. Music: Part 1 `bc4-c3-loop1` (its tail after ~2:15 is new to you), Part 2 `bc4-c3` from 44.6 s, Part 3 `bc4-c4`. Each part opens on the previous part's real last frame (seams checked). Part 1 also had a frame-by-frame watch: 16 visible faults fixed (jump cuts, a missing "2020", an FTX pie that read as FTX owning Anthropic, SBF's arm over the amount, tags on hair and frames, things off the frame edge, a too-short quote card); known and not fixed: two office close-ups show a strip of blank paper. Done on your OK (30 Nov): Part 3's trust line re-voiced as "That September" (~1 cent), Part 3 re-drawn from 65 s only (8 min instead of ~15 for the whole part). Your calls: (2) the rent coin at the end of Part 3 is still soft: louder or leave; (3) the counter has no backing and sits over scene art in some views (a speaker, a trustee's hair, dark racks, a gold record's corner): add a paper patch behind it in the kit (all parts) or leave; (4) host on screen: Part 1 34%, Part 2 13%, Part 3 ~20% (aim 25-35%). Nothing committed; ~1 cent spent (the re-voice). |
| **Host sketch animatic, Part 4 of 7 (Act IV "Clue 4 · The Coder") on script v2.3 + Kai v2.3** | **built, awaiting the owner** | 30 Nov | `host/p4/out/anthropic_p4.mp4` (3:35), page `host/p4/p4.html`, end states `host/p4/CONTINUITY.md` (AS BUILT first) | Eleven blocks (estate, leaderboard, authors, $61.5B, Claude Code, the ruling, Reddit, $183B and the settlement, the hacking report, $350B, the clue page), one helper each. Opens on Part 3's real last frame (checked). Voice: the paid Kai v2.3 takes (31 lines, no re-voice); one 0.5 s pause added after the authors' line so the SUED stamp lands in silence. Checks: chk 0 failed, precheck COVER / CONTACT / ALIVE / LAYOUT 0 rows, 10/10 designed sound moments PASS, beds OK, -14.2 LUFS; preview watched whole before ONE final render; final checked at every cut and full size; 6452 frames. Music `bc4-c3-loop2`, new to you. Your calls: host on screen 12% (aim 25-35%); on the clue page the host stands in front of clues 1-3 for ~4 s while pointing at clue 4. Nothing committed; $0 spent. |
| **Host sketch animatic, Part 5 of 7 (Act V "The red lines") on script v2.3 + Kai v2.3** | **built, awaiting the owner** | 1 Dec | `host/p5/out/anthropic_p5.mp4` (4:00, 7198 frames), page `host/p5/p5.html`, end states `host/p5/CONTINUITY.md` (AS BUILT first) | Eleven blocks by one-scene helpers; preview watched whole + fixed, final watched whole + fixed (`--from 77`). 12/12 sound moments PASS, beds OK, -14.15 LUFS, music bc4-c3-loop1 from 50 s (its 1:56 onward unheard by the owner). Pauses added: 1.6 s after "under review.", 0.6 s after "position.", 0.4 s after "sixty-five billion.". Owner calls: the law-book big hit is now the POLICY binder slam after "policy." (the book still lands on "barred"); one contact-check row (Mythos holes 212 s, no visible touch) accepted by the owner as a false alarm, 1 Dec. $0 spent, nothing committed. |
| Host voice, Parts 3-7 (Kai, Fish drama-3, +25%) | recorded and checked (voice only; each part is built in its own chat) | 27 Nov | `host/voice_kai/` (116 lines, `RETAKES.json`), previews `host/voice_audition/fish/kai_parts/p3_kai.mp3` … `p7_kai.mp3` | Part 3: 14 lines, 1:39 · Part 4: 30 lines, 3:29 · Part 5: 29 lines, 3:39 · Part 6: 41 lines, 4:34 · Part 7: 2 lines, 0:08 (voice with the standard gaps, before each part's pauses). Checks: every line heard back by whisper and compared with the script word by word (no added or missing words), first and last words all heard, no echo, levels matched to Parts 1-2. One line retaken ("Claude Code" was heard as one word), one trimmed (the voice spoke its stage direction). Levels matched to Parts 1-2. Cost $0.17 (Fish promo price). |
| **Host voice v2.3, whole script (Kai, Fish drama-3, +25%)** | **done and checked** | 30 Nov | `host/voice_kai_v23/` (175 lines: 33 new takes + 142 earlier takes under their v2.3 ids, `source_of_takes.json`); `check_v23.json` | 33 changed/new lines voiced for **$0.05** (Fish promo price; owner OK'd ~$0.30); credit left $0.64. Checks: word check 0 failed; edges 175/175 0 failed (incl. "Two. Trillion."); every new line transcribed vs the script: only whisper's spellings and invented tails, proven false; levels median -16.4 LUFS, 4 lines nudged. Directions rebuilt from v2.3 (`voice_direction_drama.json`, old copy in `build/`). `host/voice_kai/` left as it was. |
| Free sketch animatic (Kokoro, 1080p30) | superseded by the host format (round 3 fixes, live page only; last render v2) | 25 Nov | `animatic/index.html?play` (v2 mp4 = before these fixes) | 14:49, 351 cuts (each ≥ 1.85 s), $0. See "Sketch animatic" below |
| Paid art (Mage plates) | not started | | | Needs the owner's OK with an exact cost; reuse NVIDIA/Apple plates where places recur |
| Paid voice (Algrow Carter) | not started | | | Last step, owner's OK only |
| Upload pack | **ready** (4 Dec: chapters, captions .srt, disclosure left out); thumbnail **APPROVED** (F9b6) | 27 Nov / 4 Dec | `thumb/options.html` (4 thumbnails, `thumb/thumbs.js` + `shoot.py`), `channel/upload/5_anthropic/upload_fields.md` + `thumb/rockets.html` (owner liked the rocket: 7 rocket versions F1–F7) | Thumbnails drawn in code with kit B, poster look after Historically (one moment, big cropped figure, almost no words), $0; round 2 (27 Nov, owner: overlaps, centring, palette/contrast): grid layouts, new palettes, `LAYOUT()` check (margin, timestamp corner, overlaps) = 0 rows on all four; round 3 (27 Nov, owner: more options + better colours): A–D × 3 colour schemes, new E red lines / F rocket / G rollercoaster / H IPO day, 16 options all 0 rows; none picked. Copy: owner's title + 2 test titles, description, tags; chapter times wait for the final cut; AI-disclosure line is your call; round 4 (27 Nov): rocket variations F2–F7 (night, yellow simple, porthole close-up, coin moon, flat red, sunset), smoother flame, all pass the layout check and read at phone size; awaiting pick; round 5 (27 Nov): owner keeps F1 → price sign out, TO THE MOON! moon in, 11 bills, parachute redrawn in 3 styles (F1 yellow, F8 striped, F9 torn red), `thumb/rocket_moon.html`; awaiting pick; **27 Nov owner picked F9** (torn red parachute) → `channel/upload/5_anthropic/anthropic_thumbnail.png`; still open: chapter times (need final cut), AI-disclosure line; owner asked for moon/label options on F9 → 8 styles F9, F9a–F9g in `thumb/moon_options.html` (exported file is still plain F9 until a pick); **final pick 27 Nov: F9b without sparkles** → exported to `anthropic_thumbnail.png`; owner asked for other parachute colours or another element → F9b1–F9b5 (yellow / orange / hazard torn chutes, anchor, ball and chain) in `thumb/brake_options.html`; exported file stays F9b until a pick; **final pick 27 Nov: F9b5 ball and chain** → exported to `anthropic_thumbnail.png`; owner asked for straight bigger clouds + jealous Sam Altman top-left → new cloud bank on all F1-layout options, Sam versions F9b5a–d in `thumb/sam_options.html` (Sam is not in the video, flagged); exported file is still the old F9b5; take 2: smaller straight clouds; Sam human (normal skin) with his name + NO FAIR! bubble, F9b5b rocket / F9b5c cloud (green Sam dropped); take 3 (owner: no label, must still read as Sam): custom Sam caricature `samHead()` in 4 scenes F9b5e rocket / f paper plane / g big face / h storm cloud; **owner: leave Sam out** → final F9b5 with the straight small clouds re-exported to `anthropic_thumbnail.png`; owner: ball not telling → brake ideas F9b6 lever snaps off / F9b7 brake lights + skid marks / F9b8 Dario drags his feet in `thumb/brake_ideas.html`; exported file still F9b5; **final pick 27 Nov: F9b6 lever snaps off**, BRAKE moved to a white sign beside the stub (owner: no overlap with the tail) → exported to `anthropic_thumbnail.png`; owner edits: scene shifted left, thicker lever with BRAKE on it (sign removed), green stock arrow through TO THE MOON → re-exported; owner edits: shorter arrow, smaller BRAKE on a slimmer lever, bills re-placed (8) with a new spacing check (`PADROWS`, 30 px from every element but the clouds, 0 rows) → re-exported (BRAKE is hard to read at phone size now, flagged); **owner 27 Nov: brake removed, Sam Altman gliding on a paper plane, jealous of Dario** → F9b9 (`samPlane()`, Dario now grinning, no lever/SNAP!), layout + spacing checks 0 rows → exported to `anthropic_thumbnail.png`; **owner then kept F9b6** (Sam version F9b9 stays in `thumbs.js`, not used) → F9b6 re-exported to `anthropic_thumbnail.png` |

## Sketch animatic (24 Nov)
File: `animatic/anthropic_animatic_v2.mp4` (v1 kept in `animatic/build/` for comparison). Built the NVIDIA way (`animatic/BRIEF.md`): Kokoro am_michael voice, word-timed cuts, code-drawn figures on twos
(`../kit/fig.js` + `Heists/kit/flat.js`), reused NVIDIA plates (lab at night, office, boardroom, trading floor, Wall Street, server hall, newsroom), Style D subtitles,
counter top-right, ambience + effects only (no music). 9 angle files by 9 drawing agents, each signed off by me on contact sheets.

**Things that differ from the script header, for your OK:**
- Voice speed 1.27, not 1.0 (your NVIDIA note "narration is a bit slow"; at 1.0 Kokoro read ~124 wpm).
  Measured on the v2 mp4 (faster-whisper): 156 wpm overall; spoken words land a median 0.00 s from the timeline the cuts were built on, 96% within 0.25 s.
- Reading pauses (+68.9 s in all) so each view and quote card can be read; the video is 15:15 instead of ~14:06.
- **Your notes of 25 Nov (timing, layout, Finn), round 3 — not rendered (you said not to); watch it live: `animatic/index.html?play`
  served from the repo root (e.g. http://127.0.0.1:8796/2D/Billion%20Counter/vid4%20(Anthropic)/animatic/index.html?play):**
  - v2 put short breaths inside sentences to stop views flashing by; they sounded like cuts ("The sticker price, [gap] set the night before").
    All removed. Pauses now only at sentence ends: at most 0.5 s added for reading, 0.15 s at a scene change, 0.5 s at a chapter, 1.2 s after a
    quote card; nothing over 0.8 s of added silence except those quote cards. Longest silence in the voice: 1.6 s.
  - Instead, every view now lasts at least 1.85 s (2D rulebook, STAGING.md): a short view starts up to 0.6 s before its words or the next
    cut lands up to 0.9 s after them (79 cuts moved, median 0.3 s); 6 small set-up views that could not fit were folded into their
    neighbours, never one carrying a name tag, quote, date, number or REPORTED (list in `animatic/build/min_view.txt`). Actions tied to a word
    spoken before a moved cut now play just after it opens.
  - Title and act cards: centred on screen and in a box (acts now have a gold-edged box like the title); the stray blank whiteboard under
    ACT I is gone; the ACT V title no longer sits on the ticker.
  - The rule graph's arrow now stays inside the whiteboard. A blind layout review of every frame found ~35 more faults (props and text in
    the subtitle band or under the counter, things cut by the frame edge, a red route line leaving the map, a bodiless arm, clipped words);
    all fixed by the agents who drew them, then checked again.
  - Length 14:49 (was 15:15).
- The counter is hidden during the rewind to 2020 and comes back as "$ ???" when the first round is raised (so it never shows a 2026 value in 2020).
- Quote cards clear after their reading time instead of staying for the whole shot.
- A few supporting tags were added by the drawing agents and kept (e.g. NEW INVESTORS, TOP 10 US COMPANIES, FIRST AMERICAN COMPANY, a FAKE stamp on the hacker's
  visitor badge in the hacking shot). Tell me if any should go.

**Checks:** every cut seen on contact sheets from the finished mp4 (`animatic/build/mp4frames/sheet_*.jpg`) and many at full size; zone check
(`animatic/check_zones.py`): no faces or key text under the counter or subtitles (103 flags left, all scrolling ticker words or background usernames).
Rules checked on the sheets: narrator only, mouths closed; SBF only as a faceless silhouette; Venezuela/Iran plain maps with REPORTED; no logos; calm faces in
serious shots; every tag in the descs shown; nothing says "today". Sound: -14.6 LUFS, true peak -1.9 dB. Fixed after the first full render: the Act V title sat on
the ticker words, and price boards flipped through letters ("97.MA") before landing.

**Kit suggestions (not applied; kit is shared):** `cheque()` needs a payee param; `faceless()` has no arms; `plBg` overrides an outside blur; the newsroom plate's TV
rectangles don't match `NEWS.tv`; `BOARD.chairs` are off the plate's chairs; the cheer pose forces an open mouth; `dial` label size is fixed; `tradeBoard` always shows
ANT (also in 2023 views); `c.w()` finds the first use of a word in the shot; no server-hum sound in the pack.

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
0 gems, $0. Research, fact-checks and reviews by subagents only (no paid tools). No voice, no images. Sketch animatic: $0 (Kokoro, code-drawn, reused plates). Nothing committed (waits for your OK on the animatic).

## Script v2.1 checks (26 Nov, feel and cause)
**After approval (26 Nov):** another session flagged that check_repeats and check_thread still printed 22 FAIL lines, which I had waved through as v2.0's "accepted" kinds. They are now fixed in the script, not waved: every checker shows 0 failed. Spoken changes: "it sells the stake for more than two and a half times what FTX paid" (was one point three billion dollars), "In May, a giant new round values Anthropic at nine hundred sixty-five billion", clue five "By May, it has more than doubled", "nearly a billion shares… over eighty-one billion", "On November 24th, the stock dips under its debut price", "And FTX's five hundred million? Sold in 2024.", and "dollars" dropped after four amounts. All are still true to facts.json (F08, F30, F32, F36).

New rule H8 (in `PIPELINE_HOST.md` §4 and `CHANNEL.md`): every shot aims at one feeling, and beats link by cause, never "and then" or "so". Checks now run straight on `script.txt` (the kit session taught the checkers to read HOST lines).

| Check | Result | Flags left, and why |
|---|---|---|
| `kit_b/check_host.py` H0–H8 | 25/25, 0 warnings | host on screen 30%, longest stretch 36 s, longest single-emotion run 16 s, every phrase spoken in its shot, Doug paid off 4×, 10 serious shots played straight, 11 sourced counter moves, H7 shape/opening/ending differ from vid1–3. No pose warnings |
| `check_script` | 107/107 | |
| `check_voice` | 8/8 | |
| `check_repeats` | 3/3, 0 failed | (fixed after approval, 26 Nov: number echoes reworded) |
| `check_thread` | 49/49, 0 failed | (fixed after approval: name aliases moved from # CAST to # NAMES, two quote-card attributions reworded) |
| H8 (now in check_host.py, added by the kit session at your request) | pass | 64/64 shots carry an `{aim}`; no feeling runs more than 3 shots; no "so" or "and then". Its first run warned of 7 stretches of 3+ fact-only lines; the real ones (the Pentagon stretch above all) now open on a link or a question ("But now the Pentagon wants…", "Why? It comes down to…", "But the fight doesn't stay at the Pentagon", "Still, by the closing bell…", "Who steers the company, though?", "Remember that brake?"). 0 warnings left |
| story listener (Opus) | 25 weak lines, applied | numbers with no reaction, a puzzle answer that shrugged, "Claude goes public" sounding like the IPO, résumé-style intros. Kept its 5 best lines |
| thread reader (Opus) | 7 list stretches, linked | hack report, Microsoft/Nvidia, Pentagon deadline, Coxon tied back to the race the brake avoided; answer now says the brake may have cost billions, but the investors kept coming |
| line editor (Opus) | 55 lines, applied or merged | plain spoken English, US spelling ("math"), clear "it"s |
| lore checker (Sonnet) + re-check of the 75 changed lines | 2 wrong + 3 invented in the first pass, all fixed; re-check found 12 more wording slips, all fixed | lyrics now "almost identical"; the Microsoft line no longer says it caused his worry; sales are a "sales pace"; Claude Code "runs at over half a billion"; Palantir line gives Anthropic's own reply; one named broker, not "analysts"; the founders' 50.1% is "through a company of their own" |

**Settled 27 Nov late (owner decisions, voice chat):**
- F38 corrected: the TechCrunch pitch-deck story ran 6 Apr 2023 (source row TC-DECK). The script's "that spring" stands.
- The answer's verdict stays as written (owner).
- Sign-off: "Keep counting. See you next time." (end_signoff, `@act "Keep counting"`).
- Judge Lin's August ruling, read on CNBC (27 Aug, stamped 9:51 PM EDT) and Fortune/AP (28 Aug): ruled Thursday night 27 Aug 2026 (US time; 28 Aug in Europe), 59 pages. New line after "round one" (a5_court_3, F41): "The Pentagon argues Anthropic's criticism makes it untrustworthy. In August, Judge Lin rules the label was illegal retaliation." Line editor, meaning reader and lore checker all reviewed it; check_host / check_voice / check_repeats / check_thread / check_script: 0 failed except H4 (below).
- Final voice: Kai (Fish drama-3) for Parts 3-7, recorded and checked 27 Nov, $0.17 (row above; details in HANDOFF.md).
- Still open: check_host **H4** (running gag) fails since Doug was cut (owner to decide: skip H4 for vid4, or plant a background running gag); the title card wording.

## Script v2.0 checks (26 Nov, host format)
Checks run on `build/script_checkcopy.txt`, a copy with HOST read as NARRATOR, because the checkers only read NARRATOR lines. Outputs are in `build/*_check.txt`; reviews are in `build/review/v2/`.

| Check | Result | Flags left, and why |
|---|---|---|
| `check_script` | 107/107 | S9 warns that the title shot mentions 2020; it is tagged F02 |
| `check_voice` | 8/8 | the host's "I" lines are tagged `{i_ok}` (the owner allowed I/we on 25 Nov) |
| `check_repeats` | R1/R2 only | every flag left is a spoken number or date ("billion", "dollars", "five", "February th"), as in v1.2 |
| `check_thread` | T3, T4 only | T3: two quote cards open on a capital ("These…", "Statement…"). T4: the alias quirk ("Dario Amodei", "Dario", "Amodei"). Months and multi-word names are now declared in `# NAMES` |
| H1–H7 (by hand, scratch helper) | pass | H1: host on screen 28.9%, longest run 33 s. H2: longest run of one emotion 18.9 s; every chapter uses 4 or more emotions. H3: every @act/@mark/@counter/@gag/@host phrase is spoken in its shot. H4: Doug is planted at 0:29 and paid off at 2:40, 6:52, 10:11 and 14:10. H5: 10 serious shots, all sympathetic, deadpan or thinking, with no host on screen. H6: all 11 counter moves carry a fact and a visible reaction. H7: see below |
| lore checker (Sonnet, ~118 claims) | 0 wrong; 8 overstated or slanted lines, all fixed | "The reason is…" causal link, "programmers pay", "nothing but a worry", clue 2 "not the investors", "biggest backer", "first big lawsuit", "most analysts", and "too dangerous" changed to Anthropic's own "too powerful to release" |
| line editor (read aloud) | 29 lines flagged, all applied | two adjusted: "just before noon" (not "ten to twelve") and "the two uses Anthropic rules out" |
| Crayon 6-word overlap | 0 shared 6-word runs with all 8 transcripts | |

**H7 (differ from vid1–3):**
- **Shape:** vid1–3 are all shape 1; this is shape 6.
- **Opening:** vid1–3 all open on a stakes number ("The number in the corner…"); this opens on a paradox (the brake, then the record).
- **Ending:** vid1–3 all end back at the opening image plus a comment question. The puzzle's answer returns to the brake image by definition, so the ending type here is the host's verdict on the puzzle plus a comment question. That verdict is about the clues, never about the company. **Owner to confirm that this counts as different.**
- **Running gag:** Doug the snail is new.
- **Crayon Capital:** no childhood scenes; no future valuation in the opening (the IPO figures come only in Act VI); the comment question is closed ("which clue mattered most?"), not open.

**Open for the owner:**
- ~~the sign-off wording~~ (27 Nov: "Keep counting. See you next time.");
- the title (the card still says "The Entire History of Anthropic"; "Told by Its Price Tag" may no longer fit the puzzle);
- "fastest-growing" is not in facts.json, so the paradox uses the sourced IPO record instead;
- ~~the 28 Aug 2026 retaliation ruling~~ (27 Nov: sourced as F41 and added as a5_court_3).
