import { flip, shuffle } from "@/cards";
import type { Card, Suit } from "@/cards";

/**
 * Shared rules for the trick-taking games (Hearts, Spades, Euchre): four seats,
 * follow suit, highest card of the led suit or trump takes the trick.
 *
 * Seats go clockwise round the table: 0 is you at the bottom, 1 on your left,
 * 2 across (your partner in Spades and Euchre), 3 on your right.
 */

export const YOU = 0;
export const SEATS = [0, 1, 2, 3] as const;

/** The next seat clockwise: the player on `seat`'s left. */
export const leftOf = (seat: number) => (seat + 1) % 4;
export const partnerOf = (seat: number) => (seat + 2) % 4;
/** Team 0 is you and your partner, team 1 the other two. */
export const teamOf = (seat: number) => seat % 2;

/** Ace high: 2 is 2, Jack 11, Queen 12, King 13, Ace 14. */
export const aceHigh = (card: Card) => (card.rank === 1 ? 14 : card.rank);

/** One card played to a trick. */
export interface Play {
  seat: number;
  card: Card;
}

/** How a game ranks cards in a trick. */
export interface Rules {
  trump: Suit | null;
  /** The suit a card counts as when following suit. Euchre's left bower counts as trump. */
  suitOf: (card: Card) => Suit;
  /** Strength within its suit. */
  power: (card: Card) => number;
}

export const plainRules = (trump: Suit | null = null): Rules => ({ trump, suitOf: (c) => c.suit, power: aceHigh });

/** True if `a` beats `b` in a trick led in `led`. */
export function beats(a: Card, b: Card, led: Suit, r: Rules): boolean {
  const sa = r.suitOf(a);
  const sb = r.suitOf(b);
  if (sa === sb) return r.power(a) > r.power(b);
  if (r.trump && sa === r.trump) return true;
  if (r.trump && sb === r.trump) return false;
  return sa === led;
}

/** The play winning the trick so far. */
export function winningPlay(trick: Play[], r: Rules): Play {
  const led = r.suitOf(trick[0].card);
  return trick.reduce((best, p) => (beats(p.card, best.card, led, r) ? p : best));
}

/** The cards that follow the led suit, or the whole hand if there are none (or nothing was led). */
export function following(hand: Card[], trick: Play[], r: Rules): Card[] {
  if (!trick.length) return hand;
  const led = r.suitOf(trick[0].card);
  const same = hand.filter((c) => r.suitOf(c) === led);
  return same.length ? same : hand;
}

/** One hand's card play. */
export interface Round {
  hands: Card[][];
  /** Cards on the table, in the order they were played. */
  trick: Play[];
  /** The last finished trick and who took it. */
  last: { plays: Play[]; winner: number } | null;
  /** Tricks each seat has taken. */
  tricks: number[];
  /** Cards each seat has taken. */
  taken: Card[][];
  /** Every card played this hand. Everyone saw them, so the computers may count them. */
  played: Card[];
  /** Whose turn it is. */
  turn: number;
  /** Seats playing this hand. In Euchre a partner sits out when the other goes alone. */
  active: boolean[];
}

export const ALL_IN = [true, true, true, true];

export function newRound(hands: Card[][], leader: number, active = ALL_IN): Round {
  return {
    hands,
    trick: [],
    last: null,
    tricks: [0, 0, 0, 0],
    taken: [[], [], [], []],
    played: [],
    turn: active[leader] ? leader : nextActive(leader, active),
    active,
  };
}

/** The next seat clockwise that's playing this hand. */
export function nextActive(seat: number, active: boolean[]): number {
  let next = leftOf(seat);
  while (!active[next]) next = leftOf(next);
  return next;
}

export const isRoundOver = (round: Round) => round.hands.every((hand, seat) => !round.active[seat] || hand.length === 0);

/**
 * Plays `card` for whoever's turn it is. Once every active seat has played, the
 * trick goes to its winner, who leads the next one. Doesn't check the play is legal.
 */
export function playCard(round: Round, card: Card, r: Rules): Round {
  const seat = round.turn;
  const hands = round.hands.slice();
  hands[seat] = hands[seat].filter((c) => c.id !== card.id);
  const trick = [...round.trick, { seat, card }];
  const played = [...round.played, card];
  const players = round.active.filter(Boolean).length;
  if (trick.length < players) return { ...round, hands, trick, played, turn: nextActive(seat, round.active) };

  const winner = winningPlay(trick, r).seat;
  const tricks = round.tricks.slice();
  tricks[winner]++;
  const taken = round.taken.slice();
  taken[winner] = [...taken[winner], ...trick.map((p) => p.card)];
  return { ...round, hands, trick: [], last: { plays: trick, winner }, tricks, taken, played, turn: winner };
}

/** Shuffles `deck` with `seed` and deals `count` cards to each seat, face up. The rest stay in the deck. */
export function dealCards(deck: Card[], seed: number, count: number): { hands: Card[][]; rest: Card[] } {
  const shuffled = shuffle(deck, seed).map((c) => flip(c));
  const hands: Card[][] = [[], [], [], []];
  for (let i = 0; i < count * 4; i++) hands[i % 4].push(shuffled[i]);
  return { hands, rest: shuffled.slice(count * 4) };
}

/** A different shuffle for each hand of a match, the same every time for the same deal number. */
export const handSeed = (seed: number, hand: number) => (Math.imul(seed, 7919) + Math.imul(hand + 1, 104_729)) >>> 0;

/** Black, red, black, red, so neighbouring suits are easy to tell apart. */
const SUIT_ORDER: Suit[] = ["S", "H", "C", "D"];

/** Sorted by suit, then low to high. With trump, trump goes first. */
export function sortHand(hand: Card[], r: Rules): Card[] {
  const order = r.trump ? [r.trump, ...SUIT_ORDER.filter((s) => s !== r.trump)] : SUIT_ORDER;
  return hand.slice().sort((a, b) => order.indexOf(r.suitOf(a)) - order.indexOf(r.suitOf(b)) || r.power(a) - r.power(b));
}

/* Helpers for the computer players. */

/** Trump counts above every plain card. */
export const strength = (card: Card, r: Rules) => r.power(card) + (r.trump && r.suitOf(card) === r.trump ? 100 : 0);

export const lowest = (cards: Card[], r: Rules) => cards.reduce((a, b) => (strength(b, r) < strength(a, r) ? b : a));
export const highest = (cards: Card[], r: Rules) => cards.reduce((a, b) => (strength(b, r) > strength(a, r) ? b : a));

/** The cards in `cards` that would take the lead in the trick so far. All of them on an empty trick. */
export function winners(cards: Card[], trick: Play[], r: Rules): Card[] {
  if (!trick.length) return cards;
  const led = r.suitOf(trick[0].card);
  const best = winningPlay(trick, r).card;
  return cards.filter((c) => beats(c, best, led, r));
}

/** True if no card of the same suit that could beat `card` is still out: they've all been played or are in `hand`. */
export function isBoss(card: Card, deck: Card[], hand: Card[], played: Card[], r: Rules): boolean {
  const seen = new Set([...hand, ...played].map((c) => c.id));
  const suit = r.suitOf(card);
  return deck.every((c) => seen.has(c.id) || r.suitOf(c) !== suit || r.power(c) <= r.power(card));
}

export const bySuit = (cards: Card[], suit: Suit, r: Rules) => cards.filter((c) => r.suitOf(c) === suit);
