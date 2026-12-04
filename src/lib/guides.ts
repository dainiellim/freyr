import sizes from "./guide-images.json";
import { abs } from "./site";

/**
 * The labelled table pictures in public/guides, made by scripts/guide-shots.mjs from the real
 * game. Alt text says what's in the picture (for Google Images and screen readers); the caption
 * is what readers see under it.
 */
export const GUIDES = {
  "solitaire-layout": {
    alt: "Solitaire (Klondike) table layout with the stock, waste, four foundations and seven tableau columns labelled",
    caption: "The Solitaire table: stock and waste top left, the four foundations top right, and the seven tableau columns below.",
  },
  "solitaire-turn-3-waste": {
    alt: "Solitaire Turn 3 table with three cards fanned on the waste pile, where only the top card can be played",
    caption: "In Turn 3, three cards are turned onto the waste at a time. Only the top one, on the right, can be played.",
  },
  "spider-layout": {
    alt: "Spider Solitaire table layout with the stock of 5 deals, eight spaces for completed suits and ten tableau columns labelled",
    caption: "The Spider Solitaire table: the stock holds five deals of ten cards, completed suits go top right, and you play in the ten columns.",
  },
  "freecell-layout": {
    alt: "FreeCell table layout with the four free cells, four foundations and eight tableau columns labelled",
    caption: "The FreeCell table: four free cells top left, four foundations top right, and all 52 cards face up in eight columns.",
  },
  "pyramid-layout": {
    alt: "Pyramid Solitaire table with the 28-card pyramid, stock, waste and discard pile labelled",
    caption: "The Pyramid Solitaire table: a 28-card pyramid, with the stock and waste top left and removed pairs on the discard pile.",
  },
  "tripeaks-layout": {
    alt: "TriPeaks Solitaire table with the three peaks of face-down cards, the bottom row of ten face-up cards, the stock and the waste labelled",
    caption: "The TriPeaks table: three peaks of 18 face-down cards over a row of ten face up, with the stock and the waste below.",
  },
  "golf-layout": {
    alt: "Golf Solitaire table with seven face-up columns of five cards, the stock and the waste labelled",
    caption: "The Golf Solitaire table: seven columns of five cards, all face up, with the stock and the waste below.",
  },
} as const;

export type GuideName = keyof typeof GUIDES;

export const guideSrc = (name: GuideName) => `/guides/${name}.webp`;
export const guideUrl = (name: GuideName) => abs(guideSrc(name));
export const guideSize = (name: GuideName) => (sizes as Record<string, { width: number; height: number }>)[name];
