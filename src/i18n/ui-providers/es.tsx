"use client";

import type { ReactNode } from "react";
import { UiContext } from "../LocaleProvider";
import { es } from "../ui-es";

/** Gives client components the es interface text: only this language reaches the page's scripts. */
export default function UiEs({ children }: { children: ReactNode }) {
  return <UiContext.Provider value={es}>{children}</UiContext.Provider>;
}
