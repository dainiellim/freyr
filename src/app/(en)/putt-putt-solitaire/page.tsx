import type { Metadata } from "next";
import { alternates, openGraph } from "@/i18n/locales";
import Link from "next/link";
import GamePage from "@/components/GamePage";
import type { Faq } from "@/components/GamePage";
import Golf from "@/games/golf/Golf";

const TITLE = "Putt Putt Solitaire – Easy Golf Solitaire Free";
const DESCRIPTION =
  "Play Putt Putt Solitaire free online: Golf Solitaire where Kings and Aces connect, so runs wrap from King to Ace. Easier Golf with undo and hints, no sign-up.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: alternates("en", "/putt-putt-solitaire"),
  openGraph: openGraph("en", "/putt-putt-solitaire", { title: TITLE, description: DESCRIPTION }),
};

const FAQ: Faq[] = [
  {
    q: "What is Putt Putt Solitaire?",
    a: "Golf Solitaire with one rule changed: King and Ace count as one apart. You can play a King on an Ace and an Ace on a King, so runs never stop at the ends of the deck.",
  },
  {
    q: "Is Putt Putt easier than Golf Solitaire?",
    a: "Yes. In classic Golf, Kings and Aces are dead ends that break runs. In Putt Putt they're ordinary cards, so you get longer runs, need fewer stock cards, and clear the table far more often.",
  },
  {
    q: "Is Putt Putt the same as easy Golf?",
    a: "Usually, yes. Many sites call the King–Ace wrap rule easy Golf or relaxed Golf, and the strict rule hard Golf. The layout, the stock and the scoring are the same in both.",
  },
  {
    q: "Do suits matter in Putt Putt Solitaire?",
    a: "No. Only rank counts: on a 5 you can play any 4 or any 6, and on a King any Queen or any Ace.",
  },
  {
    q: "How do I score Putt Putt?",
    a: "Like golf: the cards left on the table are your strokes, so lower is better. Clear the table and any cards left in the stock take strokes off, putting you under par.",
  },
  {
    q: "Is Putt Putt Solitaire free?",
    a: "Yes. It's free to play in any browser, on a phone, tablet or computer, with no download and no account.",
  },
];

export default function Page() {
  return (
    <GamePage path="/putt-putt-solitaire" name="Putt Putt Solitaire" description={DESCRIPTION} faq={FAQ} game={<Golf wrap />}>
      <h1>Putt Putt Solitaire: easy Golf, free online</h1>
      <p className="lead">
        Putt Putt Solitaire is the friendlier way to play Golf Solitaire. The table, the stock and the scoring are the
        same, but Kings and Aces connect, so a run can roll straight from Queen to King to Ace to 2 and keep going.
      </p>

      <h2>How Putt Putt works</h2>
      <p>
        Seven columns of five cards are dealt face up, with one card on the waste and 16 in the stock. Any column&apos;s bottom card can go on the waste if it&apos;s one rank away from the top waste card; suits are ignored. When
        nothing fits, turn a card from the stock, which goes round once. The one difference from{" "}
        <Link href="/golf-solitaire">Golf Solitaire</Link> is the wrap:
      </p>
      <ul>
        <li>On a King you can play a Queen <strong>or an Ace</strong>.</li>
        <li>On an Ace you can play a 2 <strong>or a King</strong>.</li>
        <li>So runs like J, Q, K, A, 2, 3 or 3, 2, A, K, Q are allowed.</li>
      </ul>
      <p>
        Click a bottom card to play it, or drag it onto the waste, and click the stock to draw. <strong>Undo</strong> is
        unlimited, <strong>Hint</strong> points to a playable card (or the stock when nothing fits), and <strong>Cards left</strong> is your score.
      </p>

      <h2>Why the wrap matters so much</h2>
      <p>
        There are eight Kings and Aces in the deck. In classic Golf each one is a wall: once a King lands on the waste,
        only a Queen can follow, and after an Ace only a 2. A single unlucky King from the stock can end a long run. In
        Putt Putt those walls are gone, which is why far more deals can be cleared, and why it&apos;s the version most
        people enjoy as a relaxing game.
      </p>
      <table className="compare">
        <thead>
          <tr><th></th><th>Putt Putt</th><th>Classic Golf</th></tr>
        </thead>
        <tbody>
          <tr><td>King and Ace</td><td>Connect</td><td>Don&apos;t connect</td></tr>
          <tr><td>Example run</td><td>Q, K, A, 2</td><td>Q, K, then only a Queen</td></tr>
          <tr><td>Best for</td><td>A relaxing game, more wins</td><td>A real challenge</td></tr>
        </tbody>
      </table>
      <p>Switch between the two with the tabs above the table. Each keeps its own stats.</p>

      <h2>A Putt Putt run, step by step</h2>
      <p>
        Say the waste shows a Jack, and the bottom cards of the seven columns are the Q♠, 5♥, K♦, 9♣, A♥, 2♣ and 7♦.
        Here&apos;s how far one run can go:
      </p>
      <ol>
        <li>Q♠ on the Jack.</li>
        <li>K♦ on the Queen.</li>
        <li>A♥ on the King. This is the play only Putt Putt allows.</li>
        <li>2♣ on the Ace.</li>
      </ol>
      <p>
        That&apos;s four cards from a single waste card, and each play uncovers a new card in its column that might carry
        the run further. In classic Golf the same table stops at the King unless another Queen turns up, and the next move
        is a trip to the stock.
      </p>

      <h2>Putt Putt or classic Golf: which should you play?</h2>
      <p>
        Choose Putt Putt when you want a relaxed game with more clean sweeps. It&apos;s also the best way to learn Golf,
        because longer runs show you how much planning matters. Choose classic Golf when you want every decision to count:
        with Kings and Aces blocking runs, the order of your plays decides far more games. Since every card is face up in
        both, the skills carry straight across, and our{" "}
        <Link href="/guides/how-to-play-golf-solitaire">Golf Solitaire guide</Link> covers the strategy for each.
      </p>

      <h2>Tips for Putt Putt</h2>
      <ol>
        <li>
          <strong>Think in circles.</strong> With the wrap, the ranks form a loop. A King on the waste is now a good card:
          look for Queens and Aces at the bottom of the columns.
        </li>
        <li>
          <strong>Plan the whole run.</strong> Every card is face up, so trace the chain before you start. Choose the
          direction, up or down, that uses the most cards.
        </li>
        <li>
          <strong>Free the tall columns.</strong> When two cards fit, play from the column that still hides the cards you
          will need next.
        </li>
        <li>
          <strong>Save the stock for when you&apos;re stuck.</strong> 16 cards go fast. Draw only when no bottom card can
          be played.
        </li>
        <li>
          <strong>Use Undo to find a better line.</strong> If a deal ends with a few cards left, go back to the last
          choice and try the other direction.
        </li>
      </ol>

      <h2>Where the name comes from</h2>
      <p>
        Golf Solitaire is named for its scoring: cards left on the table are strokes, and the lowest score wins. Putt Putt,
        another name for mini golf, is the gentler course. If you like this one-up-or-down style, try{" "}
        <Link href="/tripeaks-solitaire">TriPeaks Solitaire</Link>, which uses the same rule with King–Ace wrap on three
        peaks of cards.
      </p>
    </GamePage>
  );
}
