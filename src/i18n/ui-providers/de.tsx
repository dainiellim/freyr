"use client";

import type { ReactNode } from "react";
import { UiContext } from "../LocaleProvider";
import { de } from "../ui-de";

/** Gives client components the de interface text: only this language reaches the page's scripts. */
export default function UiDe({ children }: { children: ReactNode }) {
  return <UiContext.Provider value={de}>{children}</UiContext.Provider>;
}
