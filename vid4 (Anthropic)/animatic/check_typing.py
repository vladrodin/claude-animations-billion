"""Measure every type-on in the animatic (2D rulebook STAGING: ~28 letters/s, 34 for short tags; cards finish typing in 0.35 s).
Scans each cut at 4 fps, then draws the cuts that type at 30 fps, records the text drawn in the scene (txt/otxt/bigText/tag), finds strings that grow letter by letter,
and reports letters per second for each. usage: check_typing.py [--from S --to S] -> build/typing.txt"""
import json, sys, asyncio, pathlib
from playwright.async_api import async_playwright
H = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(H.parents[3] / "_shared" / "toolkit")); from tk import CHROME
CUTS = json.load(open(H / "cuts.json"))
arg = lambda k, d=None: sys.argv[sys.argv.index(k) + 1] if k in sys.argv else d
JS = r"""(([t0, t1, fps]) => { const out = [];
  for (let t = t0; t < t1; t += 1 / fps) { REC = { s: [] }; try { draw(t); } catch (e) {} const s = REC.s; REC = null; out.push([t, [...new Set(s)]]); }
  return out; })"""
async def main():
    lo, hi = float(arg("--from", 0)), float(arg("--to", 1e9))
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME, args=["--allow-file-access-from-files"])
        pg = await b.new_page(viewport={"width": 1920, "height": 1080}); await pg.goto((H / "index.html").as_uri())
        await pg.evaluate("Promise.all([document.fonts.load('bold 30px Hand'), document.fonts.load('30px Anton')])")
        cuts = CUTS["cuts"]; ends = [c["t"] for c in cuts[1:]] + [CUTS["duration"]]; rows = []
        for i, c in enumerate(cuts):
            if ends[i] < lo or c["t"] > hi: continue
            coarse = await pg.evaluate(JS, [c["t"], ends[i], 4])   # pass 1 at 4 fps: does any string grow inside this cut?
            seen = [s.strip() for _, ss in coarse for s in ss if s.strip()]
            if not any(a != b and b.startswith(a) for a in set(seen) for b in set(seen)): continue
            fr = await pg.evaluate(JS, [c["t"], ends[i], 30])   # pass 2 at 30 fps, only on cuts that type
            first = {}   # string -> first time seen
            for t, ss in fr:
                for s in ss:
                    s = s.strip()
                    if s and s not in first: first[s] = t
            full = [s for s in first if len(s) >= 4 and not any(o != s and o.startswith(s) for o in first)]
            for S in full:
                pre = sorted((first[o], o) for o in first if o != S and S.startswith(o) and len(o) < len(S))
                if len(pre) < 2: continue
                ta, pa = pre[0]; tb = first[S]
                if tb <= ta: continue
                rate = (len(S) - len(pa)) / (tb - ta + 1 / 30)
                rows.append((c["t"], f"{c['shot']}:{c['angle']}", S, len(S), round(tb - ta + 1 / 30, 2), round(rate, 1)))
        await b.close()
    lines = [f"{t:7.2f}  {a:34s} {r:5.1f}/s  {d:4.2f}s  {n:3d}  {S[:60]}" for t, a, S, n, d, r in rows]
    (H / "build" / "typing.txt").write_text("\n".join(lines) + "\n"); print("\n".join(lines)); print(len(rows), "type-ons")
asyncio.run(main())
