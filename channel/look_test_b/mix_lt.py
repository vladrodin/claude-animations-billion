"""Mix the look test: voice lines + effects (out/sfx.json from the page) + beds, check voice-over-background >= 15 dB,
two-pass loudnorm to -14 LUFS (wav master at -1.5 dBTP), mux with out/video_only.mp4 -> out/look_test_b.mp4, then measure the mp4."""
import json, pathlib, subprocess, re, numpy as np
HERE = pathlib.Path(__file__).resolve().parent; ROOT = HERE.parents[3]; SFX = ROOT / "_shared" / "sound-pack" / "sfx"
SR, END = 48000, 10.6; GSFX = -5; N = int(SR * END);   # GSFX: all effects sit lower so the voice stays on top
VO = {"l1": 0.35, "l2": 4.85, "l3": 8.75}
def dec(p): return np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", str(p), "-f", "f32le", "-ac", "2", "-ar", str(SR), "-"], capture_output=True, check=True).stdout, np.float32).reshape(-1, 2).copy()
def add(buf, a, s):
    if s < 0: a, s = a[-s:], 0
    a = a[:N - s]; buf[s:s + len(a)] += a
db = lambda g: 10 ** (g / 20)
voice, bg = np.zeros((N, 2), np.float32), np.zeros((N, 2), np.float32)
for k, t in VO.items(): add(voice, dec(HERE / "voice" / f"{k}.wav"), int(t * SR))
P = json.load(open(HERE / "out" / "sfx.json")); missing = []
for t, f, g in P["events"]:
    p = SFX / f"{f}.mp3"
    if not p.exists(): missing.append(f); continue
    a = dec(p)[: int(1.2 * SR)] * db(g + GSFX); fo = min(int(0.15 * SR), len(a) // 3); a[-fo:] *= np.linspace(1, 0, fo)[:, None]
    e = np.convolve(np.abs(a).max(1), np.ones(240) / 240, mode="same"); on = int(np.argmax(e > e.max() * 0.25))   # land the attack on the frame
    add(bg, a, int(t * SR) - on)
for f, t0, t1, g in P["beds"]:
    a = dec(SFX / f"{f}.mp3"); n = int((t1 - t0) * SR)
    while len(a) < n: a = np.concatenate([a, a])
    a = a[:n] * db(g); fi = int(0.6 * SR); a[:fi] *= np.linspace(0, 1, fi)[:, None]; a[-fi:] *= np.linspace(1, 0, fi)[:, None]; add(bg, a, int(t0 * SR))
# voice over background during speech (median of 100 ms frames)
fr = int(0.1 * SR); rms = lambda x: np.sqrt((x[: len(x) // fr * fr].reshape(-1, fr, 2) ** 2).mean((1, 2)) + 1e-12)
rv, rb = rms(voice), rms(bg); sp = rv > rv.max() * 0.1
ratio = 20 * np.log10(rv[sp] / rb[sp]); bad = np.where(ratio < 0)[0]; print("speech frames where the background wins (s):", [round(float(np.where(sp)[0][i]) * 0.1, 1) for i in bad])
print(f"voice over background, median {np.median(ratio):.1f} dB; background louder in {100 * (ratio < 0).mean():.1f}% of speech frames")
mixw = HERE / "out" / "mix_raw.wav"; import soundfile as sf; sf.write(mixw, np.clip(voice + bg, -1, 1), SR)
m = subprocess.run(["ffmpeg", "-i", str(mixw), "-af", "loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr
J = json.loads(re.findall(r"\{[^{}]*\}", m)[-1])
af = f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={J['input_i']}:measured_TP={J['input_tp']}:measured_LRA={J['input_lra']}:measured_thresh={J['input_thresh']}:offset={J['target_offset']}:linear=true"
subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(mixw), "-af", af, "-ar", "48000", str(HERE / "out" / "mix.wav")], check=True)
out = HERE / "out" / "look_test_b.mp4"
subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(HERE / "out" / "video_only.mp4"), "-i", str(HERE / "out" / "mix.wav"), "-c:v", "copy", "-c:a", "aac", "-b:a", "256k", "-shortest", str(out)], check=True)
m = subprocess.run(["ffmpeg", "-i", str(out), "-af", "loudnorm=print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr
J = json.loads(re.findall(r"\{[^{}]*\}", m)[-1]); print("final mp4: integrated", J["input_i"], "LUFS, true peak", J["input_tp"], "dBTP")
print("missing effects:", missing or "none")
