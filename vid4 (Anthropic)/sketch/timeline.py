"""Script + voice lines -> timeline.js (shots, lines, cards, counter keys) + build/narration.wav. NVIDIA vid1 sketch/timeline.py, plus:
"COUNTER: $ ???" (no value announced) becomes a counter key with value "???" instead of an on-screen card."""
import sys, json, pathlib, re, numpy as np, soundfile as sf
H = pathlib.Path(__file__).resolve().parent; sys.path.insert(0, str(H.parents[3] / "_shared" / "toolkit")); import scriptfmt
S = scriptfmt.parse((H.parent / "script.txt").read_text())
LINE_GAP, SHOT_GAP, HEAD = 0.2, 0.35, 0.6
t, n, shots, counter, clips, sr = HEAD, 0, [], [], [], 24000
for s in S["shots"]:
    d = {k: it["value"] for kk, it in s["items"] if kk == "dir" for k in [it["key"]]}
    sh = {"id": s["id"], "plate": s["plate"], "type": s["type"], "note": s["note"], "ch": s["chapter"], "action": d.get("action", ""),
          "cast": d.get("cast", ""), "mood": d.get("mood", ""), "start": round(t, 2), "lines": [], "cards": []}
    for k, it in s["items"]:
        if k == "line":
            n += 1; a, sr = sf.read(H / f"voice/{s['id']}__{n:03d}.wav"); dur = len(a) / sr
            sh["lines"].append({"text": it["text"], "start": round(t, 2), "end": round(t + dur, 2)}); clips.append((t, a)); t += dur + LINE_GAP
        elif k == "pause": t += it if isinstance(it, (int, float)) else float(it.get("seconds", 0.4)) if isinstance(it, dict) else 0.4
        elif k == "cue" and it["kind"] == "card":
            m = re.match(r"COUNTER:\s*\$\s*([\d,]+|\?\?\?)", it["text"])
            if m: counter.append([round(t, 2), "???" if m.group(1) == "???" else int(m.group(1).replace(",", ""))])
            else: sh["cards"].append({"text": it["text"], "t": round(t, 2)})
    t += SHOT_GAP - LINE_GAP; sh["end"] = round(t, 2); shots.append(sh)
dur = round(t + 1.5, 2); buf = np.zeros(int(dur * sr))
for st, a in clips: i = int(st * sr); buf[i:i + len(a)] += a
(H / "build").mkdir(exist_ok=True); sf.write(H / "build/narration.wav", buf, sr)
(H / "timeline.js").write_text("const TL = " + json.dumps({"dur": dur, "shots": shots, "counter": counter}, ensure_ascii=False) + ";\n")
print("dur", dur, "s =", round(dur / 60, 2), "min;", len(shots), "shots;", len(counter), "counter keys;", sum(len(s["lines"]) for s in shots), "lines")
