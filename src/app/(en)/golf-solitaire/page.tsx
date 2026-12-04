import type { Metadata } from "next";
import { alternates, openGraph } from "@/i18n/locales";
import Link from "next/link";
import GamePage from "@/components/GamePage";
import type { Faq } from "@/components/GamePage";
import GuideFigure from "@/components/GuideFigure";
import Golf from "@/games/golf/Golf";

const TITLE = "Golf Solitaire – Play the Card Game Free Online";
const DESCRIPTION =
  "Play Golf Solitaire free online: clear seven columns by playing cards one higher or lower onto the waste. Classic rules, undo and hints, no download or sign-up.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: alternates("en", "/golf-solitaire"),
  openGraph: openGraph("en", "/golf-solitaire", { title: TITLE, description: DESCRIPTION }),
};

const FAQ: Faq[] = [
  {
    q: "How do you play Golf Solitaire?",
    a: "Play the bottom card of any column onto the waste pile if it's one rank higher or lower than the waste card, whatever the suit. When nothing fits, turn the next card from the stock. Clear all 35 cards from the seven columns to win.",
  },
  {
    q: "Can you play a King on an Ace in Golf Solitaire?",
    a: "Not in classic Golf: the ranks stop at King and at Ace. A Queen can still go on a King, and a 2 on an Ace. If you want Kings and Aces to connect, play Putt Putt Solitaire, the easier version with K–A wrap.",
  },
  {
    q: "Why is it called Golf?",
    a: "Because, like golf, the lowest score wins. Each card left on the table when you run out of moves counts as a stroke, and traditionally you play nine deals, or holes, and add up your score.",
  },
  {
    q: "Is Golf Solitaire hard?",
    a: "Classic Golf is one of the harder simple solitaires: the stock goes round only once and Kings and Aces block runs, so many deals can't be cleared completely. A low score is still a good game.",
  },
  {
    q: "Is this the Golf card game you play with friends?",
    a: "No. That's a different game for two or more players, where each player has a grid of four or six cards and tries to swap in low cards. Golf Solitaire is a one-player patience game with seven columns.",
  },
  {
    q: "Is Golf Solitaire free?",
    a: "Yes. Play as many games as you like in your browser, on a phone, tablet or computer, with no download and no account.",
  },
];

export default function Page() {
  return (
    <GamePage path="/golf-solitaire" name="Golf Solitaire" description={DESCRIPTION} faq={FAQ} game={<Golf wrap={false} />}>
      <h1>Play Golf Solitaire online for free</h1>
      <p className="lead">
        Golf Solitaire is a quick, open game of planning: every card is face up from the start. Play cards one rank higher
        or lower onto the waste pile, clear the seven columns, and keep your score low, just like a round of golf.
      </p>

      <h2>How to play Golf Solitaire</h2>
      <h3>Objective</h3>
      <p>Clear all 35 cards from the seven columns, or leave as few as you can.</p>
      <h3>Setup</h3>
      <p>
        35 cards are dealt face up into seven columns of five. The next card is turned face up as the first waste card, leaving 16 face-down cards in the stock.
      </p>
      <GuideFigure name="golf-layout" />
      <h3>Rules</h3>
      <ul>
        <li>Only the bottom card of each column can be played.</li>
        <li>It goes on the waste when its rank is exactly one above or below the waste card: a 9 can follow any 8 or any 10.</li>
        <li>Suits and colours don&apos;t matter, and you can go up and down in one run: 4, 5, 6, 5, 4.</li>
        <li>King and Ace don&apos;t connect: on a King you can only play a Queen, and on an Ace only a 2.</li>
        <li>Stuck? Flip the top card of the stock onto the waste and play on from it. There&apos;s no second pass through the stock.</li>
      </ul>
      <h3>Controls</h3>
      <ul>
        <li>Tap or click a column&apos;s bottom card to send it to the waste, or drag it across. Tap the stock to draw.</li>
        <li><strong>Undo</strong> has no limit, and <strong>Hint</strong> points to a playable card, or to the stock when nothing fits.</li>
        <li>The <strong>Cards left</strong> counter is your score: lower is better.</li>
      </ul>

      <h2>Quick tips</h2>
      <ol>
        <li>
          <strong>Read the whole table first.</strong> Every card is face up, so you can plan a run before you play
          a single card. Golf rewards looking ahead more than any other simple solitaire.
        </li>
        <li>
          <strong>Go for the longest run.</strong> If the waste is a 7 and you see 8, 9, 10 at the bottom of three
          columns, play up. Every card in the run saves a draw from the stock.
        </li>
        <li>
          <strong>Dig into the deep stacks.</strong> When two cards fit, take the one whose column hides cards you
          need. A card buried at the top of a column can only come free once the four below it are gone.
        </li>
        <li>
          <strong>Clear Kings and Aces early.</strong> In classic Golf they&apos;re dead ends: only a Queen follows a
          King and only a 2 follows an Ace. Play them while their neighbours are still around.
        </li>
        <li>
          <strong>Don&apos;t rush the stock.</strong> With 16 cards and one pass, draw only when nothing on the table
          can be played.
        </li>
      </ol>

      <h2>Classic Golf or Putt Putt?</h2>
      <p>
        Use the tabs above the table to switch between the two rules. Classic Golf is the strict version on this page.{" "}
        <Link href="/putt-putt-solitaire">Putt Putt Solitaire</Link> lets Kings and Aces connect, so a run can go
        Q, K, A, 2, which makes many more deals winnable. Some sites call the two versions hard Golf and easy Golf.
      </p>
      <table className="compare">
        <thead>
          <tr><th></th><th>Classic Golf</th><th>Putt Putt</th></tr>
        </thead>
        <tbody>
          <tr><td>On a King</td><td>Queen only</td><td>Queen or Ace</td></tr>
          <tr><td>On an Ace</td><td>2 only</td><td>2 or King</td></tr>
          <tr><td>Difficulty</td><td>Harder, the classic rule</td><td>Easier</td></tr>
        </tbody>
      </table>
      <p>
        An even stricter version, Dead King Golf, doesn&apos;t let anything go on a King at all, not even a Queen. Here a
        Queen can always follow a King.
      </p>

      <h2>Scoring like golf</h2>
      <p>
        Golf Solitaire takes its name from its scoring. When the stock is empty and you&apos;re stuck, every card left in
        the columns is a stroke against you. Clear the table and you&apos;re under par: in the traditional rules, each
        card still in the stock counts as a stroke off your score. Players often play nine deals as nine holes and add
        them up, so one bad deal doesn&apos;t ruin a round. Our <Link href="/guides/how-to-play-golf-solitaire">guide to playing Golf Solitaire</Link> works through the scoring with examples.
      </p>

      <h2>Golf and its family</h2>
      <p>
        Golf is a traditional patience game, played with real cards long before computers. Other games use the same one-up-or-down rule: <Link href="/tripeaks-solitaire">TriPeaks Solitaire</Link> uses the same rule on three peaks of
        mostly face-down cards, and Black Hole plays every card onto one central pile. If you like Golf&apos;s open table
        and planning, try <Link href="/pyramid-solitaire">Pyramid Solitaire</Link> or{" "}
        <Link href="/freecell">FreeCell</Link>, where every card is also visible from the start.
      </p>
    </GamePage>
  );
}
