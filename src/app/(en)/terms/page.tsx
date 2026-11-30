import type { Metadata } from "next";
import { alternates } from "@/i18n/locales";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "The terms for using Zolitaire's free solitaire and card games: personal play, third-party ads, and no warranty.",
  alternates: alternates("en", "/terms"),
};

export default function Terms() {
  return (
    <div className="page">
      <h1>Terms of Use</h1>
      <p><em>Last updated: November 2026</em></p>
      <p>By using this site you agree to these terms. If you do not agree, please do not use it.</p>

      <h2>Using the site</h2>
      <p>
        The games on this site are free to use for personal, non-commercial play. There are no accounts. Please do not
        try to disrupt the site, overload it with automated requests, or interfere with how it works for other visitors.
      </p>

      <h2>The games</h2>
      <p>
        Solitaire, Spider, FreeCell, Pyramid, Spades, Hearts and Mahjong Solitaire are traditional games that many
        sites and apps share. The code, graphics and written content on this site are original work, apart from the
        credited material below, and may not be copied or republished without permission.
      </p>

      <h2>Credits</h2>
      <p>
        Card faces are from Byron Knoll&apos;s Vector Playing Cards, released into the public domain. Character avatars
        at the card tables are from the Spring Avatars pack on Flaticon. See the <Link href="/about">About</Link> page.
      </p>

      <h2>Your progress</h2>
      <p>
        Your stats and choices (like your card back) are saved in your own browser. They can be lost if you clear your
        browser data or use a private window, and the site cannot recover them.
      </p>

      <h2>Third-party content</h2>
      <p>
        This site shows ads served by Google AdSense. That content comes from Google and is covered by its own terms and
        policies. Links to other sites are provided for convenience; this site is not responsible for their content.
      </p>

      <h2>Messages you send</h2>
      <p>
        If you send a message through the <Link href="/about#contact-form">contact form</Link>, please do not include
        anything unlawful or anything you would not want read. Suggestions you send may be used to improve the site.
      </p>

      <h2>No warranty</h2>
      <p>
        The site is provided as it is, without warranties of any kind. To the extent the law allows, the site owner is
        not liable for any loss arising from using the site.
      </p>

      <h2>Changes</h2>
      <p>
        These terms may be updated from time to time. The date at the top shows when they last changed, and continuing
        to use the site means accepting the current version. How visitor data is handled is covered separately in the{" "}
        <Link href="/privacy">privacy policy</Link>.
      </p>
    </div>
  );
}
