"""scene_pack.py: ONE file per block helper with everything it needs to start drawing (1 Dec 2026, token review of Part 4).

Why: Part 4's 11 block helpers each took ~90 turns, and ~55 of them were reads (sed/cat/grep/Read: places.js was opened 98 times,
CONTINUITY.md 64, p4.js 42, acting.js 37). Every turn re-reads the helper's whole context (~250K by then), so those reads were
~60% of the 403M tokens the helpers used. This puts the same information in one file, read once. Nothing is left out: the helper
still checks everything; it just doesn't hunt for it.

usage (from Animation/):
  python3 "2D/Billion Counter/kit_b/scene_pack.py" <part dir> <block file> [--out FILE]
  e.g.  python3 "2D/Billion Counter/kit_b/scene_pack.py" "2D/Billion Counter/vid4 (Anthropic)/host/p6" p6_seriesI.js
  writes <part dir>/packs/<block>.md (default) and prints its size. Run it AFTER CONTINUITY.md has the block's planned row,
  timeline.js is built and the stubs exist; run it again if any of those change before the helper starts.

The pack holds, in this order:
  1. the part's BRIEF.md, whole (the rules the helper follows; nothing summarised)
  2. CONTINUITY.md: Timing, Decisions, Characters (whole) + THIS block's row (whole) + the neighbours' rows (whole, for the seams)
     + the seam rows that name this block
  3. the script: this block's shot(s) from script.txt, whole (@angle/@cut/@act/@host/@counter/{aim}... and the words)
  4. timing: this block's views (SHOTS), phrase times (PH), lines (LINES) and every spoken word with its time (WORDS)
  5. the API: every top-level name the page loads (kit_b/*.js in page order + pN.js), with its arguments and its own comment,
     and every place in places.js with its options comment, spots and bed. Generated from the code, so it is never stale.
  6. the reference block from an earlier part (the CONTINUITY row's last column): its top-level names + comments, so the
     helper greps only the functions it wants to copy.
"""
import json, pathlib, re, subprocess, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent)); from blockinfo import block_info, pick

a = sys.argv[1:]
if len(a) < 2: sys.exit(__doc__)
PART = pathlib.Path(a[0]).resolve(); BLOCK = a[1]
OUT = pathlib.Path(a[a.index("--out") + 1]) if "--out" in a else PART / "packs" / (BLOCK.replace(".js", "") + ".md")
EP = PART.parents[1]                                   # the episode folder (script.txt)
N = re.match(r"p(\d+)", PART.name).group(1)
PAGE = PART / f"p{N}.html"
B = block_info(PART, BLOCK)

# ---------- 1. brief ----------
brief = (PART / "BRIEF.md").read_text() if (PART / "BRIEF.md").exists() else "(no BRIEF.md in this part: the main chat must write one)"

# ---------- 2. continuity ----------
S, head, body, i, cells, letter = B["S"], B["head"], B["body"], B["i"], B["cells"], B["letter"]
cont_parts = []
for want in ("Timing", "Decisions", "Characters"):
    k, v = pick(S, want)
    if k: cont_parts.append(f"### {k}\n{v}")
cont_parts.append(f"### {B['kb']}: YOUR row\n" + "\n".join(head + [body[i]]))
nb = [body[j] for j in (i - 1, i + 1) if 0 <= j < len(body)]
if nb: cont_parts.append("### The neighbouring rows (for your seams: match their end / start)\n" + "\n".join(head + nb))
ks, seams = pick(S, "Seams")
srows = [l for l in seams.splitlines() if l.startswith("|")]
my_seams = [r for r in srows[2:] if re.search(r"(^|[^A-Za-z])" + re.escape(letter) + r"([^A-Za-z]|$)", r.split("|")[1]) or "Part" in r.split("|")[1] and i in (0, len(body) - 1)]
if my_seams: cont_parts.append(f"### {ks}: the ones that touch block {letter}\n" + "\n".join(srows[:2] + my_seams))
ref_col = cells[-1] if len(cells) >= 7 else ""

# ---------- 3. script ----------
shots = B["shots"]
script = (EP / "script.txt").read_text().splitlines()
script_parts = []
for sid in shots:
    start = next((n for n, l in enumerate(script) if re.match(rf"^=\s*{re.escape(sid)}\s*\|", l)), None)
    if start is None: script_parts.append(f"({sid}: not found in script.txt)"); continue
    end = next((n for n in range(start + 1, len(script)) if re.match(r"^(=\s|# CHAPTER)", script[n])), len(script))
    script_parts.append(f"script.txt lines {start + 1}-{end}:\n" + "\n".join(script[start:end]).rstrip())
my_ids = {v[0].split(":")[-1] for v in B["views"]}
named = [p for p in script_parts if any(f"[{v}]" in p for v in my_ids)]
if named and len(named) < len(script_parts):                    # keep only the shot(s) whose @angle/@cut name one of YOUR views
    shots = [s for s, p in zip(shots, script_parts) if p in named]; script_parts = named

# ---------- 4. timing (timeline.js) ----------
X, A0, B1 = B["X"], B["a"], B["b"]
TL = {"shots": B["views"], "words": [w for w in X["WORDS"] if A0 - 0.05 <= w[1] <= B1 + 0.05]}
ph = [(k, v) for k, v in X["PH"].items() if k.split("|")[0] in shots and A0 - 1 <= v <= B1 + 1]
lines = [l for l in X["LINES"] if l[1] in shots and l[3] > A0 and l[2] < B1]
timing = [f"Your views span {A0:.3f} – {B1:.3f} s (script shot(s) {', '.join(shots)})",
          "Views [id, start, end]: " + ", ".join(f"{s[0]} {s[1]:.2f}-{s[2]:.2f}" for s in TL["shots"]),
          "Phrase times (T(shot, phrase)): " + "; ".join(f"T('{k.split('|')[0]}', '{k.split('|', 1)[1]}') {v:.3f}" for k, v in ph),
          "Voice lines [id, start, end]: " + ", ".join(f"{l[0]} {l[2]:.3f}-{l[3]:.3f}" for l in lines),
          "Every word (word start-end, for wd(word, after)): " + " ".join(f"{w[0]} {w[1]:.2f}-{w[2]:.2f}" for w in TL["words"])]

# ---------- 5. API from the code ----------
html = PAGE.read_text() if PAGE.exists() else ""
srcs = re.findall(r'src="([^"]+\.js)"', html)
kit = [(PART / s).resolve() for s in srcs if "kit_b/" in s] + [PART / f"p{N}.js"]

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

def places(path):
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

api_parts = []
for p in kit:
    if not p.exists(): continue
    rel = f"kit_b/{p.name}" if p.parent.name == "kit_b" else p.name
    api_parts.append(f"### {rel}\n" + "\n".join(api(p)))
    if p.name == "places.js": api_parts.append("### Places (places.js `PLACES`, draw with drawPlace(c, name, t, o, { far, near }))\n" + "\n".join(places(p)))

# ---------- 6. reference block ----------
ref_parts = []
for f in re.findall(r"`?(p\d+_\w+\.js)`?", ref_col):
    pn = re.match(r"p(\d+)", f).group(1); rp = PART.parent / f"p{pn}" / f
    if rp.exists(): ref_parts.append(f"### {rp.relative_to(PART.parent)} (grep for the function you want; copy it under YOUR prefix)\n" + "\n".join(api(rp)))
    else: ref_parts.append(f"### {f}: not found")

# ---------- write ----------
doc = [f"# Scene pack: {BLOCK} (block {letter}), Part {N}",
       "Generated by `kit_b/scene_pack.py` from the files themselves. This ONE file replaces reading BRIEF.md, CONTINUITY.md, script.txt,",
       "timeline.js and the kit for orientation. Read it once, whole. Open a source file only for code you will copy or a body you must see",
       "(grep -n the name, then sed -n a,bp that range). Batch independent commands in one call.", "",
       "## 1. The brief (BRIEF.md, whole)",
       "(Its 'Read first' list is already in sections 2-6 of this pack: CONTINUITY, script, timing, the page's names, the reference block.",
       "Open those files only for a code body you will copy or check.)",
       re.sub(r"(?m)^(#{1,4}) ", lambda m: "#" * min(len(m.group(1)) + 2, 6) + " ", brief.strip()), "",
       "## 2. Continuity (CONTINUITY.md)", "\n\n".join(cont_parts), "",
       "## 3. Your script", "\n\n".join(script_parts), "",
       "## 4. Your timing (timeline.js)", "\n".join(timing), "",
       "## 5. What the page gives you (generated from the code)", "\n\n".join(api_parts), "",
       "## 6. Reference block(s) named in your row", "\n\n".join(ref_parts) or "(none named)", ""]
OUT.parent.mkdir(parents=True, exist_ok=True); OUT.write_text("\n".join(doc))
txt = OUT.read_text()
print(f"{OUT}: {len(txt):,} characters (~{len(txt) // 4 / 1000:.0f}K tokens); views {len(TL['shots'])}, words {len(TL['words'])}, shots {shots}")
