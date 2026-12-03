"use client";

import { useRef, useState } from "react";
import { CARD_RATIO, CardView, Slot, randomSeed, useCardWidth, useDrag, useMoveAnimation, useStockAnimation, useUndoable } from "@/cards";
import type { Card, DragSource } from "@/cards";
import GameTable from "@/components/GameTable";
import VariantTabs from "@/components/VariantTabs";
import { useUi } from "@/i18n/LocaleProvider";
import { en } from "@/i18n/ui-en";
import { useCountedUndo } from "../useCountedUndo";
import { initialSeed, usePref } from "@/lib/usePref";
import { keptHistory } from "@/lib/memory";
import { useSession } from "@/lib/useSession";
import { COLUMNS, canPlay, columnOf, deal, draw, hasMoves, isWon, play, rowOf, hint as findHint } from "./logic";

/** How far down each peak row sits, as a fraction of card height. Leaves the corner index showing. */
const ROW_STEP = 0.42;

export default function TriPeaks() {
  const ui = useUi();
  const WRAP = ui.wrap ?? en.wrap;
  const [wrap, setWrap] = usePref<boolean>("tripeaks.wrap", true);
  const [gameId, setGameId] = useState(0);
  const game = useUndoable(() => deal(initialSeed(randomSeed), wrap), keptHistory("tripeaks"));
  const { state, push, reset } = game;
  const { undo, undos, resetUndos, moves } = useCountedUndo(game, state.moves);
  const won = isWon(state);
  const { stats, seconds } = useSession(`tripeaks.${state.wrap ? "wrap" : "nowrap"}`, gameId, moves, won, undo, { resumed: game.resumed, game: "tripeaks" });

  const board = useRef<HTMLDivElement>(null);
  const { width: w, gap, measured } = useCardWidth(board, COLUMNS, { max: 140, min: 24, tall: CARD_RATIO * (3 * ROW_STEP + 2) + 0.3 });
  const h = w * CARD_RATIO;
  // The peaks are dealt from the stock row by row, top first, then the first waste card; plays glide to the waste.
  useMoveAnimation(board, gameId);
  useStockAnimation(board, {
    gameId,
    stock: state.stock,
    ready: measured,
    dealOrder: (pile, index) => (pile[0] === "t" ? Number(pile.slice(1)) : 100 + index),
  });

  const newGame = (seed = randomSeed(), wraps = wrap) => {
    reset(deal(seed, wraps));
    setGameId((n) => n + 1);
    resetUndos();
  };

  const { start, dragStyle } = useDrag({
    canDrag: ({ pile }) => pile[0] === "t" && canPlay(state, Number(pile.slice(1))),
    onDrop: ({ pile }, to) => {
      const next = to === "waste" ? play(state, pile) : null;
      push(next);
      return next !== null;
    },
    onClick: ({ pile }) => {
      const next = pile === "stock" ? draw(state) : play(state, pile);
      push(next);
      return next !== null;
    },
    canDropOn: ({ pile }, to) => to === "waste" && play(state, pile) !== null,
  });

  const grab = (src: DragSource) => (e: React.PointerEvent) => start(e, src);
  const u = w + gap;
  const top = (row: number) => row * h * ROW_STEP;
  const lowerTop = top(3) + h + gap * 2;
  const height = lowerTop + h;
  const stuck = !won && !hasMoves(state);

  /** Stock and waste: only the top two cards need drawing. */
  const stacked = (id: string, cards: Card[], left: number) => (
    <div key={id} data-pile={id} className="absolute" style={{ left, top: lowerTop, width: w, height: h }}>
      <Slot width={w} onPointerDown={grab({ pile: id, index: cards.length })} />
      {cards.slice(-2).map((card, i) => {
        const index = cards.length - Math.min(cards.length, 2) + i;
        return <CardView key={card.id} card={card} width={w} onPointerDown={grab({ pile: id, index })} />;
      })}
    </div>
  );

  return (
    <GameTable
      title="TriPeaks"
      tabs={
        <VariantTabs
          label={WRAP.label}
          tabs={[true, false].map((value) => ({
            label: value ? WRAP.on : WRAP.off,
            current: value === wrap,
            onClick: () => {
              if (value === wrap) return;
              setWrap(value);
              newGame(randomSeed(), value);
            },
          }))}
        />
      }
      hint={{ state, find: () => findHint(state) }}
      deal={state.seed}
      moves={moves}
      seconds={seconds}
      stats={stats}
      won={won}
      onNewGame={() => newGame()}
      onRestart={() => newGame(state.seed, state.wrap)}
      onUndo={undo}
      canUndo={game.canUndo}
      stuck={stuck ? ui.table.noMovesLeft : undefined}
      counters={[
        { label: ui.table.stock, value: state.stock.length },
        { label: ui.table.undos, value: undos },
      ]}
    >
      <div ref={board} className="board">
        {/* Sized to the cards and centred, for when height (not width) limits them. */}
        <div className="relative" style={{ width: COLUMNS * w + (COLUMNS - 1) * gap, height, margin: "0 auto" }}>
          {state.peaks.map((card, k) => {
            if (!card) return null;
            const id = `t${k}`;
            return (
              <div key={card.id} data-pile={id} className="absolute"
                style={{ left: columnOf(k) * u, top: top(rowOf(k).row), width: w, height: h }}>
                <CardView card={card} width={w} style={dragStyle(id, 0)} onPointerDown={grab({ pile: id, index: 0 })} />
              </div>
            );
          })}
          {stacked("stock", state.stock, 3.5 * u)}
          {stacked("waste", state.waste, 5.5 * u)}
        </div>
      </div>
    </GameTable>
  );
}
