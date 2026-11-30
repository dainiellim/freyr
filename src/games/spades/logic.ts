import { createDeck } from "@/cards";
import type { Card } from "@/cards";
import {
  YOU,
  dealCards,
  following,
  handSeed,
  highest,
  isBoss,
  isRoundOver,
  leftOf,
  lowest,
  newRound,
  partnerOf,
  plainRules,
  playCard,
  sortHand,
  teamOf,
  winners,
  winningPlay,
} from "../tricks/core";
import type { Round } from "../tricks/core";

export { YOU };

/** The match ends when a team reaches this many points. */
export type Target = 250 | 500;

/** A bid of 0 is Nil: taking no tricks at all. */
export const NIL = 0;

/** Every ten overtricks (bags) cost a team 100 points. */
export const BAG_LIMIT = 10;
export const BAG_PENALTY = 100;

const RULES = plainRules("S");
const DECK = createDeck();

/** One team's hand. */
export interface TeamResult {
  /** The two bids added up, Nils counting as 0. */
  bid: number;
  tricks: number;
  /** Points for the hand, bag penalty included. */
  points: number;
  /** Overtricks this hand. */
  bags: number;
  /** Bag penalties hit this hand: almost always 0 or 1. */
  penalties: number;
  /** Each Nil bid by the team: who bid it and whether they took no tricks. */
  nils: { seat: number; made: boolean }[];
}

export interface SpadesState {
  seed: number;
  target: Target;
  hand: number;
  dealer: number;
  phase: "bid" | "play" | "done";
  /** Whose bid it is, while bidding. */
  bidder: number;
  /** One per seat: null until they've bid. */
  bids: (number | null)[];
  round: Round;
  /** A spade has been played, so spades may be led. */
  broken: boolean;
  /** Match totals: you and your partner, then the other team. */
  scores: number[];
  /** Overtricks carried towards the next penalty. */
  bags: number[];
  history: TeamResult[][];
  moves: number;
}

const sorted = (hands: Card[][]) => hands.map((h, seat) => (seat === YOU ? sortHand(h, plainRules()) : h));

function startHand(s: Omit<SpadesState, "round" | "phase" | "bids" | "bidder" | "broken">): SpadesState {
  const { hands } = dealCards(DECK, handSeed(s.seed, s.hand), 13);
  const first = leftOf(s.dealer);
  return { ...s, phase: "bid", bidder: first, bids: [null, null, null, null], round: newRound(sorted(hands), first), broken: false };
}

/** The dealer moves round each hand, and is different for each deal number. */
export function deal(seed: number, target: Target = 500): SpadesState {
  return startHand({ seed, target, hand: 0, dealer: seed % 4, scores: [0, 0], bags: [0, 0], history: [], moves: 0 });
}

/** `bidder` bids `tricks` (0 for Nil). After the fourth bid, the player left of the dealer leads. */
export function bid(s: SpadesState, tricks: number): SpadesState | null {
  if (s.phase !== "bid" || !Number.isInteger(tricks) || tricks < 0 || tricks > 13) return null;
  const bids = s.bids.slice();
  bids[s.bidder] = tricks;
  const next = leftOf(s.bidder);
  return bids.every((b) => b !== null) ? { ...s, bids, phase: "play" } : { ...s, bids, bidder: next };
}

export function legal(s: SpadesState, seat = s.round.turn): Card[] {
  const { round } = s;
  if (s.phase !== "play" || seat !== round.turn) return [];
  const hand = round.hands[seat];
  if (round.trick.length) return following(hand, round.trick, RULES);
  if (s.broken) return hand;
  const plain = hand.filter((c) => c.suit !== "S");
  return plain.length ? plain : hand;
}

/** Scores one team's hand. */
export function scoreTeam(team: number, bids: number[], tricks: number[], bagsBefore: number): TeamResult {
  const seats = [team, team + 2];
  const nils = seats.filter((seat) => bids[seat] === NIL).map((seat) => ({ seat, made: tricks[seat] === 0 }));
  const bidders = seats.filter((seat) => bids[seat] !== NIL);
  const contract = bidders.reduce((sum, seat) => sum + bids[seat], 0);
  // Tricks taken by a Nil bidder don't help their partner's bid. They only count as bags.
  const counted = bidders.reduce((sum, seat) => sum + tricks[seat], 0);
  const nilTricks = nils.reduce((sum, n) => sum + tricks[n.seat], 0);
  let points = nils.reduce((sum, n) => sum + (n.made ? 100 : -100), 0);
  let bags = nilTricks;
  if (contract > 0) {
    if (counted >= contract) {
      points += contract * 10 + (counted - contract);
      bags += counted - contract;
    } else {
      points -= contract * 10;
    }
  } else {
    bags += counted;
  }
  points += nilTricks;
  const penalties = Math.floor((bagsBefore + bags) / BAG_LIMIT);
  points -= penalties * BAG_PENALTY;
  return { bid: contract, tricks: counted + nilTricks, points, bags, penalties, nils };
}

export function play(s: SpadesState, card: Card): SpadesState | null {
  if (!legal(s).some((c) => c.id === card.id)) return null;
  const seat = s.round.turn;
  const round = playCard(s.round, card, RULES);
  const next: SpadesState = { ...s, round, broken: s.broken || card.suit === "S", moves: s.moves + (seat === YOU ? 1 : 0) };
  if (!isRoundOver(round)) return next;

  const bids = s.bids as number[];
  const results = [0, 1].map((team) => scoreTeam(team, bids, round.tricks, s.bags[team]));
  return {
    ...next,
    phase: "done",
    scores: s.scores.map((total, team) => total + results[team].points),
    bags: s.bags.map((b, team) => (b + results[team].bags) % BAG_LIMIT),
    history: [...s.history, results],
  };
}

/** Over once a team reaches the target after a hand, unless the scores are tied. */
export const isOver = (s: SpadesState) =>
  s.phase === "done" && Math.max(...s.scores) >= s.target && s.scores[0] !== s.scores[1];

export const isWon = (s: SpadesState) => isOver(s) && s.scores[0] > s.scores[1];

export function nextHand(s: SpadesState): SpadesState | null {
  if (s.phase !== "done" || isOver(s)) return null;
  return startHand({ ...s, hand: s.hand + 1, dealer: leftOf(s.dealer) });
}

/** Tricks a team still needs for its bid, not counting Nil bidders. */
export function stillNeeds(s: SpadesState, team: number): number {
  const seats = [team, team + 2].filter((seat) => s.bids[seat] !== NIL);
  const bid = seats.reduce((sum, seat) => sum + (s.bids[seat] ?? 0), 0);
  const won = seats.reduce((sum, seat) => sum + s.round.tricks[seat], 0);
  return bid - won;
}

/* The computer players. */

/** Counts the tricks a hand should take: high cards, spades, and short suits to trump in on. */
export function estimate(hand: Card[]): number {
  const spades = hand.filter((c) => c.suit === "S").map((c) => RULES.power(c));
  let tricks = 0;
  for (const p of spades) {
    if (p === 14) tricks += 1;
    else if (p === 13) tricks += spades.length >= 2 ? 0.9 : 0.3;
    else if (p === 12) tricks += spades.length >= 3 ? 0.6 : 0.1;
  }
  // Long spades win tricks on their own.
  tricks += Math.max(0, spades.length - 3) * 0.9;
  let spare = Math.max(0, spades.length - 1);
  for (const suit of ["H", "C", "D"]) {
    const cards = hand.filter((c) => c.suit === suit).map((c) => RULES.power(c));
    if (cards.includes(14)) tricks += cards.length <= 5 ? 0.95 : 0.6;
    if (cards.includes(13)) tricks += cards.length >= 2 && cards.length <= 5 ? (cards.includes(14) ? 0.8 : 0.6) : 0.2;
    if (cards.includes(12) && cards.length >= 3 && cards.length <= 4 && cards.includes(13)) tricks += 0.3;
    // A void or a singleton lets a spare spade trump in.
    if (cards.length <= 1 && spare > 0) {
      tricks += cards.length === 0 ? Math.min(spare, 2) * 0.6 : 0.4;
      spare -= cards.length === 0 ? 2 : 1;
    }
  }
  return tricks;
}

/** A computer's bid: its trick count, or Nil with a hand that can duck everything. */
export function chooseBid(s: SpadesState): number {
  const seat = s.bidder;
  const hand = s.round.hands[seat];
  const partnerBid = s.bids[partnerOf(seat)];
  const tricks = estimate(hand);
  const spades = hand.filter((c) => c.suit === "S");
  const highCards = hand.filter((c) => RULES.power(c) >= 13).length;
  const nil = partnerBid !== NIL && tricks < 1.2 && spades.length <= 3 && spades.every((c) => RULES.power(c) <= 9) && highCards === 0;
  if (nil) return NIL;
  const taken = s.bids.reduce<number>((sum, b) => sum + (b ?? 0), 0);
  return Math.max(1, Math.min(Math.round(tricks + 0.2), 13 - taken));
}

/** The card a computer plays: take what the team needs, stay out of the way of a partner's Nil, and duck bags once the bid is made. */
export function choosePlay(s: SpadesState): Card {
  const options = legal(s);
  if (options.length === 1) return options[0];
  const { round } = s;
  const seat = round.turn;
  const hand = round.hands[seat];
  const partner = partnerOf(seat);
  const nil = s.bids[seat] === NIL;
  const partnerNil = s.bids[partner] === NIL;
  const needs = stillNeeds(s, teamOf(seat)) > 0;
  const boss = (c: Card) => isBoss(c, DECK, hand, round.played, RULES);
  const plain = options.filter((c) => c.suit !== "S");

  if (!round.trick.length) {
    if (nil) return lowest(plain.length ? plain : options, RULES);
    const sure = plain.filter(boss);
    if ((needs || partnerNil) && sure.length) return highest(sure, RULES);
    // Covering a partner's Nil: lead high, so they can play under it.
    if (partnerNil) return highest(plain.length ? plain : options, RULES);
    if (!plain.length) return needs ? highest(options, RULES) : lowest(options, RULES);
    // Lead low from the longest plain suit.
    const count = (c: Card) => plain.filter((p) => p.suit === c.suit).length;
    return plain.reduce((a, b) => (count(b) > count(a) || (count(b) === count(a) && RULES.power(b) < RULES.power(a)) ? b : a));
  }

  const best = winningPlay(round.trick, RULES);
  const wins = winners(options, round.trick, RULES);
  const losers = options.filter((c) => !wins.includes(c));
  const last = round.trick.length === 3;

  if (nil) {
    if (losers.length) return highest(losers, RULES);
    // Can't duck: it's lost anyway, so get rid of the biggest card.
    return highest(options, RULES);
  }
  if (best.seat === partner) {
    // Take the trick off a partner who bid Nil.
    if (partnerNil) return wins.length ? lowest(wins, RULES) : highest(losers, RULES);
    if (last || boss(best.card)) return lowest(losers.length ? losers : options, RULES);
  }
  if (needs || partnerNil) {
    if (wins.length) {
      // Playing early, a sure winner of the led suit is better than the lowest that's winning for now.
      const sure = wins.filter((c) => c.suit !== "S" && boss(c));
      return !last && sure.length ? lowest(sure, RULES) : lowest(wins, RULES);
    }
    return lowest(options, RULES);
  }
  // The bid's made: duck under the winner to stay clear of bags.
  return losers.length ? highest(losers, RULES) : lowest(options, RULES);
}

export const computerMove = (s: SpadesState) => (s.phase === "bid" ? bid(s, chooseBid(s)) : play(s, choosePlay(s)));
