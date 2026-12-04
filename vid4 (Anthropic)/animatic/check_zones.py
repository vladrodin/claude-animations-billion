"""Zone check for the Anthropic animatic (24 Nov 2026; the BRIEF's quality bar, automated). For every cut (or --shots a,b), at 30%, 62% and 95%
of the cut: every person's head (P() records it, after push/zoom) and every visible text/tag box are tested against
  - the counter zone (x > 960 and y < 125) and the subtitle zone (y > 630) on the 1280x720 layout,
  - the frame edge (a head or a text cut by the edge).
Writes build/zone_check.json and prints one line per problem. usage: check_zones.py [--shots a,b]"""
import json, sys, asyncio, pathlib
from playwright.async_api import async_playwright
H = pathlib.Path(__file__).resolve().parent; sys.path.insert(0, str(H.parents[3] / "_shared" / "toolkit")); from tk import CHROME
C = json.load(open(H / "cuts.json")); cuts = C["cuts"]; ends = [c["t"] for c in cuts[1:]] + [C["duration"]]
want = sys.argv[sys.argv.index("--shots") + 1].split(",") if "--shots" in sys.argv else None
def problems(o, cut):
    out = []
    for f in o["f"]:
        x, y, r = f["hx"], f["hy"], f["hr"]
        if x + r < 0 or x - r > 1280 or y + r < 0 or y - r > 720: continue
        if x - r < -2 or x + r > 1282 or y - r < -2: out.append(f"head cut by frame edge ({f['k']})")
        if x + 0.7 * r > 960 and y - 0.7 * r < 125: out.append(f"head in counter zone ({f['k']})")
        if y + 0.3 * r > 630: out.append(f"face in subtitle zone ({f['k']})")
    vis = set()
    for b in o["t"] + [u for u in o["ui"] if u.get("label")]:
        s = b.get("s") or b.get("label")
        if b.get("a", 1) < 0.3 or not s or not s.strip() or s in vis: continue
        if b["x1"] < 0 or b["x0"] > 1280 or b["y1"] < 0 or b["y0"] > 720: continue
        if "label" in b and b["label"] not in o.get("vis", []): continue
        if b["x0"] < -2 or b["x1"] > 1282 or b["y0"] < -2: out.append(f"text cut by frame edge: {s[:30]}"); vis.add(s)
        elif b["x1"] > 960 and b["y0"] < 125: out.append(f"text in counter zone: {s[:30]}"); vis.add(s)
        elif b["y1"] > 632: out.append(f"text in subtitle zone: {s[:30]}"); vis.add(s)
    return sorted(set(out))
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME, args=["--allow-file-access-from-files"]); pg = await b.new_page(viewport={"width": 1920, "height": 1080})
        errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto((H / "index.html").as_uri()); await pg.evaluate("window.platesReady || 1")
        rep = []
        for i, c in enumerate(cuts):
            if want and c["shot"] not in want: continue
            for k in (0.3, 0.62, 0.95):
                t = c["t"] + k * (ends[i] - c["t"])
                o = await pg.evaluate(f"(() => {{ const o = zprobe({t}); o.vis = probe({t}); return o; }})()")
                for pr in problems(o, c): rep.append({"i": i, "shot": c["shot"], "angle": c["angle"], "at": k, "t": round(t, 2), "p": pr})
        seen = set()
        for r in rep:
            key = (r["shot"], r["angle"], r["p"])
            if key in seen: continue
            seen.add(key); print(f"{r['i']:3d} {r['shot']}:{r['angle']} @{int(r['at']*100)}% t={r['t']}: {r['p']}")
        (H / "build").mkdir(exist_ok=True); json.dump(rep, open(H / "build/zone_check.json", "w"), indent=0)
        print(len(seen), "problems;", "page errors:", errs[:3])
asyncio.run(main())
