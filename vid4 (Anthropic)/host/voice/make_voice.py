"""vid4 host format, scratch voice (Kokoro, $0): script.txt -> voice/job.json -> <line>.wav (am_puck 1.05, script header) ->
words.json (faster-whisper word times) -> talk.js (mouth openness at 30 fps per line) -> diff.txt (whisper vs script).
Line ids: <shot id>_<n> (n = 1, 2, ... inside the shot). Spoken forms for what Kokoro misreads (names, years, acronyms) in SAY.
usage (from Animation/):  .venv/bin/python "2D/Billion Counter/vid4 (Anthropic)/host/voice/make_voice.py" [--only shot1,shot2] [--skip-tts]"""
import sys, json, pathlib, re, subprocess
import numpy as np, soundfile as sf
V = pathlib.Path(__file__).resolve().parent; EP = V.parents[1]; ROOT = V.parents[4]
sys.path.insert(0, str(ROOT / "_shared" / "toolkit")); import scriptfmt
sys.path.insert(0, str(V)); from make_voice_say import spoken
txt = (EP / "script.txt").read_text(); S = scriptfmt.parse(txt)
m = re.search(r"#\s*VOICES:\s*HOST=(\w+)@([\d.]+)", txt); VOICE, SPEED = m.group(1), float(m.group(2))
only = sys.argv[sys.argv.index("--only") + 1].split(",") if "--only" in sys.argv else None
lines = []
for s in S["shots"]:
    n = 0
    for k, it in s["items"]:
        if k == "line": n += 1; lines.append([f"{s['id']}_{n}", s["id"], it["text"]])
json.dump([[i, sh, t] for i, sh, t in lines], open(V / "lines.json", "w"), indent=0)
job = [[i, VOICE, SPEED, spoken(t)] for i, sh, t in lines if not only or sh in only]
json.dump(job, open(V / "job.json", "w"), indent=0); print(len(job), "lines,", VOICE, SPEED)
if "--skip-tts" not in sys.argv:
    subprocess.run([str(ROOT / ".venv-voice/bin/python"), str(ROOT / "_shared/toolkit/kokoro_say.py"), str(V / "job.json"), str(V)], check=True)
json.dump([[i, str(V / f"{i}.wav")] for i, *_ in job], open(V / "wt_job.json", "w"))
subprocess.run([str(ROOT / ".venv-voice/bin/python"), str(ROOT / "_shared/toolkit/word_times.py"), str(V / "wt_job.json"), str(V / "words_new.json")], check=True)
W = json.load(open(V / "words.json")) if (V / "words.json").exists() else {}; W.update(json.load(open(V / "words_new.json"))); (V / "words_new.json").unlink()
json.dump(W, open(V / "words.json", "w"), indent=0)
# mouth: RMS of the line at 30 fps, smoothed, normalised to its own 95th percentile (the look test's talk.js shape)
T = {}
for i, *_ in lines:
    p = V / f"{i}.wav"
    if not p.exists(): continue
    a, sr = sf.read(p); a = a if a.ndim == 1 else a.mean(1); hop = sr // 30; n = len(a) // hop
    r = np.sqrt((a[: n * hop].reshape(n, hop) ** 2).mean(1)); r = np.convolve(r, [0.25, 0.5, 0.25], mode="same")
    T[i] = [round(float(x), 3) for x in np.clip(r / (np.percentile(r, 95) + 1e-9), 0, 1)]
(V / "talk.js").write_text("const TALK = " + json.dumps(T) + ";\n")
dur = {i: round(sf.info(V / f"{i}.wav").duration, 3) for i, *_ in lines if (V / f"{i}.wav").exists()}
json.dump(dur, open(V / "durations.json", "w"), indent=0)
# whisper vs script: every script word heard (spoken forms folded back), in order
norm = lambda s: re.sub(r"[^a-z0-9']", "", s.lower())
out = []
for i, sh, t in lines:
    if i not in W: continue
    want = [norm(x) for x in spoken(t).replace("-", " ").split() if norm(x)]
    got = [norm(x) for w in W[i] for x in w[0].replace("-", " ").split() if norm(x)]
    miss = [x for x in want if x not in got]
    if miss: out.append(f"{i}: not heard {miss} | heard: {' '.join(got)}")
(V / "diff.txt").write_text("\n".join(out) + "\n"); print(len(out), "lines with words whisper did not hear (diff.txt)")
print("total voice", round(sum(dur.values()), 1), "s in", len(dur), "lines")
