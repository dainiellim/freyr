import { describe, expect, it } from "vitest";
import { CONTENT, PATHS } from ".";
import { TRANSLATIONS, isLive } from "../locales";
import { pageInLocale } from "@/lib/games";

/**
 * Search results cut titles and descriptions by pixel width, not characters. Chinese, Japanese
 * and Korean characters are about twice as wide as Latin letters, so they count double (as on
 * the sister sites).
 */
export const width = (text: string): number =>
  [...text].reduce((sum, ch) => sum + (/[\u1100-\u115F\u2E80-\uA4CF\uAC00-\uD7A3\uF900-\uFAFF\uFE30-\uFE4F\uFF00-\uFF60\uFFE0-\uFFE6]/.test(ch) ? 2 : 1), 0);

/** The search-result rules in types.ts, for every live translation. */
describe.each(TRANSLATIONS.filter(isLive))("%s pages", (locale) => {
  const pages = CONTENT[locale];
  /** Every page, less games (and their guides) not translated into this language yet. */
  const paths = PATHS.filter((path) => pageInLocale(path, locale));

  it("has every translated page", () => {
    expect(paths.filter((path) => !pages[path])).toEqual([]);
  });

  it("has no pages for games not translated yet", () => {
    expect(PATHS.filter((path) => !pageInLocale(path, locale) && pages[path])).toEqual([]);
  });

  it.each(paths)("%s fits in search results", (path) => {
    const page = pages[path];
    expect(width(page.title), page.title).toBeLessThanOrEqual(48);
    expect(width(page.description), page.description).toBeGreaterThanOrEqual(110);
    expect(width(page.description), page.description).toBeLessThanOrEqual(160);
  });

  it("uses a different title and description on every page", () => {
    const titles = paths.map((path) => pages[path].title);
    const descriptions = paths.map((path) => pages[path].description);
    expect(new Set(titles).size).toBe(titles.length);
    expect(new Set(descriptions).size).toBe(descriptions.length);
  });
});
