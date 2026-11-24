"""Generate illustrated Warren Buffett YouTube thumbnail via Mage API (37 gems) + composite Billion Counter typography.

Saves:
  - 2D/Billion Counter/vid2 (Warren Buffett)/thumb/buffett_thumb_mage_raw.jpg
  - 2D/Billion Counter/vid2 (Warren Buffett)/thumb/buffett_thumbnail.png (1280x720 final)
  - 2D/Billion Counter/vid2 (Warren Buffett)/thumb/thumb_phone_336x189.png
"""
import asyncio
import base64
import json
import os
import pathlib
import sys
import time
import urllib.request

from PIL import Image

H = pathlib.Path(__file__).resolve().parent
ROOT = H.parents[3]
sys.path.insert(0, str(ROOT / "_shared" / "toolkit"))
from tk import CHROME
from playwright.async_api import async_playwright

KEY = os.environ["MAGE_API_KEY"]
BASE = "https://api.mage.space/v1"
UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/124 Safari/537.36"
REF = ROOT / "2D/Billion Counter/_archive/denny-test/art/img/st_flat.jpg"
ANTON = (ROOT / "_shared/toolkit/fonts/Anton-Regular.ttf").as_uri()


def req(method, url, body=None, auth=True):
    h = {"User-Agent": UA}
    if auth:
        h["Authorization"] = f"Bearer {KEY}"
    data = None
    if body is not None:
        data = json.dumps(body).encode()
        h["Content-Type"] = "application/json"
    r = urllib.request.Request(url, data=data, headers=h, method=method)
    for k in range(5):
        try:
            with urllib.request.urlopen(r, timeout=120) as f:
                return f.read()
        except Exception:
            if k == 4:
                raise
            time.sleep(4)


def durl(p):
    return "data:image/jpeg;base64," + base64.b64encode(open(p, "rb").read()).decode()


def gen_mage():
    out = H / "buffett_thumb_mage_raw.jpg"
    if out.exists():
        print("Raw Mage image already exists:", out)
        return out
    prompt = (
        "High-CTR YouTube documentary thumbnail illustration in EXACTLY the art style of the reference image: "
        "polished modern FLAT VECTOR cartoon illustration, clean bold dark ink outlines, crisp flat-colour shapes with one soft cel-shadow tone, "
        "dramatic cinematic lighting, NO photorealism, NO 3D render, NO anime. "
        "Absolutely NO text, NO letters, NO numbers, NO words, NO logos anywhere in the image. "
        "COMPOSITION: dramatic vertical SPLIT-SCREEN (separated by a clean slightly tilted dark-outlined white divider down the centre). "
        "LEFT HALF (1942 origin): a young 11-year-old American boy (short neat brown hair, NO glasses, vintage 1940s light-blue collared shirt with rolled sleeves and suspenders, expressive eager smiling face) "
        "standing on a warm sunlit vintage 1940s Midwest neighborhood sidewalk carrying a neat bundle of folded blank newspapers under one arm and holding a classic dark glass soda bottle (blank label) in his other hand, warm golden afternoon glow. "
        "RIGHT HALF (2026 billionaire): an iconic 90-year-old American billionaire investor (signature swept white side hair, classic rectangular eyeglasses, crisp dark navy suit, white dress shirt, crimson red tie, warm confident knowing smile) "
        "chest-up heroic portrait facing slightly toward the viewer against a deep dark emerald-slate studio backdrop with a bold glowing bright lime-green and gold rising stock-chart arrow soaring upward behind his shoulder. "
        "Keep both faces large, clear, centred in their halves, and well below the top corners and above the bottom fifth (for clean title overlays)."
    )
    body = {
        "prompt": prompt,
        "aspect_ratio": "16:9",
        "resolution": "2K",
        "model_id": "gpt-image-2.5-sunburst",
        "image": durl(REF),
    }
    j = json.loads(req("POST", f"{BASE}/gpt_image_2/generate", body))
    su = j.get("status_url") or f"{BASE}/requests/{j['request_id']}/status"
    for _ in range(120):
        time.sleep(4)
        s = json.loads(req("GET", su))
        if s["status"] in ("completed", "failed", "cancelled", "blocked"):
            break
    if s["status"] != "completed":
        raise RuntimeError(json.dumps(s)[:400])
    out.write_bytes(req("GET", s["result"]["url"], auth=False))
    print("Generated raw Mage thumbnail:", out, "gems:", s["billing"]["gems_charged"])
    return out


async def composite(raw_path: pathlib.Path):
    html = f"""<!doctype html><html><head><meta charset="utf-8"><style>
    @font-face{{font-family:Anton;src:url({ANTON})}}
    *{{box-sizing:border-box;margin:0;padding:0}}
    html,body{{width:1280px;height:720px;overflow:hidden;position:relative;background:#000}}
    img.bg{{position:absolute;inset:0;width:1280px;height:720px;object-fit:cover}}
    .yr{{
      position:absolute;top:24px;
      font-family:Anton,sans-serif;font-size:94px;line-height:1;letter-spacing:2px;
      color:#ffffff;
      -webkit-text-stroke:5px #111318;
      paint-order:stroke fill;
      text-shadow:0 8px 18px rgba(0,0,0,0.65);
    }}
    .yr.l{{left:34px}}
    .yr.r{{right:34px}}
    .pill{{
      position:absolute;left:50%;bottom:26px;transform:translateX(-50%);
      background:#ffffff;color:#111318;
      font-family:Anton,sans-serif;font-size:66px;line-height:1;letter-spacing:1.5px;
      padding:16px 42px 14px;border-radius:16px;
      border:6px solid #111318;
      box-shadow:0 12px 28px rgba(0,0,0,0.65);
      white-space:nowrap;
    }}
    </style></head><body>
      <img class="bg" src="{raw_path.as_uri()}">
      <div class="yr l">1942</div>
      <div class="yr r">2026</div>
      <div class="pill">$0.25 → $1.22 TRILLION</div>
    </body></html>"""
    out = H / "buffett_thumbnail.png"
    html_file = H / "thumb_render.html"
    html_file.write_text(html)
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME, args=["--allow-file-access-from-files"])
        pg = await b.new_page(viewport={"width": 1280, "height": 720})
        await pg.goto(html_file.as_uri(), wait_until="load")
        await pg.evaluate("document.fonts.ready")
        await pg.screenshot(path=str(out), type="png")
        await b.close()
    im = Image.open(out)
    im.resize((336, 189), Image.LANCZOS).save(H / "thumb_phone_336x189.png")
    print("Saved final thumbnail:", out, im.size)


if __name__ == "__main__":
    raw = gen_mage()
    asyncio.run(composite(raw))
