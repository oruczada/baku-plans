"""Play Store phone screenshots (1080x1920) in English and Azerbaijani."""
import os, json
from playwright.sync_api import sync_playwright
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
URL = "file://" + ROOT + "/www/index.html"
def state(lang):
    import datetime
    today = datetime.date.today(); log = {str(today - datetime.timedelta(days=i)): 1 for i in range(0, 6)}
    log2 = {str(today - datetime.timedelta(days=i)): 1 for i in (1, 2, 4)}
    return {"v": 1, "lang": lang, "onboarded": True,
            "profile": {"social": "m", "energy": 2, "setting": "o", "interests": ["social", "nature", "compete"], "budget": 1, "time": 2, "goal": "friends", "chrono": "e"},
            "saved": {"p": ["highland-park", "jazz-center"], "a": ["running-club"]},
            "habits": [{"id": "morning-walk", "log": log}, {"id": "read-10", "log": log2}, {"id": "hobby-guitar", "log": {}}],
            "people": {"social": "g", "energy": 1, "setting": "b", "interests": ["social", "learn"], "style": "talk", "budget": 1, "time": 3, "goal": "friends", "chrono": "e"},
            "go": {"occ": "d", "budget": 3, "time": "e", "vibes": ["romantic"]}}
with sync_playwright() as p:
    b = p.chromium.launch()
    for lang in ["en", "az"]:
        out = os.path.join(ROOT, "store", "screenshots", lang); os.makedirs(out, exist_ok=True)
        pg = b.new_page(viewport={"width": 360, "height": 640}, device_scale_factor=3)
        pg.goto(URL); pg.evaluate(f"localStorage.setItem('needek.v1', {json.dumps(json.dumps(state(lang)))})")
        def snap(h, name, after=None):
            pg.goto(URL + h); pg.reload(); pg.wait_for_timeout(300)
            pg.evaluate("window.scrollTo(0,0)")
            if after: after(); pg.wait_for_timeout(350)
            pg.screenshot(path=os.path.join(out, name + ".png"))
        snap("#/foryou", "1-for-you")
        snap("#/results/people", "2-meet-people")
        snap("#/goout", "2b-go-out")
        snap("#/goout", "3-date-plan", lambda: pg.evaluate("document.querySelector('.plan').scrollIntoView({block:'center'})"))
        snap("#/act/running-club", "4-activity")
        snap("#/goout", "5-place", lambda: pg.click('.item[data-act="place"] >> nth=0'))
        snap("#/grow/tracker", "6-tracker")
        pg.close()
    b.close()
print("screenshots done")
