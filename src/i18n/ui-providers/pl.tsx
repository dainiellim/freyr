"use client";

import type { ReactNode } from "react";
import { UiContext } from "../LocaleProvider";
import { pl } from "../ui-pl";

/** Gives client components the pl interface text: only this language reaches the page's scripts. */
export default function UiPl({ children }: { children: ReactNode }) {
  return <UiContext.Provider value={pl}>{children}</UiContext.Provider>;
}
