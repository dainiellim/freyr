"use client";

import { useRef, useState } from "react";
import {
  CARD_RATIO, CardView, Slot, columnRoom, fanColumn, randomSeed,
  useCardWidth, useDrag, useMoveAnimation, useStockAnimation, useUndoable,
} from "@/cards";
import type { DragSource } from "@/cards";
import GameTable from "@/components/GameTable";
import { useUi } from "@/i18n/LocaleProvider";
import { useStuck } from "../useStuck";
import { useCountedUndo } from "../useCountedUndo";
import { initialSeed } from "@/lib/usePref";
import { keptHistory } from "@/lib/memory";
import { useSession } from "@/lib/useSession";
import VariantTabs from "@/components/VariantTabs";
import { useLocalePath } from "@/i18n/LocaleProvider";
import { FOUNDATIONS, TABLEAU, autoTarget, canPick, cellIds, deal, getPile, isStuck, isWon, move, settle, hint as findHint } from "./logic";
import type { CellCount } from "./logic";

const NO_STOCK: never[] = [];

/** Each free-cell count has its own keyword page; the tabs link between them. */
export const FREECELL_PAGES: Record<CellCount, string> = {
  4: "/freecell",
  3: "/freecell-3-cells",
  2: "/freecell-2-cells",
  1: "/freecell-1-cell",
};

export default function FreeCell({ cells = 4 }: { cells?: CellCount }) {
  const ui = useUi();
  const p = useLocalePath();
  // Classic FreeCell keeps its original key, so saved games and stats carry over.
  const slug = cells === 4 ? "freecell" : `freecell.${cells}`;
  const [gameId, setGameId] = useState(0);
  const game = useUndoable(() => settle(deal(initialSeed(randomSeed), cells)), keptHistory(slug));
  const { state, push, reset } = game;
  const { undo, undos, resetUndos, moves } = useCountedUndo(game, state.moves);
  const won = isWon(state);
  const stuck = useStuck(state, isStuck);
  const { stats, seconds } = useSession(slug, gameId, moves, won, undo, { resumed: game.resumed, game: slug });

  const board = useRef<HTMLDivElement>(null);
  const { width: w, gap, room, measured } = useCardWidth(board, 8, { max: 150, tall: 5.1 });
  const h = w * CARD_RATIO;
  // No stock: the deal comes from the top of the table, a row at a time across the columns.
  useMoveAnimation(board, gameId);
  useStockAnimation(board, {
    gameId,
    stock: NO_STOCK,
    ready: measured,
    dealOrder: (pile, index) => index * TABLEAU.length + Number(pile.slice(1)),
    step: 15,
  });

  const newGame = (seed = randomSeed()) => {
    reset(settle(deal(seed, cells)));
    setGameId((n) => n + 1);
    resetUndos();
  };

  const play = (from: string, index: number, to: string) => {
    const next = move(state, from, index, to);
    push(next && settle(next));
    return next !== null;
  };

  const { start, dragStyle } = useDrag({
    canDrag: ({ pile, index }) => canPick(state, pile, index),
    onDrop: ({ pile, index }, to) => play(pile, index, to),
    onClick: ({ pile, index }) => {
      const to = autoTarget(state, pile, index);
      return to ? play(pile, index, to) : index >= getPile(state, pile).length;
    },
    canDropOn: ({ pile, index }, to) => move(state, pile, index, to) !== null,
  });

  const grab = (src: DragSource) => (e: React.PointerEvent) => start(e, src);
  const x = (col: number) => col * (w + gap);

  const single = (id: string, col: number, label: string) => {
    const pile = getPile(state, id);
    return (
      <div key={id} data-pile={id} className="absolute" style={{ left: x(col), top: 0, width: w, height: h }}>
        <Slot width={w} label={label} onPointerDown={grab({ pile: id, index: pile.length })} />
        {pile.slice(-2).map((card, i) => {
          const index = pile.length - Math.min(pile.length, 2) + i;
          return <CardView key={card.id} card={card} width={w} style={dragStyle(id, index)} onPointerDown={grab({ pile: id, index })} />;
        })}
      </div>
    );
  };

  const tableTop = h + gap * 2;
  const maxColumn = columnRoom(room, h, tableTop);
  const fans = state.tableau.map((p) => fanColumn(p, w, maxColumn));
  const height = tableTop + Math.max(...fans.map((f) => f.height));
  const freeCells = state.cells.filter((c) => !c).length;

  return (
    <GameTable
      title="FreeCell"
      tabs={
        <VariantTabs
          label={ui.table.cells}
          tabs={([4, 3, 2, 1] as CellCount[]).map((n) => ({
            label: ui.table.cellTab(n),
            href: p(FREECELL_PAGES[n]),
            current: n === cells,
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
      onRestart={() => newGame(state.seed)}
      onUndo={undo}
      canUndo={game.canUndo}
      stuck={stuck ? ui.table.noMovesLeft : undefined}
      counters={[
        { label: ui.table.freeCells, value: freeCells },
        { label: ui.table.undos, value: undos },
      ]}
    >
      <div ref={board} className="board">
        <div className="relative" style={{ width: 8 * w + 7 * gap, height }}>
          {/* Fewer cells leave their places empty; the foundations stay on the right. */}
          {cellIds(state).map((id, i) => single(id, i, ""))}
          {FOUNDATIONS.map((id, i) => single(id, 4 + i, "A"))}
          {TABLEAU.map((id, col) => (
            <div key={id} data-pile={id} className="absolute" style={{ left: x(col), top: tableTop, width: w, height: fans[col].height }}>
              <Slot width={w} onPointerDown={grab({ pile: id, index: 0 })} />
              {state.tableau[col].map((card, index) => (
                <CardView key={card.id} card={card} width={w} style={{ top: fans[col].tops[index], ...dragStyle(id, index) }}
                  onPointerDown={grab({ pile: id, index })} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </GameTable>
  );
}
