"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import HeaderPromo from "./HeaderPromo";
import LanguagePicker from "./LanguagePicker";
import { useLocale, useUi } from "@/i18n/LocaleProvider";
import { localePath, splitLocale } from "@/i18n/locales";
import type { Ui } from "@/i18n/ui-en";

/**
 * The games in the header, right-aligned. `wide` links only show where there's room for them
 * (they're always on the All Games page). A game is current on any of its pages: Solitaire on
 * Turn 1 (home) and Turn 3, Spider on all its suit counts.
 */
const NAV: { href: string; label: keyof Ui["nav"]; rest?: keyof Ui["nav"]; wide?: boolean; narrow?: boolean; match: string[] }[] = [
  { href: "/", label: "solitaire", match: ["/", "/solitaire-turn-3"] },
  { href: "/spider-solitaire", label: "spider", rest: "spiderRest", match: ["/spider-solitaire"] },
  { href: "/freecell", label: "freecell", match: ["/freecell"] },
  { href: "/pyramid-solitaire", label: "pyramid", match: ["/pyramid-solitaire"] },
  { href: "/spades", label: "spades", wide: true, match: ["/spades"] },
  { href: "/hearts", label: "hearts", wide: true, match: ["/hearts"] },
  { href: "/all-games", label: "all", rest: "allRest", narrow: true, match: ["/all-games"] },
];

const isCurrent = (path: string, match: string[]) =>
  match.some((m) => (m === "/" ? path === "/" : path.startsWith(m)));

export default function SiteHeader() {
  const locale = useLocale();
  const ui = useUi();
  const path = splitLocale(usePathname()).path;
  return (
    <header className="site-header">
      <Link href={localePath(locale, "/")} className="brand" aria-label={ui.nav.home}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo-mark.svg" alt="" width={30} height={30} className="brand-mark" />
        <span className="brand-name">Zoli<span>taire</span><small>.io</small></span>
      </Link>
      <nav className="site-nav" aria-label={ui.nav.games}>
        {NAV.map((g) => (
          <Link key={g.href} href={localePath(locale, g.href)} className={g.wide ? "nav-wide" : undefined} aria-current={isCurrent(path, g.match) ? "page" : undefined}>
            {ui.nav[g.label]}
            {g.rest && ui.nav[g.rest] && <span className={g.narrow ? "nav-rest-xs" : "nav-rest"}>{ui.nav[g.rest]}</span>}
          </Link>
        ))}
      </nav>
      <HeaderPromo />
      <LanguagePicker inHeader />
    </header>
  );
}
