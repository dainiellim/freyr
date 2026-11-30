import { describe, expect, it } from "vitest";
import { CONTENT, PATHS } from ".";
import { TRANSLATIONS, isLive } from "../locales";

/** The search-result rules in types.ts, for every live translation. */
describe.each(TRANSLATIONS.filter(isLive))("%s pages", (locale) => {
  const pages = CONTENT[locale];

  it("has every translated page", () => {
    expect(PATHS.filter((path) => !pages[path])).toEqual([]);
  });

  it.each(PATHS)("%s fits in search results", (path) => {
    const page = pages[path];
    expect(page.title.length, page.title).toBeLessThanOrEqual(48);
    expect(page.description.length, page.description).toBeGreaterThanOrEqual(110);
    expect(page.description.length, page.description).toBeLessThanOrEqual(160);
  });

  it("uses a different title and description on every page", () => {
    const titles = PATHS.map((path) => pages[path].title);
    const descriptions = PATHS.map((path) => pages[path].description);
    expect(new Set(titles).size).toBe(titles.length);
    expect(new Set(descriptions).size).toBe(descriptions.length);
  });
});
