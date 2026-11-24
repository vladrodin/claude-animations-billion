# Brief: the sound map for your act (NVIDIA animatic)

The owner asked for the Heists sound method. Your drawings (your angles file) are done; now give them sound.
Write ONE file: `sfx_events/<your prefix>.json`, a JSON list of entries (format below). Don't edit any other file.

## The rule (owner's, from the Brink's-Mat video)
Every sound comes from something the viewer SEES, landing on the frame where it happens (a stamp hits, a bell rings, a box lands,
a cheque slides, a door shuts, a card clicks into a slot). Never a sound for a spoken word alone, never coins when no coins move on screen.
Tags and labels pop up SILENTLY (the owner removed label sounds). Big reveals may get a short musical sting (choir-shine, sparkle-whoosh).
Act V (the fall) is quiet and serious: few sounds, soft ones (paper, a door, a click), no comic sounds.
Aim for roughly one sound per cut where something visible happens (some cuts need two, a still view needs none).

## Timing: read it from YOUR code
The timing of each action is in your angles file. If an action is timed with `c.since('word')`, anchor the sound to that word:
`"word:SHOT:WORD+0.15"` (first spoken word in that shot starting with WORD, plus seconds; add `#2` after WORD for its 2nd occurrence).
If it is timed from the cut start (`c.tc`, `c.u`), anchor to the cut: `"cut:SHOT:ANGLE+0.6"` (seconds after the cut starts; `#2` after ANGLE
for a 2nd visit of the same angle). `c.u` is a fraction of the cut: convert with the cut's length from cuts.json.
`"shot:SHOT"` / `"end:SHOT"` = shot start / end. Pauses were added between some cuts, but offsets inside a cut and word anchors stay correct.

## Entries
Effect: `{"at": ANCHOR, "sfx": NAME, "gain": dB, "see": "what is on screen, in plain words", "len": s, "src": s, "fin": s, "pan": [from, to], "rate": 0.85, "peak": true}`
Background bed (a looping place sound, optional, one per place at most): `{"bed": NAME, "from": ANCHOR, "to": ANCHOR, "gain": dB, "see": "..."}`
Section header for the review page: `{"section": "Act I · Kentucky"}` (one per scene group).
- `gain` is dB relative to the voice (every file is level-matched): hits/stamps -3..-6, actions -6..-10, small taps -10..-14, beds -16..-22.
- `len` trims long files (most effects 0.4-1.5 s). `src` skips into a file. `pan` follows something moving left/right (-1 left, 1 right).
- `peak: true` puts the loudest point of the sound ON the anchor (use for impacts whose file has a lead-in).
- Music beds, the value-counter sounds and the act-card whooshes are already done centrally: don't add them.

## Sound library (_shared/sound-pack/sfx, use these names exactly)
birds-morning birds-singing body-fall-heavy body-fall-sand boing bonus-win boom-epic-afar boom-explosion-hit breathing-strong bullet-whizz-arrow
camera-servo camera-shutter campfire-crackles car-engine-start cartoon-falling-whistle cartoon-laugh cat-meow choir-angelic choir-shine
church-bell-hit church-bell city-night coin-bag-touch coin-ding coin-slide coins-clink coins-handling correct-ding cow-moo creak-door-wind
creak-ship-hull crowd-talking dagger-woosh debris-fall dial-knob-spin door-hard-shut door-slam drum-impact-subtle fair-crowd farm-morning
fire-crackle fire-flame-burning footsteps-forest-ground footsteps-tunnel gasp-breath gasp-male gavel-wood gear-metal-lock glass-break-hammer
gold-coin-prize grass-step gunshot-short handgun-click heartbeat-ambience heartbeat-fast heavy-grass-step heavy-sliding-door hens
horse-gallop-dirt impact-big impact-blow impact-cinematic-big impact-of-a-blow impact-whoosh-deep jet-airport jet-flyover-fast karate-hit-whoosh
kettle-boiling key-single keyboard-typing keys-lock-door keys-moving knife-fast-hit light-switch liquid-pour lock-tap magic-glitter marker-line
message-pop metal-plate-drop metal-sliding-door metal-tap-pin metal-tool-drop money-bag-drop office-ambience paper-flick paper-page-big
paper-slide papers-moving pen-signing pen-writing phone-old-ring plane-low-flyover plane-vintage-landing police-siren-uk pop-bubble
pop-explainer pop-hard pop-long punches quick-ninja-strike quick-swoosh-accent radio-static rain-light-loop rattle-shaker reporters-flashes
rewind-tape-fast road-traffic running-forest safe-lock sea-waves-birds service-bell sheep shop-door-bell short-wind-swoosh shovel-stab
slot-machine-wheel sparkle-arcade sparkle-magic sparkle-whoosh splash-big-water-explosion splash-small stamp-thud steam-train-passing
suspense-ambience suspense-bass sweep-small tape-switch tavern-crowd tension-drumroll thunder-distant thunder-rumble toy-whistle
train-whistle trombone-sad truck-accelerates truck-driving tv-news-sting typewriter-click typewriter-old typewriter-soft wall-clock-tick
washing-machine whoosh-air whoosh-fast whoosh-transition wind-blowing wood-hard-hit wood-plank-pile wood-porch-step
(Avoid jokey sounds like cartoon-laugh, boing, toy-whistle except on the few visual gags.)

## Check
`python3 -c "import json; json.load(open('sfx_events/<prefix>.json'))"` must pass. Then run
`../../../../.venv/bin/python sfx_plan.py && ../../../../.venv/bin/python mix_animatic.py` — it fails on a bad anchor or a missing sound name
(fix yours; if another act's file breaks it, temporarily test with only yours by moving nothing – just tell me).
Report in 3 lines: how many effects/beds, anything you could not sound, and any "buried" warnings for your sounds.
