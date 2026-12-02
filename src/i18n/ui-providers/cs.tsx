"use client";

import type { ReactNode } from "react";
import { UiContext } from "../LocaleProvider";
import { cs } from "../ui-cs";

/** Gives client components the cs interface text: only this language reaches the page's scripts. */
export default function UiCs({ children }: { children: ReactNode }) {
  return <UiContext.Provider value={cs}>{children}</UiContext.Provider>;
}
