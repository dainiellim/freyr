import type { Metadata } from "next";
import { alternates, openGraph } from "@/i18n/locales";
import Link from "next/link";
import GamePage from "@/components/GamePage";
import type { Faq } from "@/components/GamePage";
import GuideFigure from "@/components/GuideFigure";
import TriPeaks from "@/games/tripeaks/TriPeaks";

const TITLE = "TriPeaks Solitaire – Play Tri Peaks Free Online";
const DESCRIPTION =
  "Play TriPeaks Solitaire free online, also called Tri Peaks, Three Peaks or Tri Towers. Clear three peaks one card higher or lower. Undo, hints, no sign-up.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: alternates("en", "/tripeaks-solitaire"),
  openGraph: openGraph("en", "/tripeaks-solitaire", { title: TITLE, description: DESCRIPTION }),
};

const FAQ: Faq[] = [
  {
    q: "Is Tri Peaks the same as TriPeaks Solitaire?",
    a: "Yes. TriPeaks, Tri Peaks, Tri-Peaks, Three Peaks, Triple Peaks and Tri Towers are all names for the same game: three peaks of cards, cleared one card higher or lower than the waste card.",
  },
  {
    q: "Can you play a King on an Ace in TriPeaks?",
    a: "With K–A wrap on (the default here, and the rule most versions use) yes: King and Ace count as one apart, so a King goes on an Ace and an Ace on a King. Turn wrap off for the stricter classic rule, where the run stops at Ace and King.",
  },
  {
    q: "Do suits or colours matter in TriPeaks?",
    a: "No. Only the rank counts. A 7 can go on any 6 or any 8, whatever the suit or colour.",
  },
  {
    q: "How many times can I go through the stock?",
    a: "Once. When the stock runs out and no peak card is one higher or lower than the waste card, the game is over. Undo lets you go back and try a different order.",
  },
  {
    q: "Is TriPeaks Solitaire hard?",
    a: "It's quick to learn and quick to play, but many deals can't be won, especially with wrap off. Picking the right card when two can be played, and saving the stock, is what wins more games.",
  },
  {
    q: "Is TriPeaks free?",
    a: "Yes. Play as many games as you like in your browser, on a phone, tablet or computer, with no download and no account.",
  },
];

export default function Page() {
  return (
    <GamePage path="/tripeaks-solitaire" name="TriPeaks Solitaire" description={DESCRIPTION} faq={FAQ} game={<TriPeaks />}>
      <h1>Play TriPeaks Solitaire (Tri Peaks) online for free</h1>
      <p className="lead">
        TriPeaks Solitaire is fast and easy to pick up: clear three peaks of cards by playing them one higher or one lower
        than the card on the waste pile. Build long runs, use the stock wisely, and clear all 28 cards to win.
      </p>

      <h2>How to play TriPeaks Solitaire</h2>
      <h3>Objective</h3>
      <p>Clear all 28 cards from the three peaks.</p>
      <h3>Setup</h3>
      <p>
        28 cards are dealt into three overlapping peaks: three rows face down, rising to a point on each peak, over a bottom
        row of ten cards face up. One card is turned face up to start the waste pile, and the other 23 form the stock.
      </p>
      <GuideFigure name="tripeaks-layout" />
      <h3>Rules</h3>
      <ul>
        <li>Move a face-up peak card onto the waste if it&apos;s one rank higher or lower than the top waste card.</li>
        <li>Suits and colours don&apos;t matter. A 9 goes on any 8 or any 10.</li>
        <li>A face-down card turns over once both cards resting on it are gone.</li>
        <li>You can go up and down in one run: 6, 7, 8, 7, 6 is fine.</li>
        <li>When nothing can be played, turn the next stock card onto the waste. The stock goes round once.</li>
        <li>With K–A wrap on, King and Ace are one apart, so a run can go Q, K, A, 2.</li>
      </ul>
      <h3>Controls</h3>
      <ul>
        <li>Click a card to play it onto the waste, or drag it there. Click the stock to turn a new card.</li>
        <li><strong>Undo</strong> is unlimited and <strong>Hint</strong> shows a card you can play.</li>
      </ul>

      <h2>Quick tips</h2>
      <ol>
        <li>
          <strong>Make the run as long as you can.</strong> Each card you play is a card you don&apos;t need from the
          stock. Before you start, look for the longest chain, not just the first card that fits.
        </li>
        <li>
          <strong>Free face-down cards first.</strong> When two cards could go, pick the one that uncovers a card. Every
          card turned over is a new chance to keep the run going.
        </li>
        <li>
          <strong>Work on all three peaks.</strong> Clearing one peak while the others stay buried leaves you few
          choices later.
        </li>
        <li>
          <strong>Look ahead to the next card.</strong> If you can play a 5 or a 7 on a 6, check which one leaves you a
          card to follow with.
        </li>
        <li>
          <strong>Count the stock.</strong> With 23 cards and one trip through, every draw matters. Draw only when
          nothing on the peaks can go.
        </li>
      </ol>

      <h2>TriPeaks, Tri Peaks, Three Peaks or Tri Towers?</h2>
      <p>
        It&apos;s all the same game. TriPeaks was created by Robert Hogue in 1989 and reached millions of players through
        Windows, and today it&apos;s one of the games in Microsoft&apos;s solitaire collection. You&apos;ll also see it
        written Tri Peaks or Tri-Peaks, and called Three Peaks, Triple Peaks or Tri Towers, after the three towers of
        cards. The rules don&apos;t change with the name: one card up or down, three peaks to clear.
      </p>
      <p>
        TriPeaks is a close cousin of <Link href="/golf-solitaire">Golf Solitaire</Link>, which uses the same one-up-or-down rule on seven columns instead of
        peaks, and of <Link href="/pyramid-solitaire">Pyramid Solitaire</Link>, which has a similar pyramid of cards but
        removes pairs that add up to 13.
      </p>

      <h2>K–A wrap on or off</h2>
      <p>Use the buttons above the table to choose how King and Ace work. Changing it starts a new game.</p>
      <table className="compare">
        <thead>
          <tr><th></th><th>K–A wrap on</th><th>K–A wrap off</th></tr>
        </thead>
        <tbody>
          <tr><td>King on Ace, Ace on King</td><td>Allowed</td><td>Not allowed</td></tr>
          <tr><td>Example run</td><td>J, Q, K, A, 2</td><td>J, Q, K, then stop</td></tr>
          <tr><td>Difficulty</td><td>Easier, the usual rule</td><td>Harder, the classic strict rule</td></tr>
        </tbody>
      </table>
      <p>
        Wrap on is sometimes called easy TriPeaks, since Kings and Aces never block a run. Wrap off makes them dead ends,
        so it pays to clear them early while their neighbours are still around.
      </p>

      <h2>Why some deals can&apos;t be won</h2>
      <p>
        TriPeaks hides 18 of its 28 cards face down, and the stock only goes round once. Sometimes the card you need is
        buried under the card that needs it, or all four of a rank have gone before the peaks are clear. No order of play
        can get past that, which is why some deals are lost from the start. Undo is the best way to learn: replay a deal,
        try the other card when you had a choice, and see how far a different run gets you.
      </p>
    </GamePage>
  );
}
