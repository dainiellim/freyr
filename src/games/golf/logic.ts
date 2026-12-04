import { createDeck, flip, isAdjacent, shuffle } from "@/cards";
import type { Card } from "@/cards";
import { DRAW, pickHint } from "../hint";
import type { Hint } from "../hint";

/** "t0"–"t6" (the columns), "stock", "waste". */
export type PileId = string;

export interface GolfState {
  seed: number;
  /** King and Ace count as one apart. */
  wrap: boolean;
  /** Seven columns of five, all face up. Only the bottom card of each can be played. */
  tableau: Card[][];
  stock: Card[];
  waste: Card[];
  moves: number;
}

export const COLUMNS = 7;
export const ROWS = 5;
export const TABLEAU = Array.from({ length: COLUMNS }, (_, i) => `t${i}`);

export function deal(seed: number, wrap: boolean): GolfState {
  const deck = shuffle(createDeck(), seed).map((card) => flip(card));
  // Dealt row by row, one card to each column in turn.
  const tableau = TABLEAU.map((_, col) => Array.from({ length: ROWS }, (_, row) => deck[row * COLUMNS + col]));
  const stock = deck.slice(COLUMNS * ROWS).map((card) => flip(card, false));
  return {
    seed,
    wrap,
    tableau,
    stock: stock.slice(0, -1),
    waste: [flip(stock[stock.length - 1])],
    moves: 0,
  };
}

/** True when the bottom card of column `col` is one rank from the waste card. */
export function canPlay(s: GolfState, col: number): boolean {
  const card = s.tableau[col]?.at(-1);
  const top = s.waste.at(-1);
  return !!card && !!top && isAdjacent(card.rank, top.rank, s.wrap);
}

/** Moves the bottom card of a column onto the waste. */
export function play(s: GolfState, id: PileId): GolfState | null {
  if (id[0] !== "t") return null;
  const col = Number(id.slice(1));
  if (!canPlay(s, col)) return null;
  const tableau = s.tableau.map((pile, i) => (i === col ? pile.slice(0, -1) : pile));
  return { ...s, tableau, waste: [...s.waste, s.tableau[col].at(-1)!], moves: s.moves + 1 };
}

/** Turns the next stock card onto the waste. The stock goes round once. */
export function draw(s: GolfState): GolfState | null {
  if (!s.stock.length) return null;
  const top = s.stock[s.stock.length - 1];
  return { ...s, stock: s.stock.slice(0, -1), waste: [...s.waste, flip(top)], moves: s.moves + 1 };
}

/** Cards still on the table. Lower is better, like strokes in golf. */
export const cardsLeft = (s: GolfState) => s.tableau.reduce((sum, pile) => sum + pile.length, 0);

export const isWon = (s: GolfState) => cardsLeft(s) === 0;

export const hasMoves = (s: GolfState) => s.stock.length > 0 || s.tableau.some((_, col) => canPlay(s, col));

/** A column's bottom card that can go on the waste, at random, shown with the waste card. With none, the stock. */
export function hint(s: GolfState): Hint | null {
  const top = s.waste[s.waste.length - 1];
  const hints = s.tableau.flatMap((pile, col) => (top && canPlay(s, col) ? [{ cards: [pile[pile.length - 1].id, top.id] }] : []));
  return pickHint(hints) ?? (s.stock.length ? DRAW : null);
}
