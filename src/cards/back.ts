"use client";

import { useSyncExternalStore } from "react";
import { CARD_IMAGES } from "./art";

/** Card backs in public/cards/backs (drawn by scripts/backs/gen.mjs). The first is the default. */
export const CARD_BACKS = [
  { id: "red-lattice", name: "Red diamonds" },
  { id: "blue-lattice", name: "Blue diamonds" },
  { id: "navy-gold", name: "Navy diamonds" },
  { id: "black-red-check", name: "Red check" },
  { id: "purple-waves", name: "Purple waves" },
  { id: "teal-sunburst", name: "Teal rays" },
  { id: "plain-red", name: "Plain red" },
  { id: "green-felt", name: "Green diamonds" },
] as const;

export type CardBackId = (typeof CARD_BACKS)[number]["id"];

/** The player's back: which design, and whether it shows the logo badge. */
export interface CardBack {
  id: CardBackId;
  logo: boolean;
}

const KEY = "zol.back";
const LOGO_KEY = "zol.backLogo";
const DEFAULT: CardBack = { id: CARD_BACKS[0].id, logo: true };
const listeners = new Set<() => void>();
let current: CardBack | null = null;

/** Each back comes with the logo badge (<id>.webp) and without it (<id>-plain.webp). */
export const backImage = (id: CardBackId, logo = true) => `${CARD_IMAGES}/backs/${id}${logo ? "" : "-plain"}.webp`;

function read(): CardBack {
  if (current) return current;
  let saved: string | null = null;
  let logo: string | null = null;
  try {
    saved = localStorage.getItem(KEY);
    logo = localStorage.getItem(LOGO_KEY);
  } catch {}
  current = {
    id: CARD_BACKS.some((b) => b.id === saved) ? (saved as CardBackId) : DEFAULT.id,
    logo: logo !== "0",
  };
  return current;
}

function update(next: CardBack) {
  current = next;
  try {
    localStorage.setItem(KEY, next.id);
    localStorage.setItem(LOGO_KEY, next.logo ? "1" : "0");
  } catch {}
  new Image().src = backImage(next.id, next.logo);
  listeners.forEach((l) => l());
}

export const setCardBack = (id: CardBackId) => update({ ...read(), id });
export const setBackLogo = (logo: boolean) => update({ ...read(), logo });

/** The current back's image, for code outside React (the draw flip). */
export const cardBackSrc = () => backImage(read().id, read().logo);

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

/** The player's chosen card back, remembered in this browser. */
export const useCardBack = () => useSyncExternalStore(subscribe, read, () => DEFAULT);
