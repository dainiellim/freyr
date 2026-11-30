import type { Metadata } from "next";
import { alternates } from "@/i18n/locales";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "What Zolitaire collects: no accounts, no email. Game data in your browser, server logs, Cloudflare and Google Analytics, a contact form and AdSense.",
  alternates: alternates("en", "/privacy"),
};

export default function Privacy() {
  return (
    <div className="page">
      <h1>Privacy Policy</h1>
      <p><em>Last updated: November 2026</em></p>

      <h2>What this site does not do</h2>
      <p>
        There are no accounts, no sign-up, and no email collection anywhere on this site. Nothing you do on the game
        table is sent anywhere.
      </p>

      <h2>Your game data</h2>
      <p>
        How many games you have played and won, whether sound is on, your card back, and who sits with you at the
        Spades and Hearts tables are saved in your own browser&apos;s local storage, so they are there next time you
        visit. They never leave your device, and clearing your browser data removes them. Other settings (like Turn 1 or
        Turn 3) and the game in progress are not saved: they last while you move around the site, and a refresh starts
        over.
      </p>

      <h2>The contact form</h2>
      <p>
        If you send a message through the <Link href="/about#contact-form">contact form</Link>, the message and the name
        you enter, if any, are delivered through a Google Apps Script endpoint to the site owner&apos;s Google account.
        The form asks for no email address and the name is optional, so you choose whether to say who you are. Messages
        are only read, never sold or shared.
      </p>

      <h2>Information gathered from visitors</h2>
      <p>
        Like most websites, the hosting provider keeps standard server logs, such as IP address, browser type, referring
        page and time of visit, for operating and securing the site.
      </p>
      <p>
        This site uses{" "}
        <a href="https://www.cloudflare.com/web-analytics/" target="_blank" rel="noopener noreferrer">Cloudflare Web Analytics</a>{" "}
        to see aggregate traffic such as which pages are visited and how often. It is cookieless and does not track
        individuals across other sites.
      </p>
      <p>
        This site also uses{" "}
        <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">Google Analytics</a>
        , which uses cookies to count visits and see how the site is used. You can opt out with Google&apos;s{" "}
        <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer">opt-out browser add-on</a>.
      </p>

      <h2>Advertising</h2>
      <p>
        This site shows ads served by Google AdSense. Google, as a third-party vendor, uses cookies to serve ads based on
        a visitor&apos;s prior visits to this and other websites. You can opt out of personalized advertising by visiting{" "}
        <a href="https://adssettings.google.com/" target="_blank" rel="noopener noreferrer">Google Ads Settings</a>, or opt
        out of third-party vendor cookies generally at{" "}
        <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer">aboutads.info</a>.
      </p>

      <h2>Cookies</h2>
      <p>
        Aside from the analytics and advertising cookies described above, this site does not set its own cookies. Your browser may also
        hold cookies set by your hosting or CDN provider for basic functionality.
      </p>

      <h2>Changes to this policy</h2>
      <p>If what this site collects ever changes, this page will be updated to reflect it.</p>
    </div>
  );
}
