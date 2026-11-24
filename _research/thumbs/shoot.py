"""Render the thumbnail mocks A/B/C to PNGs plus a board that also shows them at YouTube's small size."""
import sys, base64, pathlib, asyncio
from playwright.async_api import async_playwright
H = pathlib.Path(__file__).resolve().parent; sys.path.insert(0, str(H.parents[3] / "_shared" / "toolkit")); from tk import CHROME
from PIL import Image, ImageDraw, ImageFont
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME, args=["--allow-file-access-from-files"])
        pg = await b.new_page(viewport={"width": 1280, "height": 720}); errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto((H / "mock.html").as_uri()); await pg.evaluate("window.ready")
        for c in "ABC":
            d = await pg.evaluate(f"(()=>{{try{{draw('{c}')}}catch(e){{return 'ERR'+e.stack}};return document.getElementById('c').toDataURL('image/png').split(',')[1]}})()")
            if d.startswith("ERR"): raise RuntimeError(d[:500])
            (H / f"mock_{c}.png").write_bytes(base64.b64decode(d))
        if errs: print(errs)
        await b.close()
    f = ImageFont.truetype('/System/Library/Fonts/Helvetica.ttc', 26)
    B = Image.new('RGB', (1280 + 40 + 336, 3 * (720 + 50)), 'white'); dr = ImageDraw.Draw(B)
    for i, c in enumerate("ABC"):
        im = Image.open(H / f"mock_{c}.png").convert('RGB'); y = i * 770
        dr.text((10, y + 10), c, fill='black', font=f); B.paste(im, (0, y + 45)); B.paste(im.resize((336, 189)), (1320, y + 45))
        dr.text((1320, y + 240), "phone feed size", fill='gray', font=f)
    B.save(H / "mock_board.jpg", quality=88)
asyncio.run(main())
