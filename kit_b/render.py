"""Render a kit-B video page: frames -> <page folder>/out/video_only.mp4 (30 fps, 1080p, x264 crf 17) + out/sfx.json (the
page's events()) + out/voice.json (the page's VO line starts and END, for mix.py) + out/shots.json (for mix.py --design).
usage (from Animation/):  .venv/bin/python "2D/Billion Counter/kit_b/render.py" <page.html> [mode] [--out DIR] [--pages N]
  (no mode)            full render: every 5 s segment is drawn and kept in out/video_segments/, video_only.mp4 is their join
  --sound-only         only the sound files (sfx/voice/shots .json), no frames: for `mix.py --audio-only` checks BEFORE the render
  --range A B [C D..]  re-draw only the segments that touch these seconds and re-join (a picture fix after a render; the film's
                       length must be unchanged, else it refuses: every later frame would have moved)
  --adopt              cut an existing out/video_only.mp4 into segments at its keyframes (no re-encode), so --range works on it
  --stills t1 t2 ...   stills to out/still_<t>.png
--out writes somewhere else than <page folder>/out (a test render). The page must define draw(t), events(), END, VO and call kitBoot().
27 Nov 2026: the frames are drawn in parallel, each page in its own browser (_shared/toolkit/blocks.py; --pages N, default half
the cores, fewer when another render is running). Frames stay PNG: JPEG turns the page's see-through pixels into grey specks.
27 Nov (owner: "you cannot do these kind of renders every time"): segments + --range + --sound-only, so a fix costs seconds."""
import sys, json, pathlib, asyncio, math
HERE = pathlib.Path(__file__).resolve().parent; ROOT = HERE.parents[2]
sys.path.insert(0, str(ROOT / "_shared" / "toolkit")); import tk, blocks
from playwright.async_api import async_playwright
FPS, CRF, SEG = 30, 17, 150          # segments of 150 frames = 5 s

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
        if mode == "range":
            M = blocks.read_manifest(PARTS)
            if not M: sys.exit("--range: no segments yet (out/video_segments): run a full render once, or --adopt the current video")
            if M["nf"] != nf or M["fps"] != FPS: sys.exit(f"--range: the film is {nf} frames now, its segments {M['nf']}: the timing changed, every later frame moved -> full render")
            segs = [tuple(s) for s in M["segs"]]; spans = [(float(args[i]), float(args[i + 1])) for i in range(0, len(args) - 1, 2)]
            todo = [(k, a, b) for k, (a, b) in enumerate(segs) if any(a < math.ceil(t1 * FPS) + 1 and b > math.floor(t0 * FPS) for t0, t1 in spans)]
            print(f"--range {spans}: re-drawing {len(todo)} of {len(segs)} segments ({sum(b - a for _, a, b in todo) / FPS:.1f} s of {END:.1f} s)")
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
mode = {"--stills": "stills", "--sound-only": "sound", "--range": "range", "--adopt": "adopt"}.get(a[1] if len(a) > 1 else "", "full")
asyncio.run(run(a[0], mode, [float(x) for x in a[2:]] if mode in ("stills", "range") else [], out, pages))
