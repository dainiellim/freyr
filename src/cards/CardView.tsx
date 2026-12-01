"use client";

import { createContext, useContext } from "react";
import type { CSSProperties, PointerEventHandler } from "react";
import type { Card } from "./types";
import { cardName, isRed, rankLabel, suitSymbol } from "./deck";
import { isCompact } from "./layout";
import { allCardImages, cardImage } from "./art";
import { backImage, useCardBack } from "./back";

/** Fetches the whole deck up front, so cards don't flash in as they turn over. */
export function preloadCardImages() {
  for (const src of allCardImages()) new Image().src = src;
}

/** How cards are named for screen readers. The site swaps in its own for each language. */
export const CardNames = createContext<{ name: (card: Card) => string; faceDown: string }>({
  name: cardName,
  faceDown: "Face-down card",
});

export interface CardViewProps {
  card: Card;
  width: number;
  style?: CSSProperties;
  className?: string;
  onPointerDown?: PointerEventHandler<HTMLDivElement>;
}

/**
 * One playing card. Normal sizes use the card art; small phone sizes use a plain
 * face with a big corner index instead, because the art's index is unreadable there.
 */
export function CardView({ card, width, style, className = "", onPointerDown }: CardViewProps) {
  const sizing = { "--cw": `${width}px`, ...style } as CSSProperties;
  const names = useContext(CardNames);
  const back = useCardBack();

  if (!card.faceUp) {
    return (
      <div className={`fc-card fc-art ${className}`} style={sizing} data-card={card.id} onPointerDown={onPointerDown} role="img" aria-label={names.faceDown}>
        <img src={backImage(back.id, back.logo)} alt="" draggable={false} decoding="sync" />
      </div>
    );
  }

  if (!isCompact(width)) {
    return (
      <div className={`fc-card fc-art fc-face ${className}`} style={sizing} data-card={card.id} onPointerDown={onPointerDown} role="img" aria-label={names.name(card)}>
        <img src={cardImage(card)} alt="" draggable={false} decoding="sync" />
      </div>
    );
  }

  const label = rankLabel(card.rank);
  const symbol = suitSymbol(card.suit);
  return (
    <div
      className={`fc-card fc-face fc-text ${isRed(card.suit) ? "fc-red" : "fc-black"} ${className}`}
      style={sizing}
      data-card={card.id}
      onPointerDown={onPointerDown}
      role="img"
      aria-label={names.name(card)}
    >
      <span className="fc-corner">
        {label}
        {symbol}
      </span>
      <span className={card.rank > 10 ? "fc-center fc-court" : "fc-center"}>{card.rank > 10 ? label : symbol}</span>
    </div>
  );
}

export interface SlotProps {
  width: number;
  label?: string;
  style?: CSSProperties;
  onPointerDown?: PointerEventHandler<HTMLDivElement>;
}

/** The outline drawn where an empty pile sits. */
export function Slot({ width, label, style, onPointerDown }: SlotProps) {
  return (
    <div
      className="fc-card fc-slot"
      style={{ "--cw": `${width}px`, ...style } as CSSProperties}
      onPointerDown={onPointerDown}
    >
      {label}
    </div>
  );
}
