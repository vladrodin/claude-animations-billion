"""Render 4 minimalist character art styles inside the 1993 | 2026 split thumbnail layout (0 gems)."""
import asyncio
import pathlib
import sys

H = pathlib.Path(__file__).resolve().parent
ROOT = H.parents[3]
sys.path.insert(0, str(ROOT / "_shared" / "toolkit"))
from tk import CHROME
from playwright.async_api import async_playwright


def split_shell(label, sub, left_svg, right_svg):
    return f"""
    <div class="card">
      <div class="hdr"><h2>{label}</h2><span>{sub}</span></div>
      <div class="th">
        <div class="bg-l"><img src="../../_archive/denny-test/art/img/st_flat.jpg"/></div>
        <div class="bg-r"></div>
        <svg class="chart" viewBox="0 0 640 360">
          <defs><filter id="gl"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
          <polyline points="300,325 405,280 480,210 568,68" fill="none" stroke="#8ce024" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" filter="url(#gl)"/>
          <polyline points="568,68 622,148" fill="none" stroke="#ff3b5c" stroke-width="8" stroke-linecap="round" filter="url(#gl)"/>
          <circle cx="568" cy="68" r="7" fill="#ffd84a" stroke="#0c0e14" stroke-width="3"/>
        </svg>
        <div class="ch ch-l">{left_svg}</div>
        <div class="ch ch-r">{right_svg}</div>
        <svg class="div" viewBox="0 0 640 360">
          <line x1="334" y1="-6" x2="294" y2="366" stroke="#0c0e14" stroke-width="18"/>
          <line x1="334" y1="-6" x2="294" y2="366" stroke="#ffffff" stroke-width="9"/>
        </svg>
        <div class="yr yr-l">1993</div>
        <div class="yr yr-r">2026</div>
        <div class="bar-wrap"><div class="bar"><span>$0</span><span class="arr">→</span><span>$5.76 TRILLION</span></div></div>
      </div>
    </div>
    """


def c1(young=True):
    hair = "#171a22" if young else "#c2c9d4"
    hi = "#3b4354" if young else "#ffffff"
    suit = "#2c4257" if young else "#14171e"
    lapel = "#3e5872" if young else "#262b36"
    shirt = "#f4f2ec" if young else "#0d0f14"
    mouth = '<ellipse cx="130" cy="172" rx="9" ry="11" fill="#5a2626" stroke="#14161d" stroke-width="4"/>' if young else '<path d="M108 168 Q130 180 152 166" fill="none" stroke="#14161d" stroke-width="5" stroke-linecap="round"/>'
    return f"""<svg viewBox="0 0 260 280" width="100%" height="100%">
      <path d="M18 286 C26 212, 66 190, 130 190 C194 190, 234 212, 242 286 Z" fill="{suit}" stroke="#14161d" stroke-width="6"/>
      <polygon points="98,192 162,192 130,248" fill="{shirt}" stroke="#14161d" stroke-width="4.5"/>
      <path d="M96 190 L70 220 L94 242 L118 226" fill="{lapel}" stroke="#14161d" stroke-width="4.5" stroke-linejoin="round"/>
      <path d="M164 190 L190 220 L166 242 L142 226" fill="{lapel}" stroke="#14161d" stroke-width="4.5" stroke-linejoin="round"/>
      <rect x="106" y="158" width="48" height="38" rx="10" fill="#f3e1c6" stroke="#14161d" stroke-width="5"/>
      <path d="M70 116 C56 116, 56 142, 72 144" fill="#f3e1c6" stroke="#14161d" stroke-width="5"/>
      <path d="M190 116 C204 116, 204 142, 188 144" fill="#e2cba8" stroke="#14161d" stroke-width="5"/>
      <path d="M72 90 C72 46, 188 46, 188 90 L186 136 C184 168, 160 188, 130 188 C100 188, 76 168, 74 136 Z" fill="#faf0df" stroke="#14161d" stroke-width="5.5"/>
      <path d="M164 70 C184 90, 186 142, 168 170 C156 182, 142 186, 130 186 C156 178, 170 152, 170 116 Z" fill="#e5d0b2"/>
      <path d="M90 106 Q105 99 119 105" fill="none" stroke="#14161d" stroke-width="5" stroke-linecap="round"/>
      <path d="M141 105 Q155 99 170 106" fill="none" stroke="#14161d" stroke-width="5" stroke-linecap="round"/>
      <circle cx="105" cy="120" r="6" fill="#14161d"/><circle cx="155" cy="120" r="6" fill="#14161d"/>
      <path d="M130 118 L128 140 L136 142" fill="none" stroke="#14161d" stroke-width="3.5" stroke-linecap="round"/>
      {mouth}
      <path d="M68 110 C60 56, 94 26, 144 30 C180 33, 198 62, 190 108 C180 80, 162 66, 136 68 C108 70, 88 84, 68 110 Z" fill="{hair}" stroke="#14161d" stroke-width="5.5" stroke-linejoin="round"/>
      <path d="M100 52 C126 42, 158 44, 176 58" fill="none" stroke="{hi}" stroke-width="5" stroke-linecap="round"/>
    </svg>"""


def c2(young=True):
    hairL = "#191c24" if young else "#d8dfe8"
    hairR = "#0f1117" if young else "#9aa4b2"
    suitL = "#38526b" if young else "#20242e"
    suitR = "#24374a" if young else "#111319"
    shirt = "#f5f3ee" if young else "#0b0d11"
    browR = "#181b22" if young else "#5a6373"
    rim = "#ffd84a" if young else "#a6e35a"
    mouth = '<circle cx="130" cy="162" r="10" fill="#4a2020"/>' if young else '<path d="M110 160 Q130 172 150 158" fill="none" stroke="#1a1d26" stroke-width="6" stroke-linecap="round"/>'
    return f"""<svg viewBox="0 0 260 280" width="100%" height="100%">
      <path d="M22 286 C30 212, 68 190, 130 190 C192 190, 230 212, 238 286 Z" fill="{suitL}"/>
      <path d="M130 190 C192 190, 230 212, 238 286 L130 286 Z" fill="{suitR}"/>
      <polygon points="104,190 156,190 130,240" fill="{shirt}"/>
      <rect x="108" y="158" width="44" height="36" rx="10" fill="#e2c9a6"/>
      <circle cx="72" cy="126" r="14" fill="#f7e8d0"/><circle cx="188" cy="126" r="14" fill="#dec5a1"/>
      <rect x="74" y="56" width="112" height="126" rx="54" fill="#fbf0de"/>
      <path d="M130 56 L132 56 C162 56, 186 80, 186 110 L186 128 C186 158, 162 182, 132 182 L130 182 Z" fill="#e6d0b0"/>
      <path d="M180 90 C186 114, 184 146, 168 168" fill="none" stroke="{rim}" stroke-width="4" stroke-linecap="round" opacity="0.8"/>
      <circle cx="105" cy="120" r="7" fill="#181b22"/><circle cx="155" cy="120" r="7" fill="#181b22"/>
      <rect x="90" y="100" width="28" height="6" rx="3" fill="#181b22"/><rect x="142" y="100" width="28" height="6" rx="3" fill="{browR}"/>
      {mouth}
      <path d="M68 112 C62 58, 96 28, 130 30 L130 74 C104 74, 84 88, 68 112 Z" fill="{hairL}"/>
      <path d="M130 30 C176 30, 198 62, 192 110 C180 82, 158 74, 130 74 Z" fill="{hairR}"/>
    </svg>"""


def c3(young=True):
    hair = "#1a1d26" if young else "#b8c0cc"
    hi = "#434b5c" if young else "#ffffff"
    suit = "#34495e" if young else "#191c24"
    shirt = "#f5f4ef" if young else "#0d0f14"
    mouth = '<ellipse cx="130" cy="160" rx="9" ry="11" fill="#5a2626" stroke="#181a22" stroke-width="4.5"/>' if young else '<path d="M110 156 Q130 170 150 154" fill="none" stroke="#181a22" stroke-width="5.5" stroke-linecap="round"/>'
    return f"""<svg viewBox="0 0 260 280" width="100%" height="100%">
      <path d="M24 286 C32 214, 70 192, 130 192 C190 192, 228 214, 236 286 Z" fill="{suit}" stroke="#181a22" stroke-width="6.5"/>
      <polygon points="104,194 156,194 130,240" fill="{shirt}" stroke="#181a22" stroke-width="4.5"/>
      <rect x="110" y="160" width="40" height="36" rx="10" fill="#f5e6cf" stroke="#181a22" stroke-width="5"/>
      <circle cx="70" cy="128" r="14" fill="#f5e6cf" stroke="#181a22" stroke-width="5.5"/>
      <circle cx="190" cy="128" r="14" fill="#e6d2b5" stroke="#181a22" stroke-width="5.5"/>
      <rect x="74" y="64" width="112" height="114" rx="54" fill="#faf1e1" stroke="#181a22" stroke-width="6.5"/>
      <path d="M164 80 C180 98, 182 138, 166 160 C156 172, 142 176, 130 176 C156 170, 168 148, 168 118 Z" fill="#e6d4b8"/>
      <ellipse cx="106" cy="122" rx="6.5" ry="8" fill="#181a22"/><circle cx="104" cy="119" r="2.2" fill="#fff"/>
      <ellipse cx="154" cy="122" rx="6.5" ry="8" fill="#181a22"/><circle cx="152" cy="119" r="2.2" fill="#fff"/>
      {mouth}
      <path d="M70 116 C64 70, 94 42, 134 44 C172 46, 194 72, 190 116 C182 92, 166 80, 144 80 C118 80, 96 92, 70 116 Z" fill="{hair}" stroke="#181a22" stroke-width="6.5" stroke-linejoin="round"/>
      <path d="M100 64 C122 55, 150 57, 168 68" fill="none" stroke="{hi}" stroke-width="5" stroke-linecap="round" opacity="0.65"/>
    </svg>"""


def c4(young=True):
    hair = "#12151c" if young else "#dfe5ee"
    rim = "#ffd84a" if young else "#a6e35a"
    hair_stroke = rim if young else "#0d1016"
    zip_line = '<line x1="130" y1="242" x2="130" y2="286" stroke="#a6e35a" stroke-width="3.5" stroke-dasharray="6 5"/>' if not young else ""
    return f"""<svg viewBox="0 0 260 280" width="100%" height="100%">
      <path d="M22 286 C30 212, 68 190, 130 190 C192 190, 230 212, 238 286 Z" fill="#0d1016" stroke="{rim}" stroke-width="4.5"/>
      <path d="M100 192 L130 242 L160 192" fill="none" stroke="{rim}" stroke-width="4.5" stroke-linecap="round"/>
      {zip_line}
      <path d="M78 106 C78 58, 182 58, 182 106 C182 158, 162 192, 130 192 C98 192, 78 158, 78 106 Z" fill="#10131a" stroke="{rim}" stroke-width="3.5"/>
      <path d="M174 106 C178 148, 164 180, 140 189 C158 176, 166 144, 166 108 Z" fill="{rim}" opacity="0.85"/>
      <path d="M70 110 C62 56, 98 28, 144 32 C180 35, 196 66, 188 108 C178 80, 160 66, 134 68 C106 70, 86 86, 70 110 Z" fill="{hair}" stroke="{hair_stroke}" stroke-width="3.5"/>
    </svg>"""


HTML = f"""<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{{font-family:Anton;src:url(../../../../_shared/toolkit/fonts/Anton-Regular.ttf)}}
*{{box-sizing:border-box;margin:0;padding:0}}
body{{background:#090a0e;font-family:"Avenir Next","Helvetica Neue",sans-serif;padding:24px;width:1360px}}
.grid{{display:grid;grid-template-columns:1fr 1fr;gap:24px}}
.card{{background:#13161e;border:1px solid #262b36;border-radius:14px;overflow:hidden}}
.hdr{{padding:10px 16px;background:#1a1e28;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #262b36}}
.hdr h2{{color:#fff;font-size:15px;font-weight:700}}
.hdr span{{color:#9aa3ad;font-size:12px}}
.th{{width:640px;height:360px;position:relative;overflow:hidden;background:#080a0e;font-family:Anton,sans-serif}}
.bg-l{{position:absolute;inset:0;clip-path:polygon(0 0,52% 0,46% 100%,0 100%)}}
.bg-l img{{width:62%;height:100%;object-fit:cover;object-position:40% 45%;filter:brightness(.58) contrast(1.14) saturate(.85)}}
.bg-r{{position:absolute;inset:0;clip-path:polygon(52% 0,100% 0,100% 100%,46% 100%);background:radial-gradient(circle at 78% 36%,#17300e 0%,#09110a 58%,#050709 100%)}}
.chart{{position:absolute;inset:0;width:100%;height:100%;z-index:2;pointer-events:none}}
.ch{{position:absolute;bottom:42px;width:242px;height:260px;z-index:4;filter:drop-shadow(0 8px 18px rgba(0,0,0,.65))}}
.ch-l{{left:34px}}.ch-r{{right:38px}}
.div{{position:absolute;inset:0;width:100%;height:100%;z-index:6;pointer-events:none}}
.yr{{position:absolute;top:14px;font-size:46px;letter-spacing:1.5px;line-height:1;z-index:8;-webkit-text-stroke:3px #0c0e14;paint-order:stroke fill}}
.yr-l{{left:18px;color:#ffffff}}.yr-r{{right:18px;color:#a6e35a}}
.bar-wrap{{position:absolute;left:0;right:0;bottom:12px;display:flex;justify-content:center;z-index:10}}
.bar{{background:#ffd84a;border:4px solid #0c0e14;border-radius:11px;padding:3px 22px;font-size:41px;color:#0c0e14;letter-spacing:1px;line-height:1.05;box-shadow:0 6px 18px rgba(0,0,0,.7);display:flex;align-items:center;gap:10px}}
.bar .arr{{color:#1e8449;font-size:38px}}
</style></head><body>
<div class="grid">
  {split_shell("C1 · Editorial Ink Minimalist", "Sculpted jaw · Clean ink contours · Paper Billions vibe", c1(True), c1(False))}
  {split_shell("C2 · Lineless Two-Tone Vector", "No outlines · Half-light/half-shadow planes · Kurzgesagt vibe", c2(True), c2(False))}
  {split_shell("C3 · Clean Rounded Cartoon", "Matches your E3 avatar · Bold uniform ink · Friendly", c3(True), c3(False))}
  {split_shell("C4 · Iconic Noir Silhouette", "Zero facial noise · Rim-lit hair & jacket only · Ultra-minimal", c4(True), c4(False))}
</div>
</body></html>"""


async def main():
    p = H / "split_char_styles.html"
    p.write_text(HTML)
    async with async_playwright() as pw:
        b = await pw.chromium.launch(executable_path=CHROME, args=["--allow-file-access-from-files"])
        pg = await b.new_page(viewport={"width": 1360, "height": 900}, device_scale_factor=1.5)
        await pg.goto(p.resolve().as_uri())
        await pg.evaluate('document.fonts.load("46px Anton")')
        await pg.screenshot(path=str(H / "split_char_styles.jpg"), type="jpeg", quality=92, full_page=True)
        await b.close()
    print("Wrote", H / "split_char_styles.jpg")


if __name__ == "__main__":
    asyncio.run(main())
