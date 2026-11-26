"""Render a kit-B video page: frames -> <page folder>/out/video_only.mp4 (30 fps, 1080p, x264 crf 17) + out/sfx.json (the
page's events()) + out/voice.json (the page's VO line starts and END, for mix.py). Moved from channel/look_test_b/render_lt.py.
usage (from Animation/):  .venv/bin/python "2D/Billion Counter/kit_b/render.py" <page.html> [--stills t1 t2 ...] [--out DIR] [--pages N]
stills go to out/still_<t>.png; --out writes somewhere else than <page folder>/out (a test render). The page must define draw(t), events(), END, VO and call kitBoot().
27 Nov 2026: the frames are drawn in parallel blocks, each in its own browser (_shared/toolkit/blocks.py; --pages N, default half
the cores, fewer when another render is running; --pages 1 = one page). Frames stay PNG: JPEG is faster but turns the page's see-through pixels (stamp ink, soft
edges) into grey specks, because JPEG has no transparency (tested on demo.html frame 82, 27 Nov)."""
import sys, json, pathlib, asyncio
HERE = pathlib.Path(__file__).resolve().parent; ROOT = HERE.parents[2]
sys.path.insert(0, str(ROOT / "_shared" / "toolkit")); import tk, blocks
from playwright.async_api import async_playwright
FPS = 30

async def open_page(p, page):
    b = await tk.launch(p); pg = await b.new_page(viewport={"width": 1920, "height": 1080}); errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    await pg.goto(page.as_uri()); await pg.wait_for_function("window.READY===true", timeout=30000)
    return b, pg, errs

async def run(page, stills, out=None, pages=None):
    page = pathlib.Path(page).resolve(); OUT = pathlib.Path(out).resolve() if out else page.parent / "out"; OUT.mkdir(parents=True, exist_ok=True)
    async with async_playwright() as p:
        b, pg, errs = await open_page(p, page)
        if stills:
            for t in stills:
                await pg.evaluate(f"draw({t})"); await pg.locator("canvas").screenshot(path=str(OUT / f"still_{t}.png"))
            await b.close()
        else:
            END = await pg.evaluate("END")
            json.dump(await pg.evaluate("events()"), open(OUT / "sfx.json", "w"))
            json.dump({"end": END, "vo": await pg.evaluate("typeof VO !== 'undefined' ? VO : {}")}, open(OUT / "voice.json", "w"))
            await b.close()
            async def one():
                b, pg, e = await open_page(p, page)
                async def close(pg): await b.close(); return e
                return pg, close
            for e in await blocks.render(one, lambda i: f"(draw({i / FPS}), document.getElementById('c').toDataURL('image/png'))",
                                         round(END * FPS), FPS, OUT / "video_only.mp4", 17, pages=pages, log_every=900):
                errs.extend(e)
    print("errors:", errs or "none")

a = sys.argv[1:]; out = None; pages = blocks.pages_arg(a)
if "--out" in a: i = a.index("--out"); out = a[i + 1]; a = a[:i] + a[i + 2:]
if "--pages" in a: i = a.index("--pages"); a = a[:i] + a[i + 2:]
asyncio.run(run(a[0], [float(x) for x in a[2:]] if len(a) > 1 and a[1] == "--stills" else [], out, pages))
