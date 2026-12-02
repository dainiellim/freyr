import type { Metadata } from "next";
import { alternates, openGraph } from "@/i18n/locales";
import Link from "next/link";
import GamePage from "@/components/GamePage";
import type { Faq } from "@/components/GamePage";
import Solitaire from "@/games/solitaire/Solitaire";
import GuideFigure from "@/components/GuideFigure";

const DESCRIPTION =
  "Play Solitaire Turn 3 (Draw 3 Klondike) free online. The classic, harder way to play: three cards from the stock at a time. No download or sign-up.";

export const metadata: Metadata = {
  title: "Solitaire Turn 3 – Play Free Draw 3 Klondike Online",
  description: DESCRIPTION,
  alternates: alternates("en", "/solitaire-turn-3"),
  openGraph: openGraph("en", "/solitaire-turn-3", { title: "Solitaire Turn 3 – Play Free Online", description: DESCRIPTION }),
};

const FAQ: Faq[] = [
  {
    q: "What is Solitaire Turn 3?",
    a: "Solitaire Turn 3, also called Draw 3 or Klondike Turn 3, is classic Solitaire where the stock is turned over three cards at a time. Only the top card of the three can be played, so the cards underneath stay out of reach until you play the one above them.",
  },
  {
    q: "Is Turn 3 harder than Turn 1?",
    a: "Yes, noticeably. In Turn 1 you can reach every stock card. In Turn 3 you can only reach every third card on a pass, unless playing a card shifts the order. That means more deals get stuck and you need to plan further ahead.",
  },
  {
    q: "Is Draw 3 the same as Turn 3?",
    a: "Yes. Turn 3, Draw 3 and Deal 3 are different names for the same rule: three cards are turned from the stock at a time.",
  },
  {
    q: "How many passes through the stock do I get?",
    a: "Unlimited. When the stock is empty, click its spot to turn the waste back over and go through it again.",
  },
  {
    q: "Why did the order of the stock cards change?",
    a: "Because you played a card from the waste. Each card you take out shifts which cards land on top on the next pass. That's the key to Turn 3: playing a card from the waste can bring a different card within reach next time.",
  },
  {
    q: "Is Windows Solitaire Turn 1 or Turn 3?",
    a: "The original Windows Solitaire used Draw 3 by default, with Draw 1 as an option. That's why many people think of Turn 3 as the 'real' Solitaire.",
  },
  {
    q: "Can I undo moves in Turn 3?",
    a: "Yes. Undo is unlimited, including stock turns, so you can step back and try a different line. Ctrl+Z or Cmd+Z works too.",
  },
];

export default function Turn3() {
  return (
    <GamePage
      path="/solitaire-turn-3"
      name="Solitaire Turn 3 (Klondike Draw 3)"
      description={DESCRIPTION}
      faq={FAQ}
      game={<Solitaire drawCount={3} title="Solitaire" />}
    >
      <h1>Classic Solitaire, Turn 3 (Draw 3)</h1>
      <p className="lead">
        Turn 3 is Solitaire the traditional way: the stock is dealt three cards at a time and only the top one can be
        played. It's the version many people grew up with on Windows, and the one that rewards patience and planning.
      </p>
      <p>
        The table, rules and controls are the same as <Link href="/">Turn 1 Solitaire</Link>. The only change is the
        stock, but it makes a big difference.
      </p>

      <h2>How to play Solitaire Turn 3</h2>
      <h3>Objective</h3>
      <p>Build all four foundations up by suit from Ace to King, using all 52 cards.</p>
      <h3>Setup</h3>
      <p>
        Seven tableau columns of one to seven cards, with only the bottom card of each face up. The other 24 cards
        go to the stock.
      </p>
      <h3>Rules</h3>
      <ul>
        <li>Click the stock to turn <strong>three cards</strong> onto the waste. They fan out so you can see all three, but only the top (right-hand) one is playable.</li>
        <li>Play the top waste card and the one under it becomes playable, and so on.</li>
        <li>If fewer than three cards are left in the stock, the remaining ones are turned.</li>
        <li>When the stock is empty, click it to turn the waste back over. Passes are unlimited.</li>
        <li>Everything else is classic Klondike: build tableau columns down in alternating colours, only Kings go into empty columns, and foundations build up by suit from Ace.</li>
      </ul>
      <GuideFigure name="solitaire-turn-3-waste" />

      <h2>Turn 3 strategy</h2>
      <ol>
        <li><strong>Learn the stock on your first pass.</strong> Note which cards come up on top of each group of three. If the stock order doesn't change, the same cards will be on top next time.</li>
        <li><strong>Playing from the waste changes the order.</strong> Each card you take out of the waste shifts the groups of three on the next pass. That can bring a buried card you need to the top, or push one you need underneath.</li>
        <li><strong>Count before you play.</strong> If you need a card that's second in its group, playing one waste card earlier on the pass can line it up for you.</li>
        <li><strong>Uncover tableau cards first.</strong> As in Turn 1, revealing face-down cards is usually worth more than anything else.</li>
        <li><strong>Keep options in the tableau.</strong> Holding a card in the tableau rather than on the foundation can give a waste card somewhere to go, which also reshuffles the stock order.</li>
        <li><strong>Undo is your friend.</strong> Turn 3 punishes small mistakes. Try a line, and step back if it leaves you stuck.</li>
      </ol>

      <h2>How hard is Turn 3 Solitaire?</h2>
      <p>
        Turn 3 is a real step up from Turn 1. Two out of every three stock cards are hidden on each pass, so you can
        get stuck even when the card you need is sitting in the stock. Expect to win fewer games than in Turn 1, and
        expect each win to feel earned. Think of it as the same puzzle with less information and more planning.
      </p>

      <h2>Turn 3 vs Turn 1</h2>
      <table className="compare">
        <thead>
          <tr><th></th><th>Turn 3 (Draw 3)</th><th>Turn 1 (Draw 1)</th></tr>
        </thead>
        <tbody>
          <tr><td>Cards turned from the stock</td><td>Three, top one playable</td><td>One</td></tr>
          <tr><td>Stock cards you can reach</td><td>Every third card, shifting as you play</td><td>Every card</td></tr>
          <tr><td>Difficulty</td><td>Hard</td><td>Easier</td></tr>
          <tr><td>Play it</td><td>You're here</td><td><Link href="/">Solitaire Turn 1</Link></td></tr>
        </tbody>
      </table>
    </GamePage>
  );
}
