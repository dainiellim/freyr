import { SUITS, createDeck, flip, shuffle } from "@/cards";
import type { Card, Suit } from "@/cards";
import { canProgress } from "../progress";
import { DRAW, moveHint, pickHint } from "../hint";
import type { Hint } from "../hint";


export type SuitCount = 1 | 2 | 4;

export interface SpiderState {
  seed: number;
  suits: SuitCount;
  /** Ten columns, ids "t0"–"t9". */
  tableau: Card[][];
  stock: Card[];
  /** Suit of each finished King-to-Ace run, in the order it came off. */
  completed: Suit[];
  moves: number;
}

export const TABLEAU = Array.from({ length: 10 }, (_, i) => `t${i}`);
const col = (id: string) => Number(id.slice(1));

const SUIT_SETS: Record<SuitCount, Suit[]> = { 1: ["S"], 2: ["S", "H"], 4: [...SUITS] };

export function deal(seed: number, suits: SuitCount): SpiderState {
  const set = SUIT_SETS[suits];
  const deck = shuffle(createDeck(8 / set.length, set), seed);
  const tableau: Card[][] = [];
  for (let i = 0; i < 10; i++) {
    const cards = deck.splice(0, i < 4 ? 6 : 5);
    cards[cards.length - 1] = flip(cards[cards.length - 1]);
    tableau.push(cards);
  }
  return { seed, suits, tableau, stock: deck, completed: [], moves: 0 };
}

/** A run can be picked up only if it is face up, one suit, and descending by one. */
export function canPick(s: SpiderState, id: string, index: number): boolean {
  const pile = s.tableau[col(id)];
  if (!pile || index >= pile.length) return false;
  for (let i = index; i < pile.length; i++) {
    const c = pile[i];
    if (!c.faceUp) return false;
    if (i > index && (c.suit !== pile[i - 1].suit || c.rank !== pile[i - 1].rank - 1)) return false;
  }
  return true;
}

export function canDrop(s: SpiderState, cards: Card[], id: string): boolean {
  const pile = s.tableau[col(id)];
  const top = pile[pile.length - 1];
  return !top || top.rank === cards[0].rank + 1;
}

/** Lifts a finished K→A run off the column, if one is sitting on top. */
function collect(s: SpiderState, i: number): SpiderState {
  const pile = s.tableau[i];
  if (pile.length < 13) return s;
  const start = pile.length - 13;
  if (pile[start].rank !== 13 || !canPick(s, `t${i}`, start)) return s;
  const rest = pile.slice(0, start);
  if (rest.length) rest[rest.length - 1] = flip(rest[rest.length - 1]);
  return {
    ...s,
    tableau: s.tableau.map((p, j) => (j === i ? rest : p)),
    completed: [...s.completed, pile[start].suit],
  };
}

export function move(s: SpiderState, from: string, index: number, to: string): SpiderState | null {
  if (from === to || !canPick(s, from, index)) return null;
  const f = col(from);
  const t = col(to);
  const cards = s.tableau[f].slice(index);
  if (!canDrop(s, cards, to)) return null;

  const rest = s.tableau[f].slice(0, index);
  if (rest.length) rest[rest.length - 1] = flip(rest[rest.length - 1]);
  const tableau = s.tableau.map((p, j) => (j === f ? rest : j === t ? [...p, ...cards] : p));
  return collect({ ...s, tableau, moves: s.moves + 1 }, t);
}

/** The usual rule: every column must have a card before the stock can be dealt. */
export const canDealStock = (s: SpiderState) => s.stock.length > 0 && s.tableau.every((p) => p.length > 0);

export function dealStock(s: SpiderState): SpiderState | null {
  if (!canDealStock(s)) return null;
  const row = s.stock.slice(-10).map((c) => flip(c));
  let next: SpiderState = {
    ...s,
    stock: s.stock.slice(0, -10),
    tableau: s.tableau.map((p, i) => [...p, row[i]]),
    moves: s.moves + 1,
  };
  for (let i = 0; i < 10; i++) next = collect(next, i);
  return next;
}

/** Where a click sends a run: a same-suit match, then any match, then an empty column. */
export function autoTarget(s: SpiderState, from: string, index: number): string | null {
  if (!canPick(s, from, index)) return null;
  const cards = s.tableau[col(from)].slice(index);
  const others = TABLEAU.filter((id) => id !== from);
  const topOf = (id: string) => s.tableau[col(id)][s.tableau[col(id)].length - 1];
  return (
    others.find((id) => topOf(id)?.suit === cards[0].suit && canDrop(s, cards, id)) ??
    others.find((id) => topOf(id) && canDrop(s, cards, id)) ??
    (index === 0 ? null : others.find((id) => !topOf(id))) ??
    null
  );
}

export const isWon = (s: SpiderState) => s.completed.length === 8;

const key = (s: SpiderState) => s.tableau.map((p) => p.map((c) => (c.faceUp ? c.id : `-${c.id}`)).join(",")).join("|");
const hiddenCount = (s: SpiderState) => s.tableau.reduce((n, p) => n + p.filter((c) => !c.faceUp).length, 0);

function nextStates(s: SpiderState): SpiderState[] {
  const out: SpiderState[] = [];
  const dealt = dealStock(s);
  if (dealt) out.push(dealt);
  for (const from of TABLEAU) {
    const pile = s.tableau[col(from)];
    for (let index = 0; index < pile.length; index++) {
      if (!canPick(s, from, index)) continue;
      for (const to of TABLEAU) {
        const next = move(s, from, index, to);
        if (next) out.push(next);
      }
    }
  }
  return out;
}

/**
 * Nothing anyone could do would turn another card up, finish another run or deal the
 * stock. While a row can be dealt there's always that, so this only searches once the
 * stock is used up (or a column is empty with no card left to fill it).
 */
export function isStuck(s: SpiderState): boolean {
  if (isWon(s) || canDealStock(s)) return false;
  const hidden = hiddenCount(s);
  const done = s.completed.length;
  const stock = s.stock.length;
  return !canProgress(s, {
    next: (n) => nextStates(n).map((state) => ({ move: null, state })),
    key,
    better: (n) => hiddenCount(n) < hidden || n.completed.length > done || n.stock.length < stock,
    limit: 1500,
  });
}

/**
 * One move worth making, at random: a run that turns a card over, builds in suit, or
 * empties its column. Swapping a run between two cards of the same rank isn't offered.
 * With none, the stock, or failing that a run into an empty column.
 */
export function hint(s: SpiderState): Hint | null {
  const hints: Hint[] = [];
  const filling: Hint[] = [];
  for (const from of TABLEAU) {
    const pile = s.tableau[col(from)];
    for (let index = 0; index < pile.length; index++) {
      if (!canPick(s, from, index)) continue;
      const cards = pile.slice(index);
      const below = pile[index - 1];
      const reveals = !!below && !below.faceUp;
      const inRun = !!below?.faceUp && below.suit === cards[0].suit && below.rank === cards[0].rank + 1;
      if (inRun) continue;
      const emptySeen = new Set<string>();
      for (const to of TABLEAU) {
        if (to === from || !canDrop(s, cards, to)) continue;
        // One empty foundation or column is as good as another: offer the first only.
        const kind = to[0];
        if (!s.tableau[col(to)].length) {
          if (emptySeen.has(kind)) continue;
          emptySeen.add(kind);
        }
        const onto = s.tableau[col(to)];
        const top = onto[onto.length - 1];
        if (!top) {
          if (index > 0) (reveals ? hints : filling).push(moveHint(cards, onto, to));
        } else if (reveals || index === 0 || top.suit === cards[0].suit) {
          hints.push(moveHint(cards, onto, to));
        }
      }
    }
  }
  return pickHint(hints) ?? (canDealStock(s) ? DRAW : pickHint(filling));
}
