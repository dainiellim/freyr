"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { CARD_RATIO, Slot, useCardWidth } from "@/cards";
import { cardBackSrc } from "@/cards/back";
import { loadImage } from "@/components/AssetGate";
import { BulbIcon, Btn } from "@/components/GameTable";
import LogoSwitch from "@/components/LogoSwitch";
import SoundToggle from "@/components/SoundToggle";
import { useUi } from "@/i18n/LocaleProvider";
import { DrawTabs } from "./DrawTabs";
import type { DrawCount } from "./logic";

/**
 * What the Solitaire table shows while its card pictures load: the table itself, with the
 * outlines of the stock, the four foundations and the seven columns where the cards will be
 * dealt. It copies the table's frame and toolbar (GameTable) and sizes the outlines the same way
 * the game sizes its cards, so the deal lands on them without anything moving.
 *
 * The deck appears on the stock as soon as the card back has loaded (it is fetched first), and
 * waits there while the faces arrive; the game then deals from it.
 *
 * It doesn't render GameTable itself, which plays the deal sound and tidies a shared ?deal= link
 * out of the address: both belong to the game, once it starts.
 */
export default function SolitaireSkeleton({ drawCount, title }: { drawCount: DrawCount; title: string }) {
  const ui = useUi();
  const t = ui.table;
  const board = useRef<HTMLDivElement>(null);
  const { width: w, gap, measured } = useCardWidth(board, 7, { max: 170 });
  const h = w * CARD_RATIO;
  const x = (col: number) => col * (w + gap);
  const [deck, setDeck] = useState<string | null>(null);
  useEffect(() => {
    let live = true;
    const src = cardBackSrc();
    loadImage(src, "high").then(() => live && setDeck(src));
    return () => {
      live = false;
    };
  }, []);
  // `--col` staggers the outlines' pulse, so it sweeps across the table from left to right.
  const slot = (key: string, col: number, top: number, label: string) => (
    <div key={key} style={{ position: "absolute", left: x(col), top, width: w, height: h, "--col": col } as CSSProperties}>
      <Slot width={w} label={label} />
    </div>
  );

  return (
    <section className="table-frame table-skeleton" aria-label={t.game(title)} aria-busy="true">
      <div className="game-hud">
        <p className="game-title">{title}</p>
        <DrawTabs drawCount={drawCount} />
        <div className="toolbar">
          <button type="button" className="btn btn-primary" disabled>
            <span className="icon" aria-hidden>+</span><span className="label">{t.newGame}</span>
          </button>
          <Btn icon="↺" label={t.restart} disabled />
          <Btn icon="↶" label={t.undo} disabled />
          <Btn icon={<BulbIcon />} label={t.hint} className="btn btn-hint" disabled />
          <Btn icon="🂠" label={t.cardBack} disabled />
          <LogoSwitch />
        </div>
        <div className="hud-end"><SoundToggle /></div>
      </div>

      <div className="game-main">
        <div className="felt game-felt">
          <p className="sr-only" role="status">{t.loading}</p>
          <div ref={board} className="board">
            {/* Drawn once the real sizes are known, so the outlines never show at a first guess. */}
            {measured && (
              <div style={{ position: "relative", width: 7 * w + 6 * gap, height: h * 2 + gap * 2 }}>
                {slot("stock", 0, 0, "")}
                {deck && (
                  <div className="fc-card fc-art" style={{ "--cw": `${w}px` } as CSSProperties}>
                    <img src={deck} alt="" draggable={false} decoding="sync" />
                  </div>
                )}
                {[0, 1, 2, 3].map((i) => slot(`f${i}`, 3 + i, 0, "A"))}
                {[0, 1, 2, 3, 4, 5, 6].map((col) => slot(`t${col}`, col, h + gap * 2, "K"))}
              </div>
            )}
          </div>
        </div>
        {/* The ad column's space, kept empty, so the board is as wide as the game's. */}
        <aside className="ad-rail" aria-hidden />
      </div>
    </section>
  );
}

