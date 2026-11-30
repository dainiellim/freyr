import { createDeck } from "@/cards";
import type { Card } from "@/cards";
import {
  YOU,
  beats,
  dealCards,
  following,
  handSeed,
  highest,
  isRoundOver,
  newRound,
  plainRules,
  playCard,
  sortHand,
  winningPlay,
} from "../tricks/core";
import type { Round } from "../tricks/core";

export { YOU };

/** The match ends when someone reaches this many points. */
export type Target = 50 | 100;

/** Which way the three passed cards go. Left, right, across, then a hand with no passing, over and over. */
export type PassWay = "left" | "right" | "across" | "hold";
export const PASS_WAYS: PassWay[] = ["left", "right", "across", "hold"];
export const passWay = (hand: number) => PASS_WAYS[hand % 4];
const PASS_STEP: Record<PassWay, number> = { left: 1, across: 2, right: 3, hold: 0 };
/** The seat `seat` passes to. */
export const passTo = (seat: number, way: PassWay) => (seat + PASS_STEP[way]) % 4;
/** The seat `seat` receives from. */
export const passFrom = (seat: number, way: PassWay) => (seat + 4 - PASS_STEP[way]) % 4;

export const PASS_COUNT = 3;
export const TWO_OF_CLUBS = "C2-0";
export const QUEEN_OF_SPADES = "S12-0";

const RULES = plainRules();
const DECK = createDeck();

export interface HandResult {
  /** Points each seat took this hand, after shooting the moon. */
  points: number[];
  /** The seat that took every point, if anyone did. */
  moon: number | null;
}

export interface HeartsState {
  seed: number;
  target: Target;
  /** Hands played so far, counting from 0. */
  hand: number;
  /** Picking cards to pass, playing, or the hand is over and scored. */
  phase: "pass" | "play" | "done";
  round: Round;
  /** The cards passed to you this hand, so they can be pointed out. */
  received: string[];
  /** A heart has been played, so hearts may be led. */
  broken: boolean;
  /** Match totals, one per seat. */
  scores: number[];
  history: HandResult[];
  /** Cards you've played, over the whole match. */
  moves: number;
}

/** Hearts are a point each, the Queen of Spades 13. */
export const pointsOf = (card: Card) => (card.suit === "H" ? 1 : card.id === QUEEN_OF_SPADES ? 13 : 0);
export const points = (cards: Card[]) => cards.reduce((sum, c) => sum + pointsOf(c), 0);

const sorted = (hands: Card[][]) => hands.map((h, seat) => (seat === YOU ? sortHand(h, RULES) : h));
const holderOf = (hands: Card[][], id: string) => hands.findIndex((h) => h.some((c) => c.id === id));

function startHand(s: Omit<HeartsState, "round" | "phase" | "received" | "broken">): HeartsState {
  const { hands } = dealCards(DECK, handSeed(s.seed, s.hand), 13);
  const way = passWay(s.hand);
  return {
    ...s,
    phase: way === "hold" ? "play" : "pass",
    round: newRound(sorted(hands), holderOf(hands, TWO_OF_CLUBS)),
    received: [],
    broken: false,
  };
}

export function deal(seed: number, target: Target = 100): HeartsState {
  return startHand({ seed, target, hand: 0, scores: [0, 0, 0, 0], history: [], moves: 0 });
}

/**
 * Everyone passes three cards: yours are `yours`, the computers choose their own.
 * The 2 of clubs then leads, wherever it ended up.
 */
export function pass(s: HeartsState, yours: Card[]): HeartsState | null {
  if (s.phase !== "pass" || yours.length !== PASS_COUNT) return null;
  const hand = s.round.hands[YOU];
  if (!yours.every((c) => hand.some((h) => h.id === c.id))) return null;
  const way = passWay(s.hand);
  const out = s.round.hands.map((h, seat) => (seat === YOU ? yours : choosePass(h)));
  const hands = s.round.hands.map((h, seat) => {
    const gone = new Set(out[seat].map((c) => c.id));
    return [...h.filter((c) => !gone.has(c.id)), ...out[passFrom(seat, way)]];
  });
  return {
    ...s,
    phase: "play",
    round: newRound(sorted(hands), holderOf(hands, TWO_OF_CLUBS)),
    received: out[passFrom(YOU, way)].map((c) => c.id),
  };
}

/** The cards `seat` may play now. */
export function legal(s: HeartsState, seat = s.round.turn): Card[] {
  const { round } = s;
  if (s.phase !== "play" || seat !== round.turn) return [];
  const hand = round.hands[seat];
  const firstTrick = round.played.length < 4;
  if (!round.trick.length) {
    if (firstTrick) return hand.filter((c) => c.id === TWO_OF_CLUBS);
    if (s.broken) return hand;
    const plain = hand.filter((c) => c.suit !== "H");
    return plain.length ? plain : hand;
  }
  const options = following(hand, round.trick, RULES);
  // No points on the first trick, unless there's nothing else to throw.
  if (firstTrick && options === hand) {
    const safe = hand.filter((c) => pointsOf(c) === 0);
    if (safe.length) return safe;
  }
  return options;
}

/** Plays `card` for whoever's turn it is. Scores the hand after the last trick. */
export function play(s: HeartsState, card: Card): HeartsState | null {
  if (!legal(s).some((c) => c.id === card.id)) return null;
  const seat = s.round.turn;
  const round = playCard(s.round, card, RULES);
  const next: HeartsState = {
    ...s,
    round,
    broken: s.broken || card.suit === "H",
    received: seat === YOU ? [] : s.received,
    moves: s.moves + (seat === YOU ? 1 : 0),
  };
  if (!isRoundOver(round)) return next;

  const taken = round.taken.map(points);
  const moon = taken.indexOf(26);
  const result: HandResult = {
    points: moon === -1 ? taken : taken.map((_, seat) => (seat === moon ? 0 : 26)),
    moon: moon === -1 ? null : moon,
  };
  return {
    ...next,
    phase: "done",
    scores: s.scores.map((total, seat) => total + result.points[seat]),
    history: [...s.history, result],
  };
}

export const isOver = (s: HeartsState) => s.phase === "done" && Math.max(...s.scores) >= s.target;

/** Lowest score wins. A tie for lowest counts as a win for you. */
export const isWon = (s: HeartsState) => isOver(s) && s.scores[YOU] === Math.min(...s.scores);

/** Deals the next hand, once this one is scored and the match isn't over. */
export function nextHand(s: HeartsState): HeartsState | null {
  if (s.phase !== "done" || isOver(s)) return null;
  return startHand({ ...s, hand: s.hand + 1 });
}

/* The computer players. */

/** Three cards to pass: the Queen of Spades and the cards that could catch her, high hearts, then short suits. */
export function choosePass(hand: Card[]): Card[] {
  const count = (suit: string) => hand.filter((c) => c.suit === suit).length;
  const lowSpades = hand.filter((c) => c.suit === "S" && RULES.power(c) < 12).length;
  const danger = (c: Card) => {
    const p = RULES.power(c);
    if (c.id === QUEEN_OF_SPADES) return lowSpades >= 4 ? 30 : 100;
    if (c.suit === "S" && p > 12) return lowSpades >= 4 ? 25 : 80 + p;
    if (c.suit === "H") return p >= 10 ? 40 + p : p;
    // Getting rid of a short suit leaves room to throw points later.
    return p + (count(c.suit) <= 2 ? 10 : 0);
  };
  return hand
    .slice()
    .sort((a, b) => danger(b) - danger(a))
    .slice(0, PASS_COUNT);
}

/** The card a computer plays: duck under the winner when it can, and throw points on someone else's trick. */
export function choosePlay(s: HeartsState): Card {
  const options = legal(s);
  if (options.length === 1) return options[0];
  const { round } = s;
  const hand = round.hands[round.turn];
  const queenOut = ![...round.played, ...hand].some((c) => c.id === QUEEN_OF_SPADES);
  const holdsQueen = hand.some((c) => c.id === QUEEN_OF_SPADES);

  if (!round.trick.length) {
    // Lead low, from short suits. Keep away from spades while the Queen could land on you.
    const count = (suit: string) => hand.filter((c) => c.suit === suit).length;
    const risk = (c: Card) => {
      const p = RULES.power(c);
      let score = p * 2 + count(c.suit);
      if (c.suit === "H") score += 20;
      if (c.suit === "S" && (holdsQueen || (queenOut && p >= 12))) score += 40;
      // A low spade can flush the Queen out of someone else's hand.
      if (c.suit === "S" && queenOut && p < 12) score -= 6;
      return score;
    };
    return options.reduce((a, b) => (risk(b) < risk(a) ? b : a));
  }

  const led = round.trick[0].card.suit;
  const best = winningPlay(round.trick, RULES).card;
  const same = options.filter((c) => c.suit === led);
  if (same.length) {
    const under = same.filter((c) => !beats(c, best, led, RULES));
    if (under.length) return under.find((c) => c.id === QUEEN_OF_SPADES) ?? highest(under, RULES);
    // Every card takes the lead. Play the highest to get rid of it, but never the Queen while there's a choice.
    const safe = same.filter((c) => c.id !== QUEEN_OF_SPADES);
    return safe.length ? highest(safe, RULES) : same[0];
  }

  // Can't follow: throw the worst card.
  const queen = options.find((c) => c.id === QUEEN_OF_SPADES);
  if (queen) return queen;
  const bigSpades = options.filter((c) => c.suit === "S" && RULES.power(c) > 12);
  if (queenOut && bigSpades.length) return highest(bigSpades, RULES);
  const hearts = options.filter((c) => c.suit === "H");
  if (hearts.length) return highest(hearts, RULES);
  const count = (suit: string) => options.filter((c) => c.suit === suit).length;
  return options.reduce((a, b) => {
    const pa = RULES.power(a) - count(a.suit);
    const pb = RULES.power(b) - count(b.suit);
    return pb > pa ? b : a;
  });
}

/** A computer's turn in play. (Computers pass when you do, inside `pass`.) */
export const computerMove = (s: HeartsState) => play(s, choosePlay(s));
