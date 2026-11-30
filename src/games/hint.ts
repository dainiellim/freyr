import type { Card } from "@/cards";

/** What a hint lights up: cards by id, and piles (the stock, an empty column) by id. */
export interface Hint {
  cards: string[];
  piles?: string[];
  /**
   * For a move: the cards that go (by id) and where to, the card they land on or, for an
   * empty pile, the pile. The table glows the cards and shows a ghost of them sliding there.
   */
  move?: { cards: string[]; onto?: string; pile: string };
}

/** No move on the table: draw from the deck. */
export const DRAW: Hint = { cards: [], piles: ["stock"] };

/** The cards that move, and the card they go onto (or the empty pile). */
export function moveHint(cards: Card[], onto: Card[], to: string): Hint {
  const top = onto[onto.length - 1];
  const ids = cards.map((c) => c.id);
  const move = { cards: ids, onto: top?.id, pile: to };
  return top ? { cards: [...ids, top.id], move } : { cards: ids, piles: [to], move };
}

/** One of the hints, at random, so asking again can show another. */
export const pickHint = (hints: Hint[]): Hint | null => hints[Math.floor(Math.random() * hints.length)] ?? null;
