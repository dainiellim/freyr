"use client";

import { useLayoutEffect, useRef } from "react";
import type { RefObject } from "react";

/**
 * A card that changes pile glides there from where it was, instead of jumping: from its
 * column on a click, from where it was let go after a drag, one after another during an
 * automatic finish, and back again on undo. Off for reduced motion.
 *
 * Every render notes where each card is drawn, so the next one knows where it came from. The
 * note is where the card rests, relative to the board: any flight still under way (the deal,
 * which draws cards at the stock until they set off) is taken out, and scrolling between
 * moves doesn't matter. A drag (a CSS transform, not an animation) stays in, so a dropped
 * card glides on from where it was let go.
 * Cards going into or out of the stock are left to useStockAnimation, and a new `gameId`
 * (a fresh deal, where card ids repeat) starts over without gliding anything.
 *
 * A card can hold back its glide with a `--move-delay` style (ms): it waits where it was, then
 * goes. War lays the cards of a war one at a time this way.
 */
export function useMoveAnimation(board: RefObject<HTMLElement | null>, gameId: number, { duration = 220, easing = "cubic-bezier(0.2, 0.8, 0.3, 1)" }: { duration?: number; easing?: string } = {}) {
  // How long each glide takes and how it eases: quick and snappy by default, slower and even where the move is the show (War).
  const last = useRef<{ gameId: number; cards: Map<string, { pile: string; at: Point }> }>({ gameId, cards: new Map() });

  useLayoutEffect(() => {
    const root = board.current;
    if (!root) return;
    const prev = last.current.gameId === gameId ? last.current.cards : new Map<string, { pile: string; at: Point }>();
    const now = new Map<string, { pile: string; at: Point }>();
    const moved: { el: HTMLElement; from: Point; to: Point }[] = [];
    const base = root.getBoundingClientRect();

    for (const el of root.querySelectorAll<HTMLElement>("[data-card]")) {
      const pile = el.closest<HTMLElement>("[data-pile]")?.dataset.pile;
      if (!pile) continue;
      const id = el.dataset.card!;
      const at = resting(el, base);
      now.set(id, { pile, at });
      const was = prev.get(id);
      if (was && was.pile !== pile && was.pile !== "stock" && pile !== "stock") moved.push({ el, from: was.at, to: at });
    }
    last.current = { gameId, cards: now };
    if (!moved.length || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    for (const { el, from, to } of moved) {
      const z = el.style.zIndex;
      // Over everything on its way, so it never slides under a column.
      el.style.zIndex = "1500";
      const flight = el.animate([{ translate: `${from.x - to.x}px ${from.y - to.y}px` }, { translate: "0 0" }], {
        duration,
        easing,
        delay: parseFloat(el.style.getPropertyValue("--move-delay")) || 0,
        fill: "backwards",
      });
      const land = () => {
        el.style.zIndex = z;
      };
      flight.onfinish = land;
      flight.oncancel = land;
    }
  });
}

interface Point {
  x: number;
  y: number;
}

/** Where a card rests, relative to the board: its drawn position less any flight under way (`translate`). */
function resting(el: HTMLElement, base: DOMRect): Point {
  const rect = el.getBoundingClientRect();
  const [tx = 0, ty = 0] = (getComputedStyle(el).translate || "")
    .split(" ")
    .map((v) => parseFloat(v) || 0);
  return { x: rect.left - base.left - tx, y: rect.top - base.top - ty };
}
