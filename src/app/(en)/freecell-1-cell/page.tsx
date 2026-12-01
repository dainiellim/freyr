import type { Metadata } from "next";
import { alternates, openGraph } from "@/i18n/locales";
import Link from "next/link";
import GamePage from "@/components/GamePage";
import type { Faq } from "@/components/GamePage";
import FreeCell from "@/games/freecell/FreeCell";

const DESCRIPTION =
  "Play FreeCell with a single free cell, free online: the hardest FreeCell, for experts. Same deal and rules, one cell. Unlimited undo and hints, no sign-up.";

export const metadata: Metadata = {
  title: "FreeCell 1 Cell – Play Free Online",
  description: DESCRIPTION,
  alternates: alternates("en", "/freecell-1-cell"),
  openGraph: openGraph("en", "/freecell-1-cell", { title: "FreeCell 1 Cell – Play Free Online", description: DESCRIPTION }),
};

/**
 * Written for this cell count only. The rules are classic FreeCell's and live on /freecell and
 * its guide; this page covers what changes with 1 cell, so it isn't a near-copy of /freecell.
 */
const FAQ: Faq[] = [
  {
    q: "Can FreeCell with 1 cell be won?",
    a: "Some deals can, with very careful play, but many can't be won at all. It's a challenge for experienced players rather than a relaxing game.",
  },
  {
    q: "How many cards can I move at once with 1 cell?",
    a: "Two with no empty column, four with one empty column. Once the cell is full, only single cards move unless you have an empty column.",
  },
  {
    q: "Is 1 cell FreeCell the hardest version?",
    a: "Of the four on Zolitaire, yes. Classic FreeCell with four cells is the easiest, then 3, 2 and 1 cell.",
  },
  {
    q: "Where should I start if 1 cell is too hard?",
    a: "Try FreeCell 2 Cells or 3 Cells first, with the tabs above the table, and come back once you're winning those regularly.",
  },
];

export default function Page() {
  return (
    <GamePage path="/freecell-1-cell" name="FreeCell 1 Cell" description={DESCRIPTION} faq={FAQ} game={<FreeCell cells={1} />}>
      <h1>FreeCell 1 Cell</h1>
      <p className="lead">
        The hardest FreeCell: a single free cell and nothing else to spare. Almost every move has to be planned in advance, many deals can&apos;t be won at all, and a win here is a real achievement. It&apos;s FreeCell for players who know the classic game inside out.
      </p>

      <h2>How FreeCell 1 Cell differs from FreeCell</h2>
      <p>
        The deal and the rules are those of classic FreeCell; only the free cells change, from four to one. With one cell, the game turns from managing space into finding the exact order of moves that keeps that space open. For the basic rules, see the <Link href="/freecell">FreeCell</Link> page and its guide.
      </p>

      <h2>How many cards can you move with 1 cell?</h2>
      <p>
        One free cell means runs of two at most on a full table. Empty columns are what lift the limit, which is
        why they decide most games at this level:
      </p>
      <table className="compare">
        <thead>
          <tr><th>Empty columns</th><th>Cards you can move</th></tr>
        </thead>
        <tbody>
          <tr><td>0</td><td>2</td></tr>
          <tr><td>1</td><td>4</td></tr>
          <tr><td>2</td><td>8</td></tr>
          <tr><td>3</td><td>16</td></tr>
        </tbody>
      </table>
      <p>Once the cell is in use, the numbers halve: on a full table you&apos;re back to moving one card at a time.</p>

      <h2>Strategy for 1 cell</h2>
      <ol>
        <li><strong>Treat the cell as a single step, not storage.</strong> Put a card there only when it unlocks a move straight away, and plan how it comes back out.</li>
        <li><strong>Empty columns are everything.</strong> With one cell, an empty column is your only real working space. Most wins come from emptying one early and keeping it.</li>
        <li><strong>Read the whole deal first.</strong> Find where the Aces and 2s are buried and count how many cards sit on top of each. Start with the column that frees the most.</li>
        <li><strong>Use Undo as a search tool.</strong> Try a line of play to its end, then step back to the last real choice. With one cell, that&apos;s how deals get solved.</li>
      </ol>

      <h2>Can you win FreeCell 1 Cell?</h2>
      <p>FreeCell 1 Cell is a puzzle for experts. Some deals can be solved with exact play, but many can&apos;t be won at all, however well you play. If a deal looks impossible after a few tries, it may well be: start a new one, or warm up with 2 or 3 cells.</p>

      <h2>Other FreeCell games</h2>
      <p>
        Play <Link href="/freecell">classic FreeCell</Link> with four free cells, or try <Link href="/freecell-3-cells">3 cells</Link>, <Link href="/freecell-2-cells">2 cells</Link>.
      </p>
    </GamePage>
  );
}
