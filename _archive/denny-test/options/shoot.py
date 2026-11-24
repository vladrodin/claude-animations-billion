"""Render the style options: stills for characters/backgrounds, a 2x2 motion clip. usage: shoot.py [stills|motion]"""
import sys, base64, pathlib, asyncio, subprocess
from playwright.async_api import async_playwright
H = pathlib.Path(__file__).resolve().parent; sys.path.insert(0, str(H.parents[4] / "_shared" / "toolkit")); from tk import CHROME
async def page(b, q):
    pg = await b.new_page(viewport={"width": 1280, "height": 720}); errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
    await pg.goto((H / "options.html").as_uri() + "?" + q); await pg.evaluate("window.platesReady"); await pg.evaluate("document.fonts.load('bold 30px Hand')"); pg.errs = errs; return pg
async def grab(pg, t, q=0.88):
    d = await pg.evaluate(f"(()=>{{try{{draw({t})}}catch(e){{return 'ERR'+e.stack}};return document.getElementById('c').toDataURL('image/jpeg',{q}).split(',')[1]}})()")
    if d.startswith("ERR"): raise RuntimeError(d[:400])
    return base64.b64decode(d)
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME, args=["--allow-file-access-from-files"])
        if "motion" in sys.argv:
            feels = ["now", "smooth", "twos", "bouncy"]; pgs = [await page(b, f"mode=motion&opt={f}") for f in feels]
            ff = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", "30", "-i", "-", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "20", "-threads", "2", str(H / "motion_options.mp4")], stdin=subprocess.PIPE)
            import cv2, numpy as np
            for n in range(240):
                im = [cv2.imdecode(np.frombuffer(await grab(pg, n / 30), np.uint8), 1) for pg in pgs]
                im = [cv2.resize(m, (640, 360)) for m in im]; g = np.vstack([np.hstack(im[:2]), np.hstack(im[2:])])
                ff.stdin.write(cv2.imencode(".jpg", g, [cv2.IMWRITE_JPEG_QUALITY, 90])[1].tobytes())
            ff.stdin.close(); ff.wait()
        else:
            for mode, opts in [("chars", ["round", "caric", "line", "bean"]), ("charstand", ["round", "caric", "line", "bean"]), ("bgs", ["dn_booth", "st_flat", "st_engr", "st_dior"])]:
                for o in opts: pg = await page(b, f"mode={mode}&opt={o}"); (H / f"{mode}_{o}.jpg").write_bytes(await grab(pg, 1.0)); await pg.close()
        await b.close()
asyncio.run(main())
