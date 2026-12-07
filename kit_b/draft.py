"""draft.py: a block's FIRST DRAFT from its plan, with zero tokens (1 Dec 2026, owner: "Yes, build it"; kit_b/TEMPLATES_PLAN.md).

Why: a Billion Counter part cost ~100-200M tokens, nearly all of it block helpers WRITING bespoke drawing code (block K: 26K characters,
81K output tokens) and fixers re-reading it. The recurring views (calendar flip, price board, documents on a desk, a desk signing, a
line-up with a card, a place wide, the host pop-up) now come from kit_b/templates.js; this script writes those calls from the plan, so
the helper only tunes settings and hand-draws the unique beats (the gags), marked `// HAND:`.

usage (from Animation/):
  python3 "2D/Billion Counter/kit_b/draft.py" <part dir> <block>.js [--out FILE] [--force]
  reads   CONTINUITY.md (the block's row: views, place, per-view plan), script.txt (@angle/@cut/@host/@counter lines), timeline.js (words)
  writes  <part dir>/<block>.js (refuses to overwrite a file that is not a STUB unless --force) and makes sure pN.html, chk.js and _q.js
          load kit_b/templates.js (after acting.js). Prints one line per view: the template it used, or HAND.
Every time in the draft is a wd() / T() / V0() expression, so a re-voice moves it. The recognised words are listed in RULES below:
grow them when a block's plan uses a new phrasing, never hand-tune a draft's output here.
2 Dec (owner: "go ahead", levers 1-2): the PLAN only (an AS BUILT note is cut off), clue pages -> tplCams over one page drawer,
tickers -> tplBoard, charts -> tplChart, more document inserts -> tplDoc, cards -> tplCard, wide + tag, the place's extras off in
board closes / host pop-ups. Part 6 dry run (14 blocks, --out to a scratch dir): 48 -> 75 of 108 views get a template.
7 Dec (vid5, owner: option B; SCENES_ACT1_BRIEF.md): a part whose part.json has "option_b": true also gets, OPT-IN (no other part's draft
changes): depth sheets per view (every template bundle's sheets(t); a kit place through placeSheets), and its page / loaders load calm.js,
depth.js, labels.js before templates.js; the part's own pN.js calls tplOptionB() (calmOn + labelStyle('bold', { motion: 'punch' }) + sheets)
and draws views with tplViewDraw. The counters are pN.js's (only on their beats): an option_b draft never writes counter code.
"""
import json, pathlib, re, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent)); from blockinfo import block_info

a = sys.argv[1:]
if len(a) < 2: sys.exit(__doc__)
PART = pathlib.Path(a[0]).resolve(); BLOCK = a[1]
OPTB = bool(json.loads((PART / "part.json").read_text()).get("option_b")) if (PART / "part.json").exists() else False   # vid5+ option B (opt-in)
OUT = pathlib.Path(a[a.index("--out") + 1]) if "--out" in a else PART / BLOCK
B = block_info(PART, BLOCK); X = B["X"]; cells = B["cells"]
EP = PART.parents[1]
PRE = (re.search(r"`(\w+)`", cells[1]) or re.search(r"(\w+)", BLOCK)).group(1)
CAP = PRE.upper()
VIEWS = [v for v in B["views"] if ":" not in v[0]]
IDS = [v[0] for v in VIEWS]
PLACE_CELL, ROW = cells[3], cells[4]
ROW = ROW.split("**AS BUILT")[0]      # the PLAN only: an AS BUILT note names other things (2 Dec: Part 6 N's ticker_ant read "calendar" there)
CLUEPAGE = bool(re.search(r"clue page|cluePage|hostPage|host's page", PLACE_CELL))   # one drawer, camera-only views (tplCams)
GAG = cells[5] if len(cells) > 5 else ""
WORDS = X["WORDS"]
NUM = {w: i for i, w in enumerate("zero one two three four five six seven eight nine ten eleven twelve".split())}
MON = "JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC".split()
norm = lambda s: re.sub(r"[^A-Za-z0-9$]", "", s).lower()
js = lambda s: "'" + str(s).replace("\\", "\\\\").replace("'", "\\'") + "'"
V0 = {v[0]: v[1] for v in VIEWS}; V1 = {v[0]: v[2] for v in VIEWS}

# ---------- the script: this block's shot(s), each view's description and cue phrase ----------
script = (EP / "script.txt").read_text().splitlines()
SC = {}; HOSTLN = []; COUNTER = []; SHOT_OF = {}
for sid in B["shots"]:
    s0 = next((n for n, l in enumerate(script) if re.match(rf"^=\s*{re.escape(sid)}\s*\|", l)), None)
    if s0 is None: continue
    s1 = next((n for n in range(s0 + 1, len(script)) if re.match(r"^(=\s|# CHAPTER)", script[n])), len(script))
    for l in script[s0:s1]:
        m = re.match(r'^@(angle|cut)(?:\s+"([^"]+)")?:\s*\[(\w+)\]\s*(\w+):\s*(.*)$', l)
        if m and m.group(3) in IDS: SC[m.group(3)] = dict(phrase=m.group(2), kind=m.group(4), desc=m.group(5)); SHOT_OF[m.group(3)] = sid
        m = re.match(r'^@host\s+"([^"]+)":\s*(\S+)', l)
        if m: HOSTLN.append((sid, m.group(1), m.group(2)))
        m = re.match(r'^@counter\s+"([^"]+)":\s*(.*?)(?:\|\s*host:\s*(\S+))?$', l)
        if m: COUNTER.append((sid, m.group(1), m.group(2), m.group(3)))

# ---------- the row: split into each view's plan ----------
SEG = {}
marks = [(m.start(), m.end(), m.group(1)) for m in re.finditer(r"`(\w+)`:?", ROW) if m.group(1) in IDS]
for k, (s, e, vid) in enumerate(marks):
    nxt = marks[k + 1][0] if k + 1 < len(marks) else len(ROW)
    SEG.setdefault(vid, ROW[e:nxt].strip(" .;"))
# the tail after the last view's plan (Planned end, Bed …)
BED = re.search(r"Bed:\s*([\w-]+)", ROW)

# ---------- words -> wd() expressions ----------
def word_at(w, view, after=None):
    """the first time `w` is spoken at or after (the view's start - 0.6 s), as [js expr, start, end]"""
    lo = (after if after is not None else V0[view] - 0.6)
    hit = next((x for x in WORDS if x[1] >= lo - 0.02 and norm(x[0]) == norm(w)), None)
    if not hit: return None
    for m in (0.1, 0.3, 0.5, 0.6, 1.0, 2.0):                 # the smallest margin that still finds THIS occurrence
        first = next((x for x in WORDS if x[1] >= V0[view] - m - 0.02 and norm(x[0]) == norm(w)), None)
        if first is hit: return [f"wd({js(hit[0].strip('.,'))}, V0({js(view)}) - {m})", hit[1], hit[2]]
    return [f"wd({js(hit[0].strip('.,'))}, {hit[1] - 0.05:.2f})", hit[1], hit[2]]

CONST = {}       # js name -> expr   (the voice block at the top)
def W(w, view, after=None):
    r = word_at(w, view, after)
    if not r: return None
    name = PRE + re.sub(r"[^A-Za-z0-9]", "", w.title())[:10] + ("" if not any(k.startswith(PRE + re.sub(r'[^A-Za-z0-9]', '', w.title())[:10]) and CONST[k][0] != r[0] for k in CONST) else "_" + view[:4])
    for k, v in CONST.items():
        if v[0] == r[0]: return k, r
    CONST[name] = (r[0], r[1], r[2]); return name, r

def phrase_word(text, view):
    """'on "Reports say"' -> the first word of the phrase (or the view's cue phrase)"""
    m = re.search(r'on\s+"([^"]+)"', text)
    ph = m.group(1) if m else (SC.get(view, {}).get("phrase") or "")
    ws = [x for x in re.findall(r"[\w$']+", ph)]
    return ws[0] if ws else None

def caps_after(text, key):
    m = re.search(key + r"\s*:?\s*~?\s*([A-Z0-9$][A-Z0-9$,.·&' -]*[A-Z0-9])", text)
    return m.group(1).strip() if m else None

def tag_of(text):
    m = re.search(r"\btag\s+([A-Z0-9$][A-Z0-9$,.·&' -]*[A-Z0-9])(?:\s+on\s+\"([^\"]+)\")?", text)
    return (m.group(1), m.group(2)) if m else (None, None)

def count_of(text, noun):
    m = re.search(r"\b(\w+)\s+(?:\w+\s+)?" + noun, text, re.I)
    if not m: return None
    w = m.group(1).lower(); return int(w) if w.isdigit() else NUM.get(w)

# ---------- the place ----------
PLACE_FN = re.search(r"`(\w+View)`", PLACE_CELL)
PLACE_ARGS = dict(re.findall(r"(\w+)\s+'([^']+)'", PLACE_CELL))
PLACE_KIT = next((p for p in re.findall(r"`(\w+)`", PLACE_CELL) if not p.endswith("View")), None)

out_views, hand, used, events = [], [], {}, []
lines = []
L = lines.append

def place_opts(extra=None, raw=None):
    o = dict(PLACE_ARGS); o.update(extra or {})
    return "{ " + ", ".join([f"{k}: {js(v)}" for k, v in o.items()] + [f"{k}: {v}" for k, v in (raw or {}).items()]) + " }"
def place_expr(extra=None, raw=None):
    os_ = place_opts(extra, raw)
    if PLACE_FN: return f"(c, t, L = {{}}) => {PLACE_FN.group(1)}(c, t, L, {os_})"
    if PLACE_KIT: return f"(c, t, L = {{}}) => drawPlace(c, {js(PLACE_KIT)}, t, {os_}, L)"
    return None

# ---------- classify each view ----------
RULES = [  # (template, test on the lower-case plan text)
    ("calendar", lambda s: "calendar" in s and not re.search(r"\bticker\b", s)),
    ("ticker", lambda s: re.search(r"\bticker\b", s)),                       # a split-flap ticker board: tplBoard with letters / dashes
    ("board", lambda s: "board" in s and not re.search(r"tally card|ballot", s) and ("flip" in s or "flips" in s or re.search(r"\b(close|medium)\b[^.;]{0,60}\bboard\b", s))),
    ("chart", lambda s: re.search(r"bar chart|\bchart of\b|\bbars? (grow|tower|rise)", s) and "pie" not in s),   # tplChart (2 Dec)
    ("host", lambda s: "host" in s and ("pop" in s or "pops in" in s)),
    ("desksign", lambda s: "desk" in s and re.search(r"\bsigns?\b|sign for|signing", s) and re.search(r"bankers|lawyers|people|executives|officials|founders|behind", s)),
    ("docs", lambda s: re.search(r"\b(slips|cheques|checks|documents|filings|certificates|memos|letters|forms|papers)\b", s) and re.search(r"fan|spread|insert|desk", s)
                       or re.search(r"\beach (slip|cheque|check|document|filing|certificate|memo|letter|form)\b", s)),
    ("doc", lambda s: re.search(r"\b(slip|cheque|check|document|filing|memo|letter|form|contract|prospectus|passport|ledger|label|envelope|sheet|columns?|tally card|file)\b", s)
                      and re.search(r"desk|insert|stamp|top-down|writes? on|fills|slams|ticks|thuds|falls open|drop", s)),
    # a crowd that is only the place's life in a wide or a close (G's tower_eve "a small crowd at the doors") is not a line-up
    ("lineup", lambda s: re.search(r"analysts|line-up|lineup|protesters|holds? up a (sign|card|placard)|placards?", s) or ("crowd" in s and not re.search(r"\b(wide|close)\b", s))),
    ("card", lambda s: "card" in s and re.search(r"slides in|reply|quote|post", s)),
    ("wide", lambda s: re.search(r"\bwide\b", s)),
]
def kind_of(vid):
    s = (SC.get(vid, {}).get("kind", "") + ": " + SC.get(vid, {}).get("desc", "") + " " + SEG.get(vid, "")).lower()
    if CLUEPAGE: return "ticker" if re.search(r"\bticker\b", s) else "cams"     # the host's page: every view is a camera on ONE drawer
    hosted = any(h[2].startswith("popin") and SC.get(vid, {}).get("phrase") == h[1] for h in HOSTLN)
    if hosted: return "host"
    for k, f in RULES:
        if f(s): return k
    return "hand"

KIND = {v: kind_of(v) for v in IDS}
has_board = "board" in KIND.values()
PLACEV = {v for v, k in KIND.items() if k in ("wide", "board", "host", "lineup")}
# the place's walkers / taxi stay out of the board closes and the host pop-ups (2 Dec: Part 6 K's helper switched them off by hand)
QUIET = [v for v in IDS if KIND[v] in ("board", "host")]

# ---------- the voice block ----------
body = []; B_ = body.append
place_o = {}
if has_board:
    place_o["board"] = " " * 8
    st = re.search(r"(\$\d+) sticker", ROW + " " + " ".join(SC.get(v, {}).get("desc", "") for v in IDS))
    if st: place_o["sticker"] = st.group(1)
pe = None if CLUEPAGE else place_expr(place_o, {"extras": f"!{CAP}_QUIET.some(v => t >= V0(v) && t < V1(v))"} if QUIET else None)
# option B: a kit place as depth sheets (back / mid / front, templates.js placeSheets); a custom xxxView place stays one sheet (HAND: split it)
pse = (f"(t, L = {{}}) => placeSheets({js(PLACE_KIT)}, t, {place_opts(place_o, {'extras': f'!{CAP}_QUIET.some(v => t >= V0(v) && t < V1(v))'} if QUIET else None)}, L)"
       if OPTB and pe and PLACE_KIT and not PLACE_FN else None)
NULL = "null"
SHT = lambda body: f", sheets: t => [{body}]" if OPTB else ""      # a composed view's sheets (option B only)
PAPER_SHEET = lambda sd: f"{{ p: 0.9, draw: q => paperB(q, {sd}) }}"
CAMS = {}; page_parts = []; cam_z = [2.4]
BOXN = lambda i: (1380, 332 + 124 * (i - 1))           # the clue page's five boxes (p4_clue.js cl4BOX = [1000, 280 + i * 124, 760, 104])
def caps_list(s):
    return [x.strip(" ,.") for x in re.findall(r"(?<![\w$])((?:~|-)?[A-Z$][A-Z0-9$,.·&'%:~/() -]*[A-Z0-9%)])(?![\w])", s) if len(x.strip()) > 2 and x.count("(") == x.count(")") and "BIG BEAT" not in x]
def cue_of(s):
    m = re.search(r"\bcue\s+(~)?\s*([A-Z0-9$][A-Z0-9$,.%' -]*[A-Z0-9%])", s)
    return (m.group(2), bool(m.group(1))) if m else (None, False)
far_parts = []

# ---------- each view ----------
VIEWDEF = {}
desk_cast = []
for vid in IDS:
    k = KIND[vid]; sc = SC.get(vid, {}); seg = SEG.get(vid, ""); text = (sc.get("desc", "") + " ; " + seg)
    nm = PRE + "".join(p.title() for p in re.split(r"[_\W]+", vid))[:14]
    seed = 7000 + 60 * IDS.index(vid)
    tagtxt, tagph = tag_of(seg) if tag_of(seg)[0] else tag_of(sc.get("desc", ""))
    tag = None
    if tagtxt:
        w = (re.findall(r"[\w$']+", tagph)[0] if tagph else phrase_word(text, vid))
        r = W(w, vid) if w else None
        if r: tag = f"{{ text: {js(tagtxt)}, t: {r[0]}[1] }}"
    if k == "calendar":
        m = re.search(r"(\w+)\s+pages?\s+(?:to|until)\s+([A-Z]{3})\w*\s+(\d+)", text)
        n = (int(m.group(1)) if m.group(1).isdigit() else NUM.get(m.group(1).lower(), 5)) if m else 5
        mon, day = (m.group(2), int(m.group(3))) if m else ("JAN", 1)
        yr = re.search(r"\b(19|20)\d\d\b", tagtxt or PLACE_CELL or ""); yr = yr.group(0) if yr else ""
        pages = [str(d) for d in range(day - n, day + 1)]
        B_(f"// {vid}: CALENDAR (templates.js tplCalendar): {n} pages tear off to {mon} {day}")
        B_(f"const {nm} = tplCalendar({{ t0: V0({js(vid)}) + 0.1, pages: {json.dumps(pages)}, top: {js((mon + ' ' + yr).strip())}, tag: {tag or 'null'}, seed: {seed} }});")
        VIEWDEF[vid] = (nm, f"MOVE.shake([1.0, 960, 540], {{ hits: [[{nm}.land, 4]] }})", "")
    elif k == "board":
        prices = [p.rstrip(".,") for p in re.findall(r"'?(\$\d[\d,.]*)'?", ROW)]; pv = [p.rstrip(".,") for p in re.findall(r"'?(\$\d[\d,.]*)'?", text)]
        flip = re.search(r"\bflips?\b", text)
        nw = re.search(r"flips(?: to)?:?\s*'?\$?(\d[\d,.]*)'?", text); nw = "$" + nw.group(1).rstrip(".,") if nw else ((pv or prices or ["$0"])[-1])
        nost = [p.rstrip(".,") for p in re.findall(r"'?(\$\d[\d,.]*)(?![\d,.])'?(?!\s*sticker)", ROW)]   # a "$83 sticker" on the glass is not a board price
        old = next((p for p in nost if p != nw), "$0") if flip else nw          # no flip: a still close of the board (L's value_now)
        pad = lambda s: s.center(8)[:8]
        ph = re.search(r'on\s+"([^"]+)"', seg) or (re.search(r"(.+)", sc.get("phrase") or "") if sc.get("phrase") else None)
        phw = re.findall(r"[\w$']+", ph.group(1)) if ph else []
        r0 = W(phw[0], vid) if phw else None
        hm = re.search(r"~?([\d.]+)\s*s after \"(\w+)", text)
        if hm: rh = W(hm.group(2), vid); hit = f"{rh[0]}[2] + {hm.group(1)}"
        elif phw: rh = W(phw[-1], vid, after=r0[1][1] if r0 else None); hit = f"{rh[0]}[2] + 0.45"
        else: hit = f"V0({js(vid)}) + 1.5"
        B_(f"// {vid}: BOARD (tplBoard): {old} -> {nw}, the last changed tile spins and lands on the hit; drawn in the place's far layer in EVERY view of it")
        B_(f"const {CAP}_HIT = {hit};")
        B_(f"const {PRE}Board = tplBoard({{ old: {js(pad(old))}, nw: {js(pad(nw))}, t0: {r0[0] if r0 else 'V0(' + js(vid) + ')'}[1], hit: {CAP}_HIT{'' if flip else ', sound: false'} }});")
        far_parts.append(f"{PRE}Board.draw(cc, t)")
        mv = (f"{{ a: [2.0, 975, 434], b: [2.04, 975, 431], hand: 1.2, hits: [[{CAP}_HIT, 6]] }}" if (PLACE_FN and "tower" in PLACE_FN.group(1)) or PLACE_KIT == "tower"
              else f"MOVE.hand(frameOf({js(PLACE_KIT or 'office')}, 'close'), {{ hits: [[{CAP}_HIT, 6]] }})")
        VIEWDEF[vid] = (f"{PRE}Wide", mv, ""); events.append(f"{PRE}Board")
        if re.search(r"sticker|peel", text): sp_ = re.search(r'[^.;]*(?:sticker|peel)[^.;]*', text).group(0).strip(); hand.append(f"{vid}: the sticker / peel beat ({sp_}): add it on the hit ({CAP}_HIT)")
    elif k == "host":
        hl = next((h for h in HOSTLN if h[1] == sc.get("phrase")), None); side = "right" if hl and "right" in hl[2] else "left"
        cn = next((c for c in COUNTER if c[1] == sc.get("phrase")), None)
        react = f"{{ t: T({js(SHOT_OF.get(vid, B['shots'][0]))}, {js(cn[1])}), kind: {js(cn[3] or 'look')}, expr: 'cringe' }}" if cn else "null"
        keep = "[[700, 300, 1220, 410, 'the board']]" if has_board else "[]"
        B_(f"// {vid}: HOST B pop-up {side.upper()} (tplHostB; p6.js hostOutside draws him), reacts as the counter changes ({(cn[2] if cn else '').strip()})")
        B_(f"const {nm} = tplHostB({{ id: {js(vid)}, side: {js(side)}, react: {react}, keep: {keep} }});")
        events.append(nm)
        VIEWDEF[vid] = (f"{PRE}Wide", "{ a: [1.0, 960, 540], b: [1.04, 990, 530] }", ", { host: true }")
        if "circle" in text and not OPTB: ci_ = re.search(r'[^.;]*circle[^.;]*', text).group(0).strip(); hand.append(f"{vid}: {ci_} (LEDGER_FX.push + circleOn; Part 6 K: slCirc)")
    elif k == "docs":
        n = count_of(text, r"(?:slips|cheques|checks|documents|filings|certificates|memos|letters|forms|papers)") or 5
        noun = re.search(r"(\w+)\s+(slips|cheques|checks|documents|filings|certificates|memos|letters|forms|papers)", text, re.I)
        band = noun.group(1).upper() if noun and noun.group(1).lower() not in NUM and not noun.group(1).isdigit() else None
        prev = next((v for v in IDS[:IDS.index(vid)][::-1] if KIND[v] == "docs"), None)
        fig = re.search(r"([\d,]{3,})\s+([A-Z]{2,})(\s+each)?", text)
        money = re.search(r"(~)?\s*(\$[\d,.]+\s*(?:MILLION|BILLION|TRILLION|M|B)?)", text)
        if prev:
            pnm = VIEWDEF[prev][0]
            pw = phrase_word(text, vid); rr = W(pw, vid) if pw else None
            nxt = None
            phm = re.search(r'on\s+"([^"]+)"', seg); phs = re.findall(r"[\w$']+", phm.group(1)) if phm else []
            if phs and rr:
                lastw = W(phs[-1], vid, after=rr[1][1]); idx = WORDS.index(next(x for x in WORDS if x[1] == lastw[1][1] and norm(x[0]) == norm(phs[-1])))
                if idx + 1 < len(WORDS): nxt = W(WORDS[idx + 1][0], vid, after=WORDS[idx + 1][1] - 0.01)
            approx = bool(money and money.group(1))
            amt = money.group(2).strip() if money else None
            short = re.sub(r"\s*MILLION", "M", re.sub(r"\s*BILLION", "B", amt)) if amt else None
            cue = f"{{ text: {js(amt)}, t: {rr[0]}[1], approx: {str(approx).lower()}, y: 330 }}" if amt and rr else "null"
            stk = f"{{ t: {nxt[0]}[1], text: {js(short)}, approx: {str(approx).lower()} }}" if short and nxt else "null"
            B_(f"// {vid}: DOCS again (tplDocs): the same fan, open; {amt or ''} pops on each")
            B_(f"const {nm} = tplDocs({{ ...{pnm}.o, stickers: {stk}, cue: {cue}, fanSound: false, flutter: null }});")
        else:
            pw = phrase_word(text, vid); rr = W(pw, vid) if pw else None
            face = {}
            if band: face["band"] = band
            if fig: face["big"], face["small"] = fig.group(1), fig.group(2)
            each = W("each", vid) if fig and fig.group(3) else None
            cuetxt = (fig.group(1) + " " + fig.group(2) + (" EACH" if fig.group(3) else "")) if fig else None
            cue = f"{{ text: {js(cuetxt)}, t: {(each or rr)[0]}[1] }}" if cuetxt and (each or rr) else "null"
            fs = "{ " + ", ".join(f"{k2}: {js(v2)}" for k2, v2 in face.items()) + " }"
            B_(f"// {vid}: DOCS (tplDocs): {n} documents fan out on a desk")
            B_(f"const {nm}O = {{ n: {n}, t0: {rr[0] if rr else 'V0(' + js(vid) + ')'}[1], face: {fs}, seed: {seed} }};")
            B_(f"const {nm} = Object.assign(tplDocs({{ ...{nm}O, cue: {cue} }}), {{ o: {nm}O }});")
        mv = "MOVE.push([1.0, 960, 540])" if not prev else "{ a: [1.6, 960, 560], b: [1.66, 960, 566], hand: 1.0 }"
        VIEWDEF[vid] = (nm, mv, ""); events.append(nm)
        if prev:
            hand.append(f"{vid}: the slips flutter once after the line ends? (tplDocs flutter: a time)")
    elif k == "desksign":
        n = count_of(text, r"(?:bankers|lawyers|people|executives|officials|founders|men|women)") or 3
        names = [f"{PRE}B{i + 1}" for i in range(n)]
        xs = [round(540 + i * (840 / max(1, n - 1))) for i in range(n)] if n > 1 else [960]
        who = ", ".join(f"[{js(nm2)}, {x}, {1 if i < n - 1 or n == 1 else -1}]" for i, (nm2, x) in enumerate(zip(names, xs)))
        desk_cast += names
        pw = (tagph and re.findall(r"[\w$']+", tagph)[0]) or phrase_word(text, vid); rr = W(pw, vid) if pw else None
        cough = None
        if re.search(r"cough", GAG + text):
            last = [x for x in WORDS if V0[vid] <= x[1] < V1[vid]]
            ends = [x for x in last if x[0].rstrip().endswith(('.', '?', '!'))]      # a quiet cough goes in the gap after a sentence
            last = ends[:1] or last[-1:]
            if last: lw_ = W(last[-1][0], vid, after=last[-1][1] - 0.01); cough = f"{{ k: {js(names[-1])}, t: {lw_[0]}[2] + 0.05 }}"
        B_(f"// {vid}: DESK SIGN (tplDeskSign): {n} people behind a long desk sign one paper each, in turn")
        B_(f"const {nm} = tplDeskSign({{ who: [{who}], t0: {rr[0] if rr else 'V0(' + js(vid) + ')'}[1], tag: {tag or 'null'}, cough: {cough or 'null'}, seed: {seed} }});")
        VIEWDEF[vid] = (nm, "MOVE.pan([1.15, 960, 560], { d: 40 })", ""); events.append(nm)
    elif k == "lineup":
        m = re.search(r"\b([a-z]+)(\d)\s*[-–]\s*\1?(\d)\b", seg) or re.search(r"\b([a-z]+)(\d)\s*[-–]\s*([a-z]+)?(\d)\b", seg)
        names = [f"{m.group(1)}{i}" for i in range(int(m.group(2)), int(m.groups()[-1]) + 1)] if m else [f"{PRE}P{i}" for i in (1, 2, 3)]
        n = len(names)
        spots = [[190, 908, 440, 1], [440, 905, 410, 1], [1360, 910, 430, -1], [1600, 908, 430, -1], [700, 905, 420, 1]][:n]
        who = ", ".join(f"[{js(nm2)}, {s[0]}, {s[1]}, {s[2]}, {s[3]}]" for nm2, s in zip(names, spots))
        cm = re.search(r"(?:sign|card|placard)\s*:?\s*([A-Z][A-Z0-9 $!?-]*[A-Z0-9!?])", text)
        card = "null"
        if cm:
            cw = re.findall(r"\w+", cm.group(1))[-1]; rc = W(cw.lower(), vid)
            holder = names[1] if n > 1 else names[0]
            if rc: card = f"{{ k: {js(holder)}, text: {js(cm.group(1))}, raise: {rc[0]}[1] - 0.55, hit: {rc[0]}[1] }}"
        under = f"(c, t, near) => {PRE}Wide.draw(c, t, near)" + (f", underSheets: (t, near) => {PRE}Wide.sheets(t, near)" if OPTB else "") if pe else "null"
        cx = round(sum(s[0] for s in spots) / n)
        B_(f"// {vid}: LINE-UP (tplLineup): {', '.join(names)} at marks; {('one lifts a card ' + cm.group(1)) if cm else 'no card'}")
        B_(f"const {nm} = tplLineup({{ who: [{who}], card: {card}, tag: {tag or 'null'}, react: {{}}, under: {under}, seed: {seed} }});")
        hand.append(f"{vid}: each person's reactions (tplLineup react: {{ k: [['nod' | 'raise' | …, t]] }}): who looks where, the deadpan beat")
        VIEWDEF[vid] = (nm, f"MOVE.push([1.28, {min(1160, max(760, cx))}, 560])", ""); events.append(nm)
    elif k == "wide":
        if tag and pe:
            B_(f"// {vid}: WIDE (tplWide) + its tag {tagtxt}; the business is HAND (below)")
            B_(f"const {nm}Tag = {tag};")
            B_(f"const {nm} = {{ draw: (c, t) => {{ {PRE}Wide.draw(c, t); tplTag(c, t, {nm}Tag); }}{SHT(f'...{PRE}Wide.sheets(t), tplTagSheet(t, {nm}Tag)')}, ppl: {PRE}Wide.ppl, ev: (add, ev, S) => tplTagEv({nm}Tag, add, ev, S) }};")
            VIEWDEF[vid] = (nm, "MOVE.hand([1.0, 960, 540], { hand: 1.2 })", ""); events.append(nm)
        else:
            B_(f"// {vid}: WIDE (tplWide): the place; its business is HAND (below)")
            VIEWDEF[vid] = (f"{PRE}Wide", "MOVE.hand([1.0, 960, 540], { hand: 1.2 })", "")
        hand.append(f"{vid}: the place's life + this view's business: {seg[:300]}")
    elif k == "ticker":                 # a split-flap ticker board (tplBoard with letters or dashes): A N T, or blank dashes waiting
        lm = re.search(r"flips:?\s*((?:[A-Z]\s){1,7}[A-Z]\b|[A-Z]{2,8}\b)", seg + " " + sc.get("desc", ""))
        nw = lm.group(1).replace(" ", "") if lm else "-" * 4
        n = len(nw) + 2; nwp = (" " + nw + " "); old = " " * n if lm else nwp
        ph = re.search(r'on\s+"([^"]+)"', seg) or re.search(r'"([^"]+)"', sc.get("phrase") and f'"{sc["phrase"]}"' or "")
        phw = re.findall(r"[\w$']+", ph.group(1)) if ph else []
        r0 = W(phw[0], vid) if phw else None
        hm = re.search(r"~?([\d.]+)\s*s after \"([\w']+)", text)
        if hm and lm: rh = W(hm.group(2), vid); hit = f"{rh[0]}[2] + {hm.group(1)}" if rh else f"V0({js(vid)}) + 1.5"
        elif phw and lm: rh = W(phw[-1], vid, after=r0[1][1] if r0 else None); hit = f"{rh[0]}[2] + 0.45" if rh else f"V0({js(vid)}) + 1.5"
        else: hit = f"V0({js(vid)}) + 0.1"
        bw = max(300, 120 * n)
        B_(f"// {vid}: TICKER (tplBoard as a split-flap ticker): {'flips to ' + nw if lm else 'blank dashes, waiting'}" + ("; drawn on the page" if CLUEPAGE else ""))
        B_(f"const {CAP}_{vid.upper()}_HIT = {hit};")
        B_(f"const {nm} = tplBoard({{ box: {{ x: {960 - bw // 2}, y: 400, w: {bw}, h: 150, n: {n} }}, old: {js(old)}, nw: {js(nwp)}, ink: PB.marigold, t0: {r0[0] + '[1]' if r0 else 'V0(' + js(vid) + ')'}, hit: {CAP}_{vid.upper()}_HIT{'' if lm else ', sound: false'} }});")
        hand.append(f"{vid}: the ticker's frame / post / where it sits (box x y w h in {nm}'s settings) and the rest of the view: {seg[:220]}")
        if CLUEPAGE:
            page_parts.append(f"{nm}.draw(c, t)"); events.append(nm)
            CAMS[vid] = f"MOVE.shake([2.0, 960, 480], {{ hits: [[{CAP}_{vid.upper()}_HIT, 8]] }})" if lm else "MOVE.push([1.6, 960, 480])"
            VIEWDEF[vid] = ("CAMS", "", "")
        else:
            B_(f"const {nm}V = {{ draw: (c, t) => {{ paperB(c, {seed}); {nm}.draw(c, t); tplTag(c, t, {tag or 'null'}); }}{SHT(PAPER_SHEET(seed) + f', {{ ...SHEETS.near, draw: q => {nm}.draw(q, t) }}, tplTagSheet(t, {tag or NULL})')}, ev: (add, ev, S) => {{ {nm}.ev(add, ev, S); tplTagEv({tag or 'null'}, add, ev, S); }} }};")
            VIEWDEF[vid] = (f"{nm}V", f"MOVE.shake([1.0, 960, 540], {{ hits: [[{CAP}_{vid.upper()}_HIT, 6]] }})" if lm else "MOVE.push([1.0, 960, 540])", ""); events.append(f"{nm}V")
    elif k == "chart":                  # tplChart: an easel with bars that spring up on the word (Part 6 E bkEasel)
        pw = phrase_word(text, vid); rr = W(pw, vid) if pw else None
        ct, ap = cue_of(text)
        cue = f", cue: {{ text: {js(ct)}, t: {rr[0]}[1] + 0.3, approx: {str(ap).lower()} }}" if ct and rr else ""
        ttl = caps_after(text, r"(?:chart|bars?)(?: of)?")
        tw = f"{rr[0]}[1]" if rr else f"V0({js(vid)}) + 0.3"
        B_(f"// {vid}: CHART (tplChart): bars on an easel; the last bar springs up on \"{pw or ''}\"")
        B_(f"const {nm} = tplChart({{ {('title: { text: ' + js(ttl) + ' }, ') if ttl else ''}bars: [{{ label: 'BEFORE', h: 40, col: '#9FD8BD' }}, {{ label: 'NOW', h: 300, t: {tw} }}]{cue}, x0: 610, x1: 1310, y0: 200, y1: 760, seed: {seed} }});")
        under = f"{PRE}Wide.draw(c, t); " if (pe and re.search(r"\b(wide|floor)\b", text)) else f"paperB(c, {seed + 1}); "
        usht = f"...{PRE}Wide.sheets(t)" if under.startswith(PRE + "Wide") else PAPER_SHEET(seed + 1)
        B_(f"const {nm}V = {{ draw: (c, t) => {{ {under}{nm}.draw(c, t); }}{SHT(usht + f', {nm}.sheet(t)')}, ev: {nm}.ev }};")
        hand.append(f"{vid}: the chart's bars / labels / where it stands ({nm} settings): {seg[:220]}")
        VIEWDEF[vid] = (f"{nm}V", "MOVE.push([1.0, 960, 540])", ""); events.append(f"{nm}V")
    elif k == "doc":                    # tplDoc: one document lands on a desk, its lines write on, a stamp slams
        pw = phrase_word(text, vid); rr = W(pw, vid) if pw else None
        t0 = f"{rr[0]}[1]" if rr else f"V0({js(vid)}) + 0.1"
        ct, ap = cue_of(text)
        skip = {tagtxt, ct}
        sm = re.search(r"(?:stamps?|slams)\s+(?:down\s+)?([A-Z][A-Z !-]*[A-Z!])|\ba red ([A-Z]{2,})\b", sc.get("desc", "") + " " + seg)
        stx = (sm.group(1) or sm.group(2)).strip() if sm else None
        caps = [x for x in caps_list(sc.get("desc", "") + " ; " + seg) if x not in skip and x != stx and not re.fullmatch(r"[A-Z]{1,3}", x)]
        caps = list(dict.fromkeys(caps))[:4]
        head = caps[0] if caps else None; rest = caps[1:]
        dl = ", ".join(f"[{t0} + {0.5 + 0.45 * i:.2f}, {js(s)}]" for i, s in enumerate(rest)) + (", " if rest else "") + "[0, ''], [0, '']"
        st = f", stamp: {{ t: {t0} + 0.6, text: {js(stx)} }}" if stx else ""
        cu = f", cue: {{ text: {js(ct)}, t: {t0} + 0.3, approx: {str(ap).lower()} }}" if ct else ""
        B_(f"// {vid}: DOC (tplDoc): {head or 'a document'} lands on a desk{', its lines write on' if rest else ''}{', a stamp ' + stx if stx else ''}")
        B_(f"const {nm} = tplDoc({{ t0: {t0}{(', head: { text: ' + js(head) + ' }') if head else ''}, lines: [{dl}]{st}, tag: {tag or 'null'}{cu}, seed: {seed} }});")
        hand.append(f"{vid}: the document's look (size, colour, what it is: {seg[:160]}) via {nm}'s settings")
        VIEWDEF[vid] = (nm, f"MOVE.push([1.0, 960, 540], {{ hits: [[{t0} + 0.6, 9]] }})" if stx else "MOVE.push([1.0, 960, 540])", ""); events.append(nm)
    elif k == "card":                   # tplCard over the view's world (the place wide, or a plain page)
        pw = phrase_word(text, vid); rr = W(pw, vid) if pw else None
        t0 = f"{rr[0]}[1]" if rr else f"V0({js(vid)}) + 0.1"
        qs = list(dict.fromkeys(q for q in re.findall(r'"([^"]+)"', sc.get("desc", "") + " " + seg) if q.upper() == q and re.search(r"[A-Z]", q)))
        cl = caps_list(re.sub(r'"[^"]*"', "", sc.get("desc", "") + " " + seg))
        band = next((x for x in cl if x != tagtxt), None)
        dl = ", ".join(f"[{t0} + {0.4 + 0.5 * i:.2f}, {js(q)}]" for i, q in enumerate(qs[:3]))
        under = f"{PRE}Wide.draw(c, t); " if pe else f"paperB(c, {seed + 1}); "
        B_(f"// {vid}: CARD (tplCard): a card slides in over the view{': ' + ' / '.join(qs[:3]) if qs else ''}")
        B_(f"const {nm} = tplCard({{ t0: {t0}{(', band: { text: ' + js(band) + ' }') if band else ''}, lines: [{dl}], seed: {seed} }});")
        usht = f"...{PRE}Wide.sheets(t)" if pe else PAPER_SHEET(seed + 1)
        B_(f"const {nm}V = {{ draw: (c, t) => {{ {under}{nm}.draw(c, t); tplTag(c, t, {tag or 'null'}); }}{SHT(usht + f', {nm}.sheet(t), tplTagSheet(t, {tag or NULL})')}, ev: (add, ev, S) => {{ {nm}.ev(add, ev, S); tplTagEv({tag or 'null'}, add, ev, S); }} }};")
        hand.append(f"{vid}: the card's words (the source's exact words) and its backdrop: {seg[:220]}")
        VIEWDEF[vid] = (f"{nm}V", "MOVE.push([1.0, 960, 540])", ""); events.append(f"{nm}V")
    elif k == "cams":                   # the host's clue page: one drawer, a camera per view (tplCams); sizes alternate so no two cuts match
        nums = [int(x) for x in re.findall(r"box(\d)", vid)]
        if not nums:
            bm = re.search(r"\bbox(?:es)?\b(.{0,40})", text)
            nums = [int(x) for x in re.findall(r"\b([1-5])\b", "box " + bm.group(1))] if bm else []
        low = (sc.get("kind", "") + " " + seg[:30]).lower()
        if nums:
            ys = [BOXN(i)[1] for i in nums if 1 <= i <= 5] or [540]
            z = 1.6 if len(nums) > 1 else cam_z[0]; cam_z[0] = 1.9 if cam_z[0] == 2.4 else 2.4
            mv = f"MOVE.push([{z}, 1380, {round(sum(ys) / len(ys))}])"
        elif "wide" in low: mv = "MOVE.push([1.0, 960, 540])"
        elif "medium" in low: mv = "MOVE.push([1.45, 760, 560])"
        else: mv = "MOVE.push([1.9, 960, 540])"
        CAMS[vid] = mv; VIEWDEF[vid] = ("CAMS", "", "")
        hand.append(f"{vid}: on the page: {seg[:240]}")
    else:
        k = "hand"
        VIEWDEF[vid] = (None, "{ a: [1.0, 960, 540], b: [1.0, 960, 540] }", "")
        hand.append(f"{vid}: WHOLE VIEW (no template recognised): {sc.get('kind', '')}: {sc.get('desc', '')} | plan: {seg[:300]}")
    used[vid] = k

# ---------- write ----------
PNUM = re.match(r"p(\d+)", PART.name).group(1)
hdr = [f"// Part {PNUM} block {B['letter']}: {cells[0]} ({', '.join(IDS)}). DRAFT written by kit_b/draft.py (zero tokens) from the",
       f"// CONTINUITY row + script + timeline.js; every top-level name starts with {PRE} (constants {CAP}_). Template views come from kit_b/templates.js:",
       "// tune their settings here, never edit templates.js for one block. Lines marked `// HAND:` are this block's unique beats for the helper to draw.",
       "// Views: " + ", ".join(f"{v} = {used[v]}" for v in IDS)]
if OPTB: hdr += ["// OPTION B (part.json option_b; pN.js calls tplOptionB()): every view draws as depth SHEETS (back / mid / near / front / lens, depth.js",
                 "// SHEETS): template views carry theirs; a HAND view declares VIEWS[id].sheets = t => [...] next to its flat draw (same things, split by",
                 "// distance). Labels / cues are bold + punch, pacing calm (arrivals 0.8 s+ apart). The two counters are pN.js's, only on their beats:",
                 "// never draw a ledger or burn meter here. Name tags: tplNameTag (above the head, never on it)."]
hdr += [""]
L("\n".join(hdr))
L("// ---------- the voice: every time below comes from these words ----------")
for k, v in sorted(CONST.items(), key=lambda kv: kv[1][1]): L(f"const {k} = {v[0]};")
if desk_cast:
    pal = [("#F2C7A5", "#3B2A22", "#3C4A6B", "#F7B32B", "#3C4A6B", "{ outfit: 'suit', hair: 'short', glasses: true }"),
           ("#8D5A3B", "#1E1717", "#2B2B33", "#8FD1B0", "#2B2B33", "{ outfit: 'suit', hair: 'bun', build: 'petite' }"),
           ("#E0A27E", "#A39A92", "#5E7A9A", "#F26B5B", "#4A4A57", "{ outfit: 'suit', hair: 'none', beard: true }"),
           ("#C68A5E", "#2B1E1A", "#9B8BC4", "#F7B32B", "#3E3A52", "{ outfit: 'suit', hair: 'curly' }")]
    L("\n// ---------- generic block-local people (never likenesses); HAND: change looks so they don't repeat an earlier block's ----------")
    L("Object.assign(CAST, { " + ", ".join(f"{nm2}: {{ skin: '{p[0]}', hair: '{p[1]}', top: '{p[2]}', tie: '{p[3]}', legs: '{p[4]}' }}" for nm2, p in zip(desk_cast, pal * 3)) + " });")
    L("Object.assign(CASTDEF, { " + ", ".join(f"{nm2}: {p[5]}" for nm2, p in zip(desk_cast, pal * 3)) + " });")
    L("Object.assign(SEED, { " + ", ".join(f"{nm2}: {7900 + i}" for i, nm2 in enumerate(desk_cast)) + " });")
if pe and QUIET:
    L(f"\n// the place's walkers / taxi stay out of the board closes and the host pop-ups (extras: false while one of these is on)")
    L(f"const {CAP}_QUIET = {json.dumps(QUIET)};")
if pe:
    L("\n// ---------- the place (every view of it draws the same world; the block's gags go in far / near) ----------")
    L(f"const {PRE}Place = {pe};")
    L(f"// HAND: the place's own business (leftovers, weather, extras) goes in these two layers")
    L(f"const {PRE}Far = (cc, t) => {{ {'; '.join(far_parts)} }};")
    L(f"const {PRE}Near = (cc, t) => {{ }};")
    if pse: L(f"const {PRE}Sheets = {pse};   // option B: the place as depth sheets (templates.js placeSheets)")
    elif OPTB: L(f"// HAND (option B): this place is a custom view: split it into sheets (tplWide's sheets option) or it stays one flat sheet")
    L(f"const {PRE}Wide = tplWide({{ place: {PRE}Place, far: {PRE}Far, near: {PRE}Near{', sheets: ' + PRE + 'Sheets' if pse else ''} }});")
L("\n// ---------- the templates ----------")
lines += body
if CAMS:
    L("\n// ---------- the host's page: ONE drawer, every view a camera on it (tplCams); boxes 1-5 at [1000, 280 + i * 124, 760, 104] ----------")
    L(f"// HAND: the page as the last block / part left it (copy the reference block's page drawer under {PRE}) + this block's doodles, washes, the line, the host")
    L(f"const {PRE}Page = (c, t) => {{ paperB(c, 6); {'; '.join(page_parts)} }};")
L("\n// ---------- the views ----------")
if CAMS: L(f"tplCams({PRE}Page, {{ " + ", ".join(f"{v}: {m}" for v, m in CAMS.items()) + " });")
for vid in IDS:
    nm, mv, ex = VIEWDEF[vid]
    if nm == "CAMS": continue
    if nm: L(f"tplUse({js(vid)}, {nm}, {mv}{ex});")
    else: L(f"VIEWS[{js(vid)}] = {{ mv: {mv}, draw: c => paperB(c, 6) }};   // HAND: the whole view" + (" (+ its sheets: t => [...])" if OPTB else ""))
# the sounds of bundles tplUse does not register (the board drawn inside the wide, the host)
extra_ev = [e for e in dict.fromkeys(events) if e not in {v[0] for v in VIEWDEF.values()}]
if extra_ev: L(f"EVENT_BLOCKS.push((add, ev, S) => {{ {'; '.join(e + '.ev(add, ev, S)' for e in extra_ev)}; }});")
if BED and PLACEV:
    runs, cur = [], []
    for j, v in enumerate(IDS):         # one bed per run of place views; a run bridges ONE short insert between two of them (a bed never restarts at a cut)
        bridge = v not in PLACEV and cur and j + 1 < len(IDS) and IDS[j + 1] in PLACEV and V1[v] - V0[v] < 2.5
        if v in PLACEV or bridge: cur.append(v)
        elif cur: runs.append(cur); cur = []
    if cur: runs.append(cur)
    L(f"\n// ---------- the bed: {BED.group(1)} over the place's views (one bed per run of them) ----------")
    for r in runs: L(f"tplBed([{js(BED.group(1))}, V0({js(r[0])}), V1({js(r[-1])})]);")
L("\n// ---------- HAND: this block's unique beats (the helper draws these; templates cover the rest) ----------")
for h in hand: L("// HAND: " + h.replace("\n", " "))
if GAG: L("// HAND: gag / emotion sounds (CONTINUITY): " + GAG)
src = "\n".join(lines) + "\n"

if OUT.exists() and "--force" not in a and not OUT.read_text().lstrip().startswith("// STUB"):
    sys.exit(f"{OUT.name} exists and is not a stub: pass --force (or --out FILE) to write the draft")
OUT.write_text(src)

# ---------- make sure the page and the node loaders load templates.js ----------
N = re.match(r"p(\d+)", PART.name).group(1)
page = PART / f"p{N}.html"; h = page.read_text()
if OUT.resolve().parent != PART: h = "kit_b/templates.js"       # --out elsewhere (a dry run): never touch the part's page or loaders
if "kit_b/templates.js" not in h:
    h2 = re.sub(r'(<script src="([^"]*kit_b/)acting\.js"></script>)', r'\1<script src="\2templates.js"></script>', h)
    if h2 != h: page.write_text(h2); print(f"{page.name}: now loads kit_b/templates.js")
OPTB_FILES = ["calm.js", "depth.js", "labels.js"]           # option B: loaded after acting.js, before templates.js (labels.js swaps the kit's after marks + acting)
if OPTB and OUT.resolve().parent == PART:
    h = page.read_text()
    for f in OPTB_FILES:
        if f"kit_b/{f}" not in h:
            h2 = re.sub(r'(<script src="([^"]*kit_b/)templates\.js"></script>)', rf'<script src="\2{f}"></script>\1', h)
            if h2 != h: h = h2; page.write_text(h); print(f"{page.name}: now loads kit_b/{f}")
    pj = PART / f"p{N}.js"
    if pj.exists() and "tplOptionB()" not in pj.read_text(): print(f"WARNING: {pj.name} does not call tplOptionB(): option B is off on this page")
for f in (("chk.js", "_q.js") if OUT.resolve().parent == PART else ()):
    p = PART / f
    if p.exists():
        s = p.read_text()
        if "'templates.js'" not in s and "'acting.js'" in s: s = s.replace("'acting.js'", "'acting.js', 'templates.js'", 1); p.write_text(s); print(f"{f}: now loads templates.js")
        if OPTB:
            for g in OPTB_FILES:
                if f"'{g}'" not in s: s = s.replace("'templates.js'", f"'{g}', 'templates.js'", 1); p.write_text(s); print(f"{f}: now loads {g}")
print(f"wrote {OUT} ({len(src)} chars, {len(src.splitlines())} lines)")
for v in IDS: print(f"  {v:16s} {used[v]}")
print(f"  HAND items: {len(hand)}")
