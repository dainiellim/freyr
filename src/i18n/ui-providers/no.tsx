"use client";

import type { ReactNode } from "react";
import { UiContext } from "../LocaleProvider";
import { no } from "../ui-no";

/** Gives client components the no interface text: only this language reaches the page's scripts. */
export default function UiNo({ children }: { children: ReactNode }) {
  return <UiContext.Provider value={no}>{children}</UiContext.Provider>;
}
