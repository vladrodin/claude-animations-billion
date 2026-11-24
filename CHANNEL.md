# Billion Counter: what differs from the 2D base — DRAFT

Base rules: `_shared/rules-2d/`. This file holds only Billion Counter's own choices; where it is more specific, it wins. Against
NVIDIA, the base wins on craft and NVIDIA wins on look and devices.
Detail and history stay in `FORMAT.md` (format, counter, thumbnail), `SCRIPT_FORMULA.md` (script shape) and
`vid1 (NVIDIA)/animatic/BRIEF.md` (the worked brief). Reference episode: **vid1 (NVIDIA)**.

## Format and story
- "The ENTIRE History of X": one company or founder, from the start to today. 14–16 min at ~150 wpm, no ad read in the story. (19 Nov)
- **The value counter is the spine:** it sits top-right for the whole video and jumps only at sourced turning points; every act ends on a counter move. (19 Nov)
- **Narrator only. Real people never speak:** no worded bubbles, mouths never talk (smile, flat, or "o" for surprise only). Turning points are acted out in silence. (19 Nov)
- A running motif planted in Act I returns at the crash and the fall; the fall is told straight, with no gags. (19 Nov)

## Look
- Flatter-vector Mage plates (thin outlines, one shadow tone, lamp glows); cream round heads for everyone, dot eyes, coloured tops, stick limbs, mitten hands. (owner, 19 Nov, `_archive/denny-test/STYLE.md`)
- **Characters: code-drawn** with `fig.js` on the `flat.js` kit (method a), moving on twos. (21 Nov; channel pick, 24 Nov)
- Founders are recognisable by era: written in `FORMAT.md` (Jensen, Buffett) and extended for each new founder.

## Voice and text
- Final voice: Algrow Stealth 2.0 **Carter**, speaking rate 1.05, one continuous read split on silences (`split_read.py`). (21 Nov) Made only as the last step; production uses Kokoro. (owner, 24 Nov)
- **Subtitles are burned in:** Style D (bold outline, no box, Avenir Next Heavy 36 px, max 42 characters, hard sentence breaks, numerals for every number). This channel opts in; the base has none. (owner, 24 Nov)
- Overlay safe zones: counter x > 960, y < 125; subtitles y > 630 (on the 1280x720 layout). (NVIDIA brief)

## Sound
- No music: ambience beds and effects only (base rule, owner 24 Nov).
- Effect density is matched against NVIDIA (481 effects in 11:58).

## Thumbnail
- Then → now split frame, a yellow "$0 → $X TRILLION" bar in Anton, faces clear of text, readable at 336x189. (19 Nov)

## Catching up with the base
- NVIDIA and Buffett finals are 1280x720 at 24 fps; both are re-rendered at 1920x1080, 30 fps before upload (owner, 24 Nov). The overlay safe zones above scale by 1.5 at 1080p.
- The base's strict pace (a new angle every 3–4 s, nothing still over 1 s) applies to new episodes.
