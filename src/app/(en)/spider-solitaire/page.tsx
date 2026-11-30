import type { Metadata } from "next";
import { alternates, openGraph } from "@/i18n/locales";
import Link from "next/link";
import GamePage from "@/components/GamePage";
import type { Faq } from "@/components/GamePage";
import GuideFigure from "@/components/GuideFigure";
import Spider from "@/games/spider/Spider";

const DESCRIPTION =
  "Play Spider Solitaire free online. Classic 1 suit Spider, plus 2 and 4 suits: build King-to-Ace runs, unlimited undo and hints, no download or sign-up.";

export const metadata: Metadata = {
  title: "Spider Solitaire – Play Free Online (1 Suit)",
  description: DESCRIPTION,
  alternates: alternates("en", "/spider-solitaire"),
  openGraph: openGraph("en", "/spider-solitaire", { title: "Spider Solitaire – Play Free Online", description: DESCRIPTION }),
};

const FAQ: Faq[] = [
  {
    q: "Is 1 suit Spider Solitaire easy?",
    a: "It's the easiest version of Spider. All 104 cards are spades, so every card that fits by rank is also the right suit, and most games can be won with careful play.",
  },
  {
    q: "How do I win Spider Solitaire?",
    a: "Build eight complete runs from King down to Ace in the columns. Each finished run is removed from the table, and when all eight are gone you win.",
  },
  {
    q: "Why can't I deal more cards?",
    a: "Every column needs at least one card before you can deal from the stock. Move a card or run into the empty column, then deal.",
  },
  {
    q: "Can any card go into an empty column?",
    a: "Yes. Unlike Klondike, Spider lets you put any card or run into an empty column, not just a King.",
  },
  {
    q: "Is there unlimited undo?",
    a: "Yes. Undo takes back as many moves as you like, including deals from the stock. Ctrl+Z (or Cmd+Z) works too.",
  },
];

export default function Page() {
  return (
    <GamePage path="/spider-solitaire" name="Spider Solitaire" description={DESCRIPTION} faq={FAQ} game={<Spider suits={1} />}>
      <h1>Play Spider Solitaire online for free</h1>
      <p className="lead">
        Spider Solitaire is played with two decks and ten columns. Build runs from King down to Ace, and each complete
        run flies off the table. This is the 1 suit game, the best place to start. Ready for more? Try{" "}
        <Link href="/spider-solitaire-2-suits">2 suits</Link> or <Link href="/spider-solitaire-4-suits">4 suits</Link>.
      </p>

      <h2>How to play Spider Solitaire</h2>
      <h3>Objective</h3>
      <p>Build eight complete runs, from King down to Ace in one suit. Clear all eight and you win.</p>
      <h3>Setup</h3>
      <p>
        104 cards are dealt into ten columns: six cards in each of the first four, five in the rest, with only the top
        card face up. The other 50 cards wait in the stock, five deals of ten.
      </p>
      <GuideFigure name="spider-layout" />
      <h3>Rules</h3>
      <ul>
        <li>Put any card on a card one rank higher: a 6 on a 7.</li>
        <li>Move a run of cards together only if it&apos;s all one suit and in order. In 1 suit Spider, every run qualifies.</li>
        <li>Any card or run can go into an empty column.</li>
        <li>When a face-down card is uncovered, it turns over.</li>
        <li>Out of moves? Click the stock to deal one card onto every column. Every column needs a card first.</li>
        <li>A complete King-to-Ace run is removed automatically.</li>
      </ul>
      <h3>Controls</h3>
      <ul>
        <li>Drag a card or run, or click it to send it to the best spot.</li>
        <li><strong>Undo</strong> is unlimited, <strong>Hint</strong> shows a good move, and <strong>Restart</strong> replays the same deal.</li>
      </ul>

      <h2>Quick tips</h2>
      <ol>
        <li><strong>Turn over hidden cards first.</strong> They&apos;re what blocks you.</li>
        <li><strong>Empty a column early.</strong> It&apos;s the most useful space in the game.</li>
        <li><strong>Tidy up before each deal.</strong> New cards land on every column, so finish your moves first.</li>
      </ol>

      <h2>1 suit, 2 suits or 4 suits?</h2>
      <p>
        The rules never change; only the number of suits does. In 1 suit every card that fits is also the right suit.
        With 2 or 4 suits, you can still put a card on any higher card, but only same-suit runs move together and
        come off the table, so you have to sort suits as you go.
      </p>
      <table className="compare">
        <thead>
          <tr><th></th><th>1 suit</th><th>2 suits</th><th>4 suits</th></tr>
        </thead>
        <tbody>
          <tr><td>Difficulty</td><td>Easy to moderate</td><td>Challenging</td><td>Hard</td></tr>
          <tr><td>Play</td><td>This page</td><td><Link href="/spider-solitaire-2-suits">Spider 2 Suits</Link></td><td><Link href="/spider-solitaire-4-suits">Spider 4 Suits</Link></td></tr>
        </tbody>
      </table>
    </GamePage>
  );
}
