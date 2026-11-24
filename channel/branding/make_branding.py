"""Billion Counter channel branding: Cartoon Founder Mascot (Option 3, uncluttered profile).

Profile picture (800x800) and banner (2560x1440) drawn in code in the exact flat-vector fig.js look
of the CEO-style episodes (2D/Billion Counter/kit/fig.js).
Run from the repo root: .venv/bin/python 2D/Billion Counter/channel/branding/make_branding.py
"""
import math
import pathlib

from PIL import Image, ImageDraw, ImageFilter, ImageFont

H = pathlib.Path(__file__).resolve().parent
ROOT = H.parents[3]
ANTON = str(ROOT / "_shared/toolkit/fonts/Anton-Regular.ttf")
HAND = str(ROOT / "_shared/toolkit/fonts/ComicNeue-Bold.ttf")

NAVY_DEEP = (14, 22, 38)
NAVY_MID = (26, 42, 72)
NAVY_GLOW = (44, 68, 108)
INK = (20, 22, 30)
SKIN = (246, 224, 194)
HAIR = (32, 36, 48)
SUIT = (28, 32, 42)
SHIRT = (244, 246, 250)
GREEN = (118, 185, 0)
GREEN_HI = (166, 227, 90)
GOLD = (255, 216, 74)
WHITE = (250, 251, 253)
SS = 2


def radial_bg(w, h, cx, cy, r):
    im = Image.new("RGB", (w, h), NAVY_DEEP)
    glow = Image.new("L", (w, h), 0)
    gd = ImageDraw.Draw(glow)
    for i in range(55, 0, -1):
        rr = r * i / 55
        gd.ellipse([cx - rr, cy - rr * 0.85, cx + rr, cy + rr * 0.85], fill=int(255 * (1 - i / 55) ** 1.4))
    glow = glow.filter(ImageFilter.GaussianBlur(max(4, r / 18)))
    mid = Image.new("RGB", (w, h), NAVY_MID)
    im = Image.composite(mid, im, glow)
    hi = Image.new("RGB", (w, h), NAVY_GLOW)
    return Image.composite(hi, im, glow.point(lambda v: int(v * 0.45)))


def outlined_text(d, xy, text, font, fill, stroke_fill=INK, stroke_w=8, anchor="mm"):
    d.text(xy, text, font=font, fill=fill, anchor=anchor, stroke_width=stroke_w, stroke_fill=stroke_fill)


def draw_founder(d, cx, cy, s):
    """Flat-vector fig.js cartoon founder: clean round head, swept hair, suit & gold tie."""
    sw = max(2, int(round(6.5 * s)))
    # Shoulders / suit torso
    d.rounded_rectangle(
        [cx - 88 * s, cy + 52 * s, cx + 88 * s, cy + 250 * s],
        radius=46 * s, fill=SUIT, outline=INK, width=sw
    )
    # Subtle suit lapel shading
    d.polygon(
        [(cx - 34 * s, cy + 55 * s), (cx - 10 * s, cy + 148 * s), (cx - 46 * s, cy + 125 * s)],
        fill=(40, 46, 60), outline=INK
    )
    d.polygon(
        [(cx + 34 * s, cy + 55 * s), (cx + 10 * s, cy + 148 * s), (cx + 46 * s, cy + 125 * s)],
        fill=(40, 46, 60), outline=INK
    )
    # White shirt collar V
    d.polygon(
        [(cx - 30 * s, cy + 55 * s), (cx + 30 * s, cy + 55 * s), (cx, cy + 142 * s)],
        fill=SHIRT, outline=INK
    )
    # Gold tie
    d.polygon(
        [(cx - 10 * s, cy + 62 * s), (cx + 10 * s, cy + 62 * s),
         (cx + 14 * s, cy + 122 * s), (cx, cy + 148 * s), (cx - 14 * s, cy + 122 * s)],
        fill=GOLD, outline=INK
    )
    # Tie knot
    d.rounded_rectangle([cx - 11 * s, cy + 56 * s, cx + 11 * s, cy + 74 * s], radius=4 * s, fill=GOLD, outline=INK, width=max(1, sw // 2))

    # Round head (fig.js signature silhouette)
    r = 92 * s
    hy = cy - 26 * s
    d.ellipse([cx - r, hy - r, cx + r, hy + r], fill=SKIN, outline=INK, width=sw)

    # Exact fig.js smooth swept hair: top arc (1.05*pi .. 1.95*pi) + smooth quadratic bezier hairline
    pts = []
    a0, a1 = math.pi * 1.04, math.pi * 1.96
    for i in range(65):
        a = a0 + (a1 - a0) * i / 64
        pts.append((cx + math.cos(a) * r, hy + math.sin(a) * r))
    p0 = pts[-1]
    p1 = (cx + 0.34 * r, hy - 0.55 * r)
    p2 = pts[0]
    for i in range(1, 40):
        u = i / 40
        qx = (1 - u) ** 2 * p0[0] + 2 * (1 - u) * u * p1[0] + u ** 2 * p2[0]
        qy = (1 - u) ** 2 * p0[1] + 2 * (1 - u) * u * p1[1] + u ** 2 * p2[1]
        pts.append((qx, qy))
    d.polygon(pts, fill=HAIR)
    d.line(pts + [pts[0]], fill=INK, width=sw, joint="curve")

    # Eyes
    er = 8.5 * s
    for ex in (-30 * s, 30 * s):
        d.ellipse([cx + ex - er, hy - 6 * s - er, cx + ex + er, hy - 6 * s + er], fill=INK)
        # tiny eye shine
        sr = 2.6 * s
        d.ellipse([cx + ex - 3 * s - sr, hy - 9 * s - sr, cx + ex - 3 * s + sr, hy - 9 * s + sr], fill=WHITE)

    # Confident smile
    d.arc([cx - 28 * s, hy + 6 * s, cx + 28 * s, hy + 46 * s], 16, 164, fill=INK, width=max(2, int(round(5.5 * s))))


def make_profile():
    W = 800 * SS
    im = radial_bg(W, W, W * 0.5, W * 0.44, W * 0.56)
    d = ImageDraw.Draw(im)

    # Subtle clean outer accent ring (sits nicely inside circle crop)
    d.ellipse([36 * SS, 36 * SS, W - 36 * SS, W - 36 * SS], outline=GREEN, width=10 * SS)

    # Uncluttered hero mascot — big, centered, immediately readable at 32px
    draw_founder(d, W * 0.5, W * 0.54, 2.35 * SS)

    out = im.resize((800, 800), Image.Resampling.LANCZOS)
    out.save(H / "profile_800x800.png")

    # Circle crop preview
    prev = Image.new("RGB", (800, 800), (22, 22, 26))
    mask = Image.new("L", (800, 800), 0)
    ImageDraw.Draw(mask).ellipse([16, 16, 784, 784], fill=255)
    prev.paste(out, (0, 0), mask)
    ImageDraw.Draw(prev).ellipse([16, 16, 784, 784], outline=(100, 110, 125), width=3)
    prev.save(H / "profile_800x800_circle_preview.png")


def make_banner():
    W, H_ = 2560 * SS, 1440 * SS
    im = radial_bg(W, H_, W * 0.48, H_ * 0.5, W * 0.42)
    d = ImageDraw.Draw(im)

    # Subtle background rising bars across full width (uncluttered, low contrast)
    bar_heights = [160, 230, 310, 260, 410, 520, 640, 780, 920]
    for i, bh in enumerate(bar_heights):
        x0 = (120 + i * 265) * SS
        d.rounded_rectangle([x0, H_ - bh * SS, x0 + 150 * SS, H_ + 20 * SS], radius=18 * SS, fill=(24, 38, 64))

    # Subtle rising green trend line behind the safe zone
    pts = [(60 * SS, 1140 * SS), (520 * SS, 1020 * SS), (960 * SS, 940 * SS), (1240 * SS, 1010 * SS), (1860 * SS, 610 * SS), (2490 * SS, 300 * SS)]
    glow_layer = Image.new("RGBA", (W, H_), (0, 0, 0, 0))
    ImageDraw.Draw(glow_layer).line(pts, fill=GREEN_HI + (140,), width=14 * SS, joint="curve")
    glow_layer = glow_layer.filter(ImageFilter.GaussianBlur(16 * SS))
    im = Image.alpha_composite(im.convert("RGBA"), glow_layer).convert("RGB")
    d = ImageDraw.Draw(im)
    d.line(pts, fill=GREEN, width=6 * SS, joint="curve")

    # Mascot on the left inside the phone safe area (x=507..2053, y=508..931)
    # Clip mascot cleanly at the bottom of the safe band so it looks grounded
    draw_founder(d, 745 * SS, 748 * SS, 1.32 * SS)

    # Channel name + clean tagline pill on the right inside phone safe area
    tx = 1445 * SS
    f_title = ImageFont.truetype(ANTON, 148 * SS)
    outlined_text(d, (tx, 668 * SS), "BILLION COUNTER", f_title, WHITE, stroke_fill=INK, stroke_w=10 * SS)

    # Green pill tagline bar
    pill = [1005 * SS, 766 * SS, 1885 * SS, 848 * SS]
    d.rounded_rectangle(pill, radius=20 * SS, fill=GREEN, outline=INK, width=6 * SS)
    f_tag = ImageFont.truetype(ANTON, 46 * SS)
    d.text((tx, 808 * SS), "EVERY RISE. EVERY CRASH. EVERY DOLLAR.", font=f_tag, fill=INK, anchor="mm")

    out = im.resize((2560, 1440), Image.Resampling.LANCZOS)
    out.save(H / "banner_2560x1440.png")

    # Safe-area preview (phone 1546x423 centered)
    safe = out.copy()
    sd = ImageDraw.Draw(safe)
    sx0, sy0 = (2560 - 1546) // 2, (1440 - 423) // 2
    sd.rectangle([sx0, sy0, sx0 + 1546, sy0 + 423], outline=GOLD, width=5)
    f_s = ImageFont.truetype(ANTON, 30)
    sd.text((sx0 + 16, sy0 + 12), "PHONE SAFE AREA (1546 x 423)", font=f_s, fill=GOLD, anchor="la")
    safe.resize((1280, 720), Image.Resampling.LANCZOS).save(H / "banner_2560x1440_safe_preview.png")


if __name__ == "__main__":
    make_profile()
    make_banner()
    print("Wrote profile_800x800.png, banner_2560x1440.png, and previews in", H)
