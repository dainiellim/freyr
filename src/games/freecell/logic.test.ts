import { describe, expect, it } from "vitest";
import type { Card } from "@/cards";
import { canDrop, autoTarget, cellIds, deal, isStuck, maxRun, move, settle } from "./logic";

const c = (rank: number, suit: Card["suit"]): Card => ({ id: `${suit}${rank}`, suit, rank: rank as Card["rank"], faceUp: true });

describe("freecell", () => {
  it("deals all 52 face up into 8 columns", () => {
    const s = deal(5);
    expect(s.tableau.map((p) => p.length)).toEqual([7, 7, 7, 7, 6, 6, 6, 6]);
    expect(s.tableau.flat().every((x) => x.faceUp)).toBe(true);
  });

  it("limits run length by free cells and empty columns", () => {
    const s = { ...deal(5), cells: [c(1, "S"), null, null, null], tableau: [[c(9, "S")], [], [], [], [], [], [], [c(2, "S")]] };
    // 3 free cells, 6 empty columns (one is the target): (3+1) * 2^5
    expect(maxRun(s, "t1")).toBe(128);
    expect(maxRun(s, "t0")).toBe(256);
  });

  it("moves a card into a free cell, then onto a column", () => {
    const s = { ...deal(5), tableau: [[c(8, "H")], [c(9, "S")], [], [], [], [], [], []] };
    expect(canDrop(s, [c(8, "H")], "t1")).toBe(true);
    const inCell = move(s, "t0", 0, "c2")!;
    expect(inCell.cells[2]).toEqual(c(8, "H"));
    expect(move(inCell, "c2", 0, "t1")!.tableau[1]).toHaveLength(2);
  });

  it("sends safe cards home without counting moves", () => {
    const s = { ...deal(5), moves: 3, tableau: [[c(2, "S"), c(1, "S")], [], [], [], [], [], [], []] };
    const next = settle(s);
    expect(next.foundations.flat()).toHaveLength(2);
    expect(next.moves).toBe(3);
  });

  it("knows when no card can ever go home again", () => {
    // Every cell full and eight black cards that build on nothing: no move at all.
    const blacks = [5, 7, 9, 11].flatMap((r) => [c(r, "S"), c(r, "C")]);
    const s = { ...deal(5), cells: [c(13, "H"), c(13, "D"), c(12, "H"), c(12, "D")], foundations: [[], [], [], []], tableau: blacks.map((x) => [x]) };
    expect(isStuck(s)).toBe(true);
    // An ace on top can go home.
    expect(isStuck({ ...s, tableau: [[c(1, "S")], ...blacks.slice(1).map((x) => [x])] })).toBe(false);
    // Shuffling through a free cell reaches the ace under the 5♠.
    expect(isStuck({ ...s, cells: [null, c(13, "D"), c(12, "H"), c(12, "D")], tableau: [[c(1, "S"), c(5, "S")], ...blacks.slice(1).map((x) => [x])] })).toBe(false);
    expect(isStuck(deal(5))).toBe(false);
  });

  it("a click sends a card home, then onto a column, then into a free cell", () => {
    const s = { ...deal(5), cells: [c(1, "H"), null, null, null], foundations: [[], [], [], []], tableau: [[c(8, "S")], [c(7, "H")], [c(1, "S")], [], [], [], [], []] };
    expect(autoTarget(s, "t2", 0)).toBe("f0");
    expect(autoTarget(s, "c0", 0)).toBe("f0");
    expect(autoTarget(s, "t1", 0)).toBe("t0");
    // Alone in its column with nothing to go on: a free cell.
    expect(autoTarget(s, "t0", 0)).toBe("c1");
  });

  it("deals 1, 2 or 3 free cells for the harder variants", () => {
    expect(deal(5).cells).toHaveLength(4);
    for (const n of [1, 2, 3] as const) {
      const s = deal(5, n);
      expect(s.cells).toHaveLength(n);
      expect(cellIds(s)).toEqual(Array.from({ length: n }, (_, i) => `c${i}`));
      expect(s.tableau.flat()).toHaveLength(52);
    }
  });

  it("never uses a free cell the variant doesn't have", () => {
    const s = { ...deal(5, 2), tableau: [[c(8, "H")], [c(5, "S")], [], [], [], [], [], []].map((p) => p) };
    expect(canDrop(s, [c(8, "H")], "c1")).toBe(true);
    expect(canDrop(s, [c(8, "H")], "c2")).toBe(false);
    expect(move(s, "t0", 0, "c3")).toBeNull();
  });

  it("allows shorter runs with fewer free cells", () => {
    const s = { ...deal(5, 1), tableau: [[c(9, "S")], [c(2, "S")], [c(3, "S")], [c(4, "S")], [c(5, "S")], [c(6, "S")], [c(7, "S")], [c(8, "S")]] };
    // 1 free cell, no empty columns: (1+1) * 2^0
    expect(maxRun(s, "t0")).toBe(2);
  });
});
