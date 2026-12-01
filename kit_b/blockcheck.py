"""blockcheck.py: a block helper's whole check round in ONE command (1 Dec 2026, token review of Part 4).

Why: Part 4's helpers spent ~21 turns each on checks (chk.js 4.7, precheck 3.7, stills 4.6, look.py 8.1), each a separate step that
re-read ~250K of context. This runs the SAME checks in one step and prints only what concerns this block. Nothing is skipped.

usage (from Animation/):
  python3 "2D/Billion Counter/kit_b/blockcheck.py" <part dir> <block file> [--views v1 v2 ...] [--at t1 t2 ...] [--no-stills] [--out DIR]
  e.g.  python3 "2D/Billion Counter/kit_b/blockcheck.py" "2D/Billion Counter/vid4 (Anthropic)/host/p6" p6_seriesI.js --at 21.4 22.0

It runs, in order (the heavy ones through _shared/toolkit/turn.sh, so they take turns with other helpers):
  1. node chk.js                          -> SHORT / CUT lines for YOUR views, the "views without drawing" line, any error
  2. precheck.py --checks-only            -> every CHECK_* row that names one of YOUR views, and each check's count for you
  3. render.py --stills (--pages 2)       -> 3 stills per view (just after the start, the middle, just before the end) + any --at times
  4. look.py sheet                        -> sheets of <= 6 stills each, in --out (default <part dir>/out/blockcheck/<block>/)
Then YOU look at every sheet (layout / staging), and use `look.py crop` at full size on every hand on a prop, grip, contact, overlap
or pixel doubt, exactly as the brief says. Exit code 1 if any check has a row for your views (fix all of them, then run again).
--views limits the round to some of your views (e.g. after fixing one); by default every view in your block's span.
"""
import json, pathlib, re, subprocess, sys

a = sys.argv[1:]
if len(a) < 2: sys.exit(__doc__)
ROOT = pathlib.Path(__file__).resolve().parents[3]          # Animation/
PART = pathlib.Path(a[0]).resolve(); BLOCK = a[1]; N = re.match(r"p(\d+)", PART.name).group(1); PAGE = PART / f"p{N}.html"

def opt(name):
    if name not in a: return []
    i = a.index(name) + 1; out = []
    while i < len(a) and not a[i].startswith("--"): out.append(a[i]); i += 1
    return out

OUT = pathlib.Path(opt("--out")[0]).resolve() if opt("--out") else PART / "out" / "blockcheck" / BLOCK.replace(".js", "")
OUT.mkdir(parents=True, exist_ok=True)
PY = str(ROOT / ".venv" / "bin" / "python"); TURN = ["bash", str(ROOT / "_shared" / "toolkit" / "turn.sh")]

# ---------- the block's views (from its CONTINUITY row: blockinfo.py) ----------
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent)); from blockinfo import block_info
views = block_info(PART, BLOCK)["views"]
only = opt("--views")
if only: views = [v for v in views if v[0] in only or v[0].split(":")[-1] in only]
ids = sorted({v[0] for v in views} | {v[0].split(":")[-1] for v in views}, key=len, reverse=True)
mine = lambda line: any(re.search(r"(?<![\w])" + re.escape(i) + r"(?![\w])", line) for i in ids)
print(f"== {BLOCK}: {len(views)} views: " + ", ".join(f"{v[0]} {v[1]:.2f}-{v[2]:.2f}" for v in views))
bad = 0

# ---------- 1. chk.js ----------
r = subprocess.run(["node", "chk.js"], cwd=PART, capture_output=True, text=True)
print("\n== 1. chk.js" + (" (exit %d)" % r.returncode if r.returncode else ""))
for line in (r.stdout + r.stderr).splitlines():
    if line.startswith(("SHORT", "CUT")) and mine(line): print("  " + line); bad += 1
    elif line.startswith("views without drawing") and mine(line): print("  " + line); bad += 1
    elif re.search(r"Error|error|throw", line): print("  " + line[:300]); bad += 1
print("  (your views: no SHORT / CUT lines)" if bad == 0 else "")

# ---------- 2. precheck --checks-only ----------
print("== 2. precheck --checks-only (rows for your views)")
r = subprocess.run(TURN + [PY, str(ROOT / "2D/Billion Counter/kit_b/precheck.py"), str(PAGE), "--checks-only"], cwd=ROOT, capture_output=True, text=True)
cur, counts, rows = None, {}, []
for line in r.stdout.splitlines():
    m = re.match(r"^(CHECK_\w+): (\d+) rows", line)
    if m: cur = m.group(1); counts[cur] = 0; continue
    if line.startswith("   ") and cur and mine(line): counts[cur] += 1; rows.append(f"  {cur}: {line.strip()[:300]}")
    elif "not defined" in line: print("  " + line)
for k, v in counts.items(): print(f"  {k}: {v} rows for your views")
print("\n".join(rows)); bad += len(rows)
errs = [l for l in (r.stdout + r.stderr).splitlines() if re.search(r"Error|pageerror|Traceback", l)]
if errs: print("  page errors:\n    " + "\n    ".join(e[:300] for e in errs[-8:])); bad += 1

# ---------- 3 + 4. stills and sheets ----------
if "--no-stills" not in a:
    ts = []
    for v in views:
        s, e = v[1], v[2]
        if ":" in v[0]: ts.append(round((s + e) / 2, 2)); continue   # a slide / turn: one still in the middle
        ts += [round(s + min(0.15, (e - s) / 4), 2), round((s + e) / 2, 2), round(e - min(0.15, (e - s) / 4), 2)]
    ts = sorted(set(ts + [round(float(t), 2) for t in opt("--at")]))
    for f in OUT.glob("still_*.png"): f.unlink()
    for f in OUT.glob("sheet_*.jpg"): f.unlink()
    r = subprocess.run(TURN + [PY, str(ROOT / "2D/Billion Counter/kit_b/render.py"), str(PAGE), "--stills", *map(str, ts), "--pages", "2", "--out", str(OUT)],
                       cwd=ROOT, capture_output=True, text=True)
    err = [l for l in (r.stdout + r.stderr).splitlines() if l.startswith("errors:") and "none" not in l]
    files = sorted(OUT.glob("still_*.png"), key=lambda f: float(f.stem[6:]))
    print(f"== 3. stills: {len(files)} of {len(ts)} at {ts}" + ("\n  " + "\n  ".join(err) if err else ""))
    if err or r.returncode: bad += 1; print((r.stderr or r.stdout)[-600:])
    sheets = []
    for k in range(0, len(files), 6):
        sh = OUT / f"sheet_{k // 6 + 1}.jpg"
        subprocess.run([PY, str(ROOT / "_shared/toolkit/look.py"), "sheet", str(sh), *map(str, files[k:k + 6])], cwd=ROOT, capture_output=True)
        sheets.append(sh)
    print("== 4. look at each sheet (layout/staging), then look.py crop at full size for every contact / grip / overlap doubt:")
    for sh in sheets: print("  " + str(sh))
print(f"\n== {'0 rows for your views' if bad == 0 else f'{bad} problem lines for your views: fix all, then run again'}")
sys.exit(1 if bad else 0)
