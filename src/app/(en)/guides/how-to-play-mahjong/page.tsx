import type { Metadata } from "next";
import { alternates, openGraph } from "@/i18n/locales";
import Link from "next/link";
import GuideArticle from "@/components/GuideArticle";
import type { Faq } from "@/components/GamePage";

const PATH = "/guides/how-to-play-mahjong";
const TITLE = "How to Play Mahjong Solitaire: Rules, Tiles and Strategy";
const DESCRIPTION =
  "Learn how to play Mahjong Solitaire: which tiles are free, how matching works, the tile suits, winds and dragons, and strategies to clear the board.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: alternates("en", PATH),
  openGraph: openGraph("en", PATH, { type: "article", title: TITLE, description: DESCRIPTION }),
};

const FAQ: Faq[] = [
  {
    q: "Is Mahjong Solitaire the same as Mahjong?",
    a: "No. Traditional Mahjong is a game for four players, a bit like rummy. Mahjong Solitaire uses the same tiles for a one-player matching puzzle. Online, \"Mahjong\" usually means the solitaire version.",
  },
  {
    q: "When is a Mahjong tile free?",
    a: "When no tile is lying on top of it, and its left side or its right side (or both) is open. A tile with neighbours on both sides is blocked.",
  },
  {
    q: "How many tiles are in Mahjong Solitaire?",
    a: "144 in sets with flowers and seasons; 136 here, using the 34 standard kinds four times each: three suits of 1 to 9, four winds and three dragons.",
  },
  {
    q: "Can every Mahjong Solitaire game be won?",
    a: "Every deal in Zolitaire can be won: tiles are placed by playing a winning game backwards. You can still get stuck by taking pairs in the wrong order, and then you can undo or shuffle.",
  },
  {
    q: "What happens when there are no pairs left?",
    a: "You can undo moves to try another order, or shuffle the tiles that are left into a new layout that can still be cleared.",
  },
];

export default function Page() {
  return (
    <GuideArticle path={PATH} game="/mahjong" headline={TITLE} description={DESCRIPTION} published="2026-11-30" faq={FAQ}>
      <p className="lead">
        Mahjong Solitaire (also called Mahjong Connect, Shanghai or simply Mahjong) is a puzzle for one player using
        traditional Chinese Mahjong tiles. Tiles are stacked in a layout of several layers, and you clear it by
        matching pairs of free tiles.
      </p>

      <h2>The objective</h2>
      <p>Remove every tile from the board by matching identical pairs.</p>

      <h2>The tiles</h2>
      <p>The game uses 136 tiles: 34 different kinds, four of each.</p>
      <ul>
        <li><strong>Dots</strong> (circles), numbered 1 to 9.</li>
        <li><strong>Bamboo</strong> (sticks), numbered 1 to 9.</li>
        <li><strong>Characters</strong> (Chinese numerals), 1 to 9.</li>
        <li><strong>Winds</strong>: East, South, West and North.</li>
        <li><strong>Dragons</strong>: red, green and white.</li>
      </ul>
      <p>Two tiles match when they&apos;re exactly the same kind: a 5 of Dots with a 5 of Dots, the East wind with the East wind.</p>

      <h2>The layout</h2>
      <p>
        Zolitaire uses a layout we call the Lantern: four layers of tiles, wide at the bottom and rising to a small
        stack in the middle. Higher tiles cover parts of the tiles under them, so you&apos;ll need to work from the top
        and the edges inwards.
      </p>

      <h2>The rules</h2>
      <h3>Free tiles</h3>
      <p>A tile is free, and can be taken, when:</p>
      <ul>
        <li>no tile is lying on top of it, not even partly, and</li>
        <li>its left side or its right side is open (no tile right next to it on that side, in the same layer).</li>
      </ul>
      <h3>Matching</h3>
      <p>Click two free tiles of the same kind and both are removed.</p>
      <h3>Getting stuck</h3>
      <p>
        If there are no free pairs left, you can undo and try a different order, or shuffle the remaining tiles into a
        new layout that can still be cleared.
      </p>

      <h2>Strategies to win Mahjong Solitaire</h2>
      <h3>Take the tiles that free the most</h3>
      <p>
        When there&apos;s a choice, remove tiles that are blocking others: tiles on top of a stack and tiles at the end of
        long rows.
      </p>
      <h3>Open the long rows</h3>
      <p>The longest rows have the most blocked tiles. Work them from both ends.</p>
      <h3>Count the fours</h3>
      <p>
        Each kind has exactly four tiles. If three are free, choose carefully which two to take: the third may be needed
        for the last one, buried somewhere else.
      </p>
      <h3>Don&apos;t bury a pair</h3>
      <p>
        If two matching tiles are stacked on top of each other, the bottom one can&apos;t be freed until another of its
        kind is taken. Take the top one with a different partner first.
      </p>
      <h3>Use the hint when stuck</h3>
      <p>The hint suggests a pair that keeps the most pairs open afterwards.</p>

      <h2>Other games to try</h2>
      <p>
        Enjoy matching pairs? Try <Link href="/pyramid-solitaire">Pyramid Solitaire</Link>, where cards pair up to
        make 13. Or relax with <Link href="/">classic Solitaire</Link>.
      </p>
    </GuideArticle>
  );
}
