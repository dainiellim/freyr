export type Suit = "S" | "H" | "D" | "C";

/** 1 = Ace, 11 = Jack, 12 = Queen, 13 = King. */
export type Rank = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13;

export interface Card {
  /** Unique within a deal, even when several decks are mixed together. */
  id: string;
  suit: Suit;
  rank: Rank;
  faceUp: boolean;
}
