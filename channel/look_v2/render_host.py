"""Render the host look options (styles A/B/C: set, story, expression sheet) to out/host_<key>.png. Usage: .venv/bin/python render_host.py [a1 a2 ...]"""
import sys, pathlib, asyncio
HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parents[3] / "_shared" / "toolkit"))
import tk
from playwright.async_api import async_playwright
KEYS = ["a1", "a2", "as", "b1", "b2", "b3", "b4", "bs", "c1", "c2", "cs"]
async def main(keys):
    (HERE / "out").mkdir(exist_ok=True)
    async with async_playwright() as p:
        b = await tk.launch(p); pg = await b.new_page(viewport={"width": 1920, "height": 1080}); errs = []
        pg.on("pageerror", lambda e: errs.append(str(e))); pg.on("console", lambda m: m.type == "error" and errs.append(m.text))
        await pg.goto((HERE / "host.html").as_uri()); await pg.wait_for_function("window.READY===true", timeout=30000)
        for k in keys:
            await pg.evaluate(f"show('{k}')"); await pg.locator("canvas").screenshot(path=str(HERE / "out" / f"host_{k}.png"))
        await b.close()
    print("errors:", errs or "none")
asyncio.run(main(sys.argv[1:] or KEYS))
