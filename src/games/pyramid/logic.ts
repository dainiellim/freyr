import { createDeck, flip, shuffle } from "@/cards";
import type { Card } from "@/cards";
import { DRAW, pickHint } from "../hint";
import type { Hint } from "../hint";


/** "p0"–"p27" (pyramid, row by row from the top), "stock", "waste", "discard". */
export type PileId = string;

/** Trips through the stock: 1, 3, or 0 for unlimited. */
export type Passes = 0 | 1 | 3;

export interface PyramidState {
  seed: number;
  passes: Passes;
  /** Which trip through the stock this is, starting at 1. */
  pass: number;
  /** 28 spots, row 0 (one card) to row 6 (seven cards). Removed cards leave null. */
  pyramid: (Card | null)[];
  stock: Card[];
  waste: Card[];
  discard: Card[];
  moves: number;
  /** The pass in which a card was last removed (1 before any). */
  playedOn?: number;
}

export const ROWS = 7;
export const SPOTS = (ROWS * (ROWS + 1)) / 2;

/** Row and position in the row of spot `k`. */
export function rowOf(k: number): { row: number; pos: number } {
  let row = 0;
  while (((row + 1) * (row + 2)) / 2 <= k) row++;
  return { row, pos: k - (row * (row + 1)) / 2 };
}

const spot = (row: number, pos: number) => (row * (row + 1)) / 2 + pos;

export function deal(seed: number, passes: Passes): PyramidState {
  const deck = shuffle(createDeck(), seed);
  return {
    seed,
    passes,
    pass: 1,
    pyramid: deck.slice(0, SPOTS).map((c) => flip(c)),
    stock: deck.slice(SPOTS),
    waste: [],
    discard: [],
    moves: 0,
  };
}

/** A pyramid card is free once both cards resting on it are gone. */
export function isFree(s: PyramidState, k: number): boolean {
  if (!s.pyramid[k]) return false;
  const { row, pos } = rowOf(k);
  if (row === ROWS - 1) return true;
  return !s.pyramid[spot(row + 1, pos)] && !s.pyramid[spot(row + 1, pos + 1)];
}

/** The card a pile offers for play, or null if it has none to give. */
export function playable(s: PyramidState, id: PileId): Card | null {
  if (id === "waste") return s.waste[s.waste.length - 1] ?? null;
  if (id[0] !== "p") return null;
  const k = Number(id.slice(1));
  return isFree(s, k) ? s.pyramid[k] : null;
}

/** Every pile with a card that can be played right now. */
export function available(s: PyramidState): PileId[] {
  const ids = s.pyramid.map((_, k) => `p${k}`).filter((id) => playable(s, id));
  return s.waste.length ? [...ids, "waste"] : ids;
}

export function canPair(s: PyramidState, a: PileId, b: PileId): boolean {
  if (a === b) return false;
  const x = playable(s, a);
  const y = playable(s, b);
  return !!x && !!y && x.rank + y.rank === 13;
}

function take(s: PyramidState, id: PileId): PyramidState {
  if (id === "waste") return { ...s, waste: s.waste.slice(0, -1) };
  const k = Number(id.slice(1));
  return { ...s, pyramid: s.pyramid.map((c, j) => (j === k ? null : c)) };
}

/** Removes a King on its own, or two cards that add up to 13. */
export function remove(s: PyramidState, a: PileId, b?: PileId): PyramidState | null {
  const x = playable(s, a);
  if (!x) return null;
  if (b === undefined || b === "discard") {
    if (x.rank !== 13) return null;
    return { ...take(s, a), discard: [...s.discard, x], moves: s.moves + 1, playedOn: s.pass };
  }
  if (!canPair(s, a, b)) return null;
  const y = playable(s, b)!;
  return { ...take(take(s, a), b), discard: [...s.discard, x, y], moves: s.moves + 1, playedOn: s.pass };
}

export const canRedeal = (s: PyramidState) =>
  s.stock.length === 0 && s.waste.length > 0 && (s.passes === 0 || s.pass < s.passes);

/** Turns the next stock card onto the waste, or turns the waste back over when the stock runs out. */
export function draw(s: PyramidState): PyramidState | null {
  if (s.stock.length) {
    const top = s.stock[s.stock.length - 1];
    return { ...s, stock: s.stock.slice(0, -1), waste: [...s.waste, flip(top)], moves: s.moves + 1 };
  }
  if (!canRedeal(s)) return null;
  return {
    ...s,
    stock: s.waste.slice().reverse().map((c) => flip(c, false)),
    waste: [],
    pass: s.pass + 1,
    moves: s.moves + 1,
  };
}

/** Piles the card in `id` could pair with right now (or "discard" for a King). */
export function partners(s: PyramidState, id: PileId): PileId[] {
  const card = playable(s, id);
  if (!card) return [];
  if (card.rank === 13) return ["discard"];
  return available(s).filter((other) => canPair(s, id, other));
}

export const isWon = (s: PyramidState) => s.pyramid.every((c) => !c);

/**
 * Can anything be removed, now or after drawing? With one card turned at a time, every
 * stock and waste card gets its turn on top of the waste, so each can meet every free
 * pyramid card. Nothing removed means nothing new comes free, so this is exact.
 */
export function canEverRemove(s: PyramidState): boolean {
  const free = s.pyramid.filter((c, k): c is Card => !!c && isFree(s, k));
  const deck = [...s.stock, ...s.waste];
  if ([...free, ...deck].some((c) => c.rank === 13)) return true;
  return free.some((x, i) => [...free.slice(i + 1), ...deck].some((y) => x.rank + y.rank === 13));
}

/** How many times the stock has been turned over since a card was last removed. */
export const idlePasses = (s: PyramidState) => s.pass - (s.playedOn ?? 1);

/**
 * False once nothing can be removed and the stock can't be drawn or turned over. With
 * unlimited passes the stock never runs out, so it also turns false after two passes
 * with nothing removed, once nothing can be.
 */
export function hasMoves(s: PyramidState): boolean {
  if (s.passes === 0 && idlePasses(s) >= 2 && !canEverRemove(s)) return false;
  if (s.stock.length || canRedeal(s)) return true;
  return available(s).some((id) => partners(s, id).length > 0);
}

/** A King or a pair to take, at random. With none, the stock (or turning it over). */
export function hint(s: PyramidState): Hint | null {
  const hints: Hint[] = [];
  const open = available(s);
  open.forEach((a, i) => {
    const x = playable(s, a)!;
    if (x.rank === 13) hints.push({ cards: [x.id] });
    for (const b of open.slice(i + 1)) if (canPair(s, a, b)) hints.push({ cards: [x.id, playable(s, b)!.id] });
  });
  return pickHint(hints) ?? (s.stock.length || canRedeal(s) ? DRAW : null);
}
