import { describe, expect, it } from "vitest";
import type { Card } from "@/cards";
import { SPOTS, deal, draw, hasMoves, isFree, isWon, partners, remove, rowOf } from "./logic";
import type { PyramidState } from "./logic";

const c = (rank: number, suit: Card["suit"] = "S"): Card => ({ id: `${suit}${rank}`, suit, rank: rank as Card["rank"], faceUp: true });

/** A pyramid with only the given spots filled. */
const only = (cards: Record<number, Card>): (Card | null)[] =>
  Array.from({ length: SPOTS }, (_, k) => cards[k] ?? null);

describe("pyramid", () => {
  it("deals 28 face-up cards in 7 rows and 24 to the stock", () => {
    const s = deal(5, 3);
    expect(s.pyramid.every((x) => x?.faceUp)).toBe(true);
    expect(s.stock).toHaveLength(24);
    expect(s.stock.every((x) => !x.faceUp)).toBe(true);
    expect(rowOf(0)).toEqual({ row: 0, pos: 0 });
    expect(rowOf(27)).toEqual({ row: 6, pos: 6 });
  });

  it("only frees a card once both cards on it are gone", () => {
    const s = deal(5, 3);
    expect(isFree(s, 21)).toBe(true);
    expect(isFree(s, 15)).toBe(false);
    const opened = { ...s, pyramid: s.pyramid.map((x, k) => (k === 21 || k === 22 ? null : x)) };
    expect(isFree(opened, 15)).toBe(true);
  });

  it("pairs cards that add up to 13 and removes Kings alone", () => {
    const s: PyramidState = { ...deal(5, 3), pyramid: only({ 21: c(6), 22: c(7, "H"), 23: c(13), 24: c(5) }) };
    expect(remove(s, "p21", "p24")).toBeNull();
    const paired = remove(s, "p21", "p22")!;
    expect(paired.discard).toHaveLength(2);
    expect(remove(paired, "p23")!.pyramid.every((x) => !x || x.rank === 5)).toBe(true);
    expect(remove(s, "p24")).toBeNull();
  });

  it("pairs the waste card with a pyramid card", () => {
    const s: PyramidState = { ...deal(5, 3), pyramid: only({ 27: c(4) }), waste: [c(2, "H"), c(9, "H")] };
    expect(partners(s, "p27")).toEqual(["waste"]);
    const next = remove(s, "waste", "p27")!;
    expect(next.waste).toEqual([c(2, "H")]);
    expect(isWon(next)).toBe(true);
  });

  it("turns the waste back over only as many times as allowed", () => {
    let s: PyramidState = { ...deal(5, 1), stock: [{ ...c(2), faceUp: false }], waste: [] };
    s = draw(s)!;
    expect(s.waste[0].faceUp).toBe(true);
    expect(draw(s)).toBeNull();
    const twice = draw({ ...s, passes: 3 })!;
    expect(twice.stock).toHaveLength(1);
    expect(twice.pass).toBe(2);
    expect(draw({ ...s, passes: 0, pass: 99 })).not.toBeNull();
  });

  it("knows when no moves are left", () => {
    const s: PyramidState = { ...deal(5, 1), pyramid: only({ 27: c(4) }), stock: [], waste: [c(2)] };
    expect(hasMoves(s)).toBe(false);
    expect(hasMoves({ ...s, waste: [c(9)] })).toBe(true);
  });

  it("with unlimited passes, gives up after two passes with nothing to remove", () => {
    const stuck: PyramidState = { ...deal(5, 0), pyramid: only({ 27: c(4) }), stock: [c(2), c(5)], waste: [] };
    expect(hasMoves(stuck)).toBe(true);
    expect(hasMoves({ ...stuck, pass: 2 })).toBe(true);
    expect(hasMoves({ ...stuck, pass: 3 })).toBe(false);
    // Counted from the pass of the last removal.
    expect(hasMoves({ ...stuck, pass: 3, playedOn: 2 })).toBe(true);
    // A 9 in the stock pairs with the 4, so it isn't stuck however long it takes.
    expect(hasMoves({ ...stuck, pass: 9, waste: [c(9)] })).toBe(true);
    expect(remove({ ...stuck, pass: 4, pyramid: only({ 27: c(13) }) }, "p27")?.playedOn).toBe(4);
  });
});
