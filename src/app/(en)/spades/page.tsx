import type { Metadata } from "next";
import { alternates, openGraph } from "@/i18n/locales";
import Link from "next/link";
import GamePage from "@/components/GamePage";
import type { Faq } from "@/components/GamePage";
import Spades from "@/games/spades/Spades";

const DESCRIPTION =
  "Play Spades free online with a computer partner against two computer opponents. Bid, take tricks and play to 250 or 500 points. No download or sign-up.";

export const metadata: Metadata = {
  title: "Spades – Play Free Online Card Game",
  description: DESCRIPTION,
  alternates: alternates("en", "/spades"),
  openGraph: openGraph("en", "/spades", { title: "Spades – Play Free Online", description: DESCRIPTION }),
};

const FAQ: Faq[] = [
  {
    q: "What does a bid of 0 mean?",
    a: "Bidding 0 (called Nil) is a bet that you'll take no tricks at all. Make it and your team scores +100; take even one trick and it loses 100.",
  },
  {
    q: "What are bags?",
    a: "Tricks your team takes beyond its bid. Each is worth 1 point, but every 10 bags costs your team 100 points.",
  },
  {
    q: "Who is my partner?",
    a: "The player sitting across from you. You can choose who sits in each seat with the Characters button.",
  },
  {
    q: "Can I lead a spade?",
    a: "Only once spades have been broken (someone has played a spade on another suit), or when you have nothing but spades.",
  },
  {
    q: "Can I play against other people?",
    a: "Not yet. You play with a computer partner against two computer opponents.",
  },
  {
    q: "How many points do you need to win Spades?",
    a: "500 is the standard game, or choose 250 for a shorter one. If both teams pass the target in the same hand, the higher score wins; if the scores are tied, play goes on.",
  },
  {
    q: "Can I bid Blind Nil?",
    a: "No. Blind Nil (bidding Nil before you look at your cards) is a house rule in some games. This version plays regular Nil only.",
  },
];

export default function Page() {
  return (
    <GamePage path="/spades" name="Spades" description={DESCRIPTION} faq={FAQ} game={<Spades />}>
      <h1>Play Spades online for free</h1>
      <p className="lead">
        Spades is the classic partnership card game: bid how many tricks you and your partner will take, then make it.
        Spades are always trumps. Play with a computer partner against two computer opponents, to 250 or 500 points.
      </p>

      <h2>How to play Spades</h2>
      <h3>Objective</h3>
      <p>Be the first team to reach 500 points (or 250 for a quick game) by making your bids.</p>
      <h3>Cards and trumps</h3>
      <p>
        A standard 52-card deck, 13 cards each. Aces are high and 2s are low. Spades are always trumps: any spade
        beats any card of another suit.
      </p>
      <h3>Bidding</h3>
      <ul>
        <li>Each player gets 13 cards and bids how many tricks they expect to win, from 0 to 13.</li>
        <li>You and your partner&apos;s bids add up to your team&apos;s contract.</li>
        <li>A bid of 0 (Nil) is a bet on taking no tricks: +100 if you do it, −100 if you don&apos;t.</li>
      </ul>
      <h3>Playing</h3>
      <ul>
        <li>Follow the suit that was led if you can. If you can&apos;t, play anything, including a spade.</li>
        <li>The highest spade wins the trick; with no spade, the highest card of the suit led wins.</li>
        <li>Spades can&apos;t be led until they&apos;re broken, unless you have only spades.</li>
      </ul>
      <h3>Scoring</h3>
      <ul>
        <li>Make your bid: 10 points per trick bid, +1 for each extra trick (a bag).</li>
        <li>Miss your bid: −10 points per trick bid.</li>
        <li>Every 10 bags: −100.</li>
      </ul>

      <h2>Spades scoring examples</h2>
      <table className="compare">
        <thead>
          <tr><th>Your team</th><th>Score</th></tr>
        </thead>
        <tbody>
          <tr><td>Bids 5 (3 + 2), takes 7 tricks</td><td>+52, and 2 bags</td></tr>
          <tr><td>Bids 6, takes 5 tricks</td><td>−60</td></tr>
          <tr><td>You bid Nil and take none; partner bids 4 and takes 4</td><td>+140</td></tr>
          <tr><td>You bid Nil but take 2; partner bids 4 and takes 4</td><td>−58, and 2 bags</td></tr>
        </tbody>
      </table>
      <p>
        Tricks taken by a Nil bidder never count towards their partner&apos;s bid. They only add bags.
      </p>

      <h2>How a hand goes</h2>
      <p>
        The deal moves one seat to the left each hand. The player on the dealer&apos;s left bids first, then each player
        in turn, and the same player leads the first trick.
      </p>

      <h2>Quick tips</h2>
      <ol>
        <li><strong>Count your sure tricks.</strong> Aces, Kings with protection, and high spades.</li>
        <li><strong>Help your partner.</strong> If they bid high, don&apos;t steal their tricks; if they bid 0, cover them.</li>
        <li><strong>Duck once you&apos;ve made it.</strong> Extra tricks become bags.</li>
        <li><strong>Watch the bag count.</strong> At 7 or 8 bags, bid a trick higher rather than risk the penalty.</li>
      </ol>
      <p>
        Prefer every player for themselves? Play <Link href="/hearts">Hearts</Link>.
      </p>
    </GamePage>
  );
}
