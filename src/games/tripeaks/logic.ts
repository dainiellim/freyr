import { createDeck, flip, isAdjacent, shuffle } from "@/cards";
import type { Card } from "@/cards";
import { DRAW, pickHint } from "../hint";
import type { Hint } from "../hint";


/** "t0"–"t27" (the peaks, row by row from the top), "stock", "waste". */
export type PileId = string;

export interface TriPeaksState {
  seed: number;
  /** King and Ace count as one apart. */
  wrap: boolean;
  /**
   * 28 spots: 3 peak tops, then rows of 6, 9 and 10. Removed cards leave null.
   * Cards turn face up once nothing rests on them.
   */
  peaks: (Card | null)[];
  stock: Card[];
  waste: Card[];
  moves: number;
}

export const SPOTS = 28;
/** The bottom row is the widest, ten cards across. */
export const COLUMNS = 10;
const ROW_STARTS = [0, 3, 9, 18];

export function rowOf(k: number): { row: number; pos: number } {
  const row = k >= 18 ? 3 : k >= 9 ? 2 : k >= 3 ? 1 : 0;
  return { row, pos: k - ROW_STARTS[row] };
}

/** The two spots resting on spot `k` (none for the bottom row). */
export function coveredBy(k: number): number[] {
  const { row, pos } = rowOf(k);
  if (row === 0) return [3 + 2 * pos, 4 + 2 * pos];
  if (row === 1) {
    const below = 9 + Math.floor(pos / 2) * 3 + (pos % 2);
    return [below, below + 1];
  }
  if (row === 2) return [18 + pos, 19 + pos];
  return [];
}

/** Left edge of spot `k`, in card widths (plus gaps) from the left of the bottom row. */
export function columnOf(k: number): number {
  const { row, pos } = rowOf(k);
  if (row === 0) return pos * 3 + 1.5;
  if (row === 1) return Math.floor(pos / 2) * 3 + (pos % 2) + 1;
  if (row === 2) return pos + 0.5;
  return pos;
}

const isFreeIn = (peaks: (Card | null)[], k: number) => !!peaks[k] && coveredBy(k).every((j) => !peaks[j]);

/** Turns over every card that has nothing resting on it. */
const turnFree = (peaks: (Card | null)[]) => peaks.map((c, k) => (c && isFreeIn(peaks, k) ? flip(c) : c));

export function deal(seed: number, wrap: boolean): TriPeaksState {
  const deck = shuffle(createDeck(), seed);
  const stock = deck.slice(SPOTS);
  return {
    seed,
    wrap,
    peaks: turnFree(deck.slice(0, SPOTS)),
    stock: stock.slice(0, -1),
    waste: [flip(stock[stock.length - 1])],
    moves: 0,
  };
}

export const isFree = (s: TriPeaksState, k: number) => isFreeIn(s.peaks, k);

/** True when the card at spot `k` is free and one rank from the waste card. */
export function canPlay(s: TriPeaksState, k: number): boolean {
  const top = s.waste[s.waste.length - 1];
  const card = s.peaks[k];
  return !!card && !!top && isFree(s, k) && isAdjacent(card.rank, top.rank, s.wrap);
}

/** Moves a peak card onto the waste. */
export function play(s: TriPeaksState, id: PileId): TriPeaksState | null {
  if (id[0] !== "t") return null;
  const k = Number(id.slice(1));
  if (!canPlay(s, k)) return null;
  const peaks = turnFree(s.peaks.map((c, j) => (j === k ? null : c)));
  return { ...s, peaks, waste: [...s.waste, s.peaks[k]!], moves: s.moves + 1 };
}

/** Turns the next stock card onto the waste. The stock goes round once. */
export function draw(s: TriPeaksState): TriPeaksState | null {
  if (!s.stock.length) return null;
  const top = s.stock[s.stock.length - 1];
  return { ...s, stock: s.stock.slice(0, -1), waste: [...s.waste, flip(top)], moves: s.moves + 1 };
}

export const isWon = (s: TriPeaksState) => s.peaks.every((c) => !c);

export const hasMoves = (s: TriPeaksState) => s.stock.length > 0 || s.peaks.some((_, k) => canPlay(s, k));

/** A card that can go on the waste, at random, shown with the waste card. With none, the stock. */
export function hint(s: TriPeaksState): Hint | null {
  const top = s.waste[s.waste.length - 1];
  const hints = s.peaks.flatMap((c, k) => (c && top && canPlay(s, k) ? [{ cards: [c.id, top.id] }] : []));
  return pickHint(hints) ?? (s.stock.length ? DRAW : null);
}
