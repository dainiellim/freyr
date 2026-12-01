import { createDeck, flip, isRed, shuffle } from "@/cards";
import type { Card } from "@/cards";
import { canProgress } from "../progress";
import { moveHint, pickHint } from "../hint";
import type { Hint } from "../hint";


/** "c0"–"c3" (free cells, fewer in the 1, 2 and 3 cell games), "f0"–"f3" (foundations), "t0"–"t7" (tableau). */
export type PileId = string;

export interface FreeCellState {
  seed: number;
  cells: (Card | null)[];
  foundations: Card[][];
  tableau: Card[][];
  moves: number;
}

/** How many free cells: 4 is classic FreeCell; 3, 2 and 1 are the harder variants, with their own pages. */
export type CellCount = 1 | 2 | 3 | 4;

/** This game's free cells: "c0" up to "c3". */
export const cellIds = (s: FreeCellState) => s.cells.map((_, i) => `c${i}`);
export const FOUNDATIONS = ["f0", "f1", "f2", "f3"];
export const TABLEAU = Array.from({ length: 8 }, (_, i) => `t${i}`);

export function deal(seed: number, cells: CellCount = 4): FreeCellState {
  const deck = shuffle(createDeck(), seed).map((c) => flip(c));
  const tableau: Card[][] = Array.from({ length: 8 }, () => []);
  deck.forEach((c, i) => tableau[i % 8].push(c));
  return { seed, cells: Array<Card | null>(cells).fill(null), foundations: [[], [], [], []], tableau, moves: 0 };
}

export function getPile(s: FreeCellState, id: PileId): Card[] {
  const i = Number(id.slice(1));
  if (id[0] === "c") return s.cells[i] ? [s.cells[i]!] : [];
  if (id[0] === "f") return s.foundations[i];
  return s.tableau[i];
}

function withPile(s: FreeCellState, id: PileId, cards: Card[]): FreeCellState {
  const i = Number(id.slice(1));
  if (id[0] === "c") return { ...s, cells: s.cells.map((c, j) => (j === i ? (cards[0] ?? null) : c)) };
  if (id[0] === "f") return { ...s, foundations: s.foundations.map((p, j) => (j === i ? cards : p)) };
  return { ...s, tableau: s.tableau.map((p, j) => (j === i ? cards : p)) };
}

const follows = (lower: Card, upper: Card) =>
  isRed(lower.suit) !== isRed(upper.suit) && lower.rank === upper.rank - 1;

/**
 * How many cards can move at once. Officially only one card moves at a time, but
 * a run can be shuffled through the empty cells and columns, so it is allowed
 * when that would work: (free cells + 1) × 2^(empty columns).
 */
export function maxRun(s: FreeCellState, to: PileId): number {
  const freeCells = s.cells.filter((c) => !c).length;
  const emptyCols = s.tableau.filter((p, i) => p.length === 0 && `t${i}` !== to).length;
  return (freeCells + 1) * 2 ** emptyCols;
}

export function canPick(s: FreeCellState, id: PileId, index: number): boolean {
  const pile = getPile(s, id);
  if (index >= pile.length) return false;
  if (id[0] !== "t") return index === pile.length - 1;
  for (let i = index + 1; i < pile.length; i++) if (!follows(pile[i], pile[i - 1])) return false;
  return true;
}

export function canDrop(s: FreeCellState, cards: Card[], id: PileId): boolean {
  const pile = getPile(s, id);
  const top = pile[pile.length - 1];
  const lead = cards[0];
  if (id[0] === "c") return cards.length === 1 && !top && Number(id.slice(1)) < s.cells.length;
  if (id[0] === "f") {
    if (cards.length !== 1) return false;
    return top ? top.suit === lead.suit && lead.rank === top.rank + 1 : lead.rank === 1;
  }
  if (cards.length > maxRun(s, id)) return false;
  return !top || follows(lead, top);
}

export function move(s: FreeCellState, from: PileId, index: number, to: PileId): FreeCellState | null {
  if (from === to || !canPick(s, from, index)) return null;
  const source = getPile(s, from);
  const cards = source.slice(index);
  if (!canDrop(s, cards, to)) return null;
  let next = withPile(s, from, source.slice(0, index));
  next = withPile(next, to, [...getPile(next, to), ...cards]);
  return { ...next, moves: s.moves + 1 };
}

/** Where a click sends a card: foundation, then a column it fits on, then an empty column, then a free cell. */
export function autoTarget(s: FreeCellState, from: PileId, index: number): PileId | null {
  if (!canPick(s, from, index)) return null;
  const cards = getPile(s, from).slice(index);
  const ok = (id: PileId) => id !== from && canDrop(s, cards, id);
  if (from[0] !== "f") {
    const f = FOUNDATIONS.find(ok);
    if (f) return f;
  }
  return (
    TABLEAU.find((id) => getPile(s, id).length > 0 && ok(id)) ??
    (from[0] === "t" && index === 0 ? null : TABLEAU.find(ok)) ??
    (from[0] === "t" ? cellIds(s).find(ok) : null) ??
    null
  );
}

export const isWon = (s: FreeCellState) => s.foundations.every((f) => f.length === 13);

/**
 * A card is safe to send home once both opposite-colour cards one rank lower are
 * already there, since nothing could need to be built on it any more.
 */
function isSafe(s: FreeCellState, card: Card): boolean {
  if (card.rank <= 2) return true;
  const home = (suit: Card["suit"]) => s.foundations.find((f) => f[0]?.suit === suit)?.length ?? 0;
  const opposite = isRed(card.suit) ? (["S", "C"] as const) : (["H", "D"] as const);
  return opposite.every((suit) => home(suit) >= card.rank - 1);
}

/** One automatic move to a foundation, if any card can safely go. */
export function autoPlayStep(s: FreeCellState): FreeCellState | null {
  for (const id of [...cellIds(s), ...TABLEAU]) {
    const pile = getPile(s, id);
    const top = pile[pile.length - 1];
    if (!top || !isSafe(s, top)) continue;
    const to = FOUNDATIONS.find((f) => canDrop(s, [top], f));
    if (to) return move(s, id, pile.length - 1, to);
  }
  return null;
}

/** Plays every safe card home after a move. The auto-moves don't count as moves. */
export function settle(s: FreeCellState): FreeCellState {
  let next = s;
  for (let step = autoPlayStep(next); step; step = autoPlayStep(next)) next = step;
  return { ...next, moves: s.moves };
}

const ids = (cards: Card[]) => cards.map((c) => c.id).join(",");
/** Cells, foundations and columns are keyed sorted: which cell or column holds a card doesn't matter. */
const key = (s: FreeCellState) =>
  [
    s.cells.map((c) => c?.id ?? "").sort().join(","),
    s.foundations.map((f) => f.at(-1)?.id ?? "").sort().join(","),
    s.tableau.map(ids).sort().join("|"),
  ].join("/");
const homeCount = (s: FreeCellState) => s.foundations.reduce((n, f) => n + f.length, 0);

function nextStates(s: FreeCellState): FreeCellState[] {
  const out: FreeCellState[] = [];
  for (const from of [...cellIds(s), ...TABLEAU]) {
    const pile = getPile(s, from);
    for (let index = 0; index < pile.length; index++) {
      if (!canPick(s, from, index)) continue;
      for (const to of [...FOUNDATIONS, ...TABLEAU, ...(from[0] === "t" && index === pile.length - 1 ? cellIds(s) : [])]) {
        const next = move(s, from, index, to);
        if (next) out.push(next);
      }
    }
  }
  return out;
}

/** Nothing anyone could do would ever send another card home. */
export function isStuck(s: FreeCellState): boolean {
  if (isWon(s)) return false;
  const home = homeCount(s);
  return !canProgress(s, { next: (n) => nextStates(n).map((state) => ({ move: null, state })), key, better: (n) => homeCount(n) > home, limit: 1500 });
}

/**
 * One move worth making, at random: a card home, a card out of a free cell, or a whole run
 * onto a column. Breaking up a run, or moving a whole column into an empty one, isn't
 * offered. With nothing else, a card into a free cell.
 */
export function hint(s: FreeCellState): Hint | null {
  const hints: Hint[] = [];
  const parking: Hint[] = [];
  for (const from of [...cellIds(s), ...TABLEAU]) {
    const pile = getPile(s, from);
    for (let index = 0; index < pile.length; index++) {
      if (!canPick(s, from, index)) continue;
      const cards = pile.slice(index);
      const wholeRun = from[0] === "c" || index === 0 || !follows(pile[index], pile[index - 1]);
      const emptySeen = new Set<string>();
      for (const to of [...FOUNDATIONS, ...TABLEAU]) {
        if (to === from || !canDrop(s, cards, to)) continue;
        // One empty foundation or column is as good as another: offer the first only.
        const kind = to[0];
        if (!getPile(s, to).length) {
          if (emptySeen.has(kind)) continue;
          emptySeen.add(kind);
        }
        const onto = getPile(s, to);
        const worth = to[0] === "f" || (wholeRun && (onto.length > 0 || (from[0] === "t" && index > 0)));
        if (worth) hints.push(moveHint(cards, onto, to));
      }
      if (from[0] === "t" && index === pile.length - 1) {
        const cell = cellIds(s).find((id) => canDrop(s, cards, id));
        if (cell) parking.push(moveHint(cards, [], cell));
      }
    }
  }
  return pickHint(hints) ?? pickHint(parking);
}
