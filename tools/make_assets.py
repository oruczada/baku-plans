"""Launcher icons, splash screens and Play Store graphics for Nə Edək?"""
import os, io, re
from PIL import Image
from playwright.sync_api import sync_playwright
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
RES = os.path.join(ROOT, "android/app/src/main/res"); STORE = os.path.join(ROOT, "store"); os.makedirs(STORE, exist_ok=True)
# Pin with a sparkle, drawn in a 108 box inside the adaptive-icon safe zone
MARK = '''<path d="M54 84s-20-17.5-20-32.5a20 20 0 0 1 40 0C74 66.5 54 84 54 84z" fill="#fff"/>
<path d="M54 38.5l3.2 8.3 8.3 3.2-8.3 3.2L54 61.5l-3.2-8.3-8.3-3.2 8.3-3.2z" fill="#F2542D"/>'''
def svg(size, bg=None, scale=1.0):
    back = {"square": '<rect width="108" height="108" fill="url(#g)"/>', "rounded": '<rect x="4" y="4" width="100" height="100" rx="24" fill="url(#g)"/>',
            "circle": '<circle cx="54" cy="54" r="50" fill="url(#g)"/>'}.get(bg, "")
    tr = f"translate({54*(1-scale)} {54*(1-scale)}) scale({scale})"
    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="{size}" height="{size}" viewBox="0 0 108 108"><defs><radialGradient id="g" cx="0.85" cy="0.1" r="1.1">
<stop offset="0" stop-color="#FFA24D"/><stop offset="0.5" stop-color="#F2542D"/><stop offset="1" stop-color="#C23A1B"/></radialGradient></defs>{back}<g transform="{tr}">{MARK}</g></svg>'''
def render(page, markup, w, h, bg="transparent"):
    page.set_viewport_size({"width": w, "height": h})
    page.set_content(f'<html><body style="margin:0;background:{bg}">{markup}</body></html>')
    return Image.open(io.BytesIO(page.screenshot(omit_background=bg == "transparent", clip={"x": 0, "y": 0, "width": w, "height": h})))
DENS = {"mdpi": 1, "hdpi": 1.5, "xhdpi": 2, "xxhdpi": 3, "xxxhdpi": 4}
with sync_playwright() as p:
    b = p.chromium.launch(); page = b.new_page()
    for d, f in DENS.items():
        folder = os.path.join(RES, "mipmap-" + d); n = round(48 * f); fg = round(108 * f)
        render(page, svg(fg), fg, fg).save(os.path.join(folder, "ic_launcher_foreground.png"))
        render(page, svg(n, "rounded", 1.2), n, n).save(os.path.join(folder, "ic_launcher.png"))
        render(page, svg(n, "circle", 1.2), n, n).save(os.path.join(folder, "ic_launcher_round.png"))
    for root, _, files in os.walk(RES):
        if "splash.png" in files:
            path = os.path.join(root, "splash.png"); w, h = Image.open(path).size; m = int(min(w, h) * 0.34)
            icon = render(page, svg(m, "rounded", 1.2), m, m)
            img = Image.new("RGBA", (w, h), "#FBF6EF"); img.paste(icon, ((w - m) // 2, (h - m) // 2), icon); img.convert("RGB").save(path)
    render(page, svg(512, "square", 1.2), 512, 512).convert("RGB").save(os.path.join(STORE, "play-icon-512.png"))
    sky = re.search(r"const SKYLINE = '(.*?)';", open(os.path.join(ROOT, "www/js/app.js")).read(), re.S).group(1).replace("' +\n    '", "").replace('class="welcome-art"', 'style="width:400px;height:auto;flex:none"')
    html = f'''<div style="width:1024px;height:500px;background:#FBF6EF;display:flex;align-items:center;gap:30px;padding:0 60px;box-sizing:border-box;font-family:system-ui,Roboto,sans-serif;color:#1F1A2E">
      <div style="flex:1"><div style="display:flex;align-items:center;gap:18px">{svg(96, "rounded", 1.2)}<div style="font-size:66px;font-weight:850;letter-spacing:-2px;white-space:nowrap">Nə Edək?</div></div>
      <div style="font-size:30px;color:#6F6878;margin-top:18px;line-height:1.3">Activities, places in Baku<br>and new habits, picked for you</div></div>{sky}</div>'''
    render(page, html, 1024, 500, "#FBF6EF").convert("RGB").save(os.path.join(STORE, "feature-graphic-1024x500.png"))
    b.close()
print("assets done")
