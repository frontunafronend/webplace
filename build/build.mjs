// Builds the static site from data/profile.mjs.
// Usage (from the app folder):  node build/build.mjs
// Output: index.html (English), he/index.html (Hebrew, RTL), sitemap.xml, build/og.html (source for the share image).
//
// Visual world: a powered-on datasheet. The person is part AC-26; sections are numbered
// datasheet chapters on a dark board, signals run through the wires, the skills form a 48-pin package.
// Photographs in /images are generated with Higgsfield (prompts in images/*.json sidecars).

import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { profile as P, ui as U } from "../data/profile.mjs";
import { icon } from "./icons.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SITE = P.identity.siteUrl.replace(/\/$/, "");
const BUILD_DATE = new Date();
const ASSET_V = "14"; // bump to bust caches for css/js
const GA_ID = "G-Q8BS0L75HM"; // Google Analytics 4 property for webplace.co.il
const D = U.ds;
const REV = `${BUILD_DATE.getFullYear()}.${String(BUILD_DATE.getMonth() + 1).padStart(2, "0")}`;
const GROUP_CODES = ["FE", "AI", "QA", "FS", "WW"];
const NODE_ICONS = { Vercel: "cloud", "Google Cloud Run": "server", "Neon PostgreSQL": "database", Paddle: "card", Resend: "send", "Vercel Blob": "box" };

// ---------- text helpers ----------

const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const NUM = /~?\d[\d,.]*(?:M|%)?(?:\+|[–-]\d[\d,.]*%?)/g;

/** Rich text for the page body. Hebrew gets LTR isolation for numbers and [[...]] runs. */
function html(text, lang) {
  const s = typeof text === "string" ? text : text[lang];
  if (lang !== "he") return esc(s.replace(/\[\[|\]\]/g, ""));
  return s
    .split(/(\[\[.*?\]\])/g)
    .map((part) =>
      part.startsWith("[[")
        ? `<bdi dir="ltr">${esc(part.slice(2, -2))}</bdi>`
        : esc(part).replace(NUM, (m) => `<bdi dir="ltr">${m}</bdi>`)
    )
    .join("");
}

/** Plain text for attributes and meta tags. Hebrew uses Unicode isolates instead of tags. */
function plain(text, lang) {
  const s = typeof text === "string" ? text : text[lang];
  if (lang !== "he") return s.replace(/\[\[|\]\]/g, "");
  return s.replace(/\[\[(.*?)\]\]/g, "⁦$1⁩").replace(NUM, (m) => `⁦${m}⁩`);
}

const attr = (text, lang) => esc(plain(text, lang));

// ---------- data helpers ----------

function monthsBetween(start, end) {
  const [sy, sm] = start.split("-").map(Number);
  const e = end ? end.split("-").map(Number) : [BUILD_DATE.getFullYear(), BUILD_DATE.getMonth() + 1];
  return (e[0] - sy) * 12 + (e[1] - sm);
}
const roleYears = (id) => {
  const r = P.experience.find((x) => x.id === id);
  return Math.round((monthsBetween(r.start, r.end) / 12) * 10) / 10;
};
const fmtYears = (n, lang) => n.toLocaleString(lang === "he" ? "he-IL" : "en-US", { maximumFractionDigits: 1 });
const pct = (v, max) => `${Math.max(2, Math.round((v / max) * 1000) / 10)}%`;
const docDate = (lang) => BUILD_DATE.toLocaleDateString(lang === "he" ? "he-IL" : "en-US", { month: "long", year: "numeric" });

// ---------- datasheet chrome ----------

const SECTIONS = ["cover", "impact", "story", "journey", "numbers", "ai", "frontuna", "skills", "qa", "call"];
const secNo = (id) => SECTIONS.indexOf(id) + 1;

const H2 = (id, lang) =>
  `<h2 class="sh" data-reveal><span class="sh-no">${String(secNo(id)).padStart(2, "0")}</span><span class="sh-t">${html(U.nav[id], lang)}</span></h2>`;

const IMAGES = {
  chip: { w: 1168, h: 880 },
  wafer: { w: 1344, h: 576 },
  servers: { w: 1344, h: 576 },
  telaviv: { w: 1344, h: 576 },
};
/** Full-bleed photographic band with the section heading set on it. Photos are atmosphere: empty alt. */
const H2band = (id, lang, img) =>
  `<div class="band band-${img}" data-reveal data-parallax>
        <div class="band-media" aria-hidden="true"><img src="/images/${img}.webp" alt="" width="${IMAGES[img].w}" height="${IMAGES[img].h}" loading="lazy" decoding="async"/></div>
        ${H2(id, lang)}
      </div>`;
const H3 = (no, inner, tag = "h3") => `<${tag} class="ssh"><span class="ssh-no">${no}</span><span>${inner}</span></${tag}>`;
const capNo = (word, no, lang) => `<span class="cap-no">${html(word, lang)} <bdi dir="ltr">${no}</bdi>.</span>`;
const tcap = (no, inner, lang) => `<caption>${capNo(D.table, no, lang)} ${inner}</caption>`;
const fcap = (no, inner, lang) => `<figcaption>${capNo(D.figure, no, lang)} ${inner}</figcaption>`;

/** Datasheet page footer that closes every section. Decorative. */
const folio = (id, lang) => `
      <p class="folio" aria-hidden="true"><span><b dir="ltr">${D.part}</b> ${html(P.identity.name, lang)} · ${html(D.doc, lang)}</span><span>${html(D.rev, lang)} <bdi dir="ltr">${REV}</bdi></span><span>${html(D.page, lang)} ${secNo(id)}</span></p>`;

const section = (id, lang, body, extra = "") => `
    <section class="sec${extra}" id="${id}" data-title="${attr(U.nav[id], lang)}">
      ${body}${folio(id, lang)}
    </section>`;

// ---------- head + header ----------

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
  const knows = [...new Set(P.skills.slice(0, 4).flatMap((g) => g.items))];
  const ld = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: P.identity.name.en,
    alternateName: P.identity.name.he,
    jobTitle: "AI Architect · Senior Front-End & Full-Stack Developer",
    description: P.summary.en,
    url: `${SITE}/`,
    email: `mailto:${P.identity.email}`,
    telephone: P.identity.phone,
    address: { "@type": "PostalAddress", addressLocality: "Tel Aviv", addressCountry: "IL" },
    sameAs: [P.identity.links.linkedin.url, P.identity.links.github.url, P.identity.links.frontuna.url],
    knowsLanguage: ["he", "en"],
    knowsAbout: knows,
  };
  return `<!doctype html>
<html lang="${lang}" dir="${he ? "rtl" : "ltr"}">
<head>
  <meta charset="utf-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1"/>
  <title>${attr(U.meta.title, lang)}</title>
  <meta name="description" content="${attr(U.meta.description, lang)}"/>
  <meta name="theme-color" content="#04070d"/>
  <link rel="canonical" href="${url}"/>
  <link rel="alternate" hreflang="en" href="${SITE}/"/>
  <link rel="alternate" hreflang="he" href="${SITE}/he/"/>
  <link rel="alternate" hreflang="x-default" href="${SITE}/"/>
  <link rel="icon" href="/images/favicon.svg?v=3" type="image/svg+xml"/>
  <link rel="icon" href="/favicon.ico?v=3" sizes="32x32"/>
  <link rel="apple-touch-icon" href="/images/apple-touch-icon.png"/>
  <meta property="og:type" content="profile"/>
  <meta property="og:url" content="${url}"/>
  <meta property="og:locale" content="${he ? "he_IL" : "en_US"}"/>
  <meta property="og:title" content="${attr(U.meta.title, lang)}"/>
  <meta property="og:description" content="${attr(U.meta.description, lang)}"/>
  <meta property="og:image" content="${SITE}/images/og-image.png"/>
  <meta property="og:image:width" content="1200"/>
  <meta property="og:image:height" content="630"/>
  <meta property="og:image:alt" content="${attr(U.meta.ogImageAlt, lang)}"/>
  <meta name="twitter:card" content="summary_large_image"/>
  <meta name="twitter:title" content="${attr(U.meta.title, lang)}"/>
  <meta name="twitter:description" content="${attr(U.meta.description, lang)}"/>
  <meta name="twitter:image" content="${SITE}/images/og-image.png"/>
  <meta name="twitter:image:alt" content="${attr(U.meta.ogImageAlt, lang)}"/>
  <link rel="preload" href="/fonts/archivo-latin.woff2" as="font" type="font/woff2" crossorigin/>${he ? `
  <link rel="preload" href="/fonts/heebo-hebrew.woff2" as="font" type="font/woff2" crossorigin/>` : ""}
  <link rel="preload" href="/images/hero.webp" as="image" type="image/webp" fetchpriority="high"/>
  <link rel="stylesheet" href="/css/site.css?v=${ASSET_V}"/>
  <script>document.documentElement.classList.add("js")</script>
  ${analyticsHead(lang)}
  <script type="application/ld+json">${JSON.stringify(ld)}</script>
</head>`;
}

function header(lang) {
  const he = lang === "he";
  const other = he ? "/" : "/he/";
  const id = P.identity;
  return `
  <a class="skip" href="#main">${html(U.skip, lang)}</a>
  <header class="bar">
    <a class="mark" href="#cover"><span class="part" dir="ltr">${D.part}</span><span class="mark-name">${html(id.name, lang)}</span></a>
    <p class="counter" aria-hidden="true"><span class="counter-doc">${html(D.doc, lang)}</span><span class="counter-sep">/</span><span id="counter">${html(U.nav.cover, lang)}</span></p>
    <div class="bar-actions">
      <a class="pill pill-lang" href="${other}" hreflang="${he ? "en" : "he"}" lang="${he ? "en" : "he"}" title="${attr(U.langAria, lang)}">${html(U.langSwitch, lang)}</a>
      <a class="pill pill-wide" href="mailto:${id.email}" dir="ltr">${esc(id.email)}</a>
      <a class="pill pill-xwide" href="${id.links.github.url}" target="_blank" rel="noopener">GitHub</a>
      <a class="pill pill-xwide" href="${id.links.linkedin.url}" target="_blank" rel="noopener">LinkedIn</a>
      <a class="pill pill-cv" href="/${id.cvFile}" download>${icon("download")}<span>${html(U.cvShort, lang)}</span></a>
    </div>
  </header>
  <nav class="rail" aria-label="${attr(U.navAria, lang)}">
    <p class="rail-h" aria-hidden="true">${html(D.toc, lang)}</p>
    ${SECTIONS.map((s, i) => `<a href="#${s}"${i === 0 ? ' aria-current="true"' : ""}><span class="toc-n" aria-hidden="true">${i + 1}</span><span class="toc-t">${html(U.nav[s], lang)}</span></a>`).join("\n    ")}
  </nav>`;
}

// ---------- 1 cover ----------

function pipelineFlow(lang, cls = "") {
  return `<ol class="flow${cls}">${P.frontuna.pipeline
    .map(
      (s, i) =>
        `<li class="blk"><span class="blk-pin" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span><span class="blk-ic">${icon(s.icon)}</span><p class="blk-name">${html(s.name, lang)}</p><p class="blk-role">${html(s.role, lang)}</p></li>`
    )
    .join("")}</ol>`;
}

/** Circuit traces drawn over the hero photo, in the photo's own coordinates (1344×752), running into the chip's west pins. */
function heroTraces() {
  const ys = [96, 168, 232, 300, 372, 444, 520, 600, 676];
  const paths = ys
    .map((y0, i) => {
      const y1 = 318 + i * 19; // pin row on the chip's west edge
      const bend = 360 + ((i * 97) % 260);
      const dy = y1 - y0;
      const d = `M-20 ${y0} H${bend} l${Math.abs(dy)} ${dy} H848`;
      return `<path class="tr" d="${d}" style="--i:${i}"/><path class="tr-pulse" d="${d}" pathLength="100" style="--i:${i}"/>`;
    })
    .join("");
  return `<svg class="hero-traces" viewBox="0 0 1344 752" preserveAspectRatio="xMidYMid slice" focusable="false">${paths}</svg>`;
}

function cover(lang) {
  const id = P.identity;
  const subject = encodeURIComponent(plain(U.mailSubject, lang));
  const stackList = (items) => `<span class="stack">${items.map((s, i) => `<span class="chip" dir="ltr" style="--i:${i}">${esc(s)}</span>`).join("")}</span>`;
  return section(
    "cover",
    lang,
    `<div class="hero" id="hero">
        <div class="hero-media" aria-hidden="true">
          <img src="/images/hero.webp" alt="" width="1344" height="752" fetchpriority="high" decoding="async"/>
        </div>
        <div class="hero-wires" aria-hidden="true">${heroTraces()}</div>
        <div class="hero-in">
          <h1><span class="h1-in">${html(id.name, lang)}</span></h1>
          <p class="headline"><span class="hl-lead">${html(id.headline, lang).replace(" · ", "</span><br/>")}</p>
          <p class="hero-tag">${html(id.tagline, lang)}</p>
          <div class="hero-stack">
            <p class="hs-row"><span class="hs-k">${html(U.stackFront, lang)}</span>${stackList(P.heroStack.front)}</p>
            <p class="hs-row"><span class="hs-k">${html(U.stackBack, lang)}</span>${stackList(P.heroStack.back)}</p>
          </div>
          <div class="actions">
            <a class="btn btn-primary" href="/${id.cvFile}" download>${icon("download")}<span>${html(U.cvButton, lang)}</span></a>
            <a class="btn btn-line" href="mailto:${id.email}?subject=${subject}">${icon("mail")}<span>${html(U.emailButton, lang)}</span></a>
          </div>
        </div>
      </div>
      <div class="front">
        <div class="col">
          ${H3("1.1", html(D.features, lang), "h2")}
          <ul class="feat">
            ${P.kpis.map((k) => `<li><b><bdi data-count>${esc(k.value)}</bdi>${k.unit[lang] ? ` ${html(k.unit, lang)}` : ""}</b> ${html(k.label, lang)}</li>`).join("\n            ")}
          </ul>
        </div>
        <div class="col">
          ${H3("1.2", html(D.applications, lang), "h2")}
          <ul class="feat feat-plain">
            ${P.applications.map((a) => `<li>${html(a, lang)}</li>`).join("\n            ")}
          </ul>
        </div>
        <div class="col col-desc">
          ${H3("1.3", html(D.description, lang), "h2")}
          <p class="summary">${html(P.summary, lang)}</p>
          <table class="tbl tbl-device">
            ${tcap("1-1", html(D.deviceInfo, lang), lang)}
            <tbody>
              <tr><th scope="row">${html(U.call.location, lang)}</th><td>${html(id.location, lang)}</td></tr>
              <tr><th scope="row">${html(U.call.languages, lang)}</th><td>${html(id.languages, lang)}</td></tr>
              <tr><th scope="row">${html(U.call.citizenship, lang)}</th><td>${html(id.citizenship, lang)}</td></tr>
            </tbody>
          </table>
          <ul class="links">
            <li><a href="${id.links.linkedin.url}" target="_blank" rel="noopener">LinkedIn</a></li>
            <li><a href="${id.links.github.url}" target="_blank" rel="noopener">GitHub</a></li>
            <li><a href="${id.links.frontuna.url}" target="_blank" rel="noopener">frontuna.com</a></li>
            <li><a href="${id.phoneHref}" dir="ltr">${esc(id.phone)}</a></li>
          </ul>
        </div>
      </div>
      <figure class="fig fig-typical" data-reveal>
        ${pipelineFlow(lang)}
        ${fcap("1-1", html(D.typical, lang), lang)}
      </figure>`,
    " sec-cover"
  );
}

// ---------- 2 measured characteristics ----------

function impact(lang) {
  const L = U.impact;
  const rows = P.impact
    .map(
      (r, i) => `
          <tr style="--i:${i}">
            <th scope="row"><span class="p-name">${html(r.label, lang)}</span></th>
            <td class="cond">${html(r.where, lang)}<span>${html(r.unit, lang)} · ${html(r.better === "higher" ? L.higher : L.lower, lang)}</span></td>
            <td class="num num-b" data-label="${attr(L.before, lang)}"><bdi>${html(r.before.display, lang)}</bdi></td>
            <td class="num num-a" data-label="${attr(L.after, lang)}"><bdi>${html(r.after.display, lang)}</bdi></td>
            <td class="scale" aria-hidden="true"><span class="meter" style="--b:${pct(r.before.value, r.max)};--a:${pct(r.after.value, r.max)}"><span class="m-b"></span><span class="m-a"></span></span></td>
          </tr>`
    )
    .join("");
  return section(
    "impact",
    lang,
    `${H2band("impact", lang, "chip")}
      <p class="lede">${html(L.lede, lang)}</p>
      <div class="tbl-wrap" data-reveal>
        <table class="tbl tbl-char">
          ${tcap("2-1", html(L.h, lang), lang)}
          <thead><tr><th scope="col">${html(D.parameter, lang)}</th><th scope="col">${html(D.conditions, lang)}</th><th scope="col" class="num">${html(L.before, lang)}</th><th scope="col" class="num">${html(L.after, lang)}</th><th scope="col" class="scale"><span class="key key-b">${html(L.before, lang)}</span><span class="key key-a">${html(L.after, lang)}</span></th></tr></thead>
          <tbody>${rows}
          </tbody>
        </table>
      </div>`
  );
}

// ---------- 3 experience ----------

function experience(lang) {
  const n = secNo("story");
  const roles = P.experience
    .map(
      (r, i) => `
        <li class="role${r.end ? "" : " is-now"}">
          <div class="role-side">
            <p class="role-when">${html(r.dates, lang)}</p>
            ${r.url ? `<a class="role-url" href="${r.url}" target="_blank" rel="noopener" dir="ltr">${esc(r.url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""))}</a>` : ""}
          </div>
          <div class="role-body">
            ${H3(`${n}.${i + 1}`, html(r.company, lang))}
            <p class="role-title">${html(r.title, lang)}</p>
            <p class="role-context">${html(r.context, lang)}</p>
            <ul class="bullets">
              ${r.bullets.map((b) => `<li>${html(b, lang)}</li>`).join("\n              ")}
            </ul>
          </div>
        </li>`
    )
    .join("");
  return section(
    "story",
    lang,
    `${H2("story", lang)}
      <ol class="roles">${roles}
      </ol>
      <p class="earlier"><strong>${html(U.story.earlier, lang)}:</strong> ${html(P.earlierRoles, lang)}</p>`
  );
}

// ---------- 4 version history ----------

function journey(lang) {
  const J = U.journey;
  const n = secNo("journey");
  const max = 5;
  const domains = P.domains.map((d) => ({ ...d, years: d.sinceOnly ? null : roleYears(d.roleId) }));
  const grid = Array.from({ length: max + 1 }, (_, i) => `<span style="--x:${(i / max) * 100}%"><bdi>${i}</bdi></span>`).join("");
  const bars = domains
    .map((d, i) =>
      d.years == null
        ? `<div class="g-row" style="--i:${i}"><p class="g-label">${html(d.label, lang)}<span>${html(d.detail, lang)}</span></p><span class="g-track"><span class="g-since">${html(d.since, lang)}</span></span><span class="g-val">—</span></div>`
        : `<div class="g-row" style="--i:${i}"><p class="g-label">${html(d.label, lang)}<span>${html(d.detail, lang)}</span></p><span class="g-track"><span class="g-bar" style="--w:${pct(d.years, max)}"></span></span><span class="g-val"><bdi>${fmtYears(d.years, lang)}</bdi> ${html(J.years, lang)}</span></div>`
    )
    .join("\n            ");
  const table = domains
    .map((d) => `<tr><th scope="row">${html(d.label, lang)} — ${html(d.detail, lang)}</th><td>${d.years == null ? html(d.since, lang) : fmtYears(d.years, lang)}</td></tr>`)
    .join("");
  return section(
    "journey",
    lang,
    `${H2("journey", lang)}
      ${H3(`${n}.1`, html(J.h, lang))}
      <p class="lede">${html(J.lede, lang)}</p>
      <figure class="fig fig-rev" data-reveal>
        <ol class="revs">
          ${P.angularJourney.map((p, i) => `<li style="--i:${i}"><span class="rev-tick" aria-hidden="true"></span><p class="rev-l">${html(D.rev, lang)} <bdi dir="ltr">${String.fromCharCode(65 + i)}</bdi></p><p class="rev-v" dir="ltr">${esc(p.version)}</p><p class="rev-co">${html(p.company, lang)}</p><p class="rev-when">${html(P.experience.find((r) => r.id === p.roleId).dates, lang)}</p></li>`).join("\n          ")}
        </ol>
        ${fcap(`${n}-1`, html(D.angularCaption, lang), lang)}
      </figure>
      <div class="two">
        <div>
          ${H3(`${n}.2`, html(J.reactH, lang))}
          <p class="lede">${html(J.reactLede, lang)}</p>
          <div class="tbl-wrap">
            <table class="tbl tbl-react">
              ${tcap(`${n}-1`, html(D.reactCaption, lang), lang)}
              <thead><tr><th scope="col">${html(D.colTech, lang)}</th><th scope="col">${html(D.colYear, lang)}</th><th scope="col">${html(D.colWhere, lang)}</th></tr></thead>
              <tbody>
                ${P.reactJourney.map((p) => `<tr><th scope="row" dir="ltr">${esc(p.tech)}</th><td class="num"><bdi>${esc(p.when)}</bdi></td><td>${html(p.where, lang)}<span class="sub">${html(p.note, lang)}</span></td></tr>`).join("\n                ")}
              </tbody>
            </table>
          </div>
        </div>
        <div>
          ${H3(`${n}.3`, html(J.domainH, lang))}
          <p class="lede">${html(J.domainLede, lang)}</p>
          <figure class="fig fig-graph" data-reveal>
            <div class="graph" aria-hidden="true">
            ${bars}
              <div class="g-axis"><span class="g-axis-label">${html(J.axis, lang)}</span><span class="g-ticks">${grid}</span><span></span></div>
            </div>
            <table class="sr-only">
              <caption>${html(J.tableCaption, lang)}</caption>
              <thead><tr><th scope="col">${html(J.colDomain, lang)}</th><th scope="col">${html(J.colYears, lang)}</th></tr></thead>
              <tbody>${table}</tbody>
            </table>
            ${fcap(`${n}-2`, html(J.tableCaption, lang), lang)}
          </figure>
        </div>
      </div>`
  );
}

// ---------- 5 results ----------

function numbers(lang) {
  const n = secNo("numbers");
  return section(
    "numbers",
    lang,
    `${H2("numbers", lang)}
      <div class="two">
      ${P.companyNumbers
        .map(
          (c, ci) => `<div class="res" id="numbers-${c.id}">
          ${H3(`${n}.${ci + 1}`, html(c.h, lang))}
          <p class="lede lede-sm">${html(c.lede, lang)}</p>
          <table class="tbl tbl-res">
            ${tcap(`${n}-${ci + 1}`, html(c.h, lang), lang)}
            <thead><tr><th scope="col" class="num">${html(D.colValue, lang)}</th><th scope="col">${html(D.parameter, lang)}</th></tr></thead>
            <tbody>
              ${c.tiles.map((x) => `<tr><td class="num big"><bdi data-count>${esc(x.value)}</bdi></td><td>${html(x.label, lang)}</td></tr>`).join("\n              ")}
            </tbody>
          </table>
        </div>`
        )
        .join("\n      ")}
      </div>`
  );
}

// ---------- 6 AI architecture ----------

function ai(lang) {
  const n = secNo("ai");
  const A = P.aiDiagram;
  const blk = (b, cls = "") => `<div class="blk${cls}"><p class="blk-name">${html(b.name, lang)}</p><p class="blk-role">${html(b.role, lang)}</p></div>`;
  return section(
    "ai",
    lang,
    `${H2band("ai", lang, "wafer")}
      <h3 class="sr-only">${html(U.ai.h, lang)}</h3>
      <div class="cols2">
        ${P.ai.paragraphs.map((p) => `<p>${html(p, lang)}</p>`).join("\n        ")}
      </div>
      ${H3(`${n}.1`, html(D.aiBlockH, lang))}
      <figure class="fig fig-block" data-reveal>
        <div class="bd" role="img" aria-label="${attr(D.aiBlockCaption, lang)}: ${attr(A.ui.name, lang)} → ${attr(A.boundary.name, lang)} → ${attr(A.model.name, lang)} → ${attr(A.validate.name, lang)}; ${attr(A.fallback.name, lang)}">
          <div class="bd-top">
            ${blk(A.ui, " blk-ui")}
            <span class="wire" aria-hidden="true"></span>
            ${blk(A.boundary, " blk-key")}
            <span class="wire" aria-hidden="true"></span>
            ${blk(A.model, " blk-model")}
          </div>
          <div class="bd-bot">
            ${blk(A.fallback, " blk-dash")}
            <span class="wire wire-back" aria-hidden="true"></span>
            ${blk(A.validate)}
          </div>
        </div>
        ${fcap(`${n}-1`, html(D.aiBlockCaption, lang), lang)}
      </figure>
      ${H3(`${n}.2`, html(D.aiFeaturesH, lang))}
      <dl class="spec-list">
        ${P.ai.points.map((p) => `<div><dt>${html(p.title, lang)}</dt><dd>${html(p.text, lang)}</dd></div>`).join("\n        ")}
      </dl>`
  );
}

// ---------- 7 Frontuna ----------

function frontuna(lang) {
  const n = secNo("frontuna");
  const F = P.frontuna;
  const A = F.architecture;
  const node = (x) => `<div class="blk"><span class="blk-ic">${icon(NODE_ICONS[x.name])}</span><p class="blk-name" dir="ltr">${esc(x.name)}</p><p class="blk-role">${html(x.role, lang)}</p></div>`;
  return section(
    "frontuna",
    lang,
    `${H2band("frontuna", lang, "servers")}
      <p class="lede">${html(U.frontuna.lede, lang)} <a href="${P.identity.links.frontuna.url}" target="_blank" rel="noopener">${html(U.frontuna.visit, lang)}</a></p>
      <table class="tbl tbl-res tbl-keys2">
        ${tcap(`${n}-1`, html(D.keySpecs, lang), lang)}
        <thead><tr><th scope="col" class="num">${html(D.colValue, lang)}</th><th scope="col">${html(D.parameter, lang)}</th></tr></thead>
        <tbody>${F.tiles.map((x) => `<tr><td class="num big"><bdi data-count>${esc(x.value)}</bdi></td><td>${html(x.label, lang)}</td></tr>`).join("")}</tbody>
      </table>
      ${H3(`${n}.1`, html(U.frontuna.pipeH, lang))}
      <p class="lede xref">${html(U.frontuna.pipeAria, lang)} <a href="#cover">${capNo(D.figure, "1-1", lang)}</a></p>
      ${H3(`${n}.2`, html(U.frontuna.archH, lang))}
      <figure class="fig" data-reveal>
        <div class="arch" role="img" aria-label="${attr(U.frontuna.archAria, lang)}">
          <div class="arch-main">${A.flow.map(node).join('<span class="wire" aria-hidden="true"></span>')}</div>
          <div class="arch-bus" aria-hidden="true"></div>
          <div class="arch-side">${A.side.map(node).join("")}</div>
        </div>
        ${fcap(`${n}-1`, html(U.frontuna.archH, lang), lang)}
      </figure>
      ${H3(`${n}.3`, html(D.related, lang))}
      <dl class="spec-list spec-list-2">
        ${P.projects.map((p) => `<div><dt><a href="${p.url}" target="_blank" rel="noopener">${html(p.name, lang)}</a><span class="sub">${html(p.meta, lang)}</span></dt><dd>${html(p.text, lang)}</dd></div>`).join("\n        ")}
      </dl>`
  );
}

// ---------- 8 skills pin-out ----------

function pinout(lang) {
  const items = P.skills.flatMap((g, gi) => g.items.map((name) => ({ name, gi })));
  const total = items.length;
  const per = Math.ceil(total / 4);
  const b0 = 92, b1 = 348, len = b1 - b0, pitch = len / (per + 1), pl = 30, pw = 8;
  const pins = items
    .map((p, i) => {
      const side = Math.floor(i / per), k = i % per, off = pitch * (k + 1);
      let x, y, w, h, tx, ty, anchor = "middle";
      if (side === 0) { x = b0 - pl; y = b0 + off - pw / 2; w = pl; h = pw; tx = x - 5; ty = y + pw / 2 + 3.5; anchor = "end"; }
      else if (side === 1) { x = b0 + off - pw / 2; y = b1; w = pw; h = pl; tx = x + pw / 2; ty = y + pl + 12; }
      else if (side === 2) { x = b1; y = b1 - off - pw / 2; w = pl; h = pw; tx = x + pl + 5; ty = y + pw / 2 + 3.5; anchor = "start"; }
      else { x = b1 - off - pw / 2; y = b0 - pl; w = pw; h = pl; tx = x + pw / 2; ty = y - 5; }
      return `<g class="pin" data-pin="${i + 1}" data-g="${p.gi}" data-name="${esc(p.name)}" style="--pi:${i}"><rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w}" height="${h}"/><text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" text-anchor="${anchor}">${i + 1}</text></g>`;
    })
    .join("");
  const c = (b0 + b1) / 2;
  const svg = `<svg class="pkg" viewBox="0 0 440 440" aria-hidden="true" focusable="false">
            <rect class="pkg-body" x="${b0}" y="${b0}" width="${len}" height="${len}" rx="6"/>
            <circle class="pkg-dot" cx="${b0 + 20}" cy="${b0 + 20}" r="6"/>
            <text class="pkg-part" x="${c}" y="${c - 18}" text-anchor="middle">${D.part}</text>
            <text class="pkg-name" x="${c}" y="${c + 6}" text-anchor="middle">LQFP-${total}</text>
            <text class="pkg-read" id="pin-readout" x="${c}" y="${c + 40}" text-anchor="middle" data-idle="${attr(D.pinIdle, lang)}">${esc(plain(D.pinIdle, lang))}</text>
            ${pins}
          </svg>`;
  let pinNo = 0;
  const groups = P.skills
    .map(
      (g, gi) => `<div class="pg" data-g="${gi}">
            <h4 class="pg-h"><span class="pg-code" aria-hidden="true">${GROUP_CODES[gi]}</span>${html(g.group, lang)}</h4>
            <ol class="pg-list">${g.items.map((s) => { pinNo += 1; return `<li data-pin="${pinNo}" data-g="${gi}"><span class="pn" aria-hidden="true">${String(pinNo).padStart(2, "0")}</span><span dir="ltr">${esc(s)}</span></li>`; }).join("")}</ol>
          </div>`
    )
    .join("\n          ");
  return { svg, groups, total };
}

function skills(lang) {
  const n = secNo("skills");
  const { svg, groups } = pinout(lang);
  return section(
    "skills",
    lang,
    `${H2("skills", lang)}
      <h3 class="sr-only">${html(U.skills.h, lang)}</h3>
      <div class="pinout" id="pinout" data-reveal>
        <figure class="fig fig-pkg">
          ${svg}
          ${fcap(`${n}-1`, `${html(D.pinH, lang)}. ${html(D.pinCaption, lang)} <span class="hover-only">${html(D.pinHint, lang)}</span>`, lang)}
        </figure>
        <div class="pgs">
          ${groups}
        </div>
      </div>
      ${H3(`${n}.1`, html(U.certs.h, lang))}
      <div class="tbl-wrap">
        <table class="tbl tbl-certs">
          ${tcap(`${n}-1`, html(D.certCaption, lang), lang)}
          <thead><tr><th scope="col">${html(D.colCert, lang)}</th><th scope="col">${html(D.colSchool, lang)}</th><th scope="col" class="num">${html(D.colYear, lang)}</th></tr></thead>
          <tbody>
            ${P.certifications.map((c) => `<tr><th scope="row">${html(c.title, lang)}</th><td>${html(c.school, lang)}</td><td class="num">${c.year ? `<bdi>${esc(c.year)}</bdi>` : "—"}</td></tr>`).join("\n            ")}
          </tbody>
        </table>
      </div>`
  );
}

// ---------- 9 questions ----------

function faq(lang) {
  return section(
    "qa",
    lang,
    `${H2("qa", lang)}
      <h3 class="sr-only">${html(U.qa.h, lang)}</h3>
      <div class="qa">
        ${P.faq
          .map(
            (f, i) => `<details${i === 0 ? " open" : ""}>
          <summary><span class="q-no" aria-hidden="true">Q${i + 1}</span><span class="q-t">${html(f.q, lang)}</span><span class="q-mark" aria-hidden="true"></span></summary>
          <div class="answer"><p>${html(f.a, lang)}</p></div>
        </details>`
          )
          .join("\n        ")}
      </div>`
  );
}

// ---------- 10 contact ----------

function contact(lang) {
  const id = P.identity;
  const C = U.call;
  const n = secNo("call");
  const subject = encodeURIComponent(plain(U.mailSubject, lang));
  const row = (label, value) => `<tr><th scope="row">${label}</th><td>${value}</td></tr>`;
  return section(
    "call",
    lang,
    `<div class="call-media" aria-hidden="true"><img src="/images/telaviv.webp" alt="" width="1344" height="576" loading="lazy" decoding="async"/></div>
      ${H2("call", lang)}
      <div class="order">
        <div class="order-copy">
          <p class="order-h">${html(C.lede, lang)}</p>
          <div class="actions">
            <a class="btn btn-primary btn-lg" href="mailto:${id.email}?subject=${subject}">${icon("mail")}<span>${html(U.emailButton, lang)}</span></a>
            <a class="btn btn-line btn-lg" href="/${id.cvFile}" download>${icon("download")}<span>${html(U.cvButton, lang)}</span></a>
          </div>
        </div>
        <div class="tbl-wrap">
          <table class="tbl tbl-order">
            ${tcap(`${n}-1`, html(D.contactCaption, lang), lang)}
            <thead><tr><th scope="col">${html(D.channel, lang)}</th><th scope="col">${html(D.address, lang)}</th></tr></thead>
            <tbody>
              ${row(html(C.email, lang), `<a href="mailto:${id.email}" dir="ltr">${esc(id.email)}</a>`)}
              ${row(html(C.phone, lang), `<a href="${id.phoneHref}" dir="ltr">${esc(id.phone)}</a>`)}
              ${row("LinkedIn", `<a href="${id.links.linkedin.url}" target="_blank" rel="noopener" dir="ltr">${esc(id.links.linkedin.label)}</a>`)}
              ${row("GitHub", `<a href="${id.links.github.url}" target="_blank" rel="noopener" dir="ltr">${esc(id.links.github.label)}</a>`)}
              ${row("Frontuna", `<a href="${id.links.frontuna.url}" target="_blank" rel="noopener" dir="ltr">${esc(id.links.frontuna.label)}</a>`)}
              ${row(html(C.location, lang), html(id.location, lang))}
            </tbody>
          </table>
        </div>
      </div>`,
    " sec-call"
  );
}

// ---------- page ----------

const CONTRACT = `<!--
  THESIS: AC-26's datasheet, powered on. The part sits on a dark board and current runs through it: proof lives in ruled tables, block diagrams and a 48-pin package, not in glowing feature cards.
  OWN-WORLD: Night board #04070d, panels #0b1322, trace lines #1c2a44, cobalt fills #3d6cff, signal cyan #38e1ff only where current flows, ink #eaf0ff. Archivo variable at 125% width for the part and the name, 78% condensed caps for labels, Heebo for Hebrew. Square corners, numbered chapters, Table/Figure captions, generated silicon photographs as chapter plates.
  STORY: A hiring manager meets name, title and stack on the powered hero, believes it from measured before/after tables and diagrams, then emails or downloads the CV.
  FIRST VIEWPORT: Full-bleed chip photograph with traces pulsing into its pins; on the dark side, AC-26 line, the name at display scale, headline, front/full-stack chips, CV and email buttons.
  FORM: Electronic component datasheet, candidate 5 of 7 on the ordered list; seed key dd0598b3. Dark rendition requested by the user.
  FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
-->`;

function page(lang) {
  return `${head(lang)}
<body>
${CONTRACT}${header(lang)}
  <main class="sheet" id="main">${cover(lang)}${impact(lang)}${experience(lang)}${journey(lang)}${numbers(lang)}${ai(lang)}${frontuna(lang)}${skills(lang)}${faq(lang)}${contact(lang)}
  </main>
  <footer class="foot">
    <p>© ${BUILD_DATE.getFullYear()} ${html(P.identity.name, lang)} · <span dir="ltr">${D.part}</span> ${html(D.doc, lang)} · webplace.co.il</p>
  </footer>
  <button type="button" class="to-top" id="to-top" aria-label="${attr(U.topAria, lang)}">${icon("arrowUp")}</button>
  <script src="/js/site.js?v=${ASSET_V}" defer></script>
  <script src="/js/analytics.js?v=${ASSET_V}" defer></script>
</body>
</html>
`;
}

function og() {
  const k = P.kpis.slice(0, 4);
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"/>
<style>
@font-face{font-family:A;src:url(../fonts/archivo-latin.woff2) format("woff2");font-weight:100 900;font-stretch:62% 125%}
*{box-sizing:border-box;margin:0}
body{width:1200px;height:630px;overflow:hidden;position:relative;background:#04070d;color:#eaf0ff;font-family:A,sans-serif;padding:0 64px 52px;display:flex;flex-direction:column;justify-content:space-between}
.bg{position:absolute;inset:0;background:url(../images/hero.webp) 62% 50%/cover;z-index:-2}
.sh{position:absolute;inset:0;z-index:-1;background:linear-gradient(90deg,rgba(4,7,13,.96) 0%,rgba(4,7,13,.85) 42%,rgba(4,7,13,.2) 75%,transparent),linear-gradient(180deg,transparent 55%,rgba(4,7,13,.9))}
.top{display:flex;gap:18px;align-items:center;padding-top:44px;font-size:20px;font-stretch:78%;text-transform:uppercase;letter-spacing:.05em;color:#8a98b5;font-weight:600}
.top b{border:2px solid #38e1ff;color:#38e1ff;background:rgba(56,225,255,.14);padding:6px 12px;font-stretch:125%;font-weight:850;letter-spacing:.02em;font-size:24px}
h1{font-size:108px;line-height:.92;font-stretch:125%;font-weight:850;letter-spacing:-.035em}
p.h{font-size:30px;margin-top:22px;font-weight:500;color:#b6c2db;max-width:760px;line-height:1.3}
.k{display:flex;border-top:2px solid #4a6496;width:820px}
.k div{flex:1;padding:16px 16px 0 0}
.k div+div{padding-left:16px;border-left:1px solid #1c2a44}
b.v{display:block;font-size:42px;font-weight:850;color:#38e1ff;font-stretch:115%}
span.l{display:block;font-size:16px;color:#8a98b5;margin-top:4px;line-height:1.3}
</style></head><body><div class="bg"></div><div class="sh"></div>
<div class="top"><b>${D.part}</b><span>Datasheet · Rev. ${REV}</span><span>webplace.co.il</span></div>
<div><h1>${esc(P.identity.name.en)}</h1><p class="h">${esc(P.identity.headline.en)}</p></div>
<div class="k">${k.map((x) => `<div><b class="v">${esc(x.value)}${x.unit.en ? " " + esc(x.unit.en) : ""}</b><span class="l">${esc(x.label.en)}</span></div>`).join("")}</div>
</body></html>`;
}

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
out(
  "sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
  <url><loc>${SITE}/</loc><xhtml:link rel="alternate" hreflang="he" href="${SITE}/he/"/><xhtml:link rel="alternate" hreflang="en" href="${SITE}/"/></url>
  <url><loc>${SITE}/he/</loc><xhtml:link rel="alternate" hreflang="he" href="${SITE}/he/"/><xhtml:link rel="alternate" hreflang="en" href="${SITE}/"/></url>
</urlset>
`
);
