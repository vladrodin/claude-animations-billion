"""PROPOSAL ONLY (not part of the kit): an 'even rougher' sketch = one plain card per view.
Reads <ep>/sketch/actN/sk.js (sketch.py's parse of script.txt, text-timed with --est) and writes one 1280x720 card per view
plus a silent mp4 that holds each card for its view's time.
usage: python cards.py <ep> <act> <outdir>"""
import sys, json, re, pathlib, subprocess
from PIL import Image, ImageDraw, ImageFont

EP, ACT, OUT = pathlib.Path(sys.argv[1]).resolve(), int(sys.argv[2]), pathlib.Path(sys.argv[3]).resolve()
t = (EP / f"sketch/act{ACT}/sk.js").read_text(); SK = json.loads(t[t.index("{"):t.rindex("}") + 1])
OUT.mkdir(parents=True, exist_ok=True)
for f in OUT.glob("card_*.png"): f.unlink()
W, H = 1280, 720
F = lambda n, sz: ImageFont.truetype(n, sz)
MF, AV = "/System/Library/Fonts/MarkerFelt.ttc", "/System/Library/Fonts/Avenir Next.ttc"
BIG, MID, SMALL, TINY = F(MF, 64), F(MF, 46), F(AV, 30), F(AV, 22)
INK, GREY, CORAL, GREEN, PAPER = (40, 40, 46), (130, 130, 138), (226, 92, 76), (46, 139, 87), (251, 246, 236)

def cues(v):
    """1-3 cue words or numbers: the marks written in the view, else its CAPS / quoted tags, else its first words"""
    m = [x["text"] for x in SK["marks"] if x.get("text") and v["t0"] - 0.01 <= x["t"] < v["t1"]]
    c = m + [x for x in v["tags"] if x not in m]
    if not c:
        w = re.sub(r";.*", "", v["desc"]); w = re.sub(r"^(the|a|an)\s+", "", w, flags=re.I); c = [" ".join(w.split()[:6])]
    return [s if len(s) <= 34 else s[:32] + "…" for s in c[:3]]

def counter(t0):
    rows = {}
    for x in SK["counter"]:
        if x["t"] <= t0 + 0.01 and x["v"]:
            k = re.match(r"(RAISED|SPEND|CASH LEFT)", x["v"]); rows[k.group(1) if k else "COUNTER"] = x["v"]
    return rows

def wrap(d, text, font, maxw):
    out, line = [], ""
    for w in text.split():
        tr = (line + " " + w).strip()
        if d.textlength(tr, font=font) > maxw and line: out.append(line); line = w
        else: line = tr
    return out + ([line] if line else [])

list_lines = []
for i, v in enumerate(SK["views"]):
    im = Image.new("RGB", (W, H), PAPER); d = ImageDraw.Draw(im)
    d.rounded_rectangle([40, 40, W - 40, H - 40], 18, outline=INK, width=4)
    d.text((80, 70), f"{i + 1:02d}  {v['code']}", font=BIG, fill=INK)
    kind = {"extremecloseup": "EXTREME CLOSE", "closeup": "CLOSE", "insert": "INSERT", "medium": "MEDIUM", "wide": "WIDE"}.get(v["kind"], v["kind"].upper())
    d.text((80, 160), f"{kind}  ·  {v['place'] or v['plate']}  ·  {v['shot']}", font=SMALL, fill=GREY)
    y = 250
    for c in cues(v):
        d.text((110, y), "• " + c, font=MID, fill=CORAL if re.search(r"\$|\d", c) else INK); y += 74
    rows = counter(v["t0"])
    d.line([80, 520, W - 80, 520], fill=GREY, width=2)
    yy = 540
    for k, val in rows.items():
        d.text((80, yy), val if len(val) < 70 else val[:68] + "…", font=SMALL, fill=GREEN if k == "RAISED" else CORAL if k == "SPEND" else INK); yy += 40
    if not rows: d.text((80, yy), "ledger: (empty)", font=SMALL, fill=GREY)
    d.text((W - 80, H - 80), f"{v['t0']:.1f}–{v['t1']:.1f} s  ({v['t1'] - v['t0']:.1f} s)", font=TINY, fill=GREY, anchor="rs")
    f = OUT / f"card_{i + 1:02d}.png"; im.save(f)
    list_lines += [f"file '{f.name}'", f"duration {max(0.04, v['t1'] - v['t0']):.3f}"]
list_lines.append(f"file 'card_{len(SK['views']):02d}.png'")
(OUT / "list.txt").write_text("\n".join(list_lines) + "\n")
mp4 = OUT / f"act{ACT}_cards.mp4"
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", str(OUT / "list.txt"), "-vf", "fps=30,format=yuv420p", "-c:v", "libx264", "-crf", "28", "-t", str(SK["END"]), str(mp4)], check=True, cwd=OUT)
print(len(SK["views"]), "cards ->", OUT, mp4)
