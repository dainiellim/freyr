import { describe, expect, it } from "vitest";
import { KINDS } from "./tiles";
import { SPOTS, canMatch, deal, hasMoves, hint, isFree, isWon, openPairs, remove, reshuffle, tilesLeft, winningOrder } from "./logic";
import type { SolitaireState } from "./logic";

const at = (x: number, y: number, z: number) => SPOTS.findIndex((s) => s.x === x && s.y === y && s.z === z);
/** A board with only these spots filled. */
const only = (...spots: number[]): SolitaireState => {
  const full = deal(1).tiles;
  return { seed: 1, moves: 0, tiles: full.map((t, k) => (spots.includes(k) ? t : null)) };
};

describe("the layout", () => {
  it("has a place for every tile, with no two in the same spot", () => {
    expect(SPOTS).toHaveLength(136);
    expect(new Set(SPOTS.map((s) => `${s.x},${s.y},${s.z}`)).size).toBe(136);
  });

  it("rests every upper tile on tiles below it", () => {
    for (const s of SPOTS.filter((s) => s.z > 0)) {
      const under = SPOTS.filter((o) => o.z === s.z - 1 && Math.abs(o.x - s.x) < 2 && Math.abs(o.y - s.y) < 2);
      expect(under.length).toBeGreaterThan(0);
    }
  });

  it("is symmetrical", () => {
    for (const s of SPOTS) expect(at(26 - s.x, s.y, s.z), `${s.x},${s.y},${s.z}`).toBeGreaterThanOrEqual(0);
  });
});

describe("deal", () => {
  it("uses four of each of the 34 kinds", () => {
    const counts = new Map<string, number>();
    for (const t of deal(7).tiles) counts.set(t!.kind, (counts.get(t!.kind) ?? 0) + 1);
    expect(counts.size).toBe(KINDS.length);
    expect([...counts.values()].every((n) => n === 4)).toBe(true);
  });

  it("gives the same layout for the same deal number, and a new one for another", () => {
    expect(deal(42)).toEqual(deal(42));
    expect(deal(42).tiles).not.toEqual(deal(43).tiles);
  });

  it("can always be won, by taking the pairs in the order it was built", () => {
    for (let seed = 1; seed <= 500; seed++) {
      let s: SolitaireState | null = deal(seed);
      for (const [a, b] of winningOrder(seed)) s = s && remove(s, a, b);
      expect(s && isWon(s), `deal ${seed}`).toBe(true);
    }
  });

  it("always starts with a pair to take", () => {
    for (let seed = 1; seed <= 300; seed++) expect(hasMoves(deal(seed)), `deal ${seed}`).toBe(true);
  });
});

describe("free tiles", () => {
  it("frees a row's ends, but not its middle", () => {
    const row = SPOTS.flatMap((s, k) => (s.z === 0 && s.y === 0 ? [k] : []));
    const s = only(...row);
    expect(row.map((k) => isFree(s.tiles, k))).toEqual(row.map((_, i) => i === 0 || i === row.length - 1));
  });

  it("blocks a tile with one on top of it", () => {
    const top = at(12, 5, 3);
    const under = at(12, 5, 2);
    const s = only(top, under);
    expect(isFree(s.tiles, top)).toBe(true);
    expect(isFree(s.tiles, under)).toBe(false);
  });

  it("blocks a tile under a tile that only half covers it", () => {
    const upper = at(12, 5, 2);
    const lower = at(12, 4, 1);
    const s = only(upper, lower);
    expect(isFree(s.tiles, lower)).toBe(false);
  });

  it("blocks a tile with neighbours on both sides, even half a row away", () => {
    const middle = at(12, 5, 2);
    const s = only(middle, at(10, 5, 2), at(14, 5, 2));
    expect(isFree(s.tiles, middle)).toBe(false);
    expect(isFree(only(middle, at(10, 5, 2)).tiles, middle)).toBe(true);
  });
});

describe("moves", () => {
  it("takes a matching pair of free tiles and counts a move", () => {
    const s = deal(5);
    const [a, b] = openPairs(s)[0];
    const next = remove(s, a, b)!;
    expect(next.tiles[a]).toBeNull();
    expect(next.tiles[b]).toBeNull();
    expect(tilesLeft(next)).toBe(134);
    expect(next.moves).toBe(1);
  });

  it("refuses tiles that don't match, are blocked, or are the same tile", () => {
    const s = deal(5);
    const free = s.tiles.flatMap((_, k) => (isFree(s.tiles, k) ? [k] : []));
    const blocked = s.tiles.findIndex((_, k) => !isFree(s.tiles, k));
    const [a] = openPairs(s)[0];
    const other = free.find((k) => s.tiles[k]!.kind !== s.tiles[a]!.kind)!;
    expect(remove(s, a, other)).toBeNull();
    expect(remove(s, a, a)).toBeNull();
    expect(remove(s, a, blocked)).toBeNull();
    expect(canMatch(s, blocked, a)).toBe(false);
  });

  it("hints at a pair that can really be taken, or nothing", () => {
    const s = deal(5);
    const [a, b] = hint(s)!;
    expect(canMatch(s, a, b)).toBe(true);
    expect(hint(only())).toBeNull();
  });
});

describe("shuffling", () => {
  it("keeps the same tiles and leaves them clearable", () => {
    let s = deal(11);
    for (let i = 0; i < 20; i++) {
      const [a, b] = openPairs(s)[0];
      s = remove(s, a, b)!;
    }
    const mixed = reshuffle(s)!;
    const kinds = (x: SolitaireState) => x.tiles.flatMap((t) => (t ? [t.kind] : [])).sort();
    expect(kinds(mixed)).toEqual(kinds(s));
    expect(mixed.tiles.map(Boolean)).toEqual(s.tiles.map(Boolean));
    expect(mixed.tiles).not.toEqual(s.tiles);
    expect(mixed.moves).toBe(s.moves + 1);
    expect(hasMoves(mixed)).toBe(true);
  });

  it("gives up when the tiles left sit on top of each other", () => {
    // Two matching tiles, one directly on the other: no layout can clear them.
    const full = deal(1).tiles;
    const top = at(12, 5, 3);
    const under = at(12, 5, 2);
    const tile = full[top]!;
    const stacked: SolitaireState = { seed: 1, moves: 0, tiles: full.map((_, k) => (k === top ? tile : k === under ? { ...tile, id: "twin" } : null)) };
    expect(hasMoves(stacked)).toBe(false);
    expect(reshuffle(stacked)).toBeNull();
  });
});
