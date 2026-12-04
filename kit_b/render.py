"""Render a kit-B video page: frames -> <page folder>/out/video_only.mp4 (30 fps, 1080p, x264 crf 17) + out/sfx.json (the
page's events()) + out/voice.json (the page's VO line starts and END, for mix.py) + out/shots.json (for mix.py --design).
usage (from Animation/):  .venv/bin/python "2D/Billion Counter/kit_b/render.py" <page.html> [mode] [--out DIR] [--pages N]
  (no mode)            full render: every 1 s segment is drawn and kept in out/video_segments/, video_only.mp4 is their join
  --sound-only         only the sound files (sfx/voice/shots .json), no frames: for `mix.py --audio-only` checks BEFORE the render
  --range A B [C D..]  re-draw only the segments that touch these seconds and re-join (a picture fix after a render; the film's
                       length must be unchanged, else it refuses: every later frame would have moved)
  --from T             a timing change from second T on (a re-voiced line, a pause added): keep the segments that end before T,
                       re-draw everything from there to the new END in 1 s segments, re-join. T = a few seconds before the first
                       view whose timing changed (its slide/turn in included): earlier frames must not depend on later word times.
  --adopt              cut an existing out/video_only.mp4 into segments at its keyframes (no re-encode), so --range works on it
  --stills t1 t2 ...   stills to out/still_<t>.png
  --preview            a quick watch copy BEFORE the one final render: out/preview.mp4 at 960x540, ONE drawing a frame (no motion
                       blur), with out/mix.wav when it is current. ~4x cheaper. For staging/timing/what-is-where faults only: blur
                       ghosts, pixel touches and the cut-frame blend show only in the final, which is still watched whole. It never
                       touches out/video_segments or video_only.mp4, and the final render's code path is unchanged.
--out writes somewhere else than <page folder>/out (a test render). The page must define draw(t), events(), END, VO and call kitBoot().
27 Nov 2026: the frames are drawn in parallel, each page in its own browser (_shared/toolkit/blocks.py; --pages N, default half
the cores, fewer when another render is running). Frames stay PNG: JPEG turns the page's see-through pixels into grey specks.
27 Nov (owner: "you cannot do these kind of renders every time"): segments + --range + --sound-only, so a fix costs seconds.
30 Nov (owner: "it's taking way too long to render"): segments are 1 s (were 5 s), so --range re-draws only the seconds it touches,
and --from re-draws a timing change from its point on instead of the whole part. Measured on vid4 p3 (M1 Pro): a frame is ~190 ms of
drawing (4 motion-blur subframes on the GPU canvas) + ~70 ms of PNG; GPU flags, Skia Graphite and no-vsync change nothing, the
software canvas is 22x slower, raw pixels instead of PNG are slower and alter see-through pixels. Same pixels as before.
30 Nov (owner: "Yes, build the preview"): --preview, a ~4x cheaper watch copy before the one final render (p3: 3.7 min).
Also tested and dropped 30 Nov: skipping the blur on still frames (only 2-6% of p3's frames are still: hand-held and push cameras and
breathing never stop; at best ~1.2x, with visible changes) and PNG encoding in a worker while the next frame draws (7%, not identical)."""
import sys, json, pathlib, asyncio, math, subprocess
HERE = pathlib.Path(__file__).resolve().parent; ROOT = HERE.parents[2]
sys.path.insert(0, str(ROOT / "_shared" / "toolkit")); import tk, blocks
from playwright.async_api import async_playwright
FPS, CRF, SEG = 30, 17, 30           # segments of 30 frames = 1 s (30 Nov; were 5 s)
# --preview only (30 Nov): the page's drawVideo is wrapped to draw ONE subframe (as drawVideo's own o.sharp does), and the frame is
# shrunk to 960x540 before the PNG. Nothing in the kit changes; final renders never run this.
PREVIEW_JS = """() => { const DV = drawVideo; drawVideo = (X, t, o) => DV(X, t, { ...o, sharp: o.shots.map(s => s[0]) });
  const q = document.createElement('canvas'); q.width = 960; q.height = 540; const qc = q.getContext('2d'); qc.imageSmoothingQuality = 'high';
  window.__prev = t => { draw(t); qc.clearRect(0, 0, 960, 540); qc.drawImage(document.getElementById('c'), 0, 0, 960, 540); return q.toDataURL('image/png'); }; return 1; }"""

async def open_page(p, page):
    b = await tk.launch(p); pg = await b.new_page(viewport={"width": 1920, "height": 1080}); errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    await pg.goto(page.as_uri()); await pg.wait_for_function("window.READY===true", timeout=30000)
    return b, pg, errs

async def dump_sound(pg, OUT):
    END = await pg.evaluate("END")
    json.dump(await pg.evaluate("events()"), open(OUT / "sfx.json", "w"))
    json.dump({"end": END, "vo": await pg.evaluate("typeof VO !== 'undefined' ? VO : {}")}, open(OUT / "voice.json", "w"))
    json.dump(await pg.evaluate("SHOTS.map(s => [s[0], s[1], s[2]])"), open(OUT / "shots.json", "w"))   # for mix.py --design (moments by scene)
    return END

async def run(page, mode, args, out=None, pages=None):
    page = pathlib.Path(page).resolve(); OUT = pathlib.Path(out).resolve() if out else page.parent / "out"; OUT.mkdir(parents=True, exist_ok=True)
    PARTS, VID = OUT / "video_segments", OUT / "video_only.mp4"; errs = []
    async with async_playwright() as p:
        b, pg, errs = await open_page(p, page)
        if mode == "stills":
            for t in args:
                await pg.evaluate(f"draw({t})"); await pg.locator("canvas").screenshot(path=str(OUT / f"still_{t}.png"))
            await b.close(); print("errors:", errs or "none"); return
        END = await dump_sound(pg, OUT); await b.close(); nf = round(END * FPS)
        if mode == "sound":
            print(f"sound only: sfx.json, voice.json, shots.json ({END:.1f} s); no frames drawn"); print("errors:", errs or "none"); return
        if mode == "adopt":
            if not VID.exists(): sys.exit("adopt: no out/video_only.mp4 to cut")
            if blocks.frames_in(VID) != nf: sys.exit(f"adopt: the video has {blocks.frames_in(VID)} frames but the page is {nf} now: the picture is out of date, run a full render")
            segs = blocks.adopt(VID, PARTS, FPS); blocks.write_manifest(PARTS, nf=nf, fps=FPS, segs=segs, page=page.name)
            print(f"adopted {VID.name}: {len(segs)} segments ({min(b - a for a, b in segs)}-{max(b - a for a, b in segs)} frames each)"); return
        if mode == "preview":                                              # 30 Nov: a quick look BEFORE the one final render
            PV, PREV = OUT / "preview_segments", OUT / "preview.mp4"; import shutil; shutil.rmtree(PV, ignore_errors=True)
            async def onep():
                b, pg, e = await open_page(p, page); await pg.evaluate(PREVIEW_JS)
                async def close(pg): await b.close(); return e
                return pg, close
            segs = blocks.plan_segments(nf, 300); todo = [(k, a, b) for k, (a, b) in enumerate(segs)]
            for e in await blocks.render_segments(onep, lambda i: f"__prev({i / FPS})", todo, FPS, PV, 23, preset="veryfast", pages=pages, log_every=900):
                errs.extend(e)
            pv = OUT / "preview_video.mp4"; blocks.join_segments(PV, segs, pv); shutil.rmtree(PV, ignore_errors=True)
            mix, tl = OUT / "mix.wav", page.parent / "timeline.js"; note, use = "", False
            if mix.exists():
                dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(mix)], capture_output=True, text=True).stdout or 0)
                use = abs(dur - END) <= 0.1      # the same length: in sync with this picture
                if not use: note = f"out/mix.wav is {dur:.2f} s but the page is {END:.2f} s: the sound is out of date (run --sound-only + mix.py --audio-only)"
                elif tl.exists() and mix.stat().st_mtime < tl.stat().st_mtime: note = "out/mix.wav is older than timeline.js: it may be out of date (run --sound-only + mix.py --audio-only)"
            else: note = "no out/mix.wav yet: picture only (run --sound-only + mix.py --audio-only for the sound)"
            if use:
                subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(pv), "-i", str(mix), "-map", "0:v:0", "-map", "1:a:0", "-c:v", "copy", "-c:a", "aac", "-b:a", "160k", str(PREV)], check=True); pv.unlink()
            else: pv.replace(PREV)
            print(f"preview: {PREV} ({blocks.frames_in(PREV)} frames, 960x540, 1 drawing a frame: NOT the final look)" + (f"\n  note: {note}" if note else ""))
            print("errors:", errs or "none"); return
        if mode == "range":
            M = blocks.read_manifest(PARTS)
            if not M: sys.exit("--range: no segments yet (out/video_segments): run a full render once, or --adopt the current video")
            if M["nf"] != nf or M["fps"] != FPS: sys.exit(f"--range: the film is {nf} frames now, its segments {M['nf']}: the timing changed, every later frame moved -> full render")
            segs = [tuple(s) for s in M["segs"]]; spans = [(float(args[i]), float(args[i + 1])) for i in range(0, len(args) - 1, 2)]
            todo = [(k, a, b) for k, (a, b) in enumerate(segs) if any(a < math.ceil(t1 * FPS) + 1 and b > math.floor(t0 * FPS) for t0, t1 in spans)]
            print(f"--range {spans}: re-drawing {len(todo)} of {len(segs)} segments ({sum(b - a for _, a, b in todo) / FPS:.1f} s of {END:.1f} s)")
        elif mode == "from":                                               # 30 Nov: a timing change from second T on
            M = blocks.read_manifest(PARTS)
            if not M: sys.exit("--from: no segments yet (out/video_segments): run a full render once, or --adopt the current video")
            if M["fps"] != FPS: sys.exit("--from: the segments are at another frame rate: full render")
            fT = math.floor(args[0] * FPS); keep = [tuple(s) for s in M["segs"] if s[1] <= fT]
            a0 = keep[-1][1] if keep else 0; new = [(a, min(nf, a + SEG)) for a in range(a0, nf, SEG)]
            for f in PARTS.glob("seg_*.mp4"):
                if int(f.stem[4:]) >= len(keep): f.unlink()
            segs = keep + new; todo = [(len(keep) + k, a, b) for k, (a, b) in enumerate(new)]
            print(f"--from {args[0]}: keeping {len(keep)} segments (0-{a0 / FPS:.2f} s, drawn before), re-drawing {len(new)} "
                  f"({(nf - a0) / FPS:.1f} s of {END:.1f} s; the film was {M['nf']} frames, now {nf})")
        else:                                                              # full render: fresh segments
            segs = blocks.plan_segments(nf, SEG); todo = [(k, a, b) for k, (a, b) in enumerate(segs)]
            import shutil; shutil.rmtree(PARTS, ignore_errors=True)
        async def one():
            b, pg, e = await open_page(p, page)
            async def close(pg): await b.close(); return e
            return pg, close
        for e in await blocks.render_segments(one, lambda i: f"(draw({i / FPS}), document.getElementById('c').toDataURL('image/png'))",
                                              todo, FPS, PARTS, CRF, pages=pages, log_every=900):
            errs.extend(e)
        blocks.write_manifest(PARTS, nf=nf, fps=FPS, segs=segs, page=page.name); blocks.join_segments(PARTS, segs, VID)
        print(f"picture: {VID} ({nf} frames)")
    print("errors:", errs or "none")

a = sys.argv[1:]; out = None; pages = blocks.pages_arg(a)
if "--out" in a: i = a.index("--out"); out = a[i + 1]; a = a[:i] + a[i + 2:]
if "--pages" in a: i = a.index("--pages"); a = a[:i] + a[i + 2:]
mode = {"--stills": "stills", "--sound-only": "sound", "--range": "range", "--adopt": "adopt", "--from": "from", "--preview": "preview"}.get(a[1] if len(a) > 1 else "", "full")
asyncio.run(run(a[0], mode, [float(x) for x in a[2:]] if mode in ("stills", "range", "from") else [], out, pages))
