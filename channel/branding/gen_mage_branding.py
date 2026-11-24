"""Generate aesthetic Billion Counter avatar & banner art via Mage API, then composite final YouTube assets."""
import base64
import json
import os
import pathlib
import time
import urllib.request

from PIL import Image, ImageDraw, ImageFilter, ImageFont

KEY = os.environ["MAGE_API_KEY"]
BASE = "https://api.mage.space/v1"
UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/124 Safari/537.36"
H = pathlib.Path(__file__).resolve().parent
ROOT = H.parents[3]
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


def gen(name, aspect, prompt):
    out = H / f"{name}.jpg"
    body = {
        "prompt": prompt,
        "aspect_ratio": aspect,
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
    print(f"Generated {name}: ok ({gems} gems)", flush=True)
    return out, gems


def compose(av_path, bn_path):
    # 1. Profile 800x800 (clean crop + subtle emerald accent ring)
    av = Image.open(av_path).convert("RGB").resize((800, 800), Image.Resampling.LANCZOS)
    av.save(H / "profile_800x800.png")

    prev = Image.new("RGB", (800, 800), (22, 22, 26))
    mask = Image.new("L", (800, 800), 0)
    ImageDraw.Draw(mask).ellipse([16, 16, 784, 784], fill=255)
    prev.paste(av, (0, 0), mask)
    ImageDraw.Draw(prev).ellipse([16, 16, 784, 784], outline=(118, 185, 0), width=5)
    prev.save(H / "profile_800x800_circle_preview.png")

    # 2. Banner 2560x1440 (painted skyline + subtle dark center vignette + crisp Anton title + circular mascot badge)
    bn = Image.open(bn_path).convert("RGBA").resize((2560, 1440), Image.Resampling.LANCZOS)

    # Soft dark glass pill behind the safe-area hero so typography is razor-sharp
    ov = Image.new("RGBA", (2560, 1440), (0, 0, 0, 0))
    od = ImageDraw.Draw(ov)
    od.rounded_rectangle([540, 540, 2020, 900], radius=34, fill=(9, 13, 22, 195), outline=(118, 185, 0, 180), width=4)
    bn = Image.alpha_composite(bn, ov)

    # Circular mascot portrait on the left of the safe-area card
    av_sm = av.resize((276, 276), Image.Resampling.LANCZOS)
    cmask = Image.new("L", (276, 276), 0)
    ImageDraw.Draw(cmask).ellipse([0, 0, 276, 276], fill=255)
    bn.paste(av_sm, (600, 582), cmask)
    d = ImageDraw.Draw(bn)
    d.ellipse([598, 580, 878, 860], outline=(118, 185, 0, 255), width=7)

    # Crisp typography on the right
    tx = 1430
    f_title = ImageFont.truetype(ANTON, 148)
    d.text((tx, 668), "BILLION COUNTER", font=f_title, fill=(250, 252, 255, 255), anchor="mm", stroke_width=8, stroke_fill=(10, 14, 22, 255))

    # Clean green pill tagline
    d.rounded_rectangle([995, 764, 1865, 842], radius=18, fill=(118, 185, 0, 255), outline=(10, 14, 22, 255), width=5)
    f_tag = ImageFont.truetype(ANTON, 44)
    d.text((tx, 804), "EVERY RISE. EVERY CRASH. EVERY DOLLAR.", font=f_tag, fill=(12, 16, 22, 255), anchor="mm")

    out = bn.convert("RGB")
    out.save(H / "banner_2560x1440.png")

    # Mobile safe-area preview
    safe = out.copy()
    sd = ImageDraw.Draw(safe)
    sx0, sy0 = (2560 - 1546) // 2, (1440 - 423) // 2
    sd.rectangle([sx0, sy0, sx0 + 1546, sy0 + 423], outline=(255, 216, 74), width=5)
    sd.text((sx0 + 16, sy0 + 12), "PHONE SAFE AREA (1546 x 423)", font=ImageFont.truetype(ANTON, 30), fill=(255, 216, 74), anchor="la")
    safe.resize((1280, 720), Image.Resampling.LANCZOS).save(H / "banner_2560x1440_safe_preview.png")


if __name__ == "__main__":
    p_avatar = (
        "Aesthetic YouTube channel profile picture icon in EXACTLY the art style of the reference image: "
        "polished modern FLAT VECTOR cartoon illustration, clean geometric flat-colour shapes, crisp even dark ink outlines, "
        "one soft cel-shadow tone per object, smooth subtle rim lighting, no painterly texture, no 3D render, no photorealism. "
        "Do NOT copy the reference scene. Absolutely NO text, NO letters, NO numbers, NO logos, NO clutter, NO charts, NO floating icons. "
        "SUBJECT: a single charismatic, minimalist 2D cartoon founder mascot portrait from the chest up, centered cleanly in the frame with generous breathing room for a circular crop. "
        "Simple charming round cartoon head (friendly minimal dot eyes with tiny highlights, warm confident slight smile, NO nose clutter), "
        "stylish neatly-swept dark charcoal hair with clean vector silhouette and one subtle highlight strand, "
        "wearing a sharp tailored dark-navy blazer over a crisp white shirt and a warm gold silk tie. "
        "BACKGROUND: clean, uncluttered deep midnight-navy radial gradient with a soft emerald-green and warm gold ambient studio rim glow behind the character. "
        "Ultra-clean, iconic, premium, instantly readable even at tiny avatar size."
    )
    p_banner = (
        "Aesthetic YouTube channel banner background art in EXACTLY the art style of the reference image: "
        "polished modern FLAT VECTOR illustration, clean geometric flat-colour shapes, crisp thin dark outlines, "
        "one flat shadow tone per object, smooth subtle vector lighting gradients, no texture, no photorealism, no 3D. "
        "Do NOT copy the reference diner. Absolutely NO people, NO characters, NO text, NO letters, NO numbers, NO logos anywhere. "
        "SCENE: a sleek, cinematic dark midnight-navy financial skyline panorama at night. "
        "On the far LEFT and far RIGHT edges, stylized modern glass skyscraper silhouettes with warm lit golden window patterns framing the view. "
        "Sweeping gracefully from bottom-left to top-right across the scene is a clean glowing emerald-green rising stock-market line (with one dramatic red dip in the lower-middle) and soft golden light nodes. "
        "CRITICAL COMPOSITION: keep the entire middle horizontal band (the center third of the image) calm, dark, uncluttered, and open so bold channel title text can sit cleanly on top of it."
    )
    av_path, g1 = gen("branding_avatar_raw", "1:1", p_avatar)
    bn_path, g2 = gen("branding_banner_raw", "16:9", p_banner)
    compose(av_path, bn_path)
    print("DONE! Total gems:", g1 + g2)
