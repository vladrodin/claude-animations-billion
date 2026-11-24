"""Export final Billion Counter E3 (Wall Street Editorial) YouTube branding assets (0 gems).

Outputs:
  - 2D/Billion Counter/channel/branding/profile_800x800.png
  - 2D/Billion Counter/channel/branding/profile_800x800_circle_preview.png
  - 2D/Billion Counter/channel/branding/banner_2560x1440.png
  - 2D/Billion Counter/channel/branding/banner_2560x1440_safe_preview.png
Run from repo root: .venv/bin/python 2D/Billion Counter/channel/branding/export_e3.py
"""
import asyncio
import pathlib
import sys

from PIL import Image, ImageDraw, ImageFont

H = pathlib.Path(__file__).resolve().parent
ROOT = H.parents[3]
sys.path.insert(0, str(ROOT / "_shared" / "toolkit"))
from tk import CHROME
from playwright.async_api import async_playwright

ANTON = str(ROOT / "_shared/toolkit/fonts/Anton-Regular.ttf")

MASCOT_SVG = r"""
<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
  <defs>
    {clip_def}
    <radialGradient id="bg_{id}" cx="50%" cy="40%" r="60%">
      <stop offset="0%" stop-color="#f7f2e6"/>
      <stop offset="100%" stop-color="#e6ddc7"/>
    </radialGradient>
  </defs>
  <g {clip_attr}>
    <rect width="400" height="400" fill="url(#bg_{id})"/>
    <circle cx="200" cy="185" r="130" fill="#1e8449" opacity="0.16"/>
    <!-- Shoulders / tailored dark suit -->
    <path d="M58 410 C64 316, 114 282, 200 282 C286 282, 336 316, 342 410 Z" fill="#1e293b" stroke="#1b1c26" stroke-width="8" stroke-linejoin="round"/>
    <path d="M250 288 C306 298, 336 332, 342 410 L292 410 C288 352, 272 314, 250 288 Z" fill="#141822" opacity="0.45"/>
    <!-- White shirt V -->
    <polygon points="154,284 246,284 200,378" fill="#f7f5ef" stroke="#1b1c26" stroke-width="6" stroke-linejoin="round"/>
    <!-- Suit lapels -->
    <polygon points="154,284 128,318 148,334 134,352 194,386 174,316" fill="#303f57" stroke="#1b1c26" stroke-width="6" stroke-linejoin="round"/>
    <polygon points="246,284 272,318 252,334 266,352 206,386 226,316" fill="#303f57" stroke="#1b1c26" stroke-width="6" stroke-linejoin="round"/>
    <!-- Ochre gold tie -->
    <polygon points="188,292 212,292 220,368 200,398 180,368" fill="#e09f3e" stroke="#1b1c26" stroke-width="6" stroke-linejoin="round"/>
    <rect x="186" y="284" width="28" height="22" rx="6" fill="#e09f3e" stroke="#1b1c26" stroke-width="6"/>
    <!-- Neck + chin shadow -->
    <rect x="174" y="236" width="52" height="54" rx="14" fill="#f5e6cf" stroke="#1b1c26" stroke-width="7"/>
    <path d="M174 248 Q200 272 226 248 L226 266 Q200 282 174 266 Z" fill="#e2cbb0"/>
    <!-- Ears -->
    <circle cx="116" cy="186" r="20" fill="#f5e6cf" stroke="#1b1c26" stroke-width="7"/>
    <path d="M111 180 Q119 186 113 194" fill="none" stroke="#cfb699" stroke-width="4" stroke-linecap="round"/>
    <circle cx="284" cy="186" r="20" fill="#e8d4b9" stroke="#1b1c26" stroke-width="7"/>
    <path d="M289 180 Q281 186 287 194" fill="none" stroke="#c8ad8d" stroke-width="4" stroke-linecap="round"/>
    <!-- Head -->
    <rect x="122" y="96" width="156" height="162" rx="74" fill="#f6efe0" stroke="#1b1c26" stroke-width="8"/>
    <path d="M250 118 C272 142, 276 196, 254 232 C240 250, 218 256, 200 256 C236 248, 254 216, 254 176 C254 148, 252 130, 250 118 Z" fill="#e6d6bc"/>
    <!-- Eyes & brows -->
    <ellipse cx="168" cy="178" rx="9" ry="11" fill="#1b1c26"/>
    <circle cx="165" cy="174" r="3" fill="#ffffff"/>
    <ellipse cx="232" cy="178" rx="9" ry="11" fill="#1b1c26"/>
    <circle cx="229" cy="174" r="3" fill="#ffffff"/>
    <path d="M150 156 Q168 148 184 155" fill="none" stroke="#1b1c26" stroke-width="6" stroke-linecap="round"/>
    <path d="M216 155 Q232 148 250 156" fill="none" stroke="#1b1c26" stroke-width="6" stroke-linecap="round"/>
    <!-- Smile -->
    <path d="M174 214 Q200 234 226 214" fill="none" stroke="#1b1c26" stroke-width="6.5" stroke-linecap="round"/>
    <!-- Smooth swept hair -->
    <path d="M116 172 C108 112, 146 68, 206 70 C258 72, 290 108, 284 170 C276 140, 258 124, 236 122 C202 120, 174 134, 144 136 C128 138, 120 154, 116 172 Z" fill="#1c202a" stroke="#1b1c26" stroke-width="8" stroke-linejoin="round"/>
    <path d="M158 98 C184 86, 224 88, 248 102" fill="none" stroke="#4a5368" stroke-width="7" stroke-linecap="round" opacity="0.55"/>
  </g>
  {ring}
</svg>
"""

AV_FULL = MASCOT_SVG.format(id="av", clip_def="", clip_attr="", ring="")
AV_CIRC = MASCOT_SVG.format(
    id="bn",
    clip_def='<clipPath id="cp_bn"><circle cx="200" cy="200" r="190"/></clipPath>',
    clip_attr='clip-path="url(#cp_bn)"',
    ring='<circle cx="200" cy="200" r="188" fill="none" stroke="#1b1c26" stroke-width="12"/>',
)

AV_HTML = f"""<!doctype html><html><head><meta charset="utf-8"><style>
*{{margin:0;padding:0}}body{{width:800px;height:800px;overflow:hidden;background:#e6ddc7}}
</style></head><body>{AV_FULL}</body></html>"""

BN_HTML = f"""<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{{font-family:Anton;src:url(../../../../_shared/toolkit/fonts/Anton-Regular.ttf)}}
*{{box-sizing:border-box;margin:0;padding:0}}
body{{width:2560px;height:1440px;overflow:hidden;position:relative;font-family:"Avenir Next","Helvetica Neue",sans-serif;background:#12161e}}
img.bg{{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}}
.dim{{position:absolute;inset:0;background:linear-gradient(180deg,rgba(18,22,30,.50),rgba(18,22,30,.34) 50%,rgba(18,22,30,.62))}}
.center{{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);display:flex;align-items:center;justify-content:center}}
.lockup{{display:flex;align-items:center;gap:52px;padding:42px 68px;border-radius:42px;width:1460px;height:356px;background:#f7f2e4;border:8px solid #1b1c26;box-shadow:16px 16px 0 #1b1c26}}
.mini-av{{width:254px;height:254px;flex-shrink:0}}
.copy{{flex:1;min-width:0}}
.eyebrow{{font-size:26px;font-weight:700;letter-spacing:7px;color:#1e8449;margin-bottom:6px;text-transform:uppercase}}
h1{{font-family:Anton;font-size:140px;line-height:.96;letter-spacing:3px;color:#1b1c26}}
.sub-row{{display:flex;align-items:center;gap:28px;margin-top:20px}}
.pill{{font-family:Anton;font-size:36px;letter-spacing:2px;padding:8px 26px;border-radius:14px;background:#1e8449;color:#ffffff;white-space:nowrap}}
.tag{{font-size:32px;font-weight:600;color:#3f4754;letter-spacing:.6px}}
</style></head><body>
  <img class="bg" src="../../vid1 (NVIDIA)/art/img/wall_street.jpg"/>
  <div class="dim"></div>
  <div class="center">
    <div class="lockup">
      <div class="mini-av">{AV_CIRC}</div>
      <div class="copy">
        <div class="eyebrow">Animated Company Histories</div>
        <h1>BILLION COUNTER</h1>
        <div class="sub-row"><span class="pill">$0 → $1T+</span><span class="tag">Every rise. Every crash. Every dollar.</span></div>
      </div>
    </div>
  </div>
</body></html>"""


async def main():
    av_html = H / "_e3_av.html"
    bn_html = H / "_e3_bn.html"
    av_html.write_text(AV_HTML)
    bn_html.write_text(BN_HTML)

    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME, args=["--allow-file-access-from-files"])

        pg1 = await b.new_page(viewport={"width": 800, "height": 800})
        await pg1.goto(av_html.resolve().as_uri())
        await pg1.screenshot(path=str(H / "profile_800x800.png"), type="png")
        await pg1.close()

        pg2 = await b.new_page(viewport={"width": 2560, "height": 1440})
        await pg2.goto(bn_html.resolve().as_uri())
        await pg2.evaluate('document.fonts.load("140px Anton")')
        await pg2.screenshot(path=str(H / "banner_2560x1440.png"), type="png")
        await pg2.close()
        await b.close()

    av_html.unlink()
    bn_html.unlink()

    # Circle preview for profile
    av = Image.open(H / "profile_800x800.png").convert("RGB")
    prev = Image.new("RGB", (800, 800), (22, 22, 26))
    mask = Image.new("L", (800, 800), 0)
    ImageDraw.Draw(mask).ellipse([16, 16, 784, 784], fill=255)
    prev.paste(av, (0, 0), mask)
    ImageDraw.Draw(prev).ellipse([16, 16, 784, 784], outline=(27, 28, 38), width=10)
    prev.save(H / "profile_800x800_circle_preview.png")

    # Mobile safe-area preview for banner (1546x423 centered)
    bn = Image.open(H / "banner_2560x1440.png").convert("RGB")
    safe = bn.copy()
    sd = ImageDraw.Draw(safe)
    sx0, sy0 = (2560 - 1546) // 2, (1440 - 423) // 2
    sd.rectangle([sx0, sy0, sx0 + 1546, sy0 + 423], outline=(255, 216, 74), width=5)
    sd.text((sx0 + 16, sy0 + 12), "PHONE SAFE AREA (1546 x 423)", font=ImageFont.truetype(ANTON, 30), fill=(255, 216, 74), anchor="la")
    safe.resize((1280, 720), Image.Resampling.LANCZOS).save(H / "banner_2560x1440_safe_preview.png")
    print("Exported E3 profile_800x800.png, banner_2560x1440.png, and previews.")


if __name__ == "__main__":
    asyncio.run(main())
