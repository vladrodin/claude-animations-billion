"""ROUGH ACT SKETCH, step 1: the free review voice for a whole host-format script (PIPELINE_HOST.md §7 step 2, owner 28 Nov 2026).

Kai on Fish's FREE model s2.1-pro-free (cast `voices_kai_free.json` in the episode). $0, no credits. It is for review only and never
ships. This file REFUSES any other model: drama-3 and s2.1-pro are paid and are never called from here.

usage (from Animation/, the voice venv):
  .venv-voice/bin/python "2D/Billion Counter/kit_b/sketch_voice.py" voice  <ep>            every line not yet voiced (or changed) -> takes
  .venv-voice/bin/python "2D/Billion Counter/kit_b/sketch_voice.py" check  <ep> [ids]      transcribe every line (medium.en) vs the script
  .venv-voice/bin/python "2D/Billion Counter/kit_b/sketch_voice.py" retake <ep> <id> [...]  a single-line free retake of each id
  then  .venv-voice/bin/python _shared/toolkit/voice_edges.py "<ep>/host/voice_kai_free"   until "0 failed"

What `voice` does:
- Builds `<ep>/sketch/voice_free/cast_free.json` (a copy of voices_kai_free.json) whose direction file `direction_free.json` keeps
  ONLY the directions whose words still equal the script line. Directions are keyed by line id, and a rewrite that inserts lines
  shifts the ids: on vid4 v2.3, 7 entries of voice_direction.json held another line's old words (Kai would have read them).
- Reuses every take whose line key (text, delivery, voice, tempo, model, direction) is unchanged; only changed or new lines are
  voiced, in runs of neighbouring lines of one chapter (<= 1200 characters a request), so an unchanged take is never overwritten.
- Ingests with `_shared/toolkit/eleven_voice.py` (tempo, word check V1, cuts at the real silences), writes the voice dir's
  lines.json ([id, shot, text] for every script line, what voice_edges.py reads).
What `check` does: medium.en on each line wav (VAD on: without it whisper invented "Thanks for watching" on 40 silent line tails), words compared with the script in spoken form (voice_edges.words); writes
  `<ep>/sketch/voice_free/check.json` (heard text, added / missing words per line) and `words.json` (word times per line, which
  sketch.py uses to time the cuts). Every flagged line must be listened to or retaken; whisper's spellings of names are fine."""
import sys, json, re, hashlib, pathlib, difflib
ROOT = pathlib.Path(__file__).resolve().parents[3]
sys.path.insert(0, str(ROOT / "_shared" / "toolkit")); import eleven_voice as ev
FREE = "s2.1-pro-free"
CAST_REL = "sketch/voice_free/cast_free.json"

def plain(s): return re.sub(r"[^a-z0-9]", "", re.sub(r"\[[^\]]*\]|<[^>]*>", "", s).lower())

def setup(EP):
    C0 = json.loads((EP / "voices_kai_free.json").read_text())
    if C0.get("provider") != "fish" or C0.get("model_id") != FREE: sys.exit(f"voices_kai_free.json must be fish + {FREE}: refusing (paid models are never called here)")
    Ls = ev.lines_of(EP)
    D = json.loads((EP / C0["direction"]).read_text()) if C0.get("direction") and (EP / C0["direction"]).exists() else {}
    RT = EP / "sketch" / "voice_free" / "direction_retake.json"   # retakes' own tags (emotion only), kept across runs
    D = {**D, **(json.loads(RT.read_text()) if RT.exists() else {})}
    good = {L["id"]: D[L["id"]] for L in Ls if L["id"] in D and plain(D[L["id"]]) == plain(L["text"])}
    stale = [L["id"] for L in Ls if L["id"] in D and L["id"] not in good]
    SK = EP / "sketch" / "voice_free"; SK.mkdir(parents=True, exist_ok=True)
    (SK / "direction_free.json").write_text(json.dumps(good, indent=1, ensure_ascii=False))
    C = dict(C0, direction="sketch/voice_free/direction_free.json"); (SK / "cast_free.json").write_text(json.dumps(C, indent=1, ensure_ascii=False))
    ev.VOICES = CAST_REL
    VD = EP / C0["voice_dir"]; VD.mkdir(parents=True, exist_ok=True)
    (VD / "lines.json").write_text(json.dumps([[L["id"], L["shot"], L["text"]] for L in Ls], indent=0, ensure_ascii=False))
    print(f"{len(Ls)} script lines; directions kept {len(good)}, dropped as stale {len(stale)} {stale}")
    return ev.cast(EP), Ls, VD

def guard(jobs):
    for j in jobs:
        if j["model_id"] != FREE or j["provider"] != "fish": sys.exit(f"job {j['job']} is not {FREE}: refusing")

def job_of(lines, C, suffix=""):
    text = " ".join(ev.tagged(L, C) for L in lines); v = C["cast"][lines[0]["speaker"]]
    return {"job": f"{lines[0]['speaker'].lower()}_{hashlib.md5(text.encode()).hexdigest()[:8]}{suffix}", "speaker": lines[0]["speaker"],
            "voice_id": v["voice_id"], "voice_name": v["name"], "model_id": ev.model_of(C), "provider": "fish", "stealth_model": None,
            "script": text, "chars": len(text), "padded": False,
            "lines": [{"id": L["id"], "text": L["text"], "key": ev.line_key(L, C), "deep": ev.deep_semis(L, C)} for L in lines]}

def voice(EP):
    C, Ls, VD = setup(EP)
    cache = json.loads((VD / "cache.json").read_text()) if (VD / "cache.json").exists() else {}
    need = [L for L in Ls if not (cache.get(L["id"]) == ev.line_key(L, C) and (VD / f"{L['id']}.wav").exists())]
    print(f"reused {len(Ls) - len(need)} takes; to voice {len(need)} lines")
    idx = {L["id"]: i for i, L in enumerate(Ls)}; runs = []
    for L in need:   # neighbouring lines of one chapter share a request, so they keep a natural flow
        r = runs[-1] if runs else None
        if r and idx[L["id"]] == idx[r[-1]["id"]] + 1 and L["chapter"] == r[-1]["chapter"] and sum(len(ev.tagged(x, C)) for x in r) + len(ev.tagged(L, C)) <= 1200: r.append(L)
        else: runs.append([L])
    jobs = [job_of(r, C) for r in runs]; guard(jobs)
    ev.jobs_file(EP).write_text(json.dumps(jobs, indent=1))
    print(f"{len(jobs)} free requests, {sum(j['chars'] for j in jobs)} characters")
    bad = ev.fish(EP); print("V1 word check:", bad, "failed"); return bad

def retake(EP, ids):
    """a fresh single-line take; its tag keeps only the emotion: the free model SPOKE pose words ("[shocked, whoa]" -> "Whoa! ...", 28 Nov)"""
    RT = EP / "sketch" / "voice_free" / "direction_retake.json"; rt = json.loads(RT.read_text()) if RT.exists() else {}
    for L in ev.lines_of(EP):
        if L["id"] in ids: emo = (L["delivery"] or "").split(",")[0].strip(); rt[L["id"]] = (f"[{emo}] " if emo else "") + L["text"]
    RT.parent.mkdir(parents=True, exist_ok=True); RT.write_text(json.dumps(rt, indent=1, ensure_ascii=False))
    C, Ls, VD = setup(EP); by = {L["id"]: L for L in Ls}; jobs = []
    R = VD / "RETAKES.json"; notes = json.loads(R.read_text()) if R.exists() else {}
    for i in ids:
        n = 1
        while (EP / "build" / "eleven").exists() and any((EP / "build" / "eleven").glob(f"fish_{FREE}_*_{job_of([by[i]], C)['job']}_s{n}.mp3")): n += 1
        jobs.append(job_of([by[i]], C, f"_s{n}"))   # a new name = a new take (the same name would reuse the cached mp3)
        notes[i] = f"sketch retake s{n} (single-line free take)"
    guard(jobs); ev.jobs_file(EP).write_text(json.dumps(jobs, indent=1)); bad = ev.fish(EP)
    R.write_text(json.dumps(notes, indent=1, ensure_ascii=False)); return bad

def check(EP, ids=None):
    from voice_edges import words, load16
    from faster_whisper import WhisperModel
    C, Ls, VD = setup(EP); SK = EP / "sketch" / "voice_free"
    R = json.loads((SK / "check.json").read_text()) if (SK / "check.json").exists() and ids else {}
    Wt = json.loads((SK / "words.json").read_text()) if (SK / "words.json").exists() and ids else {}
    m = WhisperModel("medium.en", device="cpu", compute_type="int8", cpu_threads=3)
    raw = (EP / "script.txt").read_text()
    names = ", ".join(x.strip() for l in raw.splitlines() if l.startswith("# NAMES:") for x in l[8:].split(","))[:600]
    flagged = 0
    for L in Ls:
        if ids and L["id"] not in ids: continue
        f = VD / f"{L['id']}.wav"
        if not f.exists(): R[L["id"]] = {"missing": True}; flagged += 1; print("MISSING", L["id"]); continue
        segs, _ = m.transcribe(load16(f), word_timestamps=True, initial_prompt=names, vad_filter=True)   # VAD: no invented "Thanks for watching" over silence (28 Nov)
        segs = list(segs); heard = " ".join(s.text.strip() for s in segs)
        Wt[L["id"]] = [[w.word.strip(), round(w.start, 2), round(w.end, 2)] for s in segs for w in s.words]
        sw, hw = words(L["text"]), words(heard); sm = difflib.SequenceMatcher(a=sw, b=hw, autojunk=False)
        added, missing = [], []
        for op, a0, a1, b0, b1 in sm.get_opcodes():
            if op in ("replace", "delete"): missing.append(" ".join(sw[a0:a1]))
            if op in ("replace", "insert"): added.append(" ".join(hw[b0:b1]))
        R[L["id"]] = {"script": L["text"], "heard": heard, "added": added, "missing": missing}
        flagged += bool(added or missing)
        print(("diff " if added or missing else "ok   ") + f"{L['id']:<18} {heard}" + (f"   <- added {added} missing {missing}" if added or missing else ""))
    (SK / "check.json").write_text(json.dumps(R, indent=1, ensure_ascii=False)); (SK / "words.json").write_text(json.dumps(Wt, ensure_ascii=False))
    print(f"{len(R)} lines transcribed, {flagged} with a difference (listen: a voice slip gets a retake, whisper's spelling does not)")

if __name__ == "__main__":
    cmd, EP = sys.argv[1], pathlib.Path(sys.argv[2]).resolve()
    if cmd == "voice": sys.exit(1 if voice(EP) else 0)
    elif cmd == "retake": sys.exit(1 if retake(EP, sys.argv[3:]) else 0)
    elif cmd == "check": check(EP, set(sys.argv[3].split(",")) if len(sys.argv) > 3 else None)
    else: sys.exit(__doc__)
