import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import GamePage from "@/components/GamePage";
import GuideArticle from "@/components/GuideArticle";
import { AllGames, GuideHub } from "@/components/GameLists";
import Solitaire from "@/games/solitaire/Solitaire";
import Spider from "@/games/spider/Spider";
import FreeCell from "@/games/freecell/FreeCell";
import Pyramid from "@/games/pyramid/Pyramid";
import TriPeaks from "@/games/tripeaks/TriPeaks";
import Golf from "@/games/golf/Golf";
import Spades from "@/games/spades/Spades";
import Hearts from "@/games/hearts/Hearts";
import Mahjong from "@/games/mahjong/Mahjong";
import { GUIDE_PAGES } from "@/lib/games";
import { CONTENT, PATHS } from "@/i18n/content";
import { TRANSLATIONS, alternates, isLive, isTranslation, openGraph } from "@/i18n/locales";
import type { Translation } from "@/i18n/locales";
import { UI } from "@/i18n/ui";

type Params = Promise<{ locale: string; slug?: string[] }>;

/** Every page in every translation, at the same English slugs as the English site. */
export const dynamicParams = false;
export const generateStaticParams = () =>
  TRANSLATIONS.filter(isLive).flatMap((locale) =>
    PATHS.filter((path) => CONTENT[locale][path]).map((path) => ({ locale, slug: path === "/" ? [] : path.slice(1).split("/") })),
  );

const pathOf = (slug?: string[]) => (slug?.length ? `/${slug.join("/")}` : "/");

/** The game on each game page. */
const TABLES: Record<string, (locale: Translation) => ReactNode> = {
  "/": (l) => <Solitaire drawCount={1} title={UI[l].nav.solitaire} />,
  "/solitaire-turn-3": (l) => <Solitaire drawCount={3} title={UI[l].nav.solitaire} />,
  "/spider-solitaire": () => <Spider suits={1} />,
  "/spider-solitaire-2-suits": () => <Spider suits={2} />,
  "/spider-solitaire-4-suits": () => <Spider suits={4} />,
  "/freecell": () => <FreeCell />,
  "/freecell-3-cells": () => <FreeCell cells={3} />,
  "/freecell-2-cells": () => <FreeCell cells={2} />,
  "/freecell-1-cell": () => <FreeCell cells={1} />,
  "/pyramid-solitaire": () => <Pyramid />,
  "/tripeaks-solitaire": () => <TriPeaks />,
  "/golf-solitaire": () => <Golf wrap={false} />,
  "/putt-putt-solitaire": () => <Golf wrap />,
  "/spades": () => <Spades />,
  "/hearts": () => <Hearts />,
  "/mahjong": () => <Mahjong />,
};

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, slug } = await params;
  const path = pathOf(slug);
  const page = isTranslation(locale) ? CONTENT[locale][path] : undefined;
  if (!isTranslation(locale) || !page) return {};
  const guide = path.startsWith("/guides/");
  return {
    title: path === "/" ? { absolute: `${page.title} | Zolitaire` } : page.title,
    description: page.description,
    alternates: alternates(locale, path),
    openGraph: openGraph(locale, path, { title: page.title, description: page.description, type: guide ? "article" : "website" }),
  };
}

export default async function Page({ params }: { params: Params }) {
  const { locale, slug } = await params;
  const path = pathOf(slug);
  if (!isTranslation(locale)) notFound();
  const page = CONTENT[locale][path];
  if (!page) notFound();

  if (TABLES[path]) {
    return (
      <GamePage path={path} locale={locale} name={page.name ?? page.title} description={page.description} faq={page.faq} game={TABLES[path](locale)}>
        {page.body}
      </GamePage>
    );
  }
  const guide = GUIDE_PAGES.find((g) => g.path === path);
  if (guide) {
    return (
      <GuideArticle path={path} locale={locale} game={guide.game} headline={page.h1 ?? page.title} description={page.description} published={page.published ?? "2026-12-01"} faq={page.faq ?? []}>
        {page.body}
      </GuideArticle>
    );
  }
  if (path === "/all-games") return <AllGames locale={locale} h1={page.h1 ?? page.title} lede={page.lede ?? ""} />;
  if (path === "/guides") return <GuideHub locale={locale} h1={page.h1 ?? page.title} lede={page.lede ?? ""} description={page.description} />;
  return page.body;
}
