"""Render a kit-B video page: frames -> <page folder>/out/video_only.mp4 (30 fps, 1080p, x264 crf 17) + out/sfx.json (the
page's events()) + out/voice.json (the page's VO line starts and END, for mix.py). Moved from channel/look_test_b/render_lt.py.
usage (from Animation/):  .venv/bin/python "2D/Billion Counter/kit_b/render.py" <page.html> [--stills t1 t2 ...] [--out DIR]
stills go to out/still_<t>.png; --out writes somewhere else than <page folder>/out (a test render). The page must define draw(t), events(), END, VO and call kitBoot()."""
import sys, json, pathlib, asyncio, subprocess, base64
HERE = pathlib.Path(__file__).resolve().parent; ROOT = HERE.parents[2]
sys.path.insert(0, str(ROOT / "_shared" / "toolkit")); import tk
from playwright.async_api import async_playwright
FPS = 30
async def run(page, stills, out=None):
    page = pathlib.Path(page).resolve(); OUT = pathlib.Path(out).resolve() if out else page.parent / "out"; OUT.mkdir(parents=True, exist_ok=True)
    async with async_playwright() as p:
        b = await tk.launch(p); pg = await b.new_page(viewport={"width": 1920, "height": 1080}); errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto(page.as_uri()); await pg.wait_for_function("window.READY===true", timeout=30000)
        if stills:
            for t in stills:
                await pg.evaluate(f"draw({t})"); await pg.locator("canvas").screenshot(path=str(OUT / f"still_{t}.png"))
        else:
            END = await pg.evaluate("END")
            json.dump(await pg.evaluate("events()"), open(OUT / "sfx.json", "w"))
            json.dump({"end": END, "vo": await pg.evaluate("typeof VO !== 'undefined' ? VO : {}")}, open(OUT / "voice.json", "w"))
            ff = subprocess.Popen(["ffmpeg", "-y", "-v", "error", "-f", "image2pipe", "-framerate", str(FPS), "-i", "-", "-c:v", "libx264", "-crf", "17",
                                   "-pix_fmt", "yuv420p", str(OUT / "video_only.mp4")], stdin=subprocess.PIPE)
            n = round(END * FPS)
            for i in range(n):
                url = await pg.evaluate(f"(draw({i / FPS}), document.getElementById('c').toDataURL('image/png'))")
                ff.stdin.write(base64.b64decode(url.split(",", 1)[1]))
                if i % 30 == 0: print("frame", i, "/", n, flush=True)
            ff.stdin.close(); ff.wait()
        await b.close()
    print("errors:", errs or "none")
a = sys.argv[1:]; out = None
if "--out" in a: i = a.index("--out"); out = a[i + 1]; a = a[:i] + a[i + 2:]
asyncio.run(run(a[0], [float(x) for x in a[2:]] if len(a) > 1 and a[1] == "--stills" else [], out))
