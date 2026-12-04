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
import { esTriPeaks } from "./tripeaks/es";
import { ptTriPeaks } from "./tripeaks/pt";
import { deTriPeaks } from "./tripeaks/de";
import { frTriPeaks } from "./tripeaks/fr";
import { itTriPeaks } from "./tripeaks/it";
import { jaTriPeaks } from "./tripeaks/ja";
import { koTriPeaks } from "./tripeaks/ko";
import { zhTriPeaks } from "./tripeaks/zh";
import { esGolf } from "./golf/es";
import { ptGolf } from "./golf/pt";
import { deGolf } from "./golf/de";
import { frGolf } from "./golf/fr";
import { itGolf } from "./golf/it";
import { jaGolf } from "./golf/ja";
import { koGolf } from "./golf/ko";
import { zhGolf } from "./golf/zh";
import { zhTwGolf } from "./golf/zh-tw";
import { zhTwTriPeaks } from "./tripeaks/zh-tw";
import { plTriPeaks } from "./tripeaks/pl";
import { plGolf } from "./golf/pl";
import { nlTriPeaks } from "./tripeaks/nl";
import { nlGolf } from "./golf/nl";
import { csTriPeaks } from "./tripeaks/cs";
import { csGolf } from "./golf/cs";
import { noTriPeaks } from "./tripeaks/no";
import { noGolf } from "./golf/no";

/**
 * Every translated page, by language. A language's pages go in i18n/content/<code>.tsx and are
 * added here; the language goes live when it's also added to LIVE in i18n/locales.ts.
 */
export const CONTENT: Record<Translation, Content> = {
  es: { ...es, ...esGuides, ...esTriPeaks, ...esGolf },
  pt: { ...pt, ...ptGuides, ...ptTriPeaks, ...ptGolf },
  de: { ...de, ...deGuides, ...deTriPeaks, ...deGolf },
  fr: { ...fr, ...frGuides, ...frTriPeaks, ...frGolf },
  it: { ...it, ...itGuides, ...itTriPeaks, ...itGolf },
  ja: { ...ja, ...jaGuides, ...jaTriPeaks, ...jaGolf },
  ko: { ...ko, ...koGuides, ...koTriPeaks, ...koGolf },
  zh: { ...zh, ...zhGuides, ...zhTriPeaks, ...zhGolf },
  "zh-tw": { ...zhTw, ...zhTwGuides, ...zhTwTriPeaks, ...zhTwGolf },
  pl: { ...pl, ...plGuides, ...plTriPeaks, ...plGolf },
  nl: { ...nl, ...nlGuides, ...nlTriPeaks, ...nlGolf },
  cs: { ...cs, ...csGuides, ...csTriPeaks, ...csGolf },
  no: { ...no, ...noGuides, ...noTriPeaks, ...noGolf },
};

/**
 * The pages each translation has: every page, the how-to-play guides included (i18n/content/guides),
 * less games not translated into that language yet (`translatedTo` in lib/games.ts).
 */
export const PATHS = [
  "/", "/solitaire-turn-3", "/spider-solitaire", "/spider-solitaire-2-suits", "/spider-solitaire-4-suits",
  "/freecell", "/freecell-3-cells", "/freecell-2-cells", "/freecell-1-cell", "/pyramid-solitaire", "/tripeaks-solitaire", "/golf-solitaire", "/putt-putt-solitaire", "/spades", "/hearts", "/mahjong",
  "/guides", "/guides/how-to-play-solitaire", "/guides/how-to-play-spider-solitaire", "/guides/how-to-play-freecell",
  "/guides/how-to-play-pyramid-solitaire", "/guides/how-to-play-tripeaks-solitaire", "/guides/how-to-play-golf-solitaire", "/guides/how-to-play-spades", "/guides/how-to-play-hearts", "/guides/how-to-play-mahjong",
  "/all-games", "/about", "/privacy", "/terms",
];
