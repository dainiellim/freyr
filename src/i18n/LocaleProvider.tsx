"use client";

import { createContext, useContext } from "react";
import type { ReactNode } from "react";
import { localePath } from "./locales";
import type { Locale } from "./locales";
import type { Ui } from "./ui-en";

const LocaleContext = createContext<Locale>("en");

/** The page's interface text, filled by its language's provider (i18n/ui-providers). */
export const UiContext = createContext<Ui | null>(null);

/** Gives client components (the game tables, the header, the contact form) the page's language. */
export default function LocaleProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>;
}

export const useLocale = () => useContext(LocaleContext);

/** The interface text in the page's language. */
export function useUi(): Ui {
  const ui = useContext(UiContext);
  if (!ui) throw new Error("useUi() needs the page's UiProvider (see RootShell)");
  return ui;
}

/** Turns an English path into this language's: "/freecell" → "/es/freecell". */
export function useLocalePath() {
  const locale = useLocale();
  return (path: string) => localePath(locale, path);
}
