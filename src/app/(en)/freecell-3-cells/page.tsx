import type { Metadata } from "next";
import { alternates, openGraph } from "@/i18n/locales";
import Link from "next/link";
import GamePage from "@/components/GamePage";
import type { Faq } from "@/components/GamePage";
import FreeCell from "@/games/freecell/FreeCell";

const DESCRIPTION =
  "Play FreeCell with 3 free cells, free online. One cell fewer than classic FreeCell, so every move counts. Unlimited undo and hints, no download or sign-up.";

export const metadata: Metadata = {
  title: "FreeCell 3 Cells – Play Free Online",
  description: DESCRIPTION,
  alternates: alternates("en", "/freecell-3-cells"),
  openGraph: openGraph("en", "/freecell-3-cells", { title: "FreeCell 3 Cells – Play Free Online", description: DESCRIPTION }),
};

/**
 * Written for this cell count only. The rules are classic FreeCell's and live on /freecell and
 * its guide; this page covers what changes with 3 cells, so it isn't a near-copy of /freecell.
 */
const FAQ: Faq[] = [
  {
    q: "How hard is FreeCell with 3 free cells?",
    a: "Only a little harder than classic FreeCell. Most deals can still be won, but you have less room to manoeuvre, so mistakes in the opening cost more.",
  },
  {
    q: "Why can I move fewer cards at once?",
    a: "Because a run is moved through the free cells one card at a time. With three cells and no empty column you can move up to four cards; each card parked in a cell lowers that.",
  },
  {
    q: "Are my 3 cell games counted separately?",
    a: "Yes. Each version of FreeCell keeps its own games played and won, so your classic FreeCell record isn't affected.",
  },
  {
    q: "Can I switch back to 4 cells?",
    a: "Yes. Use the tabs above the table to switch between 4, 3, 2 and 1 free cells at any time.",
  },
];

export default function Page() {
  return (
    <GamePage path="/freecell-3-cells" name="FreeCell 3 Cells" description={DESCRIPTION} faq={FAQ} game={<FreeCell cells={3} />}>
      <h1>FreeCell 3 Cells</h1>
      <p className="lead">
        Classic FreeCell with one free cell taken away. It&apos;s the gentlest step up from the original: most deals can still be won, but the margin for a careless move is gone, and you&apos;ll feel the missing cell by the middle of the game.
      </p>

      <h2>How FreeCell 3 Cells differs from FreeCell</h2>
      <p>
        The deal, the eight columns and every rule are exactly those of classic FreeCell; the only change is three free cells instead of four. That one cell matters more than it looks, because it limits how long a run you can move in one go. The full rules, with a picture of the table, are on the <Link href="/freecell">FreeCell</Link> page.
      </p>

      <h2>How many cards can you move with 3 cells?</h2>
      <p>
        Zolitaire moves a run in one go whenever you could have shuffled it across by hand, one card at a time,
        through the spare cells and columns. Three empty cells give you room for runs of up to four; each empty
        column doubles that:
      </p>
      <table className="compare">
        <thead>
          <tr><th>Empty columns</th><th>Cards you can move</th></tr>
        </thead>
        <tbody>
          <tr><td>0</td><td>4</td></tr>
          <tr><td>1</td><td>8</td></tr>
          <tr><td>2</td><td>16</td></tr>
          <tr><td>3</td><td>32</td></tr>
        </tbody>
      </table>
      <p>Park one card and the top row drops to three; park two and it drops to two.</p>

      <h2>Strategy for 3 cells</h2>
      <ol>
        <li><strong>Count your cells before every long move.</strong> A four-card run needs all three cells empty when there&apos;s no empty column. One parked card and the move is off.</li>
        <li><strong>Don&apos;t park a card you can&apos;t release soon.</strong> In classic FreeCell a stuck card in a cell is an inconvenience; with three cells it costs a third of your space.</li>
        <li><strong>Go for an empty column early.</strong> It doubles every run you can move, which more than makes up for the missing cell.</li>
        <li><strong>Free the Aces and 2s first.</strong> Low cards trapped near the top of long columns are what fill your cells; dig them out before anything else.</li>
      </ol>

      <h2>Can you win FreeCell 3 Cells?</h2>
      <p>Most deals of FreeCell 3 Cells can be won. The difference from classic FreeCell shows in the middle of the game, when long runs need moving and one cell less means splitting them into smaller moves. If you win classic FreeCell comfortably, this is the natural next challenge.</p>

      <h2>Other FreeCell games</h2>
      <p>
        Play <Link href="/freecell">classic FreeCell</Link> with four free cells, or try <Link href="/freecell-2-cells">2 cells</Link>, <Link href="/freecell-1-cell">1 cell</Link>.
      </p>
    </GamePage>
  );
}
