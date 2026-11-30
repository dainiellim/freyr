import type { Card } from "./types";

/** Height ÷ width, matching the card art (viewBox 167.09 × 242.67). */
export const CARD_RATIO = 242.67 / 167.09;

/** Below this width (px) cards switch from the card art to the big-index text face. */
export const COMPACT_BELOW = 50;
export const isCompact = (width: number) => width < COMPACT_BELOW;

/**
 * How tall a tableau column may grow before it squeezes: what the board has left under
 * `above` (the top row and its gap), but never less than a card and a half.
 */
export const columnRoom = (room: number, cardHeight: number, above: number) =>
  Math.max(cardHeight * 1.5, room - above);

/**
 * Card width for a table with a player on each side: three rows of seats, the scores and
 * the message have to fit in `room`. `fixed` is the part that doesn't scale (names,
 * padding, gaps) and `rows` the part that does, in card widths. A phone held sideways has
 * its own tighter styles, so it goes by the screen instead.
 */
export const seatedWidth = (width: number, viewport: number, room: number, fixed = 180, rows = 4.5) =>
  Math.floor(Math.max(30, Math.min(width, viewport / 8, viewport < 500 ? Infinity : (room - fixed) / rows)));

/** The space left for the hands at the sides of that table, for cards `width` wide at the bottom. */
export const sideRoom = (width: number, viewport: number, room: number) =>
  viewport < 500 ? viewport * 0.28 : room - 180 - width * 2.31;

export interface Fan {
  /** Top offset of each card, in px. */
  tops: number[];
  /** Height the column needs to hold the whole fan. */
  height: number;
}

/**
 * Vertical offsets for a tableau column. Face-down cards overlap more than face-up ones.
 * A fan that would grow past `maxHeight` squeezes together, but only until each face-up
 * card's rank is still readable: past that, the column grows.
 */
export function fanColumn(cards: readonly Card[], width: number, maxHeight = Infinity): Fan {
  const cardHeight = width * CARD_RATIO;
  // Enough of each face-up card shows to read its corner index. Compact faces have
  // a taller index, and phones have height to spare, so they fan wider.
  const [up, down, minUp, minDown] = isCompact(width) ? [0.42, 0.17, 0.3, 0.08] : [0.34, 0.12, 0.22, 0.05];
  const above = cards.slice(0, -1);
  const total = (faceUp: number, faceDown: number) =>
    above.reduce((sum, c) => sum + width * (c.faceUp ? faceUp : faceDown), 0);
  const natural = total(up, down);
  const tightest = total(minUp, minDown);
  const over = natural - Math.max(maxHeight - cardHeight, 0);
  // 0 is the natural fan, 1 the tightest.
  const squeeze = natural > tightest ? Math.min(Math.max(over / (natural - tightest), 0), 1) : 0;
  const gap = (c: Card) =>
    width * (c.faceUp ? up - (up - minUp) * squeeze : down - (down - minDown) * squeeze);

  const tops: number[] = [];
  let y = 0;
  cards.forEach((c, i) => {
    tops.push(y);
    if (i < above.length) y += gap(c);
  });
  return { tops, height: y + cardHeight };
}
