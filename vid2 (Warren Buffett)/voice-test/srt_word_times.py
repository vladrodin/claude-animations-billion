"""Word times per voice line from Stealth's word SRT (replaces faster-whisper for the Carter read).
Repeats split_read.py's cuts and trims, so times are relative to each sketch/voice/<id>.wav; STRETCH = the atempo slow-down applied after (0.9 -> x1/0.9).
usage: srt_word_times.py read.mp3 read.srt out.json"""
import sys, json, re, subprocess, pathlib, numpy as np
H = pathlib.Path(__file__).resolve().parent; SR = 24000; STRETCH = float(sys.argv[4]) if len(sys.argv) > 4 else 1.0   # 1/0.9 for the old atempo 0.9 voice; owner 20 Nov: no stretching, natural read
mp3, srt, out = sys.argv[1:4]
L = json.load(open(H / "carter_lines.json"))
ts = lambda s: sum(float(x) * m for x, m in zip(s.replace(",", ".").split(":"), (3600, 60, 1)))
W = [(m.group(3).strip(), ts(m.group(1)), ts(m.group(2))) for m in re.finditer(r"\d+\s*\n([\d:,]+) --> ([\d:,]+)\s*\n(.+?)(?:\n\n|\n*$)", open(srt).read(), re.S)]
norm = lambda s: re.sub(r"[^a-z0-9]", "", s.lower()); sw = [w for w in W if norm(w[0])]
ends, k = [], 0
for lid, text in L:
    target = norm(text); got = ""
    while k < len(sw) and len(got) < len(target): got += norm(sw[k][0]); k += 1
    ends.append(k)
a = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", mp3, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout, np.float32)
def snap_silence(a, sr, t_approx, search=0.45, win_s=0.04):
    i0 = max(0, int((t_approx - search) * sr))
    i1 = min(len(a), int((t_approx + search) * sr))
    win = max(1, int(win_s * sr))
    if i1 - i0 <= win: return t_approx
    seg = a[i0:i1]
    rms = np.sqrt(np.convolve(seg * seg, np.ones(win) / win, mode="valid"))
    m = int(np.argmin(rms))
    thr = max(0.003, float(rms[m]) * 2.0)
    lo = m
    while lo > 0 and rms[lo - 1] <= thr: lo -= 1
    hi = m
    while hi + 1 < len(rms) and rms[hi + 1] <= thr: hi += 1
    return (i0 + (lo + hi) // 2 + win // 2) / sr
R, start, b = {}, 0.0, 0
for i, (lid, _) in enumerate(L):
    nxt = sw[ends[i]][1] if i + 1 < len(L) else len(a) / SR
    cut = snap_silence(a, SR, (sw[ends[i] - 1][2] + nxt) / 2) if i + 1 < len(L) else len(a) / SR
    x = a[int(start * SR):int(cut * SR)]
    env = np.convolve(np.abs(x), np.ones(240) / 240, mode="same"); on = np.where(env > 0.005)[0]
    t0 = start + (max(on[0] - int(0.06 * SR), 0) / SR if len(on) else 0)
    R[lid] = [[w, round((s - t0) * STRETCH, 3), round((e - t0) * STRETCH, 3)] for w, s, e in sw[b:ends[i]]]
    b, start = ends[i], cut
json.dump(R, open(out, "w"), indent=0)
print(len(R), "lines,", sum(len(v) for v in R.values()), "words")
