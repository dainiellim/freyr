"use client";

import type { ReactNode } from "react";
import { UiContext } from "../LocaleProvider";
import { en } from "../ui-en";

/** Gives client components the en interface text: only this language reaches the page's scripts. */
export default function UiEn({ children }: { children: ReactNode }) {
  return <UiContext.Provider value={en}>{children}</UiContext.Provider>;
}
