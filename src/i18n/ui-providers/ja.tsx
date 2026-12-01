"use client";

import type { ReactNode } from "react";
import { UiContext } from "../LocaleProvider";
import { ja } from "../ui-ja";

/** Gives client components the ja interface text: only this language reaches the page's scripts. */
export default function UiJa({ children }: { children: ReactNode }) {
  return <UiContext.Provider value={ja}>{children}</UiContext.Provider>;
}
