import { createDeck, flip, isRed, shuffle } from "@/cards";
import type { Card } from "@/cards";
import { canProgress as searchProgress } from "../progress";
import { DRAW, moveHint, pickHint } from "../hint";
import type { Hint } from "../hint";


export type DrawCount = 1 | 3;

/** "stock", "waste", "f0"–"f3" (foundations), "t0"–"t6" (tableau). */
export type PileId = string;

export interface SolitaireState {
  seed: number;
  drawCount: DrawCount;
  stock: Card[];
  waste: Card[];
  foundations: Card[][];
  tableau: Card[][];
  moves: number;
  /** Times the waste has been turned back over to make the stock. */
  recycles?: number;
  /** `recycles` when a card was last moved. */
  playedAt?: number;
}

export const FOUNDATIONS = ["f0", "f1", "f2", "f3"];
export const TABLEAU = ["t0", "t1", "t2", "t3", "t4", "t5", "t6"];

export function deal(seed: number, drawCount: DrawCount): SolitaireState {
  const deck = shuffle(createDeck(), seed);
  const tableau: Card[][] = [];
  for (let col = 0; col < 7; col++) {
    const cards = deck.splice(0, col + 1);
    cards[col] = flip(cards[col]);
    tableau.push(cards);
  }
  return { seed, drawCount, stock: deck, waste: [], foundations: [[], [], [], []], tableau, moves: 0 };
}

export function getPile(s: SolitaireState, id: PileId): Card[] {
  if (id === "stock") return s.stock;
  if (id === "waste") return s.waste;
  if (id[0] === "f") return s.foundations[Number(id.slice(1))];
  return s.tableau[Number(id.slice(1))];
}

function withPile(s: SolitaireState, id: PileId, cards: Card[]): SolitaireState {
  if (id === "stock") return { ...s, stock: cards };
  if (id === "waste") return { ...s, waste: cards };
  const i = Number(id.slice(1));
  if (id[0] === "f") return { ...s, foundations: s.foundations.map((p, j) => (j === i ? cards : p)) };
  return { ...s, tableau: s.tableau.map((p, j) => (j === i ? cards : p)) };
}

/** Can the cards from `index` up be lifted off this pile? */
export function canPick(s: SolitaireState, id: PileId, index: number): boolean {
  const pile = getPile(s, id);
  if (id === "stock" || index >= pile.length) return false;
  if (id === "waste" || id[0] === "f") return index === pile.length - 1;
  // Face-up tableau runs are always built legally, so any face-up card can lead.
  return pile[index].faceUp;
}

export function canDrop(s: SolitaireState, cards: Card[], id: PileId): boolean {
  const pile = getPile(s, id);
  const top = pile[pile.length - 1];
  const lead = cards[0];
  if (id[0] === "f") {
    if (cards.length !== 1) return false;
    return top ? top.suit === lead.suit && lead.rank === top.rank + 1 : lead.rank === 1;
  }
  if (id[0] === "t") {
    if (!top) return lead.rank === 13;
    return top.faceUp && isRed(top.suit) !== isRed(lead.suit) && lead.rank === top.rank - 1;
  }
  return false;
}

export function move(s: SolitaireState, from: PileId, index: number, to: PileId): SolitaireState | null {
  if (from === to || !canPick(s, from, index)) return null;
  const source = getPile(s, from);
  const cards = source.slice(index);
  if (!canDrop(s, cards, to)) return null;

  const rest = source.slice(0, index);
  if (from[0] === "t" && rest.length) rest[rest.length - 1] = flip(rest[rest.length - 1]);

  let next = withPile(s, from, rest);
  next = withPile(next, to, [...getPile(next, to), ...cards]);
  return { ...next, moves: s.moves + 1, playedAt: s.recycles ?? 0 };
}

/** Turn cards from the stock, or flip the waste back over when the stock is empty. */
export function draw(s: SolitaireState): SolitaireState | null {
  if (s.stock.length === 0) {
    if (s.waste.length === 0) return null;
    return {
      ...s,
      stock: s.waste.map((c) => flip(c, false)).reverse(),
      waste: [],
      moves: s.moves + 1,
      recycles: (s.recycles ?? 0) + 1,
    };
  }
  const n = Math.min(s.drawCount, s.stock.length);
  const drawn = s.stock.slice(-n).reverse().map((c) => flip(c));
  return { ...s, stock: s.stock.slice(0, -n), waste: [...s.waste, ...drawn], moves: s.moves + 1 };
}

/** Where a click on a card sends it: foundation first, then a tableau column. */
export function autoTarget(s: SolitaireState, from: PileId, index: number): PileId | null {
  if (!canPick(s, from, index)) return null;
  const cards = getPile(s, from).slice(index);
  if (from[0] !== "f") {
    const f = FOUNDATIONS.find((id) => canDrop(s, cards, id));
    if (f) return f;
  }
  const others = TABLEAU.filter((id) => id !== from);
  return (
    others.find((id) => getPile(s, id).length > 0 && canDrop(s, cards, id)) ??
    // Moving a king that already heads its column to another empty one does nothing useful.
    (index === 0 && from[0] === "t" ? null : others.find((id) => canDrop(s, cards, id))) ??
    null
  );
}

export const isWon = (s: SolitaireState) => s.foundations.every((f) => f.length === 13);

/** Everything is face up and dealt, so the rest plays itself. */
export const canAutoFinish = (s: SolitaireState) =>
  !isWon(s) && s.stock.length === 0 && s.waste.length === 0 && s.tableau.every((p) => p.every((c) => c.faceUp));

/** Moves one card to a foundation, lowest rank first. */
export function autoFinishStep(s: SolitaireState): SolitaireState | null {
  const sources = ["waste", ...TABLEAU]
    .map((id) => ({ id, pile: getPile(s, id) }))
    .filter(({ pile }) => pile.length > 0)
    .sort((a, b) => a.pile[a.pile.length - 1].rank - b.pile[b.pile.length - 1].rank);
  for (const { id, pile } of sources) {
    const to = FOUNDATIONS.find((f) => canDrop(s, [pile[pile.length - 1]], f));
    if (to) return move(s, id, pile.length - 1, to);
  }
  return null;
}

/** How many times the stock has been turned over since a card was last moved. */
export const idlePasses = (s: SolitaireState) => (s.recycles ?? 0) - (s.playedAt ?? 0);

const ids = (cards: Card[]) => cards.map((c) => (c.faceUp ? c.id : `-${c.id}`)).join(",");
const key = (s: SolitaireState) =>
  [ids(s.stock), ids(s.waste), ...s.foundations.map(ids), ...s.tableau.map(ids)].join("|");
const homeCount = (s: SolitaireState) => s.foundations.reduce((n, f) => n + f.length, 0);
const hiddenCount = (s: SolitaireState) => s.tableau.reduce((n, p) => n + p.filter((c) => !c.faceUp).length, 0);

/** Every state one move or draw away. */
function nextStates(s: SolitaireState): SolitaireState[] {
  const out: SolitaireState[] = [];
  const drawn = draw(s);
  if (drawn) out.push(drawn);
  for (const from of ["waste", ...FOUNDATIONS, ...TABLEAU]) {
    const pile = getPile(s, from);
    for (let index = 0; index < pile.length; index++) {
      if (!canPick(s, from, index)) continue;
      for (const to of from[0] === "f" ? TABLEAU : [...FOUNDATIONS, ...TABLEAU]) {
        const next = move(s, from, index, to);
        if (next) out.push(next);
      }
    }
  }
  return out;
}

/** More cards home, fewer face down, or fewer in the stock and waste: winning needs all three. */
export function canProgress(start: SolitaireState): boolean {
  const home = homeCount(start);
  const hidden = hiddenCount(start);
  const deck = start.stock.length + start.waste.length;
  return searchProgress(start, {
    next: (s) => nextStates(s).map((state) => ({ move: null, state })),
    key,
    better: (s) => homeCount(s) > home || hiddenCount(s) < hidden || s.stock.length + s.waste.length < deck,
  });
}

/** Times through the deck with nothing played before "no moves left" may show. */
export const PASSES_BEFORE_STUCK = 2;

/** The player has been through the deck twice since their last move, and nothing can help. */
export const isStuck = (s: SolitaireState) => !isWon(s) && idlePasses(s) >= PASSES_BEFORE_STUCK && !canProgress(s);

/**
 * One move worth making, at random: a card up to its foundation, the waste card into play,
 * or a run that turns a card over or empties its column. Shuffles that change nothing, like
 * a King from one empty column to another, aren't offered. With none, the deck.
 */
export function hint(s: SolitaireState): Hint | null {
  const hints: Hint[] = [];
  for (const from of ["waste", ...TABLEAU]) {
    const pile = getPile(s, from);
    for (let index = 0; index < pile.length; index++) {
      if (!canPick(s, from, index)) continue;
      const cards = pile.slice(index);
      const frees = from === "waste" || index === 0 || !pile[index - 1].faceUp;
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
        const worth = to[0] === "f" || (frees && !(from[0] === "t" && index === 0 && onto.length === 0));
        if (worth) hints.push(moveHint(cards, onto, to));
      }
    }
  }
  return pickHint(hints) ?? (s.stock.length || s.waste.length ? DRAW : null);
}
