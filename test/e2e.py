import sys
import time
import unicodedata

from playwright.sync_api import sync_playwright


errors, csp = [], []


def wait_until(fn, timeout=10):
    # Polling in Python: Playwrights wait_for_function zou eval gebruiken, en dat verbiedt onze CSP.
    end = time.time() + timeout
    while time.time() < end:
        if fn():
            return
        time.sleep(0.1)
    raise AssertionError("timeout")


def titles(pg, sel):
    loc = pg.locator(sel + " .row strong")
    return [loc.nth(i).inner_text() for i in range(loc.count())]


def search(pg, genre="pop", y_from="1950", y_to="2026", bpm="120", tol="2"):
    pg.evaluate("document.getElementById('filters').open = true")
    b, t_ = int(bpm), int(tol)
    pg.evaluate("([a, c]) => { const lo = document.getElementById('bpm-lo'), hi = document.getElementById('bpm-hi'); lo.value = 40; hi.value = 220; lo.value = a; hi.value = c; lo.dispatchEvent(new Event('input')); hi.dispatchEvent(new Event('input')); }", [b - t_, b + t_])
    pg.fill("#genre", genre)
    pg.fill("#year-from", y_from)
    pg.fill("#year-to", y_to if y_to != "2026" else pg.get_attribute("#year-to", "max"))
    pg.click("#search-btn")
    wait_until(lambda: pg.inner_text("#status") not in ("", "Zoeken…") and pg.is_enabled("#search-btn"))
    return titles(pg, "#results")


def watch(pg):
    pg.on("pageerror", lambda e: errors.append(str(e)))
    pg.on("console", lambda m: (csp.append(m.text) if "Content Security" in m.text else None))
    pg.on("dialog", lambda d: d.dismiss())


def rows(pg):
    out = []
    loc = pg.locator("#results .row")
    for i in range(loc.count()):
        r = loc.nth(i)
        meta = r.locator(".meta span").inner_text()
        year = int(meta.rsplit("·", 1)[1]) if "·" in meta else None
        out.append((r.locator("strong").inner_text(), int(r.locator(".bpm").inner_text()), year))
    return out


with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])

    # A. zonder Spotify-verbinding kan je gewoon zoeken
    pg = b.new_context(locale="nl-BE").new_page()
    watch(pg)
    pg.goto("http://127.0.0.1:8799/")
    assert pg.input_value("#year-from") == "1950" and pg.input_value("#year-to") == pg.get_attribute("#year-to", "max")
    res = search(pg)
    print("status:", pg.inner_text("#status"))
    assert res, "resultaten zonder verbinding"
    pg.close()

    # B. verbonden: volledige flow
    pg = b.new_context(locale="nl-BE").new_page()
    watch(pg)
    pg.goto("http://127.0.0.1:8799/")
    assert pg.locator(".demo .scene").count() == 6 and pg.locator("#connect-btn, #export-btn, #manual-form").count() == 0

    # jaarschuiven: "van" duwt "tot" mee en omgekeerd
    pg.evaluate("document.getElementById('filters').open = true")
    pg.fill("#year-from", "2000"); pg.fill("#year-to", "1990")
    assert pg.input_value("#year-from") == "1990" and pg.input_value("#year-to") == "1990"
    pg.fill("#year-from", "1950"); pg.fill("#year-to", pg.get_attribute("#year-to", "max"))

    # tempo + marge
    search(pg, genre="pop", tol="2")
    r = rows(pg)
    print("pop 120±2:", len(r), r[:3])
    assert r and all(118 <= bpm <= 122 for _, bpm, _ in r)
    first_total = int(pg.inner_text("#status").split()[0])

    # jaarbereik
    search(pg, genre="pop", tol="2", y_from="1980", y_to="1989")
    r = rows(pg)
    print("pop 1980-1989:", len(r))
    assert r and all(1980 <= y <= 1989 for _, _, y in r), r
    assert int(pg.inner_text("#status").split()[0]) < first_total

    # exact en genre-filter
    search(pg, genre="hip hop", tol="0")
    r = rows(pg)
    assert r and all(bpm == 120 for _, bpm, _ in r), r

    # onbekend genre: duidelijke melding; leeg genre: alles
    search(pg, genre="zzzz")
    assert "Geen genre gevonden" in pg.inner_text("#status") and rows(pg) == []
    search(pg, genre="")
    assert rows(pg), "leeg genre = alle genres"

    # operators: "a, b" = of, "-x" sluit uit
    both = len(search(pg, genre="pop, rock", tol="5") and rows(pg)) and int(pg.inner_text("#status").split()[0])
    pop_n = (search(pg, genre="pop", tol="5"), int(pg.inner_text("#status").split()[0]))[1]
    assert both >= pop_n, (both, pop_n)
    no_rap = (search(pg, genre="hip hop -rap", tol="5"), pg.inner_text("#status"))[1]
    assert ("0 nummers" in no_rap) or int(no_rap.split()[0]) >= 0
    only_rap = (search(pg, genre="hip hop", tol="5"), int(pg.inner_text("#status").split()[0]))[1]
    excl = search(pg, genre="hip hop -rap", tol="5") and int(pg.inner_text("#status").split()[0])
    assert excl < only_rap, (excl, only_rap)

    # taal wisselen: elke taal heeft een eigen webadres
    pg.click('[data-lang="en"]')
    wait_until(lambda: pg.url.endswith("/en/"))
    assert pg.inner_text("h1") == "Run to the beat." and pg.evaluate("document.documentElement.lang") == "en"
    pg.click('[data-lang="fr"]')
    wait_until(lambda: pg.url.endswith("/fr/"))
    assert pg.inner_text("h1") == "Cours au rythme."
    pg.click('[data-lang="nl"]')
    wait_until(lambda: pg.url.endswith(":8799/"))
    assert pg.inner_text("h1") == "Loop op het ritme."

    # meer tonen
    search(pg, genre="", tol="5")
    n = len(rows(pg))
    total = int(pg.inner_text("#status").split()[0])
    assert n == 30 and total > 30, (n, total)
    pg.click("#more-btn")
    assert len(rows(pg)) == min(55, total)

    # playlist
    search(pg, genre="pop", tol="2")
    pg.click("#add-top")
    wait_until(lambda: pg.locator("#pl-list .row").count() == 25)
    print("summary:", pg.inner_text("#pl-summary"))
    assert "25 nummers" in pg.inner_text("#pl-summary")
    pg.select_option("#sort", "title")
    t = titles(pg, "#pl-list")
    ordered = pg.evaluate("""(t) => t.every((x, i) => i === 0 || t[i - 1].localeCompare(x, undefined, { sensitivity: 'base', numeric: true }) <= 0)""", t)
    assert ordered, t[:5]
    pg.locator("#pl-list .row").nth(0).get_by_role("button", name="omlaag").click()
    assert titles(pg, "#pl-list")[1] == t[0]
    pg.locator("#pl-list .row").nth(2).drag_to(pg.locator("#pl-list .row").nth(0))
    assert pg.locator("#results button:disabled").count() >= 25

    pg.context.grant_permissions(["clipboard-read", "clipboard-write"])
    pg.click("#copy-btn")
    wait_until(lambda: "25 links" in pg.inner_text("#export-result"))
    clip = pg.evaluate("navigator.clipboard.readText()").splitlines()
    assert len(clip) == 25 and all(l.startswith("https://open.spotify.com/track/") for l in clip), clip[:2]
    with pg.expect_download() as dl:
        pg.click("#csv-btn")
    csv = open(dl.value.path(), encoding="utf-8-sig").read()
    assert csv.splitlines()[0].replace(chr(34), "") == "Titel,Artiest,BPM,Spotify-link" and len(csv.splitlines()) == 26, csv[:80]

    pg.reload()
    pg.wait_for_selector("#pl-list .row")
    assert pg.locator("#pl-list .row").count() == 25, "draft hersteld"

    # alles toevoegen
    pg.evaluate("window.confirm = () => true")
    pg.click("#clear-btn")
    search(pg, genre="hip hop", tol="1")
    total = int(pg.inner_text("#status").split()[0])
    pg.click("#add-all")
    assert pg.locator("#pl-list .row").count() == min(total, 1000), (total, pg.locator("#pl-list .row").count())
    assert "toegevoegd" in pg.inner_text("#status")

    # drie stappen, tempo-info, genre-chips, scroll naar kopieerknop
    assert [pg.inner_text(f"#h-step{i} .num") for i in (1, 2, 3)] == ["1", "2", "3"]
    assert pg.locator("#presets, .chip[data-bpm]").count() == 0
    def setb(a, c):
        pg.evaluate("([a, c]) => { const lo = document.getElementById('bpm-lo'), hi = document.getElementById('bpm-hi'); lo.value = 40; hi.value = 220; lo.value = a; hi.value = c; lo.dispatchEvent(new Event('input')); hi.dispatchEvent(new Event('input')); }", [a, c])
        return pg.inner_text("#fit")
    assert "Wandelen" in setb(105, 115) and "Joggen" in setb(147, 153) and "Lopen" in setb(167, 173) and "Sprint" in setb(182, 188) and "Cooldown" in setb(90, 98)
    pg.click("[data-lang=en]")
    wait_until(lambda: pg.url.endswith("/en/"))
    wait_until(lambda: "suits best" in pg.inner_text("#fit"))
    pg.click("[data-lang=nl]")
    wait_until(lambda: pg.url.endswith(":8799/"))
    pg.wait_for_selector("#genre-chips [data-g='hip hop']")
    setb(98, 102)
    pg.click("#genre-chips [data-g='hip hop']")
    assert pg.get_attribute("#genre-chips [data-g='hip hop']", "data-state") == "inc"
    pg.click("#genre-chips [data-g='hip hop']")
    assert pg.get_attribute("#genre-chips [data-g='hip hop']", "data-state") == "exc"
    pg.click("#genre-chips [data-g='hip hop']")
    assert pg.get_attribute("#genre-chips [data-g='hip hop']", "data-state") == ""
    # chips voeren echt het filter: pop opnemen, rock uitsluiten
    setb(118, 122)
    pg.evaluate("document.getElementById('filters').open = true")
    pg.fill("#genre", "")
    pg.click("#genre-chips [data-g='pop']")
    pg.click("#search-btn")
    wait_until(lambda: "gevonden" in pg.inner_text("#status") and pg.is_enabled("#search-btn"))
    n_pop = int(pg.inner_text("#status").split()[0])
    pg.click("#genre-chips [data-g='rock']"); pg.click("#genre-chips [data-g='rock']")
    pg.click("#search-btn")
    wait_until(lambda: "gevonden" in pg.inner_text("#status") and pg.is_enabled("#search-btn"))
    assert int(pg.inner_text("#status").split()[0]) < n_pop
    # na zoeken staat stap 2 in beeld; na 'alles toevoegen' de kopieerknop
    pg.evaluate("window.scrollTo(0, 0)")
    pg.click("#search-btn")
    wait_until(lambda: pg.is_enabled("#search-btn"))
    wait_until(lambda: pg.evaluate("document.getElementById('step2').getBoundingClientRect().top < 300"))
    pg.evaluate("window.scrollTo(0, 0)")
    pg.click("#add-all")
    wait_until(lambda: pg.evaluate("(() => { const r = document.getElementById('copy-btn').getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight; })()"))
    assert pg.evaluate("getComputedStyle(document.getElementById('add-all')).backgroundColor") == "rgb(22, 138, 74)"
    # staat van de stappen: 1 en 2 klaar, 3 aan de beurt en bruikbaar; bij leeg lijstje staat 3 uit
    assert [pg.get_attribute(f"#step{i}", "data-state") for i in (1, 2, 3)] == ["done", "done", "current"]
    assert pg.is_enabled("#copy-btn") and pg.is_enabled("#csv-btn")
    pg.evaluate("window.confirm = () => true")
    pg.click("#clear-btn")
    assert pg.is_disabled("#copy-btn") and pg.is_disabled("#csv-btn") and pg.is_visible("#step3-empty")
    assert pg.get_attribute("#step2", "data-state") == "current" and pg.get_attribute("#step3", "data-state") == "todo"

    # gidsen: rekenmachine voor hartslagzones (Tanaka: 208 - 0,7 x 40 = 180) en tempopagina met ?bpm=
    pg.goto("http://127.0.0.1:8799/gids/hartslagzones/")
    assert pg.inner_text("h1").startswith("Hartslagzones")
    pg.fill("#hr-age", "40")
    assert "180" in pg.inner_text("#hr-result")
    assert pg.inner_text("tr[data-zone='2'] .hr-range").startswith("108–126")
    pg.fill("#hr-max", "190")
    assert "190" in pg.inner_text("#hr-result") and pg.inner_text("tr[data-zone='5'] .hr-range").startswith("171–190")
    pg.goto("http://127.0.0.1:8799/en/guides/running-cadence/")
    pg.click("text=find songs around 150 BPM")
    wait_until(lambda: "/en/" in pg.url and "bpm=150" in pg.url)
    wait_until(lambda: pg.inner_text("#bpm-label").replace("\u2013", "-").replace("\u00a0", "").replace("\u202f", "").replace(" ", "") == "147-153")
    pg.goto("http://127.0.0.1:8799/playlist/170-bpm/")
    assert pg.locator("table.tracks tbody tr").count() == 25
    pg.click(".cta a.btn-link")
    wait_until(lambda: "bpm=170" in pg.url)
    assert "167" in pg.inner_text("#bpm-label")
    b.close()
print("page errors:", errors)
print("csp:", csp)
sys.exit(1 if errors or csp else 0)
