(function () {
  "use strict";

  /* ---------- Text (English, Azerbaijani) ---------- */
  const T = {
    tabForYou: ["For you", "Sənin üçün"], tabGoOut: ["Go out", "Hara gedək?"], tabGrow: ["Grow", "İnkişaf"], tabSaved: ["Saved", "Saxlananlar"],
    tagline: ["What should we do today? Activities, places in Baku and new habits, picked for you.", "Bu gün nə edək? Sənə uyğun məşğuliyyətlər, Bakıda gedəsi yerlər və yeni vərdişlər bir yerdə."],
    chooseLang: ["Choose your language", "Dili seç"], startQuiz: ["Take the 1-minute quiz", "1 dəqiqəlik testi keç"], justExplore: ["Skip, just explore", "Keç, sadəcə baxacağam"],
    next: ["Next", "Davam"], back: ["Back", "Geri"], seeResults: ["See my picks", "Nəticəyə bax"], seeAll: ["See all", "Hamısı"], question: ["Question", "Sual"], of: ["of", "/"],
    quizCtaTitle: ["Find what suits you", "Sənə nə uyğundur?"], quizCtaText: ["Answer 8 quick questions and get activities, clubs and hobbies that fit you.", "8 qısa suala cavab ver, sənə uyğun məşğuliyyətləri, klubları və hobbiləri göstərək."],
    topPicks: ["Your top picks", "Sənə ən uyğun olanlar"], retake: ["Retake quiz", "Testi yenidən keç"], somethingNew: ["Something different", "Bəlkə bunları sınayasan?"],
    matchFor: ["Picked for you because", "Niyə sənə uyğundur"], howToStart: ["How to start", "Haradan başlamalı"], findNearMe: ["Find near me", "Yaxınlıqda tap"],
    save: ["Save", "Yadda saxla"], saved: ["Saved", "Saxlanıb"], whereInBaku: ["Where in Baku", "Bakıda harada"], openMap: ["Map", "Xəritədə aç"],
    occasion: ["Who's going?", "Kimlə gedirsən?"], budget: ["Budget", "Büdcə"], when: ["When", "Nə vaxt?"], vibe: ["Vibe", "Ab-hava"],
    planTitle: ["Plan my outing", "Mənə plan hazırla"], planSub: ["A 3-step plan based on your filters", "Seçimlərinə uyğun 3 addımlı plan"], shuffle: ["Shuffle", "Başqa variant"],
    stepStart: ["Start", "Başla"], stepEat: ["Eat & drink", "Yemək"], stepEnd: ["Finish", "Sonda"],
    results: ["Places", "Məkanlar"], noResults: ["No places match. Try removing a filter or two.", "Uyğun yer tapılmadı. Bir-iki filtri söndür."], surprise: ["Surprise me", "Təsadüfi seç"],
    any: ["Any", "Fərqi yoxdur"], free: ["Free", "Pulsuz"], anyTime: ["Any time", "Fərqi yoxdur"],
    habits: ["Habits", "Vərdişlər"], hobbies: ["Hobbies", "Hobbilər"], tracker: ["My tracker", "İzləmə"],
    habitsFor: ["Habits that fit your goal", "Hədəfinə uyğun vərdişlər"], addToTracker: ["Add to tracker", "İzləməyə başla"], added: ["In tracker", "İzlənilir"],
    firstWeek: ["Your first week", "İlk həftə planı"], practise: ["Practise", ""], trackerEmpty: ["No habits yet", "Hələ vərdiş əlavə etməmisən"],
    trackerEmptyText: ["Add habits from the Habits tab, or create your own.", "Vərdişlər bölməsindən seç, ya da özün yarat."], newHabit: ["New habit", "Yeni vərdiş"],
    habitName: ["Habit name", "Vərdişin adı"], create: ["Create", "Əlavə et"], dayStreak: ["day streak", "gün ardıcıl"], remove: ["Remove", "Sil"],
    savedPlaces: ["Saved places", "Saxladığın yerlər"], savedActs: ["Saved activities", "Saxladığın məşğuliyyətlər"], nothingSaved: ["Nothing saved yet", "Hələ heç nə saxlamamısan"],
    nothingSavedText: ["Tap the heart on any place or activity to keep it here.", "Bəyəndiyin yerdə və ya məşğuliyyətdə ürəyə toxun, burada görünəcək."],
    settings: ["Settings", "Ayarlar"], language: ["Language", "Dil"], resetAll: ["Delete all my data", "Bütün məlumatlarımı sil"],
    resetConfirm: ["Delete everything? Your quiz answers, saved places and habits will be erased.", "Hamısı silinsin? Test cavabların, saxladığın yerlər və vərdişlər silinəcək."],
    cancel: ["Cancel", "Ləğv et"], delete: ["Delete", "Sil"],
    about: ["Places, prices and opening hours change. Check before you go. Everything you save stays on this phone.", "Məkanlar, qiymətlər və iş saatları dəyişə bilər, getməzdən əvvəl yoxla. Saxladığın hər şey yalnız bu telefonda qalır."],
    relatedPlaces: ["Places for this", "Harada etmək olar"], goal: ["Goal", "Hədəf"], close: ["Close", "Bağla"], doneToday: ["Done today", "Bu gün etdim"],
    whyHabit: ["Why it helps", "Nə xeyri var"], morning: ["Morning", "Səhər"], evening: ["Evening", "Axşam"], anyDay: ["Any time", "İstənilən vaxt"],
    soloOk: ["Great solo", "Tək də olar"], smallOk: ["Good for 1–2 people", "1–2 nəfərlə ideal"], groupOk: ["Great in a group", "Kompaniya ilə əla"],
    outdoors: ["Outdoors", "Açıq hava"], indoors: ["Indoors", "Qapalı yer"], lowCost: ["Low cost", "Ucuz"],
    directions: ["Directions", "Marşrut"], share: ["Share", "Paylaş"], copied: ["Copied. Paste it in a chat", "Kopyalandı. Söhbətə yapışdır"], sharePlanHead: ["My plan for today", "Bu günkü planım"], sharedVia: ["From the Nə Edək? app", "Nə Edək? tətbiqindən"],
    rightNow: ["Right now", "Hal-hazırda"], openOnly: ["Open now only", "Yalnız açıq olanlar"], noneOpen: ["Nothing that matches is open right now. Turn off \"Open now only\" to see all.", "Uyğun yerlərdən heç biri hazırda açıq deyil. Hamısını görmək üçün \"Yalnız açıq olanlar\"ı söndür."], nearFirst: ["Nearest first", "Ən yaxın əvvəl"], locating: ["Finding your location…", "Yerin müəyyənləşdirilir…"], noLocation: ["Couldn't get your location. Turn on location and try again.", "Yerini tapmaq olmadı. Məkanı (location) aç və yenidən yoxla."],
    openNow: ["Open now", "İndi açıqdır"], closedNow: ["Closed now", "İndi bağlıdır"], untilT: ["until {t}", "{t}-dək"], opensT: ["opens {d}{t}", "açılır: {d}{t}"], allDay: ["24 hours", "24 saat"], tomorrow: ["tomorrow ", "sabah "],
    placesToSee: ["Places to see", "Görməli yerlər"], suggestedRoute: ["Suggested route", "Tövsiyə olunan marşrut"],
    weather: ["Weather", "Hava"], anyWeather: ["Any weather", "İstənilən hava"], indoorOnly: ["Indoor only (wind or rain)", "Yalnız qapalı (külək və ya yağış)"], photo: ["Photo", "Foto"], routeOnMap: ["Open the whole route in Maps", "Bütün marşrutu xəritədə aç"], thrillTag: ["Adrenaline", "Adrenalin"], chillTag: ["Calm and easy", "Sakit və rahat"], createTag: ["Creative", "Yaradıcı"], tipTitle: ["Tip for you", "Sənə məsləhət"], shyOk: ["Easy to join if you're shy", "Utancaqlar üçün də rahat"],
    sameFaces: ["Same faces every week", "Hər həftə eyni simalar"], noCommit: ["No commitment", "Öhdəliksiz"], whatToDo: ["What do you want to do?", "Nə etmək istəyirsən?"], letsGo: ["Let's start", "Başlayaq"],
    hobbyPicks: ["Hobbies for you", "Sənə uyğun hobbilər"], peoplePicks: ["To meet new people", "Yeni tanışlıqlar üçün"], answerAgain: ["Answer again", "Yenidən cavabla"],
    basedOn: ["Based on your answers", "Cavablarına əsasən"], seeAllPlaces: ["See all places", "Bütün məkanlara bax"], meetPeople: ["Great for meeting people", "Tanış olmaq üçün ideal"],
    eveningOk: ["Happens in the evenings", "Axşamlar keçirilir"], nightOk: ["Good for night owls", "Gecə quşları üçün"], morningOk: ["Good in the mornings", "Səhər saatlarına uyğun"],
    gemTag: ["Lesser-known", "Az bilinən"], noMatches: ["Nothing matched. Try answering a bit differently.", "Uyğun bir şey tapılmadı. Bir az fərqli cavabla."], moreOnMap: ["More options in Baku", "Bakıda başqa variantlar"], moreOnMapSub: ["Live results from Google Maps", "Google Maps-dən canlı nəticələr"], loadingMap: ["Loading map…", "Xəritə yüklənir…"], mapOffline: ["Map needs internet", "Xəritə üçün internet lazımdır"],
    summerOnly: ["Summer", "Yayda"], winterOnly: ["Winter", "Qışda"], midUnder: ["Mid-range & under", "Orta və ucuz"]
  };
  const OCC = { d: ["Date", "Görüş"], f: ["Friends", "Dostlar"], s: ["Solo", "Tək"], k: ["Family", "Ailə"] };
  const TIMES = { m: ["Daytime", "Gündüz"], e: ["Evening", "Axşam"], n: ["Late night", "Gecə"] };
  const VIBES = { romantic: ["Romantic", "Romantik"], cozy: ["Cosy", "Rahat"], view: ["Great view", "Mənzərəli"], lively: ["Lively", "Canlı"], quiet: ["Quiet", "Sakit"],
    active: ["Active", "Aktiv"], fancy: ["Fancy", "Dəbdəbəli"], culture: ["Culture", "Mədəni"], outdoors: ["Outdoors", "Açıq hava"], creative: ["Creative", "Yaradıcı"] };
  const CATS = { view: ["View", "Mənzərə"], walk: ["Walk", "Gəzinti"], culture: ["Culture", "Mədəniyyət"], music: ["Bars & music", "Bar və musiqi"], food: ["Restaurant", "Restoran"],
    cafe: ["Café", "Kafe"], fun: ["Fun", "Əyləncə"], family: ["Family", "Ailəvi"], trip: ["Out of town", "Şəhərdən kənar"], active: ["Sport", "İdman"], shop: ["Shop", "Mağaza"] };
  const CAT_STYLE = { view: ["#DDF1F0", "#0F7A80"], walk: ["#E3F3DF", "#2F7D32"], culture: ["#ECE6FA", "#6247AA"], music: ["#E5E9FB", "#3949AB"], food: ["#FFE6DC", "#C43A17"],
    cafe: ["#F3E7DA", "#8A5A2B"], fun: ["#FCE4EF", "#B0306A"], family: ["#FFF1D2", "#A86A00"], trip: ["#DDEFF7", "#1C6E8C"], active: ["#E3F3DF", "#2F7D32"], shop: ["#F7E6F1", "#9C2F72"] };
  const ICONS = {
    view: "M3 19l6-9 4 6 3-4 5 7z", walk: "M12 3l6 9h-4l4 6H6l4-6H6z M12 18v3",
    culture: "M3 10l9-6 9 6 M5 10v8 M9.5 10v8 M14.5 10v8 M19 10v8 M3 20h18", music: "M9 18V5l11-2v13 M6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M17 19a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
    food: "M7 3v8 M4 3v5a3 3 0 0 0 6 0V3 M7 11v10 M17 3c-2 2-3 5-3 8h3v10", cafe: "M4 8h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6z M17 10h2a2 2 0 0 1 0 4h-2 M8 3v2 M12 3v2",
    fun: "M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z", family: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M8.5 14a4 4 0 0 0 7 0 M9 9.5h.01 M15 9.5h.01",
    trip: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M15.5 8.5l-2 5-5 2 2-5z", active: "M13 2L4 14h7l-1 8 9-12h-7z",
    shop: "M5 8h14l-1.5 12h-11z M9 8V6a3 3 0 0 1 6 0v2",
    share: "M18 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M6 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M18 22a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M8.6 13.5l6.8 4 M15.4 6.5l-6.8 4",
    act: "M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z", heart: "M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z",
    pin: "M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z M12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z", back: "M15 18l-6-6 6-6",
    check: "M5 12.5l4.5 4.5L19 7.5", plus: "M12 5v14M5 12h14", shuffle: "M4 7h3c5 0 5 10 10 10h3 M17 4l3 3-3 3 M4 17h3c1.6 0 2.7-1 3.6-2.3 M17 20l3-3-3-3 M13.4 9.3C14.3 8 15.4 7 17 7h3",
    gear: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.8 1.2V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-2.9-1.2l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.7 1.7 0 0 0 3 14H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.2-2.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.7 1.7 0 0 0 10 3V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 2.9 1.2l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1A1.7 1.7 0 0 0 21 10h.1a2 2 0 1 1 0 4H21a1.7 1.7 0 0 0-1.6 1z",
    d: "M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z", f: "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M2 21v-1a6 6 0 0 1 12 0v1 M16 3.1a4 4 0 0 1 0 7.8 M22 21v-1a6 6 0 0 0-4-5.7",
    s: "M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M5 21v-1a7 7 0 0 1 14 0v1", k: "M7 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M17 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M3 21v-6a4 4 0 0 1 8 0v6 M13 21v-6a4 4 0 0 1 8 0v6 M12 21v-3"
  };
  const icon = (k, extra) => '<svg viewBox="0 0 24 24"' + (extra || "") + '><path d="' + ICONS[k] + '"/></svg>';

  /* ---------- Storage ---------- */
  const KEY = "needek.v1";
  const DEFAULT = { v: 1, lang: null, onboarded: false, profile: null, saved: { p: [], a: [] }, habits: [], go: { occ: "d", budget: 3, time: "any", vibes: [] } };
  const clone = (o) => JSON.parse(JSON.stringify(o));
  function load() {
    try {
      const s = JSON.parse(localStorage.getItem(KEY) || "null");
      if (!s) return clone(DEFAULT);
      return Object.assign(clone(DEFAULT), s, { saved: Object.assign({ p: [], a: [] }, s.saved || {}), go: Object.assign(clone(DEFAULT.go), s.go || {}) });
    } catch (e) { return clone(DEFAULT); }
  }
  let S = load();
  if (!S.lang) S.lang = /^az/i.test(navigator.language || "") ? "az" : "en";
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }

  /* ---------- Helpers ---------- */
  const $ = (s, r) => (r || document).querySelector(s);
  const L = () => (S.lang === "az" ? 1 : 0);
  const t = (k) => (T[k] ? T[k][L()] : k);
  const tx = (pair) => (Array.isArray(pair) ? pair[L()] : pair);
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const PRICES = [["Free", "Pulsuz"], ["Cheap", "Ucuz"], ["Mid-range", "Orta"], ["Pricey", "Baha"]];
  const price = (b) => tx(PRICES[b]);
  function actCat(a) {
    if (a.i.includes("food")) return "food";
    if (a.i.includes("music") || (a.i.includes("arts") && !a.i.includes("create"))) return "music";
    if (a.i.includes("create")) return "fun";
    if (a.e >= 2) return "active";
    if (a.i.includes("nature")) return "trip";
    if (a.i.includes("learn")) return "culture";
    if (a.i.includes("compete")) return "fun";
    return "view";
  }
  const actTile = (a, cls) => { const c = actCat(a), st = CAT_STYLE[c]; return '<div class="tile"' + (cls || "") + ' style="background:' + st[0] + ";color:" + st[1] + '">' + icon(c) + "</div>"; };
  const MAPS_KEY = (window.APP_CONFIG && window.APP_CONFIG.mapsEmbedKey) || "";
  const embedUrl = (q) => "https://www.google.com/maps/embed/v1/place?key=" + encodeURIComponent(MAPS_KEY) + "&q=" + encodeURIComponent(q) + "&language=" + S.lang;
  const embedSearchUrl = (q) => "https://www.google.com/maps/embed/v1/search?key=" + encodeURIComponent(MAPS_KEY) + "&q=" + encodeURIComponent(q) + "&language=" + S.lang;
  const directionsUrl = (q) => "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(q);
  const mapsUrl = (q) => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);
  // Outdoor places are hidden by the "Indoor only" filter. Set out: 1 on a place to mark it outdoor by hand.
  // A place has one main category (cat) and can have extra ones (also), e.g. a bookshop café: cat "cafe", also ["culture", "shop"]
  const inCat = (p, list) => list.includes(p.cat) || (p.also || []).some((c) => list.includes(c));
  const catLabel = (p) => [p.cat].concat(p.also || []).map((c) => tx(CATS[c])).join(" / ");
  const isOutdoor = (p) => !!p.out || ["view", "walk", "trip"].includes(p.cat) || p.vibes.includes("outdoors");
  // Share via the Android share sheet (WhatsApp, Telegram...); in a browser use Web Share, else copy the text.
  function shareText(title, text) {
    const SH = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.Share;
    if (SH && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform()) return SH.share({ title: title, text: text, dialogTitle: t("share") }).catch(() => {});
    if (navigator.share) return navigator.share({ title: title, text: text }).catch(() => {});
    const done = () => toast(t("copied"));
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, () => {}); else done();
  }
  const placeShareLine = (p) => tx(p.name) + " (" + tx(p.area) + ")\n" + placeLink(p);
  function sharePlace(p) { shareText(tx(p.name), placeShareLine(p) + "\n\n" + tx(p.why) + "\n\n" + t("sharedVia")); }
  function sharePlan() {
    if (!currentPlan || !currentPlan.length) return;
    const labels = [t("stepStart"), t("stepEat"), t("stepEnd")];
    shareText(t("sharePlanHead"), t("sharePlanHead") + ":\n\n" + currentPlan.map(([kind, id], i) => (i + 1) + ". " + labels[kind] + ": " + placeShareLine(getPlace(id))).join("\n\n") + "\n\n" + t("sharedVia"));
  }
  // Exact location: ll = [lat, lng] and cid = Google Maps id "0x..:0x..". A place with branches has lists of both.
  let HERE = null, NEAR = false; // the phone's location: kept in memory only, never saved or sent
  const pts = (p) => (!p.ll ? [] : Array.isArray(p.ll[0]) ? p.ll : [p.ll]);
  const cids = (p) => (!p.cid ? [] : Array.isArray(p.cid) ? p.cid : [p.cid]);
  function km(a, b) { const r = Math.PI / 180, x = Math.sin(((b[0] - a[0]) * r) / 2) ** 2 + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin(((b[1] - a[1]) * r) / 2) ** 2; return 12742 * Math.asin(Math.sqrt(x)); }
  function nearest(p) { const l = pts(p); if (!l.length) return -1; if (!HERE) return 0; let bi = 0; l.forEach((q, i) => { if (km(HERE, q) < km(HERE, l[bi])) bi = i; }); return bi; }
  const distKm = (p) => { const i = nearest(p); return HERE && i >= 0 ? km(HERE, pts(p)[i]) : null; };
  const fmtKm = (d) => (d < 1 ? Math.max(50, Math.round(d * 20) * 50) + " m" : (d < 10 ? d.toFixed(1) : Math.round(d)) + " km");
  const placeQuery = (p) => { const i = nearest(p); return i >= 0 ? pts(p)[i].join(",") : p.q || p.name[0].replace(/\s*\(.*\)$/, "") + ", Baku"; };
  const placeLink = (p) => { const c = cids(p)[Math.max(0, nearest(p))]; try { if (c) return "https://maps.google.com/?cid=" + BigInt(c.split(":")[1]).toString(); } catch (e) {} return mapsUrl(p.q || placeQuery(p)); };
  function locate() {
    const opts = { enableHighAccuracy: false, timeout: 15000, maximumAge: 300000 }, C = window.Capacitor;
    const G = C && C.isNativePlatform && C.isNativePlatform() && C.Plugins && C.Plugins.Geolocation;
    if (G) return G.getCurrentPosition(opts).then((x) => [x.coords.latitude, x.coords.longitude]);
    return new Promise((res, rej) => (navigator.geolocation ? navigator.geolocation.getCurrentPosition((x) => res([x.coords.latitude, x.coords.longitude]), rej, opts) : rej()));
  }
  // Opening hours: h = "09:00-22:00" (every day) or a list Monday..Sunday; "" = closed, "24h" = open all day. Closing at or before opening = past midnight.
  const dayH = (p, d) => (typeof p.h === "string" ? p.h : p.h[(d + 6) % 7]);
  const mins = (x) => +x.slice(0, 2) * 60 + +x.slice(3, 5);
  function openState(p, now) {
    if (!p.h) return null;
    now = now || new Date();
    const d = now.getDay(), m = now.getHours() * 60 + now.getMinutes(), today = dayH(p, d), yest = dayH(p, (d + 6) % 7);
    if (yest && yest !== "24h") { const [a, b] = yest.split("-"); if (mins(b) <= mins(a) && m < mins(b)) return { open: true, until: b }; }
    if (today === "24h") return { open: true };
    if (today) { const [a, b] = today.split("-"); if (m >= mins(a) && (mins(b) <= mins(a) || m < mins(b))) return { open: true, until: b }; if (m < mins(a)) return { open: false, opens: a, k: 0 }; }
    for (let k = 1; k < 7; k++) { const x = dayH(p, (d + k) % 7); if (x) return { open: false, opens: x === "24h" ? "00:00" : x.split("-")[0], k: k, day: (d + k) % 7 }; }
    return { open: false };
  }
  const WD = [["Sun", "Bazar"], ["Mon", "B.e."], ["Tue", "Ç.a."], ["Wed", "Çərşənbə"], ["Thu", "C.a."], ["Fri", "Cümə"], ["Sat", "Şənbə"]];
  function openLabel(p, long) {
    const o = openState(p); if (!o) return "";
    if (o.open) return '<b class="open-now">' + t("openNow") + "</b>" + (long ? " · " + (o.until ? t("untilT").replace("{t}", o.until) : t("allDay")) : "");
    return '<b class="closed-now">' + t("closedNow") + "</b>" + (long && o.opens ? " · " + t("opensT").replace("{d}", o.k === 1 ? t("tomorrow") : o.k > 1 ? tx(WD[o.day]) + " " : "").replace("{t}", o.opens) : "");
  }
  function placeStatus(p, long) { const d = distKm(p), o = openLabel(p, long); return (o ? " · " + o : "") + (d != null ? " · " + fmtKm(d) : ""); }
  const getPlace = (id) => PLACES.find((p) => p.id === id);
  const getAct = (id) => ACTIVITIES.find((a) => a.id === id);
  function dayKey(d) { d = d || new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  let toastT;
  function toast(m) { const el = $("#toast"); el.textContent = m; el.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => (el.hidden = true), 2200); }
  function interestLabel(k) { const q = QUIZ.find((x) => x.key === "interests"); const o = q.opts.find((x) => x[0] === k); return o ? o[1 + L()] : k; }
  function goalLabel(k) { const q = QUIZ.find((x) => x.key === "goal"); const o = q.opts.find((x) => x[0] === k); return o ? o[1 + L()] : k; }

  /* ---------- Matching ---------- */
  const STYLE_INTERESTS = { talk: ["social", "compete"], sport: ["sport", "compete"], create: ["create", "arts", "food"], learn: ["learn"], night: ["music", "social"], help: ["help"] };
  const STYLE_ENERGY = { talk: [0, 1], learn: [0, 1], sport: [2, 3], create: [0, 2], night: [0, 2], help: [0, 3] };
  // p = profile from the hobby or "meet people" quiz; people = true weights meeting strangers much more
  function scoreActivity(a, p, people) {
    let s = 0; const why = [];
    const ints = a.i.filter((x) => p.interests.includes(x) || (x === "music" && p.interests.includes("arts")));
    s += ints.length * (people ? 4 : 3); if (!people) ints.slice(0, 2).forEach((x) => why.push(interestLabel(x === "music" ? "arts" : x)));
    if (people && !ints.length) s -= 5;  // not the kind of thing they want to do with people
    if (people && p.styles && p.styles.length) {  // each choice also implies how active it is
      const ok = p.styles.some((x) => { const r = STYLE_ENERGY[x] || [0, 3]; return a.e >= r[0] && a.e <= r[1]; });
      if (!ok) s -= 4;
    }
    if (a.g.includes(p.goal)) { s += 3; if (!people) why.unshift(goalLabel(p.goal)); }
    const soc = a.soc || 0;
    if (people || p.goal === "friends" || p.interests.includes("social")) {
      s += soc * 2 - (soc === 0 ? 3 : 0);
      if (soc >= 3) why.unshift(t("meetPeople")); else if (people && soc >= 2) why.push(t("meetPeople"));
    }
    if (p.social && p.social !== "any") {
      if (a.s.includes(p.social)) { s += 2; if (!people) why.push(t(p.social === "s" ? "soloOk" : p.social === "m" ? "smallOk" : "groupOk")); }
      else s -= 2;
    }
    if (p.energy != null) s += 3 - 1.5 * Math.abs(a.e - p.energy);
    if (p.setting && p.setting !== "b") { if (a.o === "b" || a.o === p.setting) s += 1; else s -= 1.5; }
    if (p.chrono && a.when) {
      if (p.chrono === "e") {
        if (/[en]/.test(a.when)) { s += 2.5; why.push(t(a.when.includes("n") ? "nightOk" : "eveningOk")); } else s -= 3;
      } else {
        if (a.when.includes("m")) { s += 2; why.push(t("morningOk")); } else s -= 2;
      }
    }
    if (p.free && a.when) {  // "When are you usually free?" (meet-people quiz)
      if (a.when.includes(p.free)) { s += 2.5; why.push(t(p.free === "n" ? "nightOk" : p.free === "e" ? "eveningOk" : "morningOk")); }
      else s -= p.free === "m" ? 2 : 3;
    }
    if (p.comfort) {  // how easy talking to strangers is
      const talk = a.talk || 0;
      if (p.comfort === "shy") { if (talk === 0 && soc >= 1) { s += 2.5; why.push(t("shyOk")); } else if (talk === 2) s -= 4; else if (talk === 1) s -= 0.5; }
      else if (p.comfort === "mid") { if (talk === 2) s -= 1; else s += 1; }
      else if (talk === 2) s += 1.5;
    }
    if (p.format && p.format !== "any") {  // weekly club or drop-in
      if (p.format === "club") { if (a.club) { s += 2.5; why.push(t("sameFaces")); } else s -= 1.5; }
      else { if (!a.club) { s += 2; why.push(t("noCommit")); } else s -= 1; }
    }
    if (p.budget != null) { if (a.c > p.budget) s -= 3; else if (a.c === 0) why.push(t("free")); }
    if (p.time && a.t > p.time) s -= 2;
    return { a, s, why: [...new Set(why)].slice(0, 3) };
  }
  // Rank and keep the top of the list varied: at most 2 of the same kind in the first 8
  function rankActivities(p, people) {
    p = p || S.profile;
    // Each activity belongs to Hobbies (h), Meet new people (p), both, or one-off fun (x, shown in neither)
    const grp = people ? "p" : "h";
    const list = ACTIVITIES.filter((a) => (a.grp || "hp").includes(grp)).map((a) => scoreActivity(a, p, people)).sort((x, y) => y.s - x.s);
    const top = [], rest = [], per = {};
    // variety rule: at most 2 of a kind near the top, unless it matches an interest the person picked
    const picked = (p.interests || []).filter((x) => !["social", "learn", "compete"].includes(x));
    list.forEach((r) => {
      const c = actCat(r.a), wanted = r.a.i.some((x) => picked.includes(x));
      if (top.length < 8 && (wanted || (per[c] || 0) < (people ? 4 : 2))) { top.push(r); per[c] = (per[c] || 0) + 1; } else rest.push(r);
    });
    const out = top.concat(rest), best = out[0].s > 0 ? out[0].s : 1;
    out.forEach((r) => (r.pct = Math.max(40, Math.min(99, Math.round(62 + (37 * r.s) / best)))));
    return out;
  }
  function rankHabits() {
    const p = S.habitPrefs || S.profile;
    return HABITS.map((h, i) => {
      let s = -i / 100;
      if (p) {
        if (h.g.includes(p.goal)) s += 4;
        const when = p.when || p.chrono;
        if (when) s += h.when === when ? 2 : h.when === "a" ? 1 : -1;
        if (p.mins) s += (h.min || 5) <= p.mins ? 1.5 : -3;
        if (p.at && p.at !== "a") s += h.at === p.at || h.at === "a" ? 1 : -2;
        if ((p.block === "quit" || p.block === "time") && (h.min || 5) <= 5) s += 1;
      }
      return { h, s };
    }).sort((a, b) => b.s - a.s).map((x) => x.h);
  }
  // Explore the city: score places by the kinds of things the person wants to discover
  const KIND_CATS = { history: ["culture"], nature: ["view", "walk", "trip"], food: ["food", "cafe"], gems: [], thrill: ["fun", "active"], arts: ["music"] };
  const KIND_IDS = { food: ["taza-bazaar", "yashil-bazaar"], arts: ["yarat", "teatr-o2", "platforma", "old-city-workshop", "gilli"], nature: ["korgoz", "absheron-park", "quiet-beaches"], history: ["gala-museum", "ramana-castle", "mardakan-castle", "ateshgah", "gobustan"] };
  function kindLabel(k) { const q = QUIZZES.explore[0]; const o = q.opts.find((x) => x[0] === k); return o ? o[1 + L()] : k; }
  function rankExplore(e) {
    const scored = PLACES.filter((p) => p.occ.includes(e.occ) && p.budget <= e.budget).map((p) => {
      let s = 0; const why = [];
      e.kinds.forEach((k) => {
        if ((KIND_CATS[k] || []).includes(p.cat) || (KIND_IDS[k] || []).includes(p.id) || (k === "gems" && p.gem)) { s += k === "gems" ? 4 : 3; if (k !== "gems") why.push(kindLabel(k)); }
      });
      if (p.gem) s += 1.5;
      return { p, s, why };
    }).filter((r) => r.s > 1.5).sort((a, b) => b.s - a.s);
    const top = [], rest = [], per = {};
    scored.forEach((r) => { if (top.length < 12 && (per[r.p.cat] || 0) < 3) { top.push(r); per[r.p.cat] = (per[r.p.cat] || 0) + 1; } else rest.push(r); });
    return top.concat(rest);
  }
  function rankHobbies() {
    const p = S.profile;
    return HOBBIES.map((h) => ({ h, s: p ? h.i.filter((x) => p.interests.includes(x)).length * 2 + (h.g.includes(p.goal) ? 3 : 0) - (h.c > p.budget ? 3 : 0) : 0 })).sort((a, b) => b.s - a.s).map((x) => x.h);
  }
  // mode 0: all filters; 1: keep occasion + budget only; 2: occasion only
  function filterPlaces(g, mode) {
    mode = mode || 0;
    return PLACES.map((p) => {
      if (!p.occ.includes(g.occ)) return null;
      if (p.calm && (g.time === "n" || g.vibes.includes("lively"))) return null;
      if (g.indoor && isOutdoor(p)) return null;
      if (g.openNow) { const o = openState(p); if (o && !o.open) return null; }
      if (mode < 2 && p.budget > g.budget) return null;
      if (mode === 0 && g.time !== "any" && !p.time.includes(g.time)) return null;
      const vib = g.vibes.filter((v) => p.vibes.includes(v)).length;
      if (mode === 0 && g.vibes.length && !vib) return null;
      return { p, s: vib * 2 + (g.time !== "any" && p.time.includes(g.time) ? 1 : 0) + (g.occ === "d" && p.vibes.includes("romantic") ? 1 : 0) };
    }).filter(Boolean).sort((a, b) => b.s - a.s).map((x) => x.p).map((p, i) => [p, i, NEAR && HERE ? distKm(p) : null])
      .sort((a, b) => (a[2] == null ? 1e9 : a[2]) - (b[2] == null ? 1e9 : b[2]) || a[1] - b[1]).map((x) => x[0]);
  }
  let currentPlan = null;
  function buildPlan() {
    const g = S.go, pools = [["walk", "view", "culture", "fun", "trip", "active", "family"], ["food", "cafe"], ["view", "music", "walk", "cafe"]];
    const used = new Set(), steps = [];
    pools.forEach((cats, kind) => {
      let pool = filterPlaces(g).filter((p) => inCat(p, cats) && !used.has(p.id));
      if (!pool.length) pool = filterPlaces(g, 1).filter((p) => inCat(p, cats) && !used.has(p.id));
      if (!pool.length) return;
      const pick = shuffle(pool.slice(0, 5))[0]; used.add(pick.id); steps.push([kind, pick.id]);
    });
    return steps;
  }

  /* ---------- Sheets ---------- */
  let onConfirm = null;
  function openSheet(html) { $("#sheet-root").innerHTML = '<div class="sheet-backdrop" data-act="close"></div><div class="sheet" role="dialog" aria-modal="true"><div class="grab"></div>' + html + "</div>"; }
  function closeSheet() { const had = !!$("#sheet-root").innerHTML; $("#sheet-root").innerHTML = ""; return had; }
  function confirmSheet(text, okLabel, fn) {
    onConfirm = fn;
    openSheet('<p style="font-size:17px;line-height:1.45;margin-bottom:18px">' + esc(text) + '</p><button class="btn primary block" data-act="confirm">' + esc(okLabel) + '</button><button class="btn ghost block" style="margin-top:8px" data-act="close">' + t("cancel") + "</button>");
  }

  /* ---------- Router ---------- */
  function route() { const parts = (location.hash || "").replace(/^#\/?/, "").split("/"); return { name: parts[0] || "", arg: parts[1] ? decodeURIComponent(parts[1]) : null }; }
  function go(h, replace) { if (replace) location.replace(h); else location.hash = h; }

  function topbar(title, opts) {
    opts = opts || {};
    $("#topbar").innerHTML = (opts.back ? '<button class="icon-btn" data-act="back" aria-label="' + t("back") + '">' + icon("back") + "</button>" : "") +
      "<h1>" + title + "</h1>" + (opts.right || "") +
      (opts.noLang ? "" : '<button class="lang-btn" data-act="lang" aria-label="' + t("language") + '">' + (S.lang === "az" ? "EN" : "AZ") + "</button>");
    $("#topbar").hidden = !!opts.hide;
  }

  function render() {
    document.documentElement.lang = S.lang;
    document.querySelectorAll("[data-t]").forEach((el) => (el.textContent = t(el.dataset.t)));
    let r = route();
    if (!S.onboarded && r.name !== "quiz") r = { name: "welcome" };
    if (r.name === "quiz" && r.arg && r.arg !== quizIntent && QUIZZES[r.arg]) { quizIntent = r.arg; quizStep = 0; quizAns = {}; }
    if (!r.name || r.name === "welcome") r = S.onboarded ? { name: "foryou" } : { name: "welcome" };
    const views = { welcome: vWelcome, quiz: vQuiz, results: vResults, foryou: vForYou, act: vActivity, goout: vGoOut, grow: vGrow, saved: vSaved };
    const fn = views[r.name] || vForYou;
    document.body.classList.toggle("no-tabs", r.name === "welcome" || r.name === "quiz");
    const tab = { foryou: "foryou", results: "foryou", act: "foryou", goout: "goout", grow: "grow", saved: "saved" }[r.name];
    document.querySelectorAll(".tabbar a").forEach((a) => a.classList.toggle("active", a.dataset.tab === tab));
    $("#view").innerHTML = fn(r.arg) || "";
  }

  /* ---------- Views ---------- */
  const SKYLINE = '<svg class="welcome-art" viewBox="0 0 360 190" aria-hidden="true"><defs><linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF9A4D"/><stop offset="1" stop-color="#F2542D"/></linearGradient></defs>' +
    '<circle cx="282" cy="62" r="34" fill="#F5B740"/>' +
    '<path d="M60 150V96h34v54z" fill="#D9C7AE"/><path d="M56 96h42l-4-10H60z" fill="#C9B497"/>' +
    '<path d="M150 150c-2-40 4-78 20-108 10 26 14 64 12 108z" fill="url(#fl)"/><path d="M186 150c0-50 8-86 26-118 12 34 14 76 10 118z" fill="url(#fl)"/><path d="M228 150c-2-34 4-62 18-86 10 22 12 54 8 86z" fill="url(#fl)"/>' +
    '<path d="M0 150c30-10 60 10 90 0s60 10 90 0 60 10 90 0 60 10 90 0v40H0z" fill="#0F7A80"/><path d="M0 166c30-8 60 8 90 0s60 8 90 0 60 8 90 0 60 8 90 0v24H0z" fill="#3FB8B2" opacity=".7"/></svg>';

  function vWelcome() {
    topbar("", { hide: true });
    return '<div class="welcome">' + SKYLINE + "<h1>Nə Edək?</h1><p>" + t("tagline") + '</p><div class="small muted" style="font-weight:700;margin-bottom:8px">' + t("chooseLang") +
      '</div><div class="lang-pick"><button class="' + (S.lang === "en" ? "on" : "") + '" data-act="set-lang" data-l="en">English</button><button class="' + (S.lang === "az" ? "on" : "") + '" data-act="set-lang" data-l="az">Azərbaycanca</button></div>' +
      '<button class="btn primary block" data-act="begin">' + t("letsGo") + "</button></div>";
  }

  let quizStep = 0, quizAns = {}, quizIntent = "hobby";
  const curQuiz = () => QUIZZES[quizIntent] || QUIZ;
  function vQuiz() {
    const Q = curQuiz(), q = Q[quizStep], n = Q.length;
    topbar(t("question") + " " + (quizStep + 1) + " " + t("of") + " " + n, { back: true });
    const cur = quizAns[q.key];
    let h = '<div class="progress"><i style="width:' + ((quizStep + 1) / n) * 100 + '%"></i></div><div class="quiz-q">' + tx(q.q) + "</div>";
    h += q.opts.map((o) => {
      const on = q.multi ? (cur || []).includes(o[0]) : cur === o[0];
      return '<button class="opt' + (q.multi ? " multi" : "") + (on ? " on" : "") + '" data-act="quiz-opt" data-v="' + esc(JSON.stringify(o[0])) + '"><span class="dot"></span>' + esc(o[1 + L()]) + "</button>";
    }).join("");
    if (q.multi) h += '<button class="btn primary block" style="margin-top:8px" data-act="quiz-next"' + (cur && cur.length ? "" : " disabled") + ">" + (quizStep === n - 1 ? t("seeResults") : t("next")) + "</button>";
    return h;
  }

  function actItem(r) {
    const a = r.a || r, saved = S.saved.a.includes(a.id);
    return '<a class="item" href="#/act/' + a.id + '">' + actTile(a) + '<div class="grow-1"><h3>' + esc(tx(a.name)) + '</h3><div class="why">' + esc(tx(a.desc)) + "</div>" +
      (r.why && r.why.length ? '<div class="chips">' + r.why.map((w) => '<span class="tag sea">' + esc(w) + "</span>").join("") + "</div>" : "") + "</div>" +
      (r.pct ? '<span class="match">' + r.pct + "%</span>" : '<button class="heart' + (saved ? " on" : "") + '" data-act="save-a" data-id="' + a.id + '" aria-label="' + t("save") + '">' + icon("heart") + "</button>") + "</a>";
  }

  function intentGrid() {
    const colors = { sights: ["#DDF1F0", "#0F7A80"], culture: ["#EAE4F7", "#6247AA"], fun: ["#FCE4EF", "#B0306A"], goout: ["#FFE6DC", "#C43A17"], people: ["#E5E9FB", "#3949AB"], hobby: ["#FFF1D2", "#A86A00"], explore: ["#DDF1F0", "#0F7A80"], habit: ["#E3F3DF", "#2F7D32"], eat: ["#FDEBD3", "#B5541B"] };
    return '<div class="intents">' + INTENTS.map((it, i) => '<button class="intent" data-act="start-intent" data-i="' + it.id + '"><span class="tile" style="background:' + colors[it.id][0] + ";color:" + colors[it.id][1] + '">' + icon(it.icon) + "</span>" +
      (i === 0 ? '<span class="txt"><b>' + esc(tx(it.name)) + '</b><span class="muted small">' + esc(tx(it.sub)) + "</span></span>" : "<b>" + esc(tx(it.name)) + "</b><span>" + esc(tx(it.sub)) + "</span>") + "</button>").join("") + "</div>";
  }
  function vForYou() {
    topbar(t("tabForYou"), { right: '<button class="icon-btn" data-act="go" data-to="#/saved" aria-label="' + t("settings") + '">' + icon("gear") + "</button>" });
    let h = '<div class="quiz-q" style="font-size:22px;margin:2px 2px 12px">' + t("whatToDo") + "</div>" + intentGrid();
    if (S.people) h += '<div class="section-title">' + t("peoplePicks") + '<button class="link" data-act="go" data-to="#/results/people">' + t("seeAll") + "</button></div>" + rankActivities(S.people, true).slice(0, 3).map(actItem).join("");
    if (S.profile) h += '<div class="section-title">' + t("hobbyPicks") + '<button class="link" data-act="go" data-to="#/results/hobby">' + t("seeAll") + "</button></div>" + rankActivities(S.profile).slice(0, 3).map(actItem).join("");
    if (!S.profile && !S.people) h += '<div class="section-title">' + t("somethingNew") + "</div>" + shuffle(ACTIVITIES).slice(0, 4).map((a) => actItem({ a })).join("");
    return h;
  }
  function habitCard(x) {
    const inT = S.habits.some((y) => y.id === x.id);
    return '<div class="item"><div class="tile" style="background:#DDF1F0;color:#0F7A80">' + icon("check") + '</div><div class="grow-1"><h3>' + esc(tx(x.name)) + '</h3><div class="meta">' + t(x.when === "m" ? "morning" : x.when === "e" ? "evening" : "anyDay") + '</div><div class="why">' + esc(tx(x.why)) + "</div>" +
      '<div style="margin-top:10px">' + (inT ? '<span class="tag sea">✓ ' + t("added") + "</span>" : '<button class="btn sm ghost" data-act="add-habit" data-id="' + x.id + '">' + icon("plus") + t("addToTracker") + "</button>") + "</div></div></div>";
  }
  const TIPS = {
    forget: ["Tie it to something you already do: right after brushing your teeth or your morning tea. Add it to the Tracker so you see it every day.", "Onu artıq etdiyin bir işə bağla: dişlərini fırçalayandan və ya səhər çayından dərhal sonra. Hər gün görmək üçün İzləməyə əlavə et."],
    motivation: ["Track it and tell a friend. Seeing your streak grow is motivation by itself, and a tiny version still counts.", "Qeyd et və bir dostuna da de. Ardıcıllığın böyüdüyünü görmək özü motivasiyadır. Kiçik variant da sayılır."],
    time: ["Start with the 2-minute version. A little every day beats a lot once a week.", "2 dəqiqəlik variantla başla. Hər gün az-az, həftədə bir dəfə çoxdan yaxşıdır."],
    quit: ["Start smaller than feels useful, and if you miss a day, never miss two in a row.", "Lazım bildiyindən də kiçik başla. Bir gün buraxsan, ikinci günü buraxma."],
    shy: ["Start with something where the activity does the talking: a class, a sport or a game. Conversations happen on their own, and going two or three times makes it much easier.", "Elə bir şeydən başla ki, söhbəti fəaliyyətin özü yaratsın: dərs, idman və ya oyun. Söhbət öz-özünə alınır, 2–3 dəfə gedəndən sonra isə xeyli rahat olur."]
  };
  // One-line "result" at the top of each results page, picked from the answers. [title, line] in [EN, AZ]
  const P_ = (te, ta, le, la) => [[te, ta], [le, la]];
  const PERSONA = {
    night: P_("So you're a night owl", "Deməli, sən gecə quşusan", "Baku's best meetups start after dark. Here's where to go.", "Bakının ən maraqlı tanışlıqları axşamdan sonra başlayır. Bax, hara gedə bilərsən."),
    shy: P_("Shy? No problem", "Utancaqlıq problem deyil", "No pressure: in these places the activity breaks the ice for you.", "Narahat olma: bu yerlərdə tanışlıq fəaliyyətin özü ilə, öz-özünə alınır."),
    sport: P_("A true team player", "Əsl komanda oyunçususan", "Friendships come easy when you sweat together. Start here.", "Birlikdə tər tökəndə dostluq asan yaranır. Buradan başla."),
    talk: P_("A natural talker", "Söhbətin ustasısan", "Games and good conversation are your thing, and these places have both.", "Oyun və xoş söhbət sənlikdir. Bu yerlərdə ikisi də var."),
    create: P_("A maker at heart", "Ürəkdən yaradıcısan", "Making something side by side is the easiest way to click with people.", "Yan-yana nəsə yaratmaq insanlarla yaxınlaşmağın ən asan yoludur."),
    learn: P_("A curious mind", "Öyrənməyi sevənlərdənsən", "You'll meet people who love learning as much as you do.", "Sənin kimi öyrənməyi sevən insanlarla tanış olacaqsan."),
    help: P_("A big heart", "Böyük ürəyin var", "Helping others is one of the best ways to make real friends.", "Başqalarına kömək etmək əsl dost qazanmağın ən yaxşı yollarından biridir."),
    hNight: P_("So you're a night owl", "Deməli, sən gecə quşusan", "Here are hobbies that come alive in the evening.", "Bunlar axşamlar canlanan hobbilərdir."),
    thrill: P_("An adrenaline seeker", "Adrenalin həvəskarısan", "You want to push your limits, and these will keep up with you.", "Özünü sınamaq istəyirsən. Bunlar sənin tempinə uyğundur."),
    creative: P_("A creative soul", "Yaradıcı ruhsan", "Here's where you can make something of your own.", "Burada öz əlinlə nəsə yarada bilərsən."),
    social: P_("A social butterfly", "Kompaniyanın canısan", "Hobbies are better with people, and these come with a crowd.", "Hobbi insanlarla daha maraqlıdır. Bunlarda kompaniya hazırdır."),
    outdoor: P_("An outdoor type", "Açıq havanı sevirsən", "Fresh air and open sky. Here's what suits you.", "Təmiz hava və açıq səma. Sənə uyğun olanlar bunlardır."),
    match: P_("Here's your match", "Budur, sənə uyğun olanlar", "Picked from your answers. Start with the first one.", "Cavablarına görə seçdik. Birincidən başla."),
    gems: P_("A hidden-corner hunter", "Gizli guşələrin ovçususan", "Skip the crowds: these are spots most people walk straight past.", "İzdihamdan uzaq dur: bunlar çoxlarının fərqinə varmadan yanından keçdiyi yerlərdir."),
    history: P_("A history buff", "Tarix həvəskarısan", "Baku has centuries of stories. Start here.", "Bakının əsrlik hekayələri var. Buradan başla."),
    food: P_("A true foodie", "Əsl dadbilənsən", "Bazaars, tandir bread and cosy tables. Let's eat.", "Bazarlar, təndir çörəyi və rahat süfrələr. Gəl, dadına baxaq."),
    nature: P_("A view hunter", "Mənzərə ovçususan", "Sea, hills and sunsets: the best views in and around Baku.", "Dəniz, təpələr və gün batımı: Bakının ən gözəl mənzərələri."),
    xthrill: P_("A thrill seeker", "Həyəcan axtaransan", "Here's where Baku gets your heart racing.", "Bakıda ürəyini döyündürəcək yerlər bunlardır."),
    arts: P_("An art lover", "İncəsənət vurğunusan", "Galleries, stages and studios worth your evening.", "Axşamına dəyən qalereyalar, səhnələr və emalatxanalar."),
    sleep: P_("Ready for better nights", "Daha rahat gecələrə hazırsan", "Good sleep starts with small evening habits. Here's your list.", "Yaxşı yuxu kiçik axşam vərdişləri ilə başlayır. Budur siyahın."),
    fit: P_("An energy builder", "Enerjini artırmaq istəyirsən", "Small daily moves add up fast.", "Kiçik gündəlik addımlar tez nəticə verir."),
    focus: P_("Focus mode: on", "Diqqət rejimi: aktiv", "Clear head, clear day. Start with one of these.", "Aydın düşüncə, aydın gün. Bunlardan biri ilə başla."),
    relax: P_("A calm seeker", "Sakitlik axtarırsan", "Less stress, one small habit at a time.", "Hər dəfə bir kiçik vərdişlə daha az stress."),
    skill: P_("A lifelong learner", "Daim öyrənənlərdənsən", "A few minutes a day is how skills are built.", "Bacarıq gündə bir neçə dəqiqə ilə qurulur."),
    friends: P_("A people person", "İnsanları sevənlərdənsən", "Staying close takes small, regular steps.", "Yaxın qalmaq kiçik, müntəzəm addımlar istəyir."),
    sCity: P_("Your city route is ready", "Şəhər marşrutun hazırdır", "Follow the numbers; everything is within walking distance.", "Nömrələrə görə get: hamısı piyada məsafədədir."),
    sOut: P_("Off to see the Absheron", "Abşeronu kəşfə çıxırsan", "Take a taxi or join a tour; here's the best order.", "Taksi götür və ya tura qoşul. Ən rahat ardıcıllıq budur."),
    museum: P_("A museum lover", "Muzey həvəskarısan", "Collections worth an unhurried afternoon.", "Tələsmədən bir günortaya dəyən kolleksiyalar."),
    theatre: P_("A theatre lover", "Teatrsevərsən", "Stages worth dressing up for. Book on iTicket.", "Bəzənib getməyə dəyən səhnələr. Bileti iTicket-dən al."),
    funDay: P_("Daytime fun, sorted", "Gündüz əyləncəsi hazırdır", "Here's how to make the most of your day.", "Günü maraqlı keçirmək üçün bunlar var."),
    funNight: P_("Night mode: on", "Gecə rejimi: aktiv", "Here's where the city comes alive after dark.", "Axşamdan sonra şəhərin ən canlı yerləri bunlardır."),
    gNight: P_("Night owl mode", "Gecə quşu rejimi", "The city's still awake. Here's your plan.", "Şəhər hələ oyaqdır. Budur planın."),
    gd: P_("Date night, sorted", "Görüş planın hazırdır", "A plan to impress, step by step.", "Təsir bağışlayacaq plan, addım-addım."),
    gf: P_("The squad's going out", "Dostlarla çıxırsınız", "Fun for the whole group, step by step.", "Bütün kompaniya üçün əyləncə, addım-addım."),
    gs: P_("Me-time, done right", "Özünə vaxt ayırmağın tam zamanıdır", "A relaxed plan just for you.", "Yalnız sənin üçün rahat plan."),
    eAz: P_("A taste of Baku", "Bakının dadı", "Real Azerbaijani food, from təndir bread to dolma.", "Təndir çörəyindən dolmaya qədər əsl Azərbaycan mətbəxi."),
    eIt: P_("Pasta time", "Makaron vaxtıdır", "The best Italian tables in town for you.", "Şəhərin sənə uyğun ən yaxşı italyan restoranları."),
    eGrill: P_("A meat lover", "Ət həvəskarısan", "Steaks and grills worth the trip.", "Getməyə dəyən steyk və manqal yerləri."),
    eWorld: P_("Up for something new", "Yeni dadlar axtarırsan", "Different cuisines, all in Baku.", "Fərqli mətbəxlər, hamısı Bakıda."),
    gk: P_("Family day out", "Ailəvi gəzinti", "Something everyone will enjoy.", "Hamının xoşuna gələcək plan.")
  };
  function personaKey(intent, a) {
    if (intent === "people") {
      const st = a.styles || [];
      if (a.free === "n" || st.includes("night")) return "night";
      if (a.comfort === "shy") return "shy";
      return st[0] || "talk";
    }
    if (intent === "hobby") {
      if (a.chrono === "e") return "hNight";
      if (a.energy >= 3) return "thrill";
      if ((a.interests || []).some((x) => x === "create" || x === "arts")) return "creative";
      if (a.social === "g") return "social";
      if (a.setting === "o") return "outdoor";
      return "match";
    }
    if (intent === "explore") { const k = a.kinds || []; return ["gems", "history", "food", "nature", "arts"].find((x) => k.includes(x)) || (k.includes("thrill") ? "xthrill" : "match"); }
    if (intent === "habit") return a.goal || "match";
    if (intent === "goout") return a.time === "n" ? "gNight" : "g" + (a.occ || "f");
    if (intent === "sights") return a.where === "gems" ? "gems" : a.where === "out" ? "sOut" : "sCity";
    if (intent === "culture") { const k = (a.kinds || [])[0]; return { m: "museum", h: "history", t: "theatre", g: "arts" }[k] || "history"; }
    if (intent === "eat") return { az: "eAz", it: "eIt", grill: "eGrill", world: "eWorld" }[a.cuisine] || "food";
    if (intent === "fun") return a.when === "n" ? "funNight" : a.mood === "thrill" ? "xthrill" : "funDay";
    return "match";
  }
  function personaBox(intent, a) {
    const x = PERSONA[personaKey(intent, a || {})] || PERSONA.match;
    return '<div class="persona"><b>' + esc(tx(x[0])) + "</b><span>" + esc(tx(x[1])) + "</span></div>";
  }
  function tipBox(tip) { return tip ? '<div class="tip-box"><b>' + t("tipTitle") + "</b>" + esc(tx(tip)) + "</div>" : ""; }
  // "Have fun": one-off activities for the day (d) or the evening/night (n)
  function rankFun(f) {
    const out = ACTIVITIES.filter((a) => (a.grp || "").includes(f.when)).map((a) => {
      let s = (a.soc || 0) * 0.3; const why = [];
      if (f.mood === "thrill") { if (a.e >= 2) { s += 4; why.push(t("thrillTag")); } else s -= 2; }
      if (f.mood === "chill") { if (a.e <= 1) { s += 3; why.push(t("chillTag")); } else s -= 2; }
      if (f.mood === "create") { if (a.i.some((x) => x === "create" || x === "arts" || x === "music")) { s += 4; why.push(t("createTag")); } else s -= 1; }
      if (f.budget != null) { if (a.c > f.budget) s -= 4; else if (a.c === 0) why.push(t("free")); }
      return { a, s, why };
    }).sort((x, y) => y.s - x.s);
    const best = out.length && out[0].s > 0 ? out[0].s : 1;
    out.forEach((r) => (r.pct = Math.max(40, Math.min(99, Math.round(62 + (37 * r.s) / best)))));
    return out;
  }
  // Culture: museums (m), historic buildings (h), theatres (t), galleries (g)
  const KIND_LABEL = { m: ["Museum", "Muzey"], h: ["Historic building", "Tarixi bina"], t: ["Theatre", "Teatr"], g: ["Gallery", "Qalereya"] };
  function rankCulture(c) {
    return PLACES.filter((p) => p.kind && p.occ.includes(c.occ) && p.budget <= c.budget).map((p) => {
      const hit = (c.kinds || []).filter((k) => p.kind.includes(k));
      return { p, s: hit.length * 3 + (p.kind.includes((c.kinds || [])[0]) ? 1.5 : 0) + (p.kind[0] === hit[0] ? 0.5 : 0) + (p.gem ? 0.3 : 0), why: hit.map((k) => tx(KIND_LABEL[k])) };
    }).filter((r) => r.s >= 3).sort((a, b) => b.s - a.s);
  }
  // "Where to eat?": restaurants scored by cuisine, company, mood, time and budget
  const CUISINE = { az: ["Azerbaijani", "Azərbaycan"], it: ["Italian", "İtalyan"], grill: ["Steak & grill", "Steyk və manqal"], world: ["International", "Beynəlxalq"] };
  function rankEat(x) {
    const out = PLACES.filter((p) => (p.cat === "food" || (p.also || []).includes("food")) && p.budget <= x.budget && p.occ.includes(x.occ) && !(p.calm && (x.time === "n" || x.mood === "lively"))).map((p) => {
      let s = 0; const why = [];
      if (p.calm && x.occ === "d" && x.cuisine === "world") s += 1;
      if (x.cuisine && x.cuisine !== "any") { if (p.cuisine === x.cuisine) { s += 4; why.push(tx(CUISINE[p.cuisine])); } else s -= 3; } else if (p.cuisine) why.push(tx(CUISINE[p.cuisine]));
      s += p.time.includes(x.time) ? 2 : -3;
      if (x.mood && x.mood !== "any") { if (p.vibes.includes(x.mood) || (x.mood === "fancy" && p.vibes.includes("romantic"))) { s += 3; why.push(tx(VIBES[x.mood])); } else s -= 1; }
      if (p.gem) s += 0.3;
      return { p, s, why };
    }).sort((a, b) => b.s - a.s);
    const good = out.filter((r) => r.s > 0);
    return good.length >= 3 ? good : out;
  }
  // Sightseeing: ready routes in walking (city) or driving (out of town) order
  const ROUTES = {
    city: { s: ["qosha-qala", "old-city", "maiden-tower", "shirvanshah-palace"],
            m: ["qosha-qala", "maiden-tower", "shirvanshah-palace", "ismailiyya", "fountain-square", "boulevard", "little-venice"],
            l: ["qosha-qala", "maiden-tower", "shirvanshah-palace", "ismailiyya", "fountain-square", "boulevard", "carpet-museum", "heydar-aliyev-center", "highland-park", "flame-towers"] },
    out: { s: ["ateshgah", "yanar-dag"], m: ["bibi-heybat", "gobustan"], l: ["bibi-heybat", "gobustan", "ateshgah", "yanar-dag"] }
  };
  function sightsRoute(x) {
    if (x.where === "gems") return rankExplore({ kinds: ["gems"], occ: "f", budget: 3 }).slice(0, { s: 4, m: 6, l: 8 }[x.time] || 6).map((r) => r.p);
    return ((ROUTES[x.where] || ROUTES.city)[x.time] || []).map((id) => PLACES.find((p) => p.id === id)).filter(Boolean);
  }
  // All the places worth seeing for the chosen area: ready-route stops first, then other sights; gems = less-known places
  function sightsPlaces(x) {
    if (x.where === "gems") return rankExplore({ kinds: ["gems"], occ: "f", budget: 3 }).slice(0, 14).map((r) => r.p);
    const ids = (w) => new Set([].concat(...Object.values(ROUTES[w])));
    const route = ids(x.where === "out" ? "out" : "city"), outIds = ids("out"), OUT_EXTRA = ["gala-museum", "waste-to-art"];
    const ok = x.where === "out" ? (p) => route.has(p.id) || OUT_EXTRA.includes(p.id) || (p.cat === "trip" && !p.season)
      : (p) => !outIds.has(p.id) && !OUT_EXTRA.includes(p.id) && p.cat !== "trip" && p.cat !== "family" && (["view", "walk"].includes(p.cat) || /[hm]/.test(p.kind || ""));
    return PLACES.filter(ok).map((p, i) => [p, (route.has(p.id) ? 0 : 1) * 1000 + (p.gem ? 500 : 0) + i]).sort((a, b) => a[1] - b[1]).slice(0, 14).map((x) => x[0]);
  }
  function routeUrl(list, walking) {
    const q = list.map(placeQuery), enc = encodeURIComponent;
    return "https://www.google.com/maps/dir/?api=1&origin=" + enc(q[0]) + "&destination=" + enc(q[q.length - 1]) +
      (q.length > 2 ? "&waypoints=" + enc(q.slice(1, -1).join("|")) : "") + "&travelmode=" + (walking ? "walking" : "driving");
  }
  function vResults(intent) {
    const it = INTENTS.find((x) => x.id === intent);
    const have = { hobby: S.profile, people: S.people, explore: S.explore, habit: S.habitPrefs, fun: S.fun, sights: S.sights, culture: S.culture, eat: S.eat }[intent];
    if (!it || !have) { go("#/foryou", true); return ""; }
    topbar(esc(tx(it.name)), { back: true });
    let h = personaBox(intent, have), items = "";
    const hasToggle = ["eat", "culture", "explore"].includes(intent);
    if (hasToggle) h += '<div class="chips scroll" style="margin:2px 0 10px"><button class="chip' + (resOpen ? " on" : "") + '" data-act="res-open">' + esc(t("openOnly")) + "</button></div>";
    const openOk = (r) => { if (!resOpen) return true; const o = openState(r.p); return !o || o.open; };
    if (intent === "hobby" || intent === "people") items = rankActivities(have, intent === "people").slice(0, 8).map(actItem).join("");
    if (intent === "explore") items = rankExplore(have).filter(openOk).slice(0, 12).map((r) => placeItem(r.p, r.why)).join("");
    if (intent === "fun") items = rankFun(have).slice(0, 8).map(actItem).join("");
    if (intent === "eat") items = rankEat(have).filter(openOk).slice(0, 8).map((r) => placeItem(r.p, r.why)).join("");
    if (intent === "culture") items = rankCulture(have).filter(openOk).slice(0, 14).map((r) => placeItem(r.p, r.why)).join("");
    if (intent === "sights") {
      const see = sightsPlaces(have), list = sightsRoute(have);
      if (see.length) items += '<div class="section-title">' + t("placesToSee") + " · " + see.length + "</div>" + see.map((p) => placeItem(p)).join("");
      if (list.length) {
        items += '<div class="section-title">' + t("suggestedRoute") + "</div>";
        if (have.where !== "gems") items += '<a class="btn sea block" style="margin-bottom:12px" href="' + routeUrl(list, have.where === "city") + '">' + icon("pin") + t("routeOnMap") + "</a>";
        items += list.map((p, i) => '<div class="route-step"><span class="route-n">' + (i + 1) + "</span>" + placeItem(p) + "</div>").join("");
      }
    }
    if (intent === "habit") items = tipBox(TIPS[have.block]) + rankHabits().slice(0, 6).map(habitCard).join("");
    if (intent === "people" && have.comfort === "shy") items = tipBox(TIPS.shy) + items;
    h += items || '<div class="empty">' + (hasToggle && resOpen ? t("noneOpen") : t("noMatches")) + "</div>";
    h += '<button class="btn ghost block" style="margin-top:16px" data-act="start-intent" data-i="' + intent + '">' + t("answerAgain") + "</button>";
    return h;
  }

  function vActivity(id) {
    const a = getAct(id); if (!a) { go("#/foryou", true); return ""; }
    topbar("", { back: true });
    const r = S.profile ? scoreActivity(a, S.profile) : null, saved = S.saved.a.includes(a.id);
    let h = '<div class="detail-head">' + actTile(a) + '<h2 style="font-size:25px;font-weight:800;letter-spacing:-0.015em">' + esc(tx(a.name)) + "</h2></div>";
    h += '<p style="font-size:16.5px;line-height:1.5;margin-bottom:14px">' + esc(tx(a.desc)) + "</p>";
    if (r && r.why.length) h += '<div class="small muted" style="font-weight:700;margin-bottom:7px">' + t("matchFor") + '</div><div class="chips" style="margin-bottom:16px">' + r.why.map((w) => '<span class="tag sea">' + esc(w) + "</span>").join("") + "</div>";
    h += '<div class="howto"><b>' + t("howToStart") + "</b>" + esc(tx(a.tip)) + "</div>";
    h += '<div class="actions"><a class="btn sea" href="' + mapsUrl(a.q) + '">' + icon("pin") + t("findNearMe") + '</a><button class="btn ghost" data-act="save-a" data-id="' + a.id + '">' + icon("heart", saved ? ' style="fill:#F2542D;stroke:#F2542D"' : "") + (saved ? t("saved") : t("save")) + "</button></div>";
    if (a.p && a.p.length) h += '<div class="section-title">' + t("relatedPlaces") + "</div>" + a.p.map(getPlace).filter(Boolean).map(placeItem).join("");
    if (MAPS_KEY) h += '<div class="section-title">' + t("moreOnMap") + '</div><div class="muted small" style="margin:-4px 2px 0">' + t("moreOnMapSub") + '</div><div class="map-frame" style="height:300px"><div class="loading">' + t(navigator.onLine === false ? "mapOffline" : "loadingMap") + '</div><iframe src="' + esc(embedSearchUrl(a.q)) + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen title="' + esc(tx(a.name)) + '"></iframe></div>';
    return h;
  }

  function placeItem(p, why) {
    if (!Array.isArray(why)) why = null;
    const st = CAT_STYLE[p.cat], saved = S.saved.p.includes(p.id);
    return '<div class="item" data-act="place" data-id="' + p.id + '" role="button" tabindex="0">' + placeTile(p) + '<div class="grow-1"><h3>' + esc(tx(p.name)) + '</h3><div class="meta">' +
      esc(catLabel(p)) + " · " + esc(tx(p.area)) + " · " + price(p.budget) + seasonTag(p) + placeStatus(p, true) + '</div><div class="why">' + esc(tx(p.why)) + "</div>" +
      ((why && why.length) || p.gem ? '<div class="chips">' + (p.gem ? '<span class="tag flame">' + t("gemTag") + "</span>" : "") + (why || []).slice(0, 2).map((w) => '<span class="tag sea">' + esc(w) + "</span>").join("") + "</div>" : "") + '</div><button class="heart' + (saved ? " on" : "") + '" data-act="save-p" data-id="' + p.id + '" aria-label="' + t("save") + '">' + icon("heart") + "</button></div>";
  }
  // Photos: bundled. Wikimedia Commons ones carry a credit; owner-sent ones have an empty author and show no caption. window.PHOTOS[id] = {a: author, l: licence, u: source page}
  const PH = window.PHOTOS || {};
  function placeTile(p) {
    const st = CAT_STYLE[p.cat];
    return PH[p.id] ? '<img class="tile ph-tile" src="img/places/' + p.id + '-s.jpg" alt="" loading="lazy">'
      : '<div class="tile" style="background:' + st[0] + ";color:" + st[1] + '">' + icon(p.cat) + "</div>";
  }
  function placePhoto(p) {
    const x = PH[p.id]; if (!x) return "";
    return '<figure class="ph-hero"><img src="img/places/' + p.id + '.jpg" alt="' + esc(tx(p.name)) + '">' + (x.a ? "<figcaption>" + t("photo") + ": " + esc(x.a) + " · " + '<a href="' + esc(x.u) + '">' + esc(x.l) + "</a></figcaption>" : "") + "</figure>";
  }
  function seasonTag(p) { return p.season ? ' · <b style="color:#C43A17">' + t(p.season === "summer" ? "summerOnly" : "winterOnly") + "</b>" : ""; }
  function placeSheet(p) {
    const st = CAT_STYLE[p.cat], saved = S.saved.p.includes(p.id);
    openSheet(placePhoto(p) + '<div class="detail-head"><div class="tile" style="background:' + st[0] + ";color:" + st[1] + '">' + icon(p.cat) + "</div><div><h2>" + esc(tx(p.name)) + '</h2><div class="muted small" style="margin-top:3px">' + esc(catLabel(p)) + " · " + esc(tx(p.area)) + " · " + price(p.budget) + placeStatus(p, true) + "</div></div></div>" +
      '<p style="font-size:16.5px;line-height:1.5">' + esc(tx(p.why)) + '</p><div class="chips" style="margin-top:12px">' + p.occ.split("").map((o) => '<span class="tag flame">' + esc(tx(OCC[o])) + "</span>").join("") + p.vibes.map((v) => '<span class="tag">' + esc(tx(VIBES[v])) + "</span>").join("") + "</div>" +
      (MAPS_KEY ? '<div class="map-frame"><div class="loading">' + t(navigator.onLine === false ? "mapOffline" : "loadingMap") + '</div><iframe src="' + esc(embedUrl(placeQuery(p))) + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen title="' + esc(tx(p.name)) + '"></iframe></div>' : "") +
      '<div class="actions"><a class="btn sea" href="' + (MAPS_KEY ? directionsUrl(placeQuery(p)) : placeLink(p)) + '">' + icon("pin") + (MAPS_KEY ? t("directions") : t("openMap")) + '</a><button class="btn ghost" data-act="save-p" data-id="' + p.id + '">' + icon("heart", saved ? ' style="fill:#F2542D;stroke:#F2542D"' : "") + (saved ? t("saved") : t("save")) + '</button><button class="btn ghost icon-only" data-act="share-p" data-id="' + p.id + '" aria-label="' + t("share") + '">' + icon("share") + "</button></div>" +
      '<p class="note">' + t("about") + "</p>");
  }

  function vGoOut() {
    topbar(t("tabGoOut"));
    const g = S.go;
    let h = (g.fromQuiz ? personaBox("goout", g) : "") + '<div class="filter-label" style="margin-top:2px">' + t("occasion") + '</div><div class="occasions">' + Object.keys(OCC).map((k) => '<button class="' + (g.occ === k ? "on" : "") + '" data-act="go-occ" data-v="' + k + '">' + icon(k) + esc(tx(OCC[k])) + "</button>").join("") + "</div>";
    h += '<div class="filter-label">' + t("budget") + '</div><div class="chips scroll">' + [[3, t("any")], [0, price(0)], [1, price(1)], [2, t("midUnder")]].map(([v, l]) => '<button class="chip' + (g.budget === v ? " on" : "") + '" data-act="go-budget" data-v="' + v + '">' + esc(l) + "</button>").join("") + "</div>";
    h += '<div class="filter-label">' + t("when") + '</div><div class="chips scroll">' + [["any", t("anyTime")]].concat(Object.keys(TIMES).map((k) => [k, tx(TIMES[k])])).map(([v, l]) => '<button class="chip' + (g.time === v ? " on" : "") + '" data-act="go-time" data-v="' + v + '">' + esc(l) + "</button>").join("") + "</div>";
    h += '<div class="filter-label">' + t("vibe") + '</div><div class="chips scroll">' + Object.keys(VIBES).map((v) => '<button class="chip' + (g.vibes.includes(v) ? " on" : "") + '" data-act="go-vibe" data-v="' + v + '">' + esc(tx(VIBES[v])) + "</button>").join("") + "</div>";
    h += '<div class="filter-label">' + t("rightNow") + '</div><div class="chips scroll"><button class="chip' + (g.openNow ? " on" : "") + '" data-act="go-open">' + esc(t("openOnly")) + '</button><button class="chip' + (NEAR ? " on" : "") + '" data-act="near">' + icon("pin") + esc(t("nearFirst")) + "</button></div>";
    h += '<div class="filter-label">' + t("weather") + '</div><div class="chips scroll">' + [[0, t("anyWeather")], [1, t("indoorOnly")]].map(([v, l]) => '<button class="chip' + (!!g.indoor === !!v ? " on" : "") + '" data-act="go-indoor" data-v="' + v + '">' + esc(l) + "</button>").join("") + "</div>";
    // Plan
    if (!currentPlan) currentPlan = buildPlan();
    h += '<div class="section-title">' + t("planTitle") + '<span>' + (currentPlan.length ? '<button class="link" data-act="share-plan">' + t("share") + "</button> · " : "") + '<button class="link" data-act="shuffle-plan">' + t("shuffle") + "</button></span></div>";
    if (currentPlan.length) {
      const labels = [t("stepStart"), t("stepEat"), t("stepEnd")], colors = ["#0F7A80", "#F2542D", "#F5B740"];
      h += '<div class="plan">' + currentPlan.map(([kind, id], i) => { const p = getPlace(id); return '<div class="step" data-act="place" data-id="' + id + '" role="button"><div class="num" style="background:' + colors[kind] + '">' + (i + 1) + '</div><div class="grow-1"><div class="lbl">' + labels[kind] + "</div><h4>" + esc(tx(p.name)) + '</h4><div class="muted small">' + esc(tx(p.area)) + " · " + price(p.budget) + "</div></div></div>"; }).join("") + "</div>";
    }
    const list = filterPlaces(g);
    h += '<div class="section-title">' + t("results") + " · " + list.length + '<button class="link" data-act="surprise">' + t("surprise") + "</button></div>";
    h += list.length ? list.map(placeItem).join("") : '<div class="empty"><b>🙂</b>' + t("noResults") + "</div>";
    return h;
  }

  let growTab = "habits", resOpen = false;
  function vGrow(tab) {
    if (tab) growTab = tab;
    topbar(t("tabGrow"));
    let h = '<div class="seg" style="margin-bottom:6px">' + [["habits", t("habits")], ["hobbies", t("hobbies")], ["tracker", t("tracker")]].map(([k, l]) => '<button class="' + (growTab === k ? "on" : "") + '" data-act="grow-tab" data-v="' + k + '">' + l + "</button>").join("") + "</div>";
    const inTracker = (id) => S.habits.some((x) => x.id === id);
    if (growTab === "habits") {
      h += '<div class="section-title">' + (S.habitPrefs || S.profile ? t("habitsFor") : t("habits")) + "</div>";
      h += rankHabits().map(habitCard).join("");
    } else if (growTab === "hobbies") {
      h += '<div style="height:10px"></div>' + rankHobbies().map((x) => '<div class="item"><div class="tile" style="background:#FFF1D2;color:#A86A00">' + icon("act") + '</div><div class="grow-1"><h3>' + esc(tx(x.name)) + " · " + price(x.c) + '</h3><div class="why" style="-webkit-line-clamp:3">' + esc(tx(x.desc)) + "</div>" +
        '<details style="margin-top:8px"><summary style="font-weight:700;color:var(--sea);cursor:pointer">' + t("firstWeek") + '</summary><ol class="plan-steps">' + x.plan[L()].map((s) => "<li>" + esc(s) + "</li>").join("") + "</ol></details>" +
        '<div style="margin-top:10px">' + (inTracker("hobby-" + x.id) ? '<span class="tag sea">✓ ' + t("added") + "</span>" : '<button class="btn sm ghost" data-act="add-hobby" data-id="' + x.id + '">' + icon("plus") + t("addToTracker") + "</button>") + "</div></div></div>").join("");
    } else {
      h += '<div style="height:10px"></div>';
      if (!S.habits.length) h += '<div class="empty"><b>' + t("trackerEmpty") + "</b>" + t("trackerEmptyText") + "</div>";
      const today = dayKey();
      h += S.habits.map((x, i) => {
        const done = !!x.log[today], days = [];
        for (let k = 6; k >= 0; k--) { const d = new Date(); d.setDate(d.getDate() - k); days.push(!!x.log[dayKey(d)]); }
        return '<div class="habit"><button class="check' + (done ? " on" : "") + '" data-act="toggle-habit" data-i="' + i + '" aria-label="' + t("doneToday") + '">' + icon("check") + '</button><div class="grow-1"><b>' + esc(habitName(x)) + '</b><div class="week-dots">' + days.map((d) => "<i" + (d ? ' class="on"' : "") + "></i>").join("") + "</div></div>" +
          '<div style="text-align:right"><div class="streak">' + streak(x) + " 🔥</div><button class=\"link small\" style=\"background:none;border:0;color:var(--muted);padding:4px 0\" data-act=\"remove-habit\" data-i=\"" + i + '">' + t("remove") + "</button></div></div>";
      }).join("");
      h += '<button class="btn ghost block" style="margin-top:14px" data-act="new-habit">' + icon("plus") + t("newHabit") + "</button>";
    }
    return h;
  }
  function habitName(x) {
    if (x.custom) return x.custom;
    if (x.id.startsWith("hobby-")) { const hb = HOBBIES.find((h) => "hobby-" + h.id === x.id); return hb ? (L() ? tx(hb.name) + " məşqi" : "Practise " + tx(hb.name).toLowerCase()) : x.id; }
    const hb = HABITS.find((h) => h.id === x.id); return hb ? tx(hb.name) : x.id;
  }
  function streak(x) {
    let n = 0; const d = new Date();
    if (!x.log[dayKey(d)]) d.setDate(d.getDate() - 1);
    while (x.log[dayKey(d)]) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }

  function vSaved() {
    topbar(t("tabSaved"));
    const ps = S.saved.p.map(getPlace).filter(Boolean), as = S.saved.a.map(getAct).filter(Boolean);
    let h = "";
    if (!ps.length && !as.length) h += '<div class="empty"><b>' + t("nothingSaved") + "</b>" + t("nothingSavedText") + "</div>";
    if (ps.length) h += '<div class="section-title">' + t("savedPlaces") + "</div>" + ps.map(placeItem).join("");
    if (as.length) h += '<div class="section-title">' + t("savedActs") + "</div>" + as.map((a) => actItem({ a })).join("");
    h += '<div class="section-title">' + t("settings") + '</div><div class="card"><div class="kv"><span>' + t("language") + '</span><div class="seg" style="width:190px"><button class="' + (S.lang === "en" ? "on" : "") + '" data-act="set-lang" data-l="en">EN</button><button class="' + (S.lang === "az" ? "on" : "") + '" data-act="set-lang" data-l="az">AZ</button></div></div>' +
      '<div class="kv"><span>' + t("retake") + '</span><button class="btn sm ghost" data-act="start-quiz">→</button></div></div>' +
      '<button class="btn block" style="margin-top:14px;background:#FDECEC;color:#B3261E" data-act="reset">' + t("resetAll") + "</button>" +
      '<p class="note">' + t("about") + "<br>Nə Edək? 1.0</p>";
    return h;
  }

  /* ---------- Events ---------- */
  function rerender() { const y = window.scrollY; render(); window.scrollTo(0, y); }
  document.addEventListener("click", (ev) => {
    const el = ev.target.closest("[data-act]"); if (!el) return;
    const d = el.dataset;
    switch (d.act) {
      case "go": go(d.to); break;
      case "back": if (route().name === "quiz" && quizStep > 0) { quizStep--; render(); } else if (history.length > 1) history.back(); else go("#/foryou", true); break;
      case "close": closeSheet(); break;
      case "confirm": { const f = onConfirm; onConfirm = null; closeSheet(); if (f) f(); break; }
      case "lang": S.lang = S.lang === "az" ? "en" : "az"; save(); rerender(); break;
      case "set-lang": S.lang = d.l; save(); rerender(); break;
      case "begin": S.onboarded = true; save(); go("#/foryou", true); render(); break;
      case "start-quiz": startIntent("hobby"); break;
      case "start-intent": startIntent(d.i); break;
      case "quiz-opt": {
        const q = curQuiz()[quizStep], v = JSON.parse(d.v);
        if (q.multi) {
          const arr = quizAns[q.key] || (quizAns[q.key] = []); const i = arr.indexOf(v);
          if (i >= 0) arr.splice(i, 1); else { if (arr.length >= q.multi) arr.shift(); arr.push(v); }
          render();
        } else { quizAns[q.key] = v; render(); setTimeout(quizNext, 180); }
        break;
      }
      case "quiz-next": quizNext(); break;
      case "save-a": ev.preventDefault(); ev.stopPropagation(); toggleSave("a", d.id); break;
      case "save-p": ev.stopPropagation(); toggleSave("p", d.id); if ($(".sheet")) placeSheet(getPlace(d.id)); break;
      case "place": placeSheet(getPlace(d.id)); break;
      case "go-occ": S.go.occ = d.v; delete S.go.fromQuiz; currentPlan = null; save(); rerender(); break;
      case "go-budget": S.go.budget = +d.v; delete S.go.fromQuiz; currentPlan = null; save(); rerender(); break;
      case "go-time": S.go.time = d.v; delete S.go.fromQuiz; currentPlan = null; save(); rerender(); break;
      case "go-vibe": { delete S.go.fromQuiz; const a = S.go.vibes, i = a.indexOf(d.v); if (i >= 0) a.splice(i, 1); else a.push(d.v); currentPlan = null; save(); rerender(); break; }
      case "shuffle-plan": currentPlan = buildPlan(); rerender(); break;
      case "share-plan": sharePlan(); break;
      case "share-p": sharePlace(getPlace(d.id)); break;
      case "go-open": S.go.openNow = !S.go.openNow; delete S.go.fromQuiz; currentPlan = null; save(); rerender(); break;
      case "near":
        if (NEAR) { NEAR = false; currentPlan = null; rerender(); break; }
        toast(t("locating"));
        locate().then((ll) => { HERE = ll; NEAR = true; currentPlan = null; rerender(); }).catch(() => toast(t("noLocation")));
        break;
      case "go-indoor": S.go.indoor = d.v === "1"; delete S.go.fromQuiz; currentPlan = null; save(); rerender(); break;
      case "surprise": { const l = filterPlaces(S.go); const pool = l.length ? l : filterPlaces(S.go, 1).length ? filterPlaces(S.go, 1) : filterPlaces(S.go, 2); if (pool.length) placeSheet(pool[Math.floor(Math.random() * pool.length)]); break; }
      case "res-open": resOpen = !resOpen; rerender(); break;
      case "grow-tab": growTab = d.v; rerender(); break;
      case "add-habit": S.habits.push({ id: d.id, log: {} }); save(); toast("✓ " + t("added")); rerender(); break;
      case "add-hobby": S.habits.push({ id: "hobby-" + d.id, log: {} }); save(); toast("✓ " + t("added")); rerender(); break;
      case "toggle-habit": { const x = S.habits[+d.i], k = dayKey(); if (x.log[k]) delete x.log[k]; else x.log[k] = 1; save(); rerender(); break; }
      case "remove-habit": S.habits.splice(+d.i, 1); save(); rerender(); break;
      case "new-habit":
        openSheet("<h2>" + t("newHabit") + '</h2><input class="field" id="hb-name" maxlength="50" placeholder="' + t("habitName") + '" style="margin:14px 0"><button class="btn primary block" data-act="create-habit">' + t("create") + "</button>");
        setTimeout(() => $("#hb-name") && $("#hb-name").focus(), 60); break;
      case "create-habit": { const v = ($("#hb-name").value || "").trim(); if (!v) break; S.habits.push({ id: "c-" + Date.now(), custom: v, log: {} }); save(); closeSheet(); rerender(); break; }
      case "reset": confirmSheet(t("resetConfirm"), t("delete"), () => { const lang = S.lang; S = clone(DEFAULT); S.lang = lang; save(); currentPlan = null; go("#/welcome", true); render(); }); break;
    }
  });
  document.addEventListener("keydown", (ev) => { if ((ev.key === "Enter" || ev.key === " ") && ev.target.matches('[role="button"][data-act]')) { ev.preventDefault(); ev.target.click(); } });

  function startIntent(id) {
    quizIntent = id; quizStep = 0; quizAns = {};
    if (route().name === "quiz") { go("#/quiz/" + id, true); render(); } else go("#/quiz/" + id);
  }
  
  function quizNext() {
    const Q = curQuiz(), q = Q[quizStep], A = quizAns;
    if (A[q.key] == null || (q.multi && !A[q.key].length)) return;
    if (quizStep < Q.length - 1) { quizStep++; render(); window.scrollTo(0, 0); return; }
    S.onboarded = true;
    if (quizIntent === "goout") {
      S.go = { occ: A.occ, budget: A.budget, time: A.time, vibes: A.vibes || [], fromQuiz: true }; currentPlan = null; save(); go("#/goout", true); return;
    }
    if (quizIntent === "hobby") S.profile = { social: A.social, energy: A.energy, setting: A.setting, interests: A.interests || [], budget: A.budget, time: A.time, goal: A.goal, chrono: A.chrono };
    if (quizIntent === "people") {
      const ints = [...new Set((A.styles || []).flatMap((x) => STYLE_INTERESTS[x] || []))];
      S.people = { social: A.size || "any", setting: "b", interests: ints.length ? ints : ["social"], styles: A.styles, comfort: A.comfort, format: A.format, free: A.free, budget: A.budget, time: 3, goal: "friends" };
    }
    if (quizIntent === "explore") S.explore = { kinds: A.kinds || [], occ: A.occ, budget: A.budget };
    if (quizIntent === "sights") S.sights = { where: A.where, time: A.time };
    if (quizIntent === "culture") S.culture = { kinds: A.kinds || [], occ: A.occ, budget: A.budget };
    if (quizIntent === "eat") S.eat = { occ: A.occ, cuisine: A.cuisine, mood: A.mood, time: A.time, budget: A.budget };
    if (quizIntent === "fun") S.fun = { when: A.when, mood: A.mood, budget: A.budget };
    if (quizIntent === "habit") S.habitPrefs = { goal: A.goal, mins: A.mins, when: A.when, at: A.at, block: A.block };
    save(); go("#/results/" + quizIntent, true);
  }
  function toggleSave(kind, id) {
    const arr = S.saved[kind], i = arr.indexOf(id);
    if (i >= 0) arr.splice(i, 1); else { arr.push(id); toast("♥ " + t("saved")); }
    save(); rerender();
  }

  window.addEventListener("hashchange", () => { closeSheet(); render(); window.scrollTo(0, 0); });
  try {
    const App = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.App;
    if (App) App.addListener("backButton", () => {
      if (closeSheet()) return;
      const r = route().name;
      if (r === "quiz" && quizStep > 0) { quizStep--; render(); return; }
      if (["foryou", "welcome", ""].includes(r)) { App.exitApp(); return; }
      if (["goout", "grow", "saved"].includes(r)) { go("#/foryou", true); return; }
      history.back();
    });
  } catch (e) {}

  render();
})();
