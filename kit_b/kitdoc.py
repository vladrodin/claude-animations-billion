"""kitdoc.py: look up kit / part code by NAME in one command (1 Dec 2026, token review 2).

Why: on vid4 Part 6 the block helpers still ran ~70 sed/grep reads of places.js, acting.js and rig.js on top of a 35-40K-token
pack, and the fixers spent ~32% of their tokens hunting code. This prints exactly the bodies asked for, with file:line, in ONE
step: ask for every name you need at once.

usage (from Animation/):
  python3 "2D/Billion Counter/kit_b/kitdoc.py" <part dir> NAME [NAME ...]     full code of each name (+ its comment), file:line
  python3 "2D/Billion Counter/kit_b/kitdoc.py" <part dir> p5_raid.js:raK      a name in a given file (any part's block, or a kit file)
  python3 "2D/Billion Counter/kit_b/kitdoc.py" <part dir> place:trading      a place: bed, options, standing marks, drawing code
  python3 "2D/Billion Counter/kit_b/kitdoc.py" <part dir> --find REGEX       every top-level name whose name or comment matches,
                                                                              one line each with its arguments and comment
  python3 "2D/Billion Counter/kit_b/kitdoc.py" <part dir> --list FILE        every top-level name of one file (e.g. a reference
                                                                              block p5_seriesH.js, or acting.js) with its comment
Search order for a bare NAME: pN.js, this part's block files, the kit (page order), then earlier parts' block files.
"""
import json, pathlib, re, subprocess, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kitsrc import kit_files, api, code_body, places

a = sys.argv[1:]
if len(a) < 2: sys.exit(__doc__)
PART = pathlib.Path(a[0]).resolve(); N, PAGE, KIT = kit_files(PART)
partjs = PART / f"p{N}.js"
blocks_here = sorted(f for f in PART.glob(f"p{N}_*.js"))
same = lambda d: (re.match(r"p(\d+)", d.name) or [None, None])[1] == N          # other folders of THIS part (a sandbox copy, p6 vs p6k): never searched
earlier = sorted((f for d in PART.parent.glob("p*") if d.is_dir() and d != PART and not same(d) for f in d.glob("p*_*.js")), reverse=True)
kit = [k for k in KIT if k != partjs]
ORDER = [partjs] + blocks_here + kit + earlier


def rel(p):
    p = pathlib.Path(p)
    return f"kit_b/{p.name}" if p.parent.name == "kit_b" else f"{p.parent.name}/{p.name}"


def find_file(name):
    for d in [PART] + [x for x in PART.parent.glob("p*") if x.is_dir() and x != PART and not same(x)]:
        if (d / name).exists(): return d / name
    for k in KIT:
        if k.name == name: return k
    return None


def one(name, files):
    hits = []
    for f in files:
        if not f.exists(): continue
        ln, txt = code_body(f, name)
        if txt: hits.append((f, ln, txt))
        if hits and len(hits) >= 3: break
    if not hits: return f"### `{name}`: NOT FOUND (try --find {name})"
    f, ln, txt = hits[0]
    also = "" if len(hits) == 1 else "  (also: " + ", ".join(f"{rel(h[0])}:{h[1]}" for h in hits[1:]) + ")"
    return f"### `{name}` ({rel(f)}:{ln}){also}\n```js\n{txt}\n```"


def place(name):
    pl = next((k for k in KIT if k.name == "places.js"), None)
    if not pl: return f"### place {name}: no places.js on this page"
    lines = places(pl, KIT)
    info = [l for l in lines if l.startswith(f"- **{name}**")]
    marks = [l for l in lines if l.startswith(f"- {name}: ")]
    ln, txt = code_body(pl, name)
    return (f"### place `{name}` (places.js:{ln})\n" + "\n".join(info + (["standing marks [x, y, H, layer]: " + marks[0][len(name) + 4:]] if marks else []))
            + (f"\n```js\n{txt}\n```" if txt else "\n(no drawing code found)"))


out = []
if a[1] == "--find":
    rx = re.compile(a[2], re.I); n = 0
    for f in [partjs] + blocks_here + kit:
        if not f.exists(): continue
        rows = [l for l in api(f)[1:] if rx.search(l)]
        if rows: out.append(f"### {rel(f)}\n" + "\n".join(rows)); n += len(rows)
    out.append(f"({n} names match /{a[2]}/; earlier parts' blocks not searched: use --list FILE for one of them)")
elif a[1] == "--list":
    for nm in a[2:]:
        f = find_file(nm)
        out.append(f"### {rel(f)}\n" + "\n".join(api(f)) if f else f"### {nm}: no such file")
else:
    for spec in a[1:]:
        if spec.startswith("place:"): out.append(place(spec[6:])); continue
        f, _, nm = spec.rpartition(":")
        if f:
            ff = find_file(f)
            out.append(one(nm, [ff]) if ff else f"### {spec}: no file {f}")
        else: out.append(one(nm, ORDER))
print("\n\n".join(out))
