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
    q: "How many tiles are in Mahjong Solitaire?",
    a: "136: four copies of each of 34 different tiles (27 suit tiles, 4 winds and 3 dragons).",
  },
  {
    q: "Is there a time limit?",
    a: "No. The clock only records how long a game took. Take as long as you like over every move.",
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
        Three suits numbered 1 to 9, four winds and three dragons, four of each: 136 tiles in all. There are no flower
        or season tiles, so a tile only ever matches its exact twin.
      </p>
      <ul>
        <li><strong>Dots</strong> (also called circles or coins): one to nine circles.</li>
        <li><strong>Bamboo</strong> (or sticks): one to nine sticks. The 1 of bamboo is drawn as a bird.</li>
        <li><strong>Characters</strong> (or cracks): the Chinese numbers 一 to 九 above the red sign 萬.</li>
        <li><strong>Winds</strong>: East 東, South 南, West 西 and North 北.</li>
        <li><strong>Dragons</strong>: red 中, green 發 and white, a plain tile with a blue frame.</li>
      </ul>
      <p>
        The <Link href="/guides/how-to-play-mahjong">Mahjong Solitaire guide</Link> goes through every tile in detail.
      </p>

      <h2>The board: four layers, one Lantern</h2>
      <p>
        Every game uses the same layout, the Lantern: four layers of tiles, widest at the bottom, with a small
        tower in the middle. The shape stays the same but the tiles are placed afresh each game, so no two deals play
        alike.
      </p>
      <p>
        Two counters under the board keep you on track. <strong>Tiles</strong> shows how many are left to clear.{" "}
        <strong>Pairs</strong> shows how many matching pairs are free right now. When it falls to one or two, slow down
        and choose carefully.
      </p>

      <h2>Mahjong Solitaire, Shanghai and Mahjong</h2>
      <p>
        The puzzle goes by several names: Mahjong Solitaire, Shanghai, tile matching, or just Mahjong. They all mean
        this one-player game of clearing pairs. Traditional Mahjong is different: a four-player game from China in
        which players draw and discard tiles to build a winning hand, rather like rummy. The tiles are the same; the
        games are not.
      </p>

      <h2>Quick tips</h2>
      <ol>
        <li><strong>Free the tall stacks first.</strong> Tiles under them are locked until they&apos;re gone.</li>
        <li><strong>Work long rows from both ends.</strong></li>
        <li><strong>When three of a kind are free, think.</strong> Choose the pair that leaves the fourth tile reachable.</li>
        <li><strong>Take pairs that uncover tiles.</strong> Given a choice, clear the pair that frees something underneath.</li>
        <li><strong>Don&apos;t race.</strong> There&apos;s no time limit, and the slow, careful game usually wins.</li>
      </ol>
      <p>
        Like matching pairs? Try <Link href="/pyramid-solitaire">Pyramid Solitaire</Link>, where cards pair up to 13.
      </p>
    </GamePage>
  );
}
