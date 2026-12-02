// Duplicate-content audit: finds sentences (40+ characters) that appear on more than one page of
// the same language in the built site (out/). Only article text is compared: the header, footer,
// link cards, captions and other site-wide template text are left out.
//   npm run build && node scripts/dup-audit.mjs
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const OUT = "out";
const LANGS = ["es", "pt", "de", "fr", "it", "ja", "ko", "zh", "zh-tw", "pl", "nl", "cs", "no"];
// Japanese, Korean and Chinese characters are about twice as wide as Latin letters, so they count double.
const width = (t) => t.length + (t.match(/[\u1100-\u11ff\u3000-\u9fff\uac00-\ud7af\uf900-\ufaff\uff00-\uffef]/g)?.length ?? 0);
const files = (dir) => readdirSync(dir).flatMap((f) => {
  const p = join(dir, f);
  return statSync(p).isDirectory() ? files(p) : p.endsWith(".html") ? [p] : [];
});
const langOf = (p) => LANGS.find((l) => p === join(OUT, `${l}.html`) || p.startsWith(join(OUT, l) + "/")) ?? "en";
const text = (html) => {
  const m = html.match(/<article[\s\S]*?<\/article>/);
  if (!m) return "";
  return m[0]
    // Site-wide template, not page content: link cards, the guide link, play buttons, the closing
    // "ready to play" box, and picture captions (the same picture is on a game page and its guide).
    .replace(/<ul class="game-links"[\s\S]*?<\/ul>/g, " ")
    .replace(/<p class="(guide-link|byline)"[\s\S]*?<\/p>/g, " ")
    .replace(/<figcaption[\s\S]*?<\/figcaption>/g, " ")
    .replace(/<h2>[^<]*<\/h2>\s*<p>[^<]*<\/p>\s*<p class="guide-play"[\s\S]*?<\/p>\s*(?=<script|<\/article>)/g, " ")
    .replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<(h2|h3|summary|th|td|nav)[^>]*>[\s\S]*?<\/\1>/g, " ")
    .replace(/<[^>]+>/g, " ").replace(/&[a-z#0-9]+;/g, " ").replace(/\s+/g, " ");
};

const seen = new Map(); // lang|sentence -> pages
for (const f of files(OUT)) {
  if (f.endsWith("404.html") || f.includes("_not-found")) continue;
  const lang = langOf(f);
  for (const s of text(readFileSync(f, "utf8")).split(/(?<=[.!?])\s+|(?<=[。！？])\s*/)) {
    const t = s.trim();
    if (width(t) < 40) continue;
    const k = `${lang}|${t}`;
    seen.set(k, [...(seen.get(k) ?? []), f.slice(OUT.length)]);
  }
}
let n = 0;
for (const [k, pages] of seen) {
  if (new Set(pages).size < 2) continue;
  n++;
  console.log(`${k.split("|")[0]}  ×${new Set(pages).size}  ${k.split("|")[1].slice(0, 110)}\n      ${[...new Set(pages)].join("  ")}`);
}
console.log(`\n${n} repeated sentence(s).`);
process.exitCode = n ? 1 : 0;
