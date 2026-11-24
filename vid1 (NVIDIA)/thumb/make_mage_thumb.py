"""Generate an illustrated NVIDIA YouTube thumbnail via Mage API (37 gems) + composite crisp Anton typography.

Saves:
  - 2D/Billion Counter/vid1 (NVIDIA)/thumb/nvidia_thumb_mage_raw.jpg
  - 2D/Billion Counter/vid1 (NVIDIA)/thumb/nvidia_thumbnail_mage.png (1280x720 final)
  - 2D/Billion Counter/vid1 (NVIDIA)/thumb/thumb_mage_phone_336x189.png
  - 2D/Billion Counter/vid1 (NVIDIA)/thumb/thumb_compare.jpg (code SVG vs Mage illustrated side-by-side)
Run from repo root: .venv/bin/python 2D/Billion Counter/vid1 (NVIDIA)/thumb/make_mage_thumb.py
"""
import asyncio
import base64
import json
import os
import pathlib
import sys
import time
import urllib.request

from PIL import Image, ImageDraw, ImageFont

H = pathlib.Path(__file__).resolve().parent
ROOT = H.parents[3]
sys.path.insert(0, str(ROOT / "_shared" / "toolkit"))
from tk import CHROME
from playwright.async_api import async_playwright

KEY = os.environ["MAGE_API_KEY"]
BASE = "https://api.mage.space/v1"
UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/124 Safari/537.36"
REF = ROOT / "2D/Billion Counter/_archive/denny-test/art/img/st_flat.jpg"
ANTON = str(ROOT / "_shared/toolkit/fonts/Anton-Regular.ttf")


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
    out = H / "nvidia_thumb_mage_raw.jpg"
    prompt = (
        "High-CTR YouTube documentary thumbnail illustration in EXACTLY the art style of the reference image: "
        "polished modern FLAT VECTOR cartoon illustration, clean bold dark ink outlines, crisp flat-colour shapes with one soft cel-shadow tone, "
        "dramatic cinematic lighting, NO photorealism, NO 3D render, NO anime. "
        "Absolutely NO text, NO letters, NO numbers, NO words, NO logos anywhere in the image. "
        "COMPOSITION: dramatic vertical SPLIT-SCREEN (separated by a clean slightly tilted dark-outlined white divider down the centre). "
        "LEFT HALF (1993 origin): a young East Asian male tech founder in his late 20s (short neat black hair, NO glasses, casual 1990s blue-grey collared button-up shirt, expressive wide-eyed determined look) "
        "seated inside a warm retro red-vinyl roadside diner booth at night under a glowing amber pendant lamp, with a steaming white coffee mug on the table in front of him and palm trees outside the dark window. "
        "RIGHT HALF (2026 empire): the SAME man 33 years older in his 60s (swept silver-grey hair, NO glasses, wearing his iconic sleek black leather jacket with silver zipper over a black shirt, confident charismatic slight smile) "
        "standing on a dark midnight-emerald keynote stage; behind him in the background, a dramatic glowing neon-green stock-market line surges steeply upward toward the upper right and then drops sharply in glowing red at the far right edge. "
        "CRITICAL FRAMING: place both faces clearly in the middle-upper thirds with generous space at the very bottom 22% of the frame (text banner will be added at the bottom later) and clear top corners."
    )
    body = {
        "prompt": prompt,
        "aspect_ratio": "16:9",
        "resolution": "2K",
        "model_id": "gpt-image-2.5-sunburst",
        "image": durl(REF),
    }
    j = json.loads(req("POST", f"{BASE}/gpt_image_2/generate", body))
    rid = j["request_id"]
    su = j.get("status_url") or f"{BASE}/requests/{rid}/status"
    for _ in range(120):
        time.sleep(5)
        s = json.loads(req("GET", su))
        if s["status"] in ("completed", "failed", "cancelled", "blocked"):
            break
    assert s["status"] == "completed", s
    out.write_bytes(req("GET", s["result"]["url"], auth=False))
    gems = s.get("billing", {}).get("gems_charged", 0)
    print(f"Generated nvidia_thumb_mage_raw.jpg: ok ({gems} gems)", flush=True)
    return out, gems


async def composite():
    html = f"""<!doctype html><html><head><meta charset="utf-8"><style>
    @font-face{{font-family:Anton;src:url(../../../../_shared/toolkit/fonts/Anton-Regular.ttf)}}
    *{{box-sizing:border-box;margin:0;padding:0}}
    body{{width:1280px;height:720px;overflow:hidden;position:relative;font-family:Anton,sans-serif;background:#000}}
    img.bg{{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}}
    .yr{{position:absolute;top:22px;font-size:90px;color:#ffffff;letter-spacing:2px;line-height:1;z-index:8;
      -webkit-text-stroke:6px #11131a;paint-order:stroke fill;text-shadow:0 6px 18px rgba(0,0,0,.75)}}
    .yr-l{{left:32px}}
    .yr-r{{right:34px;color:#a6e35a}}
    .bar-wrap{{position:absolute;left:0;right:0;bottom:20px;display:flex;justify-content:center;z-index:10}}
    .bar{{background:#ffd84a;border:7px solid #11131a;border-radius:20px;padding:7px 42px;
      font-size:82px;color:#11131a;letter-spacing:1.5px;line-height:1.05;
      box-shadow:0 10px 28px rgba(0,0,0,.72);display:flex;align-items:center;gap:18px}}
    .bar .arr{{color:#1e8449;font-size:78px}}
    </style></head><body>
      <img class="bg" src="nvidia_thumb_mage_raw.jpg"/>
      <div class="yr yr-l">1993</div>
      <div class="yr yr-r">2026</div>
      <div class="bar-wrap"><div class="bar"><span>$0</span><span class="arr">→</span><span>$5.76 TRILLION</span></div></div>
    </body></html>"""
    tmp = H / "_mage_thumb.html"
    tmp.write_text(html)
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME, args=["--allow-file-access-from-files"])
        pg = await b.new_page(viewport={"width": 1280, "height": 720})
        await pg.goto(tmp.resolve().as_uri())
        await pg.evaluate('document.fonts.load("90px Anton")')
        await pg.screenshot(path=str(H / "nvidia_thumbnail_mage.png"), type="png")
        await b.close()
    tmp.unlink()

    im = Image.open(H / "nvidia_thumbnail_mage.png")
    im.resize((336, 189), Image.Resampling.LANCZOS).save(H / "thumb_mage_phone_336x189.png")

    # Side-by-side compare board: A (code SVG) vs B (Mage illustrated)
    a = Image.open(H / "nvidia_thumbnail.png").resize((640, 360), Image.Resampling.LANCZOS)
    b = im.resize((640, 360), Image.Resampling.LANCZOS)
    board = Image.new("RGB", (1300, 416), (14, 16, 22))
    d = ImageDraw.Draw(board)
    f = ImageFont.truetype(ANTON, 28)
    d.text((320, 24), "A · CODE FLAT-VECTOR (0 GEMS)", font=f, fill=(255, 216, 74), anchor="mm")
    d.text((980, 24), "B · MAGE ILLUSTRATED (37 GEMS)", font=f, fill=(166, 227, 90), anchor="mm")
    board.paste(a, (8, 48))
    board.paste(b, (652, 48))
    board.save(H / "thumb_compare.jpg", quality=92)
    print("Wrote nvidia_thumbnail_mage.png and thumb_compare.jpg")


if __name__ == "__main__":
    gen_mage()
    asyncio.run(composite())
