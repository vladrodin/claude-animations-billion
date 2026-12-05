"""HOST CHECK (H-checks) for host-led Billion Counter scripts (PIPELINE_HOST.md §4 and §11), run on script.txt before any
voice or art, next to check_script.py (S0-S11), check_voice.py, check_repeats.py, check_thread.py, the lore checker and the line editor.
usage (from Animation/):  .venv/bin/python "2D/Billion Counter/kit_b/check_host.py" <episode_dir> [--script other.txt] [--write]
exit 1 if any check fails; --write also saves build/host_check.json in the episode folder. Times come from check_script.timing()
(real voice lengths when build/timeline.json matches, else the 3 words/s estimate); a phrase lands at its character position in its line.

H0 the host lines are readable: only HOST speaks; emotions, poses, @host places, counter reactions and gag modes are known words
H1 share: the host is on screen (set, pop-in, guide or margin note) 25-35% of the runtime, never over 40 s in a row unless it is his set
   at a chapter break; a HOST line with a pose is on screen and one without a pose is off screen (warnings)
H2 emotion runs: no emotion runs over 20 s; each chapter (split at @turn) uses at least 4 of the 12
H3 acting on the word: every @act and @mark phrase (and @host, @counter, @gag, @turn phrases) is in its shot's spoken text
H4 the running gag: planted in the first 60 s and paid off at least 3 times; no other gag appears more than twice
H5 serious beats: {serious} shots use only sympathetic, deadpan or thinking, with no pop-ins, gags, {joke}s or margin jokes
H6 counter: every @counter shot has a {fact}; each move starts where the last ended; reactions are visible (a known reaction), and no
   line narrates the counter (counter, ledger, scoreboard, tally, odometer, keeping score...; the channel name "Billion Counter" is fine)
H7 story shape: shape, opening type and ending type differ from each of the last 3 episodes (channel/episodes.json); the gag is new
H8 feel and cause (owner, 26 Nov): every shot has exactly one {aim: x} (intrigue, tension, dread, relief, laugh, awe, sting, sympathy);
   one aim runs at most 3 shots in a row; no HOST line says "so" (even so, so far...) or "and then"; WARN on 3+ fact-only HOST lines
   in a row (felt = right after a {joke} tag, or a link/stake word, or ends in ? or !, or a reaction emotion). Rough: the
   thread_reader and story_listener agents judge the feel.
H9 chapter hooks (owner, 4 Dec, vid5): the last HOST line of every chapter (split at @turn and at '# CHAPTER' header lines) is a
   hook: a question, "but", "until", or a forward link (what comes next: "next", "soon", "not yet", "about to", "still", "what
   happens"...). The last chapter is exempt (it ends on the sign-off).
"""
import sys, re, json, pathlib
HERE = pathlib.Path(__file__).resolve().parent; ROOT = HERE.parents[2]
sys.path.insert(0, str(ROOT / "_shared" / "toolkit")); import scriptfmt, check_script
REG = HERE.parent / "channel" / "episodes.json"
RULES = {"share": (0.25, 0.35), "max_on_run_s": 40, "max_emotion_run_s": 20, "min_emotions_per_chapter": 4, "gag_plant_by_s": 60, "gag_min_pays": 3,
         "other_gag_max": 2, "serious_emotions": ("sympathetic", "deadpan", "thinking"), "max_aim_run": 3, "max_flat_lines": 3}
AIMS = ("intrigue", "tension", "dread", "relief", "laugh", "awe", "sting", "sympathy")
SO = re.compile(r"\bso\b|(?<!\bthere )\band then\b", re.I)            # as check_voice V7 ("there and then" is an idiom)
LINK = re.compile(r"\b(but|because|which means|why|how|still|anyway|even|only|finally|yet|instead|though|meanwhile|until|remember|ouch|phew|wait)\b", re.I)
REACT = {"shocked", "cringe", "laughing", "fedup", "grin", "smirk", "confused"}
ON = {"set", "popin-right", "popin-left", "guide", "note"}
METAPHOR = re.compile(r"\b((?<!Billion )(?<!billion )counter|ledger|scoreboard|score ?board|odometer|tally|keeping score|meter|the number in the corner)\b", re.I)
mmss = check_script.mmss

def check(EP, script="script.txt"):
    EP = pathlib.Path(EP).resolve(); S = scriptfmt.parse((EP / script).read_text()); res = []
    def add(rule, ok, msg, where=""): res.append({"rule": rule, "ok": bool(ok), "msg": msg, "where": where})
    shots = S["shots"]
    if not shots: add("H0 host lines readable", False, "no shots found"); return res
    total, real = check_script.timing(S, EP)
    # line spans and phrase times
    spans = []                                     # (shot, line item, t0, t1)
    for s in shots:
        L = [it for k, it in s["items"] if k == "line"]
        for i, it in enumerate(L): spans.append((s, it, it["t"], L[i + 1]["t"] if i + 1 < len(L) else s["end"]))
    def phrase_t(s, ph):
        for s2, it, a, b in spans:
            if s2 is s and ph.lower() in it["text"].lower(): return a + (b - a) * it["text"].lower().index(ph.lower()) / max(1, len(it["text"]))
        return None
    dirs = [(s, it) for s in shots for k, it in s["items"] if k == "dir" and it["key"] in scriptfmt.HOST_KEYS]
    def when(s, it): return (phrase_t(s, it["phrase"]) if it["phrase"] else None) or s["start"]
    serious = {s["id"] for s in shots if any(k == "tag" and it["name"] == "serious" for k, it in s["items"])}
    add("H0 something was checked", True, f"{len(shots)} shots, {len(spans)} lines, {len(dirs)} host directions, {mmss(total)} ({'real voice lengths' if real else 'estimated'})")

    # H0 words
    bad = []
    for s, it, a, b in spans:
        if it["speaker"] != "HOST": bad.append(f"{s['id']}: {it['speaker']} speaks (only HOST speaks)"); continue
        if it["emotion"] and it["emotion"] not in scriptfmt.EMOTIONS: bad.append(f"{s['id']}: HOST emotion '{it['emotion']}'")
        if it["pose"] and it["pose"] not in scriptfmt.POSES: bad.append(f"{s['id']}: HOST pose '{it['pose']}'")
    for s, it in dirs:
        f = it.get("fmt", {}); k = it["key"]
        if k == "host" and (f.get("where") not in scriptfmt.HOST_WHERE or (f.get("where") == "guide" and not f.get("x"))): bad.append(f"{s['id']}: @host '{it['value']}'")
        if k == "act":
            for w in f.get("who", []):
                if w["emotion"] not in scriptfmt.EMOTIONS: bad.append(f"{s['id']}: @act emotion '{w['emotion']}'")
                if w["pose"] not in scriptfmt.POSES: bad.append(f"{s['id']}: @act pose '{w['pose']}'")
        if k == "counter" and f.get("reaction") not in scriptfmt.REACTIONS: bad.append(f"{s['id']}: @counter reaction '{f.get('reaction', '')}' (one of {', '.join(scriptfmt.REACTIONS)})")
        if k == "gag" and f.get("mode") not in ("plant", "pay"): bad.append(f"{s['id']}: @gag mode '{f.get('mode', '')}'")
    for e in S["errors"]: bad.append(e)
    if not any(it["speaker"] == "HOST" for _, it, _, _ in spans): bad.append("no HOST lines: this is not a host-format script")
    add("H0 host lines readable", not bad, "all words known" if not bad else f"{len(bad)} problems: " + "; ".join(bad[:10]) + (" …" if len(bad) > 10 else ""))

    # H1 share: the host's place over time
    ev = sorted([(when(s, it), it["fmt"].get("where", "off"), s["id"]) for s, it in dirs if it["key"] == "host"], key=lambda e: e[0])
    def where_at(t):
        w = "off"
        for et, ew, _ in ev:
            if et <= t + 1e-6: w = ew
        return w
    cuts = sorted({0.0, total} | {e[0] for e in ev}); on_t, runs, cur = 0.0, [], None
    turns = [when(s, it) for s, it in dirs if it["key"] == "turn"]
    for a, b in zip(cuts, cuts[1:]):
        w = where_at(a)
        if w in ON:
            on_t += b - a
            if cur and abs(cur[1] - a) < 1e-6: cur[1] = b; cur[2].add(w)
            else: cur = [a, b, {w}]; runs.append(cur)
    share = on_t / max(total, 1e-6); lo, hi = RULES["share"]
    add("H1 host share", lo <= share <= hi, f"on screen {on_t:.0f} s of {mmss(total)} = {100 * share:.0f}% (target {100 * lo:.0f}–{100 * hi:.0f}%)")
    long_runs = [r for r in runs if r[1] - r[0] > RULES["max_on_run_s"] and not (r[2] == {"set"} and any(r[0] - 5 <= tt <= r[1] for tt in turns))]
    add("H1 no long host stretch", not long_runs, f"longest stretch on screen: {max((r[1] - r[0] for r in runs), default=0):.0f} s (max {RULES['max_on_run_s']} s outside his set at a chapter break)" if not long_runs else
        "on screen too long: " + ", ".join(f"{mmss(r[0])}–{mmss(r[1])} ({r[1] - r[0]:.0f} s, {'/'.join(sorted(r[2]))})" for r in long_runs))
    mism = []
    for s, it, a, b in spans:
        if it["speaker"] != "HOST": continue
        w0, changes = where_at(a), [e for e in ev if a < e[0] < b]
        if it["pose"] and w0 not in ON and not any(e[1] in ON for e in changes): mism.append(f"{s['id']} '{it['text'][:30]}…' has a pose but the host is {w0}")
        if not it["pose"] and w0 in ON and not any(e[1] not in ON for e in changes): mism.append(f"{s['id']} '{it['text'][:30]}…' has no pose but the host is {w0}")
    add("H1 pose matches @host (warning)", True, "every HOST line's pose agrees with where he is" if not mism else f"WARN {len(mism)} lines: " + "; ".join(mism[:6]) + (" …" if len(mism) > 6 else ""))

    # H2 emotion runs + chapter variety
    emo = []                                                  # (t, emotion, shot id, speaking end)
    for s, it, a, b in spans:
        if it["speaker"] == "HOST" and it["emotion"]: emo.append((a, it["emotion"], s["id"], b))
    for s, it in dirs:
        if it["key"] == "act":
            for w in it["fmt"].get("who", []):
                if w["who"].upper() == "HOST": t = when(s, it); emo.append((t, w["emotion"], s["id"], t))
    emo.sort(key=lambda e: e[0]); host_ends = [b for s, it, a, b in spans if it["speaker"] == "HOST"]
    eruns = []
    for t, e, sid, b in emo:
        if eruns and eruns[-1][1] == e: continue
        if eruns: eruns[-1][2] = t
        eruns.append([t, e, total, sid])
    long_e = []
    for a, e, b, sid in eruns:
        spoke = max([x for x in host_ends if a <= x <= b + 1e-6] or [a])     # a run ends at the host's last word before the change
        if spoke - a > RULES["max_emotion_run_s"]: long_e.append(f"'{e}' {mmss(a)}–{mmss(spoke)} ({spoke - a:.0f} s, from {sid})")
    add("H2 emotion runs", not long_e, f"longest run {max([0] + [min(b, max([x for x in host_ends if a <= x <= b + 1e-6] or [a])) - a for a, e, b, sid in eruns]):.0f} s (max {RULES['max_emotion_run_s']} s)" if not long_e else
        f"{len(long_e)} runs over {RULES['max_emotion_run_s']} s: " + "; ".join(long_e[:8]))
    bounds = [0.0] + sorted(turns) + [total + 1]; names = ["Opening"] + [it["fmt"]["title"] for s, it in sorted([(s, it) for s, it in dirs if it["key"] == "turn"], key=lambda x: when(*x))]
    for i, (a, b) in enumerate(zip(bounds, bounds[1:])):
        if b - a < 1e-6 and i == 0: continue
        used = sorted({e for t, e, sid, _ in emo if a <= t < b})
        add("H2 emotions per chapter", len(used) >= RULES["min_emotions_per_chapter"], f"{names[i]} ({mmss(a)}): {len(used)} emotions ({', '.join(used) or 'none'}); at least {RULES['min_emotions_per_chapter']}")

    # H3 phrases land on spoken words
    miss = [f"{s['id']} @{it['key']} \"{it['phrase']}\"" for s, it in dirs if it["phrase"] and phrase_t(s, it["phrase"]) is None]
    n_ph = sum(1 for s, it in dirs if it["phrase"])
    add("H3 acting on the word", not miss, f"all {n_ph} phrases are in their shot's spoken text" if not miss else f"{len(miss)} phrases not spoken in their shot: " + "; ".join(miss[:10]))

    # H4 running gag
    gags = sorted([(when(s, it), it["fmt"].get("name", ""), it["fmt"].get("mode", ""), s["id"]) for s, it in dirs if it["key"] == "gag"])
    run = (S.get("meta", {}).get("gag") or next((g[1] for g in gags if g[2] == "plant"), "")).lower()
    plants = [g for g in gags if g[1] == run and g[2] == "plant"]; pays = [g for g in gags if g[1] == run and g[2] == "pay" and plants and g[0] >= plants[0][0]]
    if not run: add("H4 running gag", False, "no @gag ... plant: plant a running gag in the first 60 s")
    else:
        add("H4 gag planted early", bool(plants) and plants[0][0] <= RULES["gag_plant_by_s"], f"'{run}' planted at {mmss(plants[0][0])} ({plants[0][3]})" if plants else f"'{run}' is never planted")
        add("H4 gag paid off", len(pays) >= RULES["gag_min_pays"], f"'{run}' paid off {len(pays)} times ({', '.join(f'{p[3]} {mmss(p[0])}' for p in pays)}); at least {RULES['gag_min_pays']}")
        early = [g for g in gags if g[1] == run and g[2] == "pay" and plants and g[0] < plants[0][0]]
        if early: add("H4 gag paid off", False, f"'{run}' paid off before it is planted ({', '.join(g[3] for g in early)})")
    others = {}
    for g in gags:
        if g[1] != run: others.setdefault(g[1], []).append(g)
    over = {k: v for k, v in others.items() if len(v) > RULES["other_gag_max"]}
    add("H4 other gags rare", not over, f"{len(others)} other gags, none over {RULES['other_gag_max']} uses" if not over else "; ".join(f"'{k}' used {len(v)} times" for k, v in over.items()))

    # H5 serious beats
    sbad = []; cur_e = ""
    for s in shots:
        for k, it in s["items"]:
            if k == "line" and it["speaker"] == "HOST" and it["emotion"]: cur_e = it["emotion"]
            if s["id"] not in serious: continue
            if k == "line" and it["speaker"] == "HOST" and (it["emotion"] or cur_e) not in RULES["serious_emotions"]: sbad.append(f"{s['id']}: HOST is {it['emotion'] or cur_e}")
            if k == "dir" and it["key"] == "act":
                sbad += [f"{s['id']}: @act HOST {w['emotion']}" for w in it["fmt"].get("who", []) if w["who"].upper() == "HOST" and w["emotion"] not in RULES["serious_emotions"]]
            if k == "dir" and it["key"] == "host" and it["fmt"].get("where", "").startswith("popin"): sbad.append(f"{s['id']}: pop-in")
            if k == "dir" and it["key"] == "gag": sbad.append(f"{s['id']}: @gag {it['fmt'].get('name', '')}")
            if k == "dir" and it["key"] == "mark" and "margin" in it["value"].lower(): sbad.append(f"{s['id']}: margin mark '{it['value'][:40]}'")
            if k == "tag" and it["name"] == "joke": sbad.append(f"{s['id']}: {{joke: {it['value']}}}")
    add("H5 serious beats", not sbad, f"{len(serious)} serious shots, all played straight" if not sbad else f"{len(sbad)} problems: " + "; ".join(sbad[:10]))

    # H6 counter
    cbad, last = [], None
    for s, it in sorted([(s, it) for s, it in dirs if it["key"] == "counter"], key=lambda x: when(*x)):
        f = it["fmt"]
        if not any(k == "tag" and t2["name"] == "fact" for k, t2 in s["items"]): cbad.append(f"{s['id']}: @counter '{f.get('new', '')}' has no {{fact}} in its shot")
        if last is not None and f.get("old") != last: cbad.append(f"{s['id']}: starts at '{f.get('old')}' but the ledger shows '{last}'")
        last = f.get("new")
    n_c = sum(1 for s, it in dirs if it["key"] == "counter")
    add("H6 counter moves sourced", not cbad, f"{n_c} ledger moves, each with a {{fact}}, each starting where the last ended" if not cbad else "; ".join(cbad[:10]))
    meta = [f"{s['id']}: '{m.group(0)}' in \"{it['text'][:50]}…\"" for s, it, a, b in spans for m in [METAPHOR.search(it["text"])] if m]
    add("H6 counter never narrated", not meta, "no line talks about the counter (the host reacts to it with his face and hands)" if not meta else f"{len(meta)} lines talk about it: " + "; ".join(meta[:6]))

    # H7 story shape vs the last 3 episodes
    reg = json.loads(REG.read_text())["episodes"] if REG.exists() else []
    me = next((e for e in reg if e["folder"] == EP.name), None); M = S.get("meta", {})
    mine = {"shape": (M.get("shape", "").split() or [None])[0], "opening": M.get("opening"), "ending": M.get("ending"), "gag": M.get("gag")}
    for k in mine:
        if mine[k] is None and me: mine[k] = me.get(k)
    mine["shape"] = int(mine["shape"]) if str(mine["shape"] or "").isdigit() else mine["shape"]
    prev = [e for e in reg if me is None or e["n"] < me["n"]][-3:]
    missing = [k for k in ("shape", "opening", "ending", "gag") if not mine[k]]
    if missing: add("H7 story shape differs", False, f"unknown {', '.join(missing)}: add '# SHAPE: / # OPENING: / # ENDING: / # GAG:' header lines (or the episode to channel/episodes.json)")
    else:
        clash = [f"{k} {mine[k]} = {e['folder']}" for e in prev for k in ("shape", "opening", "ending") if e.get(k) == mine[k]] + \
                [f"gag '{mine['gag']}' was used in {e['folder']}" for e in reg if e.get("gag") and e is not me and str(e["gag"]).lower() == str(mine["gag"]).lower()]
        add("H7 story shape differs", not clash, f"shape {mine['shape']}, opening {mine['opening']}, ending {mine['ending']}, gag '{mine['gag']}' differ from "
            + (", ".join(e["folder"] for e in prev) or "no earlier episodes") if not clash else "same as an earlier episode: " + "; ".join(clash))

    # H8 feel and cause (owner, 26 Nov: "I need to feel emotions and not just pure facts")
    abad, aims = [], []
    for s in shots:
        a = [it["value"].strip().lower() for k, it in s["items"] if k == "tag" and it["name"] == "aim"]
        if len(a) != 1: abad.append(f"{s['id']}: {len(a)} {{aim}} tags (exactly 1)")
        elif a[0] not in AIMS: abad.append(f"{s['id']}: aim '{a[0]}' (one of {', '.join(AIMS)})")
        aims.append((s["id"], a[0] if len(a) == 1 else None))
    add("H8 aim on every shot", not abad, f"all {len(shots)} shots have one known {{aim}}" if not abad else f"{len(abad)} problems: " + "; ".join(abad[:10]) + (" …" if len(abad) > 10 else ""))
    aruns, i = [], 0
    while i < len(aims):
        j = i
        while j + 1 < len(aims) and aims[j + 1][1] and aims[j + 1][1] == aims[i][1]: j += 1
        if aims[i][1]: aruns.append((aims[i][1], aims[i][0], aims[j][0], j - i + 1))
        i = j + 1
    long_a = [r for r in aruns if r[3] > RULES["max_aim_run"]]
    add("H8 aim runs", not long_a, f"longest run of one aim: {max((r[3] for r in aruns), default=0)} shots (max {RULES['max_aim_run']})" if not long_a else
        "; ".join(f"'{r[0]}' {r[3]} shots in a row ({r[1]}–{r[2]})" for r in long_a))
    so = [f"{s['id']}: '{m.group(0)}' in \"{it['text'][:60]}…\"" for s, it, a, b in spans if it["speaker"] == "HOST" for m in SO.finditer(it["text"])]
    add("H8 no so / and then", not so, "no HOST line says 'so' or 'and then'" if not so else f"{len(so)} hits: " + "; ".join(so[:10]))
    flat, cur, cur_e, joke = [], [], "", False                # runs of HOST lines with no stake, link or reaction
    for s in shots:
        for k, it in s["items"]:
            if k == "tag" and it["name"] == "joke": joke = True
            if k != "line" or it["speaker"] != "HOST": continue
            cur_e = it["emotion"] or cur_e
            felt = joke or bool(LINK.search(it["text"])) or it["text"].rstrip().rstrip('"”’\'').endswith(("?", "!")) or cur_e in REACT
            joke = False
            if felt:
                if len(cur) >= RULES["max_flat_lines"]: flat.append(cur)
                cur = []
            else: cur.append((s["id"], it["text"]))
    if len(cur) >= RULES["max_flat_lines"]: flat.append(cur)
    add("H8 felt lines (warning)", True, f"no {RULES['max_flat_lines']} fact-only HOST lines in a row" if not flat else
        f"WARN {len(flat)} runs of {RULES['max_flat_lines']}+ fact-only lines (rough heuristic; thread_reader / story_listener judge): " +
        " || ".join(" / ".join(f"{sid}: \"{t[:70]}{'…' if len(t) > 70 else ''}\"" for sid, t in r) for r in flat))
    # H9 chapter hooks (owner, 4 Dec): every chapter but the last ends on a hook line
    for r in hooks(EP, script, S, shots, spans, dirs, when): add("H9 chapter hooks", r[0], r[1], r[2])
    return res

HOOK_Q = re.compile(r"\?\s*[\"”’')\]]*\s*$")
HOOK_W = re.compile(r"\b(but|until)\b", re.I)
HOOK_FWD = re.compile(r"\b(next|soon|later|not yet|yet|about to|is coming|are coming|was coming|coming up|still|what happens|what comes|"
                      r"for now|for long|wait|watch|going to|gonna|won't last|wouldn't last|isn't over|wasn't over|the last time|the first time|"
                      r"before long|that's when|which is when|(?:is|was) (?:exactly |just )?when|here's (?:how|why|what|where|when)|one more|remember|"
                      # teasers: an unnamed person or thing the next chapter names, or a jump forward in time
                      r"the (?:man|woman|men|people|one|ones|person) (?:who|that)|the one|of (?:their|his|her|its) own|already|"
                      r"within (?:a|an|one|two|three|four|five|six|\d+) (?:days?|weeks?|months?|years?)|on a (?:monday|tuesday|wednesday|thursday|friday|saturday|sunday))\b", re.I)
STOP = set("the a an and of to in on at it its is was for with that this what who how why one".split())
def hook_kind(text, next_title=""):
    """why a line counts as a hook, or None. next_title: the next chapter's title (a line that names it is a forward link)"""
    t = text.strip()
    if HOOK_Q.search(t) and "?" in t: return "question"
    m = HOOK_W.search(t)
    if m: return f'"{m.group(1).lower()}"'
    m = HOOK_FWD.search(t)
    if m: return f'forward link "{m.group(1).lower()}"'
    tw = [w for w in re.findall(r"[a-z']+", re.sub(r"^[^a-z]*[·:]\s*", "", next_title.lower())) if w not in STOP and len(w) > 2]
    if tw and re.search(r"\b" + r"\s+".join(map(re.escape, tw)) + r"\b", t, re.I): return f'names the next chapter "{next_title}"'
    return None
def hooks(EP, script, S, shots, spans, dirs, when):
    """[(ok, msg, where)] for H9: chapters split at @turn and at '# CHAPTER' header lines (the next shot starts a chapter)"""
    heads, pend = {}, None
    for l in (EP / script).read_text().splitlines():
        m = re.match(r"^#\s*CHAPTER\b[:\s]*(.*)$", l, re.I)
        if m: pend = m.group(1).strip() or "chapter"
        elif pend is not None and l.startswith("= "): heads[l[2:].split("|")[0].strip()] = pend; pend = None
    cuts = {}                                                    # time -> chapter name
    for s in shots:
        if s["id"] in heads: cuts.setdefault(round(s["start"], 3), heads[s["id"]])
    for s, it in dirs:
        if it["key"] == "turn":
            tt = round(when(s, it), 3); near = [k for k in cuts if abs(k - tt) < 6 and any(x["id"] == s["id"] for x in shots if abs(x["start"] - k) < 1e-6)]
            if not near: cuts[tt] = it["fmt"]["title"]
    order = sorted(cuts.items()); host = [(t0, s, it) for s, it, t0, t1 in spans if it["speaker"] == "HOST"]
    who = "HOST"
    if not host: host, who = [(t0, s, it) for s, it, t0, t1 in spans], "spoken (no HOST lines: narrator script)"
    if not order or order[0][0] > (host[0][0] if host else 0) + 1e-6: order = [(-1.0, "Opening")] + order
    out, chap = [], []
    for i, (a, name) in enumerate(order):
        b = order[i + 1][0] if i + 1 < len(order) else 1e9
        L = [x for x in host if a - 1e-6 <= x[0] < b - 1e-6]
        if L: chap.append((name, L[-1]))
    if len(chap) < 2: return [(True, f"{len(chap)} chapter(s): nothing to check", "")]
    bad, good = [], []
    for i, (name, (t0, s, it)) in enumerate(chap[:-1]):
        k = hook_kind(it["text"], chap[i + 1][0])
        (good if k else bad).append(f"{name} ({s['id']}): \"{it['text'][-90:]}\"" + (f" [{k}]" if k else ""))
    msg = ("" if who == "HOST" else f"[{who}] ") + (f"all {len(chap) - 1} chapter endings are hooks (the last chapter, {chap[-1][0]}, is exempt): " + "; ".join(good)) if not bad else \
          (f"{len(bad)} of {len(chap) - 1} chapter endings are not hooks (a question, 'but', 'until' or a forward link): " + "; ".join(bad) + (" | hooks: " + "; ".join(good) if good else ""))
    return [(not bad, msg, "")]

def run(EP, script="script.txt", write=False):
    EP = pathlib.Path(EP).resolve(); res = check(EP, script)
    if write: (EP / "build").mkdir(exist_ok=True); json.dump(res, open(EP / "build" / "host_check.json", "w"), indent=1)
    for r in res: print(("PASS " if r["ok"] else "FAIL ") + f"{r['rule']:<30} {r['where']:<10} {r['msg']}")
    bad = sum(not r["ok"] for r in res); print(f"\n{len(res)} checks, {bad} failed"); return bad

if __name__ == "__main__":
    a = sys.argv[1:]; sc = a[a.index("--script") + 1] if "--script" in a else "script.txt"
    sys.exit(1 if run(a[0], sc, "--write" in a) else 0)
