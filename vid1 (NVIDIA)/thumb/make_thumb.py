"""Generate the NVIDIA YouTube thumbnail (1280x720) + 336x189 phone-feed preview (0 gems).

Format: 2D/Billion Counter/FORMAT.md Direction B (then -> now split):
  - Left: 1993 young Jensen (black hair, 1993 shirt) in the Denny's booth (st_flat.jpg)
  - Right: 2026 Jensen (swept grey hair, black leather jacket, no glasses) on dark NVIDIA-green arena + rising/crashing curve
  - Bottom yellow bar: "$0 → $5.76 TRILLION" in Anton; faces stay 100% clear of text.
Run from repo root: .venv/bin/python 2D/Billion Counter/vid1 (NVIDIA)/thumb/make_thumb.py
"""
import asyncio
import pathlib
import sys

from PIL import Image

H = pathlib.Path(__file__).resolve().parent
ROOT = H.parents[3]
sys.path.insert(0, str(ROOT / "_shared" / "toolkit"))
from tk import CHROME
from playwright.async_api import async_playwright

# Upgraded flat-vector Jensen SVG (same visual family as E3 mascot & fig.js)
def jensen_svg(young=True):
    hair = "#1a1d24" if young else "#a8aeb6"
    hair_hi = "#434b5c" if young else "#dde2e8"
    if young:
        # 1993 casual blue-slate shirt + white undershirt
        body = """
        <path d="M52 430 C58 322, 110 286, 200 286 C290 286, 342 322, 348 430 Z" fill="#34495e" stroke="#1b1c26" stroke-width="9" stroke-linejoin="round"/>
        <path d="M254 292 C310 302, 342 338, 348 430 L294 430 C290 364, 274 322, 254 292 Z" fill="#233242" opacity="0.55"/>
        <polygon points="154,288 246,288 200,366" fill="#f3f5f8" stroke="#1b1c26" stroke-width="7" stroke-linejoin="round"/>
        <polygon points="154,288 128,318 166,342 184,316" fill="#46607a" stroke="#1b1c26" stroke-width="6" stroke-linejoin="round"/>
        <polygon points="246,288 272,318 234,342 216,316" fill="#46607a" stroke="#1b1c26" stroke-width="6" stroke-linejoin="round"/>
        """
        mouth = '<ellipse cx="200" cy="222" rx="14" ry="16" fill="#5a2626" stroke="#1b1c26" stroke-width="6"/>'
        brows = """
        <path d="M148 152 Q168 142 186 151" fill="none" stroke="#1b1c26" stroke-width="7" stroke-linecap="round"/>
        <path d="M214 151 Q232 142 252 152" fill="none" stroke="#1b1c26" stroke-width="7" stroke-linecap="round"/>
        """
    else:
        # 2026 signature black leather jacket with silver zip & stand collar
        body = """
        <path d="M46 430 C54 316, 108 282, 200 282 C292 282, 346 316, 354 430 Z" fill="#1b1e24" stroke="#0d0f14" stroke-width="9" stroke-linejoin="round"/>
        <!-- leather highlight on left shoulder -->
        <path d="M86 306 C110 292, 136 288, 152 292 C122 308, 100 340, 88 394 L66 394 C70 348, 76 322, 86 306 Z" fill="#3a404c" opacity="0.65"/>
        <!-- black crew neck tee underneath -->
        <polygon points="164,284 236,284 200,348" fill="#121418" stroke="#0d0f14" stroke-width="6" stroke-linejoin="round"/>
        <!-- leather jacket collar & zipper -->
        <polygon points="160,282 126,312 156,340 184,322" fill="#2c313b" stroke="#0d0f14" stroke-width="6" stroke-linejoin="round"/>
        <polygon points="240,282 274,312 244,340 216,322" fill="#2c313b" stroke="#0d0f14" stroke-width="6" stroke-linejoin="round"/>
        <line x1="200" y1="348" x2="200" y2="430" stroke="#7f8896" stroke-width="5" stroke-dasharray="6 5"/>
        """
        mouth = '<path d="M174 218 Q200 236 226 216" fill="none" stroke="#1b1c26" stroke-width="7" stroke-linecap="round"/>'
        brows = """
        <path d="M148 158 Q168 150 186 156" fill="none" stroke="#4a505c" stroke-width="7" stroke-linecap="round"/>
        <path d="M214 156 Q232 150 252 158" fill="none" stroke="#4a505c" stroke-width="7" stroke-linecap="round"/>
        """

    return f"""
    <svg viewBox="0 0 400 420" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
      {body}
      <!-- Neck + shadow -->
      <rect x="174" y="238" width="52" height="54" rx="14" fill="#f5e6cf" stroke="#1b1c26" stroke-width="7"/>
      <path d="M174 250 Q200 274 226 250 L226 268 Q200 284 174 268 Z" fill="#e2cbb0"/>
      <!-- Ears -->
      <circle cx="114" cy="188" r="21" fill="#f5e6cf" stroke="#1b1c26" stroke-width="7"/>
      <circle cx="286" cy="188" r="21" fill="#e8d4b9" stroke="#1b1c26" stroke-width="7"/>
      <!-- Head -->
      <rect x="120" y="96" width="160" height="164" rx="76" fill="#f6efe0" stroke="#1b1c26" stroke-width="8.5"/>
      <path d="M252 118 C274 144, 278 198, 256 234 C242 252, 220 258, 200 258 C238 250, 256 218, 256 178 C256 150, 254 130, 252 118 Z" fill="#e6d6bc"/>
      <!-- Eyes -->
      <ellipse cx="166" cy="180" rx="9.5" ry="12" fill="#1b1c26"/>
      <circle cx="163" cy="175" r="3.2" fill="#ffffff"/>
      <ellipse cx="234" cy="180" rx="9.5" ry="12" fill="#1b1c26"/>
      <circle cx="231" cy="175" r="3.2" fill="#ffffff"/>
      {brows}
      {mouth}
      <!-- Smooth swept hair -->
      <path d="M114 174 C106 110, 146 66, 206 68 C260 70, 292 108, 286 172 C278 140, 260 124, 236 122 C202 120, 174 134, 144 136 C126 138, 118 154, 114 174 Z" fill="{hair}" stroke="#1b1c26" stroke-width="8.5" stroke-linejoin="round"/>
      <path d="M156 98 C184 85, 226 87, 250 102" fill="none" stroke="{hair_hi}" stroke-width="8" stroke-linecap="round" opacity="0.65"/>
    </svg>
    """


HTML = f"""<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{{font-family:Anton;src:url(../../../../_shared/toolkit/fonts/Anton-Regular.ttf)}}
*{{box-sizing:border-box;margin:0;padding:0}}
body{{width:1280px;height:720px;overflow:hidden;position:relative;background:#0a0e14;font-family:Anton,sans-serif}}

/* Split halves */
.left{{position:absolute;inset:0;clip-path:polygon(0 0,52% 0,46% 100%,0 100%)}}
.right{{position:absolute;inset:0;clip-path:polygon(52% 0,100% 0,100% 100%,46% 100%)}}
.left img{{width:62%;height:100%;object-fit:cover;object-position:42% 45%;filter:brightness(.92) saturate(1.06)}}
.right-bg{{position:absolute;inset:0;background:radial-gradient(circle at 78% 36%,#1f3d12 0%,#0b140d 55%,#06090c 100%)}}
.right-grid{{position:absolute;inset:0;background-image:linear-gradient(rgba(118,185,0,.08) 1px,transparent 1px),linear-gradient(90deg,rgba(118,185,0,.08) 1px,transparent 1px);background-size:48px 48px}}

/* Chart behind characters, diagonal split in front */
.chart-svg{{position:absolute;inset:0;width:100%;height:100%;z-index:2;pointer-events:none}}
.div-svg{{position:absolute;inset:0;width:100%;height:100%;z-index:6;pointer-events:none}}

/* Characters */
.char-l{{position:absolute;left:72px;bottom:86px;width:430px;height:450px;z-index:4;filter:drop-shadow(0 12px 24px rgba(0,0,0,.55))}}
.char-r{{position:absolute;right:86px;bottom:86px;width:440px;height:460px;z-index:4;filter:drop-shadow(0 14px 28px rgba(0,0,0,.7))}}

/* Year badges */
.yr{{position:absolute;top:24px;font-size:88px;color:#ffffff;letter-spacing:2px;line-height:1;z-index:8;
  -webkit-text-stroke:5px #11131a;paint-order:stroke fill;text-shadow:0 6px 18px rgba(0,0,0,.65)}}
.yr-l{{left:34px}}
.yr-r{{right:36px;color:#a6e35a}}

/* Bottom yellow bar */
.bar-wrap{{position:absolute;left:0;right:0;bottom:22px;display:flex;justify-content:center;z-index:10}}
.bar{{background:#ffd84a;border:7px solid #11131a;border-radius:20px;padding:8px 42px;
  font-size:82px;color:#11131a;letter-spacing:1.5px;line-height:1.05;
  box-shadow:0 10px 28px rgba(0,0,0,.65);display:flex;align-items:center;gap:18px}}
.bar .arr{{color:#1e8449;font-size:78px}}
</style></head><body>

<div class="left">
  <img src="../../_archive/denny-test/art/img/st_flat.jpg"/>
</div>

<div class="right">
  <div class="right-bg"></div>
  <div class="right-grid"></div>
</div>

<!-- Rising green chart line + dramatic red crash tick BEHIND right Jensen -->
<svg class="chart-svg" viewBox="0 0 1280 720" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <filter id="glow"><feGaussianBlur stdDeviation="8" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  </defs>
  <polyline points="620,620 790,540 930,430 1125,135" fill="none" stroke="#8ce024" stroke-width="18" stroke-linecap="round" stroke-linejoin="round" filter="url(#glow)"/>
  <polyline points="1125,135 1235,285" fill="none" stroke="#ff4757" stroke-width="16" stroke-linecap="round" filter="url(#glow)"/>
  <circle cx="1125" cy="135" r="14" fill="#ffd84a" stroke="#11131a" stroke-width="5"/>
</svg>

<!-- Crisp white diagonal split -->
<svg class="div-svg" viewBox="0 0 1280 720" xmlns="http://www.w3.org/2000/svg">
  <line x1="666" y1="-10" x2="588" y2="730" stroke="#11131a" stroke-width="34"/>
  <line x1="666" y1="-10" x2="588" y2="730" stroke="#ffffff" stroke-width="18"/>
</svg>

<div class="char-l">{jensen_svg(young=True)}</div>
<div class="char-r">{jensen_svg(young=False)}</div>

<div class="yr yr-l">1993</div>
<div class="yr yr-r">2026</div>

<div class="bar-wrap">
  <div class="bar"><span>$0</span><span class="arr">→</span><span>$5.76 TRILLION</span></div>
</div>

</body></html>"""


async def main():
    tmp = H / "_thumb.html"
    tmp.write_text(HTML)
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME, args=["--allow-file-access-from-files"])
        pg = await b.new_page(viewport={"width": 1280, "height": 720})
        await pg.goto(tmp.resolve().as_uri())
        await pg.evaluate('document.fonts.load("88px Anton")')
        await pg.screenshot(path=str(H / "nvidia_thumbnail.png"), type="png")
        await b.close()
    tmp.unlink()
    im = Image.open(H / "nvidia_thumbnail.png")
    im.resize((336, 189), Image.Resampling.LANCZOS).save(H / "thumb_phone_336x189.png")
    print("Wrote", H / "nvidia_thumbnail.png", "and thumb_phone_336x189.png")


if __name__ == "__main__":
    asyncio.run(main())
