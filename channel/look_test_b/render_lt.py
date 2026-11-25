"""Render the style-B look test: frames -> mp4 (30 fps, 1080p), with voice + effects mixed to -14 LUFS.
usage: .venv/bin/python render_lt.py [--stills t1 t2 ...]   (stills go to out/still_<t>.png)"""
import sys, json, pathlib, asyncio, subprocess, base64
HERE = pathlib.Path(__file__).resolve().parent; ROOT = HERE.parents[3]
sys.path.insert(0, str(ROOT / "_shared" / "toolkit")); import tk
from playwright.async_api import async_playwright
FPS, END = 30, 10.6
async def run(stills):
    (HERE / "out").mkdir(exist_ok=True)
    async with async_playwright() as p:
        b = await tk.launch(p); pg = await b.new_page(viewport={"width": 1920, "height": 1080}); errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto((HERE / "lt.html").as_uri()); await pg.wait_for_function("window.READY===true", timeout=30000)
        if stills:
            for t in stills:
                await pg.evaluate(f"draw({t})"); await pg.locator("canvas").screenshot(path=str(HERE / "out" / f"still_{t}.png"))
        else:
            json.dump(await pg.evaluate("events()"), open(HERE / "out" / "sfx.json", "w"))
            ff = subprocess.Popen(["ffmpeg", "-y", "-v", "error", "-f", "image2pipe", "-framerate", str(FPS), "-i", "-", "-c:v", "libx264", "-crf", "17",
                                   "-pix_fmt", "yuv420p", str(HERE / "out" / "video_only.mp4")], stdin=subprocess.PIPE)
            n = round(END * FPS)
            for i in range(n):
                url = await pg.evaluate(f"(draw({i / FPS}), document.getElementById('c').toDataURL('image/png'))")
                ff.stdin.write(base64.b64decode(url.split(",", 1)[1]))
                if i % 30 == 0: print("frame", i, "/", n, flush=True)
            ff.stdin.close(); ff.wait()
        await b.close()
    print("errors:", errs or "none")
asyncio.run(run([float(a) for a in sys.argv[2:]] if len(sys.argv) > 1 and sys.argv[1] == "--stills" else []))
