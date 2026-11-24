"""Sound for the test: narration + ambience + SFX on visible actions + light music -> build/mix.wav"""
import json, subprocess, numpy as np, soundfile as sf, pathlib
SR = 48000; SP = pathlib.Path("../../../../_shared/sound-pack"); TL = json.loads(open("timeline.js").read().split("=", 1)[1].rstrip(";\n")); L = TL["lines"]
def load(p):
    raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", str(p), "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True).stdout
    return np.frombuffer(raw, np.float32).copy()
def wd(line, w): return next((x[1] for x in L[line]["words"] if x[0].startswith(w)), L[line]["start"])
N = int(TL["dur"] * SR); out = np.zeros(N, np.float32)
def put(name, t, vol, dur=None, fade=0.3):
    a = load(SP / "sfx" / name if not name.startswith("music/") else SP / name)
    if dur: a = a[:int(dur * SR)]
    f = min(int(fade * SR), len(a) // 2); env = np.ones(len(a)); env[:f] = np.linspace(0, 1, f); env[-f:] = np.linspace(1, 0, f)
    s = int(t * SR); a = (a * env * vol)[:max(0, N - s)]; out[s:s + len(a)] += a
inside = L["l2"]["start"] - 0.25
put("city-night.mp3", 0, 0.35, inside + 0.2)
put("tavern-crowd.mp3", inside, 0.10, TL["dur"] - inside, fade=0.6)
put("shop-door-bell.mp3", inside - 0.05, 0.35, 1.5)
for t in [0.6, wd("l2", "jensen"), wd("l2", "chris"), wd("l2", "curtis"), L["l3"]["start"] - 0.25 + 2.4, wd("l4", "3d"), wd("l4", "video"), wd("l5", "nvidia"), L["l6"]["start"] + 0.05]:
    put("pop-explainer.mp3", t, 0.25, 0.6, fade=0.02)
s3 = L["l3"]["start"] - 0.25
put("liquid-pour.mp3", s3 + 0.95, 0.4, 1.0, fade=0.15)
put("wall-clock-tick.mp3", s3 + 2.1, 0.35, 2.0)
put("stamp-thud.mp3", L["l5"]["start"] - 0.25 + 0.6, 0.45, 1.0, fade=0.02)
put("sparkle-whoosh.mp3", wd("l6", "plaque"), 0.3, 1.5)
put("music/playful-keep-smiling.mp3", 0, 0.11, TL["dur"], fade=1.2)
v = load("build/narration.wav"); out[:len(v)] += v[:N] * 1.0
out /= max(1.0, np.abs(out).max() / 0.95); sf.write("build/mix.wav", out, SR); print("mix", round(N / SR, 2), "s")
