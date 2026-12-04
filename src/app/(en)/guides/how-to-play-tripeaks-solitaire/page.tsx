import type { Metadata } from "next";
import { alternates, openGraph } from "@/i18n/locales";
import Link from "next/link";
import GuideArticle from "@/components/GuideArticle";
import GuideFigure from "@/components/GuideFigure";
import type { Faq } from "@/components/GamePage";

const PATH = "/guides/how-to-play-tripeaks-solitaire";
const TITLE = "How to Play TriPeaks Solitaire: Rules and Strategy";
const DESCRIPTION =
  "Learn how to play TriPeaks Solitaire (Tri Peaks): the three peaks, playing one card up or down, King–Ace wrap, the stock, and strategies for long runs.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: alternates("en", PATH),
  openGraph: openGraph("en", PATH, { type: "article", title: TITLE, description: DESCRIPTION }),
};

const FAQ: Faq[] = [
  {
    q: "What can I play on the waste card in TriPeaks?",
    a: "Any face-up peak card that's one rank higher or lower, whatever its suit or colour. On a 7 you can play any 6 or any 8.",
  },
  {
    q: "Can a King go on an Ace?",
    a: "Only with King–Ace wrap on, which is the default on Zolitaire and the rule most versions use. With wrap off, the run stops at King and at Ace.",
  },
  {
    q: "When does a face-down card turn over?",
    a: "As soon as both cards resting on it are gone. The bottom row of ten is face up from the start.",
  },
  {
    q: "How many times can I go through the stock?",
    a: "Once. The 23 stock cards are turned one at a time, and when the stock is empty there's no second pass.",
  },
  {
    q: "Is TriPeaks the same as Tri Towers or Three Peaks?",
    a: "Yes. TriPeaks, Tri Peaks, Three Peaks, Triple Peaks and Tri Towers are names for the same game with the same rules.",
  },
  {
    q: "Is TriPeaks the same as Golf Solitaire?",
    a: "No, but they're related. Both play one card higher or lower onto a waste pile. Golf deals seven columns of five cards, all face up, while TriPeaks deals three peaks with most cards face down.",
  },
];

export default function Page() {
  return (
    <GuideArticle path={PATH} game="/tripeaks-solitaire" headline={TITLE} description={DESCRIPTION} published="2026-12-03" faq={FAQ}>
      <p className="lead">
        TriPeaks Solitaire, also written Tri Peaks and known as Three Peaks or Tri Towers, is a fast, simple game: clear
        three peaks of cards by playing them one rank higher or lower than the waste card. A game takes a few minutes,
        and the skill is in choosing which card to play.
      </p>

      <h2>The objective</h2>
      <p>Clear all 28 cards from the three peaks. Cards left in the stock don&apos;t matter.</p>

      <h2>How to set up TriPeaks Solitaire</h2>
      <ol>
        <li>Shuffle one 52-card deck.</li>
        <li>
          Deal three peaks side by side, face down: one card at the top of each, then two rows that widen underneath,
          6 cards and then 9. That&apos;s 18 face-down cards.
        </li>
        <li>Deal a bottom row of 10 cards face up, overlapping the lowest row of the peaks.</li>
        <li>Turn one card face up to start the <strong>waste</strong>. The other 23 cards are the <strong>stock</strong>.</li>
      </ol>
      <GuideFigure name="tripeaks-layout" />

      <h2>The rules</h2>
      <h3>Playing a card</h3>
      <p>
        Move a face-up peak card onto the waste if it&apos;s one rank higher or lower than the top waste card. Suits and
        colours don&apos;t matter. The card you played becomes the new waste card, so you can keep going: 5, 6, 7, 6, 5 is
        a perfectly good run.
      </p>
      <h3>Uncovering cards</h3>
      <p>
        Each card in the peaks rests on two cards below it. When both are gone, it turns face up and can be played. The
        top card of each peak is the last to come free.
      </p>
      <h3>The stock</h3>
      <p>
        When no peak card can be played, turn the next stock card onto the waste. It becomes the card to play on. The
        stock goes round only once.
      </p>
      <h3>King and Ace</h3>
      <table className="compare">
        <thead>
          <tr><th></th><th>K–A wrap on</th><th>K–A wrap off</th></tr>
        </thead>
        <tbody>
          <tr><td>On a King</td><td>Queen or Ace</td><td>Queen only</td></tr>
          <tr><td>On an Ace</td><td>2 or King</td><td>2 only</td></tr>
          <tr><td>Difficulty</td><td>Easier, the usual rule</td><td>Harder, the strict classic rule</td></tr>
        </tbody>
      </table>
      <h3>Winning and losing</h3>
      <p>
        You win when all three peaks are clear. You lose when the stock is empty and no peak card is one higher or lower
        than the waste card.
      </p>

      <h2>Strategies to win at TriPeaks</h2>
      <h3>Plan the longest run, not the first move</h3>
      <p>
        Before you play, look at every face-up card and trace the chain. If the waste is a 6 and you can see 7, 8, 9 on
        one side and a single 5 on the other, play up first. Every card in a run is a stock card you didn&apos;t have to
        spend.
      </p>
      <h3>Choose the card that uncovers something</h3>
      <p>
        When two cards fit, play the one that turns a face-down card over. A new face-up card is a new chance to keep
        the run alive, while a card from a row that&apos;s already open gives you nothing new.
      </p>
      <h3>Keep the peaks even</h3>
      <p>
        Clearing one peak completely while the other two stay buried leaves you with fewer cards to choose from. Spread
        your plays across all three so more cards are face up at once.
      </p>
      <h3>Save the stock</h3>
      <p>
        With 23 cards and one pass, the stock is your clock. Draw only when nothing on the peaks can be played, and when
        you do draw, check the whole table again before drawing the next card.
      </p>
      <h3>Watch for ranks running out</h3>
      <p>
        There are only four of each rank. If three 8s are already on the waste, a 7 or a 9 left in the peaks may soon
        be hard to follow. Play those cards while their neighbours are still around, especially with wrap off, where
        Kings and Aces are dead ends.
      </p>
      <h3>Use Undo to learn</h3>
      <p>
        When a deal goes wrong, undo back to the last time you had a choice and take the other card. You&apos;ll quickly
        see how one different play changes the whole run.
      </p>

      <h2>Where TriPeaks comes from</h2>
      <p>
        TriPeaks was created by Robert Hogue in 1989 and reached a huge audience through Windows. Today it&apos;s one of
        the games in Microsoft&apos;s solitaire collection, next to Klondike, Spider, FreeCell and Pyramid. It belongs to
        the same family as <Link href="/golf-solitaire">Golf Solitaire</Link>, which uses the same one-up-or-down rule on seven open columns.
      </p>

      <h2>Other games to try</h2>
      <p>
        If you like clearing a pyramid of cards, try <Link href="/pyramid-solitaire">Pyramid Solitaire</Link>, where
        you remove pairs that add up to 13. For a classic, try <Link href="/">Solitaire</Link>.
      </p>
    </GuideArticle>
  );
}
