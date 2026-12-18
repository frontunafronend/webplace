// Content and link checks on the built pages. Run after build.mjs:  node build/check.mjs
// Exits 1 on any failure. Guards the facts that went stale before: dates, titles, metrics, CV links.

import { readFileSync, existsSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { profile as P } from "../data/profile.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (f) => readFileSync(join(ROOT, f), "utf8");
let failed = 0;
const ok = (name, pass, detail = "") => {
  if (!pass) failed += 1;
  console.log(`${pass ? "pass" : "FAIL"}  ${name}${!pass && detail ? `: ${detail}` : ""}`);
};

// Claims that must not come back without dated evidence.
const BANNED = [
  /Aug(ust)? 2026|אוגוסט 2026/, /tech(nical)? lead\b/i, /team of (4|four)|צוות של/i, /mentor|מנטור/i, /15\+/, /\b9\+/,
  /500\+/, /5,000\+/, /99\.5/, /~?90%/, /100\+/, /30M/, /backend (engineer|developer)\b/i, /\bVue\b|Svelte/, /amircabii@/, /Kubernetes|\bAWS\b/,
];

for (const [file, lang] of [["index.html", "en"], ["he/index.html", "he"]]) {
  const page = read(file);
  const ids = [...page.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  const hrefs = [...page.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
  ok(`${file} lang and dir`, page.includes(`<html lang="${lang}" dir="${lang === "he" ? "rtl" : "ltr"}">`));
  ok(`${file} unique ids`, new Set(ids).size === ids.length, ids.filter((x, i) => ids.indexOf(x) !== i).join(", "));
  const anchors = hrefs.filter((h) => h.startsWith("#") && !ids.includes(h.slice(1)));
  ok(`${file} in-page links`, anchors.length === 0, anchors.join(", "));
  const local = [...hrefs, ...[...page.matchAll(/src="([^"]+)"/g)].map((m) => m[1])].filter((h) => h.startsWith("/")).map((h) => h.split("?")[0]);
  const missing = local.filter((h) => !existsSync(join(ROOT, h.endsWith("/") ? `${h}index.html` : h)));
  ok(`${file} local files`, missing.length === 0, missing.join(", "));
  const hits = BANNED.filter((re) => re.test(page)).map((re) => `${re} -> "${page.match(re)[0]}"`);
  ok(`${file} no stale or unverified claims`, hits.length === 0, hits.join(" | "));
  const years = [...new Set([...page.replace(/<[^>]+>/g, "").matchAll(/(\d+)\+? (?:years|שנות)/g)].map((m) => m[1]))];
  ok(`${file} years of experience is 12 only`, years.join() === "12", years.join());
  ok(`${file} title and HUB dates`, page.includes(P.identity.title[lang].replace(/&/g, "&amp;")) && page.includes(lang === "he" ? "ספטמבר 2026" : "Sep 2026"));
  ok(`${file} only contact email`, [...page.matchAll(/[\w.]+@[\w.]+\.\w+/g)].every((m) => m[0] === P.identity.email));
  ok(`${file} one h1, headings never skip a level`, (() => {
    const h = [...page.matchAll(/<h([1-6])[\s>]/g)].map((m) => +m[1]);
    return h.filter((x) => x === 1).length === 1 && h.every((x, i) => i === 0 || x - h[i - 1] <= 1);
  })());
  ok(`${file} all three CVs linked`, P.cvs.every((c) => hrefs.includes(`/${c.file}`)));
  const desc = page.match(/name="description" content="([^"]+)"/)[1].length;
  ok(`${file} meta description length (${desc})`, desc >= 70 && desc <= 165);
  ok(`${file} structured data parses`, JSON.parse(page.match(/ld\+json">(.*?)<\/script>/)[1]).mainEntity["@type"] === "Person");
}

for (const c of P.cvs) ok(`${c.file} is a PDF`, readFileSync(join(ROOT, c.file)).subarray(0, 5).toString() === "%PDF-");
const redirects = JSON.parse(read("vercel.json")).redirects;
ok("every older public CV redirects to the main CV", readdirSync(ROOT).filter((f) => f.endsWith(".pdf") && !P.cvs.some((c) => c.file === f)).every((f) => redirects.some((r) => r.source === `/${f}` && r.destination === `/${P.cvs[0].file}`)));

console.log(failed ? `\n${failed} check(s) failed` : "\nAll checks passed");
process.exit(failed ? 1 : 0);
