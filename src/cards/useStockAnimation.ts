"use client";

import { useLayoutEffect, useRef } from "react";
import type { RefObject } from "react";
import { cardBackSrc } from "./back";

/**
 * Cards coming out of the stock fly from it instead of just appearing. On a fresh deal
 * every card on the table flies out, one at a time in `dealOrder`; after that, any card
 * that has just left the stock (a draw, or Spider dealing a row). Waits for `ready`
 * (the real card size) so the flights start from the right place. Off for reduced motion.
 *
 * Needs `data-pile="stock"` on the stock and a `data-pile` on every pile the cards land
 * in. `dealOrder` gets the pile id and the card's index in it. Games with no stock
 * (FreeCell) deal from the top middle of the board instead.
 *
 * A draw (not a fresh deal) also flips each face-up card over on its way: it leaves the stock
 * showing its back and turns face up halfway (`flip`, on by default).
 */
export function useStockAnimation(
  board: RefObject<HTMLElement | null>,
  { gameId, stock, ready, dealOrder, step = 25, flip = true }: {
    gameId: number;
    stock: readonly { id: string }[];
    ready: boolean;
    dealOrder: (pile: string, index: number) => number;
    step?: number;
    flip?: boolean;
  },
) {
  const last = useRef<{ gameId: number; stock: Set<string>; from: DOMRect } | null>(null);

  useLayoutEffect(() => {
    const root = board.current;
    if (!root || !ready) return;
    // With no stock, a zero-width spot at the top middle: each card is centred on it.
    const area = root.getBoundingClientRect();
    const from =
      root.querySelector('[data-pile="stock"]')?.getBoundingClientRect() ??
      new DOMRect(area.left + area.width / 2, area.top, 0, 0);
    const prev = last.current;
    const inStock = new Set(stock.map((c) => c.id));
    last.current = { gameId, stock: inStock, from };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const fresh = prev?.gameId !== gameId;
    const flying: { el: HTMLElement; order: number }[] = [];
    for (const el of root.querySelectorAll<HTMLElement>("[data-card]")) {
      const id = el.dataset.card!;
      const pile = el.closest<HTMLElement>("[data-pile]");
      if (!pile || pile.dataset.pile === "stock" || inStock.has(id)) continue;
      if (!fresh && !prev?.stock.has(id)) continue;
      const index = [...pile.querySelectorAll("[data-card]")].indexOf(el);
      flying.push({ el, order: fresh ? dealOrder(pile.dataset.pile!, index) : flying.length });
    }
    flying.sort((a, b) => a.order - b.order);

    const origin = fresh || !prev ? from : prev.from;
    flying.forEach(({ el }, k) => {
      const to = el.getBoundingClientRect();
      const left = origin.width ? origin.left : origin.left - to.width / 2;
      const from = `${left - to.left}px ${origin.top - to.top}px`;
      const easing = "cubic-bezier(0.2, 0.8, 0.3, 1)";
      const face = el.classList.contains("fc-face");
      if (flip && face && !fresh) {
        flipOver(el, from, { delay: k * 70, easing });
        return;
      }
      // A face-up card waiting its turn would sit on the stock showing its face, as if
      // the stock had a card turned up. It stays hidden until it sets off.
      const keyframes = face
        ? [{ translate: from, opacity: 0 }, { translate: from, opacity: 1, offset: 0.001 }, { translate: "0 0", opacity: 1 }]
        : [{ translate: from }, { translate: "0 0" }];
      el.animate(keyframes, {
        duration: 280,
        delay: k * step,
        easing,
        fill: "backwards",
      });
    });
  });
}

/**
 * Flies a card in from `from` while turning it over: a copy of the card back covers the face
 * for the first half of the turn, and the card itself rotates from 180° to 0°, so the swap
 * happens edge-on where nobody can see it.
 */
function flipOver(el: HTMLElement, from: string, { delay, easing }: { delay: number; easing: string }) {
  const duration = 340;
  const back = document.createElement("img");
  back.src = cardBackSrc();
  back.alt = "";
  // Painted only once decoded: a card turning in 3D could otherwise show as a blank outline for a moment.
  back.decoding = "sync";
  back.className = "fc-flip-back";
  el.appendChild(back);
  const z = el.style.zIndex;
  el.style.zIndex = "1500";
  const turn = el.animate(
    [
      { translate: from, transform: "perspective(700px) rotateY(180deg)" },
      { translate: "0 0", transform: "perspective(700px) rotateY(0deg)" },
    ],
    { duration, delay, easing, fill: "backwards" },
  );
  back.animate([{ opacity: 1 }, { opacity: 1, offset: 0.5 }, { opacity: 0, offset: 0.5001 }, { opacity: 0 }], {
    duration,
    delay,
    easing,
    fill: "both",
  });
  const done = () => {
    back.remove();
    el.style.zIndex = z;
  };
  turn.onfinish = done;
  turn.oncancel = done;
}
