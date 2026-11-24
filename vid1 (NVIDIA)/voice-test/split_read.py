"""Split the one-take Stealth read (Carter) into the per-line files the animatic pipeline uses (sketch/voice/<line id>.wav).
The word SRT that Stealth returns gives every word's time; each line is cut in the middle of the silence after its last word,
then trimmed to its speech (+60 ms head, +75 ms tail, like kokoro_say.py).
usage: split_read.py read.mp3 read.srt   (lines from carter_lines.json, written by the prep step)"""
import sys, json, re, subprocess, pathlib, numpy as np, soundfile as sf
H = pathlib.Path(__file__).resolve().parent; OUT = H.parent / "sketch/voice"; SR = 24000
mp3, srt = sys.argv[1], sys.argv[2]
L = json.load(open(H / "carter_lines.json"))
ts = lambda s: sum(float(x) * m for x, m in zip(s.replace(",", ".").split(":"), (3600, 60, 1)))
W = [(m.group(3).strip(), ts(m.group(1)), ts(m.group(2))) for m in re.finditer(r"\d+\s*\n([\d:,]+) --> ([\d:,]+)\s*\n(.+?)(?:\n\n|\n*$)", open(srt).read(), re.S)]
norm = lambda s: re.sub(r"[^a-z0-9]", "", s.lower())
sw = [w for w in W if norm(w[0])]
# number of SRT words per line: walk the SRT words, matching each line's normalised text
ends, k = [], 0
for i, (lid, text) in enumerate(L):
    target = norm(text); got = ""
    while k < len(sw) and len(got) < len(target): got += norm(sw[k][0]); k += 1
    if got != target: print("WARN mismatch", lid, repr(got[:60]), repr(target[:60]))
    ends.append(k)
assert k == len(sw), (k, len(sw))
a = subprocess.run(["ffmpeg", "-v", "error", "-i", mp3, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
a = np.frombuffer(a, np.float32)
def snap_silence(a, sr, t_approx, search=0.45, win_s=0.04):
    """Snap an approximate SRT boundary to the midpoint of the quietest pause within +-search s."""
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
    mid = (lo + hi) // 2
    return (i0 + mid + win // 2) / sr
def trim(x):
    env = np.convolve(np.abs(x), np.ones(240) / 240, mode="same"); on = np.where(env > 0.005)[0]
    y = x[max(on[0] - int(0.06 * SR), 0):min(len(x), on[-1] + int(0.075 * SR))].copy() if len(on) else x.copy()
    f = min(int(0.012 * SR), len(y) // 4)
    if f > 1:
        ramp = np.linspace(0.0, 1.0, f, dtype=y.dtype)
        y[:f] *= ramp; y[-f:] *= ramp[::-1]
    return y
start = 0.0; OUT.mkdir(exist_ok=True); durs = []
for i, (lid, _) in enumerate(L):
    last_end = sw[ends[i] - 1][2]; nxt = sw[ends[i]][1] if i + 1 < len(L) else len(a) / SR
    cut = snap_silence(a, SR, (last_end + nxt) / 2) if i + 1 < len(L) else len(a) / SR
    x = trim(a[int(start * SR):int(cut * SR)]); sf.write(OUT / f"{lid}.wav", x, SR); durs.append(len(x) / SR); start = cut
words = sum(len(t.split()) for _, t in L)
print(len(L), "lines; speech", round(sum(durs), 1), "s; speech-only pace", round(words / (sum(durs) / 60)), "wpm")
