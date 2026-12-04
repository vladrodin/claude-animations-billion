"""Reading-time probe: for every cut, when does each on-screen text (tags, labels, stamps, signs) first appear?
Samples every 0.2 s through each cut at the CURRENT timing (cuts.js). Writes text_probe.json: [{i, shot, angle, t, dur, texts:{text: first_seen_s}}]"""
import json, asyncio, pathlib, sys
from playwright.async_api import async_playwright
H = pathlib.Path(__file__).resolve().parent; sys.path.insert(0, str(H.parents[3] / "_shared" / "toolkit")); from tk import CHROME
C = json.load(open(H / "cuts.json"))
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME, args=["--allow-file-access-from-files"]); pg = await b.new_page(viewport={"width": 1920, "height": 1080})
        await pg.goto((H / "index.html").as_uri()); await pg.evaluate("window.platesReady || 1")
        cuts = C["cuts"]; ends = [c["t"] for c in cuts[1:]] + [C["duration"]]; out = []
        for i, c in enumerate(cuts):
            ts = []; t = c["t"] + 0.02
            while t < ends[i] - 0.02: ts.append(round(t, 3)); t += 0.2
            res = await pg.evaluate("ts => ts.map(t => probe(t))", ts); seen = {}
            for t, ss in zip(ts, res):
                for s in ss:
                    s = s.strip()
                    if s and s not in seen: seen[s] = round(t - c["t"], 2)
            out.append({"i": i, "shot": c["shot"], "angle": c["angle"], "t": c["t"], "dur": round(ends[i] - c["t"], 2), "texts": seen})
        json.dump(out, open(H / "text_probe.json", "w"), indent=0, ensure_ascii=False); print(len(out), "cuts probed")
asyncio.run(main())
