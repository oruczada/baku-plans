import os, sys
from playwright.sync_api import sync_playwright

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "www"))
OUT = os.path.join(os.path.dirname(__file__), "shots"); os.makedirs(OUT, exist_ok=True)
URL = "file://" + ROOT + "/index.html"
errors = []

with sync_playwright() as p:
    b = p.chromium.launch()
    ctx = b.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=2, is_mobile=True, has_touch=True, locale="en-US")
    page = ctx.new_page()
    page.on("pageerror", lambda e: errors.append("pageerror: " + str(e)))
    page.on("console", lambda m: errors.append("console: " + m.text) if m.type == "error" else None)
    shot = lambda n: (page.wait_for_timeout(300), page.screenshot(path=os.path.join(OUT, n + ".png")))
    st = lambda: page.evaluate("JSON.parse(localStorage.getItem('needek.v1') || 'null')")

    page.goto(URL); shot("01-welcome")
    assert "Nə Edək?" in page.inner_text("#view")
    page.click('[data-act="set-lang"][data-l="az"]'); assert "Dili seçin" in page.inner_text("#view")
    page.click('[data-act="set-lang"][data-l="en"]')

    # Quiz
    page.click('[data-act="go"][data-to="#/quiz"]'); shot("02-quiz")
    answers = ["m", 2, "o", None, 1, 2, "friends", "e"]
    for i, a in enumerate(answers):
        if a is None:
            for v in ["social", "nature", "compete"]:
                page.click(f'[data-act="quiz-opt"][data-v=\'"{v}"\']')
            shot("03-quiz-multi")
            page.click('[data-act="quiz-next"]')
        else:
            val = f'"{a}"' if isinstance(a, str) else str(a)
            page.click(f"[data-act=\"quiz-opt\"][data-v='{val}']")
            page.wait_for_timeout(350)
    page.wait_for_timeout(300)
    s = st(); assert s["onboarded"] and s["profile"]["goal"] == "friends" and s["profile"]["interests"] == ["social", "nature", "compete"], s["profile"]
    shot("04-foryou")
    top = page.inner_text(".item h3 >> nth=0"); print("Top pick:", top)
    assert "running" in top.lower() or "football" in top.lower() or "hike" in top.lower(), top

    # Activity detail
    page.click(".item >> nth=0"); shot("05-activity")
    assert page.locator('a.btn.sea[href*="google.com/maps/search"]').count() == 1
    page.click('[data-act="save-a"]'); assert len(st()["saved"]["a"]) == 1

    # Go out
    page.click('.tabbar a[data-tab="goout"]'); shot("06-goout")
    assert page.locator(".plan .step").count() == 3
    page.click('[data-act="go-vibe"][data-v="view"]'); page.click('[data-act="go-budget"][data-v="0"]'); shot("07-goout-filtered")
    names = page.locator(".item h3").all_inner_texts(); print("Free + view for date:", names)
    assert names and all(n for n in names)
    page.click('[data-act="go-budget"][data-v="3"]'); page.click('[data-act="go-vibe"][data-v="view"]')
    page.click('[data-act="go-occ"][data-v="k"]')
    page.click('.item[data-act="place"] >> nth=0'); shot("08-place-sheet")
    page.click('.sheet [data-act="save-p"]'); assert len(st()["saved"]["p"]) == 1
    page.click('.sheet-backdrop', position={"x": 20, "y": 20})
    page.click('[data-act="shuffle-plan"]')

    # Grow
    page.click('.tabbar a[data-tab="grow"]'); shot("09-grow-habits")
    page.click('[data-act="add-habit"] >> nth=0')
    page.click('[data-act="grow-tab"][data-v="hobbies"]'); page.click("details >> nth=0"); shot("10-grow-hobbies")
    page.click('[data-act="add-hobby"] >> nth=0')
    page.click('[data-act="grow-tab"][data-v="tracker"]')
    page.click('[data-act="toggle-habit"][data-i="0"]'); shot("11-tracker")
    assert "1 🔥" in page.inner_text(".habit >> nth=0")
    page.click('[data-act="new-habit"]'); page.fill("#hb-name", "Walk <b>dog</b>"); page.click('[data-act="create-habit"]')
    assert page.locator(".habit").count() == 3 and "<b>dog</b>" in page.inner_text("#view")

    # Saved + language switch
    page.click('.tabbar a[data-tab="saved"]'); shot("12-saved")
    assert page.locator(".item").count() == 2
    page.click('[data-act="lang"]'); shot("13-saved-az")
    assert "Seçilmişlər" in page.inner_text("#topbar")
    page.click('.tabbar a[data-tab="foryou"]'); shot("14-foryou-az")
    page.click('.tabbar a[data-tab="goout"]'); shot("15-goout-az")

    # Reload keeps everything
    page.reload(); page.wait_for_timeout(300)
    assert st()["lang"] == "az" and len(st()["habits"]) == 3
    # Reset
    page.click('.tabbar a[data-tab="saved"]'); page.click('[data-act="reset"]'); page.click('[data-act="confirm"]'); page.wait_for_timeout(300)
    assert "Nə Edək?" in page.inner_text("#view") and st()["profile"] is None
    # Skip path
    page.click('[data-act="skip-onboard"]'); page.wait_for_timeout(300); assert "#/goout" in page.url
    page.click('.tabbar a[data-tab="foryou"]'); shot("16-foryou-noquiz")
    b.close()

print("ERRORS:", errors or "none")
sys.exit(1 if errors else 0)
