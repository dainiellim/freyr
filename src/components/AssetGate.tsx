"use client";

import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { allCardImages } from "@/cards/art";
import { cardBackSrc } from "@/cards/back";
import { KINDS, TILE_BODY, faceImage } from "@/games/mahjong/tiles";

/** Images already loaded on this visit, so moving between games starts at once. */
const loaded = new Set<string>();

function load(src: string): Promise<void> {
  if (loaded.has(src)) return Promise.resolve();
  const img = new Image();
  img.src = src;
  // decode() waits until the picture is ready to draw; a failed image doesn't hold up the game.
  return img.decode().then(() => void loaded.add(src), () => {});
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
    const srcs = tiles ? [TILE_BODY, ...KINDS.map(faceImage)] : [cardBackSrc(), ...allCardImages()];
    const timeout = new Promise<void>((done) => setTimeout(done, MAX_WAIT));
    Promise.race([Promise.all(srcs.map(load)), timeout]).then(() => live && setReady(true));
    return () => {
      live = false;
    };
  }, [tiles]);
  return ready ? children : fallback;
}
