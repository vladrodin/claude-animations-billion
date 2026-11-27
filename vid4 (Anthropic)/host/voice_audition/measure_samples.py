"""Rough voice-sample quality: room echo (how long a word takes to die away), noise floor, top end."""
import sys, subprocess, numpy as np, json, pathlib
def load(p, sr=44100):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(p), "-ac", "1", "-ar", str(sr), "-f", "f32le", "-"], capture_output=True).stdout
    return np.frombuffer(raw, np.float32), sr
def measure(p):
    a, sr = load(p); hop = sr // 200  # 5 ms
    n = len(a) // hop; f = a[:n * hop].reshape(n, hop); db = 10 * np.log10((f ** 2).mean(1) + 1e-12)
    db = np.convolve(db, np.ones(3) / 3, mode="same"); ref = np.percentile(db, 95); floor = np.percentile(db, 5) - ref
    hi, lo = ref - 12, max(ref - 32, ref + floor + 4)
    falls = []
    i = 1
    while i < n - 1:
        if db[i - 1] >= hi > db[i]:
            j = i
            while j < n and db[j] > lo and db[j] < hi + 3: j += 1
            if j < n and db[j] <= lo: falls.append((j - i) * 5)
            i = j
        i += 1
    fall = float(np.median(falls)) if falls else float("nan")
    # top end: 99 % energy rolloff over loud frames
    sp = []
    for k in np.where(db > ref - 15)[0][::4]:
        s = a[k * hop: k * hop + 2048]
        if len(s) == 2048: sp.append(np.abs(np.fft.rfft(s * np.hanning(2048))) ** 2)
    S = np.mean(sp, 0); c = np.cumsum(S) / S.sum(); roll = float(np.argmax(c > 0.99) * sr / 2048)
    return dict(fall_ms=round(fall), n_falls=len(falls), floor_db=round(float(floor), 1), top_hz=round(roll))
out = {pathlib.Path(p).stem: measure(p) for p in sys.argv[1:]}
print(json.dumps(out))
