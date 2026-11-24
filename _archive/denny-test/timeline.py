"""Lay the voice lines on a timeline -> timeline.js (starts, ends, rough word times) + build/narration.wav."""
import json, soundfile as sf, numpy as np
S = json.load(open("script.json")); GAP, HEAD = 0.5, 0.5
t, lines, out, sr = HEAD, {}, [], 24000
for i, txt in S:
    a, sr = sf.read(f"voice/{i}.wav"); d = len(a) / sr
    words, n = [], len(txt)                       # word time ~ position of the word in the text (good enough for a test)
    for k, w in enumerate(txt.split()): words.append([w.strip(".,:?!").lower(), round(t + d * (txt.find(w) / n), 2)])
    lines[i] = {"start": round(t, 2), "end": round(t + d, 2), "words": words}; out.append((t, a)); t += d + GAP
dur = round(t + 0.6, 2); buf = np.zeros(int(dur * sr))
for s, a in out: buf[int(s * sr):int(s * sr) + len(a)] += a
sf.write("build/narration.wav", buf, sr)
open("timeline.js", "w").write("const TL = " + json.dumps({"dur": dur, "lines": lines}) + ";\n"); print("dur", dur, {k: v["start"] for k, v in lines.items()})
