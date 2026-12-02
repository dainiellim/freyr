import type { Metadata } from "next";
import { alternates, openGraph } from "@/i18n/locales";
import Link from "next/link";
import GamePage from "@/components/GamePage";
import type { Faq } from "@/components/GamePage";
import FreeCell from "@/games/freecell/FreeCell";

const DESCRIPTION =
  "Play FreeCell with only 2 free cells, free online. A real test of planning: half the cells of classic FreeCell. Unlimited undo and hints, no sign-up.";

export const metadata: Metadata = {
  title: "FreeCell 2 Cells – Play Free Online",
  description: DESCRIPTION,
  alternates: alternates("en", "/freecell-2-cells"),
  openGraph: openGraph("en", "/freecell-2-cells", { title: "FreeCell 2 Cells – Play Free Online", description: DESCRIPTION }),
};

/**
 * Written for this cell count only. The rules are classic FreeCell's and live on /freecell and
 * its guide; this page covers what changes with 2 cells, so it isn't a near-copy of /freecell.
 */
const FAQ: Faq[] = [
  {
    q: "Can every FreeCell 2 Cells game be won?",
    a: "No. Most need a clear plan from the first move, and in some the low cards are buried too deep to reach with two cells, whatever you do.",
  },
  {
    q: "What's the best opening in 2 cell FreeCell?",
    a: "Look for the column you can empty with the fewest moves, especially if it hides Aces or 2s. An early empty column is worth more than both free cells.",
  },
  {
    q: "How many cards can I move at once with 2 cells?",
    a: "Up to three with no empty column, six with one empty column, and twelve with two.",
  },
  {
    q: "Is 2 cells harder than 3?",
    a: "Yes, noticeably. With three cells most deals are winnable; with two you need to plan much further ahead.",
  },
];

export default function Page() {
  return (
    <GamePage path="/freecell-2-cells" name="FreeCell 2 Cells" description={DESCRIPTION} faq={FAQ} game={<FreeCell cells={2} />}>
      <h1>FreeCell 2 Cells</h1>
      <p className="lead">
        FreeCell with half the usual parking space. With only two free cells you can&apos;t fix a bad opening by shuffling cards around: you have to read the deal, decide which column to clear first and commit to a plan. Many deals can still be won, but not all of them.
      </p>

      <h2>How FreeCell 2 Cells differs from FreeCell</h2>
      <p>
        Everything except the free cells is classic FreeCell: the same deal, the same eight columns and the same rules. Two cells instead of four halves your room to sort the columns, and it cuts the runs you can move. If you&apos;ve never played, start with the rules on the <Link href="/freecell">FreeCell</Link> page.
      </p>

      <h2>How many cards can you move with 2 cells?</h2>
      <p>
        With two free cells, the longest run you can drag onto a column is three cards, unless you have an empty
        column to work with. Here&apos;s how each empty column raises the limit:
      </p>
      <table className="compare">
        <thead>
          <tr><th>Empty columns</th><th>Cards you can move</th></tr>
        </thead>
        <tbody>
          <tr><td>0</td><td>3</td></tr>
          <tr><td>1</td><td>6</td></tr>
          <tr><td>2</td><td>12</td></tr>
          <tr><td>3</td><td>24</td></tr>
        </tbody>
      </table>
      <p>With one of the two cells taken, these limits fall by a third; with both taken, only single cards move.</p>

      <h2>Strategy for 2 cells</h2>
      <ol>
        <li><strong>Pick one column to empty, and empty it.</strong> With two cells an empty column is your real workspace: it does more than both cells together. Choose the shortest column, or the one hiding the most low cards.</li>
        <li><strong>Keep one cell free as long as you can.</strong> With both cells full you can only move single cards, and the game can lock up within a few moves.</li>
        <li><strong>Build long runs only where they can stay.</strong> Moving a five-card run with two cells needs an empty column. Build runs on the columns you won&apos;t have to move.</li>
        <li><strong>Undo early, not late.</strong> When both cells are full and no card can go home, step back to the move that filled the second cell and try another line.</li>
      </ol>

      <h2>Can you win FreeCell 2 Cells?</h2>
      <p>FreeCell 2 Cells is a different game from the classic: many deals can be won with careful play, but some can&apos;t, because there simply isn&apos;t enough room to dig out the cards you need. It rewards players who like to plan the whole game from the first look at the table.</p>

      <h2>Other FreeCell games</h2>
      <p>
        Play <Link href="/freecell">classic FreeCell</Link> with four free cells, or try <Link href="/freecell-3-cells">3 cells</Link>, <Link href="/freecell-1-cell">1 cell</Link>.
      </p>
    </GamePage>
  );
}
