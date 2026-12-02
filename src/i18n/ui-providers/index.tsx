"use client";

import dynamic from "next/dynamic";
import type { ComponentType, ReactNode } from "react";
import type { Locale } from "../locales";

/**
 * One provider per language, each loaded on its own (next/dynamic): the server renders the page's
 * language into the HTML, and the browser then fetches that language's small script and no
 * other. Imported together, the bundler merged them all into one script every page downloaded.
 */
const PROVIDERS: Record<Locale, ComponentType<{ children: ReactNode }>> = {
  en: dynamic(() => import("./en")),
  es: dynamic(() => import("./es")),
  pt: dynamic(() => import("./pt")),
  de: dynamic(() => import("./de")),
  fr: dynamic(() => import("./fr")),
  it: dynamic(() => import("./it")),
  ja: dynamic(() => import("./ja")),
  ko: dynamic(() => import("./ko")),
  zh: dynamic(() => import("./zh")),
  "zh-tw": dynamic(() => import("./zh-tw")),
  pl: dynamic(() => import("./pl")),
  nl: dynamic(() => import("./nl")),
  cs: dynamic(() => import("./cs")),
  no: dynamic(() => import("./no")),
};

/** Gives everything inside it the interface text in `locale`. */
export default function UiProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  const Provider = PROVIDERS[locale];
  return <Provider>{children}</Provider>;
}
