import os, sys, json
from playwright.sync_api import sync_playwright

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "www"))
OUT = os.path.join(os.path.dirname(__file__), "shots"); os.makedirs(OUT, exist_ok=True)
URL = "file://" + ROOT + "/index.html"
errors = []

def answer(page, values):
    """values: list of answers; a list means multi-select then Next"""
    for v in values:
        if isinstance(v, list):
            for x in v: page.click(f"[data-act=\"quiz-opt\"][data-v='\"{x}\"']")
            page.click('[data-act="quiz-next"]')
        else:
            val = f'"{v}"' if isinstance(v, str) else str(v)
            page.click(f"[data-act=\"quiz-opt\"][data-v='{val}']")
        page.wait_for_timeout(330)

with sync_playwright() as p:
    b = p.chromium.launch()
    ctx = b.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=2, is_mobile=True, has_touch=True, locale="en-US")
    page = ctx.new_page()
    page.on("pageerror", lambda e: errors.append("pageerror: " + str(e)))
    page.on("console", lambda m: errors.append("console: " + m.text) if m.type == "error" else None)
    shot = lambda n: (page.wait_for_timeout(300), page.screenshot(path=os.path.join(OUT, n + ".png")))
    st = lambda: page.evaluate("JSON.parse(localStorage.getItem('needek.v1') || 'null')")

    page.goto(URL); shot("01-welcome")
    page.click('[data-act="set-lang"][data-l="az"]'); assert "Dili seç" in page.inner_text("#view")
    page.click('[data-act="set-lang"][data-l="en"]')
    page.click('[data-act="begin"]'); page.wait_for_timeout(300); shot("02-start")
    assert page.locator(".intent").count() == 8 and "What do you want to do?" in page.inner_text("#view")

    # 1) Meet new people: night owl, talks & games, some energy, cheap
    page.click('[data-act="start-intent"][data-i="people"]'); shot("03-people-q1")
    answer(page, [["talk"], "easy", "any", "any", "e", 1]); shot("04-people-results")
    top = page.locator(".item h3").all_inner_texts()[:5]; print("Meet people (night owl, talks):", top)
    assert "Go to a book club" not in top[:2], top
    assert any(x in " ".join(top[:3]) for x in ["quiz night", "Language exchange", "meetups", "Board game"]), top

    # 2) Hobby, the user's case: night owl + make friends + meeting people
    page.click('.tabbar a[data-tab="foryou"]'); page.click('[data-act="start-intent"][data-i="hobby"]')
    answer(page, ["any", 1, "b", ["social"], 3, 2, "friends", "e"]); shot("05-hobby-results")
    top = page.locator(".item h3").all_inner_texts()[:5]; print("Hobby (night owl, friends, meeting people):", top)
    assert top[0] != "Go to a book club", top

    # 3) Sightseeing route + Culture
    page.click('.tabbar a[data-tab="foryou"]'); page.click('[data-act="start-intent"][data-i="sights"]')
    answer(page, ["city", "m"]); shot("06-sights-results")
    names = page.locator(".item h3").all_inner_texts(); print("Sights (city, half day):", names)
    assert len(names) >= 5 and page.locator('a[href*="google.com/maps/dir"]').count() == 1
    page.click('.tabbar a[data-tab="foryou"]'); page.click('[data-act="start-intent"][data-i="culture"]')
    answer(page, [["t", "m"], "f", 3]); shot("06b-culture-results")
    names = page.locator(".item h3").all_inner_texts(); print("Culture (theatres+museums):", names[:8])
    assert any("Opera" in n for n in names) and not any("Philharmonic" in n or "Mugham" in n for n in names)
    page.click('.tabbar a[data-tab="foryou"]'); page.click('[data-act="start-intent"][data-i="eat"]')
    answer(page, ["d", "it", "any", "e", 3]); shot("06c-eat-results")
    names = page.locator(".item h3").all_inner_texts(); print("Eat (date, Italian, dinner):", names)
    assert names and names[0] in ("Giardino", "Siena") and "Pasta time" in page.inner_text("#view")
    page.click('.tabbar a[data-tab="foryou"]'); page.click('[data-act="start-intent"][data-i="eat"]')
    answer(page, ["f", "az", "cozy", "m", 1]); names = page.locator(".item h3").all_inner_texts(); print("Eat (friends, Azerbaijani, cheap lunch):", names)
    assert names and names[0] == "Sehrli Təndir"
    assert not any(n in names for n in ["Teleqüllə Restaurant", "Sky Grill", "Gate 25", "13 Restaurant", "Sumakh"]), names
    # "Open now only" on results: toggles, never adds places, and every card left is open or has no hours
    before = page.locator(".item").count(); page.click('[data-act="res-open"]'); page.wait_for_timeout(200)
    assert page.locator('[data-act="res-open"].on').count() == 1 and page.locator(".item").count() <= before
    assert page.locator(".item .closed-now").count() == 0
    page.click('[data-act="res-open"]'); page.wait_for_timeout(200); assert page.locator(".item").count() == before
    calm = ["Barakat Uzbek Taste", "Rustaveli Georgian Restaurant"]
    for ans, want in [(["d", "world", "any", "e", 3], True), (["d", "world", "any", "n", 3], False), (["d", "world", "lively", "e", 3], False)]:
        page.click('.tabbar a[data-tab="foryou"]'); page.click('[data-act="start-intent"][data-i="eat"]')
        answer(page, ans); names = page.locator(".item h3").all_inner_texts(); print("Eat", ans, names[:5])
        assert all(c in names[:3] for c in calm) if want else not any(c in names for c in calm), names

    # 4) Habit
    page.click('.tabbar a[data-tab="foryou"]'); page.click('[data-act="start-intent"][data-i="habit"]')
    answer(page, ["relax", 15, "e", "h", "forget"]); shot("07-habit-results")
    assert "Tip for you" in page.inner_text("#view")
    page.click('[data-act="add-habit"] >> nth=0'); assert len(st()["habits"]) == 1

    # 5) Go somewhere -> Go out tab with the filters set and a plan
    page.click('.tabbar a[data-tab="foryou"]'); page.click('[data-act="start-intent"][data-i="goout"]')
    answer(page, ["d", "e", ["romantic", "view"], 3]); shot("08-goout")
    s = st()["go"]; assert s["occ"] == "d" and s["time"] == "e" and s["vibes"] == ["romantic", "view"], s
    assert "#/goout" in page.url and page.locator(".plan .step").count() >= 2

    # For you shows saved picks; language switch; place sheet; tracker; reset
    page.click('.tabbar a[data-tab="foryou"]'); shot("09-foryou")
    v = page.inner_text("#view").lower(); assert "to meet new people" in v and "hobbies for you" in v
    page.click('[data-act="lang"]'); shot("10-foryou-az"); assert "Nə etmək istəyirsən?" in page.inner_text("#view")
    page.click('.tabbar a[data-tab="goout"]'); page.click('.item[data-act="place"] >> nth=0'); page.click('.sheet [data-act="save-p"]'); page.click('.sheet [data-act="share-p"]')
    assert len(st()["saved"]["p"]) == 1
    page.click('.sheet-backdrop', position={"x": 20, "y": 20})
    page.click('[data-act="go-indoor"][data-v="1"]'); assert st()["go"]["indoor"] is True
    assert "Seaside Boulevard" not in page.inner_text("#view") and "Gobustan" not in page.inner_text("#view")
    if page.query_selector('[data-act="share-plan"]'): page.click('[data-act="share-plan"]')
    page.click('[data-act="go-indoor"][data-v="0"]'); assert st()["go"]["indoor"] is False
    page.click('[data-act="go-open"]'); assert st()["go"]["openNow"] is True
    page.click('[data-act="go-open"]'); assert st()["go"]["openNow"] is False
    page.click('[data-act="near"]'); page.wait_for_timeout(300)
    page.click('.tabbar a[data-tab="grow"]'); page.click('[data-act="grow-tab"][data-v="tracker"]'); page.click('[data-act="toggle-habit"][data-i="0"]')
    assert "1 🔥" in page.inner_text(".habit >> nth=0")
    page.reload(); page.wait_for_timeout(300); assert st()["lang"] == "az"
    page.click('.tabbar a[data-tab="saved"]'); page.click('[data-act="reset"]'); page.click('[data-act="confirm"]'); page.wait_for_timeout(300)
    assert "Nə Edək?" in page.inner_text("#view") and st()["profile"] is None
    b.close()

print("ERRORS:", errors or "none")
sys.exit(1 if errors else 0)
