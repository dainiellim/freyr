"use client";

import type { ReactNode } from "react";
import { UiContext } from "../LocaleProvider";
import { pt } from "../ui-pt";

/** Gives client components the pt interface text: only this language reaches the page's scripts. */
export default function UiPt({ children }: { children: ReactNode }) {
  return <UiContext.Provider value={pt}>{children}</UiContext.Provider>;
}
