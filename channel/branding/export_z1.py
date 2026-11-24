#!/usr/bin/env python3
"""Export final Z1 Billion Counter branding (800x800 avatar + 2560x1440 banner + previews)."""
from pathlib import Path
import shutil
from PIL import Image, ImageDraw
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent
UPLOAD_DIR = ROOT.parent / "upload" / "1_channel"

PROFILE_HTML = """<!doctype html><html><head><meta charset="utf-8"><style>
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:800px;height:800px;overflow:hidden;background:#4d6b73}
</style></head><body>
<svg viewBox="0 0 400 400" width="800" height="800" xmlns="http://www.w3.org/2000/svg">
  <rect width="400" height="400" fill="#4d6b73"/>
  <!-- Left raised arm holding prop -->
  <path d="M138 286 Q88 342 74 252" fill="none" stroke="#141518" stroke-width="46" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M138 286 Q88 342 74 252" fill="none" stroke="#363b45" stroke-width="30" stroke-linecap="round" stroke-linejoin="round"/>
  <!-- Right arm casually on hip -->
  <path d="M276 284 Q332 344 294 405" fill="none" stroke="#141518" stroke-width="46" stroke-linecap="round"/>
  <path d="M276 284 Q332 344 294 405" fill="none" stroke="#363b45" stroke-width="30" stroke-linecap="round"/>
  <!-- Suit torso -->
  <path d="M126 410 L140 282 C144 268, 168 264, 210 264 C252 264, 276 268, 280 282 L294 410 Z" fill="#363b45" stroke="#141518" stroke-width="9" stroke-linejoin="round"/>
  <polygon points="168,266 252,266 210,362" fill="#f7f5f0" stroke="#141518" stroke-width="7" stroke-linejoin="round"/>
  <polygon points="168,266 144,306 166,322 152,340 202,374 186,304" fill="#363b45" stroke="#141518" stroke-width="7" stroke-linejoin="round"/>
  <polygon points="252,266 276,306 254,322 268,340 218,374 234,304" fill="#363b45" stroke="#141518" stroke-width="7" stroke-linejoin="round"/>
  <polygon points="198,274 222,274 228,348 210,378 192,348" fill="#e0a938" stroke="#141518" stroke-width="7" stroke-linejoin="round"/>
  <rect x="195" y="266" width="30" height="22" rx="6" fill="#e0a938" stroke="#141518" stroke-width="7"/>
  <!-- Mitten hand -->
  <ellipse cx="74" cy="244" rx="26" ry="22" fill="#1d2026" stroke="#141518" stroke-width="7"/>
  <!-- Mini rising chart tile -->
  <rect x="44" y="176" width="66" height="54" rx="12" fill="#1a1d24" stroke="#141518" stroke-width="6"/>
  <polyline points="54,218 70,204 80,210 99,188" fill="none" stroke="#a6e35a" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="99" cy="188" r="5" fill="#ffd84a"/>
  <defs>
    <clipPath id="headClip">
      <circle cx="212" cy="176" r="98"/>
    </clipPath>
  </defs>
  <!-- Round white head with clean inner shadow crescent -->
  <circle cx="212" cy="176" r="102" fill="#faf9f5"/>
  <path d="M276 92 A102 102 0 0 1 252 272 A92 92 0 0 0 276 92 Z" fill="#e5e2d9" clip-path="url(#headClip)"/>
  <circle cx="212" cy="176" r="102" fill="none" stroke="#141518" stroke-width="9"/>
  <!-- Eyes & raised cheeky eyebrow -->
  <circle cx="176" cy="176" r="11" fill="#141518"/>
  <path d="M154 162 L194 162" stroke="#141518" stroke-width="8" stroke-linecap="round"/>
  <circle cx="250" cy="174" r="11" fill="#141518"/>
  <path d="M232 146 Q252 134 270 148" fill="none" stroke="#141518" stroke-width="7" stroke-linecap="round"/>
  <!-- Cheeky smirk -->
  <path d="M198 214 Q226 220 242 202" fill="none" stroke="#141518" stroke-width="7.5" stroke-linecap="round"/>
  <path d="M236 196 Q246 202 246 210" fill="none" stroke="#141518" stroke-width="6" stroke-linecap="round"/>
</svg>
</body></html>"""

BANNER_HTML = """<!doctype html><html><head><meta charset="utf-8"><style>
*{box-sizing:border-box;margin:0;padding:0}
html,body{
  width:2560px;height:1440px;overflow:hidden;
  background:#f2efe9;
  font-family:"Avenir Next","Helvetica Neue",sans-serif;
  display:flex;flex-direction:column;align-items:center;justify-content:center;
}
.w{
  font-size:128px;
  font-weight:800;
  color:#111216;
  letter-spacing:-6px;
  line-height:1;
}
.w b{color:#1e8449;font-weight:800}
.s{
  font-size:24px;
  font-weight:600;
  color:#6e7580;
  letter-spacing:4.5px;
  margin-top:18px;
  text-transform:uppercase;
}
</style></head><body>
  <div class="w">billion counter<b>.</b></div>
  <div class="s">$0 → $trillions</div>
</body></html>"""


def make_circle_preview(src_path: Path, dst_path: Path) -> None:
    im = Image.open(src_path).convert("RGBA")
    # Dark preview canvas showing large circle + YouTube small sizes
    canvas = Image.new("RGBA", (1040, 560), (15, 17, 22, 255))
    # Large 440x440 circle
    big = im.resize((440, 440), Image.LANCZOS)
    mask = Image.new("L", (440, 440), 0)
    ImageDraw.Draw(mask).ellipse((0, 0, 439, 439), fill=255)
    canvas.paste(big, (60, 60), mask)

    # Medium 160x160 (channel page) & small 68x68 (feed) & tiny 40x40 (comment)
    for size, (x, y) in [(160, (580, 120)), (88, (580, 320)), (44, (700, 342))]:
        r = im.resize((size, size), Image.LANCZOS)
        m = Image.new("L", (size, size), 0)
        ImageDraw.Draw(m).ellipse((0, 0, size - 1, size - 1), fill=255)
        canvas.paste(r, (x, y), m)

    # Light-mode strip on the right to check contrast on YouTube light theme
    light = Image.new("RGBA", (220, 440), (255, 255, 255, 255))
    canvas.paste(light, (780, 60))
    for size, (x, y) in [(120, (830, 120)), (56, (862, 290)), (36, (872, 380))]:
        r = im.resize((size, size), Image.LANCZOS)
        m = Image.new("L", (size, size), 0)
        ImageDraw.Draw(m).ellipse((0, 0, size - 1, size - 1), fill=255)
        canvas.paste(r, (x, y), m)

    canvas.convert("RGB").save(dst_path)


def make_safe_preview(src_path: Path, dst_path: Path) -> None:
    im = Image.open(src_path).convert("RGBA")
    # Downscale to 1280x720 for crisp inspection
    w, h = 1280, 720
    im = im.resize((w, h), Image.LANCZOS)
    ov = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(ov)

    # Desktop strip: 2560x423 -> 1280x211.5 (y: 254..466)
    y0, y1 = int((1440 - 423) / 4), int((1440 + 423) / 4)
    # Dim TV-only top & bottom
    d.rectangle((0, 0, w, y0), fill=(0, 0, 0, 45))
    d.rectangle((0, y1, w, h), fill=(0, 0, 0, 45))

    # Tablet: 1855x423 -> x: 176..1104
    tx0, tx1 = int((2560 - 1855) / 4), int((2560 + 1855) / 4)
    d.rectangle((tx0, y0, tx1, y1), outline=(52, 152, 219, 200), width=2)

    # Mobile / All devices safe area: 1546x423 -> x: 253..1027
    mx0, mx1 = int((2560 - 1546) / 4), int((2560 + 1546) / 4)
    d.rectangle((mx0, y0, mx1, y1), outline=(30, 132, 73, 240), width=3)

    # Desktop full width outline
    d.rectangle((1, y0, w - 2, y1), outline=(230, 126, 34, 200), width=2)

    out = Image.alpha_composite(im, ov).convert("RGB")
    out.save(dst_path)


def main() -> None:
    prof_path = ROOT / "profile_800x800.png"
    ban_path = ROOT / "banner_2560x1440.png"

    with sync_playwright() as p:
        browser = p.chromium.launch(channel="chrome")
        # 1. Profile 800x800
        page = browser.new_page(viewport={"width": 800, "height": 800}, device_scale_factor=1)
        page.set_content(PROFILE_HTML)
        page.screenshot(path=str(prof_path), type="png")
        page.close()

        # 2. Banner 2560x1440
        page = browser.new_page(viewport={"width": 2560, "height": 1440}, device_scale_factor=1)
        page.set_content(BANNER_HTML)
        page.screenshot(path=str(ban_path), type="png")
        page.close()
        browser.close()

    make_circle_preview(prof_path, ROOT / "profile_800x800_circle_preview.png")
    make_safe_preview(ban_path, ROOT / "banner_2560x1440_safe_preview.png")

    UPLOAD_DIR.mkdir(parents=True, exist_ok=True)
    shutil.copy2(prof_path, UPLOAD_DIR / "profile_800x800.png")
    shutil.copy2(ban_path, UPLOAD_DIR / "banner_2560x1440.png")

    print("Exported:")
    for p_out in [
        prof_path,
        ROOT / "profile_800x800_circle_preview.png",
        ban_path,
        ROOT / "banner_2560x1440_safe_preview.png",
        UPLOAD_DIR / "profile_800x800.png",
        UPLOAD_DIR / "banner_2560x1440.png",
    ]:
        im = Image.open(p_out)
        print(f"  {p_out.relative_to(ROOT.parent)}  {im.size[0]}x{im.size[1]}  {p_out.stat().st_size:,} bytes")


if __name__ == "__main__":
    main()
