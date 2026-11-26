"""Mix a kit-B video: voice lines (voice/<key>.wav at out/voice.json's VO starts) + effects (out/sfx.json) + beds, check that the
voice sits over the background (Finn's gate), two-pass loudnorm to -14 LUFS (wav master at -1.5 dBTP), mux with
out/video_only.mp4 -> out/<name>.mp4, then measure the mp4. Moved from channel/look_test_b/mix_lt.py (no music, base rule).
usage (from Animation/):  .venv/bin/python "2D/Billion Counter/kit_b/mix.py" <video folder> [--name look_test_b]   (default name: the folder's)"""
import sys, json, pathlib, subprocess, re, numpy as np, soundfile as sf
ROOT = pathlib.Path(__file__).resolve().parents[3]; SFX = ROOT / "_shared" / "sound-pack" / "sfx"
SR = 48000; GSFX = -5   # GSFX: all effects sit lower so the voice stays on top
a = sys.argv[1:]; HERE = pathlib.Path(a[0]).resolve(); NAME = a[a.index("--name") + 1] if "--name" in a else HERE.name; OUT = HERE / "out"
V = json.load(open(OUT / "voice.json")); END, VO = V["end"], V["vo"]; N = int(SR * END)
def dec(p): return np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", str(p), "-f", "f32le", "-ac", "2", "-ar", str(SR), "-"], capture_output=True, check=True).stdout, np.float32).reshape(-1, 2).copy()
def add(buf, a, s):
    if s < 0: a, s = a[-s:], 0
    a = a[:N - s]; buf[s:s + len(a)] += a
db = lambda g: 10 ** (g / 20)
voice, bg, beds = np.zeros((N, 2), np.float32), np.zeros((N, 2), np.float32), np.zeros((N, 2), np.float32)
for k, t in VO.items(): add(voice, dec(HERE / "voice" / f"{k}.wav"), int(t * SR))
P = json.load(open(OUT / "sfx.json")); missing = []
for t, f, g in P["events"]:
    p = SFX / f"{f}.mp3"
    if not p.exists(): missing.append(f); continue
    a = dec(p)[: int(1.2 * SR)] * db(g + GSFX); fo = min(int(0.15 * SR), len(a) // 3); a[-fo:] *= np.linspace(1, 0, fo)[:, None]
    e = np.convolve(np.abs(a).max(1), np.ones(240) / 240, mode="same"); on = int(np.argmax(e > e.max() * 0.25))   # land the attack on the frame
    add(bg, a, int(t * SR) - on)
for f, t0, t1, g in P["beds"]:
    a = dec(SFX / f"{f}.mp3"); n = int((t1 - t0) * SR)
    while len(a) < n: a = np.concatenate([a, a])
    a = a[:n] * db(g); fi = int(0.6 * SR); a[:fi] *= np.linspace(0, 1, fi)[:, None]; a[-fi:] *= np.linspace(1, 0, fi)[:, None]; add(bg, a, int(t0 * SR)); add(beds, a, int(t0 * SR))
# voice over background during speech (median of 100 ms frames)
fr = int(0.1 * SR); rms = lambda x: np.sqrt((x[: len(x) // fr * fr].reshape(-1, fr, 2) ** 2).mean((1, 2)) + 1e-12)
rv, rb = rms(voice), rms(bg); sp = rv > rv.max() * 0.1
ratio = 20 * np.log10(rv[sp] / rb[sp]); bad = np.where(ratio < 0)[0]; print("speech frames where the background wins (s):", [round(float(np.where(sp)[0][i]) * 0.1, 1) for i in bad])
print(f"voice over background, median {np.median(ratio):.1f} dB; background louder in {100 * (ratio < 0).mean():.1f}% of speech frames")
mixw = OUT / "mix_raw.wav"; sf.write(mixw, np.clip(voice + bg, -1, 1), SR)
m = subprocess.run(["ffmpeg", "-i", str(mixw), "-af", "loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr
J = json.loads(re.findall(r"\{[^{}]*\}", m)[-1])
af = f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={J['input_i']}:measured_TP={J['input_tp']}:measured_LRA={J['input_lra']}:measured_thresh={J['input_thresh']}:offset={J['target_offset']}:linear=true"
subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(mixw), "-af", af, "-ar", "48000", str(OUT / "mix.wav")], check=True)
out = OUT / f"{NAME}.mp4"
subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(OUT / "video_only.mp4"), "-i", str(OUT / "mix.wav"), "-c:v", "copy", "-c:a", "aac", "-b:a", "256k", "-shortest", str(out)], check=True)
m = subprocess.run(["ffmpeg", "-i", str(out), "-af", "loudnorm=print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr
J = json.loads(re.findall(r"\{[^{}]*\}", m)[-1]); print("final mp4: integrated", J["input_i"], "LUFS, true peak", J["input_tp"], "dBTP")
print("missing effects:", missing or "none")
# the beds' own level in the final (the master's gain applied to the beds alone): room tone, not a wall of sound (26 Nov: an unlevelled
# crowd bed came out at -16 LUFS; the levelled ones then sat at -43 to -47, too quiet). Report only: the mix itself is unchanged.
def lufs(p): e = subprocess.run(["ffmpeg", "-nostats", "-i", str(p), "-af", "ebur128", "-f", "null", "-"], capture_output=True, text=True).stderr; return float(re.findall(r"I:\s+(-?[\d.]+) LUFS", e)[-1])
if P["beds"]:
    bw = OUT / "beds_raw.wav"; sf.write(bw, np.clip(beds, -1, 1), SR); gain = lufs(OUT / "mix.wav") - lufs(mixw); per = []
    for f, t0, t1, g in P["beds"]:
        seg = beds[int(t0 * SR):int(t1 * SR)]
        if len(seg) > SR: sf.write(bw, seg, SR); per.append((round(lufs(bw) + gain, 1), f, round(t0, 1)))
    bw.unlink(); loud = [x for x in per if x[0] > -28]; quiet = [x for x in per if x[0] < -40]
    print("beds in the final (LUFS, aim -30 to -38):", sorted(per, reverse=True)[:3], "... quietest", min(per) if per else None)
    if loud: print("BEDS TOO LOUD (> -28 LUFS):", loud)
    if quiet: print("BEDS TOO QUIET (< -40 LUFS, barely heard):", quiet)
    if not loud and not quiet: print("beds: OK")
