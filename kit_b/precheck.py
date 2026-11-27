"""Before any full render: run every check a kit-B page defines, then render one still from the middle of every shot as sheets to look at.
A full render of a 2-minute page takes ~17 min; this takes a few minutes and catches what forced re-renders of the places demo (26 Nov):
people touching, walkers crossing the cast, the host hiding things, lines before their moment, subtitles too short to read.

usage (from Animation/):  .venv/bin/python "2D/Billion Counter/kit_b/precheck.py" <page.html> [--checks-only] [--stills-only] [--step S] [--per N]
  checks: whichever of CHECK_COVER(), CHECK_CONTACT(), CHECK_LINES(), CHECK_ALIVE() (acting.js aliveCheck), CHECK_LAYOUT() (checks.js layoutCheck) the page defines (each must give 0 rows)
  stills: <page folder>/out/precheck/NN_<shot>_<t>.png, one per shot of 1 s or more (slides and turns skipped), and sheets
          sheet_N.jpg of --per (default 9) stills each, made with _shared/toolkit/look.py (layout check; crop for pixel detail)
Exits 1 if any check has rows. Then look at every sheet before rendering (watch as a viewer: poses, contacts, staging, words)."""
import sys, json, pathlib, asyncio, subprocess
HERE = pathlib.Path(__file__).resolve().parent; ROOT = HERE.parents[2]
sys.path.insert(0, str(ROOT / "_shared" / "toolkit")); import tk
from playwright.async_api import async_playwright
CHECKS = ["CHECK_COVER", "CHECK_CONTACT", "CHECK_LINES", "CHECK_ALIVE", "CHECK_LAYOUT"]

async def run(page, do_checks, do_stills, step, per):
    page = pathlib.Path(page).resolve(); OUT = page.parent / "out" / "precheck"; OUT.mkdir(parents=True, exist_ok=True); fails = 0
    async with async_playwright() as p:
        b = await tk.launch(p); pg = await b.new_page(viewport={"width": 1920, "height": 1080}); errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto(page.as_uri()); await pg.wait_for_function("window.READY===true", timeout=60000)
        if do_checks:
            report = {}
            for name in CHECKS:
                if not await pg.evaluate(f"typeof {name} === 'function'"): print(f"{name}: not defined on this page"); continue
                arg = f"undefined, {step}" if name == "CHECK_CONTACT" and step else ""
                r = await pg.evaluate(f"{name}({arg})", ); report[name] = r
                rows = sum(len(v) for v in r.values()) if isinstance(r, dict) else len(r); fails += rows
                print(f"{name}: {rows} rows")
                items = r.items() if isinstance(r, dict) else [("", r)]
                for k, v in items:
                    for row in v: print("  ", k, json.dumps(row, ensure_ascii=False)[:300])
            json.dump(report, open(OUT / "checks.json", "w"), indent=1, ensure_ascii=False)
        if do_stills:
            shots = await pg.evaluate("SHOTS.map(s => [s[0], s[1], s[2]])")
            for f in OUT.glob("*.png"): f.unlink()
            files = []
            for n, (sid, a, z) in enumerate(s for s in shots if s[2] - s[1] >= 1.0):
                t = round((a + z) / 2, 2); f = OUT / f"{n:02d}_{sid}_{t}.png"
                await pg.evaluate(f"draw({t})"); await pg.locator("canvas").screenshot(path=str(f)); files.append(f)
            for f in OUT.glob("sheet_*.jpg"): f.unlink()
            for k in range(0, len(files), per):
                sheet = OUT / f"sheet_{k // per + 1}.jpg"
                subprocess.run([sys.executable, str(ROOT / "_shared/toolkit/look.py"), "sheet", str(sheet), *map(str, files[k:k + per]),
                                "--cols", "3", "--w", "1500"], check=True, capture_output=True)
                print("sheet:", sheet)
        await b.close()
    print("page errors:", errs or "none"); print("CHECKS:", "0 rows, pass" if not fails else f"{fails} rows, FIX BEFORE RENDERING")
    return 1 if fails or errs else 0

a = sys.argv[1:]; step = float(a[a.index("--step") + 1]) if "--step" in a else None; per = int(a[a.index("--per") + 1]) if "--per" in a else 9
sys.exit(asyncio.run(run(a[0], "--stills-only" not in a, "--checks-only" not in a, step, per)))
