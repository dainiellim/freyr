import Link from "next/link";
import type { ReactNode } from "react";
import AssetGate from "./AssetGate";
import JsonLd from "./JsonLd";
import { GAMES, GUIDE_PAGES } from "@/lib/games";
import { SITE, abs } from "@/lib/site";
import { guideUrl } from "@/lib/guides";
import { LANG_TAG, localePath } from "@/i18n/locales";
import type { Locale } from "@/i18n/locales";
import { UI } from "@/i18n/ui";

export interface Faq {
  q: string;
  a: string;
}

/**
 * The layout every game page shares, after solitaired / solitairex / solitairen:
 * the game fills the first screen; the article (how to play, strategy, FAQ, more games)
 * starts below it and needs a scroll to reach.
 */
export default function GamePage({
  path, name, description, game, faq = [], locale = "en", children,
}: {
  /** The English path ("/freecell"), in every language. */
  path: string;
  locale?: Locale;
  /** The game's name, for structured data. */
  name: string;
  description: string;
  game: ReactNode;
  /** Empty while a page is a draft (see DRAFT in lib/games.ts): no FAQ section or FAQ data. */
  faq?: Faq[];
  /** The article's sections (an h1, then h2s). The FAQ and "more games" are added after them. */
  children?: ReactNode;
}) {
  const entry = GAMES.find((g) => g.path === path);
  const others = GAMES.filter((g) => g.playable && g.path !== path);
  const images = (entry?.images ?? []).map(guideUrl);
  const ui = UI[locale];
  const p = (to: string) => localePath(locale, to);
  const guide = GUIDE_PAGES.find((g) => g.path === entry?.guide);
  return (
    <>
      {/* The game starts once its pictures have loaded. Until then, a felt-coloured placeholder the size of the table, so nothing jumps. */}
      <AssetGate
        tiles={path === "/mahjong"}
        fallback={
          <section className="table-frame table-loading">
            <p className="loading-cue" role="status">{path === "/mahjong" ? ui.table.loadingTiles : ui.table.loading}</p>
          </section>
        }
      >
        {game}
      </AssetGate>

      <article className="article" id="how-to-play">
        {children}

        {guide && (
          <p className="guide-link">
            {ui.page.guideAsk}{" "}
            <Link href={p(guide.path)} hrefLang={locale === "en" ? undefined : "en"}><strong>{ui.page.guideCta(ui.guideGame[guide.game])}</strong></Link>{ui.page.inEnglish}
          </p>
        )}

        {faq.length > 0 && (
          <>
            <h2 id="faq">{ui.page.faq}</h2>
            <div className="faq">
              {faq.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </>
        )}

        <h2>{ui.page.moreGames}</h2>
        <ul className="game-links">
          {others.map((g) => (
            <li key={g.path}>
              <Link href={p(g.path)}><strong>{ui.games[g.path].name}</strong><span>{ui.games[g.path].blurb}</span></Link>
            </li>
          ))}
        </ul>
      </article>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": ["VideoGame", "WebApplication"],
              name,
              url: abs(p(path)),
              description,
              inLanguage: LANG_TAG[locale],
              applicationCategory: "GameApplication",
              genre: entry?.group === "Other games" ? "Puzzle" : "Card game",
              operatingSystem: "Any (web browser)",
              playMode: "SinglePlayer",
              offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
              publisher: { "@type": "Organization", name: SITE.name, url: SITE.url },
              ...(images.length ? { image: images[0], screenshot: images } : {}),
            },
            ...(faq.length
              ? [{ "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }]
              : []),
          ],
        }}
      />
    </>
  );
}
