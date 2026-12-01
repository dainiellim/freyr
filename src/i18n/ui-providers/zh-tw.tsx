"use client";

import type { ReactNode } from "react";
import { UiContext } from "../LocaleProvider";
import { zhTw } from "../ui-zh-tw";

/** Gives client components the zh-tw interface text: only this language reaches the page's scripts. */
export default function UiZhTw({ children }: { children: ReactNode }) {
  return <UiContext.Provider value={zhTw}>{children}</UiContext.Provider>;
}
