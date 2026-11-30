"use client";

import { useEffect, useState } from "react";

/**
 * Whether `state` is stuck, worked out a moment after each move instead of while it
 * draws, so the search never holds up a card landing. The notice then arrives a beat
 * after the player settles, which reads better than it snapping on mid-move.
 */
export function useStuck<S>(state: S, isStuck: (s: S) => boolean, delay = 400): boolean {
  const [stuck, setStuck] = useState<{ state: S; value: boolean } | null>(null);
  useEffect(() => {
    const id = window.setTimeout(() => setStuck({ state, value: isStuck(state) }), delay);
    return () => window.clearTimeout(id);
  }, [state, isStuck, delay]);
  // An answer for an older position never shows.
  return stuck?.state === state && stuck.value;
}
