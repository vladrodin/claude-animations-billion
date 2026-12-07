"""ROUGH ACT SKETCH, step 2: script.txt -> a very rough marker sketch video, one act at a time (PIPELINE_HOST.md §7 step 2,
owner 28 Nov 2026: the script gate is a watch, not a read). Step 1 is the free voice: kit_b/sketch_voice.py.

usage (from Animation/):
  .venv/bin/python "2D/Billion Counter/kit_b/sketch.py" build  <ep> --act N        -> <ep>/sketch/actN/ (page.html, sk.js, voice.wav, views.txt)
  .venv/bin/python "2D/Billion Counter/kit_b/sketch.py" stills <ep> --act N        -> one still per view + look.py sheets in sketch/actN/stills/
  .venv/bin/python "2D/Billion Counter/kit_b/sketch.py" render <ep> --act N [--pages 2]   -> <ep>/sketch/actN.mp4 (1080p30, voice only)
  add --est to any of them to time the sketch from the text (170 wpm, silent voice.wav) before any voice exists (vid5, 5 Dec).
  add --take [<act take at 1.2x>.mp3] [--words <json>] [--out <dir>] to time it from the act's ONE Fish take (6 Dec, PIPELINE_HOST §7
  step 3): kit_b/build_timeline.py lines the take's whisper words up with the act's lines; every cue lands on its word, the 1.85 s
  shortest view keeps its early/late slip, and the take itself is voice.wav. Writes <out>/timing.json too and lists every view that
  "needs a [short pause]". --take alone finds the act's take (build_timeline.find_take); shots the take doesn't cover are left out.
  --out <dir> puts the sketch there instead of <ep>/sketch/actN/ (render: the mp4 is <dir>.mp4).
Acts: act 1 = the chapters before ACT I plus ACT I (the cold open rides with Act I); act k = the k-th "ACT" chapter ("ACT II · ..." or,
from vid5, a numbered chapter "2 · ..."); chapters after the last act chapter (the End) ride with the last act.
Money kit (vid5+, kit_b/ledger.js; sketch.py money()): RAISED / SPEND @counter values carry every earlier entry; @mark "PROMISED ..." lines
feed the ledger's pencil strip (not written as marks); a "full-size ledger" view makes it big (o.big) until the next other view; the
burn meter clicks on at @gag burn-meter plant, takes its sticky note / peel / race / bolted-to-podium / huge states from the views and
@action words, and its "on the meter" @mark becomes the end receipt (rate x runtime); "under the meter" tags sit above it; the
runway clock is an empty face on "clock face with no hands" views and runs from "hands spin" to "hands stop on JULY 2028".

What a view shows (kit_b/sketch.js): every @angle / @cut is one view, cut on the first word of its phrase (word times from the free
voice's medium.en transcript, sketch/voice_free/words.json). The place from the shot's plate (kit places.js, map below), the people the
view names (rig.js figures with their name over the head; faceless when @cast says so), the key prop named in the view's text (a keyword
table in sketch.js), the view's CAPS / quoted tags, each @mark written on at its word, the ledger counter (@counter, carried across acts),
@turn chapter titles, [card] cards, and the host where @host puts him (his page, pop-in, guide, margin note). A view the kit can't draw
is a labelled box with a stick figure, never a blank. A small grey line at the bottom says what the finished view will show.
No acting, camera moves, designed sounds or music: plain cuts on the voice. Optional per-episode overrides: <ep>/sketch/views.json
  {"places": {"plate": "kitplace"}, "views": {"<view code>": {"prop": "cheque", "who": ["Dario"], "frame": "close", "tags": ["..."]}}}
"""
import sys, json, re, pathlib, subprocess, difflib, os
HERE = pathlib.Path(__file__).resolve().parent; ROOT = HERE.parents[2]
sys.path.insert(0, str(ROOT / "_shared" / "toolkit")); import scriptfmt
from voice_edges import words as spoken_words
import soundfile as sf, numpy as np

HEAD, LINE_GAP, SHOT_GAP, TAIL = 0.6, 0.3, 0.55, 1.2
PLACE_MAP = {"research_lab": "lab", "anthropic_office": "office", "wall_street": "trading", "crypto_exchange": "exchange", "server_hall": "serverhall",
             "courtroom": "courtroom", "pentagon_hall": "govroom", "news_desk": "newsroom", "record_studio": "studio", "message_board": "forum",
             "nasdaq_tower": "tower", "hq_street": "officefront", "host_page": "page", "clue_page": "clue",
             "openai_office": "office", "board_room": "boardroom", "court_room": "courtroom", "gov_hall": "govroom", "test_lab": "lab", "trading_floor": "trading"}
KIT_PLACES = ["office", "street", "stage", "bank", "lab", "courtroom", "newsroom", "boardroom", "trading", "govroom", "corridor", "exchange", "tower",
              "serverhall", "studio", "forum", "officefront"]
NUMW = {"two": 2, "three": 3, "four": 4, "five": 5, "six": 6, "seven": 7, "eight": 8, "nine": 9, "ten": 10}

def acts_of(S):
    chs = list(dict.fromkeys(s["chapter"] for s in S["shots"])); act_i = [i for i, c in enumerate(chs) if c.upper().startswith("ACT") or re.match(r"\d", c)]   # "ACT II · ..." (vid4) or "2 · ..." (vid5)
    out = {}
    for i, c in enumerate(chs):
        k = sum(1 for j in act_i if j <= i) or 1
        out.setdefault(k, []).append(c)
    return out

def toks(s): return [w for w in spoken_words(s.replace("-", " "))]

def phrase_time(phrase, line, words, t0, dur):
    """seconds of the phrase's first word inside a line placed at t0: whisper word times, else the phrase's place in the text"""
    P = toks(phrase)
    if words and P:
        W = [(x, s) for w, s, e in words for x in toks(w)]
        hw = [x for x, _ in W]
        like = lambda x, p: x == p or difflib.SequenceMatcher(a=x, b=p).ratio() >= 0.75
        for j in range(len(P)):   # anchor on the phrase's first word, else on a later one (whisper hears "John Tallon" for "Jaan Tallinn")
            for i in range(j, len(hw)):
                if all(i + k < len(hw) and like(hw[i + k], p) for k, p in enumerate(P[j:j + 3])):
                    return round(t0 + W[i - j][1], 2), "word"
    i = re.sub(r"[^a-z0-9 ]", "", line.lower()).find(re.sub(r"[^a-z0-9 ]", "", phrase.lower()))
    return round(t0 + max(0, i) / max(1, len(line)) * dur, 2), "text"

def caps_tags(desc):
    out = [q for q in re.findall(r'"([^"]+)"', desc)]
    for m in re.finditer(r"\$?[A-Z0-9][A-Z0-9$,.·'’&/+=×? -]*[A-Z0-9?]", re.sub(r'"[^"]*"', "", desc)):
        s = m.group(0).strip(" ,.-")
        if len(re.findall(r"[A-Z]", s)) >= 2 or re.search(r"\d{3,}", s): out.append(s)
    seen = []
    for s in out:
        if s not in seen and not any(s in o for o in seen): seen.append(s)
    return seen

def cast_of(shot_cast, header_cast):
    """the shot's @cast -> [{name, label, faceless}] + a count of unnamed extras ("five colleagues")"""
    people, extra = [], 0
    for full in header_cast:
        first, last = full.split()[0], full.split()[-1]
        if re.search(rf"\b({re.escape(first)}|{re.escape(last)})\b", shot_cast):
            people.append({"name": full, "label": first.upper() if first not in ("Judge",) else last.upper(), "faceless": "faceless" in shot_cast.lower() and last in shot_cast})
    for w, n in NUMW.items():
        if re.search(rf"\b{w}\b (colleagues|people|figures|others|staff|investors|researchers)", shot_cast.lower()): extra += n
    return people, extra

EST_WPM = 170   # --est: no voice yet; vid5 v1.2 reads 2,313 words in ~13:37 (~170 wpm, the 1.2x act takes)
def est_dur(text): return len(toks(text)) / (EST_WPM / 60) + 0.15
norm = lambda x: re.sub(r"[^a-z0-9]", "", x.lower())

def est_abs(S):
    """the whole script on one clock, timed from the text (EST_WPM): shot id -> (start, [(text, t0, dur)]), total runtime.
    Used for the money states that sit in other acts (the burn meter's click-on, the sticky note) and the receipt's runtime."""
    t, pos = HEAD, {}
    for s in S["shots"]:
        s0, L = t, []
        for k, it in s["items"]:
            if k == "line": d = est_dur(it["text"]); L.append((it["text"], t, d)); t += d + LINE_GAP
            elif k == "pause": t += float(it) if isinstance(it, (int, float)) else 0.4
        t += SHOT_GAP - LINE_GAP; pos[s["id"]] = (s0, L)
    return pos, round(t + TAIL, 2)

LIO_ROW = re.compile(r"^\s*(RAISED|SPEND|SPENT|OUT|CASH LEFT|PROMISED)\b", re.I)
def money(S, shots, SPAN, LINES, WT, views, marks):
    """vid5's money kit (kit_b/ledger.js) from the script: the PROMISED strip, the big ledger (end_cash), the burn meter's states
    (@gag burn-meter plant + the @action / view words), the runway clock (the empty faces, the run at end_cash). Times are this
    act's; a state in another act is placed by est_abs (its own act's real voice is not read here)."""
    ids = {s["id"] for s in shots}; pos, total = est_abs(S); a0 = pos[shots[0]["id"]][0] - HEAD
    def T(sid, ph=None):
        if sid in ids:
            if ph:
                for x in LINES[sid]:
                    if norm(ph) in norm(x["text"]): return phrase_time(ph, x["text"], WT.get(x["id"]), x["t0"], x["t1"] - x["t0"])[0]
            return SPAN[sid][0]
        s0, L = pos[sid]
        if ph:
            for text, t0, d in L:
                i = norm(text).find(norm(ph))
                if i >= 0: return round(t0 + i / max(1, len(norm(text))) * d - a0, 2)
        return round(s0 - a0, 2)
    def dirs(s): return [it for k, it in s["items"] if k == "dir"]
    def act_of(s): return next((it["value"] for it in dirs(s) if it["key"] == "action"), "")
    def cuts(s):
        for it in dirs(s):
            if it["key"] in ("angle", "cut"):
                m = re.match(r"\[(\w+)\]\s*\w+:\s*(.*)", it["value"]); yield it["phrase"] if it["key"] == "cut" else None, (m.group(2) if m else it["value"])
    M = {"io": any(LIO_ROW.match(it["fmt"]["new"]) for s in S["shots"] for it in dirs(s) if it["key"] == "counter")}
    # PROMISED @mark lines -> the pencil strip; earlier acts' promises are already on it
    M["promised"] = []
    for s in S["shots"]:
        for it in dirs(s):
            if it["key"] == "mark" and re.match(r"PROMISED\b", it["fmt"].get("text") or "", re.I):
                if s["id"] in ids: M["promised"].append({"t": T(s["id"], it["phrase"]), "v": it["fmt"]["text"]})
                elif T(s["id"]) < 0: M["promised"].append({"t": -1e9, "v": it["fmt"]["text"]})
    # the burn meter
    plant = [(s, it) for s in S["shots"] for it in dirs(s) if it["key"] == "gag" and it["fmt"].get("name") == "burn-meter" and it["fmt"].get("mode") == "plant"]
    if plant:
        s, it = plant[0]; B = {"on": T(s["id"], it["phrase"]), "rate": 1427, "end": total, "race": []}
        for s in S["shots"]:
            nxt = S["shots"][S["shots"].index(s) + 1]["id"] if s is not S["shots"][-1] else None
            s1 = SPAN[s["id"]][1] if s["id"] in ids else (T(nxt) if nxt else total - a0)
            for ph, desc in cuts(s):
                if re.search(r"sticky note over the meter", desc, re.I) and "sticky" not in B:
                    B["sticky"] = [round(T(s["id"], ph) + 0.25, 2), 1e9]; q = re.search(r'"([^"]+)"', desc); B["stickyText"] = q.group(1) if q else "LATER"
                if re.search(r"\bmeter\b.*\bhuge\b|\bmeter\b.*\b(big|grows)\b", desc, re.I) and "big" not in B: B["big"] = round(T(s["id"], ph) + 0.2, 2)
            a = act_of(s)
            if "sticky" in B and re.search(r"peels? the .*sticky note off the meter", a, re.I):
                B["sticky"][1] = round(T(s["id"]) + 0.4, 2)
                if re.search(r"\bracing\b", a, re.I): B["race"].append([B["sticky"][1], s1])
            if re.search(r"bolted to .*podium", a, re.I): B["bolted"] = [T(s["id"]), s1]
            for it in dirs(s):
                if it["key"] == "mark" and re.search(r"\bon the meter\s*$", it["value"], re.I): B["final"] = T(s["id"], it["phrase"])
        for v in views:
            if re.search(r"\b(meter|digits)\b[^;]*\b(blur\w*|races?|racing)\b|\bracing meter\b", v["desc"], re.I): B["race"].append([v["t0"], v["t1"]])
        B["race"].sort(); M["burn"] = B
        # 7 Dec (owner: "Show only on beats"): the corner meter is on screen only in the shots that hold a burn-meter @gag
        # (plant + pays); sketch.js slides it in at the shot's start and away after its end (STAGING "Pace": no plain-cut exits)
        B["show"] = [[SPAN[s["id"]][0], SPAN[s["id"]][1]] for s in shots
                     if any(it["key"] == "gag" and it["fmt"].get("name") == "burn-meter" for it in dirs(s))]
    # marks the money kit draws itself (not the overlay's big coral write-on)
    M["meterTags"] = [{"t": m["t"], "text": m["text"], "t1": SPAN[m["shot"]][1]} for m in marks if m["t"] >= 0 and re.search(r"\b(under|above) the meter\b", m["value"], re.I)]
    M["ledgerNotes"] = [{"t": m["t"], "text": m["text"], "t1": SPAN[m["shot"]][1]} for m in marks if not re.match(r"PROMISED\b", m.get("text") or "", re.I) and re.search(r"under the ledger", m["value"], re.I)]
    gone = lambda m: re.match(r"PROMISED\b", m.get("text") or "", re.I) or re.search(r"\b(under|above|on) the meter\s*$|under the ledger", m["value"], re.I)
    # the big ledger (end_cash): from the first full-size ledger view, back to the corner at the next view that isn't one
    LV = r"full-size ledger|ledger in the middle|ledger slides|CASH LEFT writes"
    for i, v in enumerate(views):
        if re.search(LV, v["desc"], re.I):
            back = next((w["t0"] for w in views[i + 1:] if w["shot"] == v["shot"] and not re.search(LV, w["desc"], re.I)), None)
            M["ledgerBig"] = {"at": round(v["t0"] + 0.2, 2), **({"back": back} if back else {})}; break
    # 7 Dec (owner: "Show only on beats"): the RAISED / SPEND ledger slides in just before each @counter move (and each PROMISED
    # write, ledger note, view that shows the ledger, the big ledger), holds ~3 s, slides away; windows merged, this act's clock
    if M["io"]:
        LW = [[T(s["id"], it["phrase"]) - 0.6, T(s["id"], it["phrase"]) + 3.0] for s in shots for it in dirs(s) if it["key"] == "counter"]
        LW += [[p["t"] - 0.6, p["t"] + 3.0] for p in M["promised"] if p["t"] >= 0]
        LW += [[m["t"] - 0.6, max(m["t"] + 3.0, m["t1"])] for m in M["ledgerNotes"]]
        LW += [[v["t0"], v["t1"]] for v in views if re.search(r"\bledger\b|CASH LEFT writes|pencil strip", v["desc"], re.I)]
        if "ledgerBig" in M: LW.append([M["ledgerBig"]["at"] - 0.6, M["ledgerBig"].get("back", 1e9) + 0.6])
        W2 = []
        for a, b in sorted(LW):
            if W2 and a <= W2[-1][1] + 0.8: W2[-1][1] = max(W2[-1][1], b)   # gaps under 0.8 s: stay on, no flicker
            else: W2.append([a, b])
        M["ledgerShow"] = [[round(max(0.0, a), 2), round(b, 2)] for a, b in W2]
    # the runway clock run (end_cash): hands at "hands spin", stop at "hands stop on MONTH YEAR"
    run = next((v for v in views if re.search(r"hands spin", v["desc"], re.I)), None)
    stop = next((v for v in views if re.search(r"hands stop on ([A-Z]+ \d{4})", v["desc"])), None)
    if run and stop: M["clock"] = {"hands": run["t0"], "run": [round(run["t0"] + 0.4, 2), stop["t0"]], "stop": re.search(r"hands stop on ([A-Z]+ \d{4})", stop["desc"]).group(1)}
    return M, [m for m in marks if not gone(m)]

def build(EP, act, est=False, take=None, words=None, out=None):
    S = scriptfmt.parse((EP / "script.txt").read_text()); raw = (EP / "script.txt").read_text()
    TM = None
    if take:   # --take: one act take (kit_b/build_timeline.py) instead of per-line wavs or --est
        sys.path.insert(0, str(HERE)); import build_timeline; TM = build_timeline.timing(EP, act, build_timeline.find_take(EP, act) if take is True else take, words); est = False
        CUE = {(c["shot"], c["phrase"]): c["t"] for c in TM["cues"]}
    header_cast = [x.split("=")[0].strip() for l in raw.splitlines() if l.startswith("# CAST:") for x in l[7:].split("|") if "=" in x]
    if not est and not TM and not (EP / "voices_kai_free.json").exists(): sys.exit("no voices_kai_free.json: voice first (sketch_voice.py), or --est to time the sketch from the text (silent)")
    VD = None if est or TM else EP / json.loads((EP / "voices_kai_free.json").read_text())["voice_dir"]
    WT = json.loads((EP / "sketch/voice_free/words.json").read_text()) if (EP / "sketch/voice_free/words.json").exists() else {}
    if TM: WT = {lid: [[w, round(a - x["t0"], 3), round(b - x["t0"], 3)] for w, a, b in x["words"]] for lid, x in TM["lines"].items()}   # line-relative, as phrase_time wants
    OV = json.loads((EP / "sketch/views.json").read_text()) if (EP / "sketch/views.json").exists() else {}
    pmap = {**PLACE_MAP, **OV.get("places", {})}
    chapters = acts_of(S)[act]; shots = [s for s in S["shots"] if s["chapter"] in chapters]
    if TM: shots = [s for s in shots if s["id"] in TM["shots"]]; chapters = list(dict.fromkeys(s["chapter"] for s in shots))   # only what the take covers
    # the counter carried in from earlier acts
    counter = [{"t": -1, "v": ""}]; carried = []; earlier = []
    for s in S["shots"]:
        if s["chapter"] in chapters: break
        for k, it in s["items"]:
            if k == "dir" and it["key"] == "counter": counter[0]["v"] = it["fmt"]["new"].strip(); earlier.append({"t": -1e9, "v": it["fmt"]["new"].strip()})
            if k == "dir" and it["key"] == "mark" and re.search(r"box \d", it["value"], re.I) and it["fmt"].get("text"):   # clue boxes filled in earlier acts stay filled
                carried.append({"t": -1, "verb": it["fmt"]["verb"], "text": it["fmt"]["text"], "value": it["value"], "shot": s["id"]})
    t, views, lines, marks, hosts, acts_, cards, turns, warn, sr = HEAD, [], [], [], [], [], [], [], [], 24000
    clips = []; SPAN, LINES = {}, {}
    for s in shots:
        s0 = t = TM["shots"][s["id"]][0] if TM else t; L = []
        for k, it in s["items"]:
            if k == "line":
                n = len([x for x in L]) + 1; lid = f"{s['id']}_{n}"; f = VD / f"{lid}.wav" if VD else None
                if TM: x = TM["lines"].get(lid) or {"t0": t, "t1": t}; t = x["t0"]; dur = x["t1"] - x["t0"]; a = None   # a line the take dropped: no time (build_timeline warns)
                elif est: dur = est_dur(it["text"]); a = np.zeros(int(dur * sr), np.float32)
                else: a, sr = sf.read(f, dtype="float32"); dur = len(a) / sr
                L.append({"id": lid, "text": it["text"], "t0": round(t, 2), "t1": round(t + dur, 2), "emo": it.get("emotion"), "pose": it.get("pose"), "speaker": it["speaker"]})
                if a is not None: clips.append((t, a))
                t += dur + LINE_GAP
            elif k == "pause": t += float(it) if isinstance(it, (int, float)) else 0.4
            elif k == "cue" and it.get("kind") == "card": cards.append({"t": round(t, 2), "text": it["text"].replace('\\"', '"'), "shot": s["id"]})
        t += SHOT_GAP - LINE_GAP; s1 = round(t, 2) if not TM else round(TM["shots"][s["id"]][1], 2); lines += L; SPAN[s["id"]] = (round(s0, 2), s1); LINES[s["id"]] = L
        def at(ph):
            if not ph: return s0, "start"
            if TM and (s["id"], ph) in CUE: return CUE[(s["id"], ph)], "word"   # --take: the cue's word in the act take
            for x in L:
                if re.sub(r"[^a-z0-9]", "", ph.lower()) in re.sub(r"[^a-z0-9]", "", x["text"].lower()):
                    return phrase_time(ph, x["text"], WT.get(x["id"]), x["t0"], x["t1"] - x["t0"])
            warn.append(f"{s['id']}: phrase \"{ph}\" is in none of the shot's lines"); return s0, "missing"
        d = {it["key"]: it["value"] for k, it in s["items"] if k == "dir" and not it["phrase"]}
        people, extra = cast_of(d.get("cast", ""), header_cast)
        place = pmap.get(s["plate"], s["plate"] if s["plate"] in KIT_PLACES else None)
        for k, it in s["items"]:
            if k != "dir": continue
            key, ph = it["key"], it["phrase"]
            if key in ("angle", "cut"):
                tt, how = at(ph) if key == "cut" else (s0, "start")
                m = re.match(r"\[(\w+)\]\s*(\w+):\s*(.*)", it["value"]); code, kind, desc = (m.groups() if m else ("view", "Medium", it["value"])); desc = re.sub(r"\s*\([^)]*\)", "", desc).strip()
                if TM and f"{s['id']}/{code}" in TM["folded"]: warn.append(f"{s['id']}/{code}: folded into the shot's first cut (it lands on the shot's first word)"); continue
                if how == "text" and key == "cut" and not est: warn.append(f"{s['id']}/{code}: \"{ph}\" timed from the text (no word times)")
                views.append({"code": code, "kind": kind.lower(), "desc": desc, "t0": max(s0, round(tt - 0.08, 2)), "shot": s["id"], "place": OV.get("views", {}).get(code, {}).get("place", place), "plate": s["plate"],
                              "cast": people, "extra": extra, "castText": d.get("cast", ""), "tags": caps_tags(desc) or [w for w in re.findall(r"[A-Za-z0-9$-]+", ph or "") if len(re.findall(r"[A-Z]", w)) >= 2 and re.search(r"\d", w)], "over": OV.get("views", {}).get(code, {}), "phrase": ph})
                if TM and f"{s['id']}/{code}" in TM["views"]: views[-1]["t0"] = round(TM["views"][f"{s['id']}/{code}"]["t0"], 2)   # the 1.85 s rule's slip (build_timeline)
            elif key == "mark": tt, _ = at(ph); marks.append({"t": tt, "verb": it["fmt"]["verb"], "text": it["fmt"]["text"], "value": it["value"], "shot": s["id"]})
            elif key == "counter": tt, _ = at(ph); counter.append({"t": tt + 0.2, "v": it["fmt"]["new"].strip(), "old": it["fmt"]["old"].strip(), "react": it["fmt"].get("reaction")})
            elif key == "host": tt, _ = at(ph); hosts.append({"t": tt if ph else s0, "where": it["fmt"]["where"], "x": it["fmt"]["x"], "shot": s["id"]})
            elif key == "act": tt, _ = at(ph); acts_ += [{"t": tt, **w} for w in it["fmt"]["who"]]
            elif key == "turn": tt, _ = at(ph); turns.append({"t": tt, "title": it["value"]})
        for x in L:
            if x["speaker"] == "HOST" and x["emo"]: acts_.append({"t": x["t0"], "who": "HOST", "emotion": x["emo"], "pose": x["pose"] or "", "soft": True})
    END = round(t + TAIL, 2) if not TM else round(TM["END"], 2)
    views.sort(key=lambda v: v["t0"])
    for i, v in enumerate(views): v["t1"] = views[i + 1]["t0"] if i + 1 < len(views) else END
    for v in [v for v in views if v["t1"] - v["t0"] < 0.05]: warn.append(f"{v['shot']}/{v['code']}: never on screen (the next view cuts in at once): left out"); views.remove(v)
    short = [v for v in views if v["t1"] - v["t0"] < 0.6]
    for v in short: warn.append(f"{v['shot']}/{v['code']}: on screen only {v['t1'] - v['t0']:.2f} s")
    hosts.sort(key=lambda h: h["t"]); acts_.sort(key=lambda a: a["t"]); marks = carried + marks; marks.sort(key=lambda m: m["t"])
    M, marks = money(S, shots, SPAN, LINES, WT, views, marks)
    if M["io"]: counter = earlier + counter[1:]   # RAISED / SPEND mode: every earlier entry stays on the ledger (tally marks)
    O = pathlib.Path(out).resolve() if out else EP / "sketch" / f"act{act}"; O.mkdir(parents=True, exist_ok=True)
    if TM:
        build_timeline.voice_wav(TM, O / "voice.wav", sr); (O / "timing.json").write_text(json.dumps(TM, ensure_ascii=False, indent=1))
        if TM["left_out"]: warn.insert(0, "not in the take, left out: " + ", ".join(TM["left_out"]))
        warn += TM["warn"] + [f"needs a [short pause]: {n['shot']}/{n['code']} on \"{n['phrase']}\" ({n['line']}): {n['len']:.2f} s, {n['short_by']:.2f} s short" for n in TM["needs_pause"]]
    else:
        buf = np.zeros(int(END * sr), np.float32)
        for st, a in clips: i = int(st * sr); buf[i:i + len(a)] += a[: len(buf) - i]
        sf.write(O / "voice.wav", buf, sr)
    SK = {"END": END, "castAll": header_cast, "pal": OV.get("pal", {}), "views": views, "lines": lines, "marks": marks, "hosts": hosts, "acts": acts_, "cards": cards, "turns": turns, "counter": counter,
          "title": f"Act {act}: " + " + ".join(chapters), "est": est, **M, **({"take": pathlib.Path(TM["take"]).name} if TM else {})}
    (O / "sk.js").write_text("const SK = " + json.dumps(SK, ensure_ascii=False, indent=0) + ";\n")
    rel = "../../../kit_b/" if not out else os.path.relpath(HERE, O) + "/"   # the page sits in <ep>/sketch/actN/ (or --out)
    kit = "".join(f'<script src="{rel}{f}.js"></script>' for f in ["core", "paper", "rig", "marks", "ledger", "stage", "places", "host_outside", "sketch"])
    (O / "page.html").write_text('<!doctype html><html><head><meta charset="utf-8"><style>html,body{margin:0;background:#000}canvas{display:block}</style></head><body>\n'
        f'<canvas id="c" width="1920" height="1080"></canvas>\n{kit}\n<script src="sk.js"></script><script>sketchBoot();</script>\n</body></html>\n')
    rows = [f"{v['t0']:7.2f}-{v['t1']:7.2f}  {v['shot']:<14} {v['code']:<14} {v['kind']:<8} {v['place'] or '-':<11} {v['desc'][:90]}" for v in views]
    (O / "views.txt").write_text("\n".join(rows + [""] + ["WARN " + w for w in warn]) + "\n")
    if est: warn.insert(0, f"timed from the text at {EST_WPM} wpm (--est): no voice, silent")
    if TM: warn.insert(0, f"timed from the act take {pathlib.Path(TM['take']).name} ({len(TM['cues'])} cues on their words, {sum(1 for v in TM['views'].values() if v['slip'])} views slipped for 1.85 s, {len(TM['needs_pause'])} need a [short pause]) -> {O / 'timing.json'}")
    print(f"act {act} ({' + '.join(chapters)}): {len(shots)} shots, {len(lines)} lines, {len(views)} views, {END:.1f} s = {END / 60:.2f} min -> {O}")
    for w in warn: print("WARN", w)
    return O

def stills(EP, act, O=None, est=False, **kw):
    O = O or build(EP, act, est, **kw); SK = json.loads((O / "sk.js").read_text()[len("const SK = "):].rstrip().rstrip(";"))
    ts = [round((v["t0"] + v["t1"]) / 2 if v["t1"] - v["t0"] < 2.5 else v["t1"] - 0.4, 2) for v in SK["views"]]   # late in the view: its marks are on
    st = O / "stills"; st.mkdir(exist_ok=True)
    for f in st.glob("*.png"): f.unlink()
    subprocess.run([str(ROOT / ".venv/bin/python"), str(HERE / "render.py"), str(O / "page.html"), "--stills", *map(str, ts), "--out", str(st)], check=True)
    files = [st / f"still_{t}.png" for t in ts]
    for i in range(0, len(files), 6):
        subprocess.run([str(ROOT / ".venv/bin/python"), str(ROOT / "_shared/toolkit/look.py"), "sheet", str(st / f"sheet_{i // 6 + 1:02d}.jpg"), *map(str, files[i:i + 6]), "--w", "1500", "--cols", "3"], check=True)
    print(f"{len(files)} stills, sheets in {st}")

def render(EP, act, pages="2", est=False, **kw):
    O = build(EP, act, est, **kw)
    subprocess.run([str(ROOT / ".venv/bin/python"), str(HERE / "render.py"), str(O / "page.html"), "--pages", pages], check=True)
    out = EP / "sketch" / f"act{act}.mp4" if not kw.get("out") else O.parent / f"{O.name}.mp4"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(O / "out/video_only.mp4"), "-i", str(O / "voice.wav"), "-map", "0:v", "-map", "1:a",
                    "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-af", "loudnorm=I=-16:TP=-1.5:LRA=11", "-shortest", str(out)], check=True)
    print("->", out)

if __name__ == "__main__":
    a = sys.argv[1:]; cmd, EP = a[0], pathlib.Path(a[1]).resolve(); act = int(a[a.index("--act") + 1]) if "--act" in a else 1; est = "--est" in a
    opt = lambda k: a[a.index(k) + 1] if k in a and a.index(k) + 1 < len(a) and not a[a.index(k) + 1].startswith("--") else None
    kw = {"take": (opt("--take") or True) if "--take" in a else None, "words": opt("--words"), "out": opt("--out")}
    if kw["take"] and est: sys.exit("--take and --est: pick one")
    if cmd == "build": build(EP, act, est, **kw)
    elif cmd == "stills": stills(EP, act, est=est, **kw)
    elif cmd == "render": render(EP, act, a[a.index("--pages") + 1] if "--pages" in a else "2", est, **kw)
    else: sys.exit(__doc__)
