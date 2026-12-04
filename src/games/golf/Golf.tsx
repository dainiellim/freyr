"use client";

import { useRef, useState } from "react";
import {
  CARD_RATIO, CardView, Slot, columnRoom, fanColumn, randomSeed,
  useCardWidth, useDrag, useMoveAnimation, useStockAnimation, useUndoable,
} from "@/cards";
import type { Card, DragSource } from "@/cards";
import GameTable from "@/components/GameTable";
import VariantTabs from "@/components/VariantTabs";
import { useLocalePath, useUi } from "@/i18n/LocaleProvider";
import { en } from "@/i18n/ui-en";
import { useCountedUndo } from "../useCountedUndo";
import { initialSeed } from "@/lib/usePref";
import { keptHistory } from "@/lib/memory";
import { useSession } from "@/lib/useSession";
import { COLUMNS, TABLEAU, canPlay, cardsLeft, deal, draw, hasMoves, isWon, play, hint as findHint } from "./logic";

/**
 * Each rule has its own keyword page and the tabs link between them: classic Golf, where King and
 * Ace don't connect, and Putt Putt, where they do (King–Ace wrap).
 */
export const GOLF_PAGES = { classic: "/golf-solitaire", puttPutt: "/putt-putt-solitaire" } as const;

/** Golf deals row by row across the seven columns, then the first waste card. */
const dealOrder = (pile: string, index: number) => (pile[0] === "t" ? index * COLUMNS + Number(pile.slice(1)) : 100 + index);

export default function Golf({ wrap }: { wrap: boolean }) {
  const ui = useUi();
  const p = useLocalePath();
  const GOLF = ui.golf ?? en.golf;
  const slug = `golf.${wrap ? "wrap" : "nowrap"}`;
  const [gameId, setGameId] = useState(0);
  const game = useUndoable(() => deal(initialSeed(randomSeed), wrap), keptHistory(slug));
  const { state, push, reset } = game;
  const { undo, undos, resetUndos, moves } = useCountedUndo(game, state.moves);
  const won = isWon(state);
  const { stats, seconds } = useSession(slug, gameId, moves, won, undo, { resumed: game.resumed, game: "golf" });

  const board = useRef<HTMLDivElement>(null);
  const { width: w, gap, room, measured } = useCardWidth(board, COLUMNS, { max: 125, tall: 4.4 });
  const h = w * CARD_RATIO;
  useMoveAnimation(board, gameId);
  useStockAnimation(board, { gameId, stock: state.stock, ready: measured, dealOrder });

  const newGame = (seed = randomSeed()) => {
    reset(deal(seed, wrap));
    setGameId((n) => n + 1);
    resetUndos();
  };

  /** Only the bottom card of a column is in play. */
  const isBottom = ({ pile, index }: DragSource) => pile[0] === "t" && index === state.tableau[Number(pile.slice(1))].length - 1;

  const { start, dragStyle } = useDrag({
    canDrag: (src) => isBottom(src) && canPlay(state, Number(src.pile.slice(1))),
    onDrop: ({ pile }, to) => {
      const next = to === "waste" ? play(state, pile) : null;
      push(next);
      return next !== null;
    },
    onClick: (src) => {
      const next = src.pile === "stock" ? draw(state) : isBottom(src) ? play(state, src.pile) : null;
      push(next);
      return next !== null;
    },
    canDropOn: ({ pile }, to) => to === "waste" && play(state, pile) !== null,
  });

  const grab = (src: DragSource) => (e: React.PointerEvent) => start(e, src);
  const x = (col: number) => col * (w + gap);
  const fans = state.tableau.map((pile) => fanColumn(pile, w, columnRoom(room, h, h + gap * 2)));
  const lowerTop = Math.max(...fans.map((f) => f.height)) + gap * 2;
  const height = lowerTop + h;
  const stuck = !won && !hasMoves(state);

  /** Stock and waste: only the top two cards need drawing. */
  const stacked = (id: string, cards: Card[], col: number) => (
    <div key={id} data-pile={id} className="absolute" style={{ left: x(col), top: lowerTop, width: w, height: h }}>
      <Slot width={w} onPointerDown={grab({ pile: id, index: cards.length })} />
      {cards.slice(-2).map((card, i) => {
        const index = cards.length - Math.min(cards.length, 2) + i;
        return <CardView key={card.id} card={card} width={w} onPointerDown={grab({ pile: id, index })} />;
      })}
    </div>
  );

  return (
    <GameTable
      title={GOLF.title}
      tabs={
        <VariantTabs
          label={GOLF.label}
          tabs={[
            { label: GOLF.classic, href: p(GOLF_PAGES.classic), current: !wrap },
            { label: GOLF.puttPutt, href: p(GOLF_PAGES.puttPutt), current: wrap },
          ]}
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
        { label: GOLF.left, value: cardsLeft(state) },
        { label: ui.table.stock, value: state.stock.length },
        { label: ui.table.undos, value: undos },
      ]}
    >
      <div ref={board} className="board">
        {/* Sized to the cards and centred, for when height (not width) limits them. */}
        <div className="relative" style={{ width: COLUMNS * w + (COLUMNS - 1) * gap, height, margin: "0 auto" }}>
          {TABLEAU.map((id, col) => (
            <div key={id} data-pile={id} className="absolute" style={{ left: x(col), top: 0, width: w, height: fans[col].height }}>
              <Slot width={w} />
              {state.tableau[col].map((card, index) => (
                <CardView
                  key={card.id}
                  card={card}
                  width={w}
                  style={{ top: fans[col].tops[index], ...dragStyle(id, index) }}
                  onPointerDown={grab({ pile: id, index })}
                />
              ))}
            </div>
          ))}
          {stacked("stock", state.stock, 2)}
          {stacked("waste", state.waste, 4)}
        </div>
      </div>
    </GameTable>
  );
}
