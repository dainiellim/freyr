import { describe, expect, it } from "vitest";
import type { Card } from "@/cards";
import type { SolitaireState } from "./logic";
import { autoFinishStep, canAutoFinish, canDrop, canProgress, deal, autoTarget, draw, idlePasses, isStuck, isWon, move } from "./logic";

const c = (code: string, faceUp = true): Card => {
  const rank = { A: 1, J: 11, Q: 12, K: 13 }[code.slice(0, -1)] ?? Number(code.slice(0, -1));
  return { id: code, suit: code.slice(-1) as Card["suit"], rank: rank as Card["rank"], faceUp };
};

describe("solitaire", () => {
  it("deals 28 cards in a staircase and 24 to the stock", () => {
    const s = deal(42, 1);
    expect(s.tableau.map((p) => p.length)).toEqual([1, 2, 3, 4, 5, 6, 7]);
    expect(s.tableau.every((p) => p.at(-1)!.faceUp && p.slice(0, -1).every((x) => !x.faceUp))).toBe(true);
    expect(s.stock).toHaveLength(24);
  });

  it("is the same deal for the same seed", () => {
    expect(deal(7, 1)).toEqual(deal(7, 1));
    expect(deal(7, 1)).not.toEqual(deal(8, 1));
  });

  it("draws 3 and recycles the waste", () => {
    let s = deal(1, 3);
    for (let i = 0; i < 8; i++) s = draw(s)!;
    expect(s.stock).toHaveLength(0);
    expect(s.waste).toHaveLength(24);
    s = draw(s)!;
    expect(s.stock).toHaveLength(24);
    expect(s.stock.every((x) => !x.faceUp)).toBe(true);
  });

  it("builds down in alternating colours and only kings fill empty columns", () => {
    const s = { ...deal(1, 1), tableau: [[c("10S")], [], [], [], [], [], []] };
    expect(canDrop(s, [c("9H")], "t0")).toBe(true);
    expect(canDrop(s, [c("9C")], "t0")).toBe(false);
    expect(canDrop(s, [c("QH")], "t1")).toBe(false);
    expect(canDrop(s, [c("KH")], "t1")).toBe(true);
  });

  it("flips the card left behind", () => {
    const s = { ...deal(1, 1), tableau: [[c("3D", false), c("KS")], [], [], [], [], [], []] };
    const next = move(s, "t0", 1, "t1")!;
    expect(next.tableau[0][0].faceUp).toBe(true);
    expect(next.moves).toBe(1);
  });

  it("auto-finishes to a win", () => {
    const suits = ["S", "H", "D", "C"];
    const tableau = suits.map((s) => ["K", "Q", "J", "10", "9", "8", "7", "6", "5", "4", "3", "2", "A"].map((r) => c(r + s)));
    let s: SolitaireState = { ...deal(1, 1), stock: [], waste: [], tableau: [...tableau, [], [], []] };
    expect(canAutoFinish(s)).toBe(true);
    for (let next = autoFinishStep(s); next; next = autoFinishStep(s)) s = next;
    expect(isWon(s)).toBe(true);
  });

  describe("no moves left", () => {
    // Nothing in the stock fits anywhere: no aces, nothing goes on the 2♣ or the hidden-card 5♥.
    const dead = (): SolitaireState => ({
      ...deal(1, 1),
      stock: [c("9D", false), c("7S", false)],
      waste: [],
      foundations: [[], [], [], []],
      tableau: [[c("QC", false), c("5H")], [c("2C")], [], [], [], [], []],
    });
    const pass = (s: SolitaireState) => {
      while (s.stock.length) s = draw(s)!;
      return draw(s)!;
    };

    it("counts the passes through the stock since the last move", () => {
      const s = pass(pass({ ...dead(), tableau: [[c("QC", false), c("5H")], [c("6S")], [], [], [], [], []] }));
      expect(idlePasses(s)).toBe(2);
      expect(idlePasses(draw(s)!)).toBe(2);
      expect(idlePasses(move(s, "t0", 1, "t1")!)).toBe(0);
      expect(idlePasses(pass(move(s, "t0", 1, "t1")!))).toBe(1);
    });

    it("only says so after two passes, when nothing can help", () => {
      const s = dead();
      expect(canProgress(s)).toBe(false);
      expect(isStuck(s)).toBe(false);
      expect(isStuck(pass(s))).toBe(false);
      expect(isStuck(pass(pass(s)))).toBe(true);
    });

    it("isn't stuck while any card in the stock can still be played", () => {
      const s = { ...dead(), stock: [c("9D", false), c("AS", false), c("7S", false)] };
      expect(canProgress(s)).toBe(true);
      expect(isStuck(pass(pass(s)))).toBe(false);
    });

    it("sees plays that need a card brought back down from a foundation", () => {
      // The 5♠ fits nowhere, until the 6♥ comes down from its foundation onto the 7♣.
      const hearts = ["AH", "2H", "3H", "4H", "5H", "6H"].map((x) => c(x));
      const s: SolitaireState = {
        ...dead(),
        stock: [c("5S", false)],
        foundations: [hearts, [], [], []],
        tableau: [[c("QC", false), c("7C")], [], [], [], [], [], []],
      };
      expect(canProgress(s)).toBe(true);
      expect(canProgress({ ...s, foundations: [hearts.slice(0, 5), [], [], []] })).toBe(false);
    });

    it("isn't stuck on a fresh deal", () => {
      expect(canProgress(deal(42, 3))).toBe(true);
    });
  });

  it("a click sends a card to its foundation first, then to a column it fits on", () => {
    const s: SolitaireState = { ...deal(1, 1), waste: [c("QH")], foundations: [[c("AS")], [], [], []], tableau: [[c("2S")], [c("KS")], [c("9D", false), c("JC"), c("10H")], [], [], [], []] };
    expect(autoTarget(s, "t0", 0)).toBe("f0");
    expect(autoTarget(s, "waste", 0)).toBe("t1");
    // A king with a face-down card under it goes to an empty column.
    expect(autoTarget({ ...s, tableau: [[], [c("9D", false), c("KS")], [], [], [], [], []] }, "t1", 1)).toBe("t0");
    // The J♣ run has no red queen to go on, and only kings take an empty column.
    expect(autoTarget(s, "t2", 1)).toBeNull();
    // A king already heading its column has nowhere better to go.
    expect(autoTarget(s, "t1", 0)).toBeNull();
  });
});
