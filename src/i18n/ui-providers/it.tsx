"use client";

import type { ReactNode } from "react";
import { UiContext } from "../LocaleProvider";
import { it } from "../ui-it";

/** Gives client components the it interface text: only this language reaches the page's scripts. */
export default function UiIt({ children }: { children: ReactNode }) {
  return <UiContext.Provider value={it}>{children}</UiContext.Provider>;
}
