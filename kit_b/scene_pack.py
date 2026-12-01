"""scene_pack.py: ONE file per block helper with everything it needs to start drawing (1 Dec 2026, token review of Part 4).

Why: Part 4's 11 block helpers each took ~90 turns, and ~55 of them were reads (sed/cat/grep/Read: places.js was opened 98 times,
CONTINUITY.md 64, p4.js 42, acting.js 37). Every turn re-reads the helper's whole context (~250K by then), so those reads were
~60% of the ~241M tokens the helpers used. This puts the same information in one file, read once. Nothing is left out: the helper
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
  6. the reference block from an earlier part (the CONTINUITY row's last column): its top-level names + comments.
  7. lists: SND / PROP_SND sound maps, ROOM, camera MOVE names, EXPR / POSE / CAST keys, every sound file name.
  8. full code bodies: every `name` in backticks in the row, every `--ref file.js:name,name` given, and the places the row or script
     names (budget ~60K chars; anything over it is listed with its file:line).
  9. pN.js whole (the part's shared file: helpers read it ~3 times each on Part 6).
  usage extra: --ref p5_raid.js:raK,raNR p1_lab.js:LABO   (the main chat passes the functions it tells the helper to copy)
"""
import json, pathlib, re, subprocess, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent)); from blockinfo import block_info, pick
from kitsrc import kit_files, api, code_body, places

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
_, _, kit = kit_files(PART)

FULL = "--full" in a          # the old whole pack (35-40K tokens); the default is the core pack (1 Dec, token review 2)
KD = f'python3 "2D/Billion Counter/kit_b/kitdoc.py" "{PART.relative_to(PART.parents[4])}"'
SIG = lambda l: (lambda m: m.group(1).split(" = ")[0][:70] if m else None)(re.match(r"^\s*- `([^`]*)`", l))
used_places = set(re.findall(r"\b([a-z]+)\b", body[i] + " " + " ".join(script_parts)))
api_parts = []
for p in kit:
    if not p.exists(): continue
    rel = f"kit_b/{p.name}" if p.parent.name == "kit_b" else p.name
    if FULL:
        api_parts.append(f"### {rel}\n" + "\n".join(api(p)))
        if p.name == "places.js": api_parts.append("### Places (places.js `PLACES`, draw with drawPlace(c, name, t, o, { far, near }))\n" + "\n".join(places(p, kit)))
        continue
    if p.name == f"p{N}.js": continue                              # section 9 lists it with its comments
    L = api(p); hdr = L[0] if L and not L[0].lstrip().startswith("- ") else ""
    api_parts.append(f"### {rel}" + (f": {hdr.strip()[:300]}" if hdr else "") + "\n" + ", ".join(f"`{n}`" for n in map(SIG, L) if n))
    if p.name == "places.js":
        PL = places(p, kit); names = [re.match(r"- \*\*(\w+)\*\*", l).group(1) for l in PL if l.startswith("- **")]
        mine_pl = [n for n in names if n in used_places and len(n) > 3]
        full = [l for l in PL if any(l.startswith(f"- **{n}**") or l.startswith(f"- {n}: ") for n in mine_pl)]
        api_parts.append("### Places (places.js `PLACES`, draw with drawPlace(c, name, t, o, { far, near }))\n"
                         + "Every place: " + ", ".join(names) + f"\nAny place's options, marks and code: `{KD} place:NAME`\n"
                         + ("The places your row / script name (options; standing marks [x, y, H, layer]):\n" + "\n".join(full) if full else ""))

# ---------- 6. reference block ----------
ref_parts = []
for f in re.findall(r"`?(p\d+_\w+\.js)`?", ref_col):
    pn = re.match(r"p(\d+)", f).group(1); rp = PART.parent / f"p{pn}" / f
    if rp.exists() and FULL: ref_parts.append(f"### {rp.relative_to(PART.parent)} (grep for the function you want; copy it under YOUR prefix)\n" + "\n".join(api(rp)))
    elif rp.exists(): ref_parts.append(f"### {rp.relative_to(PART.parent)} (copy what you need under YOUR prefix; comments: `{KD} --list {f}`, code: `{KD} {f}:NAME`)\n"
                                       + ", ".join(f"`{n}`" for n in map(SIG, api(rp)) if n))
    else: ref_parts.append(f"### {f}: not found")


# ---------- 7. code bodies the helper would otherwise look up (1 Dec, measured on Part 6's first helpers: ~10 lookups each) ----------
ref_files = []
for f in re.findall(r"(p\d+_\w+\.js)", ref_col + " " + " ".join(a)):
    pn = re.match(r"p(\d+)", f).group(1); rp = PART.parent / f"p{pn}" / f
    if rp.exists() and rp not in ref_files: ref_files.append(rp)
want = []                                                       # names in backticks in YOUR row, plus --ref file.js:name,name
for nm in re.findall(r"`([A-Za-z_]\w*)(?:\([^`]*\))?`", body[i]): want.append((None, nm))
if "--ref" in a:
    for spec in a[a.index("--ref") + 1:]:
        if spec.startswith("--"): break
        f, _, names = spec.partition(":")
        for nm in names.split(","):
            if nm: want.append((f, nm))
pdir = lambda f: PART.parent / ("p" + re.match(r"p(\d+)", f).group(1)) / f
search = lambda f: [q for q in ([pdir(f)] if f else []) + ref_files + [k for k in kit if k.name != f"p{N}.js"] if q.name != BLOCK]   # pN.js is in section 9 whole; never the stub itself
view_ids = {v[0].split(":")[-1] for v in B["X"]["SHOTS"]}
bodies, seen, cap = [], set(), 60000
missing = []
for f, nm in want:
    if nm in seen or (f is None and nm in view_ids): continue
    for path in search(f):
        if not path.exists(): continue
        ln, txt = code_body(path, nm)
        if txt and len(txt) > 40:
            seen.add(nm)
            if sum(len(b) for b in bodies) + len(txt) > cap: bodies.append(f"(`{nm}` in {path.name}:{ln}: left out, the pack's body budget is full; sed -n it)"); break
            found = True; bodies.append(f"### `{nm}` ({('kit_b/' + path.name) if path.parent.name == 'kit_b' else path.parent.name + '/' + path.name}:{ln})\n```js\n{txt}\n```"); break

for f, nm in want:
    if f and nm not in seen: missing.append(f"{f}:{nm}")
if missing: bodies.insert(0, "NOT FOUND (--ref): " + ", ".join(missing) + " — check the name with grep -n")
# the places your row or script names: their full drawing code (people stand between their layers)
place_names = set(re.findall(r"\b([a-z]+)\b", body[i] + " " + " ".join(script_parts)))
pl = [k for k in kit if k.name == "places.js"]
if pl:
    known = list(dict.fromkeys(re.findall(r"^\s{2}(\w+):\s*\{", pl[0].read_text(), re.M)))
    for nm in [k for k in known if k in place_names and k not in seen and len(k) > 3]:
        ln, txt = code_body(pl[0], nm)
        if txt and sum(len(b) for b in bodies) + len(txt) <= cap: seen.add(nm); bodies.append(f"### place `{nm}` (places.js:{ln})\n```js\n{txt}\n```")

# lists: the kit's sound maps, room size, camera moves, faces, poses, cast keys, and every sound file name
js = f"""const ctx={{console,Math,document:{{createElement:()=>({{getContext:()=>({{}})}}),fonts:{{load:()=>Promise.resolve()}},getElementById:()=>({{getContext:()=>({{}})}})}},window:{{}},performance:{{now:()=>0}}}};
const vm=require('vm'),fs=require('fs');vm.createContext(ctx);for(const f of {json.dumps([str(k) for k in kit if k.name not in ('host_outside.js','checks.js','sound_lufs.js','acting.js', f'p{N}.js')])})vm.runInContext(fs.readFileSync(f,'utf8'),ctx);
try{{vm.runInContext(fs.readFileSync({json.dumps(str([k for k in kit if k.name=='acting.js'][0]) if any(k.name=='acting.js' for k in kit) else '')},'utf8'),ctx)}}catch(e){{}}
vm.runInContext(`globalThis.__L={{SND:typeof SND!=='undefined'?SND:null,PROP_SND:typeof PROP_SND!=='undefined'?PROP_SND:null,ROOM:typeof ROOM!=='undefined'?ROOM:null,
MOVE:typeof MOVE!=='undefined'?Object.keys(MOVE):null,EXPR:typeof EXPR!=='undefined'?Object.keys(EXPR):null,POSE:typeof POSE!=='undefined'?Object.keys(POSE):null,
CAST_kit:typeof CAST!=='undefined'?Object.keys(CAST):null}}`,ctx);console.log(JSON.stringify(ctx.__L))"""
r = subprocess.run(["node", "-e", js], capture_output=True, text=True)
lists = []
if r.returncode == 0:
    for k, v in json.loads(r.stdout).items():
        if v is not None: lists.append(f"- **{k}**: {json.dumps(v)}")
else: lists.append("(the kit's lists could not be read by node: " + (r.stderr.strip().splitlines() or ["?"])[-1][:200] + ")")
sfx = sorted({f.stem for f in (PART.parents[4] / "_shared" / "sound-pack" / "sfx").glob("*") if f.is_file()})
if sfx: lists.append(f"- **sound files** (_shared/sound-pack/sfx, {len(sfx)}): " + " ".join(sfx))
partjs = (PART / f"p{N}.js").read_text() if (PART / f"p{N}.js").exists() else ""
sec9 = ([f"## 9. p{N}.js, whole (the part's shared cast, props, helpers and how a block plugs in)", f"```js\n{partjs}\n```"] if FULL else
        [f"## 9. p{N}.js: every name with its comment (the part's shared cast, props, helpers and how a block plugs in)",
         f"Code of any of them: `{KD} NAME NAME ...` (several at once).", "\n".join(api(PART / f"p{N}.js")) if partjs else "(no pN.js)"])

# ---------- write ----------
doc = [f"# Scene pack: {BLOCK} (block {letter}), Part {N}",
       "Generated by `kit_b/scene_pack.py` from the files themselves. This ONE file replaces reading BRIEF.md, CONTINUITY.md, script.txt,",
       "timeline.js and the kit for orientation. Read it once, whole. Open a source file only for code you will copy or a body you must see",
       "(grep -n the name, then sed -n a,bp that range). Batch independent commands in one call.", "",
       *([] if FULL else ["**Core pack:** sections 5, 6 and 9 list names, not code. For any code body, a place's options and marks, or names by topic,",
         f"use ONE command for everything you need at once: `{KD} NAME NAME place:NAME p5_x.js:NAME` (or `--find REGEX`, `--list FILE`).", ""]),
       "## 1. The brief (BRIEF.md, whole)",
       "(Its 'Read first' list is already in sections 2-6 of this pack: CONTINUITY, script, timing, the page's names, the reference block.",
       "Open those files only for a code body you will copy or check.)",
       re.sub(r"(?m)^(#{1,4}) ", lambda m: "#" * min(len(m.group(1)) + 2, 6) + " ", brief.strip()), "",
       "## 2. Continuity (CONTINUITY.md)", "\n\n".join(cont_parts), "",
       "## 3. Your script", "\n\n".join(script_parts), "",
       "## 4. Your timing (timeline.js)", "\n".join(timing), "",
       "## 5. What the page gives you (generated from the code)" + ("" if FULL else ": every kit name; code with kitdoc.py"), "\n\n".join(api_parts), "",
       "## 6. Reference block(s) named in your row", "\n\n".join(ref_parts) or "(none named)", "",
       "## 7. Lists (sound maps, room, camera moves, faces, poses, sound files)", "\n".join(lists), "",
       "## 8. Code bodies named in your row (and --ref), and the places you use", "\n\n".join(bodies) or "(none)", "",
       *sec9, ""]
OUT.parent.mkdir(parents=True, exist_ok=True); OUT.write_text("\n".join(doc))
txt = OUT.read_text()
print(f"{OUT}: {len(txt):,} characters (~{len(txt) // 4 / 1000:.0f}K tokens); views {len(TL['shots'])}, words {len(TL['words'])}, shots {shots}")
