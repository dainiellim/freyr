import type { MetadataRoute } from "next";
import { GAMES, GUIDE_PAGES } from "@/lib/games";
import { abs } from "@/lib/site";
import { guideUrl } from "@/lib/guides";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const games = GAMES.filter((g) => g.ready).map((g) => ({
    url: abs(g.path),
    priority: g.path === "/" ? 1 : 0.9,
    // Image sitemap entries, so Google Images finds the guide pictures.
    images: (g.images ?? []).map(guideUrl),
  }));
  const guides = GUIDE_PAGES.map((g) => ({ url: abs(g.path), priority: 0.7 }));
  return [...games, { url: abs("/guides"), priority: 0.6 }, ...guides, { url: abs("/all-games"), priority: 0.6 }, { url: abs("/about"), priority: 0.3 }, { url: abs("/privacy"), priority: 0.2 }, { url: abs("/terms"), priority: 0.2 }];
}
