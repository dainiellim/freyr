import Link from "next/link";
import type { ReactNode } from "react";
import JsonLd from "./JsonLd";
import type { Faq } from "./GamePage";
import { GAMES } from "@/lib/games";
import { guideUrl } from "@/lib/guides";
import { abs } from "@/lib/site";
import { breadcrumbs, faqPage, graph, publisher } from "@/lib/schema";
import { LANG_TAG, localePath } from "@/i18n/locales";
import type { Locale } from "@/i18n/locales";
import { UI } from "@/i18n/ui";

/**
 * An in-depth "how to play" guide (/guides/how-to-play-…), after solitaired's guides and freya's
 * how-to-play pages: breadcrumbs, the h1, a Play button, the article, an FAQ and a second Play
 * button, with Article, BreadcrumbList and FAQPage data. The game page itself keeps a short
 * how-to-play and links here.
 */
export default function GuideArticle({
  path, game, headline, description, published, updated = published, faq, locale = "en", children,
}: {
  /** The English path, in every language. */
  path: string;
  /** The game's page, e.g. "/freecell". */
  game: string;
  /** The h1, also the Article headline. */
  headline: string;
  description: string;
  /** YYYY-MM-DD. */
  published: string;
  updated?: string;
  faq: Faq[];
  locale?: Locale;
  children: ReactNode;
}) {
  const ui = UI[locale];
  const p = (to: string) => localePath(locale, to);
  const entry = GAMES.find((g) => g.path === game)!;
  const name = ui.guideGame[game];
  const images = (entry.images ?? []).map(guideUrl);
  const play = (
    <p className="guide-play">
      <Link href={p(game)} className="btn btn-primary">{ui.page.playFree(name)}</Link>
    </p>
  );
  const date = new Date(`${updated}T00:00:00Z`).toLocaleDateString(LANG_TAG[locale], { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
  return (
    <article className="article guide">
      <nav className="crumbs" aria-label={ui.page.breadcrumb}>
        <Link href={p("/")}>{ui.page.home}</Link> › <Link href={p("/guides")}>{ui.page.guides}</Link> › <span>{name}</span>
      </nav>
      <h1>{headline}</h1>
      <p className="byline">{ui.page.updated} {date}</p>
      {play}
      {children}
      <h2 id="faq">{ui.page.questions(name)}</h2>
      <div className="faq">
        {faq.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
      <h2>{ui.page.ready}</h2>
      <p>{ui.page.readyText}</p>
      {play}
      <JsonLd
        data={graph(
          {
            "@type": "Article",
            headline,
            description,
            url: abs(p(path)),
            datePublished: published,
            dateModified: updated,
            inLanguage: LANG_TAG[locale],
            author: publisher,
            publisher,
            mainEntityOfPage: abs(p(path)),
            about: { "@type": "VideoGame", name, url: abs(p(game)) },
            ...(images.length ? { image: images } : {}),
          },
          breadcrumbs([[ui.page.home, p("/")], [ui.page.guides, p("/guides")], [ui.page.howToPlay(name), p(path)]]),
          faqPage(faq),
        )}
      />
    </article>
  );
}
