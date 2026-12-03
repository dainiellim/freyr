import type { Metadata } from "next";
import { alternates, openGraph } from "@/i18n/locales";
import Link from "next/link";
import GamePage from "@/components/GamePage";
import type { Faq } from "@/components/GamePage";
import GuideFigure from "@/components/GuideFigure";
import Pyramid from "@/games/pyramid/Pyramid";

const DESCRIPTION =
  "Play Pyramid Solitaire free online. Pair cards that add up to 13 to clear the pyramid, with 1, 3 or unlimited passes. Unlimited undo, no download or sign-up.";

export const metadata: Metadata = {
  title: "Pyramid Solitaire – Play Free Online",
  description: DESCRIPTION,
  alternates: alternates("en", "/pyramid-solitaire"),
  openGraph: openGraph("en", "/pyramid-solitaire", { title: "Pyramid Solitaire – Play Free Online", description: DESCRIPTION }),
};

const FAQ: Faq[] = [
  {
    q: "Which cards add up to 13?",
    a: "Ace (1) and Queen (12), 2 and Jack (11), 3 and 10, 4 and 9, 5 and 8, 6 and 7. A King is 13 on its own and is removed by itself.",
  },
  {
    q: "How many passes through the stock do I get?",
    a: "You choose: 1 pass, 3 passes (the usual rule) or unlimited, with the tabs above the table.",
  },
  {
    q: "Do I need to clear the stock to win?",
    a: "No. You win as soon as all 28 pyramid cards are gone.",
  },
  {
    q: "Is Pyramid Solitaire hard?",
    a: "It's one of the tougher solitaires, especially with one pass. Unlimited passes make far more deals winnable.",
  },
  {
    q: "Can every game of Pyramid Solitaire be won?",
    a: "No. In some deals a card ends up sitting on the very cards it needs, however you play. Undo and more passes help you win more often, but not every time.",
  },
];

export default function Page() {
  return (
    <GamePage path="/pyramid-solitaire" name="Pyramid Solitaire" description={DESCRIPTION} faq={FAQ} game={<Pyramid />}>
      <h1>Play Pyramid Solitaire online for free</h1>
      <p className="lead">
        Pyramid Solitaire is quick, simple and surprisingly tricky: remove pairs of cards that add up to 13 until the
        pyramid is gone. Choose 1, 3 or unlimited passes through the stock.
      </p>

      <h2>How to play Pyramid Solitaire</h2>
      <h3>Objective</h3>
      <p>Clear all 28 cards from the pyramid.</p>
      <h3>Setup</h3>
      <p>
        28 cards are dealt face up in a pyramid of seven rows, each card overlapping two below. The other 24 cards form
        the stock.
      </p>
      <GuideFigure name="pyramid-layout" />
      <h3>Rules</h3>
      <ul>
        <li>Remove two free cards that add up to 13. Aces are 1, Jacks 11, Queens 12.</li>
        <li>Kings are 13, so they&apos;re removed on their own.</li>
        <li>A pyramid card is free when both cards covering it are gone.</li>
        <li>Click the stock to turn a card onto the waste. The top waste card can pair with a free pyramid card.</li>
        <li>When the stock runs out, turn the waste back over, if you have passes left.</li>
      </ul>
      <h3>Controls</h3>
      <ul>
        <li>Click two cards to pair them, or drag one onto the other. Click a King to remove it.</li>
        <li><strong>Undo</strong> is unlimited and <strong>Hint</strong> shows a pair.</li>
      </ul>

      <h2>Quick tips</h2>
      <ol>
        <li><strong>Choose pairs that free new cards.</strong> A pyramid pair beats a waste pair.</li>
        <li><strong>Work both sides.</strong> Each card is held by two below it.</li>
        <li><strong>Remember the stock.</strong> It comes round in the same order on each pass.</li>
        <li><strong>Save a waste card if you can.</strong> If the pyramid card it pairs with will soon be free, wait for it.</li>
      </ol>

      <h2>1 pass, 3 passes or unlimited</h2>
      <ul>
        <li><strong>1 pass:</strong> you go through the stock once. The strictest rule and the hardest to win.</li>
        <li><strong>3 passes:</strong> the waste turns over twice, for three trips through the stock. The usual rule.</li>
        <li><strong>Unlimited:</strong> turn the waste over as often as you like. The most relaxed game, and the best for learning.</li>
      </ul>

      <h2>Why some deals can&apos;t be won</h2>
      <p>
        Pyramid is a game of hidden blockers. A card is stuck for good when the cards it pairs with are underneath it:
        a 6 resting on two 7s, say, when the other two 7s have already gone. No number of passes can free it. That&apos;s
        why the order you take pairs in matters so much. Before you clear a pair, check which cards it uncovers and
        whether their partners are still in play.
      </p>

      <h2>Pairs that make 13</h2>
      <table className="compare">
        <thead>
          <tr><th>Card</th><th>Pairs with</th></tr>
        </thead>
        <tbody>
          <tr><td>Ace (1)</td><td>Queen (12)</td></tr>
          <tr><td>2</td><td>Jack (11)</td></tr>
          <tr><td>3</td><td>10</td></tr>
          <tr><td>4</td><td>9</td></tr>
          <tr><td>5</td><td>8</td></tr>
          <tr><td>6</td><td>7</td></tr>
          <tr><td>King (13)</td><td>Removed alone</td></tr>
        </tbody>
      </table>
      <p>
        Like matching pairs? Try <Link href="/mahjong">Mahjong Solitaire</Link>. Prefer a faster game on a pyramid
        layout? Play <Link href="/tripeaks-solitaire">TriPeaks Solitaire</Link>, where you clear three peaks one card
        higher or lower.
      </p>
    </GamePage>
  );
}
