import { describe, expect, it } from "vitest";
import { YOU, bid, chooseBid, computerMove, deal, estimate, isOver, isWon, legal, nextHand, scoreTeam } from "./logic";
import type { SpadesState } from "./logic";

function playOut(s: SpadesState) {
  let steps = 0;
  while (!isOver(s)) {
    s = (s.phase === "done" ? nextHand(s) : computerMove(s))!;
    expect(s).not.toBeNull();
    if (++steps > 20_000) throw new Error("match never ends");
  }
  return s;
}

describe("spades", () => {
  it("bids round the table from the dealer's left, then that player leads", () => {
    let s = deal(1234);
    const first = (s.dealer + 1) % 4;
    expect(s.bidder).toBe(first);
    for (let i = 0; i < 4; i++) s = bid(s, 3)!;
    expect(s.phase).toBe("play");
    expect(s.round.turn).toBe(first);
    expect(bid(s, 3)).toBeNull();
  });

  it("won't let spades be led until one has been played", () => {
    let s = deal(42);
    while (s.phase === "bid") s = computerMove(s)!;
    const hand = s.round.hands[s.round.turn];
    if (hand.some((c) => c.suit !== "S")) expect(legal(s).every((c) => c.suit !== "S")).toBe(true);
  });

  it("scores 10 a trick bid, 1 a bag, and minus the bid when set", () => {
    // You bid 4, partner 3; you take 5 and partner 3: 70 + 1 bag.
    expect(scoreTeam(0, [4, 2, 3, 2], [5, 2, 3, 3], 0)).toMatchObject({ bid: 7, tricks: 8, points: 71, bags: 1, penalties: 0 });
    expect(scoreTeam(0, [4, 2, 3, 2], [3, 4, 3, 3], 0)).toMatchObject({ points: -70, bags: 0 });
  });

  it("takes 100 off for every ten bags", () => {
    expect(scoreTeam(1, [4, 2, 3, 2], [3, 5, 3, 2], 8)).toMatchObject({ bid: 4, tricks: 7, bags: 3, penalties: 1, points: 43 - 100 });
  });

  it("scores Nil as 100 made or lost, and a Nil bidder's tricks only as bags", () => {
    expect(scoreTeam(0, [0, 3, 4, 3], [0, 4, 5, 4], 0)).toMatchObject({ points: 100 + 41, nils: [{ seat: 0, made: true }] });
    // Partner bid 4 but took 3; the Nil bidder's 2 tricks don't make it up.
    expect(scoreTeam(0, [0, 3, 4, 3], [2, 4, 3, 4], 0)).toMatchObject({ points: -100 - 40 + 2, bags: 2 });
  });

  it("bids about what a hand is worth, and Nil with nothing", () => {
    let s = deal(77);
    const strong = estimate(s.round.hands[s.bidder]);
    const b = chooseBid(s);
    expect(b === 0 || Math.abs(b - Math.max(1, Math.round(strong))) <= 13).toBe(true);
    // Bids never add up past 13.
    for (let i = 0; i < 4; i++) s = computerMove(s)!;
    expect(s.bids.reduce<number>((a, x) => a + (x ?? 0), 0)).toBeLessThanOrEqual(13);
  });

  it("plays whole matches to the target, with the dealer moving round", () => {
    for (const seed of [1, 2, 3, 1234, 99999]) {
      for (const target of [250, 500] as const) {
        const s = playOut(deal(seed, target));
        expect(Math.max(...s.scores)).toBeGreaterThanOrEqual(target);
        expect(s.scores[0]).not.toBe(s.scores[1]);
        expect(isWon(s)).toBe(s.scores[0] > s.scores[1]);
        expect(s.history.every(([a, b]) => a.tricks + b.tricks === 13)).toBe(true);
        expect(s.dealer).toBe((deal(seed, target).dealer + s.hand) % 4);
        expect(s.bags.every((b) => b >= 0 && b < 10)).toBe(true);
      }
    }
  });

  it("your bid waits for you", () => {
    let s = deal(3);
    while (s.phase === "bid" && s.bidder !== YOU) s = computerMove(s)!;
    expect(s.bidder).toBe(YOU);
    expect(bid(s, 14)).toBeNull();
    expect(bid(s, 0)!.bids[YOU]).toBe(0);
  });
});
