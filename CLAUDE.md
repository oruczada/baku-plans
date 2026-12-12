# Nə Edək? — notes for Claude

Android app (Capacitor) that suggests things to do in Baku, in English and Azerbaijani. Owner: oruczada (based in Baku). App id `com.needek.app`. Public contact email (privacy policy, Play Console): needek606@gmail.com.

## How to work in this repo (owner's standing rules)

Keep token use low. Do these **by default**, without being asked:

- **Don't** download or send the APK, republish the preview artifact, or take and review screenshots. Do them only when the owner asks ("send the APK", "update the preview", "show me").
- When a change is done: run the e2e test, `npx cap sync android`, commit, push, and stop. Pushing triggers CI, which builds the APK to the stable link below, so the owner can install it himself.
- Don't poll CI unless asked. Commits that touch only docs get `[skip ci]` in the message.
- Don't hunt for photos on the web unless asked. Use photos the owner sends.
- Keep replies short: what changed and anything that needs his input.
- Still ask first when he says "answer first" / "tell me first", or when it's unclear which category something belongs in.
- Check that a place is open to the public before adding it.

APK (latest CI build): https://github.com/oruczada/baku-plans/releases/download/test-build/needek-test.apk
Preview artifact (only when asked): slug `9d4b3d65-8394-4ea8-82b3-c9e6316575d7`. Republish with publish_files in patch mode, sending only the changed `www/` files with their `as` path (e.g. `js/app.js`).

## Layout

Everything is in `www/` (vanilla JS, no build step):

- `js/places.js`: `window.PLACES`, all places.
- `js/content.js`: `ACTIVITIES`, `HABITS`, `HOBBIES`, `INTENTS`, and `QUIZZES` (the questions for each start option).
- `js/app.js`: ranking, routes (`#/foryou`, `#/goout`, `#/grow`, `#/saved`, `#/act/<id>`, `#/quiz/<intent>`, `#/results/<intent>`), the `T` strings [EN, AZ], personas, and tips.
- `js/photos.js`: `window.PHOTOS[id] = {a: author, l: licence, u: source url}`. Photos the owner sends get empty fields (no caption shown).
- `img/places/<id>.jpg` (800 px wide) and `<id>-s.jpg` (144 px square).
- `js/config.js`: stays empty in git. CI fills the Maps key from the `MAPS_EMBED_KEY` secret. **Never commit keys.** `signing/` is gitignored.

Opening hours drive `openState`/`openLabel` in app.js: every place card shows "Open now · until 22:00" or "Closed now · opens tomorrow 10:00", the Go out tab has an "Open now only" filter, and the eat/culture/explore results pages have an "Open now only" chip (places with no `h` always stay). The results chip and the times on cards were added 12 Dec 2026 after a misunderstanding (the owner only asked what it meant); keep them unless he asks to remove them (revert commit ae8360d).

The start-screen options (INTENTS) are goout, eat, fun, people, hobby, sights, and culture, plus habit. "Where to eat?" (eat) asks who, cuisine, mood, time and budget, and ranks restaurants (`cat: "food"` or `also` food) with `rankEat` in app.js.

## Adding a place

Copy an existing entry in `places.js`. The fields are:

- `id`
- `name` and `desc`: [EN, AZ] pairs
- `cat`, `area`
- `budget`: 1–3
- `time`, `occ`, `vibes`
- `q`: the exact Google Maps search text
- `gem`: optional, true for a less-known place
- `kind`: optional, only for culture: m museum, h historic, t theatre, g gallery
- `also`: optional extra categories, e.g. Baku Book Center is `cat: "cafe", also: ["culture", "shop"]`. The card shows all of them and the day plan uses them. `shop` (Shop) exists only as an extra category so far.
- `cuisine`: restaurants only: az Azerbaijani, it Italian, grill steak & grill, world anything else. Used by the "Where to eat?" quiz; give every new restaurant one.
- `calm`: optional, 1 = fine for dates but never for nightlife: hidden when the time is late night or the mood/vibe is lively (Go out filters and "Where to eat?"), and ranked a bit higher for "Something different" dates. Set for Barakat and Rustaveli (owner, 11 Dec 2026).
- `out`: optional, 1 marks an outdoor place by hand. Views, walks, out-of-town trips and anything with the "outdoors" vibe already count as outdoor and are hidden by the "Indoor only" filter.
- `ll`: exact location `[lat, lng]`; `cid`: the Google Maps id `"0x…:0x…"` (the `!1s` part of a Maps place URL). A place with branches has a list of each, in the same order. With `ll` the map, directions and "Nearest first" use the exact pin; with `cid` the "open in Maps" and share links open the exact listing.
- `h`: opening hours from Google Maps. `"09:00-22:00"` for every day, or a list Monday..Sunday where `""` is closed and `"24h"` is open all day. Closing at or before opening means past midnight. Leave `h` out when Google has no hours or they look wrong; "Open now only" then keeps the place.

Concert halls (Philharmonic, Mugham Center) are Culture with `kind: "t"` (owner's decision, 7 Dec 2026; this replaces the old "concerts are not in Culture" rule). The Church of the Saviour (organ-hall) is Culture (Historic). Pubs, bars and live-music bars (JazzBaku, ETUD…) stay in Bars & music.

Category review with the owner (7 Dec 2026): places 1–60 in `places.js` order are checked. Continue from #61, 10 at a time.

## Adding an activity

Copy an existing entry in `content.js` ACTIVITIES. `grp` is the list of groups it appears in:

- h = Hobbies
- p = Meet people
- d = Daytime fun
- n = Night fun

The owner decided these groups himself. Don't move activities between groups without asking.

Other fields: `i` (interests, including sport and fight), `soc`, `talk`, `club`, `when`, `budget`.

## Commands

```sh
export PATH=/home/claude/node24/node_modules/node/bin:$PATH   # if node is missing: install Node 22+
python3 test/e2e.py                 # expect "ERRORS: none" (needs playwright; if pip installs a newer playwright than the cached browser, symlink /opt/pw-browsers/chromium_headless_shell-<new> to the installed one)
npx cap sync android
git -c user.name="oruczada" -c user.email="oruczada@users.noreply.github.com" commit -m "..."
git push
```

Other scripts:

- `tools/make_assets.py`: icons, splash, store graphics.
- `tools/make_screenshots.py`: store screenshots, only when asked.

## Still open

Waiting on the owner:

- **Teleqüllə and Gate 25**: Google shows both as permanently closed. They were removed on 11 Dec 2026, then put back at the owner's request; keep or remove is still his decision. Don't touch them until he says.
- **Taza Bazaar** shows "Temporarily closed" on Google (11 Dec 2026). Left in. Taza Bazaar and Green Market (Yashil Bazaar) may be removed later because they don't fit any section; ask before removing.
- **Duplicate:** old-city-workshop and ali-shamsi are the same Google listing (Workshop Ali Shamsi, owner 11 Dec 2026), described twice: a paid plate-painting/clay class (Fun) and the artist's house, free to drop in (Culture). Both share one pin; ask the owner whether to merge and which text to keep.
- **Category review:** places 1–60 in `places.js` order are checked; continue from #61, 10 at a time. #61–70 were proposed on 7 Dec 2026 (all looked right; Nar & Sharab might be Food rather than Café) and the owner said "later".
- **Missing pins:** ezraider, demir-yumruq-boxing (Gafur Rashad branch), dancefloor-baku: not found on Maps by name, ask the owner for links. quiet-beaches: the owner will decide later.
- **Photos:** 88 of 127 places have no photo; the owner can send photos. Before production (not the closed test), these photos came from Google Maps listings and must be replaced with the owner's own or removed: selfieland, calipso-pub, myrrhbearers-cathedral, united-coffee, ramana-castle (restore the Wikimedia one by Röyal Babayev from git history), gala-museum, waste-to-art, natural-history-museum, restaurant-13, alp-climbing, coffeebear.

Data notes:

- Exact location: 123 of 127 places have `ll`; 83 have hours. Hours were left out where Google's looked wrong (e.g. "open 24 hours" for Sehrli Təndir, Malacannes, Ulduz paintball, Archangel Michael church; Mugham Center, Hayal Kahvesi).
- demir-yumruq-yb has only a dropped pin from the owner (no Maps listing, so no `cid`).
- Mado uses the Nizami Street branch (owner, 11 Dec 2026).
- bina-horse is "Bakı Atçılıq Mərkəzi" (owner's link, 11 Dec 2026). Its Google listing is mislabelled "Ağıllı Bala montessori mərkəzi" with garbled hours, so the app keeps its own name and no `h`.
- Submachine JJ's Google listing is now at Shafayat Mehdiyev St; the pin follows Google.
- Blueplanet kitesurfing is outside Baku (Shuraabad, Khizi); its area and text say so.

For Play Store release:

- Signing: upload key made 7 Dec 2026 (alias `needek-upload`); the owner keeps `needek-upload-key.jks` + `SIGNING-KEY-SECRETS.txt`; the 4 secrets are in GitHub. Each push also builds the signed `needek-play-store-aab` artifact.
- Play Console setup
- Privacy policy is live: https://oruczada.github.io/baku-plans/privacy-policy.html (GitHub Pages from main /docs)

## Recent changes (7–12 Dec 2026)

- "Where to eat?" quiz (who, cuisine, mood, time, budget). Budget and company are hard filters: nothing over budget, nothing for the wrong company.
- Restaurants added: Özdad Lahmacun (cheap, friends or solo only, not dates), Barakat Uzbek Taste and Rustaveli Georgian Restaurant (mid-range, `calm`: fine for dates, never for nightlife, top picks for "Something different" dates).
- Pins and hours for almost every place; CinemaPlus removed.
- "Open now only" chip on results and opening/closing times on cards (see Layout).

## Improvement ideas (proposed to the owner 12 Dec 2026, not approved yet)

1. Data: more restaurants (only 17, with 3 cheap, 2 Italian, 2 grill; ask the owner for names or Maps links), photos, the open items above.
2. Features: search by place name; a map view of results; more "Where to eat?" options (vegetarian, outdoor seating, kid-friendly).
3. UX: when only 1–2 results match, say so and suggest loosening one answer; split "Something different" into real cuisines once there are enough restaurants.
4. Performance: place photos total 3.4 MB; compress them further for a lighter APK.

## Decided, don't add

- St Gregory the Illuminator's Church: closed to visitors.
- Palace of Happiness: a wedding venue with no visitor hours.
- Questomania (escape rooms): closed, removed 7 Dec 2026.
- CinemaPlus "Azerbaijan" cinema: removed for now by the owner, 11 Dec 2026.
