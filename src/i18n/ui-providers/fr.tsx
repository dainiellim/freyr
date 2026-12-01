"use client";

import type { ReactNode } from "react";
import { UiContext } from "../LocaleProvider";
import { fr } from "../ui-fr";

/** Gives client components the fr interface text: only this language reaches the page's scripts. */
export default function UiFr({ children }: { children: ReactNode }) {
  return <UiContext.Provider value={fr}>{children}</UiContext.Provider>;
}
