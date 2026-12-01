"""blockcheck.py: a block helper's whole check round in ONE command (1 Dec 2026, token review of Part 4).

Why: Part 4's helpers spent ~21 turns each on checks (chk.js 4.7, precheck 3.7, stills 4.6, look.py 8.1), each a separate step that
re-read ~250K of context. This runs the SAME checks in one step and prints only what concerns this block. Nothing is skipped.

usage (from Animation/):
  python3 "2D/Billion Counter/kit_b/blockcheck.py" <part dir> <block file> [--views v1 v2 ...] [--at t1 t2 ...] [--no-stills] [--out DIR]
  e.g.  python3 "2D/Billion Counter/kit_b/blockcheck.py" "2D/Billion Counter/vid4 (Anthropic)/host/p6" p6_seriesI.js --at 21.4 22.0

It runs, in order (the page through _shared/toolkit/turn.sh, so it takes turns with other helpers):
  1. node chk.js                          -> SHORT / CUT lines for YOUR views, the "views without drawing" line, any error
  2. ONE page load (blockcheck_page.py):  CHECK_COVER / CHECK_CONTACT / CHECK_LAYOUT on YOUR views only (the same per-view checks
     precheck.py runs, so the same rows for your views), CHECK_ALIVE / CHECK_LINES whole (cheap; filtered to your views)
  3. ... and in the same page: 3 stills per view (just after the start, the middle, just before the end) + any --at times
  --whole runs step 2 over every view of the part, as precheck.py does (slower; for proving the rows match)
  4. look.py sheet                        -> sheets of <= 6 stills each, in --out (default <part dir>/out/blockcheck/<block>/)
Then YOU look at every sheet (layout / staging), and use `look.py crop` at full size on every hand on a prop, grip, contact, overlap
or pixel doubt, exactly as the brief says. Exit code 1 if any check has a row for your views (fix all of them, then run again).
--views limits the round to some of your views (e.g. after fixing one); by default every view in your block's span.
1 Dec 2026 (token review 2: on Part 6 the fixers spent ~a third of their tokens finding where a row points): every row now prints
  `still:` a full-size still at its time (out/blockcheck/<block>/row_<t>.png, same page load), `crop:` a ready full-size crop when
  the row gives a box (layout edge rows), and `where:` the lines of YOUR file that name the row's view, people and labels.
  Look at the still / crop directly; `look.py crop` it further only if the fault is not obvious.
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
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent)); from blockinfo import block_info, row_time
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

# ---------- 2 + 3. the page checks for YOUR views and the stills: ONE page load (blockcheck_page.py, through turn.sh) ----------
ts = []
if "--no-stills" not in a:
    for v in views:
        s, e = v[1], v[2]
        if ":" in v[0]: ts.append(round((s + e) / 2, 2)); continue   # a slide / turn: one still in the middle
        ts += [round(s + min(0.15, (e - s) / 4), 2), round((s + e) / 2, 2), round(e - min(0.15, (e - s) / 4), 2)]
    ts = sorted(set(ts + [round(float(t), 2) for t in opt("--at")]))
    for f in OUT.glob("still_*.png"): f.unlink()
    for f in OUT.glob("crop_*.png"): f.unlink()
    for f in OUT.glob("sheet_*.jpg"): f.unlink()
story_ids = [v[0] for v in views if ":" not in v[0]]
cmd = TURN + [PY, str(ROOT / "2D/Billion Counter/kit_b/blockcheck_page.py"), str(PAGE), "--views", *story_ids]
cmd += (["--stills", *map(str, ts)] if ts else []) + ["--out", str(OUT)]   # --out always: the row stills go there too
if "--whole" in a: cmd += ["--whole"]
r = subprocess.run(cmd, cwd=ROOT, capture_output=True, text=True)
J = next((json.loads(l[len("BLOCKCHECK_JSON "):]) for l in r.stdout.splitlines() if l.startswith("BLOCKCHECK_JSON ")), None)
print("== 2. page checks (rows for your views)" + (" [--whole: every view checked]" if "--whole" in a else ""))
if J is None:
    print("  the page run failed:\n" + (r.stderr or r.stdout)[-1200:]); bad += 1; J = {"checks": {}, "secs": {}, "errors": [], "stills": []}
rows = []
SRC = (PART / BLOCK).read_text().splitlines() if (PART / BLOCK).exists() else []
STOP = set("the a an of in on at to by is it its his her their and or with without from over under into only shows bottom edge top frame "
           "touches cells head body walks front behind passes background person covers overlaps needs px between them within box sits busy "
           "drawing hard edges up starts before thing talks about shown runs outside shot needs read layout alive words".split())
def where(k, row):
    """the lines of the block file that name this row's view, people and labels (at most 3 per name, 5 names)"""
    txt = json.dumps(row, ensure_ascii=False); names = []
    for nm in [k] + re.findall(r'"([^"]{2,40})"', txt) + re.findall(r"[A-Za-z_][\w]*", txt):
        nm = nm.strip()
        if not nm or nm.lower() in STOP or nm in names or nm.isdigit() or len(nm) < 2: continue
        names.append(nm)
    out = []
    for nm in names:
        pat = re.compile(r"(?<![\w])" + re.escape(nm) + r"(?![\w])")
        hits = [str(n + 1) for n, l in enumerate(SRC) if pat.search(l) and not l.lstrip().startswith("//")]   # code lines, not the header notes
        if hits: out.append(f"{nm} :{','.join(hits[:3])}" + ("…" if len(hits) > 3 else ""))
        if len(out) >= 5: break
    return "; ".join(out)
nrows = 0
for name, res in J["checks"].items():
    items = res.items() if isinstance(res, dict) else [("", res)]
    n = 0; groups = {}                      # the same fault at several times prints once, with every time
    for k, v in items:
        for row in v:
            line = f"{k} {json.dumps(row, ensure_ascii=False)}"
            if mine(line):
                n += 1; t = row_time(k, row)
                key = (k, re.sub(r"\(\d+[^)]*\)|-?\d+\.\d+", "#", json.dumps(row[1:] if isinstance(row, list) and row and isinstance(row[0], (int, float)) else row, ensure_ascii=False)))
                groups.setdefault(key, []).append((t, k, row, line))
    for (k, _), g in groups.items():
        t, k, row, line = g[0]
        rows.append(f"  {name}: {line[:300]}" + (f"\n      + {len(g) - 1} more rows like it at " + ", ".join(f"{x[0]:.2f}" for x in g[1:]) if len(g) > 1 else ""))
        st = OUT / f"row_{round(t, 2)}.png" if t is not None else None
        if st and st.exists():
            rows.append(f"      still: {st}")
            bx = re.search(r"box (-?\d+),(-?\d+),(-?\d+),(-?\d+)", line)
            if bx:
                x0, y0, x1, y1 = map(int, bx.groups()); x0, y0 = max(0, x0 - 60), max(0, y0 - 60); x1, y1 = min(1920, x1 + 60), min(1080, y1 + 60)
                cf = OUT / f"crop_{round(t, 2)}_{len(rows)}.png"
                subprocess.run([PY, str(ROOT / "_shared/toolkit/look.py"), "crop", str(st), str(cf), str(x0), str(y0), str(x1 - x0), str(y1 - y0)], cwd=ROOT, capture_output=True)
                if cf.exists(): rows.append(f"      crop: {cf}")
        w = where(k, row)
        if w: rows.append(f"      where ({BLOCK}): {w}")
    nrows += n
    print(f"  {name}: {n} rows for your views")
print("\n".join(rows)); bad += nrows
if J["errors"]: print("  page errors:\n    " + "\n    ".join(e[:300] for e in J["errors"][-8:])); bad += 1
print("  seconds: " + ", ".join(f"{k} {v}" for k, v in J["secs"].items()))
if "--no-stills" not in a:
    files = sorted(OUT.glob("still_*.png"), key=lambda f: float(f.stem[6:]))
    print(f"== 3. stills: {len(files)} of {len(ts)} at {ts}")
    if len(files) != len(ts): bad += 1
    sheets = []
    for k in range(0, len(files), 6):
        sh = OUT / f"sheet_{k // 6 + 1}.jpg"
        subprocess.run([PY, str(ROOT / "_shared/toolkit/look.py"), "sheet", str(sh), *map(str, files[k:k + 6])], cwd=ROOT, capture_output=True)
        sheets.append(sh)
    print("== 4. look at each sheet (layout/staging), then look.py crop at full size for every contact / grip / overlap doubt:")
    for sh in sheets: print("  " + str(sh))
print(f"\n== {'0 rows for your views' if bad == 0 else f'{bad} problem lines for your views: fix all, then run again'}")
sys.exit(1 if bad else 0)
