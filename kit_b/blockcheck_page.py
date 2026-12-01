"""blockcheck_page.py: ONE page load for a block's check round (1 Dec 2026). Called by blockcheck.py through turn.sh; prints JSON.

Why: blockcheck.py used to run precheck.py --checks-only (every CHECK_* over ALL views of the part) and then render.py --stills
(a second browser and page load). With 4 helpers sharing the one heavy-job lock, each round waited for whole-part checks of
13 other blocks. The checks already work view by view: CHECK_COVER(id) and CHECK_CONTACT(id) take one view, and layoutCheck
takes `skip` (views to leave out). So running them on THIS block's views gives exactly the rows the whole-part run gives for
those views (each view is checked from its own frames only). CHECK_ALIVE (no drawing, ~instant) and CHECK_LINES still run
whole and are filtered by blockcheck.py, because a gap can span a seam.

usage: python blockcheck_page.py <page.html> --views v1 v2 ... [--stills t1 t2 ... --out DIR] [--whole]
  --whole  run every CHECK_* over the whole part exactly as precheck.py does (used to prove both give the same rows)
"""
import asyncio, json, pathlib, sys, time

HERE = pathlib.Path(__file__).resolve().parent; ROOT = HERE.parents[2]
sys.path.insert(0, str(ROOT / "_shared" / "toolkit")); import tk
from playwright.async_api import async_playwright

a = sys.argv[1:]; PAGE = pathlib.Path(a[0]).resolve()
def opt(name):
    if name not in a: return []
    i = a.index(name) + 1; out = []
    while i < len(a) and not a[i].startswith("--"): out.append(a[i]); i += 1
    return out
VIEWS = opt("--views"); STILLS = [float(t) for t in opt("--stills")]; OUT = pathlib.Path(opt("--out")[0]) if opt("--out") else None
WHOLE = "--whole" in a

async def main():
    res = {"checks": {}, "secs": {}, "errors": [], "stills": []}
    async with async_playwright() as p:
        b = await tk.launch(p); pg = await b.new_page(viewport={"width": 1920, "height": 1080})
        pg.on("pageerror", lambda e: res["errors"].append(str(e)))
        t0 = time.time(); await pg.goto(PAGE.as_uri()); await pg.wait_for_function("window.READY===true", timeout=60000)
        res["secs"]["load"] = round(time.time() - t0, 1)
        has = lambda n: pg.evaluate(f"typeof {n} === 'function'")
        ids = json.dumps(VIEWS)
        jobs = []
        if await has("CHECK_COVER"):
            jobs.append(("CHECK_COVER", "CHECK_COVER()" if WHOLE else
                         f"(() => {{ const r = {{}}; for (const id of {ids}) if (typeof HOSTS !== 'undefined' && HOSTS[id]) Object.assign(r, CHECK_COVER(id)); return r; }})()"))
        if await has("CHECK_CONTACT"):
            jobs.append(("CHECK_CONTACT", "CHECK_CONTACT()" if WHOLE else
                         f"(() => {{ const r = {{}}; for (const id of {ids}) if (VIEWS[id] && VIEWS[id].ppl) Object.assign(r, CHECK_CONTACT(id)); return r; }})()"))
        if await has("CHECK_LAYOUT"):
            # the page's own CHECK_LAYOUT (its own step and allow-list), with layoutCheck told to skip every view that is not ours
            jobs.append(("CHECK_LAYOUT", "CHECK_LAYOUT()" if WHOLE else
                         f"""(() => {{ const mine = new Set({ids}), _lc = layoutCheck;
                             layoutCheck = s => _lc({{ ...s, skip: Object.assign({{}}, s.skip || {{}}, Object.fromEntries(SHOTS.filter(x => !mine.has(x[0])).map(x => [x[0], 1]))) }});
                             try {{ return CHECK_LAYOUT(); }} finally {{ layoutCheck = _lc; }} }})()"""))
        for n in ("CHECK_ALIVE", "CHECK_LINES"):
            if await has(n): jobs.append((n, f"{n}()"))
        for name, expr in jobs:
            t0 = time.time()
            try: res["checks"][name] = await pg.evaluate(expr)
            except Exception as e: res["errors"].append(f"{name}: {e}"[:400])
            res["secs"][name] = round(time.time() - t0, 1)
        if STILLS and OUT:
            OUT.mkdir(parents=True, exist_ok=True); t0 = time.time()
            for t in STILLS:
                f = OUT / f"still_{t}.png"; await pg.evaluate(f"draw({t})"); await pg.locator("canvas").screenshot(path=str(f)); res["stills"].append(str(f))
            res["secs"]["stills"] = round(time.time() - t0, 1)
        await b.close()
    print("BLOCKCHECK_JSON " + json.dumps(res, ensure_ascii=False))

asyncio.run(main())
