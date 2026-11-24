"""Render the NVIDIA sketch. render.py --stills t1,t2,... (-> build/sheet.jpg) | render.py (-> build/sketch.mp4, 15 fps, with build/mix.wav)"""
import sys, json, base64, pathlib, asyncio, subprocess
from playwright.async_api import async_playwright
H = pathlib.Path(__file__).resolve().parent; sys.path.insert(0, str(H.parents[3] / "_shared" / "toolkit")); from tk import CHROME
FPS = int(sys.argv[sys.argv.index("--fps") + 1]) if "--fps" in sys.argv else 15
DUR = json.loads((H / "timeline.js").read_text().split("=", 1)[1].rstrip(";\n"))["dur"]
arg = lambda k, d=None: sys.argv[sys.argv.index(k) + 1] if k in sys.argv else d
async def page(b):
    pg = await b.new_page(viewport={"width": 1280, "height": 720}); errs = []
    pg.on("pageerror", lambda e: errs.append(str(e))); pg.on("console", lambda m: m.type == "error" and errs.append(m.text))
    await pg.goto((H / "sketch.html").as_uri()); await pg.evaluate("window.platesReady")
    await pg.evaluate("Promise.all([document.fonts.load('bold 30px Hand'), document.fonts.load('30px Anton')])"); pg.errs = errs; return pg
async def grab(pg, t, q=0.86):
    d = await pg.evaluate(f"(()=>{{try{{draw({t})}}catch(e){{return 'ERR'+e.stack}};return document.getElementById('c').toDataURL('image/jpeg',{q}).split(',')[1]}})()")
    if d.startswith("ERR"): raise RuntimeError(f"t={t}: {d[3:500]}")
    return base64.b64decode(d)
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME, args=["--allow-file-access-from-files"]); pg = await page(b)
        if "--stills" in sys.argv:
            import cv2, numpy as np
            ts = [float(x) for x in arg("--stills").split(",")]; im = []
            for t in ts:
                m = cv2.imdecode(np.frombuffer(await grab(pg, t), np.uint8), 1); m = cv2.resize(m, (480, 270)); cv2.putText(m, f"{t:.1f}", (6, 20), 0, 0.6, (0, 255, 255), 2); im.append(m)
            c = int(arg("--cols", "4"))
            while len(im) % c: im.append(np.zeros_like(im[0]))
            cv2.imwrite(str(H / "build" / arg("--out", "sheet.jpg")), np.vstack([np.hstack(im[i:i + c]) for i in range(0, len(im), c)]))
        else:
            vid = H / "build/video.mp4"
            ff = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", str(FPS), "-i", "-", "-c:v", "libx264", "-preset", "veryfast",
                                   "-pix_fmt", "yuv420p", "-crf", "21", "-threads", "2", str(vid)], stdin=subprocess.PIPE)
            N = int(DUR * FPS)
            for n in range(N):
                ff.stdin.write(await grab(pg, n / FPS))
                if n % 1500 == 0: print("frame", n, "/", N, flush=True)
            ff.stdin.close(); ff.wait()
            subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(vid), "-i", str(H / "build/mix.wav"), "-c:v", "copy", "-c:a", "aac", "-b:a", "160k", "-shortest", str(H / "build/sketch.mp4")], check=True)
        if pg.errs: print("PAGE ERRORS:", pg.errs[:8])
        await b.close()
asyncio.run(main())
