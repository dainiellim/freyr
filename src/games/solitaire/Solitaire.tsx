"use client";

import { useEffect, useRef, useState } from "react";
import {
  CARD_RATIO, CardView, Slot, columnRoom, fanColumn, randomSeed,
  useCardWidth, useDrag, useMoveAnimation, useStockAnimation, useUndoable,
} from "@/cards";
import type { DragSource } from "@/cards";
import GameTable from "@/components/GameTable";
import { useLocalePath, useUi } from "@/i18n/LocaleProvider";
import VariantTabs from "@/components/VariantTabs";
import { useCountedUndo } from "../useCountedUndo";
import { useStuck } from "../useStuck";
import { initialSeed } from "@/lib/usePref";
import { keptHistory } from "@/lib/memory";
import { useSession } from "@/lib/useSession";
import {
  FOUNDATIONS, TABLEAU, autoFinishStep, autoTarget, canAutoFinish, canPick, deal, draw,
  getPile, isStuck, isWon, move, hint as findHint,
} from "./logic";
import type { DrawCount } from "./logic";

/** Klondike deals row by row: one card to each column, then one to each column but the first, and so on. */
function dealOrder(pile: string, index: number) {
  const col = Number(pile.slice(1));
  let before = 0;
  for (let row = 0; row < index; row++) before += TABLEAU.length - row;
  return pile[0] === "t" ? before + col - index : 0;
}

/** Turn 1 and Turn 3 each have their own page; the tabs link between them. */
function DrawTabs({ drawCount }: { drawCount: DrawCount }) {
  const { table: t } = useUi();
  const p = useLocalePath();
  return (
    <VariantTabs
      label={t.draw}
      tabs={[
        { label: t.turn1, href: p("/"), current: drawCount === 1 },
        { label: t.turn3, href: p("/solitaire-turn-3"), current: drawCount === 3 },
      ]}
    />
  );
}

export default function Solitaire({ drawCount, title }: { drawCount: DrawCount; title: string }) {
  const ui = useUi();
  const slug = `solitaire.${drawCount}`;
  const [gameId, setGameId] = useState(0);
  const game = useUndoable(() => deal(initialSeed(randomSeed), drawCount), keptHistory(slug));
  const { state, push, replace, reset } = game;
  const { undo, undos, resetUndos, moves } = useCountedUndo(game, state.moves);
  const won = isWon(state);
  const { stats, seconds } = useSession(slug, gameId, moves, won, undo, { resumed: game.resumed, game: slug });
  const [finishing, setFinishing] = useState(false);

  const board = useRef<HTMLDivElement>(null);
  const { width: w, gap, room, measured } = useCardWidth(board, 7, { max: 170 });
  const h = w * CARD_RATIO;
  useMoveAnimation(board, gameId);
  useStockAnimation(board, { gameId, stock: state.stock, ready: measured, dealOrder });

  const newGame = (seed = randomSeed()) => {
    reset(deal(seed, drawCount));
    setGameId((n) => n + 1);
    resetUndos();
    setFinishing(false);
  };

  useEffect(() => {
    if (!finishing) return;
    const next = autoFinishStep(state);
    if (!next) return setFinishing(false);
    const id = window.setTimeout(() => replace(next), 90);
    return () => window.clearTimeout(id);
  }, [finishing, state, replace]);

  const { start, dragStyle } = useDrag({
    canDrag: ({ pile, index }) => !finishing && canPick(state, pile, index),
    onDrop: ({ pile, index }, to) => {
      const next = move(state, pile, index, to);
      push(next);
      return next !== null;
    },
    onClick: ({ pile, index }) => {
      if (finishing) return;
      if (pile === "stock") return push(draw(state), state.stock.length ? "slide" : "gather");
      const to = autoTarget(state, pile, index);
      if (!to) return index >= getPile(state, pile).length;
      push(move(state, pile, index, to));
    },
    canDropOn: ({ pile, index }, to) => move(state, pile, index, to) !== null,
  });

  const grab = (src: DragSource) => (e: React.PointerEvent) => start(e, src);
  const x = (col: number) => col * (w + gap);

  const stacked = (id: string, col: number, label: string) => {
    const pile = getPile(state, id);
    return (
      <div key={id} data-pile={id} style={{ position: "absolute", left: x(col), top: 0, width: w, height: h }}>
        <Slot width={w} label={label} onPointerDown={grab({ pile: id, index: pile.length })} />
        {pile.slice(-2).map((card, i) => {
          const index = pile.length - Math.min(pile.length, 2) + i;
          return <CardView key={card.id} card={card} width={w} style={{ ...dragStyle(id, index) }} onPointerDown={grab({ pile: id, index })} />;
        })}
      </div>
    );
  };

  const waste = state.waste;
  const fanned = waste.slice(-(drawCount === 3 ? 3 : 2));
  const tableTop = h + gap * 2;
  const maxColumn = columnRoom(room, h, tableTop);
  const fans = state.tableau.map((p) => fanColumn(p, w, maxColumn));
  const height = tableTop + Math.max(...fans.map((f) => f.height));
  const stuck = useStuck(state, isStuck) && !finishing;

  return (
    <GameTable
      title={title}
      tabs={<DrawTabs drawCount={drawCount} />}
      hint={{ state, find: () => findHint(state) }}
      deal={state.seed}
      moves={moves}
      seconds={seconds}
      stats={stats}
      won={won}
      onNewGame={() => newGame()}
      onRestart={() => newGame(state.seed)}
      onUndo={undo}
      canUndo={game.canUndo && !finishing}
      extra={canAutoFinish(state) && !finishing ? { label: ui.table.autoFinish, icon: "»", onClick: () => setFinishing(true) } : null}
      stuck={stuck ? ui.table.noMovesLeft : undefined}
      counters={[
        { label: ui.table.stock, value: state.stock.length },
        { label: ui.table.undos, value: undos },
      ]}
    >
      <div ref={board} className="board">
        <div style={{ position: "relative", width: 7 * w + 6 * gap, height }}>
          {stacked("stock", 0, state.waste.length ? "↻" : "")}
          <div data-pile="waste" style={{ position: "absolute", left: x(1), top: 0, width: w * 1.6, height: h }}>
            {fanned.map((card, i) => {
              const index = waste.length - fanned.length + i;
              const spread = drawCount === 3 ? i * w * 0.28 : 0;
              return (
                <CardView key={card.id} card={card} width={w} className="sol-waste-card"
                  style={{ left: spread, ...dragStyle("waste", index) }} onPointerDown={grab({ pile: "waste", index })} />
              );
            })}
          </div>
          {FOUNDATIONS.map((id, i) => stacked(id, 3 + i, "A"))}
          {TABLEAU.map((id, col) => {
            const pile = state.tableau[col];
            return (
              <div key={id} data-pile={id} style={{ position: "absolute", left: x(col), top: tableTop, width: w, height: fans[col].height }}>
                <Slot width={w} label="K" onPointerDown={grab({ pile: id, index: 0 })} />
                {pile.map((card, index) => (
                  <CardView key={card.id} card={card} width={w} style={{ top: fans[col].tops[index], ...dragStyle(id, index) }}
                    onPointerDown={grab({ pile: id, index })} />
                ))}
              </div>
            );
          })}
        </div>
      </div>
    </GameTable>
  );
}
