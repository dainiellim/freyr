// Labelled pictures of each game's table for the how-to-play guides, taken from the real game.
//
//   npm run dev                      (or serve a build)
//   node scripts/guide-shots.mjs [http://localhost:3000] [name ...]   (names: only those pictures)
//
// For each shot: open the game on a fixed deal (so the picture never changes by chance), let the
// deal settle, run any setup clicks, outline the named areas with labels, crop to the table and
// save public/guides/<name>.webp. The page's own data-pile attributes say where each area is.
import { chromium } from "playwright";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const BASE = process.argv[2] || "http://localhost:3000";
/** Sizes of the saved pictures, read by the site for <img width height> (src/lib/guide-images.json). */
const SIZES = new URL("../src/lib/guide-images.json", import.meta.url);
const sizes = JSON.parse(readFileSync(SIZES, "utf8"));
const ONLY = process.argv.slice(3);
const OUT = new URL("../public/guides/", import.meta.url);
mkdirSync(OUT, { recursive: true });

/**
 * One picture. `areas` are labelled boxes: each takes the union of the elements its selectors
 * match (inside .game-felt). `setup` runs first, e.g. a draw so the waste has cards. `label`
 * position: "top" (a tab on the box's top edge) or "inside" (centred in empty felt).
 */
const SHOTS = [
  {
    name: "solitaire-layout",
    path: "/?deal=7",
    setup: async (page) => clickPile(page, "stock"),
    areas: [
      { label: "Stock", select: ['[data-pile="stock"]'] },
      { label: "Waste", select: ['[data-pile="waste"]'] },
      { label: "Foundations", select: ['[data-pile^="f"]'] },
      { label: "Tableau", select: ['[data-pile^="t"]'] },
    ],
  },
  {
    name: "solitaire-turn-3-waste",
    path: "/solitaire-turn-3?deal=7",
    setup: async (page) => clickPile(page, "stock"),
    areas: [
      { label: "Stock", select: ['[data-pile="stock"]'] },
      { label: "Waste: only the top card plays", select: ['[data-pile="waste"] [data-card]'] },
      { label: "Foundations", select: ['[data-pile^="f"]'] },
      { label: "Tableau", select: ['[data-pile^="t"]'] },
    ],
  },
  {
    name: "spider-layout",
    path: "/spider-solitaire-2-suits?deal=7",
    areas: [
      { label: "Stock: 5 deals", select: ['[data-pile="stock"]'] },
      { label: "Completed suits", select: [".relative > .absolute:not([data-pile])"] },
      { label: "Tableau: 10 columns", select: ['[data-pile^="t"]'] },
    ],
  },
  {
    name: "freecell-layout",
    path: "/freecell?deal=7",
    areas: [
      { label: "Free cells", select: ['[data-pile^="c"]'] },
      { label: "Foundations", select: ['[data-pile^="f"]'] },
      { label: "Tableau: 8 columns", select: ['[data-pile^="t"]'] },
    ],
  },
  {
    name: "pyramid-layout",
    path: "/pyramid-solitaire?deal=7",
    setup: async (page) => clickPile(page, "stock"),
    areas: [
      { label: "Stock", select: ['[data-pile="stock"]'] },
      { label: "Waste", select: ['[data-pile="waste"]'] },
      { label: "Pyramid", select: ['[data-pile="p0"]'], box: false },
      { label: "Discards", select: ['[data-pile="discard"]'] },
    ],
  },
  {
    name: "tripeaks-layout",
    path: "/tripeaks-solitaire?deal=7",
    areas: [
      { label: "Peaks: 18 cards face down", select: ['[data-pile="t1"]'], box: false },
      { label: "Bottom row: 10 face up", select: Array.from({ length: 10 }, (_, i) => `[data-pile="t${18 + i}"]`) },
      { label: "Stock", select: ['[data-pile="stock"]'] },
      { label: "Waste", select: ['[data-pile="waste"]'] },
    ],
  },
  {
    name: "golf-layout",
    path: "/golf-solitaire?deal=7",
    areas: [
      { label: "7 columns of 5, all face up", select: Array.from({ length: 7 }, (_, i) => `[data-pile="t${i}"]`) },
      { label: "Stock", select: ['[data-pile="stock"]'] },
      { label: "Waste", select: ['[data-pile="waste"]'] },
    ],
  },
];

async function clickPile(page, pile) {
  const box = await page.locator(`.game-felt [data-pile="${pile}"]`).boundingBox();
  await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
  await page.waitForTimeout(900);
}

/** Draws the labelled boxes in the page, over the table, and returns the area to crop. */
function annotate(areas) {
  const felt = document.querySelector(".game-felt");
  const board = felt.querySelector(".board > div");
  const base = felt.getBoundingClientRect();
  const layer = document.createElement("div");
  layer.style.cssText = "position:absolute;inset:0;z-index:3000;pointer-events:none";
  const PAD = 6;
  for (const area of areas) {
    const els = area.select.flatMap((s) => [...felt.querySelectorAll(s)]);
    if (!els.length) throw new Error(`No element for ${area.label}`);
    // A pile's box covers its cards too (a fanned column is taller than its slot).
    const rects = els
      .flatMap((el) => [el, ...el.querySelectorAll("[data-card], .fc-slot")])
      .map((e) => e.getBoundingClientRect())
      .filter((r) => r.width > 0 && r.height > 0);
    const left = Math.min(...rects.map((r) => r.left)) - PAD;
    const top = Math.min(...rects.map((r) => r.top)) - PAD;
    const right = Math.max(...rects.map((r) => r.right)) + PAD;
    const bottom = Math.max(...rects.map((r) => r.bottom)) + PAD;
    const box = document.createElement("div");
    box.style.cssText = `position:absolute;left:${left - base.left}px;top:${top - base.top}px;width:${right - left}px;height:${bottom - top}px;` +
      (area.box === false
        ? "" // just the label, centred over the element (the pyramid's top card)
        : "border:3px solid #f3ecd9;border-radius:10px;box-shadow:0 0 0 1px rgba(0,0,0,.35),inset 0 0 0 1px rgba(0,0,0,.25)");
    const tag = document.createElement("span");
    tag.textContent = area.label;
    tag.style.cssText = `position:absolute;${area.box === false ? "left:50%;translate:-50% 0" : "left:10px"};top:-15px;padding:3px 11px;border-radius:999px;background:#f3ecd9;color:#0a4a30;
      font:700 15px Poppins,system-ui,sans-serif;white-space:nowrap;box-shadow:0 2px 6px rgba(0,0,0,.35)`;
    box.appendChild(tag);
    layer.appendChild(box);
  }
  felt.appendChild(layer);
  // Crop: the board plus room for the outlines and their label tabs (the felt has extra top padding for them).
  const b = board.getBoundingClientRect();
  return { x: Math.max(0, b.left - 22), y: b.top - 30, width: b.width + 44, height: b.height + 52 };
}

/** PNG bytes to WebP, using the browser's encoder. */
async function toWebp(page, png) {
  const url = `data:image/png;base64,${png.toString("base64")}`;
  const data = await page.evaluate(async (src) => {
    const img = new Image();
    img.src = src;
    await img.decode();
    const c = document.createElement("canvas");
    c.width = img.width;
    c.height = img.height;
    c.getContext("2d").drawImage(img, 0, 0);
    return c.toDataURL("image/webp", 0.86);
  }, url);
  return Buffer.from(data.split(",")[1], "base64");
}

const browser = await chromium.launch();
// Wide enough that the ad column shows, so the table has its desktop size. 1× gives ~1100px
// pictures, sharp in the 780px article column even on 1.4× screens, at a fraction of the bytes.
const context = await browser.newContext({ viewport: { width: 1400, height: 900 }, deviceScaleFactor: 1, reducedMotion: "reduce" });
for (const shot of SHOTS.filter((s) => !ONLY.length || ONLY.includes(s.name))) {
  const page = await context.newPage();
  await page.goto(BASE + shot.path);
  await page.waitForSelector(".game-felt [data-card]", { timeout: 90000 });
  await page.addStyleTag({ content: ".game-stats,.scroll-cue,.notice,nextjs-portal{display:none!important}.game-felt{padding-top:40px!important}" });
  await page.waitForTimeout(1200);
  if (shot.setup) await shot.setup(page);
  const clip = await page.evaluate(annotate, shot.areas);
  const png = await page.screenshot({ clip });
  const webp = await toWebp(page, png);
  writeFileSync(new URL(`${shot.name}.webp`, OUT), webp);
  sizes[shot.name] = { width: Math.round(clip.width), height: Math.round(clip.height) };
  console.log(`${shot.name}.webp  ${Math.round(clip.width)}×${Math.round(clip.height)}  ${Math.round(webp.length / 1024)} KB`);
  await page.close();
}
await browser.close();
writeFileSync(SIZES, JSON.stringify(sizes, null, 2) + "\n");
