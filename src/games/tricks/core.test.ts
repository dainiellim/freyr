import { describe, expect, it } from "vitest";
import { createDeck } from "@/cards";
import type { Card, Rank, Suit } from "@/cards";
import { ALL_IN, beats, dealCards, following, isBoss, isRoundOver, newRound, plainRules, playCard, sortHand, winningPlay } from "./core";

const card = (suit: Suit, rank: Rank): Card => ({ id: `${suit}${rank}-0`, suit, rank, faceUp: true });

describe("trick-taking core", () => {
  it("ranks Aces high, and trump over everything else", () => {
    const plain = plainRules();
    expect(beats(card("H", 1), card("H", 13), "H", plain)).toBe(true);
    expect(beats(card("C", 1), card("H", 2), "H", plain)).toBe(false);
    const spades = plainRules("S");
    expect(beats(card("S", 2), card("H", 1), "H", spades)).toBe(true);
    expect(winningPlay([{ seat: 0, card: card("D", 9) }, { seat: 1, card: card("D", 1) }, { seat: 2, card: card("S", 3) }], spades).seat).toBe(2);
  });

  it("makes you follow suit when you can", () => {
    const hand = [card("H", 2), card("C", 5), card("C", 9)];
    expect(following(hand, [{ seat: 1, card: card("C", 13) }], plainRules())).toEqual([card("C", 5), card("C", 9)]);
    expect(following(hand, [{ seat: 1, card: card("D", 13) }], plainRules())).toEqual(hand);
  });

  it("deals 13 each from a seeded shuffle, the same every time", () => {
    const a = dealCards(createDeck(), 42, 13);
    expect(a.hands.map((h) => h.length)).toEqual([13, 13, 13, 13]);
    expect(new Set(a.hands.flat().map((c) => c.id)).size).toBe(52);
    expect(dealCards(createDeck(), 42, 13)).toEqual(a);
  });

  it("gives a finished trick to its winner, who leads next", () => {
    const hands = [[card("H", 5)], [card("H", 9)], [card("H", 1)], [card("S", 2)]];
    let round = newRound(hands, 0);
    for (const seat of [0, 1, 2, 3]) round = playCard(round, hands[seat][0], plainRules());
    expect(round.last?.winner).toBe(2);
    expect(round.turn).toBe(2);
    expect(round.tricks).toEqual([0, 0, 1, 0]);
    expect(isRoundOver(round)).toBe(true);
  });

  it("skips a seat that sits out", () => {
    const hands = [[card("H", 5)], [card("H", 9)], [], [card("H", 2)]];
    let round = newRound(hands, 1, ALL_IN.map((_, s) => s !== 2));
    round = playCard(round, hands[1][0], plainRules());
    expect(round.turn).toBe(3);
    round = playCard(round, hands[3][0], plainRules());
    round = playCard(round, hands[0][0], plainRules());
    expect(round.last?.plays).toHaveLength(3);
    expect(round.last?.winner).toBe(1);
  });

  it("sorts your hand by suit, trump first, then low to high", () => {
    const hand = [card("D", 1), card("S", 2), card("H", 13), card("S", 1)];
    expect(sortHand(hand, plainRules()).map((c) => c.id)).toEqual(["S2-0", "S1-0", "H13-0", "D1-0"]);
    expect(sortHand(hand, plainRules("D"))[0].id).toBe("D1-0");
  });

  it("knows when a card is the highest left in its suit", () => {
    const deck = createDeck();
    expect(isBoss(card("H", 13), deck, [], [card("H", 1)], plainRules())).toBe(true);
    expect(isBoss(card("H", 13), deck, [], [], plainRules())).toBe(false);
  });
});
