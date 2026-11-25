# Billion Counter: a look of its own (proposal, 25 Nov 2026)

Why: the owner's coach (25 Nov) said the videos look templated and not "quality": every video starts the same way, the rising
arrow always points to the top right, and YouTube is going after templated videos. This file holds what makes the current
look templated, three original directions, and the open rules every direction shares. Nothing here is approved yet.
Mock-up stills ($0, all code): `out/mock_d<1-3>_<chibi|cartoon|normal>.png` (`render_mockups.py`, `mockups.html`, rig in `rig.js`).
Round 1 stills: `out/mock_v1_d*.png`.

## Owner notes, round 1 (25 Nov) and what changed
- "The palettes are very limiting, it has to bring warmth to the eyes" → every direction is now full-colour and warm:
  D1 is a hand-tinted engraving (apricot wall, honey floor, sage money, brick jacket) instead of one green ink; D2 prints in
  five warm inks (tomato, marigold, teal, plum, peach) instead of two; D3 became **Golden Hour** (warm late sun, colour
  characters with a soft shadow side and a warm rim) instead of dark silhouettes.
- "Characters have to be different model type: chibi, normal, cartoon" → one shared rig (`rig.js`) with three body types,
  each painted by every direction: **chibi** (2.6 heads, big round head, big shiny eyes, blush), **cartoon** (4 heads,
  egg head, white oval eyes, round nose, big hands), **normal** (6 heads, proportioned, small eyes, brows, nose line).
  The owner picks a direction and a body type.
- Body-type note: chibi is what Heist Anatomy (flat chibi) and Kratos (hero chibi) already use, and what Crayon Capital and
  Paper Billions use for real people. Cartoon or normal keeps Billion Counter more distinct; chibi is still offered.


Channel rules that stay whatever the look: narrator only, real people never talk; people under allegations are faceless
silhouettes; no logos, strict neutrality; burned-in Style D subtitles; a value counter in a corner (how it looks may change).

## 1. What makes it feel templated (seen on frames from NVIDIA, Buffett and the Anthropic animatic)
1. **The same cold open three times.** Date card top left ("OCTOBER 2026", "OMAHA, 2026", "NOVEMBER 19, 2026") → the
   peak value shown huge → a yellow arrow sweeping up-right into the counter → nearly the same sentence ("…on the screen is
   the value of one company", NVIDIA and Buffett) → "and the man who built it…" → rewind to a humble place (diner booth,
   grocery store). Anthropic's open is built from the same parts (date card, ticker board, clock, calendar page).
2. **Up and to the right everywhere.** The yellow arrow to the counter, a green line climbing a chalkboard (Buffett),
   "CRASH / RISE" curve cards (NVIDIA), and both thumbnails put a green line climbing to the top right behind the founder.
3. **One counter, unchanged.** The same dark rounded pill with white digits, same label shape, same corner, in every frame
   of every episode.
4. **Borrowed infographic grammar.** Dark rounded UI cards with icons and red X's, white number cards, calendar-page icons,
   flip boards. Finn's prompt literally asks for "the style of the big flat-vector infographic channels": the most crowded
   look on YouTube.
5. **Everyone is the same cream round head with dot eyes.** Jensen, Buffett and a finance chief differ only by hair. The
   same doodle figure is used by many channels.
6. **Two art styles in one frame.** Painterly, semi-real AI plates (Omaha house, grocery, diner) under flat stick figures:
   it reads as a stock backdrop with clip-art on top.
7. **The same sets in every episode.** Buffett reuses 13 NVIDIA plates; Anthropic reuses NVIDIA's lab, office, boardroom,
   trading floor, Wall Street, server hall and newsroom. A viewer who watches two episodes sees the same boardroom.
8. **The same frame layout.** Date card top left, counter top right, subtitle bottom, figure in the middle, pill tags.
9. **The same packaging.** "The ENTIRE History of X" + then→now thumbnail with a green line: CEOzoned's format and close
   to every rival's (Crayon Capital, Paper Billions, CEOzoned boards in `_research/`).

## 2. Open rules for every direction (the non-art fixes)
- **A bank of cold opens; no two episodes in a row use the same type.** (a) object first: one small object that matters,
  before we know whose story it is; (b) in the middle of the worst day; (c) an ordinary person's ordinary task that turns
  out to be the start; (d) the person who said no; (e) the value as a physical thing in a real place, with no number yet;
  (f) silence and one sound. **Banned in the first 10 s:** date card + peak value + arrow + "the value of one company".
- **No arrows pointing up-right, no rising line charts, no curve cards.** A value is always a physical thing in the world
  (each direction has its own), and it can shrink, burn, go dark or be marked down as easily as it grows.
- **Each episode gets its own colour**, so two episodes side by side don't look the same (each direction says how).
- **New places per episode.** A place is reused only when the story goes back to that same real place.
- **The thumbnail needs the same rethink** (the green climbing line is the same template): a follow-up after the look is picked.

## 3. Three directions
Checked against: the rivals on file (CEOzoned, Crayon Capital, Paper Billions), Finn's flat-vector reference look, and the
owner's own channels (Heist Anatomy flat chibi, Kratos hero chibi, Pixel). Not checked with a fresh YouTube search.

### D1 · Legal Tender: a hand-tinted engraving, like an old stock certificate
- **Language:** warm umber ink line work over soft tints; tone from line width and spacing (engraving), cross-hatched
  clothes, a gold-and-rose guilloché border, corner rosettes. Warm, calm, made of money itself.
- **Palette:** paper `#F6EBD2`, umber ink `#3B2416`, apricot wall `#EFCBA2`, honey floor `#D9A465`, sage money `#A8C08A`,
  walnut `#A9623B`, brass `#C8962E`, serial red `#B5382A`; people in brick `#C8573A`, navy `#4C5C86`, skin `#F2C29B`.
  **Per episode:** a different main tint (like different currencies), so each company has its own colour.
- **Type:** EB Garamond small caps, letter-spaced (engraved lettering); Style D subtitles on top.
- **People:** any of the three body types, engraved: ink outline, tinted skin, hatched clothes and hair, hatching on the
  far side of the face. Real people are known by era hair, glasses and clothes, and are introduced in an oval portrait window with their name in
  engraved capitals. **Under allegations:** solid ink, no features, no hatching ("unengraved").
- **Counter:** the note's denomination cartouche, top right. A new value is re-engraved: the lines draw in and a red serial
  number stamps beside it.
- **Instead of arrows:** stacks of engraved notes measured against people and buildings (they grow, topple, burn, get
  punched "CANCELLED"); a balance scale that tips.
- **Tags:** red serial-number cartouches ("№ 1993 · DAY ONE"). **Chapter break:** the frame closes into the oval portrait
  window and opens on the next era.
- **Cold open idea:** an extreme close-up of engraved lines; the camera pulls out to show the corner of a note, and the
  note's portrait window holds the place where it all started; the camera flies through it.
- **Made with:** code only ($0). **Risk:** fine lines can shimmer after YouTube compression; keep line gaps ≥ 4 px and test
  the 10 s shot as an uploaded file.

### D2 · Overprint: the story is a five-ink riso print
- **Language:** a riso print on cream paper in five warm inks, halftone dots for every tone, new colours where the inks
  cross, each plate a few pixels out of register (they shift on twos, so the frame is never dead). Big areas use one ink
  only, so the dots never ripple.
- **Palette:** paper `#F8EDD8`, tomato `#F2542D`, marigold `#FFB000`, teal `#00838A`, plum `#6B2D5C`, peach `#FFAF86`.
  **Per episode:** one ink is swapped (for example teal → cornflower), so each episode has its own colour.
- **Type:** Anton condensed, like price-gun and shop labels (final font: an open-licence condensed face).
- **People:** any of the three body types: peach skin, tomato jacket, marigold shirt, teal trousers, plum hair and
  features, a plum-dot shadow side, paper-white eye shine. Real people: signature hair and clothes shapes in their own
  inks. **Under allegations:** plum only, no face, no other ink.
- **Counter:** a price-gun sticker, top right. Every new value is a new sticker clacked over the old ones, so the pile is the
  company's history; a fall is a marked-down sticker (the old price struck out, a lower one over it).
- **Instead of arrows:** price stickers on real things, a receipt that prints longer, markdown stickers on the way down.
- **Tags:** small stickers with a line to the thing. **Chapter break:** the sheet feeds out of the printer and a fresh one
  slides in, the inks off-register for a beat.
- **Cold open idea:** a price gun clacks a sticker onto an everyday object (a diner coffee cup) before we know whose story it is.
- **Made with:** code ($0). Optional later: AI plates run through a code two-ink separation, so any plate comes out on-style.
  **Risk:** halftone dots can moiré after compression; keep the dot cell ≥ 10 px and test.

### D3 · Golden Hour: every place is caught in one warm light (round 1 name: Backlit)
- **Language:** hazy layered depth (3–4 planes), one warm light per place (late sun, a desk lamp, a diner's neon), a warm
  rim on every edge that faces it, full-colour characters with a soft shadow side. Strings of bulbs, plants, lit windows.
- **Palette:** sky lilac `#C98AA6` → coral `#EE9775` → apricot `#F7B66C` → butter `#FDE5A6`; rosy haze `#E9A38C`,
  terracotta `#C46A5A`, lit gold `#FFD36E`, roof brown `#6E3B33`; people in teal `#2F7D78`, plum-grey `#4A3B5C`, skin
  `#F0B48C`, shadow `#7A3B52`, rim `#FFE3A6`. **Per episode:** each company gets its own hour and light source.
- **Type:** condensed caps, warm-lit on small dark boards.
- **People:** any of the three body types, flat colour with a line of their own darker colour, a shadow side and a warm
  rim. Real people: era hair, glasses and clothes. **Under allegations:** plain dark silhouettes, no colour, no face.
- **Counter:** a small marquee board, top right, ringed with bulbs, the number lit.
- **Instead of arrows:** the company is one tower in the skyline whose floors light up as the value grows and go dark when
  it falls; the sky's colour follows the company's fortune.
- **Tags:** words written in light with a thin glowing line. **Chapter break:** a time-lapse: the sun sets, the lights go
  out, the next era's sky rises.
- **Cold open idea:** total darkness, one window lights up in a sleeping city (the first office light at 2 a.m.).
- **Made with:** code ($0). **Risk:** big gradients band after compression (grain is added); the warm sky must stay
  behind subtitles and faces (checked on stills).

## 4. Next
The owner picks one direction (or two to test) and one body type. Then one 10 s look-test shot per picked direction (STAGING.md look-test
rule): one plate, one character, typing, a tag, a character who acts and points while the narrator speaks (Kokoro voice,
$0). Any paid art (Algrow, PixelLab, GPT-image plates) is shown with exact prompts and cost first and waits for an OK.
