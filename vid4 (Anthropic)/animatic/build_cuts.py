"""Anthropic animatic (copied from vid1 NVIDIA build_cuts.py, 24 Nov 2026): cut list + word clock (Heists method, see 2D/Heists/vid1 (Brinks-Mat)/animatic/build_cuts.py).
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
                if seq[i:i + len(ph) - 1] == ph[:-1] and i + len(ph) <= len(seq) and seq[i + len(ph) - 1] in (ph[-1], ph[-1] + "s"): t = sw[i][1] - 0.08; break   # "s": possessives (newspaper's, Perry's)
            if t is None: missing.append((sh["id"], d["phrase"])); continue
        cuts.append({"t": round(t, 3), "shot": sh["id"], "angle": m.group(1), "desc": m.group(2)})
# Anthropic: a @cut whose phrase opens the shot would leave the @angle view on screen for 0.08 s. The opening view keeps the shot start, the cut
# moves to the first word, and retime.py inserts a 1 s silent lead there (lead_pauses.json), so the opening view holds 1 s before the narrator speaks.
LEAD = []
for sh in TL["shots"]:
    early = [c for c in cuts if c["shot"] == sh["id"] and c["t"] < sh["start"] + 0.25 and c["t"] != sh["start"]]
    if early:
        for c in early: c["t"] = sh["start"]
        for c in cuts:
            if c["shot"] == sh["id"] and c not in early and c["t"] == sh["start"]: c["t"] = round(sh["start"] - 0.001, 3)
        LEAD.append([sh["start"], 1.0])
json.dump(LEAD, open(H / "lead_pauses.json", "w"))
cuts.sort(key=lambda c: c["t"])
# Anthropic additions (24 Nov 2026):
# 1) a quote card shows when its "quote card types on" view starts (the script lists the card before the lines, i.e. at the shot start)
QUOTE_AT = {"a1_leave": "trust_card", "a1_chatgpt": "quote_card", "a3_reddit": "helmet", "a4_rsp": "quote_kaplan", "a4_demand": "quote_dario",
            "a4_side": "quote_pentagon", "a4_trump": "post_quote", "a4_court": "quote_lin", "a5_breakout": "quote_coxon", "a5_open": "statement_quote"}
QUOTE_UNTIL = {"a3_reddit": "reply_card", "a5_open": "no_comment"}
for s in TL["shots"]:
    for cd in s["cards"]:
        if cd["text"].startswith('\\"') or cd["text"].startswith('"'):
            hit = [c["t"] for c in cuts if c["shot"] == s["id"] and c["angle"] == QUOTE_AT.get(s["id"])]
            if not hit: raise SystemExit(f"quote card in {s['id']} has no anchor view")
            cd["t"] = hit[0]; cd["end"] = s["end"]
            until = [c["t"] for c in cuts if c["shot"] == s["id"] and c["angle"] == QUOTE_UNTIL.get(s["id"])]
            if until: cd["end"] = until[0]   # the other side's view (Anthropic's reply / no comment) starts without the quote over it
            need = 1.5 + 0.25 * len(re.findall(r"[A-Za-z0-9$%]+", cd["text"]))   # reading time; the card clears after it (owner rule: overlays never hide the scene)
            cd["end"] = round(min(cd["end"], cd["t"] + need), 3)
# 2) no company exists in 2020: the counter leaves the screen on the rewind and comes back as "$ ???" at the first round (a1_seriesA)
rw = [c["t"] for c in cuts if c["shot"] == "cold_3" and c["angle"] == "rewind"][0]
TL["counter"].append([rw, None]); TL["counter"].sort(key=lambda k: k[0])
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
        for c in s["cards"]:
            c["t"] = shift(c["t"])
            if "end" in c: c["end"] = shift(c["end"])   # the card stays through the reading pause inserted at the shot end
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
# MINIMUM VIEW (owner 25 Nov: "some cues are a bit too fast"; 2D base STAGING: no cut shorter than about 1.85 s inside a shot).
# A view that would be shorter holds 1.85 s by moving the next cut up to 0.8 s later (it still lands inside its phrase); if that is not
# enough, or the next cut opens a new shot (fixed), the short view is merged into its neighbour. Written to build/min_view.txt.
if "--no-retime" not in sys.argv:
    MINV, MAXD = 1.85, 0.9
    DROP = {"a3_reddit:board_wall"}   # its JUNE 2025 tag is also on the complaint view that follows 0.5 s later
    cuts[:] = [c for c in cuts if c["shot"] + ":" + c["angle"] not in DROP]
    starts = {s["id"]: s["start"] for s in shots}
    fixed = lambda c: abs(c["t"] - starts[c["shot"]]) < 0.02 or c is cuts[0]
    QV = set(QUOTE_AT.values())
    prot = lambda c: c["angle"] in QV or bool(re.search(r"name tag|tag [A-Z0-9$~]|tags? [A-Z]|REPORTED|quote card|stamps? [A-Z]|\$\d|\d,\d", c["desc"]))
    kept, rep = [cuts[0]], []
    for c in cuts[1:]:
        p = kept[-1]; gap = c["t"] - p["t"]
        if gap >= MINV - 1e-6: kept.append(c); continue
        need = MINV - gap
        early = min(0.6, max(0.0, p["t"] - kept[-2]["t"] - MINV)) if len(kept) > 1 else 0.0   # (a new shot's picture may also lead its first words)   # the short view may start a little before its word
        late = MAXD if not fixed(c) else 0.0                                                                   # and the next cut a little after its word
        if early + late >= need - 1e-6:
            e = min(early, need * 0.5) if late else min(early, need); e = max(e, need - late)
            p["t"] = round(p["t"] - e, 3); d = max(0.0, MINV - (c["t"] - p["t"]))
            if d > 0: c["t"] = round(c["t"] + d, 3); c["late"] = round(d, 3)   # the engine replays actions keyed to words spoken in that gap
            rep.append(f"moved  {p['shot']}:{p['angle']} -{e:.2f} s / {c['shot']}:{c['angle']} +{d:.2f} s"); kept.append(c); continue
        can_p = not fixed(p) and len(kept) > 1 and not prot(p)
        can_c = not fixed(c) and not prot(c)
        if can_p and (not can_c or fixed(c) or c["t"] - kept[-2]["t"] >= MINV):   # drop the earlier, unprotected view; the view the narrator names now stays
            rep.append(f"merged {p['shot']}:{p['angle']} ({gap:.2f} s)"); kept.pop(); kept.append(c)
        elif can_c: rep.append(f"merged {c['shot']}:{c['angle']} ({gap:.2f} s)")
        else: rep.append(f"short  {p['shot']}:{p['angle']} kept at {gap:.2f} s (both views carry a tag/quote)"); kept.append(c)
    cuts[:] = kept; (H / "build" / "min_view.txt").write_text("\n".join(rep) + "\n")
    print("min view: %d moved, %d merged" % (sum(r.startswith("moved") for r in rep), sum(r.startswith("merged") for r in rep)))
cards = [{"text": c["text"].replace('\\"', '"'), "t": c["t"], "end": c.get("end"), "shot": s["id"]} for s in TL["shots"] for c in s["cards"]]
out = {"duration": TL["dur"], "shots": shots, "cuts": cuts, "words": words, "lines": lines, "counter": TL["counter"], "cards": cards}
(H / "cuts.js").write_text("window.CUTS = " + json.dumps(out, ensure_ascii=False) + ";\n")
json.dump(out, open(H / "cuts.json", "w"), indent=0, ensure_ascii=False)
holds = [cuts[i + 1]["t"] - c["t"] for i, c in enumerate(cuts[:-1])]
print(len(cuts), "cuts,", len(set(c["shot"] + ":" + c["angle"] for c in cuts)), "drawings; avg hold %.2f s, max %.1f; missing:" % (sum(holds) / len(holds), max(holds)), missing)
