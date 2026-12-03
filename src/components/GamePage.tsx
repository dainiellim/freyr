import Link from "next/link";
import type { ReactNode } from "react";
import { preload } from "react-dom";
import { CARD_BACK } from "@/cards/art";
import AssetGate from "./AssetGate";
import SolitaireSkeleton from "@/games/solitaire/SolitaireSkeleton";
import JsonLd from "./JsonLd";
import { GAMES, GUIDE_PAGES, inLocale } from "@/lib/games";
import { SITE, abs } from "@/lib/site";
import { guideUrl } from "@/lib/guides";
import { LANG_TAG, localePath } from "@/i18n/locales";
import type { Locale } from "@/i18n/locales";
import { UI } from "@/i18n/ui";

/** The Solitaire pages and how many cards each turns from the stock. */
const SOLITAIRE: Record<string, 1 | 3> = { "/": 1, "/solitaire-turn-3": 3 };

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
  const others = GAMES.filter((g) => g.playable && g.path !== path && inLocale(g, locale));
  const images = (entry?.images ?? []).map(guideUrl);
  const ui = UI[locale];
  // The default card back, fetched from the page's <head> before any script runs: Solitaire's
  // placeholder deck shows it, and every card game needs it before it deals.
  if (path !== "/mahjong") preload(CARD_BACK, { as: "image", fetchPriority: "high" });
  const p = (to: string) => localePath(locale, to);
  const guide = GUIDE_PAGES.find((g) => g.path === entry?.guide);
  return (
    <>
      {/* The game starts once its pictures have loaded. Until then, a felt-coloured placeholder the size of the table, so nothing jumps. */}
      <AssetGate
        tiles={path === "/mahjong"}
        fallback={
          SOLITAIRE[path] ? (
            // Solitaire shows its empty table, outlines where the cards will go, while the cards load.
            <SolitaireSkeleton drawCount={SOLITAIRE[path]} title={ui.nav.solitaire} />
          ) : (
            <section className="table-frame table-loading">
              <p className="loading-cue" role="status">{path === "/mahjong" ? ui.table.loadingTiles : ui.table.loading}</p>
            </section>
          )
        }
      >
        {game}
      </AssetGate>

      <article className="article" id="how-to-play">
        {children}

        {guide && (
          <p className="guide-link">
            {ui.page.guideAsk}{" "}
            <Link href={p(guide.path)}><strong>{ui.page.guideCta(ui.guideGame[guide.game])}</strong></Link>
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
