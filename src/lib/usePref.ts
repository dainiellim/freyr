"use client";

import { useCallback, useEffect, useState } from "react";
import { forgetStoredSettings, recall, remember } from "./memory";

/**
 * A setting, like Draw 3 or a game to 100. It lasts while you move around the site and goes
 * back to `fallback` on a refresh: nothing is stored in the browser.
 */
export function usePref<T>(key: string, fallback: T) {
  const [value, setValue] = useState<T>(() => recall<T>(`pref.${key}`) ?? fallback);

  const update = useCallback(
    (next: T) => {
      setValue(next);
      remember(`pref.${key}`, next);
    },
    [key],
  );

  return [value, update] as const;
}

/** A value stored in this browser, kept across refreshes and visits. Falls back quietly if storage is blocked. */
function useStored<T>(key: string, fallback: T) {
  const [value, setValue] = useState<T>(fallback);

  useEffect(() => {
    forgetStoredSettings();
    try {
      const raw = localStorage.getItem(`zol.${key}`);
      if (raw !== null) setValue(JSON.parse(raw) as T);
    } catch {}
  }, [key]);

  const update = useCallback(
    (next: T) => {
      setValue(next);
      try {
        localStorage.setItem(`zol.${key}`, JSON.stringify(next));
      } catch {}
    },
    [key],
  );

  return [value, update] as const;
}

export interface Stats {
  played: number;
  won: number;
}

/** Counts games started and won, per game and variant. The only thing kept across refreshes. */
export function useStats(key: string) {
  const [stats, setStats] = useStored<Stats>(`stats.${key}`, { played: 0, won: 0 });
  const record = useCallback(
    (field: keyof Stats) => setStats({ ...stats, [field]: stats[field] + 1 }),
    [stats, setStats],
  );
  return [stats, record] as const;
}

/**
 * `?deal=123` in the URL replays that deal (handy for sharing and for visual tests).
 * A refresh always deals a new game, even though the address still has the old number.
 */
export function initialSeed(fallback: () => number): number {
  try {
    const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    if (nav?.type === "reload") return fallback();
    const deal = Number(new URLSearchParams(window.location.search).get("deal"));
    if (Number.isInteger(deal) && deal > 0) return deal;
  } catch {}
  return fallback();
}
