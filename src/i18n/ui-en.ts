import type { Suit } from "@/cards";

/**
 * English interface text, and the shape every other language follows (Ui). Every piece of interface text: the header and footer, the frame around the articles, and
 * everything on the game tables. Page copy (articles, FAQs, titles) lives in i18n/content.
 *
 * Wording follows each language's usual card terms (as on justplaycards.net): Spanish tú with
 * mazo, descarte, bases, bazas and triunfo; Brazilian Portuguese você with monte, descarte,
 * fundações and vazas; German du with Talon, Ablage, Zielstapel and Stich; French vous with
 * pioche, défausse, fondations and plis; Italian tu with mazzo, scarti, fondazioni and prese.
 */

type GameText = { name: string; blurb: string };
type Figure = { alt: string; caption: string };
type Way = "left" | "right" | "across" | "hold";

export const en = {
  lang: { menu: "Language", current: (label: string) => `Language: ${label}`, soon: "Coming soon" },
  nav: {
    home: "Zolitaire.io home", games: "Games",
    solitaire: "Solitaire", spider: "Spider", spiderRest: " Solitaire", freecell: "FreeCell", pyramid: "Pyramid",
    spades: "Spades", hearts: "Hearts", all: "All", allRest: " Games",
  },
  footer: {
    site: "Site", allGames: "All Games", howToPlay: "How to play", about: "About", privacy: "Privacy", terms: "Terms",
    copy: "Free solitaire and card games, no download, no sign-up.",
  },
  promo: {
    label: "Our other games", play: "Play",
    tags: { tiles: "Join the tiles and reach 2048", snake: "The classic Snake game", playwords: "Daily Word, Hangman and more", cards: "Cartoon-style card games" },
  },
  page: {
    moreGames: "More free games",
    faq: "Frequently asked questions",
    guideAsk: "Want the full rules, setup, scoring and strategy?",
    guideCta: (name: string) => `Read our complete guide: how to play ${name}`,
    home: "Home", guides: "Guides", breadcrumb: "Breadcrumb",
    howToPlay: (name: string) => `How to play ${name}`,
    playFree: (name: string) => `Play ${name} free`,
    questions: (name: string) => `${name} questions`,
    ready: "Ready to play?",
    readyText: "Everything here works in the free online game: no download, no sign-up, on any screen.",
    updated: "Updated",
    notFound: "Page not found",
    notFoundText: "That page doesn't exist.",
    notFoundLink: "Play Solitaire",
    notFoundEnd: " instead.",
  },
  groups: { "Solitaire games": "Solitaire games", "Card games": "Card games", "Other games": "Other games" },
  games: {
    "/": { name: "Solitaire Turn 1", blurb: "Classic Klondike, one card at a time." },
    "/solitaire-turn-3": { name: "Solitaire Turn 3", blurb: "Klondike drawing three cards at a time." },
    "/spider-solitaire": { name: "Spider Solitaire", blurb: "Build full suits from King to Ace." },
    "/spider-solitaire-2-suits": { name: "Spider Solitaire 2 Suits", blurb: "Spider with hearts and spades." },
    "/spider-solitaire-4-suits": { name: "Spider Solitaire 4 Suits", blurb: "The hardest Spider: all four suits." },
    "/freecell": { name: "FreeCell", blurb: "Four free cells, almost every deal winnable." },
    "/freecell-3-cells": { name: "FreeCell 3 Cells", blurb: "FreeCell with one free cell fewer." },
    "/freecell-2-cells": { name: "FreeCell 2 Cells", blurb: "Two free cells: a real test of planning." },
    "/freecell-1-cell": { name: "FreeCell 1 Cell", blurb: "One free cell: FreeCell for experts." },
    "/pyramid-solitaire": { name: "Pyramid Solitaire", blurb: "Pair cards that add up to 13." },
    "/tripeaks-solitaire": { name: "TriPeaks Solitaire", blurb: "Clear three peaks, one card higher or lower." },
    "/golf-solitaire": { name: "Golf Solitaire", blurb: "Clear seven columns, one card higher or lower." },
    "/putt-putt-solitaire": { name: "Putt Putt Solitaire", blurb: "Golf where Kings and Aces connect." },
    "/spades": { name: "Spades", blurb: "Bid your tricks with a partner. Spades are always trump." },
    "/hearts": { name: "Hearts", blurb: "Avoid hearts and the Queen of Spades, or shoot the moon." },
    "/mahjong": { name: "Mahjong", blurb: "Match pairs of free tiles to clear the board." },
    "/snake": { name: "Snake", blurb: "Eat, grow and don't hit your tail." },
    "/daily-word": { name: "Daily Word", blurb: "One new word puzzle every day." },
    "/2048": { name: "2048", blurb: "Slide and merge tiles to reach 2048." },
  } as Record<string, GameText>,
  /** The game a guide is about, as the guide names it: "How to play Solitaire". */
  guideGame: {
    "/": "Solitaire", "/spider-solitaire": "Spider Solitaire", "/freecell": "FreeCell", "/pyramid-solitaire": "Pyramid Solitaire",
    "/tripeaks-solitaire": "TriPeaks Solitaire", "/golf-solitaire": "Golf Solitaire", "/spades": "Spades", "/hearts": "Hearts", "/mahjong": "Mahjong Solitaire",
  } as Record<string, string>,
  guides: {
    "/guides/how-to-play-solitaire": { title: "How to play Solitaire (Klondike)", blurb: "Setup, every rule, Turn 1 vs Turn 3 and strategies that win more games." },
    "/guides/how-to-play-spider-solitaire": { title: "How to play Spider Solitaire", blurb: "Two decks, ten columns, and how 1, 2 and 4 suit games differ." },
    "/guides/how-to-play-freecell": { title: "How to play FreeCell", blurb: "Free cells, moving runs, and planning a win from the first move." },
    "/guides/how-to-play-pyramid-solitaire": { title: "How to play Pyramid Solitaire", blurb: "Pairs that add up to 13, the stock and waste, and clearing the top." },
    "/guides/how-to-play-tripeaks-solitaire": { title: "How to play TriPeaks Solitaire", blurb: "One card up or down, the three peaks, King–Ace wrap and building long runs." },
    "/guides/how-to-play-golf-solitaire": { title: "How to play Golf Solitaire", blurb: "One card up or down, seven open columns, Putt Putt and scoring like golf." },
    "/guides/how-to-play-spades": { title: "How to play Spades", blurb: "Bidding with your partner, bidding 0 (Nil), scoring and bags." },
    "/guides/how-to-play-hearts": { title: "How to play Hearts", blurb: "Passing, the Queen of Spades, breaking hearts and shooting the moon." },
    "/guides/how-to-play-mahjong": { title: "How to play Mahjong Solitaire", blurb: "Free tiles, the tile suits, winds and dragons, and clearing the board." },
  } as Record<string, { title: string; blurb: string }>,
  figures: {
    "solitaire-layout": {
      alt: "Solitaire (Klondike) table layout with the stock, waste, four foundations and seven tableau columns labelled",
      caption: "The Solitaire table: stock and waste top left, the four foundations top right, and the seven tableau columns below.",
    },
    "solitaire-turn-3-waste": {
      alt: "Solitaire Turn 3 table with three cards fanned on the waste pile, where only the top card can be played",
      caption: "In Turn 3, three cards are turned onto the waste at a time. Only the top one, on the right, can be played.",
    },
    "spider-layout": {
      alt: "Spider Solitaire table layout with the stock of 5 deals, eight spaces for completed suits and ten tableau columns labelled",
      caption: "The Spider Solitaire table: the stock holds five deals of ten cards, completed suits go top right, and you play in the ten columns.",
    },
    "freecell-layout": {
      alt: "FreeCell table layout with the four free cells, four foundations and eight tableau columns labelled",
      caption: "The FreeCell table: four free cells top left, four foundations top right, and all 52 cards face up in eight columns.",
    },
    "pyramid-layout": {
      alt: "Pyramid Solitaire table with the 28-card pyramid, stock, waste and discard pile labelled",
      caption: "The Pyramid Solitaire table: a 28-card pyramid, with the stock and waste top left and removed pairs on the discard pile.",
    },
    "tripeaks-layout": {
      alt: "TriPeaks Solitaire table with the three peaks of face-down cards, the bottom row of ten face-up cards, the stock and the waste labelled",
      caption: "The TriPeaks table: three peaks of 18 face-down cards over a row of ten face up, with the stock and the waste below.",
    },
    "golf-layout": {
      alt: "Golf Solitaire table with seven face-up columns of five cards, the stock and the waste labelled",
      caption: "The Golf Solitaire table: seven columns of five cards, all face up, with the stock and the waste below.",
    },
  } as Record<string, Figure>,
  table: {
    game: (title: string) => `${title} game`,
    loading: "Shuffling the deck…", loadingTiles: "Shuffling the tiles…",
    newGame: "New game", restart: "Restart", undo: "Undo", hint: "Hint", cardBack: "Card back", characters: "Characters",
    logo: "Logo", logoShow: "Show the logo on the card backs", logoHide: "Hide the logo on the card backs",
    soundOn: "Turn sound on", soundOff: "Turn sound off",
    moves: "Moves", time: "Time", howToPlay: "How to play",
    noMovesLeft: "No moves left", noMovesTip: "No moves left. Try Undo or a new game.",
    close: "Close", won: "You won!", wonLine: (moves: number, time: string) => `${moves} moves in ${time}`, dealAgain: "Deal again",
    stock: "Stock", undos: "Undos", freeCells: "Free cells", deals: "Deals", tiles: "Tiles", pairs: "Pairs",
    autoFinish: "Auto finish", shuffle: "Shuffle",
    draw: "Draw", turn1: "Turn 1", turn3: "Turn 3",
    cells: "Free cells", cellTab: (n: number) => (n === 1 ? "1 cell" : `${n} cells`),
    suits: "Suits", suitTab: (n: number) => (n === 1 ? "1 suit" : `${n} suits`),
    dealsLeft: (n: number) => `${n} deals left`, noDeals: "No deals left",
    needCard: "Every column needs a card before you can deal.",
    passes: "Passes through the deck", passTab: (n: number) => (n === 1 ? "1 pass" : `${n} passes`), unlimited: "Unlimited",
    gameTo: "Game to", pointsTab: (n: number) => `${n} points`,
    mjShuffle: "No pairs left. Shuffle the tiles, or undo.",
    mjStuck: "No pairs left, and these tiles can't be shuffled into a winnable layout. Undo or start a new game.",
    blocked: (tile: string) => `${tile}, blocked`,
  },
  pickers: {
    cardBack: "Card back", characters: "Characters", left: "Left", across: "Across", right: "Right", partner: "Partner",
    swaps: " (swaps seats)", done: "Done",
    backs: {
      "red-lattice": "Red diamonds", "blue-lattice": "Blue diamonds", "navy-gold": "Navy diamonds", "black-red-check": "Red check",
      "purple-waves": "Purple waves", "teal-sunburst": "Teal rays", "plain-red": "Plain red", "green-felt": "Green diamonds",
    } as Record<string, string>,
    about: {
      robert: "Retired teacher", sophie: "Architect", daniel: "Chef", margaret: "Bridge club champion",
      james: "Fisherman", priya: "Doctor", hiroshi: "Watchmaker", elena: "Painter",
    } as Record<string, string>,
    /** The characters' names in the language's own script (ロバート, 로버트, 罗伯特). Latin-script languages leave it empty. */
    names: {} as Record<string, string>,
  },
  tiles: {
    honours: { E: "East wind", S: "South wind", W: "West wind", N: "North wind", R: "Red dragon", G: "Green dragon", B: "White dragon" } as Record<string, string>,
    suits: { m: "Characters", p: "Dots", s: "Bamboo" } as Record<string, string>,
    name: (n: string, suit: string) => `${n} of ${suit}`,
  },
  cards: {
    ranks: ["", "Ace", "2", "3", "4", "5", "6", "7", "8", "9", "10", "Jack", "Queen", "King"],
    suits: { S: "spades", H: "hearts", D: "diamonds", C: "clubs" } as Record<Suit, string>,
    name: (rank: string, suit: string) => `${rank} of ${suit}`,
  },
  tricks: {
    you: "You", us: "Us", them: "Them",
    dealing: "Dealing the cards…",
    youTake: (pts: string) => `You take the trick${pts}.`,
    takes: (name: string, pts: string) => `${name} takes the trick${pts}.`,
    withPoints: (n: number) => `, with ${n} ${n === 1 ? "point" : "points"}`,
    endOfHand: (n: number) => `End of hand ${n}`,
    follow: "Your turn. Follow suit if you can.",
    lead: "Your lead.",
    leadNoSpades: "Your lead. Spades can't be led until one has been played.",
    leadNoHearts: "Your lead. Hearts can't be led until one has been played.",
    toPlay: (name: string) => `${name} to play…`,
    bidding: (name: string) => `${name} is bidding…`,
    bidAsk: "Your bid: how many tricks will you take?",
    bidTitle: "Your bid",
    partnerAfter: (p: string) => `${p}, your partner, bids after you.`,
    partnerBid: (p: string, b: string) => `${p}, your partner, bid ${b}.`,
    handLooks: (n: number) => `Your hand looks good for about ${n}.`,
    bidLabel: (b: string) => `Bid ${b}`,
    nilTitle: "Take no tricks at all: +100 if you do, −100 if you take any",
    spadesHead: ["", "Bid", "Won", "Points"],
    nilMade: (name: string) => `${name} bid 0 and took no tricks: +100.`,
    nilFailed: (name: string) => `${name} bid 0 but took a trick: −100.`,
    bagPenalty: (team: string) => `${team}: 10 bags, −100.`,
    nextHand: "Next hand",
    usWin: (partner: string) => `You and ${partner} win the match!`,
    themWin: (a: string, b: string) => `${a} and ${b} win the match.`,
    seatBidding: "bidding…",
    seatBid: (b: string, won: number) => `bid ${b} · won ${won}`,
    dealer: "dealer",
    bagsNote: (a: number, b: number, target: number) => `bags ${a}–${b} · game to ${target}`,
    gameToNote: (target: number) => `game to ${target}`,
    hand: (n: number) => `Hand ${n}`,
    scores: "Scores", scoresTitle: "Scores, hand by hand", handCol: "Hand", noHands: "No hands played yet.", total: "Total",
    cardCount: (n: number) => `${n} cards`,
    play: (card: string) => `Play the ${card}`,
    pickToPass: (card: string) => `Pick the ${card} to pass`,
    ways: { left: "left", right: "right", across: "across", hold: "" } as Record<Way, string>,
    passAsk: (way: string, name: string) => `Pick 3 cards to pass ${way}, to ${name}.`,
    passedYou: (name: string) => `${name} passed you the cards outlined in gold.`,
    have2c: "You have the 2 of clubs, so you lead it.",
    noPassing: "No passing this hand. The 2 of clubs leads.",
    picked: (n: number, of: number) => `${n} of ${of} picked`,
    passTo: (name: string) => `Pass to ${name}`,
    heartsHead: ["", "This hand", "Total"],
    youMoon: "You shot the moon: 26 points to everyone else!",
    moon: (name: string) => `${name} shot the moon: 26 points to everyone else!`,
    matchEnds: (t: number) => `The match ends when someone reaches ${t}. Lowest score wins.`,
    youWinMatch: "You win the match!",
    winsMatch: (name: string) => `${name} wins the match.`,
    pts: (n: number) => `${n} ${n === 1 ? "pt" : "pts"}`,
  },
  /** TriPeaks' King–Ace setting. Optional: only the languages TriPeaks is translated into have it. */
  wrap: { label: "King and Ace", on: "K–A wrap on", off: "K–A wrap off" },
  golf: { title: "Golf", label: "Golf rules", classic: "Golf", puttPutt: "Putt Putt", left: "Cards left" },
  contact: {
    name: "Name", optional: "(optional)", message: "Message", send: "Send message", sending: "Sending…",
    sent: "Message sent.", thanks: "Thank you for writing in.", error: "Sorry, the message couldn't be sent. Please try again.",
  },
};

/** The shape every language's interface text follows. */
export type Ui = Omit<typeof en, "wrap" | "golf"> & { wrap?: typeof en.wrap; golf?: typeof en.golf };
