"""Colour-grade the Mage-illustrated NVIDIA thumbnail (nvidia_thumb_mage_raw.jpg) for stronger
colour contrast and a richer warm-amber (1993) vs. obsidian-emerald (2026) palette (0 gems).

Outputs:
  - 2D/Billion Counter/vid1 (NVIDIA)/thumb/nvidia_thumbnail.png (1280x720)
  - 2D/Billion Counter/vid1 (NVIDIA)/thumb/thumb_phone_336x189.png
  - 2D/Billion Counter/channel/upload/2_nvidia/nvidia_thumbnail.png
Run from repo root: .venv/bin/python 2D/Billion Counter/vid1 (NVIDIA)/thumb/grade_mage_thumb.py
"""
import asyncio
import pathlib
import shutil
import sys

import cv2
import numpy as np
from PIL import Image

H = pathlib.Path(__file__).resolve().parent
ROOT = H.parents[3]
sys.path.insert(0, str(ROOT / "_shared" / "toolkit"))
from tk import CHROME
from playwright.async_api import async_playwright


def grade_art():
    img = cv2.imread(str(H / "nvidia_thumb_mage_raw.jpg"))
    img = cv2.resize(img, (1280, 720), interpolation=cv2.INTER_AREA).astype(np.float32) / 255.0

    # Build smooth diagonal split mask matching the divider (~x=666 top -> x=552 bottom)
    yy, xx = np.mgrid[0:720, 0:1280].astype(np.float32)
    div_x = 676.0 - (yy / 720.0) * 134.0
    right_mask = np.clip((xx - div_x) / 14.0 + 0.5, 0.0, 1.0)[..., None]
    left_mask = 1.0 - right_mask

    # 1. Global S-curve contrast (deepen shadows, lift crisp highlights)
    def scurve(x, strength=0.38):
        return np.clip(x + strength * x * (1.0 - x) * (x - 0.45) * 4.0, 0.0, 1.0)

    g = scurve(img, 0.42)

    # 2. Left side (1993): rich warm amber-teal cinematic contrast
    # BGR channels: boost R slightly, warm G, cool shadows in B
    left = g.copy()
    left[..., 2] = np.clip(left[..., 2] * 1.12 + 0.02, 0, 1)  # R (warm)
    left[..., 1] = np.clip(left[..., 1] * 1.03, 0, 1)         # G
    left[..., 0] = np.clip(left[..., 0] * 0.88, 0, 1)         # B (warmer amber mood)
    # Boost saturation on left
    lhsv = cv2.cvtColor((left * 255).astype(np.uint8), cv2.COLOR_BGR2HSV).astype(np.float32)
    lhsv[..., 1] = np.clip(lhsv[..., 1] * 1.24, 0, 255)
    lhsv[..., 2] = np.clip(lhsv[..., 2] * 1.04 - 6, 0, 255)
    left = cv2.cvtColor(lhsv.astype(np.uint8), cv2.COLOR_HSV2BGR).astype(np.float32) / 255.0

    # 3. Right side (2026): deep obsidian shadows + punchy electric emerald & crimson highlights
    right = g.copy()
    # Crush near-blacks for punchy leather jacket & stage depth
    right = np.clip((right - 0.045) / 0.94, 0.0, 1.0)
    rhsv = cv2.cvtColor((right * 255).astype(np.uint8), cv2.COLOR_BGR2HSV).astype(np.float32)
    rhsv[..., 1] = np.clip(rhsv[..., 1] * 1.32, 0, 255)
    rhsv[..., 2] = np.clip(rhsv[..., 2] * 1.08, 0, 255)
    right = cv2.cvtColor(rhsv.astype(np.uint8), cv2.COLOR_HSV2BGR).astype(np.float32) / 255.0

    out = left * left_mask + right * right_mask

    # Subtle unsharp mask for crisp line art pop
    blur = cv2.GaussianBlur(out, (0, 0), 1.4)
    out = np.clip(out * 1.28 - blur * 0.28, 0.0, 1.0)

    # Subtle bottom dark gradient so the bottom pill pops cleanly
    bot_grad = np.clip((yy - 500.0) / 220.0, 0.0, 1.0)[..., None] * 0.52
    out = out * (1.0 - bot_grad)

    graded_path = H / "nvidia_thumb_mage_graded.jpg"
    cv2.imwrite(str(graded_path), (out * 255).astype(np.uint8), [int(cv2.IMWRITE_JPEG_QUALITY), 96])
    return graded_path


async def composite():
    html = """<!doctype html><html><head><meta charset="utf-8"><style>
    @font-face{font-family:Anton;src:url(../../../../_shared/toolkit/fonts/Anton-Regular.ttf)}
    *{box-sizing:border-box;margin:0;padding:0}
    body{width:1280px;height:720px;overflow:hidden;position:relative;font-family:Anton,sans-serif;background:#000}
    img.bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
    .yr{position:absolute;top:22px;font-size:92px;letter-spacing:2px;line-height:1;z-index:8;
      -webkit-text-stroke:7px #0b0d12;paint-order:stroke fill;text-shadow:0 8px 22px rgba(0,0,0,.85)}
    .yr-l{left:32px;color:#fff7e6}
    .yr-r{right:34px;color:#9ef01a}
    .bar-wrap{position:absolute;left:0;right:0;bottom:20px;display:flex;justify-content:center;z-index:10}
    .bar{background:linear-gradient(180deg,#ffe054 0%,#f5b800 100%);border:8px solid #0b0d12;border-radius:20px;
      padding:6px 44px;font-size:84px;color:#0b0d12;letter-spacing:1.5px;line-height:1.05;
      box-shadow:0 12px 32px rgba(0,0,0,.85);display:flex;align-items:center;gap:18px}
    .bar .arr{color:#0e7a36;font-size:78px}
    </style></head><body>
      <img class="bg" src="nvidia_thumb_mage_graded.jpg"/>
      <div class="yr yr-l">1993</div>
      <div class="yr yr-r">2026</div>
      <div class="bar-wrap"><div class="bar"><span>$0</span><span class="arr">→</span><span>$5.76 TRILLION</span></div></div>
    </body></html>"""
    tmp = H / "_graded_thumb.html"
    tmp.write_text(html)
    out = H / "nvidia_thumbnail.png"
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME, args=["--allow-file-access-from-files"])
        pg = await b.new_page(viewport={"width": 1280, "height": 720})
        await pg.goto(tmp.resolve().as_uri())
        await pg.evaluate('document.fonts.load("92px Anton")')
        await pg.screenshot(path=str(out), type="png")
        await b.close()
    tmp.unlink()

    Image.open(out).resize((336, 189), Image.Resampling.LANCZOS).save(H / "thumb_phone_336x189.png")
    upload_dst = ROOT / "2D/Billion Counter/channel/upload/2_nvidia/nvidia_thumbnail.png"
    shutil.copy2(out, upload_dst)
    print("Exported graded Mage thumbnail:", out, "and copied to:", upload_dst)


if __name__ == "__main__":
    grade_art()
    asyncio.run(composite())
