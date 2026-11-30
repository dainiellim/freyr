"use client";

import { useEffect, useRef, useState } from "react";
import { CARD_RATIO, CardView, Slot, randomSeed, useCardWidth, useDrag, useStockAnimation, useUndoable } from "@/cards";
import type { DragSource } from "@/cards";
import GameTable from "@/components/GameTable";
import { useUi } from "@/i18n/LocaleProvider";
import VariantTabs from "@/components/VariantTabs";
import { useCountedUndo } from "../useCountedUndo";
import { initialSeed, usePref } from "@/lib/usePref";
import { keptHistory } from "@/lib/memory";
import { useSession } from "@/lib/useSession";
import { ROWS, canRedeal, deal, draw, hasMoves, isWon, partners, playable, remove, rowOf, hint as findHint } from "./logic";
import type { Passes } from "./logic";

/** How far down each pyramid row sits, as a fraction of card height. Leaves the corner index showing. */
const ROW_STEP = 0.42;

const PASS_TABS: Passes[] = [1, 3, 0];

export default function Pyramid() {
  const ui = useUi();
  const [passes, setPasses] = usePref<Passes>("pyramid.passes", 3);
  const [gameId, setGameId] = useState(0);
  const game = useUndoable(() => deal(initialSeed(randomSeed), passes), keptHistory("pyramid"));
  const { state, push, reset } = game;
  const { undo, undos, resetUndos, moves } = useCountedUndo(game, state.moves);
  const won = isWon(state);
  const { stats, seconds } = useSession(`pyramid.${state.passes}`, gameId, moves, won, undo, { resumed: game.resumed, game: "pyramid" });
  /** A tapped card waiting for its partner. */
  const [picked, setPicked] = useState<string | null>(null);

  const board = useRef<HTMLDivElement>(null);
  const { width: w, gap, measured } = useCardWidth(board, ROWS, { max: 140, tall: CARD_RATIO * ((ROWS - 1) * ROW_STEP + 1) });
  const h = w * CARD_RATIO;
  // The pyramid is dealt from the stock row by row, top first; draws flip over onto the waste.
  useStockAnimation(board, {
    gameId,
    stock: state.stock,
    ready: measured,
    dealOrder: (pile, index) => (pile[0] === "p" ? Number(pile.slice(1)) : 100 + index),
  });

  useEffect(() => setPicked(null), [state]);

  const newGame = (seed = randomSeed(), count = passes) => {
    reset(deal(seed, count));
    setGameId((n) => n + 1);
    resetUndos();
  };

  const { start, dragStyle } = useDrag({
    canDrag: ({ pile, index }) => playable(state, pile) !== null && (pile !== "waste" || index === state.waste.length - 1),
    onDrop: ({ pile }, to) => {
      const next = remove(state, pile, to);
      push(next);
      return next !== null;
    },
    onClick: ({ pile }) => {
      if (pile === "stock") {
        const next = draw(state);
        push(next);
        return next !== null;
      }
      const options = partners(state, pile);
      if (picked && picked !== pile && options.includes(picked)) return push(remove(state, pile, picked));
      if (picked === pile) return setPicked(null);
      if (options.length === 0) return false;
      // Only one way to play it: just do it.
      if (options.length === 1) return push(remove(state, pile, options[0]));
      setPicked(pile);
    },
    canDropOn: ({ pile }, to) => remove(state, pile, to) !== null,
  });

  const grab = (src: DragSource) => (e: React.PointerEvent) => start(e, src);
  const u = w + gap;
  const top = (row: number) => row * h * ROW_STEP;
  const height = top(ROWS - 1) + h;
  const stuck = !won && !hasMoves(state);

  /** Stock, waste and discard: only the top two cards need drawing. */
  const stacked = (id: string, cards: typeof state.stock, col: number, label: string) => (
    <div key={id} data-pile={id} className="absolute" style={{ left: col * u, top: 0, width: w, height: h }}>
      <Slot width={w} label={label} onPointerDown={grab({ pile: id, index: cards.length })} />
      {cards.slice(-2).map((card, i) => {
        const index = cards.length - Math.min(cards.length, 2) + i;
        return (
          <CardView key={card.id} card={card} width={w} className={id === picked && index === cards.length - 1 ? "fc-picked" : ""}
            style={dragStyle(id, index)} onPointerDown={grab({ pile: id, index })} />
        );
      })}
    </div>
  );

  return (
    <GameTable
      title={ui.nav.pyramid}
      tabs={
        <VariantTabs
          label={ui.table.passes}
          tabs={PASS_TABS.map((value) => ({
            label: value ? ui.table.passTab(value) : ui.table.unlimited,
            current: value === passes,
            onClick: () => {
              if (value === passes) return;
              setPasses(value);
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
      onRestart={() => newGame(state.seed, state.passes)}
      onUndo={undo}
      canUndo={game.canUndo}
      stuck={stuck ? ui.table.noMovesLeft : undefined}
      counters={[
        { label: ui.table.stock, value: state.stock.length },
        { label: ui.table.undos, value: undos },
      ]}
    >
      <div ref={board} className="board">
        <div className="relative" style={{ width: ROWS * w + (ROWS - 1) * gap, height }}>
          {stacked("stock", state.stock, 0, canRedeal(state) ? "↻" : "")}
          {stacked("waste", state.waste, 1, "")}
          {stacked("discard", state.discard, ROWS - 1, "")}
          {state.pyramid.map((card, k) => {
            if (!card) return null;
            const { row, pos } = rowOf(k);
            const id = `p${k}`;
            return (
              <div key={card.id} data-pile={id} className="absolute"
                style={{ left: ((ROWS - 1 - row) * u) / 2 + pos * u, top: top(row), width: w, height: h }}>
                <CardView card={card} width={w} className={picked === id ? "fc-picked" : ""} style={dragStyle(id, 0)}
                  onPointerDown={grab({ pile: id, index: 0 })} />
              </div>
            );
          })}
        </div>
      </div>
    </GameTable>
  );
}
