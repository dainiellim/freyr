import type { CSSProperties } from "react";

/**
 * The tile art: FluffyStuff's riichi-mahjong-tiles (CC0, public domain), ivory tiles at 300 × 400.
 * Each tile is the blank body (Front.png) with its face SVG drawn over it.
 */

/** The 34 kinds of tile: m is characters, p dots, s bamboo, then the winds and dragons. */
export const KINDS = [
  ...["m", "p", "s"].flatMap((suit) => [1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => `${suit}${n}`)),
  "E", "S", "W", "N", "R", "G", "B",
];

const FACE_FILES: Record<string, string> = { E: "Ton", S: "Nan", W: "Shaa", N: "Pei", R: "Chun", G: "Hatsu", B: "Haku" };
const SUIT_FILES: Record<string, string> = { m: "Man", p: "Pin", s: "Sou" };
export const faceImage = (kind: string) => `/mahjong/${FACE_FILES[kind] ?? `${SUIT_FILES[kind[0]]}${kind[1]}`}.svg`;
export const TILE_BODY = "/mahjong/Front.png";

// Tile names for screen readers are in i18n/ui.ts (tileName), in each language.

/** One tile, face up. */
export function TileFace({ kind, width, style }: { kind: string; width: number; style?: CSSProperties }) {
  return (
    <span className={`mj-tile ${kind === "B" ? "mj-white-dragon" : ""}`} data-tile={kind} style={{ "--tw": `${width}px`, ...style } as CSSProperties} aria-hidden>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={TILE_BODY} alt="" width={300} height={400} draggable={false} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={faceImage(kind)} alt="" width={300} height={400} draggable={false} />
    </span>
  );
}
