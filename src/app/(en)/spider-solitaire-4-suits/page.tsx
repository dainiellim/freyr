import type { Metadata } from "next";
import { alternates, openGraph } from "@/i18n/locales";
import Link from "next/link";
import GamePage from "@/components/GamePage";
import type { Faq } from "@/components/GamePage";
import Spider from "@/games/spider/Spider";

const DESCRIPTION =
  "Play Spider Solitaire 4 Suits free online: the hardest Spider, with all four suits and two decks. Unlimited undo and hints, no download or sign-up.";

export const metadata: Metadata = {
  title: "Spider Solitaire 4 Suits – Play Free Online",
  description: DESCRIPTION,
  alternates: alternates("en", "/spider-solitaire-4-suits"),
  openGraph: openGraph("en", "/spider-solitaire-4-suits", { title: "Spider Solitaire 4 Suits – Play Free Online", description: DESCRIPTION }),
};

const FAQ: Faq[] = [
  {
    q: "How hard is 4 suit Spider Solitaire?",
    a: "It's the hardest of the three Spider games, harder than 2 suits and far harder than 1 suit. Most of the time the card that fits by rank is the wrong suit, so runs get blocked. Expert players win a fair share of games, but far from all of them.",
  },
  {
    q: "Is every 4 suit Spider game winnable?",
    a: "No. Some deals can't be won, though with unlimited undo many more can be won than you might expect.",
  },
  {
    q: "What's the difference between 4 suit Spider and 1 suit?",
    a: "Only the cards. 4 suit Spider uses two ordinary decks; 1 suit uses 104 spades. The rules are the same, but only single-suit runs move together and leave the table.",
  },
  {
    q: "How many runs do I need to win?",
    a: "Eight complete runs, two of each suit.",
  },
];

export default function Page() {
  return (
    <GamePage path="/spider-solitaire-4-suits" name="Spider Solitaire 4 Suits" description={DESCRIPTION} faq={FAQ} game={<Spider suits={4} />}>
      <h1>Spider Solitaire 4 Suits</h1>
      <p className="lead">
        The full challenge: two ordinary decks, all four suits, ten columns. Every move counts, and a win at 4 suit
        Spider is something to be proud of.
      </p>

      <h2>How to play Spider Solitaire 4 Suits</h2>
      <h3>Objective</h3>
      <p>Build eight runs from King down to Ace, each in a single suit. Every complete run leaves the table.</p>
      <h3>Setup</h3>
      <p>
        Two shuffled decks: 54 cards in ten columns with the top card face up, and 50 in the stock for five deals of ten.
      </p>
      <h3>What changes with four suits</h3>
      <p>
        The rules are those of <Link href="/spider-solitaire-2-suits">2 suit Spider</Link>: any card can go on one a rank higher, and any card or run can fill an empty column. What changes is the deck. With two ordinary decks, three out of every four cards that fit by rank are the wrong suit, so mixed runs pile up fast. They can&apos;t be moved as one, and only a single-suit run from King to Ace leaves the table.
      </p>

      <h2>Tips for 4 suits</h2>
      <ol>
        <li><strong>Empty columns are everything.</strong> With four suits you&apos;ll need them to take mixed runs apart. Get one early and use it as a workspace.</li>
        <li><strong>Prefer suit matches.</strong> When two cards fit, always choose the same suit.</li>
        <li><strong>Don&apos;t deal too soon.</strong> Each deal buries your columns under ten new cards. Make every useful move first.</li>
        <li><strong>Think a few moves ahead, then undo.</strong> Unlimited undo turns 4 suits from a guessing game into a puzzle.</li>
      </ol>

      <h2>A plan for winning 4 suit Spider</h2>
      <ol>
        <li><strong>Opening:</strong> turn over as many hidden cards as you can, and aim for one empty column before the first deal.</li>
        <li><strong>Middle game:</strong> use empty columns to take mixed runs apart and rebuild them in suit.</li>
        <li><strong>Before each deal:</strong> put mixed runs where they do least harm, since ten new cards are about to land on top.</li>
        <li><strong>Endgame:</strong> once the stock is gone, every run you finish frees space. Clear the suits closest to complete first.</li>
      </ol>

      <h2>Other Spider games</h2>
      <p>
        Want something gentler? Play <Link href="/spider-solitaire-2-suits">2 suits</Link> or the classic{" "}
        <Link href="/spider-solitaire">1 suit Spider</Link>.
      </p>
    </GamePage>
  );
}
