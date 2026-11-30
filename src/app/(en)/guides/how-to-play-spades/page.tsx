import type { Metadata } from "next";
import { alternates, openGraph } from "@/i18n/locales";
import Link from "next/link";
import GuideArticle from "@/components/GuideArticle";
import type { Faq } from "@/components/GamePage";

const PATH = "/guides/how-to-play-spades";
const TITLE = "How to Play Spades: Rules, Bidding, Scoring and Strategy";
const DESCRIPTION =
  "Learn how to play Spades: dealing, bidding with your partner, bidding 0 (Nil), playing tricks, scoring and bags, plus strategy to win more hands.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: alternates("en", PATH),
  openGraph: openGraph("en", PATH, { type: "article", title: TITLE, description: DESCRIPTION }),
};

const FAQ: Faq[] = [
  {
    q: "What does bidding 0 (Nil) mean in Spades?",
    a: "A bid of 0, called Nil, is a bet that you'll take no tricks at all in the hand. Take none and your team scores +100; take even one and your team loses 100. Your partner's bid is scored separately.",
  },
  {
    q: "What are bags in Spades?",
    a: "Bags (also called overtricks or sandbags) are tricks your team takes beyond its bid. Each is worth 1 point, but every time your team collects 10 bags, it loses 100 points.",
  },
  {
    q: "Can you lead spades at any time?",
    a: "No. You can't lead a spade until spades have been broken, meaning someone has played a spade on another suit because they had none of it. The exception is when you hold nothing but spades.",
  },
  {
    q: "What happens if your team doesn't make its bid?",
    a: "Your team is set: you lose 10 points for each trick you bid, and the tricks you did take score nothing.",
  },
  {
    q: "How many points do you play Spades to?",
    a: "500 is the most common target, and 250 makes a shorter game. Zolitaire lets you choose either.",
  },
  {
    q: "Who is my partner in Spades?",
    a: "The player sitting across from you. In Zolitaire you play with a computer partner against two computer opponents, and you can choose who sits where with the Characters button.",
  },
];

export default function Page() {
  return (
    <GuideArticle path={PATH} game="/spades" headline={TITLE} description={DESCRIPTION} published="2026-11-30" faq={FAQ}>
      <p className="lead">
        Spades is a trick-taking game for four players in two teams. Before each hand, you and your partner bid how
        many tricks you&apos;ll win, then try to take exactly that many. Spades are always trumps, which gives the game
        its name.
      </p>

      <h2>The objective</h2>
      <p>
        Be the first team to reach the target score (500 or 250 points). You score by making your team&apos;s bid, and
        lose points for missing it or for taking too many extra tricks.
      </p>

      <h2>Players and setup</h2>
      <ul>
        <li>Four players: you and the player across from you are a team against the other two.</li>
        <li>One standard 52-card deck. Aces are high: A, K, Q, J, 10 down to 2.</li>
        <li>The dealer deals all the cards, one at a time going left, so everyone has 13. The deal moves one seat to the left each hand.</li>
      </ul>

      <h2>Bidding</h2>
      <p>
        After looking at their cards, each player in turn bids the number of tricks they expect to win, from 0 to 13,
        starting with the player left of the dealer. Your bid and your partner&apos;s bid are added together to make your
        team&apos;s contract.
      </p>
      <h3>Bidding 0 (Nil)</h3>
      <p>
        A bid of 0, known as <strong>Nil</strong>, is special: it&apos;s a bet that you&apos;ll take no tricks at all.
        It&apos;s worth 100 points if you succeed and costs 100 if you fail. Your partner&apos;s own bid is scored on its
        own, and tricks you take don&apos;t count towards it.
      </p>
      <h3>How to count your tricks</h3>
      <p>
        Count Aces and Kings in side suits as likely tricks, high spades as tricks, and each long spade as a possible
        extra. A short side suit (two cards or none) can win tricks by trumping with spades once you run out of it.
      </p>

      <h2>Playing the tricks</h2>
      <ol>
        <li>The player left of the dealer leads the first trick with any card except a spade.</li>
        <li>Everyone must follow suit if they can. If you can&apos;t, you may play any card, including a spade.</li>
        <li>The trick is won by the highest spade in it, or, if there&apos;s no spade, the highest card of the suit that was led.</li>
        <li>The winner of a trick leads the next one.</li>
        <li>Spades can&apos;t be led until they&apos;ve been <strong>broken</strong> (played on another suit), unless you have only spades left.</li>
      </ol>

      <h2>Scoring</h2>
      <table className="compare">
        <thead>
          <tr><th>Result</th><th>Score</th></tr>
        </thead>
        <tbody>
          <tr><td>Team makes its bid</td><td>+10 per trick bid</td></tr>
          <tr><td>Each extra trick (a bag)</td><td>+1</td></tr>
          <tr><td>Team misses its bid (set)</td><td>−10 per trick bid</td></tr>
          <tr><td>Bid 0 (Nil) made</td><td>+100</td></tr>
          <tr><td>Bid 0 (Nil) failed</td><td>−100</td></tr>
          <tr><td>Every 10 bags collected</td><td>−100</td></tr>
        </tbody>
      </table>
      <p>
        For example, if your team bids 5 and takes 7 tricks, you score 50 + 2 = 52 points and collect 2 bags. If you
        take only 4, you lose 50.
      </p>

      <h2>Spades strategy</h2>
      <h3>Bid honestly, then make it</h3>
      <p>
        Being set costs far more than a bag. When in doubt, bid a little low, but not so low that you pile up bags.
      </p>
      <h3>Watch your partner&apos;s bid</h3>
      <p>
        If your partner bid high, help them by not taking tricks they can win. If they bid Nil, protect them: play high
        cards to win the tricks they&apos;d otherwise be forced to take.
      </p>
      <h3>Count the spades</h3>
      <p>
        There are 13 spades. Keep track of how many have been played, so you know when your low spade has become a
        winner.
      </p>
      <h3>Lead short suits to trump later</h3>
      <p>
        Getting rid of a short side suit early means you can trump that suit with a spade when it&apos;s led again.
      </p>
      <h3>Duck once you&apos;ve made it</h3>
      <p>
        When your team has made its bid, play low and avoid winning more tricks than you need, especially near 10 bags.
      </p>
      <h3>Set the opponents</h3>
      <p>
        If the other team bid high, every trick you take from them may set them. Sometimes that&apos;s worth more than
        avoiding a bag.
      </p>

      <h2>Other card games</h2>
      <p>
        Prefer to play on your own? Try <Link href="/hearts">Hearts</Link>, another four-player trick-taking game
        where every player is out for themselves, or classic <Link href="/">Solitaire</Link>.
      </p>
    </GuideArticle>
  );
}
