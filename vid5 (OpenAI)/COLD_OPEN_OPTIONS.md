# vid5 cold open: diagnosis + 6 options (7 Dec 2026, from COLD_OPEN_PROMPT.md; round 2: no greeting + channel study). WAITING FOR THE OWNER'S PICK; script.txt not edited.

Timings are `check_script.py` estimates (180 wpm), then +11% for the real ~160 wpm read (script header).
All three options were spliced into scratch copies of script.txt and pass `check_script.py` (0 failed) and `check_host.py`
(0 failed; H4, H7, H9 pass). Nothing in the repo was changed except this new file.

## 1. Diagnosis of the current cold open (4 shots, 150 words, 52.6 s est = about 58 s real)
- **Hooks:** "every time anyone taps it, someone pays" (the free thing has a bill); the meter double-take; 1 million in 5 days
  to more than a billion a week; the hand-off "the man who walks out on it".
- **Drags:**
  - `open_wednesday` (about 13 s) is told twice more: ch 1 ends "On a Wednesday" and ch 2 `c2_launch` retells it
    ("November 30th, 2022... Within a week, by Altman's count, a million people have tried it").
  - The 2015 promise is said in `open_stakes` and again in `c1_start`, and the same F01 quote card is shown in `open_stakes`
    and pinned in `c1_line` about 90 s later.
  - Two endings: the big question ("how long does it last?") lands, then "Hang on" starts a new beat.
  - Three figures in under a minute (1M, 1B, $1,427/s), though BEATS says "nothing more about money here".
- **Crowded screens (what is on screen per shot):**
  - `open_enter` (7 things): keyboard, chat box, ENTER key, circle mark, spark, typed answer, meter.
  - `open_wednesday` (11): news desk, wall calendar, TV, chat window + CHATGPT tag, WED tag, post card + name tag, crowd doodles,
    underline, the quote card. It is also a set (news desk) drawn for 13 s only.
  - `open_stakes` (9): a whole street set, a crowd of people with phones, 1B tag, promise card, underline, quote card, host, clock.
  - The meter sits on screen from 0:09 to the end (under the new "only on its beats" rule it would come and go).
- **Small fault:** `open_meter`'s @action says the meter reads $14,270. That is 10 s of ticking, but by then it has run about
  35 s (about $50,000). The sketch code works the digits out from rate x time, so the action should give no number.

## Round 2 (owner, 7 Dec): "Remove the hey guys" + how successful channels open
Studied the first ~90 s of 19 top videos (transcripts, free): Crayon Capital (8, 1.2-4.3M views), Paper Billions (6, 0.25-3.3M),
MagnatesMedia's OpenAI video, How Money Works (2), Modern MBA (2). Notes: /private/tmp/claude-502/s/877421795232/scratchpad/coldopen/first90.txt
- **The hook is the first sentence in all 19.** No greeting, no logo. Nobody says "hey guys"; only the essay channels name
  themselves, late (Modern MBA ~1:15, How Money Works ~3:00).
- **Hook types:** a big dollar figure (about 9 of 19) and/or a paradox or reversal (about 8), often in one sentence:
  "This man controlled 90% of America's oil... and he actually became richer" (Crayon). Paper Billions scales the figure
  down to something you feel: "lost 80 billion dollars. That's about 18 million dollars an hour" (exactly our $1,427/s idea).
- **Length:** Crayon 15-40 s; Paper Billions 37-48 s (exact, from chapters; 86-96 s on two news videos); Magnates ~33 s.
- **Figures in the first 60 s:** usually 3-7.
- **Hand-off:** Crayon: "This is the story of..." / "let's rewind", then a place-and-year card ("Bayside, Queens, 1962").
  Paper Billions: the central question said aloud, then "It starts with...". Our "go back to a promise made in 2015", then
  c1_start's "December 2015", is already that shape.
- **Sponsor reads** sit 3-12 min in, never in the cold open (one Modern MBA video is the exception).
So: the greeting is gone from all three options (vid5 only; the channel format still says nothing either way), and B now opens
the way Crayon / Paper Billions do: the scaled-down dollar figure plus the paradox in the first two sentences.

## What all three options share
- **No greeting.** The first sentence is the hook.
- **One place:** the empty host page. No news desk, no street. Each view holds the host plus one prop and at most one tag.
- **No quote card for the 2015 promise:** the host says it in his own words; the card's first showing stays in `c1_line`.
- **The ledger never shows** (the cold open has no @counter). **The meter shows only on its @gag beats** and slides away after.
- **Kept word for word:** "someone pays" (c2_demo's "Someone pays for every line of that poem" still echoes it), the
  billion line (F49), the $1,427 line with "reported" and "our maths" said aloud, and the hand-off to ch 1 (H9 hook).
- **Kept:** the empty clock face (runway-clock plant; `c5_cliff` echoes "how long"), {question: deserve} (S4), {setup: enter}, the title card.
- Persona, voice and sign-off unchanged; the host never names the meter or the ledger; no words in a real person's mouth.

## Option A: "Someone pays" (Enter key, same order, half the clutter)
**Hook:** the free thing has a bill. Same order as now, minus the Wednesday (ch 2 tells it) and the promise card.
**Length:** 113 words, 39.9 s est = about 44 s real (was about 58 s).

**Shots (what's on screen, and what isn't):**
- `open_enter` (0:00): first words "You know this key." The host and ONE giant Enter key on a blank page. Tap: one chat bubble. On "someone pays" the meter clicks on bottom left. Not on screen: keyboard, chat box, typed answer, circle mark.
- `open_billion` (0:10): no host. The page fills with small phone doodles, a tiny bubble on each; one tag "1 BILLION+ A WEEK (OPENAI)". Meter gone. Not on screen: street, people, benches, bus stop.
- `open_stakes` (0:15): the host writes one pencil word, NON-PROFIT · 2015; shrug at the lens; an empty clock face. Not on screen: the promise card, its underline, the quote card.
- `open_meter` (0:27): the host and the meter, nothing else; it is back and racing (it kept running while hidden), the double-take; tag "$1,427 / SEC (OUR MATHS)" above it; page flips to 2015; title card.

**The burn meter:** kept as now: plant at "someone pays" (0:07), paid by the double-take at "every second" (0:30). Same 6 @gag beats.
**Later lines that must change:** none.

```
= open_enter | host_page | MED | 5 | the Enter key
@host: set
@action: the empty page; the host beside one giant doodled ENTER key; he taps it and one chat bubble pops up beside him; on "someone pays" the taxi meter clicks on bottom left, $0.00 rolling; he keeps smiling at the bubble
@angle: [enter_med] Medium: the host and one giant ENTER key on the empty page, nothing else; PushIn
@act "You know this key": HOST grin point
@cut "Tap": [tap] CloseUp: the mitten taps the key; a little spark; one chat bubble pops up
@act "Tap": HOST grin type
@cut "someone pays": [meter_on] Medium: the host smiling at the bubble; bottom left, the taxi meter clicks on, $0.00 rolling
@act "someone pays": HOST smirk point
@gag "someone pays": burn-meter plant
{setup: enter}
{persona: plain about money}
{aim: intrigue}
HOST (grin, point): You know this key.
HOST (grin, type): Tap. An answer, in about a second, for free.
HOST (smirk, point): But every time anyone taps it, someone pays.

= open_billion | host_page | WIDE | 4 | a billion a week
@host: off
@action: the meter slides away; the one chat bubble multiplies: small phone doodles pop up across the empty page in calm waves, a tiny chat bubble on each; one tag
@angle: [phones_wide] Wide: the empty page fills with small phone doodles, row by row; PullOut
@mark "more than a billion": tag "1 BILLION+ A WEEK (OPENAI)" over the phones
{fact: F49}
{aim: awe}
HOST (shocked): Today, OpenAI says more than a billion people use it every week.

= open_stakes | host_page | MED | 5 | the strange part
@host: set
@action: the phones fade; the host alone on the page writes one pencil word, NON-PROFIT, with a small 2015 under it; he turns to the lens and shrugs; a big clock face with no hands draws itself behind him
@angle: [promise_note] Medium: the host writing one pencil word on the empty page; PushIn
@cut "It begins as a non-profit": [note_close] CloseUp: the pencil word NON-PROFIT on the empty page, the host's pencil finishing the date
@mark "a non-profit": write "NON-PROFIT · 2015" in pencil
@cut "How does a lab": [host_close] CloseUp: the host turns to the lens
@act "How does a lab": HOST confused shrug
@cut "how long does it last": [empty_clock] Medium: the host beside a big clock face with no hands; nothing else on the page
@act "how long does it last": HOST thinking chin
{fact: F01}
{question: deserve: how does a lab that promised it didn't need money end up needing more of it than almost anyone, and how long does it last?}
{persona: curious money-follower}
{aim: intrigue}
HOST (thinking, chin): And here's the strange part. It begins as a non-profit, with a promise that it doesn't need to make money.
HOST (confused, shrug): How does a lab like that end up needing this much cash? And how long does it last?

= open_meter | host_page | MED | 4 | the double-take
@host: set
@action: the clock fades; the host glances down at the bottom-left corner: the taxi meter is back, digits racing; he double-takes, looks at the lens, looks back; then grabs the page corner and the page flips, a 2015 date peeking through
@angle: [meter_glance] Medium: the host and the meter bottom left, nothing else on the page; Hold
@act "Hang on": HOST shocked whoa
@cut "every second": [meter_close] CloseUp: the meter's digits roll
@mark "every second": tag "$1,427 / SEC (OUR MATHS)" above the meter
@gag "every second": burn-meter pay
@cut "a promise made in 2015": [page_flip] Wide: the host grabs the page corner and it flips; a 2015 date peeks through
@act "a promise made in 2015": HOST smirk point
{fact: F58}
{fact: F52}
{joke: sound gag}
{aim: laugh}
HOST (shocked, whoa): Hang on. At the reported burn, OpenAI spends about fourteen hundred dollars of cash every second. By our maths.
HOST (smirk, point): To see how we got here, go back to a promise made in 2015. And to the man who walks out on it.
[card "OPENAI IS (FINALLY) GETTING WHAT IT DESERVES"]
```

## Option B: "Fourteen hundred a second" (the figure + the paradox first, the Crayon / Paper Billions shape)
**Hook:** first sentence: 'Every second, OpenAI spends about fourteen hundred dollars of cash.' Second: 'And it begins as a non-profit, with a promise that it doesn't need to make money.' A felt-size figure and the paradox in 10 s, the meter ticking from frame 1; then the Enter key shows who is paying.
**Length:** 109 words, 38.5 s est = about 43 s real.

**Shots (what's on screen, and what isn't):**
- `open_meter` (0:00): close-up of the meter's digits racing, tag "$1,427 / SEC (OUR MATHS)" above it; the host staring down at it, then up at the lens; he writes NON-PROFIT · 2015 in pencil. Nothing else on the page.
- `open_enter` (0:11): the meter slides away. One giant Enter key; tap; one chat bubble; the host turns to the lens on "someone pays". Not on screen: keyboard, chat box, typed answer.
- `open_billion` (0:20): the phone doodles + one tag, as in A.
- `open_stakes` (0:24): the host's shrug, the empty clock, the page flip, title card. The question and the hand-off are one beat, so it ends once, not twice.

**The burn meter:** CHANGED. The opening line IS the plant (one beat at 0:00 instead of two). Pays after it: c2 sticky note, c4 Stargate podium, c5 eight days, end bill = 4 (H4 needs 3: passes). Bonus: the meter runs from frame 1, so "while you watched this video, OpenAI burned over a million dollars" matches the digits exactly (in A and C it switches on 9-18 s in, so the on-screen digits run about $13-26k under the receipt).
**Later lines that must change:** no spoken line changes. Text only: script header `# OPENING: everyday-object` becomes `cold-open-gag` (H7 passes against vid2-4), header line 3 (opening) and line 8 ("paid 5 times" becomes 4); BEATS.md shape table + cold open section; HANDOFF "6 @gag beats (plant + 5 pays)" becomes 5.

```
= open_meter | host_page | MED | 5 | fourteen hundred a second
@host: set
@action: the empty page; from the first frame the taxi meter ticks bottom left, digits racing; the host stares down at it, then up at the lens; he writes one pencil word, NON-PROFIT, with a small 2015 under it
@angle: [meter_close] CloseUp: the meter's digits rolling, nothing else on the page; PushIn
@gag "Every second": burn-meter plant
@mark "Every second": tag "$1,427 / SEC (OUR MATHS)" above the meter
@act "Every second": HOST shocked whoa
@cut "At the reported burn": [host_meter] Medium: the host staring down at the meter in the corner
@cut "And it begins": [host_lens] CloseUp: the host looks up at the lens
@act "And it begins": HOST smirk point
@cut "a non-profit": [note_close] CloseUp: the host writes one pencil word on the empty page
@mark "a non-profit": write "NON-PROFIT · 2015" in pencil
{fact: F58}
{fact: F52}
{fact: F01}
{joke: sound gag}
{persona: plain about money}
{aim: intrigue}
HOST (shocked, whoa): Every second, OpenAI spends about fourteen hundred dollars of cash. At the reported burn, by our maths.
HOST (smirk, point): And it begins as a non-profit, with a promise that it doesn't need to make money.

= open_enter | host_page | MED | 5 | this key
@host: set
@action: the meter slides away; one giant doodled ENTER key drops onto the page beside the host; he taps it; one chat bubble pops up
@angle: [enter_key] CloseUp: one giant ENTER key; the mitten hovers over it; PushIn
@act "this key": HOST grin point
@cut "Tap": [tap] Medium: the host taps the key; one chat bubble pops up beside him
@act "Tap": HOST grin type
@cut "someone pays": [host_lens2] CloseUp: the host turns to the lens
@act "someone pays": HOST deadpan point
{setup: enter}
{aim: laugh}
HOST (grin, point): Now, you know this key.
HOST (grin, type): Tap. An answer, in about a second, for free.
HOST (deadpan, point): But every time anyone taps it, someone pays.

= open_billion | host_page | WIDE | 4 | a billion a week
@host: off
@action: the one chat bubble multiplies: small phone doodles pop up across the empty page in calm waves, a tiny chat bubble on each; one tag
@angle: [phones_wide] Wide: the empty page fills with small phone doodles, row by row; PullOut
@mark "more than a billion": tag "1 BILLION+ A WEEK (OPENAI)" over the phones
{fact: F49}
{aim: awe}
HOST (shocked): Today, OpenAI says more than a billion people use it every week.

= open_stakes | host_page | MED | 5 | how long does it last
@host: set
@action: the phones fade; the host turns to the lens and shrugs; a big clock face with no hands draws itself behind him; he grabs the page corner and the page flips, a 2015 date peeking through
@angle: [host_close] CloseUp: the host turns to the lens; PushIn
@act "But how does a lab": HOST confused shrug
@cut "how long does it last": [empty_clock] Medium: the host beside a big clock face with no hands; nothing else on the page
@act "how long does it last": HOST thinking chin
@cut "a promise made in 2015": [page_flip] Wide: the host grabs the page corner and it flips; a 2015 date peeks through
@act "a promise made in 2015": HOST smirk point
{question: deserve: how does a lab that promised it didn't need money end up needing more of it than almost anyone, and how long does it last?}
{persona: curious money-follower}
{aim: intrigue}
HOST (confused, shrug): But how does a lab like that end up needing this much cash? And how long does it last?
HOST (smirk, point): To see how we got here, go back to a promise made in 2015. And to the man who walks out on it.
[card "OPENAI IS (FINALLY) GETTING WHAT IT DESERVES"]
```

## Option C: "One Wednesday" (the story first)
**Hook:** opens on the day it launched: a date, a key, Altman's own post (Paper Billions' dated, in-the-scene shape). Story first, as the owner asked for the whole video; the bill and the meter come after the hook.
**Length:** 119 words, 41.5 s est = about 46 s real (also cuts one line in ch 2).

**Shots (what's on screen, and what isn't):**
- `open_launch` (0:00): no host. One calendar sheet WED · 30 NOV 2022 on a blank page; one giant Enter key presses itself; one bubble; the sheet turns into Altman's post card (quote card F76, underline "1 million"). Not on screen: news desk, TV, crowd, CHATGPT tag.
- `open_billion` (0:11): the post card shrinks to one phone, the page fills with phones; one tag.
- `open_meter` (0:16): Enter key close-up, the host taps it; the meter clicks on, he double-takes right away; $1,427 tag above it; NON-PROFIT · 2015 in pencil; the empty clock; page flip; title card.

**The burn meter:** CHANGED. Plant and double-take in one beat (the meter clicks on at "someone pays", he spots it 2 s later), at about 0:18. Pays after it: 4 (H4 passes). Header text "paid 5 times" becomes 4; HANDOFF "6 @gag beats" becomes 5.
**Later lines that must change:** ch 2 `c2_launch` would retell the launch, so:
  - `@turn "November 30th": The Button` becomes `@turn "Back to that Wednesday": The Button`
  - "November 30th, 2022. OpenAI puts ChatGPT online as a free research preview." becomes "Back to that Wednesday. OpenAI puts ChatGPT online as a free research preview."
  - cut "Within a week, by Altman's count, a million people have tried it." and its `@cut "Within a week": [windows_fly]` + `@mark "Within a week": write "1,000,000 IN 5 DAYS (ALTMAN)"`
  - ch 1's last line "On a Wednesday." stays (now a callback). BEATS.md cold open + ch 2 sections.

```
= open_launch | host_page | MED | 5 | one Wednesday
@host: off
@action: the empty page; one big desk-calendar sheet, WED · 30 NOV 2022; a giant doodled ENTER key drops in front of it and presses itself; one chat bubble pops up; the calendar sheet turns over into Sam Altman's post card
@angle: [calendar] Medium: one calendar sheet on the empty page, WED · 30 NOV 2022 written on it, nothing else; PushIn
@cut "You type": [enter_key] CloseUp: one giant ENTER key presses itself; one chat bubble pops up
@cut "Five days later": [post_card] CloseUp: the post card alone on the page; name tag SAM ALTMAN · OPENAI'S BOSS
@mark "One million users": underline "1 million" on the card
{intro: Sam Altman}
{setup: enter}
{fact: F76}
[card "\"ChatGPT launched on wednesday. today it crossed 1 million users!\" Sam Altman, on X, 5 Dec 2022"]
{aim: intrigue}
HOST (thinking): Wednesday, the 30th of November, 2022. A free chatbot called ChatGPT goes online. You type, you hit Enter, it answers.
HOST (shocked): Five days later, OpenAI's boss, Sam Altman, posts this. One million users.

= open_billion | host_page | WIDE | 4 | a billion a week
@host: off
@action: the post card shrinks to one phone; small phone doodles pop up across the empty page in calm waves, a tiny chat bubble on each; one tag
@angle: [phones_wide] Wide: the empty page fills with small phone doodles, row by row; PullOut
@mark "more than a billion": tag "1 BILLION+ A WEEK (OPENAI)" over the phones
{fact: F49}
{aim: awe}
HOST (shocked): Today, OpenAI says more than a billion people use it every week.

= open_meter | host_page | MED | 6 | someone pays
@host: set
@action: the phones fade; the host pops onto the empty page and taps a giant Enter key; on "someone pays" the taxi meter clicks on bottom left; he glances down, double-takes, looks at the lens, looks back; a big clock face with no hands draws itself behind him; he grabs the page corner and the page flips, a 2015 date peeking through
@angle: [enter_small] CloseUp: one giant ENTER key; the mitten taps it; PushIn
@act "And every time": HOST grin type
@cut "someone pays": [meter_on] Medium: bottom left, the taxi meter clicks on, $0.00 rolling; the host still smiling at the lens
@act "someone pays": HOST smirk point
@gag "someone pays": burn-meter plant
@act "Hang on": HOST shocked whoa
@cut "Hang on": [glance] CloseUp: the host looks down at the corner, eyes wide
@cut "every second": [meter_close] CloseUp: the meter's digits roll
@mark "every second": tag "$1,427 / SEC (OUR MATHS)" above the meter
@cut "And this is a lab": [host_close] CloseUp: the host turns to the lens
@cut "a non-profit": [note_close] CloseUp: the host writes one pencil word, NON-PROFIT · 2015, on the empty page
@mark "a non-profit": write "NON-PROFIT · 2015" in pencil
@cut "How long does that last": [empty_clock] Medium: the host beside a big clock face with no hands; nothing else on the page
@act "How long does that last": HOST confused shrug
@cut "a promise made in 2015": [page_flip] Wide: the host grabs the page corner and it flips; a 2015 date peeks through
@act "a promise made in 2015": HOST smirk point
{fact: F58}
{fact: F52}
{fact: F01}
{question: deserve: how does a lab that promised it didn't need money end up needing more of it than almost anyone, and how long does it last?}
{joke: sound gag}
{persona: plain about money}
{aim: laugh}
HOST (grin, type): And every time anyone hits Enter, someone pays.
HOST (shocked, whoa): Hang on. At the reported burn, OpenAI spends about fourteen hundred dollars of cash every second. By our maths.
HOST (confused, shrug): And this is a lab that begins as a non-profit, with a promise that it doesn't need to make money. How long does that last?
HOST (smirk, point): To see how we got here, go back to a promise made in 2015. And to the man who walks out on it.
[card "OPENAI IS (FINALLY) GETTING WHAT IT DESERVES"]
```

## Option D: "The short answer" (Paper Billions shape, myth-scribbled)
**Hook:** the promise, then the bill, in the first 10 s: the host writes DOESN'T NEED MONEY · 2015, the meter clicks on, he scribbles his note out. Then the question said aloud, a 'short answer' that teases three chapters (a button, a fight, a lot of promises), and 'the long answer starts in 2015'.
**Length:** 76 words, 26.6 s est = about 30 s real.

**Shots (what's on screen, and what isn't):**
- `open_promise` (0:00): the host writes one pencil line on a blank page. On "Today" the meter clicks on, tag "$1,427 / SEC (OUR MATHS)" above it; on "By our maths" he scribbles his note out. Not on screen: key, phones, cards.
- `open_short` (0:12): the host shrugs at the lens; an empty clock face; three small doodles pop up one by one, each with one tag (a giant Enter key THE BUTTON, boxing gloves THE FIGHT, pencil IOUs PROMISES); page flip; title card.

**The burn meter:** CHANGED. Set up at "Today" (0:05); the double-take is in the same beat. Pays after it: 4 (H4 passes). Header "paid 5 times" becomes 4; HANDOFF "6 @gag beats" becomes 5.
**Later lines that must change:** no spoken line changes. The billion line and the Wednesday leave the cold open (c5_cliff's "A billion users" becomes its first mention; it carries F49). Header `# OPENING: everyday-object` becomes `myth-scribbled` (H7 passes against vid2-4); BEATS.md cold open + shape table. The Enter key now plants as "the button" doodle, still {setup: enter} for ch 2.

```
= open_promise | host_page | MED | 5 | the promise and the bill
@host: set
@action: the empty page; the host writes one pencil line, DOESN'T NEED MONEY · 2015; on "Today" the taxi meter clicks on bottom left, digits racing; he looks from the meter to his note and scribbles the note out
@angle: [note_write] Medium: the host writing one pencil line on the empty page, nothing else; PushIn
@mark "doesn't need to make money": write "DOESN'T NEED MONEY · 2015" in pencil
@cut "Today": [meter_close] CloseUp: the taxi meter clicks on bottom left, digits racing
@gag "Today": burn-meter plant
@mark "every second": tag "$1,427 / SEC (OUR MATHS)" above the meter
@act "every second": HOST shocked whoa
@cut "By our maths": [scribble] Medium: the host scribbles out his pencil note, the meter beside it
@mark "By our maths": scribble-out "DOESN'T NEED MONEY"
{fact: F01}
{fact: F58}
{fact: F52}
{joke: sound gag}
{persona: plain about money}
{aim: intrigue}
HOST (thinking, chin): OpenAI begins as a non-profit, with a promise that it doesn't need to make money.
HOST (shocked, whoa): Today, at the reported burn, it spends about fourteen hundred dollars of cash every second. By our maths.

= open_short | host_page | MED | 6 | the short answer
@host: set
@action: the meter slides away; the host shrugs at the lens; a big clock face with no hands draws itself behind him, then fades; three small doodles pop up beside him one by one, each with a short tag: a giant Enter key (THE BUTTON), two boxing gloves (THE FIGHT), a stack of pencil IOUs (PROMISES); then he grabs the page corner and the page flips, a 2015 date peeking through
@angle: [host_lens] CloseUp: the host turns to the lens; PushIn
@act "How does a lab": HOST confused shrug
@cut "And how long does the money last": [empty_clock] Medium: the host beside a big clock face with no hands; nothing else on the page
@cut "The short answer": [three_doodles] Medium: the host and three small doodles popping up one by one beside him
@act "The short answer": HOST smirk point
@mark "a button": doodle a giant Enter key, tag "THE BUTTON"
@mark "a fight": doodle two boxing gloves, tag "THE FIGHT"
@mark "a lot of promises": doodle a stack of pencil IOUs, tag "PROMISES"
@cut "The long answer": [page_flip] Wide: the host grabs the page corner and it flips; a 2015 date peeks through
@act "The long answer": HOST grin point
{setup: enter}
{question: deserve: how does a lab that promised it didn't need money end up needing more of it than almost anyone, and how long does it last?}
{persona: curious money-follower}
{aim: laugh}
HOST (confused, shrug): But how does a lab like that end up here? And how long does the money last?
HOST (smirk, point): The short answer: a button, a fight, and a lot of promises.
HOST (grin, point): The long answer starts in 2015. With the man who walks out on it.
[card "OPENAI IS (FINALLY) GETTING WHAT IT DESERVES"]
```

## Option E: "This is the story" (Crayon Capital shape, the 25-second version)
**Hook:** the key, the bill and the felt-size figure in 12 s, then Crayon's hand-off: 'This is the story of how a lab that promised it didn't need money ends up here.'
**Length:** 66 words, 23.5 s est = about 26 s real.

**Shots (what's on screen, and what isn't):**
- `open_enter` (0:00): the host and one giant Enter key; tap; one bubble; on "someone pays" the meter clicks on, he glances down; close-up of the digits, tag "$1,427 / SEC (OUR MATHS)" above it.
- `open_story` (0:12): the meter slides away; the host to the lens; NON-PROFIT · 2015 in pencil; the empty clock; page flip; title card.

**The burn meter:** CHANGED. Set up at "someone pays" (0:06), double-take on the next line. Pays after it: 4 (H4 passes). Header and HANDOFF counts as in D.
**Later lines that must change:** no spoken line changes. The billion line and the Wednesday leave the cold open (as in D). The opening type stays everyday-object.

```
= open_enter | host_page | MED | 5 | the Enter key
@host: set
@action: the empty page; the host beside one giant doodled ENTER key; he taps it and one chat bubble pops up; on "someone pays" the taxi meter clicks on bottom left; he glances down and double-takes
@angle: [enter_med] Medium: the host and one giant ENTER key on the empty page, nothing else; PushIn
@act "You know this key": HOST grin point
@cut "Tap": [tap] CloseUp: the mitten taps the key; one chat bubble pops up
@act "Tap": HOST grin type
@cut "someone pays": [meter_on] Medium: bottom left, the taxi meter clicks on, digits racing; the host glances down
@act "someone pays": HOST smirk point
@gag "someone pays": burn-meter plant
@act "About fourteen hundred": HOST shocked whoa
@cut "About fourteen hundred": [meter_close] CloseUp: the meter's digits roll
@mark "a second": tag "$1,427 / SEC (OUR MATHS)" above the meter
{setup: enter}
{fact: F58}
{fact: F52}
{joke: sound gag}
{persona: plain about money}
{aim: laugh}
HOST (grin, point): You know this key.
HOST (grin, type): Tap. An answer, for free.
HOST (smirk, point): But every time anyone taps it, someone pays.
HOST (shocked, whoa): About fourteen hundred dollars of cash a second, at the reported burn. By our maths.

= open_story | host_page | MED | 5 | this is the story
@host: set
@action: the meter slides away; the host turns to the lens; a big clock face with no hands draws itself behind him; he grabs the page corner and the page flips, a 2015 date peeking through
@angle: [host_lens] CloseUp: the host turns to the lens; PushIn
@act "This is the story": HOST thinking chin
@cut "a lab that promised": [note_close] CloseUp: the host writes one pencil word on the empty page
@mark "a lab that promised": write "NON-PROFIT · 2015" in pencil
@cut "how long it lasts": [empty_clock] Medium: the host beside a big clock face with no hands; nothing else on the page
@cut "It starts in 2015": [page_flip] Wide: the host grabs the page corner and it flips; a 2015 date peeks through
@act "It starts in 2015": HOST smirk point
{fact: F01}
{question: deserve: how does a lab that promised it didn't need money end up needing more of it than almost anyone, and how long does it last?}
{persona: curious money-follower}
{aim: intrigue}
HOST (thinking, chin): This is the story of how a lab that promised it didn't need money ends up here. And how long it lasts.
HOST (smirk, point): It starts in 2015. With the man who walks out on it.
[card "OPENAI IS (FINALLY) GETTING WHAT IT DESERVES"]
```

## Round 3 (owner, 7 Dec): Tuan Le, "A Masterclass On The Psychology Behind Addictive Storytelling" (x.com/tuanle, 29 Nov 2026)
Five steps, applied to the cold open:
1. **Stop = the title and the thumbnail, not the cold open** (owner, 7 Dec: "to stop scrolling, it's a thumbnail and title
   work"). The cold open's job starts at step 2: confirm the click. The top videos' first line delivers the title's subject at
   once (Paper Billions: "...Lost $80 Billion" opens on the $80B loss; "...Spy Got Inside Nvidia" opens at dinner with the spy).
   Our title promises OpenAI's comeuppance ("Finally Getting What It Deserves"); the ending names it: "The bill." So the first
   line should show the bill without saying the word: B, D and F open on the burn (the bill); A and E on the key; C on 2022
   (furthest from the title). vid5 has no thumbnail yet; the cold open's first frame should match it (CHANNEL.md: then -> now split).
2. **Stay:** open a question in the first 2 s and hold the answer to the end; don't lead with the product; the first frame
   answers where / who / what vibe / what to watch. Ours: "How long can it keep that up?" by second 5, answered only by the
   runway clock (JULY 2028) at the end. Frame 1 = a chat bubble tagged OPENAI + the meter: who and what to watch at once.
3. **Feel:** words you can picture, and about the viewer, not the product: "Every time you hit Enter, someone pays."
4. **Finish:** every set-up pays off; beats link with "but" / "therefore", never "and then". Every prop in F pays off later
   (meter x4, Enter key ch 2, clock at the end, the 2015 promise ch 1 + end). A, B, C, D open beats with "And ...".
5. **Send:** retellable in one sentence: "OpenAI promised it didn't need money, and now it burns about $1,400 a second.
   How long can that last?" F says exactly that in its first ~15 s.
Whole script (not the cold open; for after the pick): 4 shots open on "Then" / "And" (c1_musk, c4_control, c4_cliff,
end_twist), the article's "and then" links; H8 currently allows "then". 7 more shots open on a bare date ("In ...").

## Option F: "How long can it keep that up?" (built from the article)
**Hook:** the figure, then the question in the first 5 s, held to the end; then the viewer's own Enter key; then BUT the promise. Every beat links with but/therefore.
**Length:** 74 words, 27.4 s est = about 30 s real.

**Shots (what's on screen, and what isn't):**
- `open_meter` (0:00): frame 1 = one chat bubble tagged OPENAI with the meter racing under it, the host beside them; $1,427 / SEC tag; on the question, the host turns to the lens, an empty clock face behind him.
- `open_enter` (0:09): one giant Enter key; tap; one bubble; the host to the lens on "someone pays".
- `open_promise` (0:13): the host writes DOESN'T NEED MONEY · 2015 in pencil, taps it twice; page flip; title card.

**The burn meter:** CHANGED. The plant is frame 1 (the meter runs the whole video, so the end receipt matches the digits). Pays after it: 4 (H4 passes). Header "paid 5 times" becomes 4; HANDOFF "6 @gag beats" becomes 5.
**Later lines that must change:** no spoken line changes. The billion line and the Wednesday leave the cold open (c5_cliff's "A billion users" becomes the first mention). Header `# OPENING: everyday-object` becomes `cold-open-gag` (H7 passes).

```
= open_meter | host_page | MED | 5 | how long can it keep that up?
@host: set
@action: frame 1: the empty page; one doodled chat bubble tagged OPENAI, the taxi meter racing right under it, the host beside them staring at the digits; on the question he turns to the lens and a big clock face with no hands draws itself behind him
@angle: [meter_first] Medium: one chat bubble tagged OPENAI and the racing meter under it, the host beside them, nothing else on the page; Hold
@gag "Every second": burn-meter plant
@mark "Every second": tag "$1,427 / SEC (OUR MATHS)" above the meter
@act "Every second": HOST shocked whoa
@cut "At the reported burn": [meter_close] CloseUp: the meter's digits roll
@cut "How long": [empty_clock] Medium: the host turns to the lens, a big clock face with no hands behind him; nothing else on the page
@act "How long": HOST thinking chin
{fact: F58}
{fact: F52}
{question: deserve: how does a lab that promised it didn't need money end up needing more of it than almost anyone, and how long does it last?}
{joke: sound gag}
{persona: plain about money}
{aim: intrigue}
HOST (shocked, whoa): Every second, OpenAI spends about fourteen hundred dollars of cash. At the reported burn, by our maths.
HOST (thinking, chin): How long can it keep that up?

= open_enter | host_page | MED | 4 | every time you hit Enter
@host: set
@action: the meter and the clock slide away; one giant doodled ENTER key drops onto the page; the host taps it; one chat bubble pops up; he turns to the lens
@angle: [enter_key] CloseUp: one giant ENTER key; the mitten taps it; one chat bubble pops up; PushIn
@act "Every time you hit Enter": HOST grin type
@cut "someone pays": [host_lens] CloseUp: the host turns to the lens
@act "someone pays": HOST deadpan point
{setup: enter}
{aim: laugh}
HOST (grin, type): Every time you hit Enter, someone pays.

= open_promise | host_page | MED | 5 | but the promise
@host: set
@action: the host writes one pencil line, DOESN'T NEED MONEY · 2015, taps it twice, then grabs the page corner and the page flips, a 2015 date peeking through
@angle: [note_write] Medium: the host writing one pencil line on the empty page; PushIn
@act "But this is a lab": HOST smirk point
@mark "doesn't need to make money": write "DOESN'T NEED MONEY · 2015" in pencil
@cut "with a promise": [note_close] CloseUp: the pencil writes the line on the empty page
@cut "To see how": [note_tap] CloseUp: the pencil line; the host's mitten taps it twice
@cut "made in 2015": [page_flip] Wide: the host grabs the page corner and it flips; a 2015 date peeks through
@act "made in 2015": HOST grin point
{fact: F01}
{persona: curious money-follower}
{aim: intrigue}
HOST (smirk, point): But this is a lab that begins as a non-profit, with a promise that it doesn't need to make money.
HOST (grin, point): To see how it got here, go back to that promise, made in 2015. And to the man who walks out on it.
[card "OPENAI IS (FINALLY) GETTING WHAT IT DESERVES"]
```

## After the pick (COLD_OPEN_PROMPT step 6)
Edit script.txt (cold open + the later lines the option lists), run `check_script.py` + `check_host.py`, update BEATS.md and
HANDOFF.md. Re-voicing the cold open uses Fish `drama-3` (paid): cost first, ask before any voice request. No renders without asking.
Scratch copies used for the checks (not in the repo): /private/tmp/claude-502/s/877421795232/scratchpad/co/script_{A,B,C}.txt
