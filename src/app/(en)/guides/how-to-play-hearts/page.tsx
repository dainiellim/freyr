import type { Metadata } from "next";
import { alternates, openGraph } from "@/i18n/locales";
import Link from "next/link";
import GuideArticle from "@/components/GuideArticle";
import type { Faq } from "@/components/GamePage";

const PATH = "/guides/how-to-play-hearts";
const TITLE = "How to Play Hearts: Rules, Passing, Scoring and Strategy";
const DESCRIPTION =
  "Learn how to play Hearts: passing cards, breaking hearts, the Queen of Spades, shooting the moon, and strategy to keep your score low.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: alternates("en", PATH),
  openGraph: openGraph("en", PATH, { type: "article", title: TITLE, description: DESCRIPTION }),
};

const FAQ: Faq[] = [
  {
    q: "What is shooting the moon in Hearts?",
    a: "Taking every heart and the Queen of Spades in a single hand. Instead of scoring 26 yourself, every other player scores 26 and you score 0.",
  },
  {
    q: "How much is the Queen of Spades worth in Hearts?",
    a: "13 points, as much as all the hearts put together. Each heart is worth 1 point.",
  },
  {
    q: "Who leads first in Hearts?",
    a: "Whoever holds the 2 of clubs, after the cards have been passed. They must lead it.",
  },
  {
    q: "When can you lead hearts?",
    a: "Only after hearts have been broken, meaning someone has played a heart on another suit's trick because they couldn't follow suit. If you hold nothing but hearts, you can lead one anyway.",
  },
  {
    q: "Which way do you pass in Hearts?",
    a: "The direction rotates: left on the first hand, right on the second, across on the third, and no passing on the fourth. Then it starts again.",
  },
  {
    q: "How does a game of Hearts end?",
    a: "When someone reaches the target score (100 points, or 50 for a short game). The player with the lowest score wins.",
  },
];

export default function Page() {
  return (
    <GuideArticle path={PATH} game="/hearts" headline={TITLE} description={DESCRIPTION} published="2026-11-30" faq={FAQ}>
      <p className="lead">
        Hearts is a trick-taking game where you want to win as little as possible. Every heart you take costs a point and
        the Queen of Spades costs 13, so the aim is to dodge them, or, if you&apos;re bold, take every one of them and
        shoot the moon.
      </p>

      <h2>The objective</h2>
      <p>
        Have the lowest score when someone reaches the target (100 points, or 50 for a short game). Points are bad in
        Hearts.
      </p>

      <h2>Players and setup</h2>
      <ul>
        <li>Four players, each playing for themselves.</li>
        <li>One standard 52-card deck. Aces are high. There are no trumps.</li>
        <li>All the cards are dealt, so everyone has 13.</li>
      </ul>

      <h2>Passing cards</h2>
      <p>
        Before each hand, everyone chooses three cards to pass to another player. The direction changes each hand:
      </p>
      <ol>
        <li>Pass to the left.</li>
        <li>Pass to the right.</li>
        <li>Pass across the table.</li>
        <li>No passing: keep your cards.</li>
      </ol>
      <p>Then the cycle repeats. Pass cards that would hurt you, like high spades or high hearts.</p>

      <h2>Playing the tricks</h2>
      <ol>
        <li>Whoever has the <strong>2 of clubs</strong> leads it to start the first trick.</li>
        <li>Everyone must follow suit if they can. If you can&apos;t, play any card.</li>
        <li>The highest card of the suit that was led wins the trick. The winner leads the next one.</li>
        <li>No points can be played on the first trick (no hearts and no Queen of Spades) unless you have nothing else.</li>
        <li>Hearts can&apos;t be led until they&apos;re <strong>broken</strong>: until someone has played a heart on another suit. If you have only hearts, you may lead one.</li>
      </ol>

      <h2>Scoring</h2>
      <table className="compare">
        <thead>
          <tr><th>Card</th><th>Points</th></tr>
        </thead>
        <tbody>
          <tr><td>Each heart</td><td>1</td></tr>
          <tr><td>Queen of Spades</td><td>13</td></tr>
          <tr><td>Every other card</td><td>0</td></tr>
        </tbody>
      </table>
      <p>
        There are 26 points in each hand. At the end of the hand, each player adds the points in the tricks they won.
      </p>
      <h3>Shooting the moon</h3>
      <p>
        If one player takes <strong>all 13 hearts and the Queen of Spades</strong>, they score 0 and every other
        player scores 26. It&apos;s risky: fall one heart short and you&apos;ve taken 25 points yourself.
      </p>

      <h2>Hearts strategy</h2>
      <h3>Pass the dangerous cards</h3>
      <p>
        The Ace and King of spades are dangerous: they can be forced to catch the Queen. Unless you hold plenty of low
        spades to protect them, pass them. High hearts are good to pass too.
      </p>
      <h3>Make yourself void in a suit</h3>
      <p>
        Passing all your cards of one short suit lets you throw points on other players&apos; tricks when that suit is led.
      </p>
      <h3>Keep low cards for later</h3>
      <p>
        Low cards let you duck under a winner. Keep a few in each suit so you&apos;re not forced to win a trick full of
        hearts late in the hand.
      </p>
      <h3>Flush out the Queen</h3>
      <p>
        If you don&apos;t hold the Queen of Spades or the cards above her, lead low spades. The player holding her may be
        forced to play her on someone else&apos;s trick, or on yours if you&apos;re not careful.
      </p>
      <h3>Watch for a moon shot</h3>
      <p>
        If one player is winning every heart, take one heart yourself to stop them. A single point is much better than
        26.
      </p>

      <h2>Other card games</h2>
      <p>
        Want a partner? Try <Link href="/spades">Spades</Link>, where you bid on your tricks as a team. For a quiet game
        on your own, play <Link href="/freecell">FreeCell</Link>.
      </p>
    </GuideArticle>
  );
}
