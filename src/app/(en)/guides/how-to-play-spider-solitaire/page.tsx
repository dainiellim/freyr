import type { Metadata } from "next";
import { alternates, openGraph } from "@/i18n/locales";
import Link from "next/link";
import GuideArticle from "@/components/GuideArticle";
import GuideFigure from "@/components/GuideFigure";
import type { Faq } from "@/components/GamePage";

const PATH = "/guides/how-to-play-spider-solitaire";
const TITLE = "How to Play Spider Solitaire: Rules and Strategy";
const DESCRIPTION =
  "Learn how to play Spider Solitaire: the two-deck setup, every rule, how 1, 2 and 4 suit games differ, and strategies to clear the table more often.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: alternates("en", PATH),
  openGraph: openGraph("en", PATH, { type: "article", title: TITLE, description: DESCRIPTION }),
};

const FAQ: Faq[] = [
  {
    q: "How many cards are in Spider Solitaire?",
    a: "104: two full decks. In 1 suit Spider all 104 cards are spades, in 2 suits they're spades and hearts, and in 4 suits it's two ordinary decks.",
  },
  {
    q: "Can you deal from the stock with an empty column?",
    a: "No. Every column needs at least one card before you can deal the next row of ten. Fill the gap with any card or run first.",
  },
  {
    q: "Do completed suits have to be one suit?",
    a: "Yes. A run is only removed when it goes from King down to Ace in a single suit. Mixed-suit runs can be built, but they never leave the table.",
  },
  {
    q: "Can you move a run of mixed suits?",
    a: "No. You can place any card on a card one rank higher, whatever its suit, but you can only pick up a run that is all one suit.",
  },
  {
    q: "What are the odds of winning Spider Solitaire?",
    a: "Most 1 suit games can be won with careful play, 2 suits is a real challenge, and 4 suits is hard even for experienced players. Unlimited undo, as here, raises the odds a lot.",
  },
  {
    q: "Why is it called Spider Solitaire?",
    a: "A spider has eight legs, and you win by building eight complete suits.",
  },
];

export default function Page() {
  return (
    <GuideArticle path={PATH} game="/spider-solitaire" headline={TITLE} description={DESCRIPTION} published="2026-11-30" faq={FAQ}>
      <p className="lead">
        Spider Solitaire is played with two decks and ten columns. Instead of sorting cards onto foundations, you build
        complete suits inside the columns, from King down to Ace, and each finished suit leaves the table. Here&apos;s
        everything you need to know, from the deal to winning a 4 suit game.
      </p>

      <h2>The objective</h2>
      <p>
        Build eight complete runs, each going from King down to Ace in one suit. A finished run is removed straight
        away. Remove all eight and you&apos;ve won.
      </p>

      <h2>How to set up Spider Solitaire</h2>
      <ol>
        <li>Shuffle two decks together: 104 cards.</li>
        <li>Deal ten columns. The first four get six cards each and the other six get five each: 54 cards in all.</li>
        <li>Turn the top card of every column face up. The rest stay face down.</li>
        <li>The other 50 cards form the <strong>stock</strong>: five deals of ten cards.</li>
      </ol>
      <GuideFigure name="spider-layout" />

      <h2>The rules</h2>
      <h3>Placing cards</h3>
      <p>
        Any card can go on a card one rank higher, whatever the suit: a 7 of hearts on an 8 of spades is fine. Only an
        Ace can&apos;t take anything.
      </p>
      <h3>Moving runs</h3>
      <p>
        You can pick up a single card, or a run of cards that is <strong>all one suit</strong> and goes down by one at
        a time. A run of mixed suits has to be taken apart card by card. That&apos;s why building in suit matters so much.
      </p>
      <h3>Empty columns</h3>
      <p>Any card or run can go into an empty column, not just a King. Empty columns are the most valuable thing in the game.</p>
      <h3>Turning cards over</h3>
      <p>When the face-up cards are moved off a column, the face-down card underneath turns over.</p>
      <h3>Dealing from the stock</h3>
      <p>
        When you&apos;re out of moves, deal from the stock: one new card face up on each of the ten columns. You can only
        deal when every column has at least one card.
      </p>
      <h3>Completing a suit</h3>
      <p>
        When a column ends in a full King-to-Ace run of one suit, the run is removed from the table. In Zolitaire it
        flies up to the completed-suits row on its own.
      </p>

      <h2>1 suit, 2 suits and 4 suits</h2>
      <table className="compare">
        <thead>
          <tr><th></th><th>1 suit</th><th>2 suits</th><th>4 suits</th></tr>
        </thead>
        <tbody>
          <tr><td>Suits in play</td><td>Spades only</td><td>Spades and hearts</td><td>All four</td></tr>
          <tr><td>Cards of each suit</td><td>104</td><td>52</td><td>26</td></tr>
          <tr><td>Difficulty</td><td>Easy to moderate</td><td>Challenging</td><td>Hard</td></tr>
          <tr><td>Best for</td><td>Learning the game</td><td>Most regular players</td><td>Experts</td></tr>
        </tbody>
      </table>
      <p>
        The rules are the same in all three. What changes is how often a card that fits by rank is also the right
        suit. With one suit every match is a suit match; with four, most aren&apos;t, so runs get blocked and have to be
        sorted out.{" "}
        Play <Link href="/spider-solitaire">1 suit</Link>, <Link href="/spider-solitaire-2-suits">2 suits</Link> or{" "}
        <Link href="/spider-solitaire-4-suits">4 suits</Link>.
      </p>

      <h2>Strategies to win at Spider Solitaire</h2>
      <h3>Build in suit whenever you can</h3>
      <p>
        If a 6 could go on two different 7s, choose the one of the same suit. A same-suit run can move as one later; a
        mixed run is stuck where it is.
      </p>
      <h3>Turn over hidden cards early</h3>
      <p>
        The 44 face-down cards are what makes the game hard. Prefer moves that reveal a card, and work on the columns
        with the most hidden cards.
      </p>
      <h3>Empty a column, then use it well</h3>
      <p>
        An empty column lets you take a mixed run apart, swap the order of cards or park a King. Don&apos;t fill it with
        the first card that comes along: use it as a workspace, then put a King-led run there.
      </p>
      <h3>Put high cards in place before the next deal</h3>
      <p>
        Each deal drops a card on every column, possibly on top of a run you were building. Before you deal, finish the
        moves you can, so new cards land where they do the least harm.
      </p>
      <h3>Don&apos;t be afraid of the stock too early</h3>
      <p>
        If you&apos;ve run out of useful moves, dealing is often better than shuffling cards back and forth. But do fill
        every empty column first, since you&apos;ll have to anyway.
      </p>
      <h3>Undo is your friend</h3>
      <p>
        In 4 suits especially, you can&apos;t see far enough ahead to know every move is right. Try a line of play; if
        it blocks you in, undo and try another.
      </p>

      <h2>A short history</h2>
      <p>
        Spider has been played since at least the 1940s, and was a favourite of players who found Klondike too dependent
        on luck. It became hugely popular when Microsoft added it to Windows in the late 1990s, and today it&apos;s one
        of the most-played solitaire games online.
      </p>
    </GuideArticle>
  );
}
