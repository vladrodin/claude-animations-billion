"""Render the look-v2 mock-up stills (each direction x each body type) to out/. Usage: .venv/bin/python render_mockups.py [1 2 3]"""
import sys, pathlib, asyncio
HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parents[3] / "_shared" / "toolkit"))
import tk
from playwright.async_api import async_playwright
MODELS = ["chibi", "cartoon", "normal"]
async def main(ds):
    (HERE / "out").mkdir(exist_ok=True)
    async with async_playwright() as p:
        b = await tk.launch(p); pg = await b.new_page(viewport={"width": 1920, "height": 1080}); errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto((HERE / "mockups.html").as_uri()); await pg.wait_for_function("window.READY===true", timeout=30000)
        for d in ds:
            for m in MODELS:
                await pg.evaluate(f"show({d}, '{m}')"); await pg.locator("canvas").screenshot(path=str(HERE / "out" / f"mock_d{d}_{m}.png"))
        await b.close()
    print("errors:", errs or "none")
asyncio.run(main([int(a) for a in sys.argv[1:]] or [1, 2, 3]))
