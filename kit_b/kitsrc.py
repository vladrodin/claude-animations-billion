"""kitsrc.py: read the kit's and a part's JS source by name (shared by scene_pack.py and kitdoc.py; 1 Dec 2026, token review 2).

kit_files(part)        the page's kit_b files in load order + pN.js (what the page actually runs)
api(path)              every top-level name in a file with its arguments and its own comment (one line each)
code_body(path, name)  the full text of a definition, found by name (top-level, Obj.key =, or an object member)
places(path, kit)      every place in places.js: bed, options comment, and the standing marks (node loads the kit)
"""
import json, pathlib, re, subprocess


def kit_files(part):
    part = pathlib.Path(part); n = re.match(r"p(\d+)", part.name).group(1); page = part / f"p{n}.html"
    html = page.read_text() if page.exists() else ""
    srcs = re.findall(r'src="([^"]+\.js)"', html)
    return n, page, [(part / s).resolve() for s in srcs if "kit_b/" in s] + [part / f"p{n}.js"]


def cmt(line):
    m = re.search(r"\s//\s?(.*)$", line); return m.group(1).strip() if m else ""

def api(path):
    L = path.read_text().splitlines(); out = []
    hdr = []
    for l in L:
        if l.startswith("//"): hdr.append(l[2:].strip())
        else: break
    if hdr: out.append("  " + " ".join(hdr)[:900])
    depth = 0; obj = None
    for n, l in enumerate(L):
        above = []
        k = n - 1
        while k >= 0 and L[k].lstrip().startswith("//") and len(above) < 3: above.insert(0, L[k].strip()[2:].strip()); k -= 1
        note = (" ".join(above) + (" | " if above and cmt(l) else "") + cmt(l)).strip()
        if depth == 0:
            m = (re.match(r"^(?:async\s+)?function\s+(\w+)\s*\(([^)]*)\)", l)
                 or re.match(r"^(?:const|let|var)\s+(\w+)\s*=\s*(?:async\s*)?\(([^)]*)\)\s*=>", l)
                 or re.match(r"^(?:const|let|var)\s+(\w+)\s*=\s*(?:async\s*)?(\w+)\s*=>", l)
                 or re.match(r"^((?:[A-Z_]+)\.\w+)\s*=\s*(?:\(([^)]*)\)\s*=>|function\s*\(([^)]*)\))?", l))
            if m:
                args = next((g for g in m.groups()[1:] if g is not None), None)
                sig = m.group(1) + (f"({args})" if args is not None else "")
                if re.match(r"^((?:[A-Z_]+)\.\w+)\s*=\s*\{", l): sig = m.group(1) + " = " + l.split("=", 1)[1].strip()[:110]
                out.append(f"- `{sig}`" + (f": {note[:260]}" if note else ""))
            else:
                m = re.match(r"^(?:const|let|var)\s+(\w+)\s*=\s*(.*)", l)
                if m:
                    names = [m.group(1)] + re.findall(r",\s*(\w+)\s*=", m.group(2))
                    val = re.sub(r"\s+//.*$", "", m.group(2)).strip()
                    if val.startswith("{") or val.startswith("["): obj = m.group(1)
                    out.append(f"- `{', '.join(names)}`" + (f" = {val[:80]}" if not val.startswith(("{", "[")) else (" = {…}" if val.startswith("{") else " = […]")) + (f": {note[:220]}" if note else ""))
        elif depth == 1 and obj and obj != "PLACES":
            m = re.match(r"^\s{2,4}(\w+)\s*(?:\(([^)]*)\)\s*\{|:\s*(?:\(([^)]*)\)\s*=>|function\s*\(([^)]*)\)))", l)
            if m:
                args = next((g for g in m.groups()[1:] if g is not None), "")
                out.append(f"  - `{obj}.{m.group(1)}({args})`" + (f": {note[:220]}" if note else ""))
        depth += l.count("{") - l.count("}") if not l.lstrip().startswith("//") else 0
        if depth <= 0: depth = 0; obj = None if depth == 0 and not l.rstrip().endswith("{") else obj
    return out

def places(path, kit):
    """every place: options comment, spots, bed (node reads PLACES so spots are exact)."""
    t = path.read_text(); L = t.splitlines(); out = []
    i0 = next(n for n, l in enumerate(L) if l.startswith("const PLACES = {"))
    extra = [n for n, l in enumerate(L) if re.match(r"^Object\.assign\(PLACES", l)]
    for start in [i0] + extra:
        depth = 0
        for n in range(start, len(L)):
            l = L[n]
            if depth == 1:
                m = re.match(r"^\s{2}(\w+):\s*\{(.*)", l)
                if m:
                    opts = []; k = n + 1
                    while k < len(L) and L[k].lstrip().startswith("//"): opts.append(L[k].strip()[2:].strip()); k += 1
                    bed = re.search(r"bed:\s*'([^']+)'", m.group(2)); snd = re.search(r"sounds:\s*(\[[^\]]*\])", m.group(2))
                    out.append(f"- **{m.group(1)}**" + (f" (bed {bed.group(1)}" + (f", sounds {snd.group(1)}" if snd else "") + ")" if bed else "")
                               + (": o = " + " ".join(opts) if opts else ""))
            depth += l.count("{") - l.count("}")
            if n > start and depth <= 0: break
    js = f"""const ctx={{console,Math,document:{{createElement:()=>({{getContext:()=>({{}})}}),fonts:{{load:()=>Promise.resolve()}},getElementById:()=>({{getContext:()=>({{}})}})}},window:{{}},performance:{{now:()=>0}}}};
const vm=require('vm'),fs=require('fs');vm.createContext(ctx);for(const f of {json.dumps([str(p) for p in kit if p.name in ('core.js','paper.js','rig.js','marks.js','ledger.js','stage.js','places.js')])})vm.runInContext(fs.readFileSync(f,'utf8'),ctx);
vm.runInContext("globalThis.__S=Object.fromEntries(Object.entries(PLACES).map(([k,v])=>[k,v.spots||{{}}]))",ctx);console.log(JSON.stringify(ctx.__S))"""
    r = subprocess.run(["node", "-e", js], capture_output=True, text=True)
    if r.returncode == 0:
        sp = json.loads(r.stdout)
        out.append("\nStanding marks per place (PLACES[name].spots: name [x, y, H, layer]):")
        for k, v in sp.items():
            out.append(f"- {k}: " + "; ".join(f"{n} {json.dumps(s)}" for n, s in v.items()))
    else:
        out.append("(spots: node could not load the kit: " + r.stderr.strip().splitlines()[-1][:200] + "; read PLACES[name].spots with _q.js)")
    return out

def code_body(path, name):
    """the full text of a top-level definition (function / const / Obj.key =) or an object member ('  name(' / '  name:'),
    found by name; ends where its brackets close."""
    L = path.read_text().splitlines()
    pats = [rf"^(?:async\s+)?function\s+{re.escape(name)}\s*\(", rf"^(?:const|let|var)\s+{re.escape(name)}\b", rf"^(?:const|let|var)\s+[\w\s,=]*,\s*{re.escape(name)}\s*=",
            rf"^[A-Z_]+\.{re.escape(name)}\s*=", rf"^\s{{2,4}}{re.escape(name)}\s*(?:\(|:)"]
    for n, l in enumerate(L):
        if any(re.match(p_, l) for p_ in pats):
            k = n
            while k > 0 and L[k - 1].lstrip().startswith("//") and n - k < 3: k -= 1
            depth, out = 0, []
            for m in range(n, len(L)):
                ln = L[m]; out.append(ln)
                code = re.sub(r"//.*$", "", re.sub(r"'(?:\\.|[^'])*'|\"(?:\\.|[^\"])*\"|`(?:\\.|[^`])*`", "''", ln))
                depth += code.count("{") + code.count("(") + code.count("[") - code.count("}") - code.count(")") - code.count("]")
                if depth <= 0 and (m > n or not code.rstrip().endswith((",", "=", "=>", "{", "(", "["))): break
                if m - n > 260: out.append("// … (cut at 260 lines: open the file for the rest)"); break
            return k + 1, "\n".join(L[k:n] + out)
    return None, None
