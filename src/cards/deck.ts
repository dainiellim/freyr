import type { Card, Rank, Suit } from "./types";

export const SUITS: readonly Suit[] = ["S", "H", "D", "C"];
export const RANKS: readonly Rank[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13];

const RANK_LABELS = ["", "A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];
const SUIT_SYMBOLS: Record<Suit, string> = { S: "♠", H: "♥", D: "♦", C: "♣" };
const SUIT_NAMES: Record<Suit, string> = { S: "spades", H: "hearts", D: "diamonds", C: "clubs" };

export const rankLabel = (rank: Rank) => RANK_LABELS[rank];
export const suitSymbol = (suit: Suit) => SUIT_SYMBOLS[suit];
export const isRed = (suit: Suit) => suit === "H" || suit === "D";

export function cardName(card: Card): string {
  const names = ["", "Ace", "2", "3", "4", "5", "6", "7", "8", "9", "10", "Jack", "Queen", "King"];
  return `${names[card.rank]} of ${SUIT_NAMES[card.suit]}`;
}

/**
 * Builds face-down cards: every suit in `suits`, `copies` times over.
 * Spider uses this to make 104 cards out of one or two suits.
 */
export function createDeck(copies = 1, suits: readonly Suit[] = SUITS): Card[] {
  const cards: Card[] = [];
  for (let copy = 0; copy < copies; copy++) {
    for (const suit of suits) {
      for (const rank of RANKS) {
        cards.push({ id: `${suit}${rank}-${copy}`, suit, rank, faceUp: false });
      }
    }
  }
  return cards;
}

/** Small seeded PRNG so a deal number always produces the same deal. */
export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffle<T>(items: readonly T[], seed: number): T[] {
  const rng = mulberry32(seed);
  const out = items.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** Deal numbers shown to players, 1 to 999,999. */
export function randomSeed(): number {
  return 1 + Math.floor(Math.random() * 999_999);
}

/** One rank apart, like a 7 and an 8. With `wrap`, King and Ace touch too. (TriPeaks, Golf) */
export function isAdjacent(a: Rank, b: Rank, wrap = false): boolean {
  const diff = Math.abs(a - b);
  return diff === 1 || (wrap && diff === 12);
}

export const flip = (card: Card, faceUp = true): Card =>
  card.faceUp === faceUp ? card : { ...card, faceUp };
