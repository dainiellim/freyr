import { describe, expect, it } from "vitest";
import type { Card } from "@/cards";
import { SPOTS, columnOf, coveredBy, deal, draw, hasMoves, isWon, play } from "./logic";
import type { TriPeaksState } from "./logic";

const c = (rank: number, suit: Card["suit"] = "S"): Card => ({ id: `${suit}${rank}`, suit, rank: rank as Card["rank"], faceUp: true });

/** Peaks with only the given spots filled. */
const only = (cards: Record<number, Card>): (Card | null)[] =>
  Array.from({ length: SPOTS }, (_, k) => cards[k] ?? null);

describe("tripeaks", () => {
  it("deals 28 cards with only the bottom row face up, 23 to the stock and 1 to the waste", () => {
    const s = deal(5, true);
    expect(s.peaks.filter((x) => x?.faceUp)).toHaveLength(10);
    expect(s.peaks.slice(18).every((x) => x?.faceUp)).toBe(true);
    expect(s.stock).toHaveLength(23);
    expect(s.waste).toHaveLength(1);
  });

  it("rests each card on the two below it", () => {
    expect(coveredBy(0)).toEqual([3, 4]);
    expect(coveredBy(2)).toEqual([7, 8]);
    expect(coveredBy(4)).toEqual([10, 11]);
    expect(coveredBy(5)).toEqual([12, 13]);
    expect(coveredBy(17)).toEqual([26, 27]);
    // Every card sits halfway between the two it rests on.
    for (let k = 0; k < 18; k++) {
      const [a, b] = coveredBy(k);
      expect(columnOf(k)).toBe((columnOf(a) + columnOf(b)) / 2);
    }
  });

  it("plays a card one higher or lower, and turns over what it uncovers", () => {
    const hidden = { ...c(4), faceUp: false };
    const s: TriPeaksState = { ...deal(5, false), peaks: only({ 9: hidden, 18: c(8), 19: c(6) }), waste: [c(7, "H")] };
    expect(play(s, "t9")).toBeNull();
    const one = play(s, "t18")!;
    expect(one.waste.at(-1)).toEqual(c(8));
    expect(one.peaks[9]!.faceUp).toBe(false);
    expect(play(one, "t19")).toBeNull();
    const two = play({ ...one, waste: [c(7, "H")] }, "t19")!;
    expect(two.peaks[9]!.faceUp).toBe(true);
  });

  it("wraps King to Ace only when asked", () => {
    const s: TriPeaksState = { ...deal(5, false), peaks: only({ 27: c(1) }), waste: [c(13, "H")] };
    expect(play(s, "t27")).toBeNull();
    const won = play({ ...s, wrap: true }, "t27")!;
    expect(isWon(won)).toBe(true);
  });

  it("goes through the stock once, then runs out of moves", () => {
    const s: TriPeaksState = { ...deal(5, true), peaks: only({ 27: c(5) }), stock: [{ ...c(9), faceUp: false }], waste: [c(2)] };
    const drawn = draw(s)!;
    expect(drawn.waste.at(-1)!.faceUp).toBe(true);
    expect(draw(drawn)).toBeNull();
    expect(hasMoves(drawn)).toBe(false);
  });
});
