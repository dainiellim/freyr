"use client";

import { useSyncExternalStore } from "react";
import { CHARACTERS, DEFAULT_TABLE } from "@/components/Faces";

/**
 * Who sits at the card tables (Spades, Hearts): three character ids, to your left, across from
 * you (your partner in Spades) and to your right. Chosen in the Characters dialog, shared by
 * every table on the site and remembered in this browser.
 */
const KEY = "zol.table";
let table: string[] | null = null;
const listeners = new Set<() => void>();

const valid = (ids: unknown): ids is string[] =>
  Array.isArray(ids) && ids.length === 3 && new Set(ids).size === 3 && ids.every((id) => CHARACTERS.some((c) => c.id === id));

function read(): string[] {
  if (table) return table;
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? "null");
    table = valid(saved) ? saved : DEFAULT_TABLE;
  } catch {
    table = DEFAULT_TABLE;
  }
  return table;
}

export function setTable(ids: string[]) {
  if (!valid(ids)) return;
  table = ids;
  try {
    localStorage.setItem(KEY, JSON.stringify(ids));
  } catch {}
  listeners.forEach((l) => l());
}

/** Seats someone at `seat` (0 left, 1 across, 2 right). If they were sitting elsewhere, the two swap. */
export function seat(seatIndex: number, id: string) {
  const now = [...read()];
  const was = now.indexOf(id);
  if (was === seatIndex) return;
  if (was >= 0) now[was] = now[seatIndex];
  now[seatIndex] = id;
  setTable(now);
}

export function useTable(): string[] {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    read,
    () => DEFAULT_TABLE,
  );
}
