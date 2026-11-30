import type { MetadataRoute } from "next";
import { GAMES, GUIDE_PAGES } from "@/lib/games";
import { abs } from "@/lib/site";
import { guideUrl } from "@/lib/guides";
import { LIVE, languageUrls, localePath } from "@/i18n/locales";
import { CONTENT } from "@/i18n/content";

export const dynamic = "force-static";

/** A page has a version in `locale` when it's English or that language has written it. */
const hasPage = (locale: (typeof LIVE)[number], path: string) => locale === "en" || Boolean(CONTENT[locale][path]);

/**
 * Every page in every live language. Each translated page lists all its language versions
 * (xhtml:link hreflang), the same set as the page's own <link rel="alternate">, so Google pairs
 * them up from either place. The English-only guides are listed once, with no alternates.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const translated: { path: string; priority: number; images?: string[] }[] = [
    ...GAMES.filter((g) => g.ready).map((g) => ({
      path: g.path,
      priority: g.path === "/" ? 1 : 0.9,
      // Image sitemap entries, so Google Images finds the guide pictures.
      images: (g.images ?? []).map(guideUrl),
    })),
    { path: "/all-games", priority: 0.6 },
    { path: "/about", priority: 0.3 },
    { path: "/privacy", priority: 0.2 },
    { path: "/terms", priority: 0.2 },
  ];

  const pages = translated.flatMap(({ path, priority, images }) =>
    LIVE.filter((l) => hasPage(l, path)).map((locale) => ({
      url: abs(localePath(locale, path)),
      priority,
      ...(images?.length ? { images } : {}),
      alternates: { languages: languageUrls(path, abs) },
    })),
  );
  const guides = [{ url: abs("/guides"), priority: 0.6 }, ...GUIDE_PAGES.map((g) => ({ url: abs(g.path), priority: 0.7 }))];
  return [...pages, ...guides];
}
