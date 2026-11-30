import assert from "node:assert/strict";
import * as L from "../public/js/logic.js";

let passed = 0;
const test = async (name, fn) => {
  try {
    await fn();
    passed++;
    console.log("ok  ", name);
  } catch (e) {
    console.error("FAIL", name, "\n", e);
    process.exitCode = 1;
  }
};
const uri = (c) => "spotify:track:" + c.repeat(22);

// ---------------- logica ----------------
await test("tempoMatches: marge, afronding, ontbrekend tempo", () => {
  assert.equal(L.tempoMatches(120.4, 120, 0), true);
  assert.equal(L.tempoMatches(121.6, 120, 1), false);
  assert.equal(L.tempoMatches(121.4, 120, 1), true);
  assert.equal(L.tempoMatches(null, 120, 5), false);
  assert.equal(L.tempoMatches(undefined, 120, 5), false);
  assert.equal(L.tempoMatches("abc", 120, 5), false);
});

await test("normKey negeert accenten, (remaster), feat. en hoofdletters", () => {
  assert.equal(L.normKey("Café del Mar (Remastered 2019)", "Energy 52"), L.normKey("cafe del mar", "ENERGY 52"));
  assert.equal(L.normKey("Song feat. X", "A & B"), L.normKey("Song", "A and B"));
});

await test("releaseYear en yearMatches", () => {
  assert.equal(L.releaseYear("1999"), 1999);
  assert.equal(L.releaseYear("1999-05"), 1999);
  assert.equal(L.releaseYear("1999-05-21"), 1999);
  assert.equal(L.releaseYear("onbekend"), null);
  assert.equal(L.releaseYear(undefined), null);
  assert.equal(L.yearMatches(1985, 1980, 1989), true);
  assert.equal(L.yearMatches(1980, 1980, 1989), true);
  assert.equal(L.yearMatches(1989, 1980, 1989), true);
  assert.equal(L.yearMatches(1990, 1980, 1989), false);
  assert.equal(L.yearMatches(1985, 1989, 1980), true);
  assert.equal(L.yearMatches(null, 1950, 2026), false);
});

await test("pickBestMatch kiest het juiste nummer en weigert verkeerde artiest", () => {
  const tracks = [
    { uri: uri("a"), name: "Blinding Lights", artists: ["Some Cover Band"] },
    { uri: uri("b"), name: "Blinding Lights - Remastered", artists: ["The Weeknd"] },
  ];
  assert.equal(L.pickBestMatch(tracks, { title: "Blinding Lights", artist: "The Weeknd" }).uri, uri("b"));
  assert.equal(L.pickBestMatch(tracks, { title: "Other Song", artist: "The Weeknd" }), null);
  assert.equal(L.pickBestMatch([{ uri: "spotify:track:short", name: "X", artists: ["Y"] }], { title: "X", artist: "Y" }), null);
});

await test("buildSearchQuery en mapSpotifyTracks", () => {
  assert.equal(L.buildSearchQuery({ title: 'Song (Live) "x"', artist: "A: B" }), "track:Song x artist:A B");
  assert.equal(L.buildSearchQuery({ title: "", artist: "A" }), "");
  assert.equal(L.buildSearchQuery({ q: "  hello   world " }), "hello world");
  assert.equal(L.buildSearchQuery({ q: "x".repeat(300) }).length, 100);
  const mapped = L.mapSpotifyTracks({ tracks: { items: [
    { uri: uri("a"), name: "N", artists: [{ name: "R" }], album: { name: "Al", release_date: "1987-03-02", images: [{ url: "u1" }, { url: "u2" }] }, duration_ms: 5 },
    { uri: "spotify:track:bad", name: "X" }, null,
  ] } });
  assert.deepEqual(mapped, [{ uri: uri("a"), name: "N", artists: ["R"], album: "Al", image: "u2", durationMs: 5, year: 1987 }]);
  assert.deepEqual(L.mapSpotifyTracks(null), []);
});

await test("spotifyIdFromUri", () => {
  assert.equal(L.spotifyIdFromUri(uri("a")), "a".repeat(22));
  assert.equal(L.spotifyIdFromUri("spotify:track:../x"), "");
});

await test("moveItem en sortTracks (BPM met null achteraan, titel, shuffle behoudt items)", () => {
  assert.deepEqual(L.moveItem([1, 2, 3, 4], 0, 2), [2, 3, 1, 4]);
  assert.deepEqual(L.moveItem([1, 2], 5, 0), [1, 2]);
  const t = [
    { title: "b", artist: "z", bpm: 130 },
    { title: "a", artist: "y", bpm: null },
    { title: "c", artist: "x", bpm: 100 },
  ];
  assert.deepEqual(L.sortTracks(t, "bpm-asc").map((x) => x.title), ["c", "b", "a"]);
  assert.deepEqual(L.sortTracks(t, "bpm-desc").map((x) => x.title), ["b", "c", "a"]);
  assert.deepEqual(L.sortTracks(t, "title").map((x) => x.title), ["a", "b", "c"]);
  assert.deepEqual(L.sortTracks(t, "artist").map((x) => x.artist), ["x", "y", "z"]);
  assert.equal(L.sortTracks(t, "shuffle").length, 3);
  assert.deepEqual(t.map((x) => x.title), ["b", "a", "c"], "origineel niet gemuteerd");
});

await test("toCsv: quotes, formule-injectie en Spotify-links", () => {
  const csv = L.toCsv([{ title: '=HYPERLINK("x")', artist: 'A "B"', bpm: 120, uri: uri("a") }]);
  assert.match(csv, /"'=HYPERLINK\(""x""\)"/);
  assert.match(csv, /"A ""B"""/);
  assert.match(csv, /https:\/\/open\.spotify\.com\/track\/a{22}/);
});

await test("formatDuration", () => {
  assert.equal(L.formatDuration(215000), "3:35");
  assert.equal(L.formatDuration(3723000), "1u 02m");
});

// ---------------- PKCE ----------------
await test("dataBuckets: blokken van 10 BPM die bpm ± marge afdekken", () => {
  assert.deepEqual(L.dataBuckets(120, 0), [120]);
  assert.deepEqual(L.dataBuckets(119, 2), [110, 120]);
  assert.deepEqual(L.dataBuckets(125, 5), [120, 130]);
  assert.deepEqual(L.dataBuckets(45, 5), [40, 50]);
  assert.deepEqual(L.dataBuckets(41, 1), [40]);
  assert.deepEqual(L.dataBuckets(220, 5), [210]);
});

await test("genreIndexSet: alle woorden moeten in de tag voorkomen, leeg = geen filter", () => {
  const names = ["rock", "dance pop", "pop dance", "indie pop", "hip hop"];
  assert.equal(L.genreIndexSet(names, "  "), null);
  assert.deepEqual([...L.genreIndexSet(names, "pop")], [1, 2, 3]);
  assert.deepEqual([...L.genreIndexSet(names, "Dance Pop")], [1, 2]);
  assert.deepEqual([...L.genreIndexSet(names, "HIP-HOP")], [4]);
  assert.equal(L.genreIndexSet(names, "metal").size, 0);
});

await test("filterRows: tempo, jaar, genre, ontdubbeling en volgorde (populairste eerst)", () => {
  const ID = (c) => c.repeat(22);
  const rows = [
    [ID("a"), "Song A", "Art 1", 120.2, 1985, 50, [1]],
    [ID("b"), "Song B", "Art 2", 121.9, 1995, 80, [1, 2]],
    [ID("c"), "Song C", "Art 3", 130, 1995, 99, [1]],   // tempo valt buiten de marge
    [ID("d"), "Song D", "Art 4", 120, 2010, 70, [0]],   // ander genre
    [ID("e"), "Song A (Remastered)", "Art 1", 120, 1985, 10, [1]], // dubbel van A
    [ID("f"), "Song F", "Art 6", 119.8, 1970, 60, [1]],  // te oud
    ["bad id", "Song G", "Art 7", 120, 1990, 90, [1]],   // ongeldige Spotify-ID
  ];
  const out = L.filterRows(rows, { bpm: 120, tol: 2, from: 1980, to: 2000, genreSet: new Set([1, 2]) });
  assert.deepEqual(out.map((o) => o.title), ["Song B", "Song A"]);
  assert.equal(out[0].uri, `spotify:track:${ID("b")}`);
  assert.equal(out[0].bpm, 122);
  assert.equal(L.filterRows(rows, { bpm: 120, tol: 2, from: 1950, to: 2026, genreSet: null }).length, 4);
});

await test("genre-operators: komma = of, min = uitsluiten, meerdere woorden = zelfde tag", () => {
  assert.deepEqual(L.parseGenreQuery("pop, rock -rap"), { terms: [["pop"], ["rock"]], not: ["rap"] });
  assert.deepEqual(L.parseGenreQuery("pop or rock | jazz"), { terms: [["pop"], ["rock"], ["jazz"]], not: [] });
  assert.deepEqual(L.parseGenreQuery("dance pop not rap"), { terms: [["dance", "pop"]], not: ["rap"] });
  const names = ["rock", "dance pop", "pop rap", "jazz", "trap", "indie pop"];
  const f = L.genreFilter(names, "pop, jazz -rap");
  assert.deepEqual([...f.include].sort(), [1, 2, 3, 5]);
  assert.deepEqual([...f.exclude], [2]); // "trap" bevat rap niet als los woord
  const onlyNot = L.genreFilter(names, "-rock");
  assert.equal(onlyNot.include, null);
  assert.deepEqual([...onlyNot.exclude], [0]);
  const ID = (c) => c.repeat(22);
  const rows = [[ID("a"), "A", "X", 120, 2000, 5, [1]], [ID("b"), "B", "Y", 120, 2000, 4, [2]], [ID("c"), "C", "Z", 120, 2000, 3, [3]]];
  const out = L.filterRows(rows, { bpm: 120, tol: 1, from: 1950, to: 2026, genreSet: f.include, excludeSet: f.exclude });
  assert.deepEqual(out.map((o) => o.title), ["A", "C"]);
});

await test("vertalingen: elke taal heeft dezelfde sleutels en dezelfde {parameters}", async () => {
  const { dictionaries, LANGS } = await import("../public/js/i18n.js");
  const ref = Object.keys(dictionaries.nl).sort();
  const params = (s) => (s.match(/\{\w+\}/g) || []).sort().join();
  for (const l of LANGS) {
    assert.deepEqual(Object.keys(dictionaries[l]).sort(), ref, `sleutels ${l}`);
    for (const k of ref) assert.equal(params(dictionaries[l][k]), params(dictionaries.nl[k]), `${l}:${k}`);
  }
});

await test("filterRows: nummers zonder jaartal (0) alleen bij volledig open jaarbereik", () => {
  const rows = [["a".repeat(22), "Song", "Art", 120, 0, 50, [0]]];
  const now = new Date().getFullYear();
  assert.equal(L.filterRows(rows, { bpm: 120, tol: 1, from: 1950, to: now, genreSet: null }).length, 1);
  assert.equal(L.filterRows(rows, { bpm: 120, tol: 1, from: 1980, to: now, genreSet: null }).length, 0);
});


// ---------------- SEO: statische pagina's ----------------
import fs from "node:fs";
import path from "node:path";
const PUB = path.resolve("public");
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
const pages = walk(PUB).filter((f) => f.endsWith("index.html"));
const urlOf = (f) => "/" + path.relative(PUB, path.dirname(f)).split(path.sep).filter(Boolean).join("/") + (path.relative(PUB, path.dirname(f)) ? "/" : "");

await test("seo: elke pagina heeft titel, beschrijving, canonical, hreflang (4 talen + x-default), Open Graph en geldige JSON-LD", () => {
  assert.equal(pages.length, 40);
  for (const f of pages) {
    const h = fs.readFileSync(f, "utf8");
    const own = urlOf(f);
    const title = h.match(/<title>([^<]+)<\/title>/)?.[1];
    const desc = h.match(/<meta name="description" content="([^"]+)"/)?.[1];
    assert.ok(title && title.length <= 66, `${own}: titel ontbreekt of is te lang (${title?.length})`);
    assert.ok(desc && desc.length >= 90 && desc.length <= 175, `${own}: beschrijving ${desc?.length}`);
    assert.ok(h.includes(`<link rel="canonical" href="https://bpm-playlist-maker.pages.dev${own}">`), `${own}: canonical`);
    assert.equal((h.match(/rel="alternate" hreflang="/g) || []).length, 5, `${own}: hreflang`);
    assert.ok(h.includes('property="og:image"') && h.includes('name="twitter:card"'), `${own}: og/twitter`);
    assert.equal((h.match(/<h1[ >]/g) || []).length, 1, `${own}: precies één h1`);
    for (const m of h.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)) JSON.parse(m[1]);
    assert.ok(/<html lang="(nl|en|fr|de)">/.test(h));
  }
});

await test("seo: interne links werken en hreflang-paren zijn wederzijds", () => {
  const exists = (u) => fs.existsSync(path.join(PUB, u.split("#")[0].split("?")[0], u.endsWith("/") || !path.extname(u.split("?")[0]) ? "index.html" : ""));
  const alts = new Map();
  for (const f of pages) {
    const h = fs.readFileSync(f, "utf8");
    for (const m of h.matchAll(/(?:href|src)="(\/[^"]*)"/g)) assert.ok(exists(m[1]), `${urlOf(f)}: kapotte link ${m[1]}`);
    alts.set(urlOf(f), [...h.matchAll(/hreflang="(nl|en|fr|de)" href="https:\/\/bpm-playlist-maker\.pages\.dev([^"]+)"/g)].map((m) => m[2]));
  }
  for (const [u, list] of alts) for (const other of list) assert.ok(alts.get(other)?.includes(u), `${u} verwijst naar ${other}, maar niet omgekeerd`);
});

await test("seo: sitemap bevat alle pagina's en robots.txt wijst ernaar", () => {
  const sm = fs.readFileSync(path.join(PUB, "sitemap.xml"), "utf8");
  for (const f of pages) assert.ok(sm.includes(`<loc>https://bpm-playlist-maker.pages.dev${urlOf(f)}</loc>`), urlOf(f));
  assert.match(fs.readFileSync(path.join(PUB, "robots.txt"), "utf8"), /Sitemap: https:\/\/bpm-playlist-maker\.pages\.dev\/sitemap\.xml/);
});

await test("seo: de tool-pagina bevat de echte tekst in de HTML (niet pas na JavaScript), in elke taal", () => {
  const checks = { "/": "Loop op het ritme.", "/en/": "Run to the beat.", "/fr/": "Cours au rythme.", "/de/": "Lauf im Takt." };
  for (const [u, h1] of Object.entries(checks)) {
    const h = fs.readFileSync(path.join(PUB, u, "index.html"), "utf8");
    assert.ok(h.includes(`>${h1}</h1>`), u);
    assert.ok(!/data-i18n="[^"]+"[^>]*><\/(p|span|h2|button|summary)>/.test(h), `${u}: lege vertaalelementen`);
  }
});

// ---------------- proxy ----------------

console.log(`\n${passed} tests geslaagd`);
