"use client";

import { createContext, useContext } from "react";
import type { ReactNode } from "react";
import { localePath } from "./locales";
import type { Locale } from "./locales";
import { UI } from "./ui";

const LocaleContext = createContext<Locale>("en");

/** Gives client components (the game tables, the header, the contact form) the page's language. */
export default function LocaleProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>;
}

export const useLocale = () => useContext(LocaleContext);

/** The interface text in the page's language. */
export const useUi = () => UI[useLocale()];

/** Turns an English path into this language's: "/freecell" → "/es/freecell". */
export function useLocalePath() {
  const locale = useLocale();
  return (path: string) => localePath(locale, path);
}
