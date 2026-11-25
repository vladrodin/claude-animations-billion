# Billion Counter: a host-led format and three art styles built on the channel avatar (proposal, 25 Nov 2026)

Owner, 25 Nov: the videos become an explainer presented by the guy in the channel avatar. He introduces himself and tells
the story in his own manner ("Hey guys!", "Today we're going through…"); it must feel human, not templated. The art style
is adjusted to his art. He needs animation: different emotions, each with its own moves, poses and expressions. Pace and
narration should feel like Hey Historically's "The ENTIRE History of CHINA [No AI]" (fXuWQg7uJKg). No renders this round.
Status: proposal only. Supersedes the three directions in `PROPOSAL.md` as the main track; their devices can be reused.

## 1. The host: what the avatar gives us (`channel/upload/1_channel/profile_800x800.png`)
- A **white round head** with a **thick uniform black outline**, dot eyes, **one raised brow and a crooked smirk** (his
  default face: knowing, a bit cheeky).
- Charcoal suit, white shirt, **gold tie**, mitten hands. Flat colours, no gradients. Slate-teal backdrop `#4D6B73`.
- He holds a phone tile with a **green line climbing up-right**, the same template the coach flagged. The tile gets
  replaced by the host's own prop (each style below names one), and the avatar is re-exported with it.

## 2. What the reference does (transcript and top comments read; frames not analysed)
**Numbers:** 32:02, 9.67M views, 102K likes, 4.85K comments (Algrow, 25 Nov). Pace estimated at about 150–160 words a
minute from the transcript length (not measured with word timings).
- **The cold open is a fake-out joke:** "China." / "China?" / "No, wrong." The video's question lands in 10 seconds.
- **Running gags that pay off.** "Oh boy, I sure wonder if that could cause any issues in the future" (then "Oh, *double*
  boy…"); "China is whole again" followed instantly by it breaking ("Guys, seriously? At least let me finish my damn
  sentence"). The top comment (14.9K likes) quotes exactly this gag.
- **The narrator talks to the audience and to history:** "Don't ask." "Ancient China is creepy, okay?" "What is it with you
  and civil wars?" "Stop asking about it, please." He admits things ("I absolutely botched each pronunciation").
- **He predicts the viewer's questions:** "Now you probably have two questions. First… secondly…"
- **Modern frames for old events:** battle royale, map wipe, street cred, uno reverse, "maxed-out attack, loyalty stats in
  the gutter", "place your bets".
- **Mini skits with other voices** (a grandpa and a kid, "Oi mate, you want drugs?") and **sound words** ("Boom, pop, pow").
- **Self-aware speed-ups:** "I'll make it short this time", "you get the gist by now".
- **Blunt dark beats:** "Yikes." — then straight on with the story.
- **The ending loops to the opening** ("…and that is how this big mysterious country… finally got named China"), then a
  plain subscribe ask and "Bye-bye."
- Comments value the **"[No AI]"** label (2K likes on "the No AI is very important"): hand-made feel is part of the appeal.

**Look warning:** that channel's people are **white round-head cartoons** too (seen on its thumbnail: white heads, dot
features, painterly comic backgrounds with heavy glow). If every person in our videos had the avatar's white head, we'd
look like their copy. **Rule in every style below: only the host has the white head.** Everyone in the story is a real
cartoon person (skin tones, hair, era clothes). That keeps us distinct and makes the host the brand.

## 3. How a host video is built (all styles)
- **Where the host appears (about 20–30% of the runtime):**
  1. **His set** for the hello, chapter breaks, asides and the goodbye.
  2. **Pop-ins:** his head or upper body slides in from a frame edge inside a story scene for a one-line aside ("Don't
     ask."), then slides out.
  3. **Tour guide:** he stands inside a story scene beside the people, small, reacting or presenting, never touching the
     action.
  4. **Reaction corner:** a small picture-in-picture of him reacting to a big moment (a crash, a deal).
- **The script gets host tags** next to the lines, like the existing `{persona}` tags: `{host:excited}`, `{host:deadpan}`,
  `{host:popin-left}`, `{skit:grandpa}`. A check makes sure no emotion runs more than ~20 s and the same gag isn't over-used.
- **Running gag per episode** planted in the first minute and paid off three or four times (like "China is whole again").
- **Opening:** a cold gag or question in under 10 s, then "Hey guys!" and the promise of the video. Each episode uses a
  different opening joke (the six-type opening bank from `PROPOSAL.md` still applies).
- **Ending:** loop back to the opening line, a plain subscribe ask in his own words, a sign-off catchphrase (owner picks it).

## 4. The host's acting kit (shared by all three styles)
- **Mouth:** he talks (he is fictional, so the "mouths never talk" rule doesn't cover him): 6 mouth shapes (rest, A, E/I,
  O, M/B/P, F/V) timed from the voice's word and sound timings.
- **Expressions (12):** smirk (default, the avatar face) · big grin · excited (wide eyes, open mouth) · shocked ("o",
  brows up, jump) · deadpan (half lids, flat mouth: "Guys, seriously?") · cringe (gritted teeth, sweat drop) · confused
  (one brow, "?") · thinking (eyes up, hand on chin) · fed-up (furrowed brows, a steam puff) · laughing (eyes shut arcs) ·
  sympathetic (soft brows; for the serious beats, told straight) · whisper (lean in, hand by mouth).
- **Each emotion has its own body**, not just a face swap: its own idle (bouncy for excited, slumped for fed-up, still
  for sympathetic), its own pose set and its own camera habit (a quick push-in on deadpan, a small shake on shocked).
- **Poses (about 20, two-bone IK arms like today's rig):** wave hello · present (open palm to the scene) · point at the
  scene · count on fingers · shrug · facepalm · arms crossed · hands on hips · lean-in · jump back · thumbs up · clap ·
  rub fingers (money) · hand on chin · hands up "whoa" · thumb over shoulder ("back then…") · hold a prop · bye-bye wave ·
  walk in · slide out.
- **Moves:** anticipation → action → settle on every big pose (no snapping), landed on the stressed word (`c.since()`),
  characters on twos, camera smooth. Blinks, breathing and small head motion always on.
- **Real people never get invented words.** The host can joke *about* them, never speak *as* them. Skit voices are only
  for unnamed generic roles (a grandpa, an investor, a shopkeeper), as on Heist Anatomy (owner, 24 Nov).

## 5. Three art styles built on the avatar
All three keep the avatar's face (white round head, dot eyes, brow lines, smirk), his suit and gold tie, and are warm and
full-colour (owner note, 25 Nov). The story cast can be chibi, cartoon or normal (the round-2 rig); recommended pairing
is given for each.

### A · Bold Ink: the avatar's own look, spread to the whole world
- **Look:** a thick uniform dark outline on everything (characters 7 px, props 5 px, places 4 px at 1080p), flat warm
  fills, one soft shadow tone, small white shine spots, no gradients. Crisp, graphic, readable at phone size.
- **Palette:** cream `#F4E6CC`, apricot `#F2B880`, tomato `#E4572E`, warm teal `#3F7A7A` (the avatar backdrop, warmed),
  sage `#9DBF8E`, plum `#6D3B5C`, butter sky `#FCE3A3`; host: white head `#F8F6F0`, charcoal suit `#3A3D48`, gold tie
  `#E0A93A`; outline `#16181D`.
- **Host's set:** a simple teal studio wall with one shelf of props (a piggy bank, a stack of files, a desk plant).
- **Story cast:** cartoon body type recommended (about 4 heads), real skin tones and era hair, same thick line.
  Under allegations: charcoal silhouettes with the outline, no face.
- **The counter:** a chunky **hand tally clicker** (the thing ushers use to count people; "Billion Counter", literally)
  drawn in the corner with rolling digits. The host clicks his own clicker on big beats (a click-clack sound). It also
  replaces the up-right chart in the avatar.
- **Instead of arrows:** the clicker's digits roll up or spin backward; the host reacts.
- **Chapter break:** the host slaps a hand-lettered chapter card onto the screen.
- **How different from the reference:** flat graphic with heavy outlines and no painterly backgrounds or glow; only the
  host is white-headed. **Risk:** heavy black outlines are also on Heist Anatomy's chibis; the cartoon body type and the
  white-headed host keep it apart.

### B · Marker Sketchbook: everything is drawn by hand while you watch
- **Look:** felt-tip markers on a cream sketchbook page: fine-liner lines that gently "boil" (redrawn slightly every
  other frame), marker fills with visible streaks that sometimes slip over the line, hand-lettered tags, paper grain,
  margin doodles, an eraser smudge here and there. The most human-looking of the three; fits the "No AI" appeal.
- **Palette (a warm marker set):** paper `#FBF4E6`, fine-liner `#1E1B1A`, coral `#F26B5B`, marigold `#F7B32B`, teal
  `#2E8B8B`, lavender `#9B8BC4`, mint `#8FD1B0`, warm grey `#A69C94`, peach skin `#F5C6A5`; host in cool-grey suit,
  marigold tie.
- **Host's face is the paper itself** (left blank inside the outline), so he is literally drawn on the page.
- **Host's set:** the sketchbook's front page; he leans on the page edge, flips pages, and draws arrows, circles and
  stick diagrams beside himself with a giant marker.
- **Story cast:** any body type; normal or cartoon recommended. Under allegations: solid scribbled black-marker shapes.
- **The counter:** written in marker in the page corner; each new value is written under the old one and the old one is
  struck through, so the page keeps the company's whole money history.
- **Instead of arrows:** tally marks and a drawn stack the host adds to; a fall is the eraser rubbing part of the stack away.
- **Chapter break:** a page turn. **Transitions:** the next scene draws itself on in a few quick strokes.
- **How different from the reference:** lines and fills look hand-made and flat; no painterly glow. **Risk:** too much
  line boil tires the eyes; it is tuned in the look test. The most code work of the three (a stroke engine with noise).

### C · Studio Show: a warm late-night show, stories on the big screen
- **Look:** the host keeps his thick-outlined avatar drawing, but gets warm lighting: a soft shadow side and a warm rim
  (the round-2 Golden Hour renderer). The stories are Golden Hour scenes (warm late light, full-colour people).
- **Palette:** walnut `#7A4A2E`, amber lamp `#FFC46B`, avatar teal walls `#3F6E73`, brass `#C8962E`, burgundy armchair
  `#7E2E3A`, cream `#F5E6CC`; stories in the Golden Hour palette (coral, apricot, butter, terracotta, lit gold).
- **Host's set:** a cosy home office: walnut desk, green banker's lamp, bookshelves, a window on a city at sunset, and a
  big retro TV or projector screen behind him. Stories open on the screen and the camera pushes through it into the scene.
- **Story cast:** normal or cartoon. Under allegations: plain dark silhouettes.
- **The counter:** a brass **flip-digit counting machine** on his desk (he can crank it, tap it, or flinch when it drops);
  inside a story it becomes a small brass badge in the corner.
- **Instead of arrows:** the company's tower with lit floors (round 2), and the flip digits.
- **Chapter break:** cut back to the desk; he swivels in his chair and reacts.
- **How different from the reference:** a fixed TV-show set and warm light, not a comic page. **Risk:** the most art to
  make (a full set plus story scenes); a set reused every episode can feel templated unless it changes with each
  company (props on the desk, the view out of the window, the season).

## 5b. Owner decisions, 25 Nov (round 3 review)
- **Style B · Marker Sketchbook is PICKED.**
- **Slimmer host:** "less buffy": narrower shoulders and jacket, thinner arms and legs; same face, suit and tie.
- **The story cast is built like the host** (owner: "characters inside the artstyle are similar to the character"):
  round heads, dot eyes, brow lines, the same simple body and outline. They differ by skin tone, hair, clothes and
  props. This replaces the earlier idea that only the host has the round-head look. People under allegations stay
  faceless (a scribbled solid head).
- **The host is not always on screen.** He can leave, so a story shot has the full frame for its place and details;
  he comes back for asides, reactions and chapter breaks.

## 6. Choices for the owner (these change standing rules)
1. **"I" and "we": APPROVED for Billion Counter (owner, 25 Nov).** The shared rule that the narrator never says I/me/my
   does not apply to this channel's host. **Still open:** "today" (the channel rule bans it because the upload date is
   unknown); if allowed, it would mean "in this video", never a calendar date.
2. **The counter rule.** Owner, 24 Nov: narration and camera never point at the counter. With a host, should he be
   allowed to click, crank or react to it on the big beats?
3. **The voice.** Production keeps the free Kokoro voice. The final host voice should be one casual, warm voice used in
   every episode (not the documentary-style Carter read). Picking it costs money later; the exact price is shown first.
4. **The avatar** is re-drawn in the chosen style with the up-right chart tile swapped for the host's prop.
5. **Jokes and allegations.** The reference jokes about deaths and scandals; our rule stays: the fall and any allegations
   are told straight, with no jokes, and people under allegations stay faceless.

## 7. Next
**Look test built (25 Nov, $0, waiting for the owner):** `channel/look_test_b/out/look_test_b.mp4` (10.6 s, style B), made by
`look_test_b/render_lt.py` + `mix_lt.py` from `lt.js`.
Drawn (25 Nov, $0): each style as host set, story scene and 12-expression sheet: `out/host_*.png`, made by
`render_host.py` from `host.js` (rig), `host_styles.js` (painters + counters) and `host_scenes.js`.
The owner picks a style (A, B or C) and a story-cast body type, and answers the five choices. Then the look test
(STAGING.md, $0, Kokoro voice): one place, the host on his set saying hello and turning into one story scene, typing, a
tag, the counter, and at least four emotions with their own poses. Any paid art or voice is shown with exact prompts and
cost first.
