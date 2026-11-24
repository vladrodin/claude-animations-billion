"""NVIDIA animatic: cut list + word clock (Heists method, see 2D/Heists/vid1 (Brinks-Mat)/animatic/build_cuts.py).
Reads ../script.txt (shots, @angle, @cut "phrase"), ../sketch/timeline.js (line start/end times, counter keys, cards)
and word_times.json (faster-whisper times per voice line). Whisper words are aligned to the SCRIPT words, so every word
in the clock is spelled as in the script and every @cut phrase can be found.
Writes cuts.js: window.CUTS = {duration, shots, cuts:[{t,shot,angle,desc}], words:[[w,t]], lines, counter, cards}"""
import sys, json, re, pathlib, difflib
H = pathlib.Path(__file__).resolve().parent; EP = H.parent
sys.path.insert(0, str(EP.parents[2] / "_shared" / "toolkit")); import scriptfmt
S = scriptfmt.parse((EP / "script.txt").read_text())
src = (EP / "sketch/timeline.js").read_text(); TL = json.loads(src[src.index("{"):src.rindex("}") + 1])
WT = json.load(open(H / "word_times.json"))
norm = lambda s: re.sub(r"[^a-z0-9]+", "", s.lower())
SAY = {"2026": "twenty twenty six", "1993": "nineteen ninety three", "1995": "nineteen ninety five", "1997": "nineteen ninety seven",
       "1999": "nineteen ninety nine", "2000": "two thousand", "2001": "two thousand one", "2006": "two thousand six", "2007": "two thousand seven",
       "2008": "two thousand eight", "2012": "twenty twelve", "2016": "twenty sixteen", "2018": "twenty eighteen", "2019": "twenty nineteen",
       "2020": "twenty twenty", "2022": "twenty twenty two", "2023": "twenty twenty three", "2024": "twenty twenty four", "2025": "twenty twenty five"}

def align(text, start, end, ww):
    """script words of one line -> [(word, t)] using whisper word times; unmatched words are interpolated."""
    toks = text.split(); n = len(toks)
    if not ww: return [(w, start + (end - start) * i / n) for i, w in enumerate(toks)]
    a = [norm(w) for w in toks]; b = [norm(w[0]) for w in ww]
    times = [None] * n
    for blk in difflib.SequenceMatcher(None, a, b, autojunk=False).get_matching_blocks():
        for k in range(blk.size): times[blk.a + k] = start + ww[blk.b + k][1]
    # numbers written as digits: whisper may write them as digits too (matched) or as words: give them the time of the next match
    known = [(i, t) for i, t in enumerate(times) if t is not None]
    if not known: return [(w, start + (end - start) * i / n) for i, w in enumerate(toks)]
    for i in range(n):
        if times[i] is None:
            prev = max([k for k in known if k[0] < i], default=(-1, start), key=lambda k: k[0])
            nxt = min([k for k in known if k[0] > i], default=(n, end), key=lambda k: k[0])
            times[i] = prev[1] + (nxt[1] - prev[1]) * (i - prev[0]) / (nxt[0] - prev[0])
    return list(zip(toks, times))

words, lines, n = [], [], 0
shots, cuts, missing = [], [], []
for sh, tl in zip(S["shots"], TL["shots"]):
    assert sh["id"] == tl["id"]
    sw = []
    for ln in tl["lines"]:
        n += 1; lid = f"{sh['id']}__{n:03d}"
        al = align(ln["text"], ln["start"], ln["end"], WT.get(lid, []))
        sw += al; lines.append({"text": ln["text"], "start": ln["start"], "end": ln["end"], "shot": sh["id"]})
    words += [[w, round(t, 3)] for w, t in sw]
    shots.append({"id": sh["id"], "start": tl["start"], "end": tl["end"], "plate": sh["plate"], "ch": tl["ch"]})
    seq = [norm(w) for w, _ in sw]
    for kind, d in sh["items"]:
        if kind != "dir" or d["key"] not in ("angle", "cut"): continue
        m = re.match(r"\s*\[([a-z0-9_]+)\]\s*(.*)", d["value"])
        if d["key"] == "angle": t = tl["start"]
        else:
            ph = [norm(x) for x in d["phrase"].split()]; t = None
            for i in range(len(seq)):
                if seq[i:i + len(ph)] == ph: t = sw[i][1] - 0.08; break
            if t is None: missing.append((sh["id"], d["phrase"])); continue
        cuts.append({"t": round(t, 3), "shot": sh["id"], "angle": m.group(1), "desc": m.group(2)})
cuts.sort(key=lambda c: c["t"])
# READING TIME (retime.py): pauses inserted before chosen cuts. Every time is moved to the longer timing, and the voice track
# (narration_long.wav) and a sketch-format timeline for the sound mix (timeline_long.js) are rebuilt to match.
RT = json.load(open(H / "retime.json")) if (H / "retime.json").exists() and "--no-retime" not in sys.argv else []
def shift(t, at_or_after=True): return round(t + sum(a for p, a in RT if (p <= t + 1e-6 if at_or_after else p < t - 1e-6)), 3)
if RT:
    for c in cuts: c["t"] = shift(c["t"])
    for w in words: w[1] = shift(w[1])
    for l in lines: l["start"], l["end"] = shift(l["start"]), shift(l["end"], False)
    for s in shots: s["start"], s["end"] = shift(s["start"]), shift(s["end"], False)
    TL["counter"] = [[shift(t), v] for t, v in TL["counter"]]
    for s in TL["shots"]:
        for c in s["cards"]: c["t"] = shift(c["t"])
    TL["dur"] = round(TL["dur"] + sum(a for _, a in RT), 2)
    import numpy as np, soundfile as sf
    a, sr = sf.read(EP / "sketch/build/narration.wav"); parts, last = [], 0
    win = max(1, int(0.03 * sr)); fade = int(0.015 * sr)
    for p, add in RT:
        i0 = max(last, int((p - 0.25) * sr)); i1 = min(len(a), int((p + 0.25) * sr))
        if i1 - i0 > win:
            seg = a[i0:i1]
            rms = np.sqrt(np.convolve(seg * seg, np.ones(win) / win, mode="valid"))
            m = int(np.argmin(rms)); thr = max(0.003, float(rms[m]) * 2.0)
            lo = m
            while lo > 0 and rms[lo - 1] <= thr: lo -= 1
            hi = m
            while hi + 1 < len(rms) and rms[hi + 1] <= thr: hi += 1
            i = i0 + (lo + hi) // 2 + win // 2
        else:
            i = max(last, min(len(a), int(p * sr)))
        chunk = a[last:i].copy()
        if len(chunk) > fade * 2:
            ramp = np.linspace(0.0, 1.0, fade)
            if last > 0: chunk[:fade] *= ramp
            chunk[-fade:] *= ramp[::-1]
        parts += [chunk, np.zeros(int(add * sr))]; last = i
    tail = a[last:].copy()
    if last > 0 and len(tail) > fade: tail[:fade] *= np.linspace(0.0, 1.0, fade)
    parts.append(tail); sf.write(H / "narration_long.wav", np.concatenate(parts), sr)
    ts = [dict(s0, start=s["start"], end=s["end"], cards=s0["cards"]) for s0, s in zip(TL["shots"], shots)]
    (H / "timeline_long.js").write_text("const TL = " + json.dumps({"dur": TL["dur"], "shots": ts, "counter": TL["counter"]}, ensure_ascii=False) + ";\n")
    print("retimed:", len(RT), "pauses, +%.1f s" % sum(a for _, a in RT))
cards = [{"text": c["text"].replace('\\"', '"'), "t": c["t"], "shot": s["id"]} for s in TL["shots"] for c in s["cards"]]
out = {"duration": TL["dur"], "shots": shots, "cuts": cuts, "words": words, "lines": lines, "counter": TL["counter"], "cards": cards}
(H / "cuts.js").write_text("window.CUTS = " + json.dumps(out, ensure_ascii=False) + ";\n")
json.dump(out, open(H / "cuts.json", "w"), indent=0, ensure_ascii=False)
holds = [cuts[i + 1]["t"] - c["t"] for i, c in enumerate(cuts[:-1])]
print(len(cuts), "cuts,", len(set(c["shot"] + ":" + c["angle"] for c in cuts)), "drawings; avg hold %.2f s, max %.1f; missing:" % (sum(holds) / len(holds), max(holds)), missing)
