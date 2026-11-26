"""Reference test for the style-B kit: hash every frame a page draws (raw canvas pixels) plus its events() list,
so a kit change that alters an approved video is caught.

    .venv/bin/python "2D/Billion Counter/kit_b/frame_hash.py" baseline <page.html> <name> [--end S] [--fps N]
    .venv/bin/python "2D/Billion Counter/kit_b/frame_hash.py" check    <page.html> <name>
Runs on 3 software-canvas browsers (--workers N); about 10 min for the 10.6 s look test. Hashes live in kit_b/reference/<name>.json. The page must define draw(t), events() and set window.READY.
`check` exits 1 and lists the frames that differ."""
import sys, json, asyncio, pathlib, hashlib
HERE = pathlib.Path(__file__).resolve().parent; ROOT = HERE.parents[2]
sys.path.insert(0, str(ROOT / "_shared" / "toolkit")); import tk
from playwright.async_api import async_playwright
# GPU canvases read back slightly differently from run to run (2-4 random frames of the look test per run, 26 Nov),
# so hashing runs Chrome with software 2D canvas, which is exact. Renders keep using tk.launch.
SOFT = ["--disable-gpu", "--disable-accelerated-2d-canvas", "--disable-gpu-compositing"]
JS = """async t => { draw(t); const c = document.getElementById('c'), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data;
  const h = await crypto.subtle.digest('SHA-256', d.buffer); return [...new Uint8Array(h)].slice(0, 12).map(b => b.toString(16).padStart(2, '0')).join(''); }"""
async def _worker(p, page, idx, fps, out):
    b = await p.chromium.launch(executable_path=tk.CHROME, args=["--allow-file-access-from-files"] + SOFT)
    pg = await b.new_page(viewport={"width": 1920, "height": 1080}); errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    await pg.goto(pathlib.Path(page).resolve().as_uri()); await pg.wait_for_function("window.READY===true", timeout=60000)
    for i in idx: out[i] = await pg.evaluate(JS, i / fps)
    ev = await pg.evaluate("events()"); await b.close(); return errs, ev
async def hash_page(page, end, fps, workers=3, frames=None):
    """software-canvas hashes of every frame (or the given frame numbers), split over `workers` browsers (each frame is drawn
    on its own, so the split does not change any frame)"""
    async with async_playwright() as p:
        if not end:
            b = await p.chromium.launch(executable_path=tk.CHROME, args=["--allow-file-access-from-files"] + SOFT); pg = await b.new_page()
            await pg.goto(pathlib.Path(page).resolve().as_uri()); await pg.wait_for_function("window.READY===true", timeout=60000)
            end = await pg.evaluate("typeof END !== 'undefined' ? END : 0"); await b.close()
        n = round(end * fps); todo = list(frames) if frames is not None else list(range(n)); out = {}
        res = await asyncio.gather(*[_worker(p, page, todo[k::workers], fps, out) for k in range(workers)])
    errs = [e for r in res for e in r[0]]
    ev = hashlib.sha256(json.dumps(res[0][1], sort_keys=True).encode()).hexdigest()[:24]
    return {"page": str(pathlib.Path(page).name), "end": end, "fps": fps, "frames": [out.get(i) for i in range(n)], "events": ev, "errors": errs}
def main():
    a = sys.argv[1:]; mode, page, name = a[0], a[1], a[2]
    end = float(a[a.index("--end") + 1]) if "--end" in a else None; fps = int(a[a.index("--fps") + 1]) if "--fps" in a else 30
    ref = HERE / "reference" / f"{name}.json"; R = asyncio.run(hash_page(page, end, fps, int(a[a.index("--workers") + 1]) if "--workers" in a else 3))
    if R["errors"]: print("page errors:", R["errors"]); sys.exit(1)
    if mode == "baseline":
        ref.parent.mkdir(exist_ok=True); json.dump(R, open(ref, "w"), indent=0); print(f"baseline: {len(R['frames'])} frames + events -> {ref.name}"); return
    B = json.load(open(ref)); bad = [i for i, (x, y) in enumerate(zip(B["frames"], R["frames"])) if x != y]
    if len(B["frames"]) != len(R["frames"]): print("frame count differs:", len(B["frames"]), "->", len(R["frames"]))
    if B["events"] != R["events"]: print("events() differ")
    print(f"{len(R['frames'])} frames: {len(bad)} differ", (bad[:40] if bad else ""), "| events", "same" if B["events"] == R["events"] else "DIFFER")
    sys.exit(1 if bad or B["events"] != R["events"] or len(B["frames"]) != len(R["frames"]) else 0)
if __name__ == "__main__": main()
