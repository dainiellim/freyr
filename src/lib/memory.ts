"use client";

import { useEffect, useState } from "react";
import type { History, Keep } from "@/cards";

/*
 * Settings and games in progress live here, in memory, for as long as this visit to the site
 * lasts. Moving from page to page keeps them. A refresh, a new tab or a typed address starts
 * the site again, with every setting back to its default and a new game on every table.
 * Only stats are kept in the browser's storage (see useStats).
 */
const kept = new Map<string, unknown>();

export const recall = <T>(key: string) => kept.get(key) as T | undefined;

export function remember(key: string, value: unknown) {
  kept.set(key, value);
}

/** True unless the address asks for a different deal than `seed`, as `?deal=123` does. */
export function sameDeal(seed: number) {
  try {
    const deal = Number(new URLSearchParams(window.location.search).get("deal"));
    return !deal || deal === seed;
  } catch {
    return true;
  }
}

/**
 * The game left on this table earlier in the visit, or a new one from `init`. `resumed` says
 * which, so a game picked up again isn't counted as played twice.
 */
export function useKeptGame<T extends { seed: number }>(game: string, init: () => T) {
  const [start] = useState(() => {
    const saved = recall<T>(`game.${game}`);
    return saved && sameDeal(saved.seed) ? { resumed: true, state: saved } : { resumed: false, state: init() };
  });
  const [state, setState] = useState(start.state);
  useEffect(() => remember(`game.${game}`, state), [game, state]);
  return [state, setState, start.resumed] as const;
}

/** Where to keep a game with an undo history, for useUndoable. */
export function keptHistory<S extends { seed: number }>(game: string): Keep<S> {
  return {
    load: () => {
      const saved = recall<History<S>>(`game.${game}`);
      return saved && sameDeal(saved.present.seed) ? saved : undefined;
    },
    save: (history) => remember(`game.${game}`, history),
  };
}

/**
 * Clears settings and saved matches from before settings stopped being stored. Kept: stats, and
 * the choices meant to last between visits (card back, its logo, who sits at the card tables).
 */
const KEEP = ["zol.stats.", "zol.back", "zol.backLogo", "zol.table"];
let tidied = false;
export function forgetStoredSettings() {
  if (tidied) return;
  tidied = true;
  try {
    for (const key of Object.keys(localStorage)) {
      if (key.startsWith("zol.") && !KEEP.some((k) => (k.endsWith(".") ? key.startsWith(k) : key === k))) localStorage.removeItem(key);
    }
  } catch {}
}
