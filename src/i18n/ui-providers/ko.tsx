"use client";

import type { ReactNode } from "react";
import { UiContext } from "../LocaleProvider";
import { ko } from "../ui-ko";

/** Gives client components the ko interface text: only this language reaches the page's scripts. */
export default function UiKo({ children }: { children: ReactNode }) {
  return <UiContext.Provider value={ko}>{children}</UiContext.Provider>;
}
