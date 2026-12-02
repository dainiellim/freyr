import type { Metadata } from "next";
import { alternates, openGraph } from "@/i18n/locales";
import Link from "next/link";
import GamePage from "@/components/GamePage";
import type { Faq } from "@/components/GamePage";
import Hearts from "@/games/hearts/Hearts";

const DESCRIPTION =
  "Play Hearts free online against three computer players. Pass three cards, dodge hearts and the Queen of Spades, or shoot the moon. No download or sign-up.";

export const metadata: Metadata = {
  title: "Hearts – Play Free Online Card Game",
  description: DESCRIPTION,
  alternates: alternates("en", "/hearts"),
  openGraph: openGraph("en", "/hearts", { title: "Hearts – Play Free Online", description: DESCRIPTION }),
};

const FAQ: Faq[] = [
  {
    q: "How do you win at Hearts?",
    a: "Have the lowest score when someone reaches the target (100 points, or 50 for a short game). Each heart you take is 1 point and the Queen of Spades is 13.",
  },
  {
    q: "What is shooting the moon?",
    a: "Taking all 13 hearts and the Queen of Spades in one hand. You score 0 and everyone else scores 26.",
  },
  {
    q: "Which way do I pass?",
    a: "Left, then right, then across, then no passing, and round again.",
  },
  {
    q: "Who leads first?",
    a: "Whoever has the 2 of clubs after passing, and they must lead it.",
  },
  {
    q: "When can hearts be led?",
    a: "After a heart has been played on another suit, or when you hold only hearts.",
  },
  {
    q: "How many players are in Hearts?",
    a: "Four, each playing for themselves. Here you play against three computer players, and you choose who they are.",
  },
  {
    q: "Is Hearts the same as Black Lady?",
    a: "Yes. Black Lady is another name for Hearts, after the Queen of Spades. Black Maria is a British relative with extra penalty cards.",
  },
];

export default function Page() {
  return (
    <GamePage path="/hearts" name="Hearts" description={DESCRIPTION} faq={FAQ} game={<Hearts />}>
      <h1>Play Hearts online for free</h1>
      <p className="lead">
        Hearts is the trick-taking game where winning tricks is bad news. Avoid hearts and the Queen of Spades, or take
        every single one and shoot the moon. Play against three computer players, to 100 or 50 points.
      </p>

      <h2>How to play Hearts</h2>
      <h3>Objective</h3>
      <p>Have the lowest score when someone reaches the target.</p>
      <h3>Passing</h3>
      <p>
        Each hand, choose three cards to pass: left, then right, then across, then no pass. Pass the cards that could
        hurt you, like the Queen of Spades or high hearts.
      </p>
      <h3>Playing</h3>
      <ul>
        <li>The 2 of clubs leads the first trick.</li>
        <li>Follow suit if you can; if not, play any card.</li>
        <li>The highest card of the suit led wins the trick. There are no trumps.</li>
        <li>No points on the first trick, unless you have no choice.</li>
        <li>Hearts can&apos;t be led until they&apos;re broken.</li>
      </ul>
      <h3>Scoring</h3>
      <ul>
        <li>Each heart: 1 point. The Queen of Spades: 13 points.</li>
        <li>Shoot the moon (take all 26 points) and everyone else gets 26 instead.</li>
      </ul>

      <h2>Passing strategy</h2>
      <p>The three cards you pass shape the whole hand, so pass with a plan.</p>
      <ul>
        <li><strong>Pass the Ace and King of spades</strong> if you have few spades. Either one can win the trick the Queen is thrown on.</li>
        <li><strong>Keep the Queen of Spades</strong> if you hold four or more lower spades to hide her behind.</li>
        <li><strong>Empty a suit.</strong> Passing your last two or three clubs or diamonds lets you throw away hearts sooner.</li>
        <li><strong>Read what you get.</strong> The cards passed to you are marked: they tell you what that player wanted to lose.</li>
      </ul>

      <h2>Quick tips</h2>
      <ol>
        <li><strong>Count the points.</strong> Every hand holds 26. Once the Queen and most hearts are gone, winning tricks is safe.</li>
        <li><strong>Lead low spades to flush out the Queen</strong> when you don&apos;t hold her.</li>
        <li><strong>Stop a moon shot</strong> by taking one heart yourself.</li>
      </ol>

      <h2>Also known as Black Lady</h2>
      <p>
        Hearts is one of the best-loved card games in the world: four players, a standard 52-card deck, and no
        partners. It&apos;s also known as Black Lady, after the Queen of Spades, and many people first played it on
        Windows. The rules here are the familiar ones: pass three cards, the 2 of clubs leads, and hearts must be
        broken before they&apos;re led.
      </p>

      <h2>Your opponents</h2>
      <p>
        Choose who you play against with the Characters button, from eight players such as Robert, a retired teacher,
        and Margaret, the bridge club champion. Play to 100 points for a full game or 50 for a quick one.
      </p>
      <p>
        Want to play with a partner? Try <Link href="/spades">Spades</Link>.
      </p>
    </GamePage>
  );
}
