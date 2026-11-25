# Billion Counter: what differs from the 2D base — DRAFT

Base rules: `_shared/rules-2d/`. This file holds only Billion Counter's own choices; where it is more specific, it wins.
**Look and devices: the approved style-B look test wins** (`channel/look_test_b/out/look_test_b.mp4`, code in `channel/look_test_b/`
and `channel/look_v2/`; owner approved 25 Nov). The base wins on craft. NVIDIA (vid1) stays the reference for counter rhythm and
effect density only. Detail and history: `FORMAT.md` (format, counter, thumbnail), `SCRIPT_FORMULA.md` (script shape),
`channel/look_v2/HOST_PROPOSAL.md` (host format, acting kit, open choices), `vid1 (NVIDIA)/animatic/BRIEF.md` (the old worked brief).

## Format and story
- "The ENTIRE History of X": one company or founder, from the start to today. 14–16 min at ~150 wpm, no ad read in the story. (19 Nov)
- **The value counter is the spine:** it sits top-right for the whole video and jumps only at sourced turning points; every act ends on a counter move. (19 Nov)
- **Host-led explainer** (owner, 25 Nov): the guy from the channel avatar presents every video in a human, chatty voice ("Hey guys!"). He may say "I" and "we". Pace and asides like Hey Historically's China video (`channel/look_v2/HOST_PROPOSAL.md` §2–4).
- **The host comes and goes** (owner, 25 Nov): story shots can fill the frame without him; he returns for hellos, asides, reactions and chapter breaks.
- **Real people never speak:** only the host talks. Story people: no worded bubbles, mouths never talk (smile, flat, or "o" for surprise only). Turning points are acted out in silence. (19 Nov; host exception 25 Nov)
- **"Today" is allowed** in the host's own talk ("Today we'll go through…"), owner 25 Nov. Story events are still told with their dates, never "five days ago", because the upload date is unknown.
- **The host may react to the counter** (owner, 25 Nov): look up at it, do a double-take, write the new value in, wince when it drops. Narration still never explains it with metaphors (24 Nov rule); it moves only at sourced points.
- **Final host voice: decided later** (owner, 25 Nov); production stays on Kokoro.
- **Script format + pipeline: `PIPELINE_HOST.md`** (owner decisions 26 Nov): places drawn in code like the look test, AI images only if Claude asks first with prompt + gem cost; length stays 14–16 min; the host's sign-off is said only at the very end; vid4 (Anthropic) is redone in the host format as shape 6, The puzzle. Every episode picks one of the 10 measured story shapes (PIPELINE_HOST.md §11) and differs from the last 3 in shape, opening and ending.
- A running motif planted in Act I returns at the crash and the fall; the fall is told straight, with no gags. (19 Nov)

## Look
- **Style B · Marker Sketchbook** (owner, 25 Nov; replaces the 19 Nov flat-vector look): felt-tip markers on a cream sketchbook page (paper `#FBF4E6`, dot grid, spiral binding on top). A fine-liner outline (`#2B2B2B`) that redraws slightly every other frame; marker fills with streaks that slip past the line; hand-lettered tags in Marker Felt. Palette: coral `#F26B5B`, marigold `#F7B32B`, teal `#2E8B8B`, lavender `#9B8BC4`, mint `#8FD1B0`.
- **The host:** the avatar guy, slim ("less buffy", 25 Nov). He has a round head left the colour of the paper, dot eyes, brow lines and a smirk, a charcoal suit with a marigold tie, and dark mitten hands. He has 12 expressions (smirk, grin, excited, shocked, deadpan, cringe, confused, thinking, fed up, laughing, sympathetic, whisper), each with its own pose. His mouth follows the voice. Code: `channel/look_v2/host.js` (`hostParts`, `EXPR`, `POSE`) painted by `paintFig(..., 'marker')` in `host_styles.js`.
- **The story people are built like the host** (owner, 25 Nov): same round head, dot eyes, simple body. Skin tone, hair, clothes and build (slim, wide, petite) tell them apart, and they use his expressions. People under allegations get a scribbled, faceless head. Code: `hostParts` options plus `castPal`; examples in `CAST` / `CASTDEF` (`host_scenes.js`).
- **Devices:** marks write themselves on as they are named (numbers, circles, loops, counts over heads); the page turn is the change-of-place and chapter device; the host leans in from the frame edge for punchlines.
- Characters and line boil on twos (15 fps); camera, pops and write-ons smooth. Founders are recognisable by era, now through hair, clothes and props on the shared build (`FORMAT.md`).

## Voice and text
- **Host voice:** production uses Kokoro `am_puck` at 1.05 (look test, 25 Nov). The final host voice is still to be picked: it costs money, so the price is shown before anything is bought. It is made only as the last step (owner, 24 Nov). The old narrator voice was Algrow Stealth 2.0 Carter (21 Nov).
- **Subtitles are burned in:** Style D (bold outline, no box, Avenir Next Heavy 36 px at 720p = 54 px at 1080p, max 42 characters, hard sentence breaks, numerals for every number). This channel opts in; the base has none. (owner, 24 Nov)
- Overlay safe zones at 1080p: counter x > 1440, y < 188; subtitles y > 945. (NVIDIA brief, scaled)
- **The counter is written in marker** in its corner: each new value goes under the old one, which is struck through in coral (look test, 25 Nov).

## Sound
- No music: ambience beds and effects only (base rule, owner 24 Nov).
- Effect density is matched against NVIDIA (481 effects in 11:58). Style B's own sounds: marker squeaks on every write-on, pops on tags, a paper flip on page turns, typing on visible typing.

## Thumbnail
- Then → now split frame, a yellow "$0 → $X TRILLION" bar in Anton, faces clear of text, readable at 336x189. (19 Nov)

## Catching up with the base
- NVIDIA and Buffett finals are 1280x720 at 24 fps; both are re-rendered at 1920x1080, 30 fps before upload (owner, 24 Nov). The overlay safe zones above scale by 1.5 at 1080p.
- The base's strict pace (a new angle every 3–4 s, nothing still over 1 s) applies to new episodes.
