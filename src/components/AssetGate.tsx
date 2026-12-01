"use client";

import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { allCardImages } from "@/cards/art";
import { cardBackSrc } from "@/cards/back";
import { KINDS, TILE_BODY, faceImage } from "@/games/mahjong/tiles";
import { markGameReady } from "@/lib/gameReady";

/** Each image asked for on this visit, once: moving between games starts at once, and the table's
 * placeholder and the game share one download. */
const pending = new Map<string, Promise<void>>();
/**
 * The decoded pictures themselves, held for the whole visit. Let go, the browser can drop the
 * decoded copy, and a card face turned up mid-animation then shows as a blank outline.
 */
const kept: HTMLImageElement[] = [];

/**
 * Loads an image and settles once it is ready to draw (decoded). A failed image settles too, so it
 * never holds up a game. `priority` tells the browser what to fetch first: the card back, which
 * the placeholder deck shows, before the faces.
 */
export function loadImage(src: string, priority: "high" | "low" | "auto" = "auto"): Promise<void> {
  let ready = pending.get(src);
  if (!ready) {
    const img = new Image();
    img.fetchPriority = priority;
    img.src = src;
    kept.push(img);
    ready = img.decode().catch(() => {});
    pending.set(src, ready);
  }
  return ready;
}

/** Never wait longer than this: a very slow connection still gets a game. */
const MAX_WAIT = 10000;

/**
 * Starts the game only once its pictures are ready: every card face and the chosen card back
 * (or the Mahjong tiles). Without it, a first visit on a slow connection dealt cards whose
 * pictures hadn't arrived, and face-down cards showed up empty. Until then `fallback` (the
 * felt-coloured table, the same size) shows, so nothing on the page moves. Wrapping the whole
 * game means its deal, sounds and timers wait too. Renders nothing on the server, as games
 * deal a random hand.
 */
export default function AssetGate({ tiles = false, fallback, children }: { tiles?: boolean; fallback: ReactNode; children: ReactNode }) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let live = true;
    // The back first: the deck appears on the table with it while the faces arrive.
    const loads = tiles
      ? [TILE_BODY, ...KINDS.map(faceImage)].map((src) => loadImage(src))
      : [loadImage(cardBackSrc(), "high"), ...allCardImages().map((src) => loadImage(src, "low"))];
    const timeout = new Promise<void>((done) => setTimeout(done, MAX_WAIT));
    Promise.race([Promise.all(loads), timeout]).then(() => {
      markGameReady();
      if (live) setReady(true);
    });
    return () => {
      live = false;
    };
  }, [tiles]);
  return ready ? children : fallback;
}
