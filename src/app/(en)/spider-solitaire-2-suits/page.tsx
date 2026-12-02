import type { Metadata } from "next";
import { alternates, openGraph } from "@/i18n/locales";
import Link from "next/link";
import GamePage from "@/components/GamePage";
import type { Faq } from "@/components/GamePage";
import Spider from "@/games/spider/Spider";

const DESCRIPTION =
  "Play Spider Solitaire 2 Suits free online: spades and hearts, two decks, build each suit from King to Ace. Unlimited undo and hints, no download or sign-up.";

export const metadata: Metadata = {
  title: "Spider Solitaire 2 Suits – Play Free Online",
  description: DESCRIPTION,
  alternates: alternates("en", "/spider-solitaire-2-suits"),
  openGraph: openGraph("en", "/spider-solitaire-2-suits", { title: "Spider Solitaire 2 Suits – Play Free Online", description: DESCRIPTION }),
};

const FAQ: Faq[] = [
  {
    q: "What is 2 suit Spider Solitaire?",
    a: "Spider played with two decks' worth of spades and hearts only: 52 of each. The rules are the same as 1 suit Spider, but only runs of one suit move together and come off the table.",
  },
  {
    q: "Is 2 suit Spider much harder than 1 suit?",
    a: "Yes. Half the time the card that fits by rank is the wrong suit, so runs get mixed and have to be sorted out. Many players find 2 suits the most satisfying level: hard, but very winnable.",
  },
  {
    q: "Can I put a heart on a spade?",
    a: "Yes, any card can go on a card one rank higher. But a mixed run can't be moved as one, and only a single-suit King-to-Ace run is removed.",
  },
  {
    q: "How many runs do I need to win?",
    a: "Eight: four complete runs of spades and four of hearts.",
  },
];

export default function Page() {
  return (
    <GamePage path="/spider-solitaire-2-suits" name="Spider Solitaire 2 Suits" description={DESCRIPTION} faq={FAQ} game={<Spider suits={2} />}>
      <h1>Spider Solitaire 2 Suits</h1>
      <p className="lead">
        The step up from 1 suit Spider: spades and hearts, two decks, ten columns. You can still put any card on a card
        one higher, but only same-suit runs move together, so the game is about keeping your suits sorted.
      </p>

      <h2>How to play Spider Solitaire 2 Suits</h2>
      <h3>Objective</h3>
      <p>Build eight runs from King down to Ace, each all spades or all hearts. Every complete run leaves the table.</p>
      <h3>Setup</h3>
      <p>
        104 cards (52 spades, 52 hearts) are dealt into ten columns, 54 on the table with the top card of each column
        face up, and 50 in the stock for five deals of ten.
      </p>
      <h3>Rules</h3>
      <ul>
        <li>Put any card on a card one rank higher, whatever its suit.</li>
        <li>Pick up a run only if it&apos;s one suit and in order.</li>
        <li>Any card or run can go into an empty column.</li>
        <li>Deal from the stock when you&apos;re stuck; every column needs a card first.</li>
        <li>A complete King-to-Ace run of one suit is removed automatically.</li>
      </ul>

      <h2>Tips for 2 suits</h2>
      <ol>
        <li><strong>Build in suit whenever you can.</strong> A heart on a heart can move again later; a heart on a spade can&apos;t move as part of a run.</li>
        <li><strong>Use empty columns to sort.</strong> Park cards in an empty column to unpick a mixed run.</li>
        <li><strong>Accept a mixed move to turn a card over.</strong> Revealing hidden cards is often worth a messy run.</li>
        <li><strong>Undo freely.</strong> Explore a line of play and come back if it fails.</li>
      </ol>

      <h2>When to deal from the stock</h2>
      <p>
        The stock holds five deals of ten cards, one card on each column, and the Deals counter shows how many are
        left. A deal can bury a run you were building, so make every useful move first: turn over hidden cards, join
        runs of the same suit, and fill any empty column, since you can&apos;t deal while one is empty.
      </p>

      <h2>Other Spider games</h2>
      <p>
        2 suits is the middle of the three Spider games: a real step up from 1 suit, without the constant suit
        clashes of 4. New to Spider? Start with <Link href="/spider-solitaire">1 suit</Link>. Want the hardest version? Try{" "}
        <Link href="/spider-solitaire-4-suits">Spider Solitaire 4 Suits</Link>.
      </p>
    </GamePage>
  );
}
