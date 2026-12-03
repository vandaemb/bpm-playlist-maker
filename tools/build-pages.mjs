#!/usr/bin/env node
// Genereert alle statische pagina's in public/: per taal de tool (/, /en/, /fr/, /de/), drie gidsen en zes tempopagina's,
// plus sitemap.xml en robots.txt. Gebruik: node tools/build-pages.mjs   (geen afhankelijkheden; resultaat wordt gecommit)
import fs from "node:fs";
import path from "node:path";
import { dictionaries } from "../public/js/i18n.js";
import { dataBuckets } from "../public/js/logic.js";
import { SITE, LANGS, PREFIX, LOCALE, GUIDE_SECTION, TOOL, UI, TEMPOS, TEMPO_TEXT } from "./content/chrome.mjs";
import { cadence } from "./content/guide-cadence.mjs";
import { hr } from "./content/guide-hr.mjs";
import { music } from "./content/guide-music.mjs";

const PUB = path.resolve("public");
const GUIDES = [cadence, hr, music];
const G = Object.fromEntries(GUIDES.map((g) => [g.key, g]));
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const abs = (p) => SITE.origin + p;

// ---------- adressen ----------
const toolPath = (l) => `${PREFIX[l]}/`;
const guidePath = (l, key) => `${PREFIX[l]}/${GUIDE_SECTION[l]}/${G[key].slug[l]}/`;
const bpmPath = (l, n) => `${PREFIX[l]}/playlist/${n}-bpm/`;
const diskPath = (p) => path.join(PUB, p, "index.html");

// ---------- hulpfuncties ----------
function links(text, lang) {
  return text.replace(/\[\[([gtb]):([^|\]]*)\|([^\]]+)\]\]/g, (_, kind, arg, label) => {
    let href;
    if (kind === "g") href = guidePath(lang, arg);
    else if (kind === "b") href = bpmPath(lang, Number(arg));
    else href = toolPath(lang) + (arg ? `?bpm=${arg}` : "");
    return `<a href="${href}">${label}</a>`;
  });
}
const json = (o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, "\\u003c")}</script>`;

function head({ lang, title, desc, own, alts, ogAlt, ld = [] }) {
  const lines = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(desc)}">`,
    `<meta name="robots" content="index,follow,max-image-preview:large">`,
    `<link rel="canonical" href="${abs(own)}">`,
    ...LANGS.map((l) => `<link rel="alternate" hreflang="${l}" href="${abs(alts[l])}">`),
    `<link rel="alternate" hreflang="x-default" href="${abs(alts.nl)}">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:site_name" content="${SITE.name}">`,
    `<meta property="og:title" content="${esc(title)}">`,
    `<meta property="og:description" content="${esc(desc)}">`,
    `<meta property="og:url" content="${abs(own)}">`,
    `<meta property="og:locale" content="${LOCALE[lang]}">`,
    ...LANGS.filter((l) => l !== lang).map((l) => `<meta property="og:locale:alternate" content="${LOCALE[l]}">`),
    `<meta property="og:image" content="${abs("/og.jpg")}">`,
    `<meta property="og:image:width" content="1200">`,
    `<meta property="og:image:height" content="630">`,
    `<meta property="og:image:alt" content="${esc(ogAlt)}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${esc(title)}">`,
    `<meta name="twitter:description" content="${esc(desc)}">`,
    `<meta name="twitter:image" content="${abs("/og.jpg")}">`,
    ...ld.map(json),
  ];
  return lines.join("\n  ");
}

function langNav(lang, alts) {
  const items = LANGS.map((l) => `<a href="${alts[l]}" hreflang="${l}" lang="${l}" data-lang="${l}"${l === lang ? ' aria-current="true"' : ' aria-current="false"'}>${l.toUpperCase()}</a>`);
  return `<nav class="langs" aria-label="Language">${items.join("")}</nav>`;
}

const publisher = { "@type": "Organization", name: SITE.name, url: SITE.origin + "/", logo: { "@type": "ImageObject", url: abs("/apple-touch-icon.png") } };

function exploreBlock(lang) {
  const ui = UI[lang];
  const gl = GUIDES.map((g) => `<li><a href="${guidePath(lang, g.key)}">${esc(g[lang].h1)}</a></li>`).join("");
  const tl = TEMPOS.map((n) => `<li><a href="${bpmPath(lang, n)}"><strong>${n} BPM</strong> <span>${esc(TEMPO_TEXT[n][lang].act)}</span></a></li>`).join("");
  return `<section class="card explore" aria-labelledby="h-explore">
      <h2 id="h-explore">${esc(ui.exploreTitle)}</h2>
      <p class="muted">${esc(ui.exploreSub)}</p>
      <div class="explore-grid">
        <div><h3>${esc(ui.guides)}</h3><ul>${gl}</ul></div>
        <div><h3>${esc(ui.playlists)}</h3><ul>${tl}</ul></div>
      </div>
    </section>`;
}
function footNav(lang) {
  const ui = UI[lang];
  const all = [...GUIDES.map((g) => `<a href="${guidePath(lang, g.key)}">${esc(g[lang].h1.split(":")[0])}</a>`), ...TEMPOS.map((n) => `<a href="${bpmPath(lang, n)}">${n} BPM</a>`)];
  return `<nav class="footnav" aria-label="${esc(ui.footnavLabel)}">${all.join(" · ")}</nav>`;
}

// ---------- tool-pagina per taal ----------
function i18nFill(html, lang) {
  const D = dictionaries[lang];
  const get = (k) => {
    if (D[k] == null) throw new Error(`vertaling ontbreekt: ${lang}.${k}`);
    return D[k];
  };
  html = html.replace(/<([a-z0-9]+)([^>]*?)\sdata-i18n="([^"]+)"([^>]*)>([^<]*)<\/\1>/g, (_, tag, a, k, b) => `<${tag}${a} data-i18n="${k}"${b}>${esc(get(k))}</${tag}>`);
  html = html.replace(/<[a-z][^>]*\sdata-i18n-(?:placeholder|aria|title)="[^"]+"[^>]*>/g, (tag) => {
    for (const [, kind, k] of [...tag.matchAll(/\sdata-i18n-(placeholder|aria|title)="([^"]+)"/g)]) {
      const attr = kind === "aria" ? "aria-label" : kind;
      const val = esc(get(k));
      tag = new RegExp(`\\s${attr}="`).test(tag) ? tag.replace(new RegExp(`(\\s${attr}=")[^"]*"`), `$1${val}"`) : tag.replace(/>$/, ` ${attr}="${val}">`);
    }
    return tag;
  });
  return html;
}

function faqLd(lang) {
  const D = dictionaries[lang];
  const pairs = [["q1", "a1"], ["q2", "a2"], ["q3", "a3"], ["q5", "a5"], ["q7", "a7"], ["q6", "a6"]];
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: lang,
    mainEntity: pairs.map(([q, a]) => {
      let text = D[`faq.${a}`];
      if (a === "a2") text = [D["faq.a2"], D["faq.op1"], D["faq.op2"], D["faq.op3"], D["faq.op4"], D["faq.a2b"]].join(" ");
      return { "@type": "Question", name: D[`faq.${q}`], acceptedAnswer: { "@type": "Answer", text } };
    }),
  };
}

const template = fs.readFileSync(path.resolve("src/app.html"), "utf8");
const written = [];
function write(p, html) {
  const file = diskPath(p);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
  written.push(p);
}

// Opruimen van eerder gegenereerde mappen (alleen die van dit script)
for (const d of ["en", "fr", "de", "gids", "playlist"]) fs.rmSync(path.join(PUB, d), { recursive: true, force: true });

for (const lang of LANGS) {
  const alts = Object.fromEntries(LANGS.map((l) => [l, toolPath(l)]));
  const m = TOOL[lang];
  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: SITE.name,
      url: abs(toolPath(lang)),
      description: m.desc,
      inLanguage: lang,
      applicationCategory: "SportsApplication",
      operatingSystem: "Any (web browser)",
      browserRequirements: "Requires JavaScript",
      offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
      image: abs("/og.jpg"),
    },
    faqLd(lang),
  ];
  let html = template
    .replace("{{lang}}", lang)
    .replace("{{head}}", head({ lang, title: m.title, desc: m.desc, own: toolPath(lang), alts, ogAlt: m.ogAlt, ld }))
    .replace("{{home}}", toolPath(lang))
    .replace("{{langs}}", langNav(lang, alts))
    .replace("{{explore}}", exploreBlock(lang))
    .replace("{{footnav}}", footNav(lang));
  html = i18nFill(html, lang);
  if (html.includes("{{")) throw new Error("onopgeloste placeholder in tool-pagina " + lang);
  write(toolPath(lang), html);
}

// ---------- gedeelde schil voor gidsen en tempopagina's ----------
function shell({ lang, headHtml, homeHref, langsHtml, body }) {
  const D = dictionaries[lang];
  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="color-scheme" content="light">
  <meta name="theme-color" content="#0b2a30">
  ${headHtml}
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png">
  <link rel="stylesheet" href="/style.css">
  ${body.script || ""}
</head>
<body>
  <header class="bar">
    <a class="brand" href="${homeHref}"><img src="/logo.svg" alt="" width="28" height="28"><span>${esc(D["app.name"])}</span></a>
    ${langsHtml}
  </header>
  <main>
    ${body.main}
  </main>
  <footer>
    ${footNav(lang)}
    <p><span>${esc(D["footer.pre"])}</span> <a href="https://zenodo.org/records/11453410" target="_blank" rel="noopener">Almost a million Spotify tracks</a>, <a href="https://huggingface.co/datasets/maharshipandya/spotify-tracks-dataset" target="_blank" rel="noopener">Spotify Tracks Dataset</a>, <a href="https://github.com/gdstudio-org/Embeat" target="_blank" rel="noopener">Embeat</a> <span>${esc(D["footer.post"])}</span></p>
    <p class="credit"><span>${esc(D["footer.photo"])}</span>: <a href="https://www.pexels.com/nl-nl/foto/vrouw-mevrouw-berg-wandelen-5733614/" target="_blank" rel="noopener">Gregory Costa / Pexels</a></p>
  </footer>
</body>
</html>
`;
}
const crumbs = (lang, label) => {
  const ui = UI[lang];
  return `<nav class="crumbs" aria-label="${esc(ui.breadcrumb)}"><a href="${toolPath(lang)}">${esc(ui.home)}</a> <span aria-hidden="true">›</span> <span aria-current="page">${esc(label)}</span></nav>`;
};
const breadcrumbLd = (lang, label, own) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: UI[lang].home, item: abs(toolPath(lang)) },
    { "@type": "ListItem", position: 2, name: label, item: abs(own) },
  ],
});
const ctaCard = (lang, bpm) => {
  const ui = UI[lang];
  return `<section class="card cta" aria-labelledby="h-cta">
      <h2 id="h-cta">${esc(ui.ctaTitle)}</h2>
      <p class="muted">${esc(ui.ctaText)}</p>
      <a class="btn-link" href="${toolPath(lang)}${bpm ? `?bpm=${bpm}` : ""}">${esc(bpm ? ui.bpmMake(bpm) : ui.ctaBtn)}</a>
    </section>`;
};

// ---------- gidsen ----------
for (const g of GUIDES) {
  const alts = Object.fromEntries(LANGS.map((l) => [l, guidePath(l, g.key)]));
  for (const lang of LANGS) {
    const c = g[lang];
    const ui = UI[lang];
    const own = guidePath(lang, g.key);
    const ld = [
      {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: c.h1,
        description: c.desc,
        inLanguage: lang,
        datePublished: SITE.date,
        dateModified: SITE.date,
        mainEntityOfPage: abs(own),
        image: abs("/og.jpg"),
        author: publisher,
        publisher,
      },
      breadcrumbLd(lang, c.h1, own),
    ];
    let calc = "";
    if (g.calc) {
      const k = c.calc;
      const rows = k.rows.map((r, i) => {
        const [lo, hi] = g.zones[i];
        return `<tr data-zone="${i + 1}" data-lo="${lo}" data-hi="${hi}"><th scope="row">${r[0]}</th><td>${lo}–${hi}%</td><td class="hr-range">–</td><td>${esc(r[1])}</td><td>${esc(r[2])}</td></tr>`;
      }).join("");
      calc = `<section class="card calc" aria-labelledby="h-calc">
      <h2 id="h-calc">${esc(k.title)}</h2>
      <div class="calc-fields">
        <label><span>${esc(k.age)}</span><input id="hr-age" type="number" inputmode="numeric" min="10" max="99" step="1" autocomplete="off"></label>
        <label><span>${esc(k.max)}</span><input id="hr-max" type="number" inputmode="numeric" min="100" max="230" step="1" autocomplete="off"></label>
      </div>
      <p class="muted small">${esc(k.hint)}</p>
      <p id="hr-result" class="fit" role="status" aria-live="polite" data-tpl="${esc(k.result)}" data-unit="${esc(k.unit)}" hidden></p>
      <div class="table-wrap"><table class="zones"><thead><tr>${k.cols.map((h) => `<th scope="col">${esc(h)}</th>`).join("")}</tr></thead><tbody>${rows}</tbody></table></div>
    </section>`;
    }
    const secs = c.sections.map((s) => `<h2>${esc(s.h)}</h2>${s.p.map((p) => `<p>${links(esc(p), lang)}</p>`).join("")}`).join("\n      ");
    const disclaimer = g.disclaimer ? `<p class="note-box">${esc(ui.disclaimer)}</p>` : "";
    const src = `<h2>${esc(ui.sources)}</h2><ul class="sources">${g.sources.map(([n, u]) => `<li><a href="${u}" target="_blank" rel="noopener nofollow">${esc(n)}</a></li>`).join("")}</ul>`;
    const rel = `<section class="card explore" aria-labelledby="h-rel"><h2 id="h-rel">${esc(ui.related)}</h2><ul class="rel">${g.related.map((k) => `<li><a href="${guidePath(lang, k)}">${esc(G[k][lang].h1)}</a></li>`).join("")}</ul></section>`;
    const main = `${crumbs(lang, c.h1)}
    <section class="hero compact"><h1>${esc(c.h1)}</h1><p>${esc(c.lead)}</p></section>
    ${calc}
    <article class="card prose">
      ${secs}
      ${disclaimer}
      ${src}
    </article>
    ${ctaCard(lang)}
    ${rel}`;
    const html = shell({
      lang,
      headHtml: head({ lang, title: c.title, desc: c.desc, own, alts, ogAlt: TOOL[lang].ogAlt, ld }),
      homeHref: toolPath(lang),
      langsHtml: langNav(lang, alts),
      body: { main, script: g.calc ? '<script type="module" src="/js/zones.js"></script>' : "" },
    });
    write(own, html);
  }
}

// ---------- tempopagina's met echte nummers uit de dataset ----------
function topTracks(n, limit = 25) {
  const rows = [];
  for (const b of dataBuckets(n, 1)) rows.push(...JSON.parse(fs.readFileSync(path.join(PUB, "data", `bpm-${b}.json`), "utf8")));
  const seen = new Set();
  return rows
    .filter((r) => Math.abs(r[3] - n) <= 1.5 && r[1] && r[2])
    .sort((a, b) => b[5] - a[5] || String(a[1]).localeCompare(String(b[1])))
    .filter((r) => {
      const k = `${r[1]}|${r[2]}`.toLowerCase();
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    })
    .slice(0, limit);
}
for (const n of TEMPOS) {
  const tracks = topTracks(n);
  const alts = Object.fromEntries(LANGS.map((l) => [l, bpmPath(l, n)]));
  for (const lang of LANGS) {
    const ui = UI[lang];
    const tx = TEMPO_TEXT[n][lang];
    const own = bpmPath(lang, n);
    const title = ui.bpmTitle(n);
    const desc = ui.bpmDesc(n, tx.act);
    const rows = tracks.map((r, i) => `<tr><td class="rank">${i + 1}</td><td>${esc(r[1])}</td><td>${esc(r[2])}</td><td>${r[4] ? r[4] : "–"}</td><td>${Math.round(r[3])}</td></tr>`).join("");
    const others = TEMPOS.filter((x) => x !== n).map((x) => `<li><a href="${bpmPath(lang, x)}">${x} BPM</a></li>`).join("");
    const guideLinks = GUIDES.map((g) => `<li><a href="${guidePath(lang, g.key)}">${esc(g[lang].h1)}</a></li>`).join("");
    const ld = [
      {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: ui.bpmH1(n),
        description: desc,
        inLanguage: lang,
        url: abs(own),
        dateModified: SITE.date,
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: tracks.length,
          itemListElement: tracks.map((r, i) => ({ "@type": "ListItem", position: i + 1, name: `${r[1]} – ${r[2]}` })),
        },
      },
      breadcrumbLd(lang, ui.bpmH1(n), own),
    ];
    const main = `${crumbs(lang, ui.bpmH1(n))}
    <section class="hero compact"><h1>${esc(ui.bpmH1(n))}</h1><p>${esc(tx.blurb)}</p></section>
    <section class="card bpm-page" aria-labelledby="h-list">
      <p class="fit">${esc(ui.bpmFor)}: ${esc(tx.act)}</p>
      <h2 id="h-list">${esc(ui.bpmList(n))}</h2>
      <p class="muted small">${esc(ui.bpmListNote)}</p>
      <div class="table-wrap"><table class="tracks"><thead><tr><th scope="col">#</th><th scope="col">${esc(ui.colTitle)}</th><th scope="col">${esc(ui.colArtist)}</th><th scope="col">${esc(ui.colYear)}</th><th scope="col">${esc(ui.colBpm)}</th></tr></thead><tbody>${rows}</tbody></table></div>
    </section>
    ${ctaCard(lang, n)}
    <section class="card explore" aria-labelledby="h-more">
      <h2 id="h-more">${esc(ui.otherTempos)}</h2>
      <ul class="chip-links">${others}</ul>
      <h3>${esc(ui.guides)}</h3>
      <ul class="rel">${guideLinks}</ul>
    </section>`;
    const html = shell({
      lang,
      headHtml: head({ lang, title, desc, own, alts, ogAlt: TOOL[lang].ogAlt, ld }),
      homeHref: toolPath(lang),
      langsHtml: langNav(lang, alts),
      body: { main },
    });
    write(own, html);
  }
}

// ---------- sitemap en robots ----------
const groups = [
  Object.fromEntries(LANGS.map((l) => [l, toolPath(l)])),
  ...GUIDES.map((g) => Object.fromEntries(LANGS.map((l) => [l, guidePath(l, g.key)]))),
  ...TEMPOS.map((n) => Object.fromEntries(LANGS.map((l) => [l, bpmPath(l, n)]))),
];
const urls = [];
for (const [i, grp] of groups.entries()) {
  for (const l of LANGS) {
    const alt = [...LANGS.map((x) => `<xhtml:link rel="alternate" hreflang="${x}" href="${abs(grp[x])}"/>`), `<xhtml:link rel="alternate" hreflang="x-default" href="${abs(grp.nl)}"/>`].join("");
    urls.push(`<url><loc>${abs(grp[l])}</loc><lastmod>${SITE.date}</lastmod><priority>${i === 0 ? (l === "nl" ? "1.0" : "0.9") : "0.7"}</priority>${alt}</url>`);
  }
}
fs.writeFileSync(path.join(PUB, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join("\n")}\n</urlset>\n`);
fs.writeFileSync(path.join(PUB, "robots.txt"), `User-agent: *\nAllow: /\nDisallow: /data/\n\nSitemap: ${SITE.origin}/sitemap.xml\n`);
console.log(`${written.length} pagina's, ${urls.length} adressen in de sitemap`);
