import Link from "next/link";
import JsonLd from "./JsonLd";
import { GAMES, GUIDE_PAGES, guideInLocale, inLocale } from "@/lib/games";
import type { GameEntry } from "@/lib/games";
import { breadcrumbs, graph } from "@/lib/schema";
import { abs } from "@/lib/site";
import { LANG_TAG, localePath } from "@/i18n/locales";
import type { Locale } from "@/i18n/locales";
import { UI } from "@/i18n/ui";

/** A group shows once it has a game in it. */
const GROUPS: GameEntry["group"][] = ["Solitaire games", "Card games", "Other games"];

/**
 * The All Games page: every playable game (linked) and the listed ones still to come (plain
 * text), grouped, from the same list as the menu and "More free games".
 */
export function AllGames({ locale, h1, lede }: { locale: Locale; h1: string; lede: string }) {
  const ui = UI[locale];
  const shown = GAMES.filter((g) => (g.playable || g.listed) && inLocale(g, locale));
  return (
    <div className="page page-wide">
      <h1>{h1}</h1>
      <p className="lede">{lede}</p>
      <div className="game-columns">
        {GROUPS.filter((group) => shown.some((g) => g.group === group)).map((group) => (
          <section key={group}>
            <h2>{ui.groups[group]}</h2>
            <ul>
              {shown.filter((g) => g.group === group).map((g) => (
                <li key={g.path}>{g.playable ? <Link href={localePath(locale, g.path)}>{ui.games[g.path].name}</Link> : ui.games[g.path].name}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}

/** The Guides page: every how-to-play guide, after solitaired's /guides. */
export function GuideHub({ locale, h1, lede, description }: { locale: Locale; h1: string; lede: string; description: string }) {
  const ui = UI[locale];
  const p = (to: string) => localePath(locale, to);
  const guides = GUIDE_PAGES.filter((g) => guideInLocale(g, locale));
  return (
    <div className="page">
      <h1>{h1}</h1>
      <p className="lede">{lede}</p>
      <ul className="guide-list">
        {guides.map((g) => (
          <li key={g.path}>
            <Link href={p(g.path)}>
              <strong>{ui.guides[g.path].title}</strong>
              <span>{ui.guides[g.path].blurb}</span>
            </Link>
          </li>
        ))}
      </ul>
      <JsonLd
        data={graph(
          {
            "@type": "CollectionPage",
            name: h1,
            url: abs(p("/guides")),
            description,
            inLanguage: LANG_TAG[locale],
            hasPart: guides.map((g) => ({ "@type": "Article", headline: ui.guides[g.path].title, url: abs(p(g.path)) })),
          },
          breadcrumbs([[ui.page.home, p("/")], [ui.page.guides, p("/guides")]]),
        )}
      />
    </div>
  );
}
