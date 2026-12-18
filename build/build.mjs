// Builds the static site from data/profile.mjs.
// Usage (from the app folder):  node build/build.mjs   then   node build/check.mjs
// Output: index.html (English), he/index.html (Hebrew, RTL), sitemap.xml, vercel.json (legacy CV redirects),
// build/og.html (source for images/og-image.png).

import { writeFileSync, mkdirSync, existsSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { profile as P, ui as U } from "../data/profile.mjs";
import { icon } from "./icons.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SITE = P.identity.siteUrl.replace(/\/$/, "");
const YEAR = new Date().getFullYear();
const ASSET_V = "17"; // bump to bust caches for css/js/og image
const GA_ID = "G-Q8BS0L75HM"; // Google Analytics 4 property for webplace.co.il
const MAIN_CV = P.cvs[0];

// CV files that were public before December 2026. They redirect to the main CV so old links keep working.
const LEGACY_CVS = ["Amir-Cabili-AI-Architect-CV-2026.pdf", "Amir-Cabili-CV-2026.pdf", "Amir-Cabili-CV-2026.docx"];

// Never publish a link to a CV that is not there.
for (const cv of P.cvs) if (!existsSync(join(ROOT, cv.file))) throw new Error(`Missing CV file: ${cv.file}`);

// ---------- text helpers ----------

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const NUM = /~?\d[\d,.]*(?:M|%)?(?:\+|[–-]\d[\d,.]*%?)/g;

/** Hyphenated terms must not break: in Hebrew a split "Full-Stack" reads in the wrong order. */
const keep = (s) => s.replace(/Full-Stack|Forward-Deployed/g, "<span class=\"nb\" dir=\"ltr\">$&</span>");
/** Rich text for the page body. Hebrew gets LTR isolation for numbers and [[...]] runs. */
function html(text, lang) {
  const s = typeof text === "string" ? text : text[lang];
  if (lang !== "he") return keep(esc(s.replace(/\[\[|\]\]/g, "")));
  return s
    .split(/(\[\[.*?\]\])/g)
    .map((part) => (part.startsWith("[[") ? `<bdi dir="ltr">${esc(part.slice(2, -2))}</bdi>` : keep(esc(part)).replace(NUM, (m) => `<bdi dir="ltr">${m}</bdi>`)))
    .join("");
}
/** Plain text for attributes and meta tags. */
const plain = (text, lang) => (typeof text === "string" ? text : text[lang]).replace(/\[\[|\]\]/g, "");
const attr = (text, lang) => esc(plain(text, lang));
/** Technology names stay left-to-right in both languages. */
const ltr = (text, lang) => (typeof text === "string" ? `<span dir="ltr">${esc(text)}</span>` : html(text, lang));
const ext = (url, label, cls = "") => `<a${cls ? ` class="${cls}"` : ""} href="${url}" target="_blank" rel="noopener">${label}</a>`;

// ---------- head + header ----------

const SECTIONS = ["cover", "ai", "frontuna", "stack", "story", "skills", "cv", "call"];

/**
 * Google Analytics 4. gtag.js loads only on the production domain, so local previews and
 * Vercel preview deployments never send data; there, every event is logged to the console
 * as "[ga]" instead. Interaction events (CV download, contact, sections, FAQ...) live in js/analytics.js.
 */
function analyticsHead(lang) {
  return `<script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    (function (h) {
      if (!/(^|\\.)webplace\\.co\\.il$/.test(h)) { window.GA_DEBUG = true; return; }
      var s = document.createElement("script");
      s.async = true;
      s.src = "https://www.googletagmanager.com/gtag/js?id=${GA_ID}";
      document.head.appendChild(s);
    })(location.hostname);
    gtag("js", new Date());
    gtag("set", "user_properties", { site_lang: "${lang}" });
    gtag("config", "${GA_ID}", { content_group: "${lang}", site_lang: "${lang}", allow_ad_personalization_signals: false });
  </script>`;
}

function head(lang) {
  const he = lang === "he";
  const url = he ? `${SITE}/he/` : `${SITE}/`;
  const id = P.identity;
  const og = `${SITE}/images/og-image.png?v=${ASSET_V}`;
  const ld = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url,
    inLanguage: lang,
    mainEntity: {
      "@type": "Person",
      name: id.name[lang],
      alternateName: id.name[he ? "en" : "he"],
      jobTitle: id.title[lang],
      description: `${id.description[lang]} ${id.support[lang]}`,
      url: `${SITE}/`,
      email: `mailto:${id.email}`,
      telephone: id.phone,
      address: { "@type": "PostalAddress", addressLocality: "Tel Aviv", addressCountry: "IL" },
      sameAs: [id.links.linkedin.url, id.links.github.url],
      knowsLanguage: ["he", "en"],
      knowsAbout: ["Full-Stack Engineering", "Software Architecture", "AI Engineering", "APIs and Data Architecture", "Cloud Engineering", ...P.skills.slice(0, 4).flatMap((g) => g.items)],
    },
  };
  const title = attr(U.meta.title, lang), desc = attr(U.meta.description, lang), alt = attr(U.meta.ogImageAlt, lang);
  return `<!doctype html>
<html lang="${lang}" dir="${he ? "rtl" : "ltr"}">
<head>
  <meta charset="utf-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1"/>
  <title>${title}</title>
  <meta name="description" content="${desc}"/>
  <meta name="theme-color" content="#04070d"/>
  <link rel="canonical" href="${url}"/>
  <link rel="alternate" hreflang="en" href="${SITE}/"/>
  <link rel="alternate" hreflang="he" href="${SITE}/he/"/>
  <link rel="alternate" hreflang="x-default" href="${SITE}/"/>
  <link rel="icon" href="/images/favicon.svg?v=3" type="image/svg+xml"/>
  <link rel="icon" href="/favicon.ico?v=3" sizes="32x32"/>
  <link rel="apple-touch-icon" href="/images/apple-touch-icon.png"/>
  <meta property="og:type" content="profile"/>
  <meta property="og:site_name" content="webplace.co.il"/>
  <meta property="og:url" content="${url}"/>
  <meta property="og:locale" content="${he ? "he_IL" : "en_US"}"/>
  <meta property="og:title" content="${title}"/>
  <meta property="og:description" content="${desc}"/>
  <meta property="og:image" content="${og}"/>
  <meta property="og:image:width" content="1200"/>
  <meta property="og:image:height" content="630"/>
  <meta property="og:image:alt" content="${alt}"/>
  <meta name="twitter:card" content="summary_large_image"/>
  <meta name="twitter:title" content="${title}"/>
  <meta name="twitter:description" content="${desc}"/>
  <meta name="twitter:image" content="${og}"/>
  <meta name="twitter:image:alt" content="${alt}"/>
  <link rel="preload" href="/fonts/archivo-latin.woff2" as="font" type="font/woff2" crossorigin/>${he ? `
  <link rel="preload" href="/fonts/heebo-hebrew.woff2" as="font" type="font/woff2" crossorigin/>` : ""}
  <link rel="preload" href="/images/hero.webp" as="image" type="image/webp" fetchpriority="high"/>
  <link rel="stylesheet" href="/css/site.css?v=${ASSET_V}"/>
  <link rel="stylesheet" href="/css/dark.css?v=${ASSET_V}"/>
  ${analyticsHead(lang)}
  <script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>
</head>`;
}

const cvLink = (lang, cls) => `<a class="${cls}" href="/${MAIN_CV.file}" download>${icon("download")}<span>${html(U.cvButton, lang)}</span></a>`;

function header(lang) {
  const he = lang === "he", o = he ? "en" : "he";
  return `
  <a class="skip" href="#main">${html(U.skip, lang)}</a>
  <header class="bar">
    <div class="bar-in">
      <a class="mark" href="#cover">${html(P.identity.name, lang)}</a>
      <nav class="rail" aria-label="${attr(U.navAria, lang)}">
        ${SECTIONS.map((s, i) => `<a href="#${s}"${i === 0 ? ' aria-current="true"' : ""}>${html(U.nav[s], lang)}</a>`).join("\n        ")}
      </nav>
      <div class="bar-actions">
        <a class="pill pill-lang" href="${he ? "/" : "/he/"}" hreflang="${o}" lang="${o}" dir="${he ? "ltr" : "rtl"}" aria-label="${attr(U.langSwitch, lang)}: ${attr(U.langAria, lang)}">${html(U.langSwitch, lang)}</a>
        ${cvLink(lang, "pill pill-cv")}
      </div>
    </div>
  </header>`;
}

/** Decorative photographs (empty alt). Prompts are in images/*.json. */
const PLATES = { ai: "wafer", frontuna: "servers", call: "telaviv" };
const plate = (id) => (PLATES[id] ? `<div class="plate" aria-hidden="true"><img src="/images/${PLATES[id]}.webp" alt="" width="1344" height="576" loading="lazy" decoding="async"/></div>` : "");
/** Circuit traces over the hero photo, in its own coordinates, running into the chip. */
function heroMedia() {
  const paths = [96, 168, 232, 300, 372, 444, 520, 600, 676].map((y0, i) => {
    const dy = 318 + i * 19 - y0;
    const d = `M-20 ${y0} H${360 + ((i * 97) % 260)} l${Math.abs(dy)} ${dy} H848`;
    return `<path class="tr" d="${d}"/><path class="tr-pulse" d="${d}" pathLength="100" style="--i:${i}"/>`;
  }).join("");
  return `<div class="hero-media" aria-hidden="true"><img src="/images/hero.webp" alt="" width="1344" height="752" fetchpriority="high" decoding="async"/><svg viewBox="0 0 1344 752" preserveAspectRatio="xMidYMid slice" focusable="false">${paths}</svg></div>`;
}

const section = (id, lang, body, cls = "") => `
    <section class="sec${cls}" id="${id}" aria-labelledby="${id}-h">${id === "cover" ? heroMedia() : plate(id)}
      <div class="wrap">
      ${body}
      </div>
    </section>`;
const H2 = (id, text, lang) => `<h2 id="${id}-h">${html(text, lang)}</h2>`;

// ---------- sections ----------

function cover(lang) {
  const id = P.identity;
  return section("cover", lang, `<div class="hero">
        <div class="hero-copy">
          <h1 id="cover-h"><span class="hero-name">${html(id.name, lang)}</span> <span class="hero-title">${html(id.title, lang)}</span></h1>
          <ul class="focus">${id.focus.map((f) => `<li>${html(f, lang)}</li>`).join("")}</ul>
          <p class="hero-desc">${html(id.description, lang)}</p>
          <p class="hero-support">${html(id.support, lang)}</p>
          <div class="actions">
            ${cvLink(lang, "btn btn-primary")}
            <a class="btn btn-line" href="#ai">${html(U.viewAi, lang)}</a>
          </div>
          <p class="hero-links">
            <a href="#frontuna">${html(U.explore, lang)}</a>
            ${ext(id.links.github.url, "GitHub")}
            ${ext(id.links.linkedin.url, "LinkedIn")}
            <a href="#call">${html(U.contactMe, lang)}</a>
          </p>
        </div>
        <figure class="layers">
          <ol>
            ${P.layers.map((l) => `<li><span class="lic">${icon(l.icon)}</span><span class="ln">${html(l.name, lang)}</span><span class="lt">${ltr(l.tech, lang)}</span></li>`).join("\n            ")}
          </ol>
          <figcaption>${html(U.layersCap, lang)}</figcaption>
        </figure>
      </div>`, " sec-dark sec-cover");
}

function ai(lang) {
  const A = P.ai, L = U.ai;
  const cell = (on) => `<td class="${on ? "yes" : "no"}">${on ? `${icon("checkPlain")}<span class="sr-only">${html(L.yes, lang)}</span>` : `<span aria-hidden="true">–</span><span class="sr-only">${html(L.no, lang)}</span>`}</td>`;
  return section("ai", lang, `${H2("ai", L.h, lang)}
      <p class="lede">${html(A.intro, lang)}</p>
      <figure class="pattern">
        <ol class="steps steps-5">
          ${A.flow.map((s) => `<li class="step is-${s.kind}"><strong>${html(s.name, lang)}</strong><span>${html(s.role, lang)}</span></li>`).join("\n          ")}
        </ol>
        <figcaption>${html(L.cap, lang)} <span class="key key-app">${html(L.app, lang)}</span> <span class="key key-model">${html(L.model, lang)}</span></figcaption>
      </figure>
      <div class="cols3">
        ${A.pillars.map((p) => `<div><h3>${html(p.title, lang)}</h3><p>${html(p.text, lang)}</p></div>`).join("\n        ")}
      </div>
      <div class="split">
        <div>
          <h3 id="ev-h">${html(L.evH, lang)}</h3>
          <table class="matrix" aria-labelledby="ev-h">
            <thead><tr><th scope="col">${html(L.tech, lang)}</th><th scope="col">Frontuna</th><th scope="col">HUB</th></tr></thead>
            <tbody>
              ${A.evidence.map((e) => `<tr><th scope="row">${html(e.name, lang)}</th>${cell(e.f)}${cell(e.h)}</tr>`).join("\n              ")}
            </tbody>
          </table>
        </div>
        <aside class="not-yet">
          <h3>${html(L.learnH, lang)}</h3>
          <p>${html(L.learnP, lang)}</p>
          <ul>${A.learning.map((x) => `<li>${html(x, lang)}</li>`).join("")}</ul>
        </aside>
      </div>`);
}

function frontuna(lang) {
  const F = P.frontuna, L = U.frontuna;
  return section("frontuna", lang, `<div class="case-head">
        <div>
          ${H2("frontuna", L.h, lang)}
          <p class="lede">${html(F.oneLine, lang)}</p>
          ${ext(P.identity.links.frontuna.url, html(L.visit, lang), "btn btn-primary")}
        </div>
        <dl class="facts">${F.facts.map((f) => `<div><dt>${html(f.k, lang)}</dt><dd>${html(f.v, lang)}</dd></div>`).join("")}</dl>
      </div>
      <div class="cols2">
        <div><h3>${html(L.problem, lang)}</h3><p>${html(F.problem, lang)}</p></div>
        <div><h3>${html(L.solution, lang)}</h3><p>${html(F.solution, lang)}</p></div>
      </div>
      <h3>${html(L.flowH, lang)}</h3>
      <figure class="arch">
        <ol class="steps steps-7">
          ${F.pipeline.map((s) => `<li class="step">${icon(s.icon)}<strong>${html(s.name, lang)}</strong><span>${html(s.role, lang)}</span></li>`).join("\n          ")}
        </ol>
        <div class="deps">
          <h4>${html(L.servicesH, lang)}</h4>
          <ul>${F.services.map((s) => `<li>${icon(s.icon)}<span><strong dir="ltr">${esc(s.name)}</strong> ${html(s.role, lang)}</span></li>`).join("")}</ul>
        </div>
        <figcaption>${html(L.flowCap, lang)}</figcaption>
      </figure>
      <div class="split">
        <div>
          <h3>${html(L.ownedH, lang)}</h3>
          <dl class="owned">${F.owned.map((o) => `<div><dt>${html(o.title, lang)}</dt><dd>${html(o.text, lang)}</dd></div>`).join("")}</dl>
        </div>
        <aside class="not-yet">
          <h3>${html(L.nextH, lang)}</h3>
          <ul>${F.next.map((x) => `<li>${html(x, lang)}</li>`).join("")}</ul>
          <h4>${html(L.upcomingH, lang)}</h4>
          <ul>${F.upcoming.map((x) => `<li>${html(x, lang)}</li>`).join("")}</ul>
        </aside>
      </div>`, " sec-dark");
}

function stack(lang) {
  return section("stack", lang, `${H2("stack", U.stack.h, lang)}
      <p class="lede">${html(U.stack.lede, lang)}</p>
      <div class="rows">
        ${P.stack.map((s) => `<article class="row"><h3>${html(s.title, lang)}</h3><div><p>${html(s.text, lang)}</p><p class="tech">${ltr(s.tech, lang)}</p></div><p class="proof"><strong>${html(U.stack.proof, lang)}</strong> ${html(s.proof, lang)}</p></article>`).join("\n        ")}
      </div>`);
}

function experience(lang) {
  const L = U.story;
  return section("story", lang, `${H2("story", L.h, lang)}
      <ol class="roles">
        ${P.experience.map((r) => `<li class="role" id="role-${r.id}">
          <p class="when">${html(r.dates, lang)}<span>${html(r.field, lang)}</span></p>
          <div>
            <h3>${ext(r.url, html(r.company, lang))}</h3>
            <p class="role-title">${html(r.title, lang)}</p>
            <ul>${r.bullets.map((b) => `<li>${html(b, lang)}</li>`).join("")}</ul>
          </div>
        </li>`).join("\n        ")}
      </ol>
      <p class="earlier"><strong>${html(L.earlier, lang)}:</strong> ${html(P.earlier, lang)}</p>
      <details class="more" id="journey"><summary>${html(L.angular, lang)}</summary><ul>${P.angular.map((a) => `<li>${html(a, lang)}</li>`).join("")}</ul></details>
      <div class="project">
        <h3>${html(L.projectH, lang)}</h3>
        <p>${ext(P.project.url, `<strong dir="ltr">${P.project.name}</strong>`)} (${P.project.when}). ${html(P.project.text, lang)}</p>
      </div>`, " sec-tint");
}

function skills(lang) {
  return section("skills", lang, `${H2("skills", U.skills.h, lang)}
      <dl class="skills">
        ${P.skills.map((g) => `<div><dt>${html(g.group, lang)}<span>${html(g.note, lang)}</span></dt><dd dir="ltr">${g.items.map((s) => `<span>${esc(s)}</span>`).join("")}</dd></div>`).join("\n        ")}
      </dl>
      <h3>${html(U.skills.edu, lang)}</h3>
      <ul class="edu">${P.education.map((e) => `<li><strong>${html(e.title, lang)}</strong><span>${html(e.school, lang)}${e.year ? `, ${e.year}` : ""}</span></li>`).join("")}</ul>`);
}

function cvs(lang) {
  return section("cv", lang, `${H2("cv", U.cv.h, lang)}
      <p class="lede">${html(U.cv.lede, lang)}</p>
      <div class="cvs">
        ${P.cvs.map((c, i) => `<article class="cv${i === 0 ? " is-main" : ""}">
          ${i === 0 ? `<p class="cv-tag">${html(U.cvDefault, lang)}</p>` : ""}
          <h3>${html(c.name, lang)}</h3>
          <p>${html(c.text, lang)}</p>
          <p class="cv-for">${html(c.for, lang)}</p>
          <a class="btn ${i === 0 ? "btn-primary" : "btn-line"}" href="/${c.file}" download>${icon("download")}<span>${html(U.cvCard, lang)}<span class="sr-only">: ${html(c.name, lang)}</span></span><small dir="ltr">${Math.round(statSync(join(ROOT, c.file)).size / 1024)} KB</small></a>
        </article>`).join("\n        ")}
      </div>
      <h3 class="qa-h">${html(U.qa.h, lang)}</h3>
      <div class="qa" id="qa">
        ${P.faq.map((f) => `<details><summary><span class="q-t">${html(f.q, lang)}</span></summary><p>${html(f.a, lang)}</p></details>`).join("\n        ")}
      </div>`, " sec-tint");
}

function contact(lang) {
  const id = P.identity, C = U.call;
  const row = (k, v) => `<div><dt>${k}</dt><dd>${v}</dd></div>`;
  return section("call", lang, `${H2("call", C.h, lang)}
      <div class="split">
        <div>
          <div class="actions">
            <a class="btn btn-primary" href="mailto:${id.email}?subject=${encodeURIComponent(plain(U.mailSubject, lang))}">${icon("mail")}<span>${html(U.emailButton, lang)}</span></a>
            ${cvLink(lang, "btn btn-line")}
          </div>
          <h3>${html(C.open, lang)}</h3>
          <ul class="open-to" dir="ltr" lang="en">${P.openTo.map((r) => `<li>${esc(r)}</li>`).join("")}</ul>
          <p>${html(id.availability, lang)}</p>
        </div>
        <dl class="contact">
          ${row(html(C.email, lang), `<a href="mailto:${id.email}" dir="ltr">${id.email}</a>`)}
          ${row(html(C.phone, lang), `<a href="${id.phoneHref}" dir="ltr">${id.phone}</a>`)}
          ${row("LinkedIn", ext(id.links.linkedin.url, `<span dir="ltr">${id.links.linkedin.label}</span>`))}
          ${row("GitHub", ext(id.links.github.url, `<span dir="ltr">${id.links.github.label}</span>`))}
          ${row(html(C.location, lang), html(id.location, lang))}
          ${row(html(C.citizenship, lang), html(id.citizenship, lang))}
          ${row(html(C.languages, lang), html(id.languages, lang))}
        </dl>
      </div>`, " sec-dark");
}

// ---------- page ----------

function page(lang) {
  return `${head(lang)}
<body>${header(lang)}
  <main id="main">${[cover, ai, frontuna, stack, experience, skills, cvs, contact].map((f) => f(lang)).join("")}
  </main>
  <footer class="foot"><p class="wrap">© ${YEAR} ${html(P.identity.name, lang)} · webplace.co.il</p></footer>
  <button type="button" class="to-top" id="to-top" aria-label="${attr(U.topAria, lang)}">${icon("arrowUp")}</button>
  <script src="/js/site.js?v=${ASSET_V}" defer></script>
  <script src="/js/analytics.js?v=${ASSET_V}" defer></script>
</body>
</html>
`;
}

const og = () => `<!doctype html><html lang="en"><head><meta charset="utf-8"/>
<style>
@font-face{font-family:A;src:url(../fonts/archivo-latin.woff2) format("woff2");font-weight:100 900;font-stretch:62% 125%}
*{box-sizing:border-box;margin:0}
body{width:1200px;height:630px;background:linear-gradient(90deg,rgba(4,7,13,.95),rgba(4,7,13,.8) 50%,rgba(4,7,13,.25)),linear-gradient(180deg,transparent 55%,#04070d),url(../images/hero.webp) center/cover #04070d;color:#eaf0ff;font-family:A,sans-serif;padding:64px 72px;display:flex;flex-direction:column;justify-content:space-between}
.n{font-size:34px;font-weight:700;color:#eaf0ff}
h1{font-size:84px;line-height:1.02;font-weight:850;font-stretch:118%;letter-spacing:-.025em;margin-top:14px;max-width:1000px}
.f{font-size:30px;color:#38e1ff;margin-top:26px}
.l{display:flex;border-top:2px solid #3d6cff;padding-top:22px}
.l div{flex:1;font-size:21px;color:#b9c9d9;line-height:1.4;padding-right:18px}
.l b{display:block;color:#f2f6fa;font-size:25px}
</style></head><body>
<div><p class="n">${esc(P.identity.name.en)}</p><h1>${esc(P.identity.title.en)}</h1><p class="f">${P.identity.focus.map((f) => esc(f.en)).join(" | ")}</p></div>
<div class="l">${P.layers.map((l) => `<div><b>${esc(l.name.en)}</b>${esc(plain(l.tech, "en"))}</div>`).join("")}</div>
</body></html>`;

// ---------- write ----------

const out = (rel, content) => {
  const file = join(ROOT, rel);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, content);
  console.log("wrote", rel, `${Buffer.byteLength(content)} bytes`);
};

out("index.html", page("en"));
out("he/index.html", page("he"));
out("build/og.html", og());
out("vercel.json", JSON.stringify({ redirects: LEGACY_CVS.map((f) => ({ source: `/${f}`, destination: `/${MAIN_CV.file}`, permanent: false })) }, null, 2) + "\n");
const alternates = `<xhtml:link rel="alternate" hreflang="he" href="${SITE}/he/"/><xhtml:link rel="alternate" hreflang="en" href="${SITE}/"/>`;
out("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
  <url><loc>${SITE}/</loc>${alternates}</url>
  <url><loc>${SITE}/he/</loc>${alternates}</url>
</urlset>
`);
