// Draws the card backs as SVG: node scripts/backs/gen.mjs <outDir>
// Then render them: node scripts/render-cards.mjs backs <outDir> public/cards/backs
//
// Every back is printed in two colours only, like a real deck: one ink colour on white.
// A white square badge in the middle (double ink border, notched corners) carries the site
// icon, the Ace of spades overlapping the Z card, over the name. Each back is written twice:
// <id>.svg with the badge and <id>-plain.svg without it.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const out = process.argv[2] || ".";
mkdirSync(out, { recursive: true });

const W = 167.09, H = 242.67;
const CX = W / 2, CY = H / 2;
/** The printed area, inside the white border. */
const M = 10;
const PW = W - 2 * M, PH = H - 2 * M;

/**
 * The brand font, Poppins Bold, embedded so the name on the back is drawn in exactly the font the
 * site's logo uses (@fontsource/poppins, loaded in src/app/layout.tsx).
 */
const FONT = readFileSync(new URL("../../node_modules/@fontsource/poppins/files/poppins-latin-700-normal.woff2", import.meta.url)).toString("base64");
const FONT_FACE = `<style>@font-face{font-family:"Poppins";font-weight:700;src:url(data:font/woff2;base64,${FONT}) format("woff2")}</style>`;

/** The logo's Z (25 × 32), a matching A with its counter (25 × 32) and a spade (10 × 11). */
const Z = "M1.5 0H24.5V5.6L8.6 26.2H25V32H0V26.4L15.9 5.8H1.5Z";
const A = "M0 32L9.5 0H15.5L25 32H19L16.9 25H8.1L6 32ZM9.6 20H15.4L12.5 9.5Z";
const SPADE = "M5 0C5 0 0 3.4 0 6.2C0 7.8 1.2 9 2.6 9C3.5 9 4.3 8.5 4.7 7.8L4 11H6L5.3 7.8C5.7 8.5 6.5 9 7.4 9C8.8 9 10 7.8 10 6.2C10 3.4 5 0 5 0Z";

/** Background patterns, drawn in `ink` on white. Each fills a W × H area. */
const PATTERNS = {
  // Small white diamonds on solid ink, with a fine white grid: the classic casino back.
  diamonds: (ink) => `<pattern id="p" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45 ${CX} ${CY})">
      <rect width="10" height="10" fill="${ink}"/>
      <path d="M0 0H10M0 0V10" stroke="#fff" stroke-width="1.2"/>
      <rect x="3.3" y="3.3" width="3.4" height="3.4" fill="#fff"/>
    </pattern>`,
  check: (ink) => `<pattern id="p" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45 ${CX} ${CY})">
      <rect width="10" height="10" fill="#fff"/>
      <rect width="5" height="5" fill="${ink}"/><rect x="5" y="5" width="5" height="5" fill="${ink}"/>
    </pattern>`,
  waves: (ink) => `<pattern id="p" width="14" height="8" patternUnits="userSpaceOnUse">
      <rect width="14" height="8" fill="${ink}"/>
      <path d="M0 4Q3.5 0 7 4T14 4" fill="none" stroke="#fff" stroke-width="1.3"/>
    </pattern>`,
  rays: (ink) => `<pattern id="p" width="${W}" height="${H}" patternUnits="userSpaceOnUse">
      <rect width="${W}" height="${H}" fill="${ink}"/>
      <g transform="translate(${CX} ${CY})" fill="#fff" opacity=".22">${Array.from({ length: 30 }, (_, i) => {
        const a = (i * 12 * Math.PI) / 180, b = ((i * 12 + 6) * Math.PI) / 180;
        return `<path d="M0 0L${(Math.cos(a) * 220).toFixed(1)} ${(Math.sin(a) * 220).toFixed(1)}L${(Math.cos(b) * 220).toFixed(1)} ${(Math.sin(b) * 220).toFixed(1)}Z"/>`;
      }).join("")}</g>
    </pattern>`,
  solid: (ink) => `<pattern id="p" width="${W}" height="${H}" patternUnits="userSpaceOnUse"><rect width="${W}" height="${H}" fill="${ink}"/>
      <rect x="${M + 6}" y="${M + 6}" width="${PW - 12}" height="${PH - 12}" rx="3" fill="none" stroke="#fff" stroke-width="1"/>
    </pattern>`,
};

/** The site icon (src/app/icon.svg) in one ink, 64 × 64, centred on (0, 0). */
const icon = (ink) => `<g transform="translate(-32 -32)">
  <g transform="rotate(12 44 34)">
    <rect x="27" y="8" width="32" height="46" rx="5" fill="#fff" stroke="${ink}" stroke-width="1.5"/>
    <rect x="30" y="11" width="26" height="40" rx="3" fill="${ink}"/>
    <path d="${Z}" transform="translate(35 22) scale(.64 .56)" fill="#fff"/>
  </g>
  <g transform="rotate(-10 22 34)">
    <rect x="5" y="9" width="32" height="46" rx="5" fill="#fff" stroke="${ink}" stroke-width="2"/>
    <path fill-rule="evenodd" d="${A}" transform="translate(12 13) scale(.72 .66)" fill="${ink}"/>
    <path d="${SPADE}" transform="translate(14.5 36) scale(1.3)" fill="${ink}"/>
  </g>
</g>`;

/** The badge: a white square, `s` wide, with notched corners and a double ink border; the icon over "Zolitaire". */
const badge = (ink, s = 84) => {
  const h = s / 2, n = 7;
  const notched = (d) =>
    `M${CX - h + d + n} ${CY - h + d}H${CX + h - d - n}L${CX + h - d} ${CY - h + d + n}V${CY + h - d - n}L${CX + h - d - n} ${CY + h - d}H${CX - h + d + n}L${CX - h + d} ${CY + h - d - n}V${CY - h + d + n}Z`;
  return `<!--badge-->
  <path d="${notched(0)}" fill="#fff"/>
  <path d="${notched(4)}" fill="none" stroke="${ink}" stroke-width="1.6"/>
  <path d="${notched(7)}" fill="none" stroke="${ink}" stroke-width=".6"/>
  <g transform="translate(${CX} ${CY - 9}) scale(.6)">${icon(ink)}</g>
  <text x="${CX}" y="${CY + 27}" text-anchor="middle" font-family="Poppins" font-weight="700" font-size="14" letter-spacing="-.2" fill="${ink}">Zolitaire</text>
<!--/badge-->`;
};

const back = (ink, pattern) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}">
  <defs>${FONT_FACE}${PATTERNS[pattern](ink)}</defs>
  <rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="9" fill="#fff" stroke="#9a9a9a" stroke-width="1"/>
  <rect x="${M}" y="${M}" width="${PW}" height="${PH}" rx="5" fill="url(#p)"/>
  ${badge(ink)}
</svg>`;

/** id → ink colour and pattern. Ids match CARD_BACKS in src/cards/back.ts. */
const BACKS = {
  "red-lattice": ["#c8232c", "diamonds"],
  "blue-lattice": ["#1f4fa3", "diamonds"],
  "navy-gold": ["#1b2a4a", "diamonds"],
  "black-red-check": ["#a3161f", "check"],
  "purple-waves": ["#5a2d8c", "waves"],
  "teal-sunburst": ["#0e7070", "rays"],
  "plain-red": ["#b3202a", "solid"],
  "green-felt": ["#17633a", "diamonds"],
};

const BADGE = /<!--badge-->[\s\S]*<!--\/badge-->/;
for (const [id, [ink, pattern]] of Object.entries(BACKS)) {
  const svg = back(ink, pattern);
  writeFileSync(join(out, `${id}.svg`), svg);
  writeFileSync(join(out, `${id}-plain.svg`), svg.replace(BADGE, ""));
}
console.log(Object.keys(BACKS).join(" "));
