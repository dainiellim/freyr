import type { Metadata } from "next";
import { alternates } from "@/i18n/locales";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import { withRef } from "@/lib/ref";

export const metadata: Metadata = {
  title: "About",
  description: "What Zolitaire is, the other free game sites, who built them, and how to get in touch.",
  alternates: alternates("en", "/about"),
};

// About on the left, contact on the right, one column on phones: the same layout and owner
// details as justplaycards.net, justplaysnake.net, justplay2048.com and playwords.org, so a change
// to the owner's details belongs on all of them.
export default function About() {
  return (
    <div className="page page-wide">
      <h1>About</h1>
      <div className="about-columns">
        <div>
          <p>
            Zolitaire is a free solitaire and card game site built around one idea: the game comes first. Every page
            opens straight into the game, ready to play. Start with{" "}
            <Link href="/">Solitaire</Link>, or see <Link href="/all-games">all games</Link>.
          </p>

          <p>
            We want it to feel like playing with a real deck of cards, not an arcade or computer game. The table is
            green felt, and the card faces are traditional. Everything
            is kept as close to the physical game as possible: just the game, as you&apos;d play it at a kitchen table.
          </p>
          <p>
            Zolitaire is made for grown-up players: people who grew up with a deck of cards on the table, and anyone
            who prefers a calm, realistic game to a bright, busy one. Clear cards, a steady pace and nothing to distract
            you from the next move.
          </p>

          <h2>Our Vision</h2>
          <p>
            Getting to a game should take no effort at all. Open the site and you&apos;re already playing: no sign-up, no
            download, no menu to get through first. The cards are dealt the moment the page loads.
          </p>
          <p>
            Many game sites put layers between you and the game: create an account, install an app, pick a mode, close a
            pop-up. We leave those layers out. Anything that isn&apos;t the game stays out of the way, so the cards and
            your next move are all you need to think about. Just open it and play.
          </p>

          <p>If you like Zolitaire, you might enjoy our other free game sites:</p>

          <h2>The Sites</h2>
          <ul>
            <li><a href={withRef("https://justplaycards.net", "about")}>justplaycards.net</a>: solitaire, hearts and more card games with a bright, playful cartoon look</li>
            <li><a href={withRef("https://justplay2048.com", "about")}>justplay2048.com</a>: 2048 and its variations</li>
            <li><a href={withRef("https://justplaysnake.net", "about")}>justplaysnake.net</a>: the classic Snake game</li>
            <li><a href={withRef("https://playwords.org", "about")}>playwords.org</a>: word games like hangman and word search</li>
          </ul>

          <h2>Information About Owner/Developer</h2>
          <p>Dainiel Lim, a software engineer, built and manages multiple gaming sites.</p>

          <h3>Owner Contact Info</h3>
          <address>
            Dainiel Lim
            <br />
            Sukuran St, Poblacion
            <br />
            Bongao, Tawi-Tawi
            <br />
            PH 7500
          </address>

          <h2>Credits</h2>
          <p>
            Card faces are from Byron Knoll&apos;s Vector Playing Cards, released into the public domain.
          </p>
          <p>Character avatars at the card tables are from the Spring Avatars pack on Flaticon.</p>
        </div>

        <div>
          <h2 className="about-contact-title">Contact</h2>
          <p>
            Send a message through the <a href="#contact-form">contact form</a>, or write to the address under Owner
            Contact Info.
          </p>
          <p>
            There is no email field and the name is optional, so you can write in without saying who you are, which also
            means there is no way to reply to you directly.
          </p>
          <div id="contact-form">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
