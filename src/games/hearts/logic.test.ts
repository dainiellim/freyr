import { describe, expect, it } from "vitest";
import type { Card, Rank, Suit } from "@/cards";
import { QUEEN_OF_SPADES, TWO_OF_CLUBS, YOU, choosePass, computerMove, deal, isOver, isWon, legal, nextHand, pass, passTo, passWay, play, points } from "./logic";
import type { HeartsState } from "./logic";

const card = (suit: Suit, rank: Rank): Card => ({ id: `${suit}${rank}-0`, suit, rank, faceUp: true });

/** Plays a whole match with every seat, you included, played by the computer. */
function playOut(s: HeartsState) {
  let steps = 0;
  while (!isOver(s)) {
    if (s.phase === "pass") s = pass(s, choosePass(s.round.hands[YOU]))!;
    else if (s.phase === "done") s = nextHand(s)!;
    else s = computerMove(s)!;
    expect(s).not.toBeNull();
    if (++steps > 10_000) throw new Error("match never ends");
  }
  return s;
}

describe("hearts", () => {
  it("passes left, right, across, then holds", () => {
    expect([0, 1, 2, 3, 4].map(passWay)).toEqual(["left", "right", "across", "hold", "left"]);
    expect(passTo(0, "left")).toBe(1);
    expect(passTo(0, "right")).toBe(3);
    expect(passTo(0, "across")).toBe(2);
  });

  it("swaps three cards each way, then the 2 of clubs leads", () => {
    const s = deal(1234);
    expect(s.phase).toBe("pass");
    const mine = s.round.hands[YOU].slice(0, 3);
    const next = pass(s, mine)!;
    expect(next.round.hands.every((h) => h.length === 13)).toBe(true);
    expect(next.round.hands[1].map((c) => c.id)).toEqual(expect.arrayContaining(mine.map((c) => c.id)));
    expect(next.received).toHaveLength(3);
    expect(next.round.hands[next.round.turn].some((c) => c.id === TWO_OF_CLUBS)).toBe(true);
    expect(legal(next).map((c) => c.id)).toEqual([TWO_OF_CLUBS]);
    expect(pass(s, mine.slice(0, 2))).toBeNull();
  });

  it("won't let hearts be led until one has been played", () => {
    let s = pass(deal(7), deal(7).round.hands[YOU].slice(0, 3))!;
    // Play the first trick out, then check the next lead.
    for (let i = 0; i < 4; i++) s = computerMove(s)!;
    const leads = legal(s);
    const hand = s.round.hands[s.round.turn];
    if (hand.some((c) => c.suit !== "H")) expect(leads.every((c) => c.suit !== "H")).toBe(true);
  });

  it("keeps points off the first trick", () => {
    const hands = [[card("C", 2), card("H", 5)], [card("H", 9), card("S", 12), card("D", 4)], [card("C", 9)], [card("C", 1)]];
    const s: HeartsState = { ...deal(1), phase: "play", round: { ...deal(1).round, hands, trick: [{ seat: 0, card: card("C", 2) }], played: [card("C", 2)], turn: 1 } };
    expect(legal(s).map((c) => c.id)).toEqual(["D4-0"]);
  });

  it("scores hearts at 1 and the Queen of Spades at 13", () => {
    expect(points([card("H", 2), card("H", 1), card("S", 12), card("S", 13)])).toBe(15);
  });

  it("gives everyone else 26 when one player takes every point", () => {
    // Every seat's computer play is deterministic, so search deals for a moon.
    for (let seed = 1; seed < 400; seed++) {
      let s = deal(seed);
      s = pass(s, choosePass(s.round.hands[YOU]))!;
      while (s.phase === "play") s = computerMove(s)!;
      const result = s.history[0];
      expect(result.points.reduce((a, b) => a + b, 0) % 26).toBe(0);
      if (result.moon !== null) {
        expect(result.points.filter((p) => p === 26)).toHaveLength(3);
        expect(result.points[result.moon]).toBe(0);
        return;
      }
    }
    throw new Error("no deal shot the moon");
  });

  it("plays whole matches to the target, lowest score winning", () => {
    for (const seed of [1, 2, 3, 1234, 99999]) {
      for (const target of [50, 100] as const) {
        const s = playOut(deal(seed, target));
        expect(Math.max(...s.scores)).toBeGreaterThanOrEqual(target);
        expect(s.history.every((h) => h.points.reduce((a, b) => a + b, 0) === (h.moon === null ? 26 : 78))).toBe(true);
        expect(isWon(s)).toBe(s.scores[YOU] === Math.min(...s.scores));
      }
    }
  });

  it("computers throw the Queen of Spades when they can't follow", () => {
    let found = false;
    for (let seed = 1; seed < 60 && !found; seed++) {
      let s = deal(seed);
      s = pass(s, choosePass(s.round.hands[YOU]))!;
      while (s.phase === "play") {
        const seat = s.round.turn;
        const led = s.round.trick[0]?.card.suit;
        const queen = s.round.hands[seat].find((c) => c.id === QUEEN_OF_SPADES);
        const void_ = led && led !== "S" && !s.round.hands[seat].some((c) => c.suit === led);
        const firstTrick = s.round.played.length < 4;
        const next = computerMove(s)!;
        if (queen && void_ && !firstTrick) {
          expect(next.round.played.at(-1)?.id).toBe(QUEEN_OF_SPADES);
          found = true;
        }
        s = next;
      }
    }
    expect(found).toBe(true);
  });

  it("rejects a card that isn't legal", () => {
    const s = pass(deal(5), deal(5).round.hands[YOU].slice(0, 3))!;
    const wrong = s.round.hands[s.round.turn].find((c) => c.id !== TWO_OF_CLUBS)!;
    expect(play(s, wrong)).toBeNull();
  });
});
