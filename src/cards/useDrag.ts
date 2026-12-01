"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";

/** A card (and everything stacked on top of it) picked up from a pile. */
export interface DragSource {
  pile: string;
  index: number;
}

export interface DragState extends DragSource {
  dx: number;
  dy: number;
}

interface Options {
  canDrag: (src: DragSource) => boolean;
  /** Return false to send the cards back where they came from. */
  onDrop: (src: DragSource, target: string) => boolean;
  /**
   * A press that never moved far enough to count as a drag. Return false when the
   * card had nowhere to go, and it gives a little shake.
   */
  onClick: (src: DragSource) => boolean | void;
  /** Lets the pile under a dragged card light up when the drop would be legal. */
  canDropOn?: (src: DragSource, target: string) => boolean;
}

/** How far a press can wander and still be a click: fingers wobble more than a mouse. */
const CLICK_SLOP = { mouse: 6, touch: 10 };
/** A drag this short that lands back on its own pile was a fumbled click, not a drop. */
const FUMBLE = 16;

function pileElementAt(x: number, y: number): HTMLElement | null {
  return document.elementFromPoint(x, y)?.closest<HTMLElement>("[data-pile]") ?? null;
}

/**
 * True while the card, or any card stacked on it in the same pile, is still flying to its
 * spot (a deal, a draw, a move, undo or auto finish). Only the glides started from script
 * count: CSS effects such as the hint glow or the shake stay clickable.
 */
function inFlight(card: Element): boolean {
  const pile = card.closest("[data-pile]");
  const cards = pile ? [...pile.querySelectorAll("[data-card]")] : [card];
  const from = cards.indexOf(card);
  return cards
    .slice(Math.max(from, 0))
    .some((el) => el.getAnimations().some((a) => a.constructor === Animation && a.playState !== "finished"));
}

function nudge(el: Element) {
  el.classList.remove("fc-nudge");
  // Force a reflow so the animation restarts on repeated taps.
  void (el as HTMLElement).offsetWidth;
  el.classList.add("fc-nudge");
  el.addEventListener("animationend", () => el.classList.remove("fc-nudge"), { once: true });
}

/**
 * Pointer-based drag and drop that works the same for mouse and touch.
 * Piles mark themselves with `data-pile="<id>"`; dragged cards must have
 * `pointer-events: none` so the pile underneath can be found on release.
 */
export function useDrag({ canDrag, onDrop, onClick, canDropOn }: Options) {
  const [drag, setDrag] = useState<DragState | null>(null);
  const latest = useRef({ canDrag, onDrop, onClick, canDropOn });
  latest.current = { canDrag, onDrop, onClick, canDropOn };
  const cleanup = useRef<() => void>(() => {});

  useEffect(() => () => cleanup.current(), []);

  const start = useCallback((e: ReactPointerEvent, src: DragSource) => {
    if (e.button !== 0) return;
    e.preventDefault();
    // A card can only be picked up once it has landed.
    if (e.currentTarget.hasAttribute("data-card") && inFlight(e.currentTarget)) return;
    cleanup.current();

    const pressed = e.currentTarget;
    const startX = e.clientX;
    const startY = e.clientY;
    const grabbed = e.currentTarget.getBoundingClientRect();
    // Where the top dragged card's centre sits relative to the pointer.
    const centreX = grabbed.left + grabbed.width / 2 - startX;
    const centreY = grabbed.top + Math.min(grabbed.height / 2, 30) - startY;
    const draggable = latest.current.canDrag(src);
    const slop = e.pointerType === "mouse" ? CLICK_SLOP.mouse : CLICK_SLOP.touch;
    let moved = false;
    let lit: HTMLElement | null = null;

    // Pointer first, then the dragged card's centre, so near-misses still land.
    const targetAt = (x: number, y: number) => {
      const el = pileElementAt(x, y) ?? pileElementAt(x + centreX, y + centreY);
      return el && el.dataset.pile !== src.pile ? el : null;
    };
    const light = (el: HTMLElement | null) => {
      if (el === lit) return;
      lit?.classList.remove("fc-over");
      lit = el;
      lit?.classList.add("fc-over");
    };

    const move = (ev: PointerEvent) => {
      const dx = ev.clientX - startX;
      const dy = ev.clientY - startY;
      if (!moved && Math.hypot(dx, dy) < slop) return;
      moved = true;
      if (!draggable) return;
      setDrag({ ...src, dx, dy });
      const over = targetAt(ev.clientX, ev.clientY);
      const legal = over && latest.current.canDropOn?.(src, over.dataset.pile!);
      light(legal ? over : null);
    };

    const click = () => {
      const handled = latest.current.onClick(src);
      if (handled === false && pressed.classList.contains("fc-face")) nudge(pressed);
    };

    const up = (ev: PointerEvent) => {
      cleanup.current();
      setDrag(null);
      if (!moved) return click();
      const onOwnPile = pileElementAt(ev.clientX, ev.clientY)?.dataset.pile === src.pile;
      // Nothing to drag (the stock): letting go anywhere on it is a click, however
      // much a quick tap moved.
      if (!draggable) {
        if (onOwnPile || pressed.contains(document.elementFromPoint(ev.clientX, ev.clientY))) click();
        return;
      }
      const target = targetAt(ev.clientX, ev.clientY)?.dataset.pile;
      if (target) {
        latest.current.onDrop(src, target);
        return;
      }
      // A short slip that comes back down on its own pile was meant as a click.
      if (onOwnPile && Math.hypot(ev.clientX - startX, ev.clientY - startY) < FUMBLE) click();
    };

    const cancel = () => {
      cleanup.current();
      setDrag(null);
    };

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", cancel);
    cleanup.current = () => {
      light(null);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", cancel);
      cleanup.current = () => {};
    };
  }, []);

  /** Inline style for a card: lifted and offset while it is being dragged. */
  const dragStyle = useCallback(
    (pile: string, index: number) =>
      drag && drag.pile === pile && index >= drag.index
        ? {
            transform: `translate(${drag.dx}px, ${drag.dy}px)`,
            zIndex: 1000 + index,
            pointerEvents: "none" as const,
          }
        : undefined,
    [drag],
  );

  return { drag, start, dragStyle };
}
