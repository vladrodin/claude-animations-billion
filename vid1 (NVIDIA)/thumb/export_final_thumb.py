"""Export final minimalist high-contrast NVIDIA thumbnail (C1 Editorial Ink on 1993|2026 split, 0 gems).

Outputs:
  - 2D/Billion Counter/vid1 (NVIDIA)/thumb/nvidia_thumbnail.png (1280x720)
  - 2D/Billion Counter/vid1 (NVIDIA)/thumb/thumb_phone_336x189.png (phone-feed check)
  - 2D/Billion Counter/channel/upload/2_nvidia/nvidia_thumbnail.png
Run from repo root: .venv/bin/python 2D/Billion Counter/vid1 (NVIDIA)/thumb/export_final_thumb.py
"""
import asyncio
import pathlib
import shutil
import sys

from PIL import Image

H = pathlib.Path(__file__).resolve().parent
ROOT = H.parents[3]
sys.path.insert(0, str(ROOT / "_shared" / "toolkit"))
from tk import CHROME
from playwright.async_api import async_playwright


def jensen_c1(young=True):
    hair = "#12151c" if young else "#dde3ec"
    hi = "#3b4354" if young else "#ffffff"
    suit = "#2d4862" if young else "#141820"
    lapel = "#426382" if young else "#2b3240"
    shirt = "#ffffff" if young else "#090b10"
    rim = "rgba(255,216,74,0.55)" if young else "rgba(166,227,90,0.65)"
    mouth = (
        '<ellipse cx="130" cy="166" rx="9.5" ry="12" fill="#5a2020" stroke="#101218" stroke-width="4.5"/>'
        if young
        else '<path d="M108 164 Q130 177 152 162" fill="none" stroke="#101218" stroke-width="5.5" stroke-linecap="round"/>'
    )
    brows = (
        '<path d="M88 102 Q105 94 120 101" fill="none" stroke="#101218" stroke-width="5.5" stroke-linecap="round"/>'
        '<path d="M140 101 Q155 94 172 102" fill="none" stroke="#101218" stroke-width="5.5" stroke-linecap="round"/>'
        if young
        else '<path d="M88 106 Q105 99 120 105" fill="none" stroke="#4f5868" stroke-width="5.5" stroke-linecap="round"/>'
        '<path d="M140 105 Q155 99 172 106" fill="none" stroke="#4f5868" stroke-width="5.5" stroke-linecap="round"/>'
    )
    return f"""<svg viewBox="0 0 260 280" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <!-- Subtle rim glow behind shoulders so dark jacket separates cleanly from dark backdrop -->
      <path d="M16 286 C24 210, 65 188, 130 188 C195 188, 236 210, 244 286 Z" fill="none" stroke="{rim}" stroke-width="10"/>
      <!-- Jacket / Shirt -->
      <path d="M18 286 C26 212, 66 190, 130 190 C194 190, 234 212, 242 286 Z" fill="{suit}" stroke="#0e1016" stroke-width="6.5"/>
      <polygon points="98,192 162,192 130,248" fill="{shirt}" stroke="#0e1016" stroke-width="5"/>
      <path d="M96 190 L70 220 L94 242 L118 226" fill="{lapel}" stroke="#0e1016" stroke-width="5" stroke-linejoin="round"/>
      <path d="M164 190 L190 220 L166 242 L142 226" fill="{lapel}" stroke="#0e1016" stroke-width="5" stroke-linejoin="round"/>
      <!-- Neck -->
      <rect x="106" y="158" width="48" height="38" rx="10" fill="#f7e8d2" stroke="#0e1016" stroke-width="5.5"/>
      <path d="M106 168 Q130 186 154 168 L154 180 Q130 196 106 180 Z" fill="#dfc7a6"/>
      <!-- Ears -->
      <path d="M70 116 C55 116, 55 142, 72 144" fill="#fff7e8" stroke="#0e1016" stroke-width="5.5"/>
      <path d="M190 116 C205 116, 205 142, 188 144" fill="#e4cda9" stroke="#0e1016" stroke-width="5.5"/>
      <!-- Clean sculpted editorial head (bright ivory for maximum contrast) -->
      <path d="M72 90 C72 46, 188 46, 188 90 L186 136 C184 168, 160 188, 130 188 C100 188, 76 168, 74 136 Z" fill="#fff7e8" stroke="#0e1016" stroke-width="6"/>
      <path d="M164 70 C184 90, 186 142, 168 170 C156 182, 142 186, 130 186 C156 178, 170 152, 170 116 Z" fill="#e2caa6"/>
      {brows}
      <circle cx="105" cy="120" r="6.5" fill="#0e1016"/><circle cx="155" cy="120" r="6.5" fill="#0e1016"/>
      <path d="M130 118 L128 139 L135 141" fill="none" stroke="#0e1016" stroke-width="3.8" stroke-linecap="round"/>
      {mouth}
      <!-- Swept flat-vector hair -->
      <path d="M68 110 C60 56, 94 26, 144 30 C180 33, 198 62, 190 108 C180 80, 162 66, 136 68 C108 70, 88 84, 68 110 Z" fill="{hair}" stroke="#0e1016" stroke-width="6" stroke-linejoin="round"/>
      <path d="M100 52 C126 42, 158 44, 176 58" fill="none" stroke="{hi}" stroke-width="5.5" stroke-linecap="round"/>
    </svg>"""


HTML = f"""<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{{font-family:Anton;src:url(../../../../_shared/toolkit/fonts/Anton-Regular.ttf)}}
*{{box-sizing:border-box;margin:0;padding:0}}
body{{width:1280px;height:720px;overflow:hidden;position:relative;background:#050709;font-family:Anton,sans-serif}}

/* Simplified, higher-contrast split backdrops */
.bg-l{{position:absolute;inset:0;clip-path:polygon(0 0,52% 0,46% 100%,0 100%)}}
.bg-l img{{width:64%;height:100%;object-fit:cover;object-position:40% 45%;filter:brightness(.44) contrast(1.18) saturate(.82) blur(2.5px);transform:scale(1.03)}}
.bg-r{{position:absolute;inset:0;clip-path:polygon(52% 0,100% 0,100% 100%,46% 100%);background:radial-gradient(circle at 76% 38%,#18350e 0%,#081109 55%,#040608 100%)}}

/* Clean glowing rising + crashing line behind 2026 Jensen */
.chart{{position:absolute;inset:0;width:100%;height:100%;z-index:2;pointer-events:none}}
/* Characters */
.ch{{position:absolute;bottom:84px;width:486px;height:520px;z-index:4;filter:drop-shadow(0 16px 32px rgba(0,0,0,.78))}}
.ch-l{{left:66px}}
.ch-r{{right:74px}}

/* Crisp diagonal split divider */
.div{{position:absolute;inset:0;width:100%;height:100%;z-index:6;pointer-events:none}}

/* High-contrast year badges */
.yr{{position:absolute;top:24px;font-size:94px;letter-spacing:2px;line-height:1;z-index:8;-webkit-text-stroke:6px #0a0c12;paint-order:stroke fill;text-shadow:0 6px 18px rgba(0,0,0,.7)}}
.yr-l{{left:34px;color:#ffffff}}
.yr-r{{right:36px;color:#b5f23a}}

/* Punchy yellow bottom bar */
.bar-wrap{{position:absolute;left:0;right:0;bottom:22px;display:flex;justify-content:center;z-index:10}}
.bar{{background:#ffd84a;border:8px solid #0a0c12;border-radius:20px;padding:7px 44px;font-size:84px;color:#0a0c12;letter-spacing:1.5px;line-height:1.04;box-shadow:0 12px 30px rgba(0,0,0,.8);display:flex;align-items:center;gap:18px}}
.bar .arr{{color:#16803c;font-size:78px}}
</style></head><body>

<div class="bg-l"><img src="../../_archive/denny-test/art/img/st_flat.jpg"/></div>
<div class="bg-r"></div>

<svg class="chart" viewBox="0 0 1280 720" xmlns="http://www.w3.org/2000/svg">
  <defs><filter id="gl"><feGaussianBlur stdDeviation="8" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
  <polyline points="600,650 810,560 960,420 1136,136" fill="none" stroke="#96eb24" stroke-width="18" stroke-linecap="round" stroke-linejoin="round" filter="url(#gl)"/>
  <polyline points="1136,136 1244,296" fill="none" stroke="#ff3b5c" stroke-width="16" stroke-linecap="round" filter="url(#gl)"/>
  <circle cx="1136" cy="136" r="14" fill="#ffd84a" stroke="#0a0c12" stroke-width="5"/>
</svg>

<div class="ch ch-l">{jensen_c1(True)}</div>
<div class="ch ch-r">{jensen_c1(False)}</div>

<svg class="div" viewBox="0 0 1280 720" xmlns="http://www.w3.org/2000/svg">
  <line x1="668" y1="-10" x2="588" y2="730" stroke="#0a0c12" stroke-width="34"/>
  <line x1="668" y1="-10" x2="588" y2="730" stroke="#ffffff" stroke-width="18"/>
</svg>

<div class="yr yr-l">1993</div>
<div class="yr yr-r">2026</div>
<div class="bar-wrap"><div class="bar"><span>$0</span><span class="arr">→</span><span>$5.76 TRILLION</span></div></div>

</body></html>"""


async def main():
    tmp = H / "_final_thumb.html"
    tmp.write_text(HTML)
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME, args=["--allow-file-access-from-files"])
        pg = await b.new_page(viewport={"width": 1280, "height": 720})
        await pg.goto(tmp.resolve().as_uri())
        await pg.evaluate('document.fonts.load("94px Anton")')
        out = H / "nvidia_thumbnail.png"
        await pg.screenshot(path=str(out), type="png")
        await b.close()
    tmp.unlink()

    Image.open(out).resize((336, 189), Image.Resampling.LANCZOS).save(H / "thumb_phone_336x189.png")
    upload_dst = ROOT / "2D/Billion Counter/channel/upload/2_nvidia/nvidia_thumbnail.png"
    shutil.copy2(out, upload_dst)
    print("Exported:", out, "and copied to:", upload_dst)


if __name__ == "__main__":
    asyncio.run(main())
