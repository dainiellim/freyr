/**
 * The site's languages. English lives at the root (/freecell); each translation lives under its
 * own prefix with the same English slugs (/es/freecell), as on justplaycards.net. Every page is
 * translated, the how-to-play guides included.
 *
 * English first, then the five with the best return for solitaire and card games: Spanish,
 * Portuguese (Brazilian, where most players are), German, French and Italian. Then Japanese,
 * Korean and Chinese, then Polish and Dutch, then Czech and Norwegian, with the same codes as the sister sites
 * (see freya's LOCALIZATION.md): /zh is Simplified Chinese and /zh-tw Traditional (Taiwan and Hong Kong), and
 * /no is Norwegian Bokmål (lang="nb", hreflang "no" and "nb").
 */
import { pageInLocale } from "@/lib/games";

export const LOCALES = ["en", "es", "pt", "de", "fr", "it", "ja", "ko", "zh", "zh-tw", "pl", "nl", "cs", "no"] as const;
export type Locale = (typeof LOCALES)[number];

export const TRANSLATIONS = ["es", "pt", "de", "fr", "it", "ja", "ko", "zh", "zh-tw", "pl", "nl", "cs", "no"] as const;
export type Translation = (typeof TRANSLATIONS)[number];

/**
 * The languages that are live: built, linked from the language menu and listed in hreflang.
 * The others show in the menu as "coming soon". Add a language here once its pages are written.
 */
export const LIVE: readonly Locale[] = ["en", "es", "pt", "de", "fr", "it", "ja", "ko", "zh", "zh-tw", "pl", "nl", "cs", "no"];
export const isLive = (locale: Locale) => LIVE.includes(locale);

export const isTranslation = (value: string): value is Translation => (TRANSLATIONS as readonly string[]).includes(value);

/** Each language's own name for itself (so people can find theirs) and its flag, for the language menu. */
export const LOCALE_INFO: Record<Locale, { label: string; flag: string }> = {
  en: { label: "English", flag: "/flags/us.svg" },
  es: { label: "Español", flag: "/flags/es.svg" },
  pt: { label: "Português", flag: "/flags/br.svg" },
  de: { label: "Deutsch", flag: "/flags/de.svg" },
  fr: { label: "Français", flag: "/flags/fr.svg" },
  it: { label: "Italiano", flag: "/flags/it.svg" },
  ja: { label: "日本語", flag: "/flags/jp.svg" },
  ko: { label: "한국어", flag: "/flags/kr.svg" },
  zh: { label: "简体中文", flag: "/flags/cn.svg" },
  "zh-tw": { label: "繁體中文", flag: "/flags/tw.svg" },
  pl: { label: "Polski", flag: "/flags/pl.svg" },
  nl: { label: "Nederlands", flag: "/flags/nl.svg" },
  cs: { label: "Čeština", flag: "/flags/cz.svg" },
  no: { label: "Norsk", flag: "/flags/no.svg" },
};

/** For <html lang>, and for dates and numbers. The script is what tells the two Chineses apart. */
export const LANG_TAG: Record<Locale, string> = {
  en: "en", es: "es", pt: "pt-BR", de: "de", fr: "fr", it: "it", ja: "ja", ko: "ko", zh: "zh-Hans", "zh-tw": "zh-Hant", pl: "pl", nl: "nl", cs: "cs", no: "nb",
};

/**
 * For hreflang: one edition per language for every country that speaks it. Plain "zh" makes
 * Simplified the version for Chinese searchers in general; Taiwan and Hong Kong, which read
 * Traditional, get /zh-tw (as on the sister sites).
 */
export const HREFLANG: Record<Locale, string[]> = {
  en: ["en"], es: ["es"], pt: ["pt"], de: ["de"], fr: ["fr"], it: ["it"], ja: ["ja"], ko: ["ko"], zh: ["zh"], "zh-tw": ["zh-TW", "zh-HK"], pl: ["pl"], nl: ["nl"], cs: ["cs"], no: ["no", "nb"],
};

/** For og:locale. */
export const OG_LOCALE: Record<Locale, string> = {
  en: "en_US", es: "es_ES", pt: "pt_BR", de: "de_DE", fr: "fr_FR", it: "it_IT", ja: "ja_JP", ko: "ko_KR", zh: "zh_CN", "zh-tw": "zh_TW", pl: "pl_PL", nl: "nl_NL", cs: "cs_CZ", no: "nb_NO",
};

/** `path` (an English path like "/freecell") in `locale`. An English-only page stays at its English path. */
export const localePath = (locale: Locale, path: string) =>
  locale === "en" ? path : `/${locale}${path === "/" ? "" : path}`;

/** Splits "/es/freecell" into its locale and English path. */
export function splitLocale(pathname: string): { locale: Locale; path: string } {
  const [, first, ...rest] = pathname.split("/");
  if (isTranslation(first)) return { locale: first, path: `/${rest.join("/")}`.replace(/\/$/, "") || "/" };
  return { locale: "en", path: pathname || "/" };
}

/** Every language version of a page, keyed by hreflang, plus x-default (English). */
export const languageUrls = (path: string, url: (p: string) => string = (p) => p) => ({
  ...Object.fromEntries(liveFor(path).flatMap((l) => HREFLANG[l].map((tag) => [tag, url(localePath(l, path))]))),
  "x-default": url(path),
});

/** The live languages a page exists in. */
export const liveFor = (path: string) => LIVE.filter((l) => pageInLocale(path, l));

/** This page in language `l`, or that language's home page when the page isn't translated yet. */
export const localeHref = (l: Locale, path: string) => localePath(l, pageInLocale(path, l) ? path : "/");

/**
 * Metadata `alternates` for a page: its own canonical URL plus every language version, so search
 * engines treat them as translations, not duplicates.
 */
export const alternates = (locale: Locale, path: string) =>
  ({ canonical: localePath(locale, path), languages: languageUrls(path) });

/** The one sharing picture for every page and language: the AZ mark and "Zolitaire.io" on felt (public/og.png). */
export const OG_IMAGE = { url: "/og.png", width: 1200, height: 630, alt: "Zolitaire.io" };

/**
 * Metadata `openGraph` for a page. A page's openGraph replaces its layout's rather than merging
 * with it, so every page needs the site name, type and locale, not just its title. It also lists
 * the page's other live languages (og:locale:alternate).
 */
export const openGraph = (locale: Locale, path: string, og: { title: string; description: string; type?: "website" | "article" }) => ({
  siteName: "Zolitaire",
  type: og.type ?? "website",
  url: localePath(locale, path),
  title: og.title,
  description: og.description,
  locale: OG_LOCALE[locale],
  images: [OG_IMAGE],
  alternateLocale: liveFor(path).filter((l) => l !== locale).map((l) => OG_LOCALE[l]),
});
