/**
 * Every game page, one per keyword. The home page is Klondike Turn 1; each variant gets its own
 * flat, hyphenated URL at the root, with the game set up for that variant and its own copy below.
 * `playable`: the game is built, so other pages link to it under "More solitaire games".
 * `ready`: its SEO copy is written too, so it's indexed and in the sitemap.
 */
import type { GuideName } from "./guides";

export interface GameEntry {
  path: string;
  /** Pictures shown in the page's guide, listed in the sitemap for Google Images. */
  images?: GuideName[];
  /** Heading it's listed under on the All games page. */
  group: "Solitaire games" | "Card games" | "Other games";
  /** Short name for menus and link cards. */
  name: string;
  blurb: string;
  playable: boolean;
  /** The in-depth how-to-play guide (/guides/how-to-play-…), linked from the game page. */
  guide?: string;
  /** Not built yet, but named on the All games page as plain text (no link). */
  listed?: boolean;
  /**
   * The translations it has so far, when it isn't in every language yet (English always has it).
   * The other languages leave it out of their menus and lists, hreflang names only the languages
   * that have it, and the language menu sends the others to their home page.
   */
  translatedTo?: string[];
  ready: boolean;
}

/**
 * Metadata for a page whose game works but whose SEO copy isn't written yet: playable at its
 * address, kept out of search (noindex) and, being `ready: false`, out of the menu and sitemap.
 */
export const DRAFT = { robots: { index: false, follow: true } } as const;

export const GAMES: GameEntry[] = [
  { path: "/", group: "Solitaire games", images: ["solitaire-layout"], name: "Solitaire Turn 1", blurb: "Classic Klondike, one card at a time.", playable: true, guide: "/guides/how-to-play-solitaire", ready: true },
  { path: "/solitaire-turn-3", group: "Solitaire games", images: ["solitaire-turn-3-waste"], name: "Solitaire Turn 3", blurb: "Klondike drawing three cards at a time.", playable: true, guide: "/guides/how-to-play-solitaire", ready: true },
  { path: "/spider-solitaire", group: "Solitaire games", images: ["spider-layout"], name: "Spider Solitaire", blurb: "Build full suits from King to Ace.", playable: true, guide: "/guides/how-to-play-spider-solitaire", ready: true },
  { path: "/spider-solitaire-2-suits", group: "Solitaire games", name: "Spider Solitaire 2 Suits", blurb: "Spider with hearts and spades.", playable: true, guide: "/guides/how-to-play-spider-solitaire", ready: true },
  { path: "/spider-solitaire-4-suits", group: "Solitaire games", name: "Spider Solitaire 4 Suits", blurb: "The hardest Spider: all four suits.", playable: true, guide: "/guides/how-to-play-spider-solitaire", ready: true },
  { path: "/freecell", group: "Solitaire games", images: ["freecell-layout"], name: "FreeCell", blurb: "Four free cells, almost every deal winnable.", playable: true, guide: "/guides/how-to-play-freecell", ready: true },
  { path: "/freecell-3-cells", group: "Solitaire games", name: "FreeCell 3 Cells", blurb: "FreeCell with one free cell fewer.", playable: true, guide: "/guides/how-to-play-freecell", ready: true },
  { path: "/freecell-2-cells", group: "Solitaire games", name: "FreeCell 2 Cells", blurb: "Two free cells: a real test of planning.", playable: true, guide: "/guides/how-to-play-freecell", ready: true },
  { path: "/freecell-1-cell", group: "Solitaire games", name: "FreeCell 1 Cell", blurb: "One free cell: FreeCell for experts.", playable: true, guide: "/guides/how-to-play-freecell", ready: true },
  { path: "/pyramid-solitaire", group: "Solitaire games", images: ["pyramid-layout"], name: "Pyramid Solitaire", blurb: "Pair cards that add up to 13.", playable: true, guide: "/guides/how-to-play-pyramid-solitaire", ready: true },
  { path: "/tripeaks-solitaire", group: "Solitaire games", images: ["tripeaks-layout"], name: "TriPeaks Solitaire", blurb: "Clear three peaks, one card higher or lower.", playable: true, guide: "/guides/how-to-play-tripeaks-solitaire", translatedTo: ["es", "pt", "de", "fr", "it", "ja", "ko", "zh", "zh-tw", "pl", "nl", "cs", "no"], ready: true },
  { path: "/golf-solitaire", group: "Solitaire games", images: ["golf-layout"], name: "Golf Solitaire", blurb: "Clear seven columns, one card higher or lower.", playable: true, guide: "/guides/how-to-play-golf-solitaire", translatedTo: ["es", "pt", "de", "fr", "it", "ja", "ko", "zh", "zh-tw", "pl", "nl", "cs", "no"], ready: true },
  { path: "/putt-putt-solitaire", group: "Solitaire games", name: "Putt Putt Solitaire", blurb: "Golf where Kings and Aces connect.", playable: true, guide: "/guides/how-to-play-golf-solitaire", translatedTo: ["es", "pt", "de", "fr", "it", "ja", "ko", "zh", "zh-tw", "pl", "nl", "cs", "no"], ready: true },
  { path: "/forty-thieves-solitaire", group: "Solitaire games", name: "Forty Thieves", blurb: "Two decks, one card moves at a time.", playable: false, ready: false },
  { path: "/spades", group: "Card games", name: "Spades", blurb: "Bid your tricks with a partner. Spades are always trump.", playable: true, guide: "/guides/how-to-play-spades", ready: true },
  { path: "/hearts", group: "Card games", name: "Hearts", blurb: "Avoid hearts and the Queen of Spades, or shoot the moon.", playable: true, guide: "/guides/how-to-play-hearts", ready: true },
  { path: "/mahjong", group: "Other games", name: "Mahjong", blurb: "Match pairs of free tiles to clear the board.", playable: true, guide: "/guides/how-to-play-mahjong", ready: true },
  { path: "/snake", group: "Other games", name: "Snake", blurb: "Eat, grow and don't hit your tail.", playable: false, listed: true, ready: false },
  { path: "/daily-word", group: "Other games", name: "Daily Word", blurb: "One new word puzzle every day.", playable: false, listed: true, ready: false },
  { path: "/2048", group: "Other games", name: "2048", blurb: "Slide and merge tiles to reach 2048.", playable: false, listed: true, ready: false },
];

/** Whether a game has a page in `locale`. */
export const inLocale = (g: GameEntry, locale: string) => locale === "en" || !g.translatedTo || g.translatedTo.includes(locale);

/** Whether a guide has a page in `locale`: the same languages as its game. */
export const guideInLocale = (g: { game: string }, locale: string) => {
  const game = GAMES.find((e) => e.path === g.game);
  return !game || inLocale(game, locale);
};

/** Whether the page at `path` (a game, its guide, or any other page) exists in `locale`. */
export const pageInLocale = (path: string, locale: string) => {
  const game = GAMES.find((g) => g.path === path || g.guide === path);
  return !game || inLocale(game, locale);
};

/** The in-depth guides, in the order the Guides page lists them. */
export const GUIDE_PAGES = [
  { path: "/guides/how-to-play-solitaire", game: "/", title: "How to play Solitaire (Klondike)", blurb: "Setup, every rule, Turn 1 vs Turn 3 and strategies that win more games." },
  { path: "/guides/how-to-play-spider-solitaire", game: "/spider-solitaire", title: "How to play Spider Solitaire", blurb: "Two decks, ten columns, and how 1, 2 and 4 suit games differ." },
  { path: "/guides/how-to-play-freecell", game: "/freecell", title: "How to play FreeCell", blurb: "Free cells, moving runs, and planning a win from the first move." },
  { path: "/guides/how-to-play-pyramid-solitaire", game: "/pyramid-solitaire", title: "How to play Pyramid Solitaire", blurb: "Pairs that add up to 13, the stock and waste, and clearing the top." },
  { path: "/guides/how-to-play-tripeaks-solitaire", game: "/tripeaks-solitaire", title: "How to play TriPeaks Solitaire", blurb: "One card up or down, the three peaks, King–Ace wrap and building long runs." },
  { path: "/guides/how-to-play-golf-solitaire", game: "/golf-solitaire", title: "How to play Golf Solitaire", blurb: "One card up or down, seven open columns, Putt Putt and scoring like golf." },
  { path: "/guides/how-to-play-spades", game: "/spades", title: "How to play Spades", blurb: "Bidding with your partner, bidding 0 (Nil), scoring and bags." },
  { path: "/guides/how-to-play-hearts", game: "/hearts", title: "How to play Hearts", blurb: "Passing, the Queen of Spades, breaking hearts and shooting the moon." },
  { path: "/guides/how-to-play-mahjong", game: "/mahjong", title: "How to play Mahjong Solitaire", blurb: "Free tiles, the tile suits, winds and dragons, and clearing the board." },
];
