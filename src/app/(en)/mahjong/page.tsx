import type { Metadata } from "next";
import { alternates, openGraph } from "@/i18n/locales";
import Link from "next/link";
import GamePage from "@/components/GamePage";
import type { Faq } from "@/components/GamePage";
import Mahjong from "@/games/mahjong/Mahjong";

const DESCRIPTION =
  "Play Mahjong Solitaire free online. Match pairs of free tiles to clear the board; every deal can be won. Hints, undo and shuffle, no download or sign-up.";

export const metadata: Metadata = {
  title: "Mahjong Solitaire – Play Free Online",
  description: DESCRIPTION,
  alternates: alternates("en", "/mahjong"),
  openGraph: openGraph("en", "/mahjong", { title: "Mahjong Solitaire – Play Free Online", description: DESCRIPTION }),
};

const FAQ: Faq[] = [
  {
    q: "Which tiles can I take?",
    a: "Free tiles: ones with no tile on top of them and an open left or right side.",
  },
  {
    q: "Can every game be won?",
    a: "Yes. Every deal is built so that it can be cleared, though taking pairs in the wrong order can still leave you stuck.",
  },
  {
    q: "What if there are no pairs left?",
    a: "Undo to try another order, or press Shuffle to mix the remaining tiles into a layout that can still be cleared.",
  },
  {
    q: "Is this the same as traditional Mahjong?",
    a: "No. Traditional Mahjong is a four-player game. Mahjong Solitaire uses the same tiles for a one-player matching puzzle.",
  },
];

export default function Page() {
  return (
    <GamePage path="/mahjong" name="Mahjong Solitaire" description={DESCRIPTION} faq={FAQ} game={<Mahjong />}>
      <h1>Play Mahjong Solitaire online for free</h1>
      <p className="lead">
        Mahjong Solitaire is a relaxing tile-matching puzzle: find pairs of matching free tiles and clear the board,
        layer by layer. Every deal here can be won.
      </p>

      <h2>How to play Mahjong Solitaire</h2>
      <h3>Objective</h3>
      <p>Remove all 136 tiles from the board in matching pairs.</p>
      <h3>Rules</h3>
      <ul>
        <li>Click two identical free tiles to remove them.</li>
        <li>A tile is free when nothing is on top of it and its left or right side is open.</li>
        <li>Tiles must match exactly: the same number and suit, or the same wind or dragon.</li>
        <li>Stuck? Undo, use a hint, or shuffle the tiles that are left.</li>
      </ul>
      <h3>The tiles</h3>
      <p>
        Three suits numbered 1 to 9 (dots, bamboo and characters), four winds and three dragons, four of each: 136
        tiles in all.
      </p>

      <h2>Quick tips</h2>
      <ol>
        <li><strong>Free the tall stacks first.</strong> Tiles under them are locked until they&apos;re gone.</li>
        <li><strong>Work long rows from both ends.</strong></li>
        <li><strong>When three of a kind are free, think.</strong> Choose the pair that leaves the fourth tile reachable.</li>
      </ol>
      <p>
        Like matching pairs? Try <Link href="/pyramid-solitaire">Pyramid Solitaire</Link>, where cards pair up to 13.
      </p>
    </GamePage>
  );
}
