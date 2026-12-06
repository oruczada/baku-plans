"""Launcher icons, splash screens and Play Store graphics for Nə Edək?"""
import os, io, re
from PIL import Image
from playwright.sync_api import sync_playwright
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
RES = os.path.join(ROOT, "android/app/src/main/res"); STORE = os.path.join(ROOT, "store"); os.makedirs(STORE, exist_ok=True)
# "Flame towers in a pin": orange pin with three white flames on a cream background (chosen 6 Dec 2026)
MARK = '''<path d="M54 95s-27-23.6-27-43.8a27 27 0 0 1 54 0C81 71.4 54 95 54 95z" fill="url(#g)"/><g fill="#fff"><path d="M41.5 66c-2.2-8.6-.4-17 5.8-23.6 1.4 7.6.2 14.8 3.2 23.6z"/><path d="M50.4 66c-2.6-11.8-.4-22.6 7.4-31.4 1.6 10.2.2 20 2.6 31.4z"/><path d="M61.2 66c-1.6-7-.2-13.2 4.6-18.6 1 6 .2 11.4 2.2 18.6z"/></g><rect x="38" y="66" width="32" height="3.6" rx="1.8" fill="#fff"/>'''
CREAM = "#FBF6EF"
def svg(size, bg=None, scale=1.0, dy=0.0):
    back = {"square": f'<rect width="108" height="108" fill="{CREAM}"/>', "rounded": f'<rect x="4" y="4" width="100" height="100" rx="24" fill="{CREAM}"/>',
            "circle": f'<circle cx="54" cy="54" r="50" fill="{CREAM}"/>'}.get(bg, "")
    tr = f"translate({54*(1-scale)} {54*(1-scale) + dy}) scale({scale})"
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
        render(page, svg(fg, None, 0.72, -3), fg, fg).save(os.path.join(folder, "ic_launcher_foreground.png"))
        render(page, svg(n, "rounded", 0.95, -2), n, n).save(os.path.join(folder, "ic_launcher.png"))
        render(page, svg(n, "circle", 0.85, -3), n, n).save(os.path.join(folder, "ic_launcher_round.png"))
    for root, _, files in os.walk(RES):
        if "splash.png" in files:
            path = os.path.join(root, "splash.png"); w, h = Image.open(path).size; m = int(min(w, h) * 0.5)
            icon = render(page, svg(m, None, 1.0, -2), m, m)
            img = Image.new("RGBA", (w, h), "#FBF6EF"); img.paste(icon, ((w - m) // 2, (h - m) // 2), icon); img.convert("RGB").save(path)
    render(page, svg(512, "square", 0.95, -2), 512, 512).convert("RGB").save(os.path.join(STORE, "play-icon-512.png"))
    sky = re.search(r"const SKYLINE = '(.*?)';", open(os.path.join(ROOT, "www/js/app.js")).read(), re.S).group(1).replace("' +\n    '", "").replace('class="welcome-art"', 'style="width:400px;height:auto;flex:none"')
    html = f'''<div style="width:1024px;height:500px;background:#FBF6EF;display:flex;align-items:center;gap:30px;padding:0 60px;box-sizing:border-box;font-family:system-ui,Roboto,sans-serif;color:#1F1A2E">
      <div style="flex:1"><div style="display:flex;align-items:center;gap:18px">{svg(96, None, 1.1, -3)}<div style="font-size:66px;font-weight:850;letter-spacing:-2px;white-space:nowrap">Nə Edək?</div></div>
      <div style="font-size:30px;color:#6F6878;margin-top:18px;line-height:1.3">Activities, places in Baku<br>and new habits, picked for you</div></div>{sky}</div>'''
    render(page, html, 1024, 500, "#FBF6EF").convert("RGB").save(os.path.join(STORE, "feature-graphic-1024x500.png"))
    b.close()
print("assets done")
