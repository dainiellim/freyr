import type { Metadata } from "next";
import { alternates, openGraph } from "@/i18n/locales";
import Link from "next/link";
import GuideArticle from "@/components/GuideArticle";
import GuideFigure from "@/components/GuideFigure";
import type { Faq } from "@/components/GamePage";

const PATH = "/guides/how-to-play-pyramid-solitaire";
const TITLE = "How to Play Pyramid Solitaire: Rules and Strategy";
const DESCRIPTION =
  "Learn how to play Pyramid Solitaire: the 28-card pyramid, which pairs add up to 13, using the stock and waste, and strategies to clear the pyramid.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: alternates("en", PATH),
  openGraph: openGraph("en", PATH, { type: "article", title: TITLE, description: DESCRIPTION }),
};

const FAQ: Faq[] = [
  {
    q: "What do the face cards count as in Pyramid Solitaire?",
    a: "Jacks are 11, Queens 12 and Kings 13. Aces are 1. A King adds up to 13 on its own, so it's removed by itself.",
  },
  {
    q: "Which pairs add up to 13?",
    a: "Ace and Queen, 2 and Jack, 3 and 10, 4 and 9, 5 and 8, 6 and 7. Kings go on their own.",
  },
  {
    q: "When is a pyramid card free?",
    a: "When neither of the two cards resting on it (the ones overlapping it from the row below) is still there. The bottom row is free from the start.",
  },
  {
    q: "How many times can I go through the stock?",
    a: "It depends on the rules you choose. Zolitaire has 1 pass, 3 passes (the most common rule) and unlimited passes.",
  },
  {
    q: "Is Pyramid Solitaire hard to win?",
    a: "Yes, it's one of the harder solitaires. With one pass only a small share of deals can be cleared. Three passes or unlimited passes make it much friendlier.",
  },
  {
    q: "Do I have to clear the stock to win?",
    a: "No. You win by clearing the 28 cards of the pyramid. Cards left in the stock or waste don't matter.",
  },
];

export default function Page() {
  return (
    <GuideArticle path={PATH} game="/pyramid-solitaire" headline={TITLE} description={DESCRIPTION} published="2026-11-30" faq={FAQ}>
      <p className="lead">
        Pyramid Solitaire is a quick game of simple arithmetic: remove pairs of cards that add up to 13 until the
        pyramid is gone. The rules take a minute to learn, but winning takes real planning.
      </p>

      <h2>The objective</h2>
      <p>Clear all 28 cards from the pyramid by removing pairs that add up to 13, and Kings on their own.</p>

      <h2>Card values</h2>
      <table className="compare">
        <thead>
          <tr><th>Card</th><th>Value</th><th>Pairs with</th></tr>
        </thead>
        <tbody>
          <tr><td>Ace</td><td>1</td><td>Queen</td></tr>
          <tr><td>2</td><td>2</td><td>Jack</td></tr>
          <tr><td>3</td><td>3</td><td>10</td></tr>
          <tr><td>4</td><td>4</td><td>9</td></tr>
          <tr><td>5</td><td>5</td><td>8</td></tr>
          <tr><td>6</td><td>6</td><td>7</td></tr>
          <tr><td>King</td><td>13</td><td>Removed alone</td></tr>
        </tbody>
      </table>

      <h2>How to set up Pyramid Solitaire</h2>
      <ol>
        <li>Shuffle one 52-card deck.</li>
        <li>Deal a pyramid of seven rows, face up: one card at the top, then two, and so on to seven on the bottom row. Each card overlaps the two cards above it. That&apos;s 28 cards.</li>
        <li>Put the other 24 cards face down as the <strong>stock</strong>, with room for a <strong>waste</strong> pile next to it.</li>
      </ol>
      <GuideFigure name="pyramid-layout" />

      <h2>The rules</h2>
      <h3>Free cards</h3>
      <p>
        A pyramid card can be played once both cards covering it are gone. At the start only the bottom row of seven is
        free.
      </p>
      <h3>Removing pairs</h3>
      <p>
        Choose two free cards that add up to 13 and they&apos;re removed. A pair can be two pyramid cards, or a pyramid
        card and the top card of the waste. Kings are removed on their own.
      </p>
      <h3>The stock and the waste</h3>
      <p>
        Click the stock to turn one card onto the waste. The top waste card can pair with any free pyramid card. When
        the stock runs out you can turn the waste over to go through it again, as many times as your passes allow: 1, 3
        or unlimited.
      </p>
      <h3>Winning and losing</h3>
      <p>
        You win when the pyramid is clear. You lose when there are no pairs left to make and no passes left through the
        stock.
      </p>

      <h2>Strategies to win at Pyramid Solitaire</h2>
      <h3>Look before you pair</h3>
      <p>
        Often a card could pair with more than one partner. Choose the pair that frees a new card in the pyramid, rather
        than one that only uses up the waste.
      </p>
      <h3>Work from the top down in your head</h3>
      <p>
        The top of the pyramid is the hardest part to reach. Check which cards are needed to free the top rows, and save
        their partners for them.
      </p>
      <h3>Clear both sides evenly</h3>
      <p>
        Each card is held by two cards below it. If you only work on one side, cards in the middle stay locked. Spread
        your pairs across the pyramid.
      </p>
      <h3>Keep track of the stock</h3>
      <p>
        The stock comes round in the same order each pass. On your first pass, notice where the useful cards are, so on
        the next pass you can hold back the right pyramid cards for them.
      </p>
      <h3>Use pyramid pairs before waste pairs</h3>
      <p>
        A pair of two pyramid cards clears twice as much of the pyramid. When you have the choice, prefer it, and keep
        the waste card for later.
      </p>

      <h2>Other games to try</h2>
      <p>
        If you like adding up, you&apos;ll probably enjoy <Link href="/mahjong">Mahjong Solitaire</Link>, another
        game of matching pairs. For a classic, try <Link href="/">Solitaire</Link>.
      </p>
    </GuideArticle>
  );
}
