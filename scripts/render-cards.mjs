// Renders card SVGs to 300px-wide WebP with headless Chromium (npm i -D playwright && npx playwright install chromium).
//
// Faces: clone github.com/notpeter/Vector-Playing-Cards, then
//   node scripts/render-cards.mjs faces <repo>/cards-svg public/cards [AS 10H ...]
// Each face loses its own edge-to-edge background and is drawn slightly smaller onto our card:
// a soft off-white surface, a grey outer edge and a thin inner frame, so there's a margin all round.
//
// Backs: node scripts/backs/gen.mjs <dir> && node scripts/render-cards.mjs backs <dir> public/cards/backs
import { chromium } from "playwright";
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from "node:fs";
import { join, basename } from "node:path";

const [mode, inDir, outDir, ...only] = process.argv.slice(2);
const WIDTH = 300;
const VW = 167.09, VH = 242.67;
/** Margin around the art, as a share of card width; and where the thin inner frame sits. */
const PAD = 0.055, FRAME = 0.026;

const r = (n) => n.toFixed(2);
const pad = VW * PAD, fr = VW * FRAME;
const CARD = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${VW} ${VH}">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#fbfaf6"/><stop offset="1" stop-color="#f1eee5"/>
    </linearGradient>
  </defs>
  <rect x=".5" y=".5" width="${VW - 1}" height="${VH - 1}" rx="8.5" fill="url(#g)" stroke="#8d8d8d" stroke-width="1"/>
  <rect x="${r(fr)}" y="${r(fr)}" width="${r(VW - 2 * fr)}" height="${r(VH - 2 * fr)}" rx="6" fill="none" stroke="#c9c2ae" stroke-width=".7"/>
  <rect x="${r(fr + 1.6)}" y="${r(fr + 1.6)}" width="${r(VW - 2 * fr - 3.2)}" height="${r(VH - 2 * fr - 3.2)}" rx="5" fill="none" stroke="#e2dccb" stroke-width=".4"/>
</svg>`;

/** The face without its own white card shape (always the first path in these files). */
const stripBackground = (svg) => svg.replace(/<path[^>]*?fill:#FFFFFF;stroke-width:0\.5;[^>]*?\/>/s, "");

const toUrl = (svg) => "data:image/svg+xml;base64," + Buffer.from(svg).toString("base64");

mkdirSync(outDir, { recursive: true });
const names = only.length
  ? only.map((n) => (n.endsWith(".svg") ? n : `${n}.svg`))
  : readdirSync(inDir).filter((f) => f.endsWith(".svg") && !f.startsWith("Joker"));

const browser = await chromium.launch();
const page = await browser.newPage();
let total = 0;
for (const name of names) {
  const raw = readFileSync(join(inDir, name), "utf8");
  const layers = mode === "faces" ? [toUrl(CARD), toUrl(stripBackground(raw))] : [toUrl(raw)];
  const data = await page.evaluate(
    async ({ layers, width, ratio, pad, framed }) => {
      const load = async (src) => { const i = new Image(); i.src = src; await i.decode(); return i; };
      const h = Math.round(width * ratio);
      const c = document.createElement("canvas");
      c.width = width; c.height = h;
      const g = c.getContext("2d");
      g.imageSmoothingQuality = "high";
      const [base, art] = await Promise.all(layers.map(load));
      g.drawImage(base, 0, 0, width, h);
      if (framed) {
        // Same margin on every side: shrink by the margin, keep the art's proportions.
        const p = width * pad;
        const s = (width - 2 * p) / width;
        g.drawImage(art, p, (h - h * s) / 2, width * s, h * s);
      }
      return c.toDataURL("image/webp", 0.9);
    },
    { layers, width: WIDTH, ratio: VH / VW, pad: PAD, framed: mode === "faces" },
  );
  const buf = Buffer.from(data.split(",")[1], "base64");
  total += buf.length;
  writeFileSync(join(outDir, basename(name, ".svg") + ".webp"), buf);
}
console.log(names.length, "files,", Math.round(total / 1024), "KB");
await browser.close();
