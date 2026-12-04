"""vid4 host format: one part's timeline from script.txt + the scratch voice (voice/words.json, durations.json) -> <part>/timeline.js.
Lines play one after another with Finn's short pauses; every @cut lands on its phrase's first word; each view lasts >= 1.85 s
(a short view starts up to 0.6 s early, then the next cut slips up to 0.9 s late, else the view is folded into its neighbour and
listed); page slides (0.24 s) between places, page turns (0.6 s) at chapters and wherever the part plan asks; Style D subtitles
(<= 42 characters a subtitle, numerals, one or two per view so a subtitle never runs over a cut and is up long enough to read).
usage (from Animation/):  .venv/bin/python "2D/Billion Counter/vid4 (Anthropic)/host/build_timeline.py" p1"""
import sys, json, pathlib, re, difflib
HOST = pathlib.Path(__file__).resolve().parent; EP = HOST.parent; ROOT = HOST.parents[3]
sys.path.insert(0, str(ROOT / "_shared" / "toolkit")); import scriptfmt
sys.path.insert(0, str(HOST / "voice")); from make_voice_say import spoken   # the same spoken forms as the voice
PART = sys.argv[1]; P = json.loads((HOST / PART / "part.json").read_text())
S = scriptfmt.parse((EP / "script.txt").read_text()); SH = [s for s in S["shots"] if s["id"] in P["shots"]]
WORDS = json.loads((HOST / "voice" / "words.json").read_text()); DUR = json.loads((HOST / "voice" / "durations.json").read_text())
MINV, EARLY, LATE = 1.85, 0.6, 0.9
norm = lambda s: re.sub(r"[^a-z0-9']", "", s.lower().replace("’", "'"))
toks = lambda s: [w for w in re.split(r"[\s\-–—]+", s) if norm(w)]

ONES = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split()
TENS = "_ _ twenty thirty forty fifty sixty seventy eighty ninety".split()
def say_int(n):
    if n < 20: return ONES[n]
    if n < 100: return TENS[n // 10] + ("" if n % 10 == 0 else " " + ONES[n % 10])
    if n < 1000: return ONES[n // 100] + " hundred" + ("" if n % 100 == 0 else " " + say_int(n % 100))
    return say_int(n // 1000) + " thousand" + ("" if n % 1000 == 0 else " " + say_int(n % 1000))
SOUNDS_LIKE = {"break": "brake", "check": "cheque", "freed": "Fried"}   # whisper's spelling of a script word
def canon(w):
    """a whisper word in the script's spoken form, so it lines up with the script: since the ElevenLabs voice (27 Nov 2026) reads digits
    itself, whisper writes "2022", "$124", "GPT-3" where the script side says "twenty twenty-two", "one hundred twenty-four", "G P T three"."""
    core = re.sub(r"[^\w$'\-]", "", w); key = core.lower()
    if key in SOUNDS_LIKE: return SOUNDS_LIKE[key]
    m = re.fullmatch(r"\$?(\d{1,3}(?:,\d{3})*|\d+)", core)
    if m and not (len(m.group(1)) == 4 and 1900 <= int(m.group(1)) <= 2099): return say_int(int(m.group(1).replace(",", "")))
    return spoken(core)

def word_times(lid, text):
    """script words of a line (spoken forms folded back) -> [(script word, t0, t1)] aligned to whisper's words; unmatched words interpolated"""
    sw = toks(text); sp = [toks(spoken(w)) or [w] for w in sw]                       # each script word -> its spoken tokens
    flat = [(i, norm(x)) for i, xs in enumerate(sp) for x in xs]
    ww = [(norm(x), a, b) for w, a, b in WORDS[lid] for x in toks(canon(w)) if norm(x)]
    sm = difflib.SequenceMatcher(a=[f for _, f in flat], b=[x for x, *_ in ww], autojunk=False); T = [None] * len(flat)
    for blk in sm.get_matching_blocks():
        for j in range(blk.size): T[blk.a + j] = ww[blk.b + j][1:]
    known = [k for k, v in enumerate(T) if v]; end = DUR[lid]
    for k in range(len(T)):
        if T[k]: continue
        lo = max([j for j in known if j < k], default=None); hi = min([j for j in known if j > k], default=None)
        a = T[lo][1] if lo is not None else 0.0; b = T[hi][0] if hi is not None else end
        n0 = lo if lo is not None else -1; n1 = hi if hi is not None else len(T)
        f0 = (k - n0) / (n1 - n0); f1 = (k + 1 - n0) / (n1 - n0); T[k] = (a + (b - a) * f0, a + (b - a) * f1)
    out = []
    for i, w in enumerate(sw):
        ks = [k for k, (j, _) in enumerate(flat) if j == i]; out.append((w, T[ks[0]][0], T[ks[-1]][1]))
    return out

# ---- the lines, back to back ----
GAP_IN, GAP_SHOT, GAP_CH, LEAD = P.get("gap_in", 0.15), P.get("gap_shot", 0.25), P.get("gap_chapter", 0.6), P.get("lead", 0.5)   # 27 Nov owner: "pauses between lines a bit long" (were 0.3 / 0.45 / 0.9)
t = LEAD; VO = {}; LINES = []; ALLW = []; prev_ch = None; extra = P.get("pause_after", {})
for s in SH:
    if prev_ch is not None: t += GAP_CH if s["chapter"] != prev_ch or s["id"] in P.get("turns", []) else GAP_SHOT
    n = 0
    for k, it in s["items"]:
        if k != "line": continue
        n += 1; lid = f"{s['id']}_{n}"
        if n > 1: t += GAP_IN
        VO[lid] = round(t, 3); wt = word_times(lid, it["text"])
        for w, a, b in wt: ALLW.append([w, round(t + a, 3), round(t + b, 3), lid, s["id"]])
        LINES.append([lid, s["id"], round(t, 3), round(t + DUR[lid], 3), it["text"]]); t += DUR[lid] + extra.get(lid, 0)
    prev_ch = s["chapter"]
END = round(t + P.get("tail", 1.2), 3)

def phrase_at(shot, phrase):
    ph = [norm(w) for w in toks(phrase)]; ws = [w for w in ALLW if w[4] == shot]
    for i in range(len(ws) - len(ph) + 1):
        if all(norm(ws[i + j][0]) == ph[j] for j in range(len(ph))): return ws[i][1]
    poss = lambda w: re.sub(r"'s$", "", w)   # 27 Nov (Part 3): a cut phrase may stop before a possessive ("Katy Perry" -> "Katy Perry's"); only tried when no exact match
    for i in range(len(ws) - len(ph) + 1):
        if all(poss(norm(ws[i + j][0])) == poss(ph[j]) for j in range(len(ph))): return ws[i][1]
    raise SystemExit(f"phrase not found in {shot}: {phrase!r}")

# ---- views: each shot's @angle at its start, each @cut on its phrase (part.json may add, drop or move views) ----
PH = {}; views = []
for s in SH:
    first = next(l for l in LINES if l[1] == s["id"]); t0 = first[2]
    ang = next((it for k, it in s["items"] if k == "dir" and it["key"] == "angle"), None)
    vid = re.match(r"\[(\w+)\]", ang["value"]).group(1) if ang else s["id"]
    views.append([vid, t0, s["id"]])
    for k, it in s["items"]:
        if k != "dir" or not it.get("phrase"): continue
        tt = phrase_at(s["id"], it["phrase"]); PH[s["id"] + "|" + it["phrase"]] = round(tt, 3)
        if it["key"] == "cut": views.append([re.match(r"\[(\w+)\]", it["value"]).group(1), tt, s["id"]])
for vid, (shot, phrase) in P.get("add_views", {}).items(): tt = phrase_at(shot, phrase); views.append([vid, tt, shot]); PH[shot + "|" + phrase] = round(tt, 3)
for shot, phrase in P.get("phrases", []): PH[shot + "|" + phrase] = round(phrase_at(shot, phrase), 3)
views = [v for v in views if v[0] not in P.get("drop_views", [])]
views.sort(key=lambda v: v[1]); moved = []
# shots that open on a cut phrase: the @angle view and the cut share a time -> keep the cut
ded = []
for v in views:
    if ded and abs(ded[-1][1] - v[1]) < 0.05: moved.append(f"{ded[-1][0]} folded: its first cut lands on the shot's first word ({v[0]})"); ded[-1] = v
    else: ded.append(v)
views = ded
# the first view of a shot starts in the pause before its first line (0.15 s before it, never before the previous line ends + 0.12 s)
for i, v in enumerate(views):
    if i and v[2] != views[i - 1][2]:
        prev_end = max(l[3] for l in LINES if l[1] == views[i - 1][2]); v[1] = round(min(v[1], max(prev_end + 0.12, v[1] - 0.15)), 3)   # in the pause, just before the new line
views[0][1] = 0.0
# transitions before the views that change place or chapter: [kind, length]
place_of = {s["id"]: s["plate"] for s in SH}; chap_of = {s["id"]: s["chapter"] for s in SH}
for i, v in enumerate(views):
    if not i or v[2] == views[i - 1][2]: v.append(None); continue
    a, b = views[i - 1][2], v[2]
    kind = "turn" if chap_of[a] != chap_of[b] or b in P.get("turns", []) else ("slide" if place_of[a] != place_of[b] else None)
    v.append(kind)
# minimum view length
# 27 Nov (Part 3): a view's length ends where the NEXT view's transition starts (a page slide/turn takes its 0.24/0.6 s from this view)
def lens(): return [((views[i + 1][1] - {"turn": 0.6, "slide": 0.24}.get(views[i + 1][3], 0)) if i + 1 < len(views) else END) - v[1] for i, v in enumerate(views)]
for _ in range(4):
    L = lens()
    for i, v in enumerate(views):
        if L[i] >= MINV - 1e-6 or i == 0: continue
        need = MINV - L[i]; prev_len = v[1] - views[i - 1][1]
        if v[3] is None: give = min(EARLY, need, max(0, prev_len - MINV))
        else:   # 27 Nov (John at 1.16): a view arriving by a turn/slide may start early too, its transition still in the silence
            d = {"turn": 0.6, "slide": 0.24}[v[3]]; pe = max(l[3] for l in LINES if l[1] == views[i - 1][2])
            give = max(0, min(EARLY, need, prev_len - d - MINV, v[1] - d - (pe + 0.12)))
        if give > 0.01: v[1] = round(v[1] - give, 3); moved.append(f"{v[0]} starts {give:.2f} s before its word"); need -= give
        if need > 0.01 and i + 1 < len(views):
            nx = views[i + 1]; nlen = ((views[i + 2][1] if i + 2 < len(views) else END) - nx[1])
            late = min(LATE, need, max(0, nlen - MINV))
            if late > 0.01: nx[1] = round(nx[1] + late, 3); moved.append(f"{nx[0]} cut lands {late:.2f} s after its word"); need -= late
        L = lens()
    if all(x >= MINV - 1e-6 for x in L): break
L = lens(); short = [(v[0], round(L[i], 2)) for i, v in enumerate(views) if L[i] < MINV - 1e-6]
for vid, ln in short:
    i = next(k for k, v in enumerate(views) if v[0] == vid)
    if views[i][3] is None and i: moved.append(f"{vid} ({ln} s) folded into {views[i - 1][0]}"); views.pop(i)
L = lens()
SHOTS = []; TL = {"turn": 0.6, "slide": 0.24}
for i, v in enumerate(views):
    t0, t1 = v[1], (views[i + 1][1] if i + 1 < len(views) else END)
    if v[3]: d = TL[v[3]]; SHOTS[-1][2] = round(t0 - d, 3); SHOTS.append([v[3] + ":" + v[0], round(t0 - d, 3), round(t0, 3)])
    SHOTS.append([v[0], round(t0, 3), round(t1, 3)])
if P.get("open_turn"):   # 27 Nov (Part 2+): the part opens with a page turn FROM the previous part's last page (its own view draws it); needs lead >= 0.7
    assert LEAD >= 0.7, "open_turn needs lead >= 0.7 (the 0.6 s turn ends before the first word)"
    SHOTS[0][1] = 0.6; SHOTS.insert(0, ["turn:" + SHOTS[0][0], 0.0, 0.6])

# ---- subtitles: Style D, <= 42 characters, hard sentence breaks, numerals, split at cuts ----
NUM = [(r"one hundred twenty-four million dollars", "$124 million"), (r"five hundred eighty million", "$580 million"), (r"Five hundred million", "$500 million"),
       (r"a billion dollars", "$1 billion"), (r"six senior", "6 senior"), (r"Four years", "4 years"), (r"Five chapters, five clues", "5 chapters, 5 clues"),
       (r"Clue one", "Clue 1")] + [tuple(x) for x in P.get("numerals", [])]
cut_times = sorted(s[1] for s in SHOTS)
TOK = []; TOKS_BY_SHOT = {}                                # every spoken word (number phrases merged into one token), in order
for lid, shot, a, b, text in LINES:
    ws = [w for w in ALLW if w[3] == lid]; toks_ = [[w[0], w[1], w[2]] for w in ws]
    parts = re.split(r"([\s\-–—]+)", text); seps = []                # keep the script's hyphens and dashes for the subtitles
    for k in range(0, len(parts), 2):
        if norm(parts[k]): seps.append(parts[k + 1] if k + 1 < len(parts) else " ")
    if len(seps) == len(toks_):
        for tk, sp in zip(toks_, seps):
            if "-" in sp and not sp.strip(" -"): tk[0] += "-"         # glued: "co-founder", "Bankman-Fried"
            elif "—" in sp or "–" in sp: tk[0] += " —"
    for pat, rep in NUM:
        ptoks = toks(pat); n = len(ptoks)
        for i in range(len(toks_) - n + 1):
            if all(norm(toks_[i + j][0]) == norm(ptoks[j]) for j in range(n)):
                toks_[i:i + n] = [[rep + (toks_[i + n - 1][0][-1] if toks_[i + n - 1][0][-1:] in ",.?!:;" else ""), toks_[i][1], toks_[i + n - 1][2]]]; break
    TOK += toks_; TOKS_BY_SHOT.setdefault(shot, []).extend(toks_)
# Subtitles follow the sentences (<= 42 characters, break after . ? ! first, then , ; :) and may stay up across a camera cut inside
# the same place block (between page turns / slides), like the kit demo's lines; they never cross a page turn or slide. Each stays up long enough to read (>= 1 s, <= 17 characters a second): the scratch voice speaks ~18 characters a
# second, so a subtitle may run a little behind the words and catch up in the pauses (26 Nov: per-view subtitles left fragments
# up 0.2-0.6 s, and no cut placement could make them readable).
def beat_span(shot):                                       # the place block holding this beat: from the transition before it to the next one
    i = views.index(next(x for x in views if x[2] == shot)); j = i
    while i and not views[i][3]: i -= 1
    j += 1
    while j < len(views) and not views[j][3]: j += 1
    return views[i][1], (views[j][1] - TL[views[j][3]] if j < len(views) else END)
SUBS = []; SUBWARN = []; SPAN = {}
BLOCKS = {}
J = lambda c: re.sub(r"- ", "-", " ".join(x[0] for x in c))   # glue hyphenated words back
for shot in dict.fromkeys(l[1] for l in LINES): sp = beat_span(shot); SPAN[shot] = (round(sp[0], 3), round(sp[1], 3)); BLOCKS.setdefault(sp, []).append(shot)
for (t0b, t1b), shots_ in BLOCKS.items():
    chunks, cur, shot = [], [], "/".join(shots_)
    for sh_ in shots_:
      if cur: chunks.append(cur); cur = []                  # a new beat starts a new subtitle
      for w in TOKS_BY_SHOT[sh_]:
          if cur and len(J(cur + [w])) > 42:
              j = max((i for i in range(1, len(cur)) if re.search(r"[,;:]$", cur[i - 1][0])), default=None)   # rebalance at the last comma
              if j and len(J(cur[j:] + [w])) <= 42: chunks.append(cur[:j]); cur = cur[j:]
              else: chunks.append(cur); cur = []
          cur.append(w)
          if re.search(r"[.?!]$", w[0]) and len(J(cur)) >= 12: chunks.append(cur); cur = []   # sentence ends a subtitle (tiny ones join the next)
    if cur: chunks.append(cur)
    out = []
    for c in chunks:
        txt = J(c); need = max(1.0, len(txt) / 17)
        st = max(t0b, c[0][1] - 0.1, out[-1][1] if out else t0b); out.append([st, max(st + need, c[-1][2] + 0.3), txt])
    for i in range(len(out) - 1): out[i][1] = max(out[i][1], out[i + 1][0]) if out[i + 1][0] - out[i][1] < 0.5 else out[i][1]   # no blink between two subtitles
    if out and out[-1][1] > t1b - 0.02:                    # running late: squeeze back from the end of the beat, never under the reading time
        out[-1][1] = t1b - 0.02
        for i in range(len(out) - 1, -1, -1):
            need = max(1.0, len(out[i][2]) / 17)
            if out[i][1] - out[i][0] < need: out[i][0] = out[i][1] - need
            if i and out[i - 1][1] > out[i][0]: out[i - 1][1] = out[i][0]
    for x in out:
        if x[1] - x[0] < max(1.0, len(x[2]) / 17) - 0.01 or x[0] < t0b - 0.01: SUBWARN.append(f"{x[0]:.2f} '{x[2]}' up {x[1] - x[0]:.2f} s in beat {shot}")
        SUBS.append([round(x[0], 3), round(x[1], 3), x[2]])
# report
L = [round(s[2] - s[1], 2) for s in SHOTS if ":" not in s[0]]
out = HOST / PART / "timeline.js"
js = ["// generated by host/build_timeline.py " + PART + " from script.txt + voice/words.json: do not edit by hand (edit " + PART + "/part.json)",
      "const VO = " + json.dumps(VO) + ";", "const END = " + json.dumps(END) + ";", "const SHOTS = " + json.dumps(SHOTS) + ";",
      "const PH = " + json.dumps(PH) + ";", "const WORDS = " + json.dumps([w[:3] for w in ALLW]) + ";", "const LINES = " + json.dumps([l[:4] for l in LINES]) + ";",
      "const SUBS = " + json.dumps(SUBS, ensure_ascii=False) + ";", "const BEATS = " + json.dumps(SPAN) + ";"]
out.write_text("\n".join(js) + "\n")
(HOST / PART / "timeline_report.txt").write_text("\n".join([f"END {END} s, {len(L)} views, shortest {min(L)} s, median {sorted(L)[len(L)//2]} s",
    "subtitle warnings: " + str(SUBWARN), "views under 1.85 s: " + str([(s[0], round(s[2]-s[1], 2)) for s in SHOTS if ':' not in s[0] and s[2]-s[1] < MINV - 1e-6])] + moved +
    [f"{s[0]:22s} {s[1]:7.2f} {s[2]:7.2f} {s[2]-s[1]:5.2f}" for s in SHOTS]) + "\n")
print(f"{PART}: END {END:.1f} s, {len(L)} views (shortest {min(L):.2f} s), {len(SUBS)} subtitles ({len(SUBWARN)} warnings), {len(moved)} timing moves -> {out}")
