import type { Metadata } from "next";
import { alternates, openGraph } from "@/i18n/locales";
import Link from "next/link";
import GamePage from "@/components/GamePage";
import type { Faq } from "@/components/GamePage";
import GuideFigure from "@/components/GuideFigure";
import FreeCell from "@/games/freecell/FreeCell";

const DESCRIPTION =
  "Play FreeCell free online. All 52 cards face up, four free cells and almost every deal winnable. Unlimited undo, hints, no download or sign-up.";

export const metadata: Metadata = {
  title: "FreeCell – Play Free Online Solitaire",
  description: DESCRIPTION,
  alternates: alternates("en", "/freecell"),
  openGraph: openGraph("en", "/freecell", { title: "FreeCell – Play Free Online", description: DESCRIPTION }),
};

const FAQ: Faq[] = [
  {
    q: "Can every FreeCell game be won?",
    a: "Nearly. Almost every deal can be won with the right plan; of Microsoft's original 32,000 deals only one has never been solved.",
  },
  {
    q: "How many cards can I move at once?",
    a: "As many as you could move one by one through your empty free cells and columns: (free cells + 1) × 2 for each empty column. Zolitaire lets you drag the whole run when it fits.",
  },
  {
    q: "What goes in a free cell?",
    a: "Any single card. Free cells are temporary parking spaces: use one to reach the card underneath, then play the parked card on.",
  },
  {
    q: "Why do cards go to the foundations by themselves?",
    a: "Cards are played home automatically once nothing could still need them in the columns. It saves clicks without ever costing you a move.",
  },
  {
    q: "Can I play FreeCell with fewer free cells?",
    a: "Yes. The tabs above the table switch between 4, 3, 2 and 1 free cells. The rules stay the same, but every cell you take away makes the game harder.",
  },
  {
    q: "Is FreeCell the same as Solitaire?",
    a: "It's a solitaire game, but different from Klondike: every card is face up, there's no stock, and you have four free cells. It's almost entirely skill.",
  },
];

export default function Page() {
  return (
    <GamePage path="/freecell" name="FreeCell" description={DESCRIPTION} faq={FAQ} game={<FreeCell />}>
      <h1>Play FreeCell online for free</h1>
      <p className="lead">
        FreeCell is the solitaire where nothing is hidden. All 52 cards are dealt face up, and four free cells give you
        room to manoeuvre. Almost every deal can be won, so every game is a puzzle you can solve.
      </p>

      <h2>How to play FreeCell</h2>
      <h3>Objective</h3>
      <p>Move all 52 cards to the four foundations, built up by suit from Ace to King.</p>
      <h3>Setup</h3>
      <p>
        All the cards are dealt face up into eight columns, seven cards in the first four and six in the rest. The four
        free cells and four foundations start empty.
      </p>
      <GuideFigure name="freecell-layout" />
      <h3>Rules</h3>
      <ul>
        <li>Build columns down in alternating colours: a red 8 on a black 9.</li>
        <li>Any single card can go into an empty free cell.</li>
        <li>Any card or run can go into an empty column.</li>
        <li>Foundations build up in suit, from Ace to King.</li>
        <li>You can move a run at once if you have enough free cells and empty columns to move it card by card.</li>
      </ul>
      <h3>Controls</h3>
      <ul>
        <li>Drag cards, or click a card to send it to the best spot.</li>
        <li><strong>Undo</strong> is unlimited, <strong>Hint</strong> suggests a move and <strong>Restart</strong> replays the deal.</li>
      </ul>

      <h2>Quick tips</h2>
      <ol>
        <li><strong>Look before you move.</strong> Find the Aces and plan how to dig them out.</li>
        <li><strong>Keep free cells empty.</strong> Each full cell halves the runs you can move.</li>
        <li><strong>Empty a column.</strong> It&apos;s worth more than two free cells.</li>
      </ol>

      <h2>How hard is FreeCell?</h2>
      <p>
        FreeCell is easy to learn and has some of the best odds in solitaire: nearly every deal is winnable. What makes it
        hard is planning. A careless early move can fill your cells and leave you stuck. If you like that kind of
        puzzle, try <Link href="/spider-solitaire-2-suits">Spider 2 Suits</Link> next.
      </p>

      <h2>4, 3, 2 or 1 free cells?</h2>
      <p>
        Classic FreeCell has four free cells. Take some away and the same deal gets much harder: fewer cards can move
        at once and there&apos;s less room to sort the columns. Use the tabs above the table to switch.
      </p>
      <table className="compare">
        <thead>
          <tr><th>Free cells</th><th>Difficulty</th><th>Play</th></tr>
        </thead>
        <tbody>
          <tr><td>4</td><td>Classic: almost every deal winnable</td><td>This page</td></tr>
          <tr><td>3</td><td>A little harder, most deals winnable</td><td><Link href="/freecell-3-cells">FreeCell 3 Cells</Link></td></tr>
          <tr><td>2</td><td>Hard: many deals winnable, not all</td><td><Link href="/freecell-2-cells">FreeCell 2 Cells</Link></td></tr>
          <tr><td>1</td><td>Expert: many deals can&apos;t be won</td><td><Link href="/freecell-1-cell">FreeCell 1 Cell</Link></td></tr>
        </tbody>
      </table>
    </GamePage>
  );
}
