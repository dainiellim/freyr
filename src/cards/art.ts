import type { Card } from "./types";
import { RANKS, SUITS, rankLabel } from "./deck";

// A plain module, not a client one, so server components can build card image paths too.

/**
 * Card art: Byron Knoll's public-domain Vector Playing Cards (via github.com/notpeter/Vector-Playing-Cards),
 * rendered to 300px-wide WebP. Backs are our own (scripts/backs/gen.mjs). Files are named rank + suit, e.g. AS.webp, 10H.webp.
 * To re-render, see scripts/render-cards.mjs.
 */
export const CARD_IMAGES = "/cards";
/** The default back, for server rendering and preloading. Players can pick another (see back.ts). */
export const CARD_BACK = `${CARD_IMAGES}/backs/red-lattice.webp`;

export const cardImage = (card: Card) => `${CARD_IMAGES}/${rankLabel(card.rank)}${card.suit}.webp`;

/** Every face image, for preloading. */
export const allCardImages = () => SUITS.flatMap((suit) => RANKS.map((rank) => `${CARD_IMAGES}/${rankLabel(rank)}${suit}.webp`));
