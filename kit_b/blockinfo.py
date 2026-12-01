"""blockinfo.py: which views, script shots and times belong to one block file (shared by scene_pack.py and blockcheck.py).

The block's CONTINUITY.md row is the source of truth (column 2 starts with the file name, column 3 lists its views): the file name
does not always match the script shot (Part 4's p4_board.js draws a4_claude3), so views come from the row, and the script shots
are the ones whose time span (timeline.js BEATS) overlaps those views.
"""
import json, pathlib, re, subprocess


def sections(md):
    out, cur = {}, None
    for line in md.splitlines():
        m = re.match(r"^##\s+(.*)", line)
        if m: cur = m.group(1).strip(); out[cur] = []
        elif cur is not None: out[cur].append(line)
    return {k: "\n".join(v).strip() for k, v in out.items()}


def pick(secs, start):
    for k, v in secs.items():
        if k.lower().startswith(start.lower()): return k, v
    return None, ""


def timeline(part):
    js = f"""const fs=require('fs');eval(fs.readFileSync({json.dumps(str(part / 'timeline.js'))},'utf8')+';global.X={{SHOTS,PH,WORDS,LINES,BEATS}}');
console.log(JSON.stringify(X))"""
    r = subprocess.run(["node", "-e", js], capture_output=True, text=True)
    if r.returncode: raise SystemExit("timeline.js: " + r.stderr[-800:])
    return json.loads(r.stdout)


def block_info(part, block):
    part = pathlib.Path(part).resolve()
    cont = (part / "CONTINUITY.md").read_text(); S = sections(cont)
    kb, blocks = pick(S, "Blocks")
    rows = [l for l in blocks.splitlines() if l.startswith("|")]
    head, body = rows[:2], [r for r in rows[2:] if not re.match(r"^\|\s*-", r)]
    hit = [i for i, r in enumerate(body) if re.search(r"^\|[^|]*\|\s*`?" + re.escape(block) + r"\b", r)]
    if not hit: raise SystemExit(f"{block}: no row in CONTINUITY.md's Blocks table (column 2 must start with the file name)")
    i = hit[0]; cells = [c.strip() for c in body[i].strip("|").split("|")]
    X = timeline(part)
    words = set(re.findall(r"[A-Za-z_][\w]*", cells[2]))
    views = [s for s in X["SHOTS"] if s[0] in words or (":" in s[0] and s[0].split(":")[-1] in words and s[0].split(":")[0] in words | {"slide", "turn", "whip", "cut"})]
    story = [s for s in views if ":" not in s[0]]
    if not story: raise SystemExit(f"{block}: none of the row's view names ({cells[2][:120]}) is in timeline.js SHOTS")
    a, b = min(s[1] for s in views), max(s[2] for s in views)
    shots = [k for k, (x, y) in X["BEATS"].items() if min(y, b) - max(x, a) > 0.3]
    return dict(part=part, cont=cont, S=S, kb=kb, head=head, body=body, i=i, cells=cells, letter=cells[0].split()[0],
                X=X, views=views, a=a, b=b, shots=shots)


def row_time(key, row):
    """the time a page check row is about (shared by blockcheck.py and blockcheck_page.py, 1 Dec 2026, token review 2):
    CHECK_COVER / CHECK_CONTACT rows are [t, [...]] under their view id, CHECK_LAYOUT rows [view, t, label, why],
    lineCheck rows [t0, text, [...]], anything else: the first number in the row."""
    if isinstance(row, list):
        if len(row) >= 2 and isinstance(row[0], str) and isinstance(row[1], (int, float)): return float(row[1])
        for x in row:
            if isinstance(x, (int, float)) and not isinstance(x, bool): return float(x)
    m = re.search(r"(?<![\w.])(\d{1,4}\.\d{1,3})(?![\w.])", json.dumps(row))
    return float(m.group(1)) if m else None
