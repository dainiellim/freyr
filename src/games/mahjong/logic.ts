import { mulberry32 } from "@/cards";
import { KINDS } from "./tiles";

/**
 * Mahjong Solitaire: clear 136 stacked tiles by removing matching pairs. A tile can be taken
 * when nothing rests on it and its left or right side is clear.
 *
 * Every deal can be won. Tiles are placed by playing the game backwards: two free spots at a
 * time get a matching pair, so that order of removal always works.
 */

export interface Tile {
  id: string;
  kind: string;
}

/** A place on the board. x and y are in half tiles, so a layer can sit between the rows below it. */
export interface Spot {
  x: number;
  y: number;
  z: number;
}

export interface SolitaireState {
  seed: number;
  /** One entry per spot, null once the tile has gone. */
  tiles: (Tile | null)[];
  moves: number;
}

/** The board is this many tiles wide and tall. */
export const COLUMNS = 14;
export const ROWS = 7;
export const LAYERS = 4;

/** The "Lantern" layout, bottom layer first: each row's tile count, centred, from a starting height. */
const LANTERN = [
  { top: 0, rows: [8, 12, 14, 14, 14, 12, 8] },
  { top: 2, rows: [6, 10, 10, 10, 6] },
  { top: 5, rows: [4, 4] },
  { top: 5, rows: [2, 2] },
];

export const SPOTS: Spot[] = LANTERN.flatMap(({ top, rows }, z) =>
  rows.flatMap((count, r) =>
    Array.from({ length: count }, (_, i) => ({ x: COLUMNS - count + i * 2, y: top + r * 2, z })),
  ),
);

const overlapsY = (a: Spot, b: Spot) => Math.abs(a.y - b.y) < 2;
const spotsWhere = (test: (other: Spot, spot: Spot) => boolean) =>
  SPOTS.map((spot) => SPOTS.flatMap((other, k) => (test(other, spot) ? [k] : [])));

const ABOVE = spotsWhere((o, s) => o.z === s.z + 1 && Math.abs(o.x - s.x) < 2 && overlapsY(o, s));
const LEFT = spotsWhere((o, s) => o.z === s.z && o.x === s.x - 2 && overlapsY(o, s));
const RIGHT = spotsWhere((o, s) => o.z === s.z && o.x === s.x + 2 && overlapsY(o, s));

/** True when a spot's tile could be taken, given which spots are still filled. */
function clear(filled: (k: number) => boolean, k: number): boolean {
  if (ABOVE[k].some(filled)) return false;
  return !LEFT[k].some(filled) || !RIGHT[k].some(filled);
}

export const isFree = (tiles: SolitaireState["tiles"], k: number) => !!tiles[k] && clear((j) => !!tiles[j], k);

function shuffled<T>(items: T[], rng: () => number): T[] {
  const out = items.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** Plays the given spots backwards, pair by pair. Returns the order, or null if it ran out of free pairs. */
function removalOrder(spots: number[], rng: () => number): [number, number][] | null {
  const filled = new Set(spots);
  const order: [number, number][] = [];
  while (filled.size) {
    const free = [...filled].filter((k) => clear((j) => filled.has(j), k));
    if (free.length < 2) return null;
    const [a, b] = shuffled(free, rng);
    filled.delete(a);
    filled.delete(b);
    order.push([a, b]);
  }
  return order;
}

/** Puts matching pairs on the spots so that they can all be cleared, or returns null if the spots can't be. */
function arrange(spots: number[], pairs: [Tile, Tile][], rng: () => number) {
  for (let attempt = 0; attempt < 400; attempt++) {
    const order = removalOrder(spots, rng);
    if (!order) continue;
    const dealt = shuffled(pairs, rng);
    const tiles: SolitaireState["tiles"] = SPOTS.map(() => null);
    order.forEach(([a, b], i) => {
      [tiles[a], tiles[b]] = dealt[i];
    });
    return { tiles, order };
  }
  return null;
}

function arrangeDeal(seed: number) {
  const pairs = KINDS.flatMap((kind) =>
    [0, 2].map((n): [Tile, Tile] => [
      { id: `${kind}-${n}`, kind },
      { id: `${kind}-${n + 1}`, kind },
    ]),
  );
  // Four hundred tries is far more than a full board ever needs.
  const arranged = arrange(SPOTS.map((_, k) => k), pairs, mulberry32(seed));
  if (!arranged) throw new Error(`No layout found for deal ${seed}`);
  return arranged;
}

export function deal(seed: number): SolitaireState {
  return { seed, tiles: arrangeDeal(seed).tiles, moves: 0 };
}

/** The order of removal a deal was built from, which proves it can be won. */
export const winningOrder = (seed: number) => arrangeDeal(seed).order;

export const tilesLeft = (s: SolitaireState) => s.tiles.filter(Boolean).length;
export const isWon = (s: SolitaireState) => tilesLeft(s) === 0;

/** Two different free tiles of the same kind. */
export function canMatch(s: SolitaireState, a: number, b: number): boolean {
  return a !== b && isFree(s.tiles, a) && isFree(s.tiles, b) && s.tiles[a]!.kind === s.tiles[b]!.kind;
}

export function remove(s: SolitaireState, a: number, b: number): SolitaireState | null {
  if (!canMatch(s, a, b)) return null;
  return { ...s, tiles: s.tiles.map((t, k) => (k === a || k === b ? null : t)), moves: s.moves + 1 };
}

/** Every pair that could be taken right now. */
export function openPairs(s: SolitaireState): [number, number][] {
  const free = s.tiles.flatMap((_, k) => (isFree(s.tiles, k) ? [k] : []));
  return free.flatMap((a, i) => free.slice(i + 1).flatMap((b): [number, number][] => (s.tiles[a]!.kind === s.tiles[b]!.kind ? [[a, b]] : [])));
}

export const hasMoves = (s: SolitaireState) => openPairs(s).length > 0;

/**
 * A pair to suggest: one of a kind with all four tiles free if there is one, then whichever leaves
 * the most pairs open. In simulated games this won far more than picking at random, though it
 * can't see far enough ahead to promise a win.
 */
export function hint(s: SolitaireState): [number, number] | null {
  const pairs = openPairs(s);
  if (!pairs.length) return null;
  const free = s.tiles.filter((_, k) => isFree(s.tiles, k));
  const score = ([a, b]: [number, number]) => {
    const kind = s.tiles[a]!.kind;
    const allFour = free.filter((t) => t!.kind === kind).length === 4;
    return (allFour ? 100 : 0) + openPairs(remove(s, a, b)!).length;
  };
  return pairs.reduce((best, pair) => (score(pair) > score(best) ? pair : best));
}

/**
 * Mixes the tiles left into a layout that can be cleared. Returns null when no layout can be,
 * which happens when the tiles left sit on top of each other.
 */
export function reshuffle(s: SolitaireState): SolitaireState | null {
  const spots = s.tiles.flatMap((t, k) => (t ? [k] : []));
  const byKind = new Map<string, Tile[]>();
  for (const k of spots) byKind.set(s.tiles[k]!.kind, [...(byKind.get(s.tiles[k]!.kind) ?? []), s.tiles[k]!]);
  const pairs = [...byKind.values()].flatMap((tiles) =>
    tiles.flatMap((tile, i): [Tile, Tile][] => (i % 2 ? [] : [[tile, tiles[i + 1]]])),
  );
  const arranged = arrange(spots, pairs, mulberry32(s.seed * 31 + s.moves + spots.length));
  return arranged && { ...s, tiles: arranged.tiles, moves: s.moves + 1 };
}
