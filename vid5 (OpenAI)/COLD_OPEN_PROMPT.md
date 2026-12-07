# Prompt: rework the vid5 cold open (paste into a fresh chat in `2D/Billion Counter`)

Billion Counter vid5 (OpenAI): rework the COLD OPEN of the script. Owner (7 Dec): "I am thinking of changing the script a bit
especially the cold open", and "make the screen/scenes sometimes simpler because there are too many elements".

Repo: `2D/Billion Counter` (its own git repo; from `Animation/` use `git -C "2D/Billion Counter" …`).
Read first, nothing else until you need it:
- `vid5 (OpenAI)/HANDOFF.md`: the top sections, especially "Simpler screens: the two counters show ONLY ON THEIR BEATS" and
  "Labels / cues restyle: PICKED B bold + punch".
- `vid5 (OpenAI)/script.txt`: the header (lines 1-25: format, ledger, burn meter, persona, rules) and `# CHAPTER: Cold open`
  (4 shots: open_enter, open_wednesday, open_stakes, open_meter), plus the first shot of `# CHAPTER: 1 · The Promise` (the hand-off).
- `vid5 (OpenAI)/BEATS.md` (the approved beats; the cold open's beat and the burn-meter gag rule) and `vid5 (OpenAI)/facts.json`
  (every figure and quote must come from it, word for word).
- `PIPELINE_HOST.md` §3 (script format) and `SCRIPT_FORMULA.md` (hook rules), `_shared/rules-2d/STAGING.md` § "Pace: the
  narration leads".

What is decided (don't reopen):
- The ledger (top right) and the burn meter (bottom left) stay in the video but show ONLY on their beats: the ledger on its
  @counter moves, the meter on its @gag beats. Every other shot is the scene and the host only.
- Labels and cues use the new bold + punch style (`kit_b/labels.js`): short tags, 1-3 words for cues.
- The host's persona, voice and sign-off are unchanged; the opening stays an everyday object (the Enter key) unless you
  propose otherwise with a reason.

The job:
1. Diagnose the current cold open in a few lines: what hooks, what drags, what is crowded on screen, how long it runs
   (`_shared/toolkit/check_script.py` estimate +11%, see the header).
2. Write 2-3 alternative cold opens, each about the same length (~45-60 s) or shorter, each with a different hook. For each:
   the full script block in the script's format (shots, @host / @act / @cut / @mark / @gag lines, {fact} tags, HOST lines),
   one line on the hook, and a stills-level description of each shot showing the screen is simpler (what is on screen, what is not).
3. The burn meter is planted in the cold open and paid 5 times later (ch 2 sticky note, ch 4 Stargate podium, ch 5 eight
   days, end bill). Each option says whether it keeps the plant, changes it (e.g. the $1,427-a-second figure shown another way)
   or drops the gag, and lists exactly which later lines must change as a result. Never break a later pay-off silently.
4. Keep every rule in the script header: only facts from facts.json, labels said aloud (reported / our maths), no words put in a
   real person's mouth, the host never names the meter or the ledger, the narration leads the pace.
5. Show the owner the options and WAIT for a pick. Do not edit script.txt before the pick.
6. After the pick: edit script.txt (cold open + any later lines the option names), run `check_script.py`, update BEATS.md and
   HANDOFF.md. Re-voicing uses Fish `drama-3` (paid): give the cost and ASK before any voice request. No renders without asking.

Rules: never cut corners or skip steps silently; ask before anything that costs money; commit only when asked; list files by name
(never `git add -A`); no media in git. Other chats have uncommitted files here (`kit_b/sketch.js`, `kit_b/sketch.py`, vid5 overnight
work): don't touch or commit them. Hand off at about 150K tokens with an updated HANDOFF.md.
