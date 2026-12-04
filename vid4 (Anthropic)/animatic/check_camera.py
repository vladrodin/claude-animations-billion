"""Camera + transition check (2D rulebook STAGING): writes build/transitions.json (place of every cut, push / splat per cut, read by
sfx_plan.py for the whooshes) and build/camera.txt: share of cuts with an active move (>= 40%), longest run of identical straight-on
pushes (< 4), and an edge test: for every cut the engine's camera pass changed, frames at 0 / 30 / 99% must not show more empty
(black) edge than the angle as drawn. usage: check_camera.py"""
import json, sys, asyncio, pathlib
from playwright.async_api import async_playwright
H = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(H.parents[3] / "_shared" / "toolkit")); from tk import CHROME
JS_STATS = r"""(() => { draw(1); const rows = CUTS.cuts.map((c, i) => { const a = A[c.shot + ':' + c.angle] || A[c.angle]; if (!a) return 'missing'; const cp = CAMP[i];
  const pz = cp && cp.push ? cp.push : typeof a.push === 'function' ? a.push(ctxFor(c.t + 0.5, i)) : a.push, [fx, fy] = a.focus, off = Math.hypot(fx - 640, fy - 360);
  return a.cam || (cp && cp.mode === 'pan') ? 'pan/track' : ((a.hand || 0) >= 1.5 || (cp && cp.mode === 'hand')) ? 'handheld' : a.whipIn ? 'whip' :
    (off >= 80 && Math.abs(pz[1] - pz[0]) >= 0.03) ? 'off-centre push' : pz[1] < pz[0] ? 'pull-out' : pz[1] === pz[0] ? 'still frame (own motion)' : 'straight push'; });
  return { rows, places: PLACES, trans: TRANS, camp: CAMP }; })()"""
JS_EDGE = r"""((i) => { const cv = document.getElementById('c'), g = cv.getContext('2d'), W = cv.width, H = cv.height;
  const edges = () => [[0, 0, 3, H], [W - 3, 0, 3, H], [0, 0, W, 3], [0, H - 3, W, 3]].map(([x, y, w, h]) => { const d = g.getImageData(x, y, w, h).data; let b = 0; for (let k = 0; k < d.length; k += 4) if (d[k] + d[k + 1] + d[k + 2] < 6) b++; return b / (d.length / 4); });
  const keep = CAMP.slice(), cuts = CUTS.cuts, end = i + 1 < cuts.length ? cuts[i + 1].t : CUTS.duration, out = [];
  for (const f of [0, 0.3, 0.99]) { const t = cuts[i].t + Math.max(0.02, f * (end - cuts[i].t));
    CAMP = keep; drawScene(ctxFor(t, i)); const e1 = edges(); CAMP = keep.map((v, j) => j === i ? null : v); drawScene(ctxFor(t, i)); const e0 = edges(); CAMP = keep;
    const w = e1.map((v, k) => v - e0[k]); if (Math.max(...w) > 0.02) out.push([f, w.map(v => +v.toFixed(2))]); }
  return out; })"""
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME, args=["--allow-file-access-from-files"])
        pg = await b.new_page(viewport={"width": 1920, "height": 1080}); errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto((H / "index.html").as_uri()); await pg.evaluate("window.platesReady || 1"); await pg.evaluate("Promise.all([document.fonts.load('bold 30px Hand'), document.fonts.load('30px Anton')])")
        S = await pg.evaluate(JS_STATS); cuts = json.load(open(H / "cuts.json"))["cuts"]; bad = []
        for i, cp in enumerate(S["camp"]):
            if cp:
                r = await pg.evaluate(JS_EDGE, i)
                if r: bad.append((i, f"{cuts[i]['shot']}:{cuts[i]['angle']}", cp["mode"], r))
        await b.close()
    rows = S["rows"]; n = len(rows); cnt = {k: rows.count(k) for k in sorted(set(rows))}
    active = sum(v for k, v in cnt.items() if k in ("pan/track", "handheld", "whip", "off-centre push")) / n
    run = mx = 0
    for r in rows: run = run + 1 if r == "straight push" else 0; mx = max(mx, run)
    tr = [{"i": i, "t": cuts[i]["t"], "cut": f"{cuts[i]['shot']}:{cuts[i]['angle']}", "place": S["places"][i], "trans": S["trans"][i]} for i in range(n)]
    (H / "build" / "transitions.json").write_text(json.dumps(tr, indent=0))
    L = [f"cuts {n}; active camera moves {active:.0%} (rule >= 40%); longest run of straight pushes {mx} (rule < 4)",
         "moves: " + ", ".join(f"{k} {v}" for k, v in cnt.items()),
         f"transitions: push {sum(1 for x in tr if x['trans'] == 'push')}, splat {sum(1 for x in tr if x['trans'] == 'splat')}, hard cut {sum(1 for x in tr if not x['trans'])}",
         f"edge test on {sum(1 for c in S['camp'] if c)} changed cuts: {len(bad)} show more empty edge" + ("".join(f"\n  {b}" for b in bad)),
         "page errors: " + (str(errs[:3]) if errs else "none")]
    (H / "build" / "camera.txt").write_text("\n".join(L) + "\n"); print("\n".join(L))
asyncio.run(main())
