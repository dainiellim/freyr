import type { Translation } from "../locales";
import type { Content } from "./types";
import { deGuides } from "./guides/de";
import { esGuides } from "./guides/es";
import { frGuides } from "./guides/fr";
import { itGuides } from "./guides/it";
import { jaGuides } from "./guides/ja";
import { koGuides } from "./guides/ko";
import { zhGuides } from "./guides/zh";
import { zhTwGuides } from "./guides/zh-tw";
import { ptGuides } from "./guides/pt";
import { plGuides } from "./guides/pl";
import { nlGuides } from "./guides/nl";
import { csGuides } from "./guides/cs";
import { noGuides } from "./guides/no";
import { de } from "./de";
import { es } from "./es";
import { fr } from "./fr";
import { it } from "./it";
import { ja } from "./ja";
import { ko } from "./ko";
import { zh } from "./zh";
import { zhTw } from "./zh-tw";
import { pt } from "./pt";
import { pl } from "./pl";
import { nl } from "./nl";
import { cs } from "./cs";
import { no } from "./no";

/**
 * Every translated page, by language. A language's pages go in i18n/content/<code>.tsx and are
 * added here; the language goes live when it's also added to LIVE in i18n/locales.ts.
 */
export const CONTENT: Record<Translation, Content> = {
  es: { ...es, ...esGuides },
  pt: { ...pt, ...ptGuides },
  de: { ...de, ...deGuides },
  fr: { ...fr, ...frGuides },
  it: { ...it, ...itGuides },
  ja: { ...ja, ...jaGuides },
  ko: { ...ko, ...koGuides },
  zh: { ...zh, ...zhGuides },
  "zh-tw": { ...zhTw, ...zhTwGuides },
  pl: { ...pl, ...plGuides },
  nl: { ...nl, ...nlGuides },
  cs: { ...cs, ...csGuides },
  no: { ...no, ...noGuides },
};

/** The pages each translation has: every page, the how-to-play guides included (i18n/content/guides). */
export const PATHS = [
  "/", "/solitaire-turn-3", "/spider-solitaire", "/spider-solitaire-2-suits", "/spider-solitaire-4-suits",
  "/freecell", "/freecell-3-cells", "/freecell-2-cells", "/freecell-1-cell", "/pyramid-solitaire", "/spades", "/hearts", "/mahjong",
  "/guides", "/guides/how-to-play-solitaire", "/guides/how-to-play-spider-solitaire", "/guides/how-to-play-freecell",
  "/guides/how-to-play-pyramid-solitaire", "/guides/how-to-play-spades", "/guides/how-to-play-hearts", "/guides/how-to-play-mahjong",
  "/all-games", "/about", "/privacy", "/terms",
];
