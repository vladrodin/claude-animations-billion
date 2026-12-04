"""join_parts.py: join a Billion Counter video's rendered parts into ONE film (2 Dec 2026, vid4 Part 7 + film join).

Picture: each part's out/video_only.mp4 joined with the concat demuxer, stream copy (no re-encode: same x264 settings from render.py).
Sound:   each part's out/mix.wav (lossless) padded/trimmed to exactly its picture length (frames / fps), joined, encoded to AAC ONCE
         (no AAC priming gap or click at the joins, and no drift: every part's audio = its picture length to the sample).
Also writes <out dir>/film_parts.json (each part's start/end in film time: watch_prep.py reads it) and a seam sheet: for every join,
the last frame of part N beside the first frame of part N+1 (look.py sheet, 2 joins per row).

usage (from Animation/):
  .venv/bin/python "2D/Billion Counter/kit_b/join_parts.py" "<video>/host" p1 p2 p3 p4 p5 p6 p7 --out "<video>/host/film/anthropic_film.mp4"
"""
import argparse, json, subprocess, sys, tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]            # Animation/
LOOK = [str(ROOT / ".venv/bin/python"), str(ROOT / "_shared/toolkit/look.py")]


def run(cmd):
    subprocess.run(cmd, check=True)


def probe_frames(mp4):
    out = subprocess.run(["ffprobe", "-v", "error", "-count_packets", "-select_streams", "v", "-show_entries",
                          "stream=nb_read_packets,r_frame_rate", "-of", "json", str(mp4)], check=True, capture_output=True, text=True).stdout
    s = json.loads(out)["streams"][0]
    num, den = s["r_frame_rate"].split("/")
    return int(s["nb_read_packets"]), float(num) / float(den)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("host")
    ap.add_argument("parts", nargs="+")
    ap.add_argument("--out", required=True)
    a = ap.parse_args()
    host, out = Path(a.host).resolve(), Path(a.out).resolve()
    out.parent.mkdir(parents=True, exist_ok=True)
    tmp = Path(tempfile.mkdtemp(prefix="join_", dir=out.parent))
    parts, t, fps0 = [], 0.0, None
    for p in a.parts:
        vo, wav = host / p / "out" / "video_only.mp4", host / p / "out" / "mix.wav"
        for f in (vo, wav):
            if not f.exists():
                sys.exit(f"missing {f}")
        n, fps = probe_frames(vo)
        if fps0 and abs(fps - fps0) > 1e-6:
            sys.exit(f"{p}: {fps} fps, others {fps0}")
        fps0 = fps
        dur = n / fps
        fixed = tmp / f"{p}.wav"   # exactly the picture's length, 48 kHz stereo; inner joins get a 3 ms fade each side (2 Dec: the two parts' waveforms never meet, a step = a click)
        ns = int(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "stream=duration_ts", "-of", "csv=p=0", str(wav)], capture_output=True, text=True).stdout.split()[0])
        if abs(ns - round(dur * 48000)) > 48: print(f"  WARNING {p}: mix.wav is {round(dur * 48000) - ns:+d} samples off its picture (zero pad / trim at the join: remix with mix.py --to-picture)")
        run(["ffmpeg", "-y", "-v", "error", "-i", str(wav), "-af", f"apad,atrim=0:{dur:.6f}" + ("" if p == a.parts[0] else ",afade=t=in:d=0.003") + ("" if p == a.parts[-1] else f",afade=t=out:st={dur - 0.003:.6f}:d=0.003"), "-ar", "48000", "-ac", "2", "-c:a", "pcm_s16le", str(fixed)])
        parts.append({"part": p, "start": round(t, 6), "end": round(t + dur, 6), "frames": n, "video": str(vo), "wav": str(fixed)})
        t += dur
    vlist, alist = tmp / "v.txt", tmp / "a.txt"
    vlist.write_text("".join(f"file '{x['video']}'\n" for x in parts))
    alist.write_text("".join(f"file '{x['wav']}'\n" for x in parts))
    vcat, acat = tmp / "video.mp4", tmp / "audio.wav"
    run(["ffmpeg", "-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", str(vlist), "-c", "copy", str(vcat)])
    run(["ffmpeg", "-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", str(alist), "-c", "copy", str(acat)])
    run(["ffmpeg", "-y", "-v", "error", "-i", str(vcat), "-i", str(acat), "-map", "0:v:0", "-map", "1:a:0", "-c:v", "copy",
         "-c:a", "aac", "-b:a", "256k", "-movflags", "+faststart", str(out)])
    n, _ = probe_frames(out)
    want = sum(x["frames"] for x in parts)
    for x in parts:
        x.pop("wav")
    (out.parent / "film_parts.json").write_text(json.dumps({"film": str(out), "fps": fps0, "frames": n, "parts": parts}, indent=1))
    print(f"film: {out}  {n} frames ({n / fps0:.2f} s), parts sum {want} frames" + ("" if n == want else "  << FRAME COUNT MISMATCH"))
    # seam sheet: last frame of each part beside the first of the next
    seams = []
    for i in range(len(parts) - 1):
        A, B = parts[i], parts[i + 1]
        fa, fb = tmp / f"seam{i + 1}_a_{A['part']}_last.png", tmp / f"seam{i + 1}_b_{B['part']}_first.png"
        run(["ffmpeg", "-y", "-v", "error", "-ss", f"{A['end'] - 1.5 / fps0:.4f}", "-i", str(out), "-frames:v", "1", str(fa)])
        run(["ffmpeg", "-y", "-v", "error", "-ss", f"{B['start'] + 0.5 / fps0:.4f}", "-i", str(out), "-frames:v", "1", str(fb)])
        seams += [str(fa), str(fb)]
    if seams:
        sheet = out.parent / "seams_sheet.jpg"
        run(LOOK + ["sheet", str(sheet)] + seams + ["--cols", "4", "--w", "1600"])
        print(f"seams: {sheet}  (frames kept in {tmp})")
    for x in parts:
        print(f"  {x['part']}: {x['start']:8.3f} - {x['end']:8.3f}  ({x['frames']} frames)")


if __name__ == "__main__":
    main()
