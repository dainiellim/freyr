import type { Metadata } from "next";
import { alternates, openGraph } from "@/i18n/locales";
import Link from "next/link";
import GuideArticle from "@/components/GuideArticle";
import GuideFigure from "@/components/GuideFigure";
import type { Faq } from "@/components/GamePage";

const PATH = "/guides/how-to-play-golf-solitaire";
const TITLE = "How to Play Golf Solitaire: Rules and Strategy";
const DESCRIPTION =
  "Learn how to play Golf Solitaire: the seven-column layout, playing one card up or down, the stock, Putt Putt rules, golf-style scoring and strategies to win.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: alternates("en", PATH),
  openGraph: openGraph("en", PATH, { type: "article", title: TITLE, description: DESCRIPTION }),
};

const FAQ: Faq[] = [
  {
    q: "Which cards can be played in Golf Solitaire?",
    a: "Only the card at the bottom of each column, and only if it's one rank above or below the top card of the waste. Suit and colour are ignored.",
  },
  {
    q: "What happens to a King in Golf Solitaire?",
    a: "In classic Golf, only a Queen can follow a King, so Kings often end a run. In Putt Putt an Ace can follow too. In the strict Dead King variant nothing can be played on a King.",
  },
  {
    q: "How many cards are in the stock?",
    a: "Sixteen, after the 35-card layout and the first waste card. You turn them one at a time and there's no second pass.",
  },
  {
    q: "How is Golf Solitaire scored?",
    a: "Each card left in the columns is one stroke. If you clear the layout, each card left in the stock is a stroke under par. The lowest total over nine or eighteen deals wins.",
  },
  {
    q: "What's the difference between Golf and Putt Putt Solitaire?",
    a: "Only the King–Ace rule. Putt Putt lets Kings and Aces connect, so runs can wrap around; classic Golf doesn't. Putt Putt is the easier of the two.",
  },
  {
    q: "Is Golf Solitaire the same as TriPeaks?",
    a: "No, though both build one pile up or down by one rank. In Golf every card starts face up in seven columns of five; in TriPeaks 18 of the 28 table cards start face down in three peaks.",
  },
];

export default function Page() {
  return (
    <GuideArticle path={PATH} game="/golf-solitaire" headline={TITLE} description={DESCRIPTION} published="2026-12-04" faq={FAQ}>
      <p className="lead">
        Golf Solitaire is a one-player card game where you clear seven open columns by building a single pile one rank up
        or down. It&apos;s simple to learn, every card is visible, and like real golf the aim is the lowest score.
      </p>

      <h2>The objective</h2>
      <p>
        Move all 35 cards from the layout onto the waste pile. If you can&apos;t, finish with as few cards left as
        possible: each one is a stroke on your scorecard.
      </p>

      <h2>How to set up Golf Solitaire</h2>
      <ol>
        <li>Shuffle a standard 52-card deck.</li>
        <li>Deal seven columns of five cards, all face up and overlapping so you can see every card. That&apos;s 35 cards.</li>
        <li>Turn the next card face up beside the deck. This starts the <strong>waste</strong> (some books call it the foundation).</li>
        <li>The remaining 16 cards, face down, are the <strong>stock</strong>.</li>
      </ol>
      <GuideFigure name="golf-layout" />

      <h2>The rules</h2>
      <h3>Which card you can play</h3>
      <p>
        At any moment, seven cards are available: the uncovered card at the bottom of each column. One of them can go on
        the waste when its rank is exactly one above or one below the waste card. On a 6, any 5 or any 7 will do, whatever
        its suit. Playing a card uncovers the one above it in that column.
      </p>
      <h3>Building a run</h3>
      <p>
        The card you play becomes the new waste card, so you can keep going, changing direction whenever you like. With a
        4 on the waste, a run of 5, 6, 5, 4, 3 is fine.
      </p>
      <h3>Drawing from the stock</h3>
      <p>
        When none of the seven available cards fits, turn the top stock card face up onto the waste and carry on from
        there. The stock is used only once.
      </p>
      <h3>Kings and Aces</h3>
      <table className="compare">
        <thead>
          <tr><th></th><th>Classic Golf</th><th>Putt Putt</th><th>Dead King Golf</th></tr>
        </thead>
        <tbody>
          <tr><td>On a King</td><td>Queen</td><td>Queen or Ace</td><td>Nothing</td></tr>
          <tr><td>On an Ace</td><td>2</td><td>2 or King</td><td>2</td></tr>
          <tr><td>Difficulty</td><td>Hard</td><td>Easier</td><td>Hardest</td></tr>
        </tbody>
      </table>
      <p>
        On Zolitaire you can play <Link href="/golf-solitaire">classic Golf</Link> or{" "}
        <Link href="/putt-putt-solitaire">Putt Putt Solitaire</Link>, and switch between them with the tabs above the
        table.
      </p>
      <h3>End of the game</h3>
      <p>
        The game ends when the layout is empty, which is a win, or when the stock has run out and no available card fits
        the waste. Then you count what&apos;s left.
      </p>

      <h2>Scoring Golf Solitaire</h2>
      <p>
        Golf is scored like the sport. A deal is one hole, and a round is usually nine holes, though some players go the
        full eighteen.
      </p>
      <ul>
        <li><strong>Cards left in the layout:</strong> one stroke each. Finishing with 4 cards left scores 4.</li>
        <li><strong>Layout cleared:</strong> each card still in the stock is a stroke under par. Clearing it with 3 stock cards to spare scores −3.</li>
        <li><strong>The round:</strong> add up the holes. The lowest total wins, so a good round of nine can finish near zero or below.</li>
      </ul>
      <p>
        Keeping score this way means a hard deal isn&apos;t a loss, just a bogey, which is part of what makes Golf
        relaxing to play.
      </p>

      <h2>Golf Solitaire strategy</h2>
      <h3>Map the runs before your first move</h3>
      <p>
        With every card face up, Golf is closer to a puzzle than most solitaires. Before playing, follow the possible
        chains from the waste card through the seven available cards and the cards just above them. The best first move is
        the start of the longest chain you can find.
      </p>
      <h3>Pick the column, not just the card</h3>
      <p>
        Two columns often offer a card of the same rank. Take the one from the column that holds more cards, or that
        hides a rank you&apos;re short of. Short columns can wait, since their cards come free quickly anyway.
      </p>
      <h3>Treat Kings and Aces as walls</h3>
      <p>
        In classic Golf, a King on the waste lets only a Queen through. Try to play Kings when a Queen is ready to follow,
        or at the end of a run when you were going to draw anyway. The same goes for Aces and 2s.
      </p>
      <h3>Count the ranks</h3>
      <p>
        Each rank has just four cards. If three 9s have gone, the last 8s and 10s on the table have fewer ways to be
        reached. Notice which ranks are running low and use them while they still connect.
      </p>
      <h3>Draw only when you must</h3>
      <p>
        The 16-card stock is your lifeline. Every stock card you save is a stroke off your score if you clear the layout,
        so draw only when none of the seven available cards can be played.
      </p>
      <h3>Replay with Undo</h3>
      <p>
        When a deal ends with cards left, undo back to a choice you made earlier and try the other line. In an open game
        like Golf, this is the quickest way to learn how far ahead to look.
      </p>

      <h2>Golf, the card game and its relatives</h2>
      <p>
        Golf Solitaire isn&apos;t the same as the multiplayer card game Golf, where players each hold a grid of four or six
        cards and swap for low ones. The solitaire is a classic patience game, and it shares its one-up-or-down rule with{" "}
        <Link href="/tripeaks-solitaire">TriPeaks Solitaire</Link>, which hides most of its cards face down in three peaks,
        and in Black Hole, where cards from fans of three are played onto one central pile.
      </p>

      <h2>Other games to try</h2>
      <p>
        For another open game where planning pays off, try <Link href="/freecell">FreeCell</Link>, or clear a pyramid of
        cards in pairs that add up to 13 in <Link href="/pyramid-solitaire">Pyramid Solitaire</Link>.
      </p>
    </GuideArticle>
  );
}
