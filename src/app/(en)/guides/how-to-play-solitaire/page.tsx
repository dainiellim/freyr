import type { Metadata } from "next";
import { alternates, openGraph } from "@/i18n/locales";
import Link from "next/link";
import GuideArticle from "@/components/GuideArticle";
import GuideFigure from "@/components/GuideFigure";
import type { Faq } from "@/components/GamePage";

const PATH = "/guides/how-to-play-solitaire";
const TITLE = "How to Play Solitaire: Turn 1 & Turn 3 Rules";
const DESCRIPTION =
  "Klondike Solitaire rules for Turn 1 (Draw 1) and Turn 3 (Draw 3): the deal, every rule, how the stock works in each, scoring and winning strategy.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: alternates("en", PATH),
  openGraph: openGraph("en", PATH, { type: "article", title: TITLE, description: DESCRIPTION }),
};

const FAQ: Faq[] = [
  {
    q: "What are the basic rules of Solitaire?",
    a: "Build four foundations up by suit from Ace to King. In the seven tableau columns, stack cards down in alternating colours (a red 6 on a black 7). Only Kings go into empty columns, and you turn cards from the stock when you run out of moves.",
  },
  {
    q: "How many cards are dealt to the tableau in Solitaire?",
    a: "28 cards go into the tableau: one in the first column, two in the second, up to seven in the last, with only the bottom card of each column face up. The other 24 cards make the stock.",
  },
  {
    q: "Can you move cards back from the foundation?",
    a: "Yes. The top card of a foundation can come back down to the tableau if it fits there. It's sometimes the only way to give a lower card somewhere to land.",
  },
  {
    q: "What percentage of Solitaire games can be won?",
    a: "Estimates for Turn 1 Klondike with unlimited passes put the share of winnable deals at around 80% or more, though players without undo usually win far fewer. Turn 3 is harder, and fewer deals are won.",
  },
  {
    q: "Is Solitaire a game of skill or luck?",
    a: "Both. The deal decides whether a game can be won at all, but within a winnable deal good choices make a big difference: which card to free first, when to empty a column and which King to put in it.",
  },
  {
    q: "Why is Solitaire also called Patience?",
    a: "In Britain and much of Europe, card games for one player are called patience games. Klondike is the best known of them, so many people simply call it Patience.",
  },
];

export default function Page() {
  return (
    <GuideArticle path={PATH} game="/" headline={TITLE} description={DESCRIPTION} published="2026-11-30" faq={FAQ}>
      <p className="lead">
        Solitaire (also called Klondike or Patience) comes in two forms: Turn 1, the relaxed one, and Turn 3, the classic challenge. This guide covers the deal, every rule, what changes about the stock between the two, and the strategies that turn a losing deal into a win.
      </p>

      <h2>The objective</h2>
      <p>
        Move all 52 cards onto the four <strong>foundations</strong>. Each foundation holds one suit, built in order
        from Ace up to King. When all four foundations are complete, you win.
      </p>

      <h2>How to set up Solitaire</h2>
      <p>You need one standard 52-card deck with the jokers removed. Shuffle well, then:</p>
      <ol>
        <li>Deal seven cards in a row from left to right. Turn the first one face up and leave the other six face down.</li>
        <li>Starting on the second column, deal another row of six cards on top of the first: face up on the second column, face down on the rest.</li>
        <li>Keep going, one card fewer each row, turning the first card of each row face up. You end with seven columns of one to seven cards, 28 cards in all, each with one face-up card on the bottom.</li>
        <li>Put the 24 cards left face down at the top left. This is the <strong>stock</strong>.</li>
        <li>Leave room for a <strong>waste</strong> pile next to the stock and for four foundations at the top right.</li>
      </ol>
      <GuideFigure name="solitaire-layout" />

      <h2>The parts of the table</h2>
      <ul>
        <li><strong>Tableau:</strong> the seven columns where most of the play happens.</li>
        <li><strong>Stock:</strong> the face-down pile you draw from when you're out of moves.</li>
        <li><strong>Waste:</strong> where cards drawn from the stock land. Only its top card can be played.</li>
        <li><strong>Foundations:</strong> four piles, one for each suit, running Ace to King.</li>
      </ul>

      <h2>The rules, step by step</h2>
      <h3>1. Build down in alternating colours</h3>
      <p>
        In the tableau, a card can go on a card one rank higher of the opposite colour: a red 9 on a black 10, then a
        black 8 on the red 9. Suits don&apos;t matter here, only colour.
      </p>
      <h3>2. Move runs together</h3>
      <p>
        A run of face-up cards in the right order can move as one, as long as its top card fits where it lands. You can
        also move just the bottom part of a run.
      </p>
      <h3>3. Turn over hidden cards</h3>
      <p>
        When you move the last face-up card off a column, turn the face-down card below it over. Freeing these hidden
        cards is the heart of the game.
      </p>
      <h3>4. Only Kings fill empty columns</h3>
      <p>An empty column can take a King, or a run that starts with a King, and nothing else.</p>
      <h3>5. Draw from the stock</h3>
      <p>
        When you&apos;re stuck, turn cards from the stock onto the waste. Whatever card is on top of the waste can go onto a column or up to a foundation. When the stock runs out, turn the waste over to make a new stock.
      </p>
      <h3>6. Build the foundations up by suit</h3>
      <p>
        Each Ace starts a foundation. Then the 2 of the same suit, the 3 and so on up to the King. A foundation card can
        also come back down to the tableau if you need it there.
      </p>

      <h2>Turn 1 vs Turn 3</h2>
      <p>
        The one rule that changes most between versions is how many cards you turn from the stock. In{" "}
        <Link href="/">Turn 1</Link> (also called Draw 1) you turn one card at a time and every stock card can be played. In{" "}
        <Link href="/solitaire-turn-3">Turn 3</Link> (Draw 3) you turn three at a time and only the top one is playable, so
        the two cards under it are out of reach until you play it. Turn 3 is the classic challenge; Turn 1 is the
        relaxed game.
      </p>
      <GuideFigure name="solitaire-turn-3-waste" />

      <h2>Scoring</h2>
      <p>
        Klondike has no single official score. Most computer versions count moves and time, and the classic Windows
        version gave points for each card played to a foundation. In Zolitaire we keep it simple: a win is a win, and
        your moves, time and win rate are shown so you can beat your own best.
      </p>

      <h2>Strategies to win more games</h2>
      <h3>Free the hidden cards first</h3>
      <p>
        Every face-down card is information you don&apos;t have. When two moves look equal, pick the one that turns a card
        over. The longest columns, on the right, hide the most cards, so start working on them early.
      </p>
      <h3>Don&apos;t empty a column without a King to put there</h3>
      <p>
        An empty column only takes a King. If you clear one with no King ready, you&apos;ve spent moves for a space you
        can&apos;t use yet.
      </p>
      <h3>Pick the right King</h3>
      <p>
        If you have a choice of Kings for an empty column, look at what&apos;s waiting. A red Queen needs a black King;
        a black Queen needs a red one.
      </p>
      <h3>Don&apos;t rush cards to the foundations</h3>
      <p>
        Aces and 2s should go up at once. Higher cards can be more useful in the tableau, where they give lower cards of
        the other colour somewhere to go. Move them up when nothing needs them.
      </p>
      <h3>Keep both colours in reach</h3>
      <p>
        Building one long column of alternating colours is great, but avoid burying all the cards of one colour. If
        every black 7 is stuck, no red 6 can move.
      </p>
      <h3>Know what&apos;s in the stock</h3>
      <p>
        In Turn 1, go through the stock once before you break up a column: you&apos;ll know which cards are coming. In
        Turn 3, play from the waste carefully, since each card you play changes which cards come up next time.
      </p>
      <h3>Use undo to explore</h3>
      <p>
        When a choice could go either way, try one and undo if it leads nowhere. Undo is unlimited here, and using it
        well is part of playing well.
      </p>

      <h2>A short history of Solitaire</h2>
      <p>
        Patience games were played in Europe from at least the late 1700s. Klondike is usually said to take its name
        from the Klondike Gold Rush in Canada at the end of the 1890s, and by the 20th century it was the best-known
        patience game of all. It reached a huge audience in 1990, when Microsoft included Solitaire with Windows 3.0,
        partly to teach people to use a mouse by dragging and dropping cards.
      </p>

      <h2>Other solitaire games to try</h2>
      <ul>
        <li><Link href="/spider-solitaire">Spider Solitaire</Link>: two decks, ten columns, build full suits from King to Ace.</li>
        <li><Link href="/freecell">FreeCell</Link>: every card face up, with four free cells to work with.</li>
        <li><Link href="/pyramid-solitaire">Pyramid Solitaire</Link>: remove pairs that add up to 13.</li>
      </ul>
    </GuideArticle>
  );
}
