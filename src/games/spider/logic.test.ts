import { describe, expect, it } from "vitest";
import type { Card } from "@/cards";
import { canDealStock, canPick, deal, dealStock, isStuck, move } from "./logic";
import type { SpiderState } from "./logic";

const run = (suit: Card["suit"], from: number, to: number): Card[] =>
  Array.from({ length: from - to + 1 }, (_, i) => ({ id: `${suit}${from - i}`, suit, rank: (from - i) as Card["rank"], faceUp: true }));

describe("spider", () => {
  it.each([1, 2, 4] as const)("deals 104 cards with %i suit(s)", (suits) => {
    const s = deal(3, suits);
    expect(s.tableau.map((p) => p.length)).toEqual([6, 6, 6, 6, 5, 5, 5, 5, 5, 5]);
    expect(s.stock).toHaveLength(50);
    expect(new Set([...s.stock, ...s.tableau.flat()].map((c) => c.id)).size).toBe(104);
    expect(new Set([...s.stock, ...s.tableau.flat()].map((c) => c.suit)).size).toBe(suits);
  });

  it("only picks up same-suit descending runs", () => {
    const s = { ...deal(1, 2), tableau: [[...run("S", 9, 7), ...run("H", 6, 5)], ...Array(9).fill([])] };
    expect(canPick(s, "t0", 3)).toBe(true);
    expect(canPick(s, "t0", 2)).toBe(false);
  });

  it("clears a finished King-to-Ace run", () => {
    const hidden: Card = { id: "x", suit: "H", rank: 4, faceUp: false };
    const s = { ...deal(1, 1), tableau: [[hidden, ...run("S", 13, 2)], run("S", 1, 1), ...Array(8).fill([])] };
    const next = move(s, "t1", 0, "t0")!;
    expect(next.completed).toEqual(["S"]);
    expect(next.tableau[0]).toEqual([{ ...hidden, faceUp: true }]);
  });

  it("won't deal while a column is empty", () => {
    const s = deal(1, 1);
    expect(canDealStock(s)).toBe(true);
    expect(dealStock(s)!.stock).toHaveLength(40);
    expect(canDealStock({ ...s, tableau: [[], ...s.tableau.slice(1)] })).toBe(false);
  });

  it("knows when nothing could turn a card up, finish a run or deal", () => {
    const hidden: Card = { id: "S2x", suit: "S", rank: 2, faceUp: false };
    const king = (i: number): Card => ({ id: `K${i}`, suit: "S", rank: 13, faceUp: true });
    const s: SpiderState = { ...deal(3, 1), stock: [], completed: [], tableau: Array.from({ length: 10 }, (_, i) => [{ ...hidden, id: `h${i}` }, king(i)]) };
    expect(isStuck(s)).toBe(true);
    // A Queen can go on a King and turn the card under it up.
    const queen: Card = { id: "Q", suit: "S", rank: 12, faceUp: true };
    expect(isStuck({ ...s, tableau: [[{ ...hidden, id: "h0" }, queen], ...s.tableau.slice(1)] })).toBe(false);
    // A row left to deal is always something to do.
    expect(isStuck({ ...s, stock: deal(3, 1).stock })).toBe(false);
    expect(isStuck(deal(3, 2))).toBe(false);
  });
});
