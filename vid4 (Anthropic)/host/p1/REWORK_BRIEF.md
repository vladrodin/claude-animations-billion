# Part 1 rework brief (27 Nov 2026): read this whole file, then only the files it names

Owner said "Yes, rework Part 1" (27 Nov) after approving the acting test `kit_b/tests/acting/out/acting_test.mp4`.
Branch `fix/2d-step2-cleanup`: never switch branches, stash, reset or commit. Spend nothing (no PixelLab, no paid voice, no downloads).
Paths below are from `Animation/2D/Billion Counter/`. Run tools from `Animation/` with `.venv/bin/python`.

## What the owner asked (notes on Part 1, 26-27 Nov)
1. **No subtitles.** Word cues instead: 1-3 words that slap/pop/write onto the scene ON the word that says them (`cue`), numbers as
   numerals ("$124M"), Crayon-style checklists (`checklist`, `tick`, `cross`). Never a sentence on screen. The host page already has
   doodles + words: keep them, they are cues.
6. **"Still vibe": people must act.** Something visible about every second, written as cause -> effect (he slides the cheque, her
   eyebrows go up, she grabs his arm). Reactions with anticipation -> snap -> settle (`perform`/`actFig`, `REACT`), hands that land ON
   what they touch (`reachPose`), props passed hand to hand (`handOver`), people turning to look (`turnAt`), background business
   (`busy`). Line boil and camera pushes do NOT count as life.
7. **More sound effects** on every visible action, and no sound without one (`PROP_SND`, `reactEvents`, `busyEvents`, `cueEvents`).
   **Emotion sounds** (owner 27 Nov): wordless gasp/giggle/sigh/hmm/hmph/grumble for anyone, real people included, NEVER a word
   (`voxEvents`, `voxGain` -24). One per reaction, in the narration's gaps where possible, never on its key word.
   **Background gags** (owner 27 Nov: "it can be something happening in the background that the user can choose to see"): small,
   behind/beside the story people, inside a shot whose story beat holds the eye; never framed, pushed to or cut to; no word cue on it;
   its sounds ~8 dB under the story's. Only in light shots, never a serious beat, never at a real person's misfortune or a victim's.
   Friendly goofing (a paper plane landing in a mug, a colleague asleep with zzz, a chair spin), not humiliation. Set up and paid off
   in the shot.
- Owner also: the narration pause before the padlock click (open_paradox_2) and before the money-bag drop (a1_dario_5) is there so
  those sounds land IN the gap: time the action so its sound is in the gap.

The rules for all of this: `PIPELINE_HOST.md` §6c (read it). The tools: `kit_b/acting.js` (read its header comments) and the worked
example `kit_b/tests/acting/acting_test.js` (shots A-E show every tool, including a clipboard carried from shot to shot and a
background paper plane). Read the example before writing anything.

## What must not change
- Timing: `timeline.js` is generated (`host/build_timeline.py p1` from `part.json` + the voice). Views stay where they are.
- The decisions in `host/p1/CONTINUITY.md` (host only on his pages or OUTSIDE a wide, real people never talk, SBF faceless, no logos,
  no music, places without wandering extras; positions at the block seams).
- Shared kit files (`kit_b/*.js` except acting.js) are NOT edited by block helpers. If you need a kit change, write it in your
  hand-back and keep a block-local version in your block file instead. `acting.js` additions also go to the hand-back, not the file.
- Look test guard after any kit change: `.venv/bin/python _shared/toolkit/frame_hash.py check "2D/Billion Counter/channel/look_test_b/lt.html" look_test_b`
  must say "318 frames: 0 differ | events same".

## Files
- `vid4 (Anthropic)/host/p1/p1.html` loads kit + `voice/talk.js`, `timeline.js`, `p1.js` (shared: cast, props, frame, checks,
  events assembler) and one file per block (after the foundation step): `p1_open.js` (page_wide .. lab_peek), `p1_lab.js`
  (turn:lab_desk .. trust_card), `p1_office.js` (slide:office_in .. times), `p1_exchange.js` (slide:exchange_wide .. still_q),
  `p1_clue.js` (turn:clue_page .. clue_host). A block helper edits ONLY its own block file.
- `host/p1/CONTINUITY.md`: read before, write your block's real end state after.
- `script.txt` (episode folder): the narration with its `{aim}`, `@cut`, `@act`, `@mark` lines for your block's shots.

## How to check (all of it, every time)
- `node chk.js` (from host/p1): 0 failed (views >= 1.85 s, framing, 40% active, 5 framings).
- `.venv/bin/python "2D/Billion Counter/kit_b/precheck.py" "2D/Billion Counter/vid4 (Anthropic)/host/p1/p1.html" --checks-only`:
  every CHECK_* 0 rows (COVER, CONTACT, LINES if still defined, ALIVE: no gap over 1.8 s between heard actions inside a view; a
  deliberate hold goes in the page's `quiet` list with its reason).
- Stills of YOUR block only: `render.py p1.html --stills t1 t2 ... --out <your scratch dir>` (pick ~3 per view), then look with
  `look.py sheet` (layout/staging, up to 6 per picture) and `look.py crop` at full size for every hand-on-prop, grip, contact,
  overlap or pixel doubt. Never open raw frames one by one; never judge pixel detail from a sheet. Don't reopen unchanged images.
- Do NOT run a full render or mix: the main chat does one render at the end.
- Sweep every view for: hands that float off what they hold, props that pop in or vanish across a cut (carry them in), people
  cut by the frame edge, people overlapping heads, cues over faces or over the counter (top right), a gag that steals focus.

## Hand back (short: 10-20 lines)
What each view now shows (one line each), the checks' output lines, anything you could not do and why, kit/acting.js changes you
want, and your block's end state (also written into CONTINUITY.md). If your own context passes ~150K before you finish, stop,
write a note in `host/p1/notes_<block>.md` (done / left / files) and hand back.
