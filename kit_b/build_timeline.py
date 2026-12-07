"""ACT-TAKE TIMELINE (PIPELINE_HOST.md §7 step 3 "Timing"; vid5 HANDOFF step 8, 6 Dec 2026): ONE Fish take per act (cold open with
act 1, the End with the last act), the whole file sped up 1.2x with ffmpeg atempo, nothing cut, every pause kept. This lines the take's
whisper words up with the script's spoken lines of that act and gives every line, word, shot and view its time in the take, so every
@cut / @act / @mark / @counter / @host / @gag / @turn lands on its word. kit_b/sketch.py --take reads it instead of the --est text timing,
and plays the take itself as the sketch's voice. (The older per-line builder, vid4 host/build_timeline.py, is kept for vid4 only.)

usage (from Animation/):
  .venv/bin/python "2D/Billion Counter/kit_b/build_timeline.py" <ep> --act N --take <act take, at 1.2x>.mp3 [--words <words>.json]
        [--tempo 1.2] [--out <dir>]      -> <dir>/timing.json (default <ep>/sketch/actN/) + a printed cue list and "needs a [short pause]"
  .venv/bin/python "2D/Billion Counter/kit_b/sketch.py" build|stills|render <ep> --act N --take [<take>.mp3] [--words <json>] [--out <dir>]
        the same timing, then the sketch (sketch.py calls timing() below); --take with no file finds the act's take (find_take()).

Word times: a whisper medium.en word list for the take, the format of vid4's voice_test_onetake/take_A_words.json: a flat JSON list
[[word, start_s, end_s], ...] for the whole take. --words, else <take stem>_words.json next to the take, else the same stem without
its _x1.20 / _raw suffix. If the list is for the RAW take (its last word ends after the 1.2x file does), every time is divided by the
tempo (--tempo, else the _x1.20 in the file name, else 1.2). If no list exists, one is made with faster-whisper medium.en
(word_timestamps, the script's names as the prompt) through .venv-voice and the heavy-job lock (_shared/toolkit/turn.sh), saved as
<take stem>_words.json.

Alignment: script words and heard words go to the same spoken tokens (numbers spelled out: "124" = "one hundred twenty four",
"2019" = "twenty nineteen", "GPT-3" = "gpt three"; punctuation, case, hyphens and apostrophes dropped), then one global alignment
(Needleman-Wunsch, free gaps at both ends: the take may cover only part of the act, and Drama 3 may add a word) with a fuzzy score
(Amodei/Amadei, Tallinn/Talen, cheque/check). A script word with no heard word gets a time between its neighbours. A shot none of
whose lines are heard is "not in the take" (sketch.py leaves it out and says so).

Views: each shot's @angle starts in the pause before its first word (0.15 s before it, never before the last line ends + 0.12 s);
each @cut starts 0.08 s before its phrase's first word (as sketch.py). The 1.85 s shortest-view rule keeps vid4's early/late slip
(vid4 host/build_timeline.py): a short view starts up to 0.6 s early (if the view before keeps its 1.85 s), then the next cut slips
up to 0.9 s late (if that view keeps its 1.85 s). A view that still can't fit is listed as "needs a [short pause]" (shot, phrase,
how short): put a [short pause] in that line's direction and regenerate the act. A shot's @angle whose first @cut lands on the
shot's first word is folded into that cut (as vid4).
"""
import sys, json, re, pathlib, subprocess, difflib, os
HERE = pathlib.Path(__file__).resolve().parent; ROOT = HERE.parents[2]
sys.path.insert(0, str(ROOT / "_shared" / "toolkit"))

HEAD, TAIL = 0.6, 1.2                    # = sketch.py's HEAD / TAIL: the take starts HEAD s into the sketch
MINV, EARLY, LATE = 1.85, 0.6, 0.9       # = vid4 host/build_timeline.py
CUT_LEAD, ANGLE_LEAD, AFTER_LINE = 0.08, 0.15, 0.12
CUE_KEYS = ("cut", "angle", "act", "mark", "counter", "host", "gag", "turn")
TAKE_DIRS = ["voice/takes", "voice_takes", "voice", "host/takes"]   # where find_take() looks for act<N>*.mp3 (act-take mode's output)

# ---------- spoken tokens ----------
ONES = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split()
TENS = "_ _ twenty thirty forty fifty sixty seventy eighty ninety".split()
def say_int(n):
    if n < 20: return [ONES[n]]
    if n < 100: return [TENS[n // 10]] + ([] if n % 10 == 0 else [ONES[n % 10]])
    for big, word in ((10 ** 12, "trillion"), (10 ** 9, "billion"), (10 ** 6, "million"), (1000, "thousand"), (100, "hundred")):
        if n >= big: return say_int(n // big) + [word] + ([] if n % big == 0 else say_int(n % big))
def say_year(n):
    if n % 1000 < 10 and n % 100 == n % 1000: return say_int(n)                  # 2000-2009: "two thousand five"
    if n % 100 == 0: return say_int(n // 100) + ["hundred"]                      # 1900: "nineteen hundred"
    lo = n % 100; return say_int(n // 100) + (["oh"] + say_int(lo) if lo < 10 else say_int(lo))
SOUNDS_LIKE = {"check": "cheque", "checks": "cheques", "break": "brake", "freed": "fried"}

def spell(part):
    """one hyphen-free piece of a word -> spoken tokens"""
    core = re.sub(r"[^\w$%.,']", "", part.lower()).strip(".,'")
    m = re.fullmatch(r"\$?(\d[\d,]*)(\.\d+)?(%)?", core)
    if m:
        d = m.group(1).replace(",", ""); n = int(d)
        out = say_year(n) if len(d) == 4 and 1100 <= n <= 2099 and "," not in m.group(1) and not m.group(2) else say_int(n)
        if m.group(2): out += ["point"] + [ONES[int(c)] for c in m.group(2)[1:]]
        if m.group(3): out += ["percent"]
        return out
    w = re.sub(r"[^a-z0-9]", "", core)
    m = re.fullmatch(r"([a-z]+)(\d{1,2})", w)                                    # "gpt3"
    if m: return [m.group(1)] + say_int(int(m.group(2)))
    return [SOUNDS_LIKE.get(w, w)] if w else []

def spoken_tokens(text):
    """a script line or a heard word -> [(token, index of its source word)]; [directions] and <emphasis> tags dropped"""
    text = re.sub(r"\[[^\]]*\]|<[^>]+>", " ", text)
    out = []
    for i, w in enumerate(x for x in re.split(r"[\s—–]+", text) if x):
        for p in re.split(r"[-/]", w):
            out += [(t, i) for t in spell(p)]
    return out

from functools import lru_cache
@lru_cache(maxsize=None)
def sim(a, b):
    if a == b: return 1.0
    r = difflib.SequenceMatcher(a=a, b=b).ratio()
    if r >= 0.75: return 0.8
    if r >= 0.5 and min(len(a), len(b)) >= 4: return 0.4
    return 0.0

def align(A, B):
    """global alignment of token lists A (script) and B (heard), free end gaps on both -> {i in A: j in B} (matches and substitutions)"""
    n, m = len(A), len(B); GAP, SUB = -0.6, -0.8
    sc = [[0.0] * (m + 1) for _ in range(n + 1)]; bt = [[0] * (m + 1) for _ in range(n + 1)]   # 0 diag, 1 up (gap in B), 2 left
    for i in range(1, n + 1): bt[i][0] = 1
    for j in range(1, m + 1): bt[0][j] = 2
    for i in range(1, n + 1):
        a = A[i - 1]; row, prev = sc[i], sc[i - 1]; brow = bt[i]
        gi = 0.0 if i == n else GAP                                            # free trailing gaps in A's direction at the last row
        for j in range(1, m + 1):
            s = sim(a, B[j - 1]); d = prev[j - 1] + (2 * s if s > 0 else SUB)
            u = prev[j] + (0.0 if j == m else GAP); l = row[j - 1] + gi
            if d >= u and d >= l: row[j] = d
            elif u >= l: row[j] = u; brow[j] = 1
            else: row[j] = l; brow[j] = 2
    pairs, i, j = {}, n, m
    while i > 0 and j > 0:
        b = bt[i][j]
        if b == 0: pairs[i - 1] = j - 1; i -= 1; j -= 1
        elif b == 1: i -= 1
        else: j -= 1
    return pairs

# ---------- the take ----------
def dur_of(p):
    return float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(p)], capture_output=True, text=True, check=True).stdout)

def tempo_of(take, tempo=None):
    if tempo: return float(tempo)
    m = re.search(r"_x(\d+(?:\.\d+)?)", take.stem); return float(m.group(1)) if m else 1.2

def find_words(take, words=None):
    if words: return pathlib.Path(words)
    for stem in (take.stem, re.sub(r"_(x\d+(?:\.\d+)?|raw)$", "", take.stem)):
        p = take.with_name(stem + "_words.json")
        if p.exists(): return p
    return None

def find_take(EP, act):
    """the act's take for sketch.py --take with no file: act<N>_x1.20.mp3, else act<N>.mp3, in <ep>/{voice/takes, voice_takes, voice, host/takes}"""
    for d in TAKE_DIRS:
        for name in (f"act{act}_x1.20.mp3", f"act{act}.mp3"):
            if (EP / d / name).exists(): return EP / d / name
    sys.exit(f"no take for act {act}: looked for act{act}_x1.20.mp3 / act{act}.mp3 in " + ", ".join(str(EP / d) for d in TAKE_DIRS) + " (give the file: --take <mp3>)")

def whisper(EP, take, out):
    """medium.en word times for the take (the 1.2x file itself), through .venv-voice and the heavy-job lock"""
    raw = (EP / "script.txt").read_text()
    names = ", ".join(x.split("=")[0].strip() for l in raw.splitlines() if l.startswith("# CAST:") for x in l[7:].split("|") if "=" in x)
    names += ", " + ", ".join(x.strip() for l in raw.splitlines() if l.startswith("# NAMES:") for x in l[8:].split(","))
    hub = pathlib.Path(os.environ.get("HF_HOME", pathlib.Path.home() / ".cache/huggingface")) / "hub/models--Systran--faster-whisper-medium.en"
    if not list(hub.glob("snapshots/*/model.bin")):   # 6 Dec: not on this Mac; never start a ~1.5 GB download unasked
        sys.exit(f"no word times for {take.name}, and faster-whisper medium.en (~1.5 GB, Hugging Face Systran/faster-whisper-medium.en) is not downloaded "
                 f"({hub}). Download it once (owner's OK), or give --words <json>.")
    print(f"no word times for {take.name}: faster-whisper medium.en -> {out.name} (waits for the heavy-job lock)", flush=True)
    subprocess.run(["bash", str(ROOT / "_shared/toolkit/turn.sh"), str(ROOT / ".venv-voice/bin/python"), str(HERE / "build_timeline.py"), "_whisper", str(take), str(out), names[:800]], check=True)

def _whisper(take, out, prompt):
    import numpy as np
    from faster_whisper import WhisperModel
    a = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", take, "-ac", "1", "-ar", "16000", "-f", "f32le", "-"], capture_output=True, check=True).stdout, np.float32)
    segs, _ = WhisperModel("medium.en", device="cpu", compute_type="int8").transcribe(a, word_timestamps=True, language="en", initial_prompt=prompt or None)
    W = [[w.word.strip(), round(w.start, 2), round(w.end, 2)] for s in segs for w in s.words]
    pathlib.Path(out).write_text(json.dumps(W)); print(f"{len(W)} words -> {out}")

# ---------- the timeline ----------
def timing(EP, act, take, words=None, tempo=None):
    import scriptfmt
    sys.path.insert(0, str(HERE)); from sketch import acts_of
    EP = pathlib.Path(EP); take = pathlib.Path(take).resolve()
    if not take.exists(): sys.exit(f"no take: {take}")
    S = scriptfmt.parse((EP / "script.txt").read_text())
    chapters = acts_of(S)[act]; shots = [s for s in S["shots"] if s["chapter"] in chapters]
    TD = dur_of(take); tp = tempo_of(take, tempo)
    wp = find_words(take, words)
    if not wp: wp = take.with_name(take.stem + "_words.json"); whisper(EP, take, wp)
    W = json.loads(wp.read_text())
    if W and isinstance(W[0], dict): W = [[w["word"], w["start"], w["end"]] for w in W]
    scaled = bool(W) and W[-1][2] > TD + 0.3                                     # the list is for the raw take: to the 1.2x clock
    if scaled: W = [[w, round(a / tp, 3), round(b / tp, 3)] for w, a, b in W]
    if W and W[-1][2] > TD + 0.3: sys.exit(f"{wp.name}: the words run to {W[-1][2]:.1f} s but the take is {TD:.1f} s even at 1/{tp}: wrong take or tempo?")
    # heard tokens, each with its share of its word's time
    B, BT = [], []
    for k, (w, a, b) in enumerate(W):
        ts = [t for t, _ in spoken_tokens(w)]
        for q, t in enumerate(ts): B.append(t); BT.append((a + (b - a) * q / len(ts), a + (b - a) * (q + 1) / len(ts), k))
    # script tokens, line by line
    LINES, A, AO = [], [], []                                                   # AO[i] = (line index, word index in the line)
    for s in shots:
        n = 0
        for kind, it in s["items"]:
            if kind != "line": continue
            n += 1; LINES.append({"id": f"{s['id']}_{n}", "shot": s["id"], "text": it["text"]})
            for t, wi in spoken_tokens(it["text"]): A.append(t); AO.append((len(LINES) - 1, wi))
    P = align(A, B)
    T = [BT[P[i]][:2] if i in P else None for i in range(len(A))]
    good = [i in P and sim(A[i], B[P[i]]) > 0 for i in range(len(A))]
    known = [i for i in range(len(A)) if T[i]]
    for i in range(len(A)):                                                    # unheard script words: between their neighbours
        if T[i] or not known or i < known[0] or i > known[-1]: continue
        lo = max(j for j in known if j < i); hi = min(j for j in known if j > i)
        a, b = T[lo][1], T[hi][0]; f0, f1 = (i - lo) / (hi - lo), (i + 1 - lo) / (hi - lo); T[i] = (a + (b - a) * f0, a + (b - a) * f1)
    warn, OFF = [], HEAD
    for li, L in enumerate(LINES):
        idx = [i for i in range(len(A)) if AO[i][0] == li]
        heard = sum(good[i] for i in idx) / max(1, len(idx)); L["heard"] = round(heard, 2)
        L["in_take"] = heard >= 0.4 and all(T[i] for i in idx)
        if not L["in_take"]: continue
        L["t0"], L["t1"] = round(T[idx[0]][0] + OFF, 3), round(T[idx[-1]][1] + OFF, 3)
        sw = [x for x in re.split(r"[\s—–]+", re.sub(r"\[[^\]]*\]|<[^>]+>", " ", L["text"])) if x]
        L["words"] = []
        for wi, w in enumerate(sw):
            ii = [i for i in idx if AO[i][1] == wi]
            if ii: L["words"].append([w, round(T[ii[0]][0] + OFF, 3), round(T[ii[-1]][1] + OFF, 3)])
        if heard < 0.9: warn.append(f"{L['id']}: only {heard:.0%} of its words heard in the take")
    misheard = [f"{A[i]}~{B[P[i]]}" for i in range(len(A)) if i in P and not good[i]] + [f"{A[i]}~(none)" for i in range(len(A)) if i not in P and known and known[0] <= i <= known[-1]]
    cov = {L["shot"] for L in LINES if L["in_take"]}; left_out = [s["id"] for s in shots if s["id"] not in cov]
    for L in LINES:
        if L["shot"] in cov and not L["in_take"]: warn.append(f"{L['id']}: not heard in the take (dropped?): \"{L['text'][:60]}\"")
    used = set(P.values()); extra = [W[BT[j][2]][0] for j in range(len(B)) if j not in used and known and P[known[0]] <= j <= P[known[-1]]]
    if extra: warn.append(f"heard but not in the script: {' '.join(extra)}")
    shots = [s for s in shots if s["id"] in cov]
    END = round(TD + OFF + TAIL, 3)
    # shot spans: from the pause before the shot's first word to the next shot's start
    LB = {}; [LB.setdefault(L["shot"], []).append(L) for L in LINES if L["in_take"]]
    SPAN, prev_end = {}, None
    for s in shots:
        f = LB[s["id"]][0]["t0"]; s0 = f - ANGLE_LEAD
        if prev_end is not None: s0 = min(f, max(s0, prev_end + AFTER_LINE))
        SPAN[s["id"]] = [round(max(0.0, s0), 3), None]; prev_end = LB[s["id"]][-1]["t1"]
    ids = list(SPAN)
    for k, sid in enumerate(ids): SPAN[sid][1] = SPAN[ids[k + 1]][0] if k + 1 < len(ids) else END
    # every cue on its word
    def phrase_at(sid, ph):
        pt = [t for t, _ in spoken_tokens(ph)]
        for L in LB[sid]:
            lt = [t for t, _ in spoken_tokens(L["text"])]; li = LINES.index(L); idx = [i for i in range(len(A)) if AO[i][0] == li]
            for q in range(len(lt) - len(pt) + 1):
                if pt and all(lt[q + r] == p or lt[q + r] == p + "s" for r, p in enumerate(pt)): return round(T[idx[q]][0] + OFF, 3), L["id"]
        return None, None
    CUES, views = [], []
    for s in shots:
        s0 = SPAN[s["id"]][0]; first_word = LB[s["id"]][0]["t0"]
        for kind, it in s["items"]:
            if kind != "dir" or it["key"] not in CUE_KEYS: continue
            ph = it.get("phrase")
            if it["key"] in ("angle", "cut"):
                m = re.match(r"\[(\w+)\]", it["value"]); code = m.group(1) if m else "view"
            t = s0
            if ph:
                t, lid = phrase_at(s["id"], ph)
                if t is None: warn.append(f"{s['id']}: phrase \"{ph}\" is in none of the shot's lines (cue at the shot start)"); t = s0
                CUES.append({"shot": s["id"], "key": it["key"], "phrase": ph, "t": t, "line": lid, **({"code": code} if it["key"] == "cut" else {})})
            if it["key"] == "angle": views.append({"shot": s["id"], "code": code, "phrase": None, "word": first_word, "t0": s0})
            elif it["key"] == "cut": views.append({"shot": s["id"], "code": code, "phrase": ph, "word": t, "t0": round(max(s0, t - CUT_LEAD), 3)})
    moves, folded = [], []
    for v in views:                                                            # the angle folds into a cut on the shot's first word
        if v["phrase"] is None and any(w["shot"] == v["shot"] and w["phrase"] and abs(w["word"] - v["word"]) < 0.05 for w in views):
            c = next(w for w in views if w["shot"] == v["shot"] and w["phrase"] and abs(w["word"] - v["word"]) < 0.05)
            c["t0"] = v["t0"]; folded.append(v); moves.append(f"{v['shot']}/{v['code']} folded: its first cut ({c['code']}) lands on the shot's first word")
    views = sorted([v for v in views if v not in folded], key=lambda v: v["t0"])
    for v in views: v["slip"] = 0.0
    lens = lambda: [(views[i + 1]["t0"] if i + 1 < len(views) else END) - v["t0"] for i, v in enumerate(views)]
    for _ in range(4):
        Ls = lens()
        for i, v in enumerate(views):
            if Ls[i] >= MINV - 0.005: continue
            need = MINV - Ls[i]
            if i:
                give = min(EARLY + min(0, v["slip"]) if v["slip"] <= 0 else 0, need, max(0, v["t0"] - views[i - 1]["t0"] - MINV))
                if give > 0.01: v["t0"] = round(v["t0"] - give, 3); v["slip"] = round(v["slip"] - give, 3); need -= give
            if need > 0.01 and i + 1 < len(views):
                nx = views[i + 1]; nlen = (views[i + 2]["t0"] if i + 2 < len(views) else END) - nx["t0"]
                late = min(LATE - max(0, nx["slip"]) if nx["slip"] >= 0 else 0, need, max(0, nlen - MINV))
                if late > 0.01: nx["t0"] = round(nx["t0"] + late, 3); nx["slip"] = round(nx["slip"] + late, 3)
            Ls = lens()
        if all(x >= MINV - 0.005 for x in Ls): break
    for v in views:
        d = v["t0"] - v["word"]                                                 # vs the word itself (a plain cut is 0.08 s ahead of it)
        if v["slip"] < 0: moves.append(f"{v['shot']}/{v['code']} starts {-d:.2f} s before its word (slipped {-v['slip']:.2f} s early for 1.85 s)")
        if v["slip"] > 0: moves.append(f"{v['shot']}/{v['code']} cut lands {d:+.2f} s from its word (slipped {v['slip']:.2f} s late so the view before keeps 1.85 s)")
    Ls = lens(); needs = []
    for i, v in enumerate(views):
        if Ls[i] < MINV - 0.005:
            needs.append({"shot": v["shot"], "code": v["code"], "phrase": v["phrase"] or "(the shot's first words)", "len": round(Ls[i], 2), "short_by": round(MINV - Ls[i], 2),
                          "line": next((c["line"] for c in CUES if c["shot"] == v["shot"] and c.get("code") == v["code"]), LB[v["shot"]][0]["id"])})
    return {"ep": str(EP), "act": act, "take": str(take), "words": str(wp), "tempo": tp, "words_scaled": scaled, "offset": OFF, "take_dur": round(TD, 3), "END": END,
            "chapters": chapters, "shots": SPAN, "left_out": left_out,
            "lines": {L["id"]: {k: L[k] for k in ("shot", "text", "t0", "t1", "words", "heard")} for L in LINES if L["in_take"]},
            "cues": CUES, "views": {f"{v['shot']}/{v['code']}": {"t0": v["t0"], "word": v["word"], "slip": v["slip"], "phrase": v["phrase"]} for v in views},
            "folded": [f"{v['shot']}/{v['code']}" for v in folded], "needs_pause": needs, "moves": moves, "misheard": misheard, "warn": warn}

def voice_wav(TM, out, sr=24000):
    """the take as the sketch's voice track: HEAD s of silence, the take, then silence to END (mono, 24 kHz like the per-line sketches)"""
    import numpy as np, soundfile as sf
    a = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", TM["take"], "-ac", "1", "-ar", str(sr), "-f", "f32le", "-"], capture_output=True, check=True).stdout, np.float32)
    buf = np.zeros(int(TM["END"] * sr), np.float32); i = int(TM["offset"] * sr); buf[i:i + len(a)] = a[: len(buf) - i]
    sf.write(out, buf, sr)

def report(TM):
    W = json.loads(pathlib.Path(TM["words"]).read_text()); k = 1 / TM["tempo"] if TM["words_scaled"] else 1
    print(f"act {TM['act']} take {pathlib.Path(TM['take']).name}: {TM['take_dur']:.1f} s, words {pathlib.Path(TM['words']).name}" + (f" (raw take: times / {TM['tempo']})" if TM["words_scaled"] else "")
          + f", {len(TM['lines'])} lines, {len(TM['shots'])} shots, {len(TM['views'])} views, END {TM['END']:.1f} s")
    if TM["left_out"]: print(f"not in the take (left out): {', '.join(TM['left_out'])}")
    if TM["misheard"]: print(f"heard differently ({len(TM['misheard'])}, script~heard): {' '.join(TM['misheard'])}")
    for w in TM["warn"]: print("WARN", w)
    for m in TM["moves"]: print("move", m)
    if TM["needs_pause"]:
        print(f"needs a [short pause] ({len(TM['needs_pause'])}):")
        for n in TM["needs_pause"]: print(f"  {n['shot']}/{n['code']} on \"{n['phrase']}\" (line {n['line']}): {n['len']:.2f} s on screen, {n['short_by']:.2f} s short of {MINV}")
    else: print("needs a [short pause]: none (every view has its 1.85 s)")

if __name__ == "__main__":
    a = sys.argv[1:]
    if a and a[0] == "_whisper": _whisper(*a[1:3], a[3] if len(a) > 3 else ""); sys.exit()
    if len(a) < 2 or "--take" not in a: sys.exit(__doc__)
    EP = pathlib.Path(a[0]).resolve(); act = int(a[a.index("--act") + 1]) if "--act" in a else 1
    opt = lambda k: a[a.index(k) + 1] if k in a else None
    TM = timing(EP, act, opt("--take"), opt("--words"), opt("--tempo"))
    O = pathlib.Path(opt("--out")).resolve() if opt("--out") else EP / "sketch" / f"act{act}"; O.mkdir(parents=True, exist_ok=True)
    (O / "timing.json").write_text(json.dumps(TM, ensure_ascii=False, indent=1)); report(TM); print("->", O / "timing.json")
