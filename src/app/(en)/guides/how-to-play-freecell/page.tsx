import type { Metadata } from "next";
import { alternates, openGraph } from "@/i18n/locales";
import Link from "next/link";
import GuideArticle from "@/components/GuideArticle";
import GuideFigure from "@/components/GuideFigure";
import type { Faq } from "@/components/GamePage";

const PATH = "/guides/how-to-play-freecell";
const TITLE = "How to Play FreeCell: Rules, Setup and Winning Strategy";
const DESCRIPTION =
  "Learn how to play FreeCell solitaire: the setup, how free cells work, moving runs of cards, and strategies that win almost every deal.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: alternates("en", PATH),
  openGraph: openGraph("en", PATH, { type: "article", title: TITLE, description: DESCRIPTION }),
};

const FAQ: Faq[] = [
  {
    q: "Is every game of FreeCell winnable?",
    a: "Almost. Of the original 32,000 Microsoft deals only one, game #11982, has never been solved. With four free cells nearly every random deal can be won with the right plan.",
  },
  {
    q: "How many cards can you move at once in FreeCell?",
    a: "Strictly, one at a time. But a run can be moved through the free cells and empty columns step by step, so games let you move it in one go when that would work: up to (free cells + 1) × 2 for each empty column.",
  },
  {
    q: "Can any card go in an empty column?",
    a: "Yes. In FreeCell any card, or a run of cards, can fill an empty column. Unlike Klondike, it doesn't have to be a King.",
  },
  {
    q: "Can I take a card back off the foundation?",
    a: "Rules differ: some versions say a card on a foundation stays there. In Zolitaire you can drag the top card of a foundation back onto a column if you need it. Cards are only played home automatically once nothing could still need them.",
  },
  {
    q: "What is the difference between FreeCell and Solitaire?",
    a: "In FreeCell all 52 cards are dealt face up, there's no stock, and you have four free cells for parking cards. Almost everything is in your control, so it's a game of planning rather than luck.",
  },
];

export default function Page() {
  return (
    <GuideArticle path={PATH} game="/freecell" headline={TITLE} description={DESCRIPTION} published="2026-11-30" faq={FAQ}>
      <p className="lead">
        FreeCell is solitaire with nothing hidden. Every card is dealt face up, there&apos;s no stock to draw from, and four
        free cells give you room to work. Almost every deal can be won, so FreeCell is about planning rather than luck.
      </p>

      <h2>The objective</h2>
      <p>
        Move all 52 cards to the four <strong>foundations</strong>, one per suit, built up from Ace to King.
      </p>

      <h2>How to set up FreeCell</h2>
      <ol>
        <li>Shuffle one 52-card deck.</li>
        <li>Deal all the cards face up into eight columns, left to right: the first four columns get seven cards, the last four get six.</li>
        <li>Leave four empty <strong>free cells</strong> at the top left and room for four foundations at the top right.</li>
      </ol>
      <GuideFigure name="freecell-layout" />

      <h2>The rules</h2>
      <h3>Building in the columns</h3>
      <p>
        A card can go on a card one rank higher of the opposite colour: a red 5 on a black 6. Only the bottom card of a
        column can be moved.
      </p>
      <h3>Free cells</h3>
      <p>
        Each free cell holds one card, any card. Park a card there to get at the card under it, then play it back to a
        column or a foundation when you can.
      </p>
      <h3>Empty columns</h3>
      <p>Any card or run can go into an empty column.</p>
      <h3>Foundations</h3>
      <p>Each foundation starts with an Ace and builds up in suit to the King.</p>
      <h3>Moving several cards</h3>
      <p>
        Officially you move one card at a time. But a run of cards in order can be moved by shuffling it through empty
        free cells and columns, so FreeCell games let you move the whole run at once when there&apos;s room. With{" "}
        <em>f</em> empty free cells and <em>c</em> empty columns, you can move (<em>f</em> + 1) × 2<sup><em>c</em></sup>{" "}
        cards: 5 cards with four empty cells, 10 with four cells and one empty column.
      </p>

      <h2>Strategies to win at FreeCell</h2>
      <h3>Plan before you move</h3>
      <p>
        Everything is face up, so look first. Find the Aces and 2s and work out what&apos;s on top of them. Your first
        few moves should start digging them out.
      </p>
      <h3>Keep free cells free</h3>
      <p>
        Every card in a free cell is one fewer cell to work with, and halves how many cards you can move at once. Use
        cells for a short time to free something, then empty them again.
      </p>
      <h3>Empty a column</h3>
      <p>
        An empty column is worth more than a free cell: it holds a whole run and doubles the size of runs you can move.
        A short column is often worth clearing early.
      </p>
      <h3>Don&apos;t fill the last cell</h3>
      <p>Filling all four cells with no way to empty them is the most common way to lose. Always keep an escape route.</p>
      <h3>Build long runs</h3>
      <p>Long runs in alternating colours can be moved together later, and they keep cards in order for the foundations.</p>
      <h3>Get the low cards home</h3>
      <p>
        Low cards buried at the top of a column block everything. Zolitaire plays cards to the foundations
        automatically once nothing could still need them, so you can focus on the hard part.
      </p>

      <h2>A short history</h2>
      <p>
        FreeCell was popularised by Paul Alfille, who programmed it in 1978, and became famous when Microsoft included
        it with Windows 95. Its 32,000 numbered deals became a community challenge, and players proved that all but one
        could be won.
      </p>

      <h2>Other solitaire games</h2>
      <p>
        Like a game where you can see every card? Try <Link href="/pyramid-solitaire">Pyramid Solitaire</Link>. For a
        longer challenge, play <Link href="/spider-solitaire-2-suits">Spider Solitaire 2 Suits</Link>.
      </p>
    </GuideArticle>
  );
}
