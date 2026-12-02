"use client";

import type { ReactNode } from "react";
import { UiContext } from "../LocaleProvider";
import { nl } from "../ui-nl";

/** Gives client components the nl interface text: only this language reaches the page's scripts. */
export default function UiNl({ children }: { children: ReactNode }) {
  return <UiContext.Provider value={nl}>{children}</UiContext.Provider>;
}
