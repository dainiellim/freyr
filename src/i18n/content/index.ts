import type { Translation } from "../locales";
import type { Content } from "./types";
import { de } from "./de";
import { es } from "./es";
import { fr } from "./fr";
import { it } from "./it";
import { pt } from "./pt";

/**
 * Every translated page, by language. A language's pages go in i18n/content/<code>.tsx and are
 * added here; the language goes live when it's also added to LIVE in i18n/locales.ts.
 */
export const CONTENT: Record<Translation, Content> = { es, pt, de, fr, it };

/** The pages each translation has: every page except the how-to-play guides (English only). */
export const PATHS = [
  "/", "/solitaire-turn-3", "/spider-solitaire", "/spider-solitaire-2-suits", "/spider-solitaire-4-suits",
  "/freecell", "/pyramid-solitaire", "/spades", "/hearts", "/mahjong",
  "/all-games", "/about", "/privacy", "/terms",
];
