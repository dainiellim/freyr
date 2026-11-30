"use client";

import { useEffect, useLayoutEffect, useState } from "react";
import type { RefObject } from "react";
import { CARD_RATIO, isCompact } from "./layout";

/** Gap between columns, as a fraction of card width. Narrow screens use the tighter one. */
export const GAP_RATIO = 0.14;
const TIGHT_GAP_RATIO = 0.06;

/** Left clear under the table, so its rim shows above the bottom of the screen. */
const MARGIN = 8;

/** A phone held sideways. Its table scrolls to the top of the screen on load (see GameTable). */
const SIDEWAYS = "(pointer: coarse) and (orientation: landscape) and (max-height: 500px)";

/**
 * The screen height that's always there. `innerHeight` grows and shrinks as a phone's
 * address bar hides and shows, which would resize the cards mid-scroll.
 */
export const screenHeight = () => document.documentElement.clientHeight;

/**
 * Height the board can use with the whole table on the first screen: the screen, less
 * everything above the board, whatever the table puts below its felt (phone buttons), and the
 * page's `--below`: what has to share that screen under the table (an ad).
 */
export function boardRoom(el: HTMLElement) {
  const screen = screenHeight();
  const felt = el.closest<HTMLElement>(".game-felt");
  const frame = el.closest<HTMLElement>(".table-frame");
  if (!felt || !frame) return screen - 200;
  const style = getComputedStyle(felt);
  const f = felt.getBoundingClientRect();
  const t = frame.getBoundingClientRect();
  const sideways = window.matchMedia(SIDEWAYS).matches;
  const start = sideways ? 0 : t.top + window.scrollY;
  const below = parseFloat(getComputedStyle(frame).getPropertyValue("--below")) || 0;
  const padding = parseFloat(style.paddingTop) + parseFloat(style.paddingBottom);
  return screen - start - (f.top - t.top) - padding - (t.bottom - f.bottom) - below - (sideways ? 0 : MARGIN);
}

/**
 * Picks a card width so `columns` cards and their gaps fill the element's width, between
 * `min` and `max` px, and a board `tall` card widths high fits on the first screen. Also
 * reports the screen height (`viewport`), the height the board can use (`room`), so tableau
 * columns can squeeze to fit, and `measured` once the sizes are real rather than the first guess.
 */
export function useCardWidth(
  ref: RefObject<HTMLElement | null>,
  columns: number,
  { min = 34, max = 100, tall = 4.4 } = {},
) {
  const [size, setSize] = useState({
    width: max,
    gap: Math.round(max * GAP_RATIO),
    viewport: 800,
    room: 600,
    measured: false,
  });

  // Measured before the first paint (a layout effect), so the cards are drawn at their real size
  // straight away instead of at `max` and then shrinking, which counted as layout shift (CLS).
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      const across = el.clientWidth;
      const fitWith = (ratio: number) => across / (columns + (columns - 1) * ratio);
      const ratio = isCompact(fitWith(GAP_RATIO)) ? TIGHT_GAP_RATIO : GAP_RATIO;
      // Settle the gap first, then give the cards whatever width is left, so
      // rounding can never push the last column off the edge.
      const gap = Math.max(2, Math.round(fitWith(ratio) * ratio));
      const fit = Math.floor((across - gap * (columns - 1)) / columns);
      const room = boardRoom(el);
      const width = Math.max(min, Math.min(max, Math.floor(room / tall), fit));
      setSize({
        width,
        // When height or `max` limits the cards, the gaps shrink with them.
        gap: Math.min(gap, Math.max(2, Math.round(width * ratio))),
        viewport: screenHeight(),
        room,
        measured: true,
      });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [ref, columns, min, max, tall]);

  return size;
}
