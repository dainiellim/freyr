import type { Metadata } from "next";
import { alternates, openGraph } from "@/i18n/locales";
import Link from "next/link";
import GamePage from "@/components/GamePage";
import type { Faq } from "@/components/GamePage";
import Solitaire from "@/games/solitaire/Solitaire";
import GuideFigure from "@/components/GuideFigure";

const DESCRIPTION =
  "Play Solitaire free online. Classic Klondike Turn 1 on a full-screen table: unlimited undo, hints, auto finish and no download or sign-up.";

export const metadata: Metadata = {
  title: { absolute: "Solitaire – Play Free Klondike Online (Turn 1) | Zolitaire" },
  description: DESCRIPTION,
  alternates: alternates("en", "/"),
  openGraph: openGraph("en", "/", { title: "Solitaire – Play Free Online", description: DESCRIPTION }),
};

const FAQ: Faq[] = [
  {
    q: "Is Solitaire the same as Klondike?",
    a: "Yes. When most people say Solitaire they mean Klondike: seven columns, a stock pile and four foundations. Solitaire is also the general name for any card game played alone, which is why Spider, FreeCell and Pyramid are called solitaire games too.",
  },
  {
    q: "What does Turn 1 mean?",
    a: "Turn 1 (also called Draw 1) means you turn one card at a time from the stock. Every card in the stock can be reached, so it's the easier and more relaxed way to play. Turn 3 flips three at a time and only the top one is playable.",
  },
  {
    q: "Can every game of Solitaire be won?",
    a: "No. Some deals can't be won however well you play, because a card you need is buried under cards that can't move. Turn 1 with unlimited passes through the stock, as played here, gives you the best chance.",
  },
  {
    q: "How many times can I go through the stock?",
    a: "As many times as you like. When the stock runs out, click the empty stock spot to turn the waste pile back over and start again.",
  },
  {
    q: "Can I put any card in an empty column?",
    a: "No. Only a King, or a run of cards that starts with a King, can go into an empty column.",
  },
  {
    q: "Is there an undo button?",
    a: "Yes, and it's unlimited. You can take back every move to the start of the deal. Ctrl+Z (or Cmd+Z on a Mac) works too.",
  },
  {
    q: "Can I replay the same deal?",
    a: "Yes. Restart plays the current deal again from the beginning, with the cards in the same places, so you can try a different approach.",
  },
  {
    q: "Do I need to download anything or sign up?",
    a: "No. Solitaire runs in your browser on computers, tablets and phones, with nothing to install and no account needed.",
  },
];

export default function Home() {
  return (
    <GamePage path="/" name="Solitaire (Klondike Turn 1)" description={DESCRIPTION} faq={FAQ} game={<Solitaire drawCount={1} title="Solitaire" />}>
      <h1>Play Solitaire online for free</h1>
      <p className="lead">
        Solitaire, also known as Klondike or Patience, is the card game millions of people learned on their first
        computer. This is the classic Turn 1 version: one card at a time from the stock, unlimited passes and
        unlimited undo, on a table that fills your screen.
      </p>
      <p>
        Drag a card to move it, or click it to send it to the best place it can go. When the stock is used up and every card is face up,
        press <strong>Auto finish</strong> and the rest fly home on their own. Want a tougher game? Switch to{" "}
        <Link href="/solitaire-turn-3">Solitaire Turn 3</Link>.
      </p>

      <h2>How to play Solitaire</h2>
      <h3>Objective</h3>
      <p>
        Move all 52 cards to the four <strong>foundations</strong> at the top right. Each foundation holds one suit,
        built up in order from Ace to King. You win when all four foundations are complete.
      </p>
      <h3>Setup</h3>
      <p>
        The cards are dealt into seven <strong>tableau</strong> columns. The first column has one card, the second
        two, and so on up to seven. Only the bottom card of each column is face up. The remaining 24 cards form the{" "}
        <strong>stock</strong> at the top left.
      </p>
      <GuideFigure name="solitaire-layout" />
      <h3>Rules</h3>
      <ul>
        <li>In the tableau, build columns <strong>down</strong> in <strong>alternating colours</strong>: a red 7 on a black 8, a black 6 on that red 7.</li>
        <li>You can move a single face-up card, or a whole run of face-up cards, as long as the top card of the run fits where it lands.</li>
        <li>When you move the face-up cards off a face-down card, it turns over.</li>
        <li>Only a King (or a run starting with a King) can fill an empty column.</li>
        <li>Click the stock to turn one card onto the <strong>waste</strong> pile. The top waste card can be played to the tableau or a foundation.</li>
        <li>When the stock is empty, click it to turn the waste back over. There's no limit on passes.</li>
        <li>Foundations build <strong>up by suit</strong>, Ace first. You can also take a card back off a foundation if you need it in the tableau.</li>
      </ul>
      <h3>Controls</h3>
      <ul>
        <li><strong>New game</strong> deals new cards. <strong>Restart</strong> replays this deal from the start.</li>
        <li><strong>Undo</strong> takes back the last move, as far back as you like (Ctrl+Z / Cmd+Z).</li>
        <li><strong>Hint</strong> lights up a useful move when you're not sure what to do.</li>
        <li>The speaker icon turns sound effects on and off.</li>
      </ul>

      <h2>Quick tips</h2>
      <ol>
        <li><strong>Turn over face-down cards first.</strong> When two moves look equal, pick the one that reveals a card.</li>
        <li><strong>Don&apos;t empty a column without a King to put in it.</strong> Only a King can fill the space.</li>
        <li><strong>Don&apos;t rush cards to the foundations.</strong> Higher cards can be more useful in the tableau.</li>
        <li><strong>Use Undo to explore.</strong> Try one choice, and undo if it leads nowhere.</li>
      </ol>

      <h2>Turn 1 vs Turn 3 Solitaire</h2>
      <table className="compare">
        <thead>
          <tr><th></th><th>Turn 1 (Draw 1)</th><th>Turn 3 (Draw 3)</th></tr>
        </thead>
        <tbody>
          <tr><td>Cards turned from the stock</td><td>One at a time</td><td>Three at a time, only the top one playable</td></tr>
          <tr><td>Stock cards you can reach</td><td>Every card</td><td>Every third card, until you play one</td></tr>
          <tr><td>Difficulty</td><td>Easier, relaxed</td><td>Harder, more planning</td></tr>
          <tr><td>Best for</td><td>Beginners and quick games</td><td>Experienced players and the classic challenge</td></tr>
        </tbody>
      </table>

    </GamePage>
  );
}
