"use client";

import { useEffect, useState } from "react";

/**
 * Very small phones held upright, like an iPhone SE (320×568). Some tables need a tighter
 * layout to fit their first screen there; every other screen keeps the usual one. The CSS
 * for these layouts uses the same query in globals.css.
 */
export const TINY = "(max-width: 639px) and (max-height: 619px) and (orientation: portrait)";

/** True on a very small phone held upright (see TINY). False until mounted. */
export function useTiny() {
  const [tiny, setTiny] = useState(false);
  useEffect(() => {
    const query = window.matchMedia(TINY);
    const update = () => setTiny(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return tiny;
}
