"""Mix a kit-B video: voice lines (voice/<key>.wav at out/voice.json's VO starts) + effects (out/sfx.json) + beds, check that the
voice sits over the background (Finn's gate), two-pass loudnorm to -14 LUFS (wav master at -1.5 dBTP), mux with
out/video_only.mp4 -> out/<name>.mp4, then measure the mp4. Moved from channel/look_test_b/mix_lt.py (no music, base rule).
usage (from Animation/):  .venv/bin/python "2D/Billion Counter/kit_b/mix.py" <video folder> [--name look_test_b] [--design <moments.json>] [--loudnorm] [--audio-only]
  --audio-only: no video needed (after render.py --sound-only): out/<name>.wav + every moment/bed/music check, BEFORE the one render.
  DEFAULT (owner, 26 Nov: "make it the kit's default"): the sound-design master below, with no moments unless --design names a
  moments.json. --loudnorm keeps the old two-pass loudnorm mix (the approved look test's audio, bit-identical).
  --music <name>[:dB][@s]: a music bed (@s: start the track s seconds in, faded in as usual) from _shared/sound-pack/music, dB under the voice while he talks (default -17), +4 dB in his
  pauses, dipped before designed moments with everything else. Joined films: --no-fade-in/--no-fade-out/--music-in/--music-out (below). Off unless named (owner 27 Nov: the host format uses a PixelLab bed, vid4 = bc4-c3:-15; CHANNEL.md).
  Beds: [file, t0, t1, dB] or [file, t0, t1, dB, {"lp": Hz}] (a soft low-pass on that bed; opt-in, the 4-field form is unchanged).
  --gain <dB>: master by this fixed gain instead of aiming at -14 LUFS (a test page with no voice would otherwise be raised until its
  effects and beds alone hit -14; use the episode's own gain from its mix_report.json, e.g. vid4 Part 1: +5.0).
  The designed mix (sound-design skill, 26 Nov): the big beats in moments.json become layered stacks with a dip before them and the
  crack allowed briefly over the voice (design.py apply_moments / render_moment / contrast_curve / hero_cap), the voice gets
  dialogue compression, and the master is ONE fixed gain + a short limiter (design.py master), never loudnorm (rules-2d SOUND,
  owner OK 26 Nov). Each moment is then measured on the final master (check_moments)."""
import sys, json, pathlib, subprocess, re, shutil, numpy as np, soundfile as sf
ROOT = pathlib.Path(__file__).resolve().parents[3]; SFX = ROOT / "_shared" / "sound-pack" / "sfx"
SR = 48000; GSFX = -5   # GSFX: all effects sit lower so the voice stays on top
a = sys.argv[1:]; HERE = pathlib.Path(a[0]).resolve(); NAME = a[a.index("--name") + 1] if "--name" in a else HERE.name; OUT = HERE / "out"
DESIGN = "--loudnorm" not in a; FIXG = float(a[a.index("--gain") + 1]) if "--gain" in a else None; MOMF = pathlib.Path(a[a.index("--design") + 1]).resolve() if "--design" in a else None
if DESIGN:
    import importlib.util
    _sp = importlib.util.spec_from_file_location("sd", ROOT / ".claude" / "skills" / "sound-design" / "scripts" / "design.py"); sd = importlib.util.module_from_spec(_sp); _sp.loader.exec_module(sd)
V = json.load(open(OUT / "voice.json")); END, VO = V["end"], V["vo"]; N = int(SR * END)
if "--to-picture" in sys.argv:   # joined films (2 Dec): the mix is EXACTLY the picture long, so join_parts.py never pads zeros (a gap +
    # a step = a tick once the bed carries across the join) or trims the next part's crossfade-in; END stays the voice timeline
    _pf = subprocess.run(["ffprobe", "-v", "error", "-count_packets", "-select_streams", "v:0", "-show_entries", "stream=nb_read_packets,r_frame_rate", "-of", "json", str(OUT / "video_only.mp4")], capture_output=True, text=True).stdout
    _st = json.loads(_pf)["streams"][0]; _a, _b = map(int, _st["r_frame_rate"].split("/")); N = int(round(int(_st["nb_read_packets"]) * _b / _a * SR)); print(f"--to-picture: {N} samples ({N / SR:.4f} s; voice END {END:.4f})")
def dec(p): return np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", str(p), "-f", "f32le", "-ac", "2", "-ar", str(SR), "-"], capture_output=True, check=True).stdout, np.float32).reshape(-1, 2).copy()
def add(buf, a, s):
    if s < 0: a, s = a[-s:], 0
    a = a[:N - s]; buf[s:s + len(a)] += a
db = lambda g: 10 ** (g / 20)
voice, bg, beds = np.zeros((N, 2), np.float32), np.zeros((N, 2), np.float32), np.zeros((N, 2), np.float32)
for k, t in VO.items(): add(voice, dec(HERE / "voice" / f"{k}.wav"), int(t * SR))
if DESIGN: vm = sd.voice_comp(voice.mean(1), SR); voice = np.repeat(vm[:, None], 2, 1).astype(np.float32)   # dialogue compression (words never moved)
P = json.load(open(OUT / "sfx.json")); missing = []; MOM = []
if DESIGN:                                   # the moments replace their anchor (and listed) events; scenes = the page's SHOTS
    moms = json.load(open(MOMF))["moments"] if MOMF else []
    SH = json.load(open(OUT / "shots.json")) if (OUT / "shots.json").exists() else [["all", 0, END]]; scene_of = lambda t: next((s[0] for s in SH if s[1] <= t < s[2]), SH[-1][0])
    ev, MOM = sd.apply_moments([{"t": t, "name": f, "gain": g} for t, f, g in P["events"]], moms, scene_of)
    P["events"] = [[e["t"], e["name"], e["gain"]] for e in ev]
for t, f, g in P["events"]:
    p = SFX / f"{f}.mp3"
    if not p.exists(): missing.append(f); continue
    a = dec(p)[: int(1.2 * SR)] * db(g + GSFX)
    if DESIGN: a = np.stack([sd.clip_peaks(a[:, 0].copy(), SR, 12.0), sd.clip_peaks(a[:, 1].copy(), SR, 12.0)], 1)   # spiky files can't trip the limiter
    fo = min(int(0.15 * SR), len(a) // 3); a[-fo:] *= np.linspace(1, 0, fo)[:, None]
    e = np.convolve(np.abs(a).max(1), np.ones(240) / 240, mode="same"); on = int(np.argmax(e > e.max() * 0.25))   # land the attack on the frame
    add(bg, a, int(t * SR) - on)
for f, t0, t1, g, *bo in P["beds"]:          # optional 5th field {lp: Hz}: a soft low-pass on that bed (27 Nov, vid4 Part 2: the office
    a = dec(SFX / f"{f}.mp3"); n = int((t1 - t0) * SR)   # bed's keyboard clicks read as "typing too loud and long"; the room tone stays)
    while len(a) < n: a = np.concatenate([a, a])
    if bo and bo[0].get("lp"):
        from scipy import signal as _sg; a = _sg.sosfiltfilt(_sg.butter(2, bo[0]["lp"], "lowpass", fs=SR, output="sos"), a[:n], axis=0).astype(np.float32)
    a = a[:n] * db(g); fi = int(0.6 * SR); a[:fi] *= np.linspace(0, 1, fi)[:, None]; a[-fi:] *= np.linspace(1, 0, fi)[:, None]; add(bg, a, int(t0 * SR)); add(beds, a, int(t0 * SR))
MUS = sys.argv[sys.argv.index("--music") + 1] if "--music" in sys.argv else None; music = np.zeros((N, 2), np.float32)
# music across part joins (2 Dec, owner "music carry on"): --no-fade-in / --no-fade-out keep the bed at level at that end (the neighbour
# part carries it); --music-in NAME@POS [--xf-in S]: the previous part's track continues from POS and crossfades into this bed over the
# first S s (default 2); --music-out NAME@POS [--xf-out S]: the next part's track (the S s before its @POS) crossfades in over the last
# S s, so the next part (mixed --no-fade-in --music NAME@POS) picks up exactly there. Both off unless named: one-part videos unchanged.
_o = lambda k, d=None: sys.argv[sys.argv.index(k) + 1] if k in sys.argv else d
NOFI, NOFO = "--no-fade-in" in sys.argv, "--no-fade-out" in sys.argv; MIN, MOUT = _o("--music-in"), _o("--music-out"); XFI, XFO = float(_o("--xf-in", 2)), float(_o("--xf-out", 2))
if MUS:   # a music bed (owner 27 Nov, vid4 Part 1 notes: "maybe we can even add some background music"); off unless named: --music name[:dB]
    mus, _, moff = MUS.partition("@"); moff = float(moff) if moff else 0.0     # name[:dB][@start s]: start the track later (27 Nov, vid4 Part 2: take 3 from its second section)
    mname, _, mdb = mus.partition(":"); mdb = float(mdb) if mdb else -17.0       # dB under the voice's active level while he talks
    m0 = dec(ROOT / "_shared" / "sound-pack" / "music" / f"{mname}.mp3")[int(moff * SR):]; m = m0.copy(); xf = SR   # loop with a 1 s crossfade if the track is short
    while len(m) < N: m = np.concatenate([m[:-xf], m[-xf:] * np.linspace(1, 0, xf)[:, None] + m0[:xf] * np.linspace(0, 1, xf)[:, None], m0[xf:]])
    m = m[:N]; fi, fo = int(1.5 * SR), int(3.0 * SR)
    if not (NOFI or MIN): m[:fi] *= np.linspace(0, 1, fi)[:, None]
    if not (NOFO or MOUT): m[-fo:] *= np.linspace(1, 0, fo)[:, None]
    fr = int(0.1 * SR); nf = N // fr; fr_rms = lambda x: np.sqrt((x[: nf * fr].reshape(nf, fr, 2) ** 2).mean((1, 2)) + 1e-12)
    vr, mr = fr_rms(voice), fr_rms(m); spk = vr > vr.max() * 0.1
    for i in range(nf):                                                               # pauses under 0.4 s between words stay "talking"
        if not spk[i]:
            j = i
            while j < nf and not spk[j]: j += 1
            if j - i < 4 and i > 0 and j < nf: spk[i:j] = True
    m *= db(20 * np.log10(np.median(vr[spk])) + mdb - 20 * np.log10(np.median(mr[mr > mr.max() * 0.05])))
    if MIN or MOUT:   # music across part joins (owner 2 Dec, "music carry on"): an equal-power crossfade with the neighbour part's bed
        aim = 20 * np.log10(np.median(vr[spk])) + mdb
        def nb(spec, a, b, r0, r1):   # the neighbour's track from a to b s (zeros outside it), levelled on its r0-r1 s (what that part plays) as this part levels its own bed
            nm, _, ps = spec.partition("@"); ps = float(ps or 0); t = dec(ROOT / "_shared" / "sound-pack" / "music" / f"{nm}.mp3")
            ref = t[max(0, int(r0 * SR)): int(r1 * SR)]; k = len(ref) // fr; rr = np.sqrt((ref[: k * fr].reshape(k, fr, 2) ** 2).mean((1, 2)) + 1e-12)
            out = np.zeros((int(round((b - a) * SR)), 2), np.float32); i0, i1 = int(a * SR), int(a * SR) + len(out)
            seg = t[max(0, i0): max(0, min(i1, len(t)))]; out[max(0, -i0): max(0, -i0) + len(seg)] = seg[: len(out) - max(0, -i0)]
            return out * db(aim - 20 * np.log10(np.median(rr[rr > rr.max() * 0.05])))
        if MIN:    # head: the previous part's track carries on from where it stopped and fades out while this bed fades in
            h = int(XFI * SR); ps = float(MIN.partition("@")[2] or 0); A = nb(MIN, ps, ps + XFI, ps - END, ps)[:h]; th = np.linspace(0, np.pi / 2, h)[:, None]
            m[:h] = m[:h] * np.sin(th) + A * np.cos(th)
        if MOUT:   # tail: the next part's track comes in (its own seconds just before its @start) while this bed fades out
            h = int(XFO * SR); ps = float(MOUT.partition("@")[2] or 0); B = nb(MOUT, ps - XFO, ps, ps, ps + END)[:h]; th = np.linspace(0, np.pi / 2, h)[:, None]
            m[-h:] = m[-h:] * np.cos(th) + B * np.sin(th)
        print("music joins:", (f"in from {MIN} over {XFI:g} s" if MIN else "fade-in" if not NOFI else "no fade-in"), "|", (f"out to {MOUT} over {XFO:g} s" if MOUT else "fade-out" if not NOFO else "no fade-out"))
    lift = np.convolve(np.where(spk, 0.0, 4.0), np.ones(3) / 3, mode="same")         # +4 dB in the narration's gaps, eased over 0.3 s
    gm = np.ones(N, np.float32); gm[: nf * fr] = np.repeat(10 ** (lift / 20), fr); m *= gm[:, None]
    music = m.astype(np.float32); bg += music; print(f"music: {mname}" + (f" from {moff:g} s" if moff else "") + f", {mdb:+.0f} dB under the voice while he talks, +4 dB in his pauses")
hero = np.zeros(N, np.float32)
if DESIGN:                                   # each moment: one layered stack at the voice's active level (+ its tier), everything else dips first
    vdb = sd.active_db(voice.mean(1), SR)
    for m in MOM:
        st, c = sd.render_moment(m, lambda nm: dec(SFX / f"{nm}.mp3").mean(1), SR)
        st = st * 10 ** ((vdb + m.get("db", sd.TIER_DB[m.get("tier", "hero")]) + 20) / 20); i0 = int(m["t"] * SR) - c; a0 = max(0, i0)
        hero[a0:i0 + len(st)] += st[a0 - i0: N - i0]
    cc = sd.contrast_curve(N, SR, MOM); bg *= cc[:, None]; beds *= cc[:, None]; music *= cc[:, None]   # (music is inside bg: dipped there too)
    hero = sd.hero_cap(hero, voice.mean(1), SR, MOM); bg += hero[:, None]
# voice over background during speech (median of 100 ms frames)
fr = int(0.1 * SR); rms = lambda x: np.sqrt((x[: len(x) // fr * fr].reshape(-1, fr, 2) ** 2).mean((1, 2)) + 1e-12)
rv, rb = rms(voice), rms(bg); sp = rv > rv.max() * 0.1
ratio = 20 * np.log10(rv[sp] / rb[sp]); bad = np.where(ratio < 0)[0]; print("speech frames where the background wins (s):", [round(float(np.where(sp)[0][i]) * 0.1, 1) for i in bad])
print(f"voice over background, median {np.median(ratio):.1f} dB; background louder in {100 * (ratio < 0).mean():.1f}% of speech frames")
mixw = OUT / "mix_raw.wav"
if DESIGN:                                   # float pre-master (peaks over full scale survive to the limiter), then fixed gain + limiter
    sf.write(mixw, voice + bg, SR, subtype="FLOAT"); I, TP, GAIN = sd.master(mixw, OUT / "mix.wav", SR, target=-14.0, tp=-1.5, fixed_gain=FIXG)
    print(f"master (fixed gain {GAIN:+.1f} dB + limiter): {I:.1f} LUFS, {TP:.1f} dBTP")
    pre = sd.check_moments((voice + bg).mean(1), voice.mean(1), SR, MOM); fin = sf.read(OUT / "mix.wav", dtype="float32")[0].mean(1)
    mf, vf = sd.master_stems(fin, (voice + bg).mean(1), voice.mean(1), SR, GAIN)
    rows = sd.check_moments(mf, vf, SR, MOM, onsets={r["id"]: r["onset_ms"] for r in pre})
    for r in rows: print("moment", r["id"], r["tier"], "at", r["t"], "| punch", r["punch_db"], "dB, phone", r["phone_db"], "dB, over voice", r["over_voice_db"], "dB, onset", r["onset_ms"], "ms |", "PASS" if r["pass"] else "FAIL")
    json.dump({"moments": rows, "moments_premaster": pre, "master": {"lufs": I, "true_peak": TP, "gain": GAIN}}, open(OUT / "mix_report.json", "w"), indent=1)
else: sf.write(mixw, np.clip(voice + bg, -1, 1), SR)
m = subprocess.run(["ffmpeg", "-i", str(mixw), "-af", "loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr
J = json.loads(re.findall(r"\{[^{}]*\}", m)[-1])
af = f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={J['input_i']}:measured_TP={J['input_tp']}:measured_LRA={J['input_lra']}:measured_thresh={J['input_thresh']}:offset={J['target_offset']}:linear=true"
if not DESIGN: subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(mixw), "-af", af, "-ar", "48000", str(OUT / "mix.wav")], check=True)
AUDIO_ONLY = "--audio-only" in sys.argv   # 27 Nov: check the sound BEFORE the picture is rendered (render.py --sound-only); no video needed
out = OUT / f"{NAME}.wav" if AUDIO_ONLY else OUT / f"{NAME}.mp4"
if AUDIO_ONLY: shutil.copy(OUT / "mix.wav", out)
else: subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(OUT / "video_only.mp4"), "-i", str(OUT / "mix.wav"), "-c:v", "copy", "-c:a", "aac", "-b:a", "256k", "-shortest", str(out)], check=True)
m = subprocess.run(["ffmpeg", "-i", str(out), "-af", "loudnorm=print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr
J = json.loads(re.findall(r"\{[^{}]*\}", m)[-1]); print("final " + ("wav (audio only)" if AUDIO_ONLY else "mp4") + ": integrated", J["input_i"], "LUFS, true peak", J["input_tp"], "dBTP")
print("missing effects:", missing or "none")
# the beds' own level in the final (the master's gain applied to the beds alone): room tone, not a wall of sound (26 Nov: an unlevelled
# crowd bed came out at -16 LUFS; the levelled ones then sat at -43 to -47, too quiet). Report only: the mix itself is unchanged.
def lufs(p): e = subprocess.run(["ffmpeg", "-nostats", "-i", str(p), "-af", "ebur128", "-f", "null", "-"], capture_output=True, text=True).stderr; return float(re.findall(r"I:\s+(-?[\d.]+) LUFS", e)[-1])
if P["beds"]:
    bw = OUT / "beds_raw.wav"; sf.write(bw, np.clip(beds, -1, 1), SR); gain = lufs(OUT / "mix.wav") - lufs(mixw); per = []
    for f, t0, t1, g, *_ in P["beds"]:
        seg = beds[int(t0 * SR):int(t1 * SR)]
        if len(seg) > SR: sf.write(bw, seg, SR); per.append((round(lufs(bw) + gain, 1), f, round(t0, 1)))
    bw.unlink(); loud = [x for x in per if x[0] > -28]; quiet = [x for x in per if x[0] < -40]
    print("beds in the final (LUFS, aim -30 to -38):", sorted(per, reverse=True)[:3], "... quietest", min(per) if per else None)
    if loud: print("BEDS TOO LOUD (> -28 LUFS):", loud)
    if quiet: print("BEDS TOO QUIET (< -40 LUFS, barely heard):", quiet)
    if not loud and not quiet: print("beds: OK")
if MUS:   # the music bed's own level in the final (report only)
    mw = OUT / "music_raw.wav"; sf.write(mw, np.clip(music, -1, 1), SR); print("music in the final:", round(lufs(mw) + lufs(OUT / "mix.wav") - lufs(mixw), 1), "LUFS (voice-led master at -14)"); mw.unlink()
