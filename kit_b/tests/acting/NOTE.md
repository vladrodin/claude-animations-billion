# acting.js test (26-27 Nov 2026)
Owner notes on vid4 Part 1 (26 Nov): 1 "remove the subtitles, use word cues", 6 "still vibe: people need emotion, gestures, reactions,
interaction; something happening all the time", 7 "more sound effects". 27 Nov owner add-ons: human emotion sounds (a small grumble
when angry...), and fun with the environment (colleagues goofing off in office hours, a cat at home). Rules: PIPELINE_HOST §6c.
This page shows every tool in `kit_b/acting.js` in a 21.8 s stand-in office story (no voice, no subtitles), each beat a cause -> effect:
- A (0-5.6) an investor hands over a cheque, "$124M" slaps in, the founder gasps; the gasp wakes the engineer asleep at her desk (zzz,
  snore), who types in a panic; the co-founder grabs the founder's arm and giggles.
- B (5.6-9.8) whiteboard checklist ticks in: MONEY, TEAM, PRICE "?", "$ ???" circled.
- C (9.8-13.4) "ALL SLICES?": the founder scratches his head ("hmm"), she pokes him, he nods ("mm-hmm"), then points up "!".
- E (13.4-17.4) the founders sign the contract on her clipboard and cheer ("SIGNED"). Behind them, small and quieter (owner 27 Nov:
  the fun stays in the background, for whoever wants to watch it), the engineer throws a paper plane at the intern; it bonks his cap,
  he turns and grumbles, she chuckles nervously and types.
- D (17.4-21.8) the walk-out: three carry boxes out ("QUIT"); the engineer keeps typing; the founder looks back and sighs.
- Render: `render.py tests/acting/acting.html`; mix: `mix.py tests/acting --name acting_test --gain 5` (no voice, so it is
  mastered at vid4 Part 1's own gain, +5 dB, to sound as the effects will sit under the voice; it plays quiet on its own).
- `precheck.py tests/acting/acting.html`: CHECK_ALIVE 0 rows (no gap over 1.8 s), beds OK.
- Output: `out/acting_test.mp4`. Status: awaiting the owner's look before the tools go into Part 1.
