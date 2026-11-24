"""Sketch sound: narration + a music bed per act + light ambience per place + counter and card sounds -> build/mix.wav"""
import json, subprocess, numpy as np, soundfile as sf, pathlib, re
H = pathlib.Path(__file__).resolve().parent; SR = 48000; SP = H.parents[3] / "_shared" / "sound-pack"
import sys; ARG = dict(a.split("=", 1) for a in sys.argv[1:])   # optional: tl=... narr=... out=... (the animatic's longer timing)
TL = json.loads(pathlib.Path(ARG.get("tl", H / "timeline.js")).read_text().split("=", 1)[1].rstrip(";\n")); BGS = dict(re.findall(r"^  (\w+): \{ bg: '(\w+)'", (H / "sketch.html").read_text(), re.M))
cache = {}
def load(p):
    if p not in cache: cache[p] = np.frombuffer(subprocess.run(["ffmpeg", "-loglevel", "error", "-i", str(p), "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True).stdout, np.float32).copy()
    return cache[p]
N = int(TL["dur"] * SR); out = np.zeros(N, np.float32)
def put(name, t, vol, dur=None, fade=0.3, loop=False):
    a = load(SP / name)
    if dur and loop and len(a) < dur * SR: a = np.tile(a, int(dur * SR / len(a)) + 1)
    if dur: a = a[:int(dur * SR)]
    f = max(1, min(int(fade * SR), len(a) // 2)); env = np.ones(len(a)); env[:f] = np.linspace(0, 1, f); env[-f:] = np.linspace(1, 0, f)
    s = int(t * SR); a = (a * env * vol)[:max(0, N - s)]; out[s:s + len(a)] += a
# music: one bed per act
MUS = {"Cold open": "documentary-echoes", "Title": "documentary-echoes", "ACT I": "playful-keep-smiling", "ACT II": "driving-ambition", "ACT III": "documentary-discover",
       "ACT IV": "driving-ambition", "ACT V": "sad-piano-silent-descent", "End": "documentary-classical-vibes-2"}
key = lambda ch: ch.split(" ·")[0].strip(); runs = []
for s in TL["shots"]:
    m = MUS[key(s["ch"])]
    if runs and runs[-1][0] == m: runs[-1][2] = s["end"]
    else: runs.append([m, s["start"], s["end"]])
for m, a, b in runs: put(f"music/{m}.mp3", max(0, a - 0.3), 0.09 if "sad" not in m else 0.12, b - a + 0.6, fade=1.0, loop=True)
# ambience per place
AMB = {"booth": ("sfx/tavern-crowd.mp3", 0.07), "school": ("sfx/birds-morning.mp3", 0.12), "lab": ("sfx/office-ambience.mp3", 0.10), "exchange": ("sfx/crowd-talking.mp3", 0.07),
       "stage": ("sfx/fair-crowd.mp3", 0.06), "bedroom": ("sfx/keyboard-typing.mp3", 0.06), "newsroom": ("sfx/office-ambience.mp3", 0.08), "sega": ("sfx/office-ambience.mp3", 0.07)}
for s in TL["shots"]:
    bg = BGS.get(s["id"])
    if bg in AMB: put(AMB[bg][0], s["start"], AMB[bg][1], s["end"] - s["start"], fade=0.25, loop=True)
# counter moves: coins up, a low whoosh down; cards: a swoosh
prev = None
for t, v in TL["counter"]:
    if prev is not None: put("sfx/coin-slide.mp3" if v > prev else "sfx/impact-whoosh-deep.mp3", t, 0.22, 1.4, fade=0.05)
    prev = v
for s in TL["shots"]:
    for c in s["cards"]: put("sfx/quick-swoosh-accent.mp3", c["t"], 0.25, 1.0, fade=0.02)
v = load(pathlib.Path(ARG.get("narr", H / "build/narration.wav"))); out[:len(v)] += v[:N] * 1.0
out /= max(1.0, np.abs(out).max() / 0.95); sf.write(pathlib.Path(ARG.get("out", H / "build/mix.wav")), out, SR); print("mix", round(N / SR, 1), "s; music runs", len(runs))
