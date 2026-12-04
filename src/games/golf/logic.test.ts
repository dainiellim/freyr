import { describe, expect, it } from "vitest";
import type { Card } from "@/cards";
import { cardsLeft, deal, draw, hasMoves, isWon, play } from "./logic";
import type { GolfState } from "./logic";

const c = (rank: number, suit: Card["suit"] = "S"): Card => ({ id: `${suit}${rank}`, suit, rank: rank as Card["rank"], faceUp: true });

/** Seven columns, with only the given ones filled. */
const columns = (cards: Record<number, Card[]>): Card[][] => Array.from({ length: 7 }, (_, i) => cards[i] ?? []);

describe("golf", () => {
  it("deals seven face-up columns of five, 16 to the stock and 1 to the waste", () => {
    const s = deal(5, false);
    expect(s.tableau).toHaveLength(7);
    expect(s.tableau.every((pile) => pile.length === 5 && pile.every((x) => x.faceUp))).toBe(true);
    expect(s.stock).toHaveLength(16);
    expect(s.stock.every((x) => !x.faceUp)).toBe(true);
    expect(s.waste).toHaveLength(1);
    expect(s.waste[0].faceUp).toBe(true);
    const ids = new Set([...s.tableau.flat(), ...s.stock, ...s.waste].map((x) => x.id));
    expect(ids.size).toBe(52);
  });

  it("deals the same cards for the same deal number", () => {
    expect(deal(77, false)).toEqual(deal(77, false));
    expect(deal(77, false).tableau).not.toEqual(deal(78, false).tableau);
  });

  it("plays only the bottom card of a column, one rank higher or lower", () => {
    const s: GolfState = { ...deal(5, false), tableau: columns({ 0: [c(8), c(6)], 1: [c(9)] }), waste: [c(7, "H")] };
    expect(play(s, "t1")).toBeNull();
    const one = play(s, "t0")!;
    expect(one.waste.at(-1)).toEqual(c(6));
    expect(one.tableau[0]).toEqual([c(8)]);
    expect(one.moves).toBe(1);
    // The 8 is now at the bottom, but it's two from the 6.
    expect(play(one, "t0")).toBeNull();
    expect(play(one, "stock")).toBeNull();
  });

  it("wraps King to Ace only when asked", () => {
    const s: GolfState = { ...deal(5, false), tableau: columns({ 3: [c(1)] }), waste: [c(13, "H")] };
    expect(play(s, "t3")).toBeNull();
    const won = play({ ...s, wrap: true }, "t3")!;
    expect(isWon(won)).toBe(true);
    expect(cardsLeft(won)).toBe(0);
  });

  it("goes through the stock once, then runs out of moves", () => {
    const s: GolfState = { ...deal(5, false), tableau: columns({ 0: [c(5)] }), stock: [{ ...c(9), faceUp: false }], waste: [c(2)] };
    const drawn = draw(s)!;
    expect(drawn.waste.at(-1)!.faceUp).toBe(true);
    expect(draw(drawn)).toBeNull();
    expect(hasMoves(drawn)).toBe(false);
    expect(cardsLeft(drawn)).toBe(1);
  });
});
