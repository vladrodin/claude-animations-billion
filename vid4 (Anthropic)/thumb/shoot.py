"""Shoot the vid4 thumbnail options: thumbs.html?opt=K -> out/thumb_K.png (1920x1080), thumb_K_1280.png (YouTube upload size)
and thumb_K_phone.png (336x189, the phone feed size every option must read at), plus out/board.jpg (all options, phone size row).
usage (from Animation/):  .venv/bin/python "2D/Billion Counter/vid4 (Anthropic)/thumb/shoot.py" [A B C D]"""
import sys, pathlib, asyncio
HERE = pathlib.Path(__file__).resolve().parent; ROOT = HERE.parents[3]
sys.path.insert(0, str(ROOT / "_shared" / "toolkit")); import tk
from playwright.async_api import async_playwright
from PIL import Image

async def run(keys):
    out = HERE / "out"; out.mkdir(exist_ok=True)
    async with async_playwright() as p:
        b = await tk.launch(p); pg = await b.new_page(viewport={"width": 1920, "height": 1080}); errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        for k in keys:
            await pg.goto((HERE / "thumbs.html").as_uri() + f"?opt={k}"); await pg.wait_for_function("window.READY===true", timeout=30000)
            f = out / f"thumb_{k}.png"; await pg.locator("canvas").screenshot(path=str(f))
            rows = await pg.evaluate("window.LAYOUT_ROWS || []"); print(f"{k} layout:", "OK" if not rows else ""); [print("   ", r) for r in rows]
            im = Image.open(f).convert("RGB"); im.resize((1280, 720), Image.LANCZOS).save(out / f"thumb_{k}_1280.png")
            im.resize((336, 189), Image.LANCZOS).save(out / f"thumb_{k}_phone.png")
        await b.close()
    print("errors:", errs or "none")

keys = sys.argv[1:] or ["A", "B", "C", "D"]
asyncio.run(run(keys))
