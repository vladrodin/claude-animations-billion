"""Render the test scene. usage: render.py --stills 1.0,6.2,...  (-> build/stills + build/sheet.jpg)  |  render.py (-> build/scene.mp4, 30 fps, 1280x720, with build/mix.wav)"""
import sys, json, base64, pathlib, asyncio, subprocess
from playwright.async_api import async_playwright
H = pathlib.Path(__file__).resolve().parent; sys.path.insert(0, str(H.parents[3] / "_shared" / "toolkit")); from tk import CHROME
FPS = 30; DUR = json.loads(open(H / "timeline.js").read().split("=", 1)[1].rstrip(";\n"))["dur"]
arg = lambda k, d=None: sys.argv[sys.argv.index(k) + 1] if k in sys.argv else d
async def page(b):
    pg = await b.new_page(viewport={"width": 1280, "height": 720}); errs = []
    pg.on("pageerror", lambda e: errs.append(str(e))); pg.on("console", lambda m: m.type in ("error", "warning") and errs.append(m.text))
    await pg.goto((H / "index.html").as_uri()); await pg.evaluate("window.platesReady")
    await pg.evaluate("Promise.all([document.fonts.load('bold 30px Hand'), document.fonts.load('30px Anton')])"); pg.errs = errs; return pg
async def grab(pg, t):
    d = await pg.evaluate(f"(()=>{{try{{draw({t})}}catch(e){{return 'ERR'+e.stack}};return document.getElementById('c').toDataURL('image/jpeg',0.9).split(',')[1]}})()")
    if d.startswith("ERR"): raise RuntimeError(f"t={t}: {d[3:400]}")
    return base64.b64decode(d)
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME, args=["--allow-file-access-from-files"]); pg = await page(b)
        if "--stills" in sys.argv:
            out = H / "build/stills"; out.mkdir(parents=True, exist_ok=True); ts = [float(x) for x in arg("--stills").split(",")]
            fs = []
            for t in ts: f = out / f"t{t:06.2f}.jpg"; f.write_bytes(await grab(pg, t)); fs.append(f)
            import cv2, numpy as np
            im = [cv2.resize(cv2.imread(str(f)), (640, 360)) for f in fs]
            for f, m in zip(fs, im): cv2.putText(m, f.stem, (6, 20), 0, 0.6, (0, 255, 255), 2)
            while len(im) % 3: im.append(np.zeros_like(im[0]))
            cv2.imwrite(str(H / "build/sheet.jpg"), np.vstack([np.hstack(im[i:i + 3]) for i in range(0, len(im), 3)]))
        else:
            vid = H / "build/video.mp4"
            ff = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", str(FPS), "-i", "-", "-c:v", "libx264", "-preset", "veryfast",
                                   "-pix_fmt", "yuv420p", "-crf", "19", "-threads", "2", str(vid)], stdin=subprocess.PIPE)
            for n in range(int(DUR * FPS)): ff.stdin.write(await grab(pg, n / FPS))
            ff.stdin.close(); ff.wait()
            subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(vid), "-i", str(H / "build/mix.wav"), "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-shortest", str(H / "build/scene.mp4")], check=True)
        if pg.errs: print("PAGE ERRORS:", pg.errs[:8])
        await b.close()
asyncio.run(main())
