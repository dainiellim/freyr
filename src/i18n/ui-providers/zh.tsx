"use client";

import type { ReactNode } from "react";
import { UiContext } from "../LocaleProvider";
import { zh } from "../ui-zh";

/** Gives client components the zh interface text: only this language reaches the page's scripts. */
export default function UiZh({ children }: { children: ReactNode }) {
  return <UiContext.Provider value={zh}>{children}</UiContext.Provider>;
}
