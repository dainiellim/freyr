"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  CARD_RATIO, CardView, Slot, columnRoom, fanColumn, randomSeed,
  useCardWidth, useDrag, useMoveAnimation, useStockAnimation, useUndoable,
} from "@/cards";
import type { Card, DragSource } from "@/cards";
import GameTable from "@/components/GameTable";
import { useLocalePath, useUi } from "@/i18n/LocaleProvider";
import VariantTabs from "@/components/VariantTabs";
import { useStuck } from "../useStuck";
import { useCountedUndo } from "../useCountedUndo";
import { initialSeed } from "@/lib/usePref";
import { keptHistory } from "@/lib/memory";
import { useSession } from "@/lib/useSession";
import { TABLEAU, autoTarget, canDealStock, canPick, deal, dealStock, isStuck, isWon, move, hint as findHint } from "./logic";
import type { SuitCount } from "./logic";

/** A finished run flies to the top: each card's flight time and the gap between cards (Ace first, King last). */
const FLY_MS = 380;
const FLY_STEP = 45;

/** A card of a finished run on its way to the completed suits, from where it sat on the board. */
interface Flying {
  card: Card;
  left: number;
  top: number;
}

/** Each suit count has its own keyword page; the tabs link between them. */
export const SPIDER_PAGES: Record<SuitCount, string> = {
  1: "/spider-solitaire",
  2: "/spider-solitaire-2-suits",
  4: "/spider-solitaire-4-suits",
};

export default function Spider({ suits }: { suits: SuitCount }) {
  const ui = useUi();
  const p = useLocalePath();
  const slug = `spider.${suits}`;
  const [gameId, setGameId] = useState(0);
  const game = useUndoable(() => deal(initialSeed(randomSeed), suits), keptHistory(slug));
  const { state, push, reset } = game;
  const { undo, undos, resetUndos, moves } = useCountedUndo(game, state.moves);
  const won = isWon(state);
  const stuck = useStuck(state, isStuck);
  const { stats, seconds } = useSession(slug, gameId, moves, won, undo, { resumed: game.resumed, game: slug });
  const [notice, setNotice] = useState("");

  const board = useRef<HTMLDivElement>(null);
  const { width: w, gap, room, measured } = useCardWidth(board, 10, { max: 120, min: 24 });
  // Dealt round the table, one card to each column at a time.
  useMoveAnimation(board, gameId);
  useStockAnimation(board, {
    gameId,
    stock: state.stock,
    ready: measured,
    dealOrder: (pile, index) => index * TABLEAU.length + Number(pile.slice(1)),
    step: 15,
    flip: false,
  });
  const h = w * CARD_RATIO;

  // When a run is finished, its 13 cards fly from its column up to their completed-suit space.
  // They start from where they'd lie in that column with the run complete, King to Ace, even
  // when the move that finished it brought the lower cards from another column.
  const before = useRef(state);
  const [flying, setFlying] = useState<{ slot: number; cards: Flying[] } | null>(null);
  useLayoutEffect(() => {
    const prev = before.current;
    before.current = state;
    const done = state.completed.length;
    if (done !== prev.completed.length + 1 || prev.seed !== state.seed) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const left = new Set(state.tableau.flat().map((c) => c.id));
    const run = prev.tableau.flat().filter((c) => !left.has(c.id)).sort((a, b) => b.rank - a.rank);
    const king = run[0];
    const col = prev.tableau.findIndex((p) => p.some((c) => c.id === king?.id));
    if (run.length !== 13 || col < 0) return;
    // The column as it stood the moment the run was finished.
    const column = [...state.tableau[col], ...run];
    const { tops } = fanColumn(column, w, maxColumn);
    const from = column.length - run.length;
    setFlying({ slot: done - 1, cards: run.map((card, k) => ({ card, left: x(col), top: tableTop + tops[from + k] })) });
  }, [state]); // eslint-disable-line react-hooks/exhaustive-deps

  // Start the flights once the cards are drawn where they were.
  const flyLayer = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (!flying || !flyLayer.current) return;
    const target = { left: (2 + flying.slot) * (w + gap), top: 0 };
    const els = [...flyLayer.current.children] as HTMLElement[];
    const n = els.length;
    const flights = els.map((el, i) => {
      const f = flying.cards[i];
      // Ace (the last card) leaves first; the King lands last, on top.
      const order = n - 1 - i;
      return el.animate(
        [
          // Stacked as in the column to start (Ace on top), as on the pile by the end (King on top).
          { translate: "0 0", scale: 1, zIndex: 2000 + i },
          { translate: `${(target.left - f.left) / 2}px ${(target.top - f.top) / 2 - h * 0.25}px`, scale: 1.06, offset: 0.5, zIndex: 2000 + n - i },
          { translate: `${target.left - f.left}px ${target.top - f.top}px`, scale: 1, zIndex: 2000 + n - i },
        ],
        { duration: FLY_MS, delay: order * FLY_STEP, easing: "cubic-bezier(.3,.7,.4,1)", fill: "both" },
      );
    });
    const end = window.setTimeout(() => setFlying(null), FLY_MS + n * FLY_STEP + 30);
    return () => {
      window.clearTimeout(end);
      flights.forEach((f) => f.cancel());
    };
  }, [flying]); // eslint-disable-line react-hooks/exhaustive-deps

  const newGame = (seed = randomSeed()) => {
    reset(deal(seed, suits));
    setGameId((n) => n + 1);
    setNotice("");
    resetUndos();
  };

  useEffect(() => {
    if (!notice) return;
    const id = window.setTimeout(() => setNotice(""), 2500);
    return () => window.clearTimeout(id);
  }, [notice]);

  const dealRow = () => {
    if (state.stock.length === 0) return;
    if (!canDealStock(state)) return setNotice(ui.table.needCard);
    push(dealStock(state));
  };

  const { start, dragStyle } = useDrag({
    canDrag: ({ pile, index }) => canPick(state, pile, index),
    onDrop: ({ pile, index }, to) => {
      const next = move(state, pile, index, to);
      push(next);
      return next !== null;
    },
    onClick: ({ pile, index }) => {
      if (pile === "stock") return dealRow();
      const to = autoTarget(state, pile, index);
      if (!to) return index >= state.tableau[Number(pile.slice(1))].length;
      push(move(state, pile, index, to));
    },
    canDropOn: ({ pile, index }, to) => move(state, pile, index, to) !== null,
  });

  const grab = (src: DragSource) => (e: React.PointerEvent) => start(e, src);
  const x = (col: number) => col * (w + gap);
  const dealsLeft = state.stock.length / 10;
  const tableTop = h + gap * 2;
  const maxColumn = columnRoom(room, h, tableTop);
  const fans = state.tableau.map((p) => fanColumn(p, w, maxColumn));
  const height = tableTop + Math.max(...fans.map((f) => f.height));

  return (
    <GameTable
      title={ui.games["/spider-solitaire"].name}
      tabs={
        <VariantTabs
          label={ui.table.suits}
          tabs={([1, 2, 4] as SuitCount[]).map((n) => ({
            label: ui.table.suitTab(n),
            href: p(SPIDER_PAGES[n]),
            current: n === suits,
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
      notice={notice || undefined}
      stuck={stuck ? ui.table.noMovesLeft : undefined}
      counters={[
        { label: ui.table.deals, value: dealsLeft },
        { label: ui.table.undos, value: undos },
      ]}
    >
      <div ref={board} className="board">
        <div className="relative" style={{ width: 10 * w + 9 * gap, height }}>
          <div
            data-pile="stock"
            className="absolute cursor-pointer"
            style={{ left: 0, top: 0, width: w + gap * 2, height: h }}
            onPointerDown={grab({ pile: "stock", index: 0 })}
            title={dealsLeft ? ui.table.dealsLeft(dealsLeft) : ui.table.noDeals}
          >
            {dealsLeft === 0 ? (
              <Slot width={w} />
            ) : (
              Array.from({ length: dealsLeft }, (_, i) => (
                <CardView key={i} card={{ id: `s${i}`, suit: "S", rank: 1, faceUp: false }} width={w} style={{ left: i * gap * 0.5 }} />
              ))
            )}
          </div>

          {Array.from({ length: 8 }, (_, i) => {
            // The space a run is flying to stays empty until it lands.
            const suit = flying?.slot === i ? undefined : state.completed[i];
            return (
              <div key={i} className="absolute" style={{ left: x(2 + i), top: 0 }}>
                {suit ? <CardView card={{ id: `k${i}`, suit, rank: 13, faceUp: true }} width={w} /> : <Slot width={w} />}
              </div>
            );
          })}

          {TABLEAU.map((id, col) => (
            <div key={id} data-pile={id} className="absolute" style={{ left: x(col), top: tableTop, width: w, height: fans[col].height }}>
              <Slot width={w} onPointerDown={grab({ pile: id, index: 0 })} />
              {state.tableau[col].map((card, index) => (
                <CardView key={card.id} card={card} width={w} style={{ top: fans[col].tops[index], ...dragStyle(id, index) }}
                  onPointerDown={grab({ pile: id, index })} />
              ))}
            </div>
          ))}

          {flying && (
            <div ref={flyLayer} className="spider-flying" aria-hidden>
              {flying.cards.map((f, i) => (
                <div key={f.card.id} className="absolute" style={{ left: f.left, top: f.top, zIndex: 2000 + i }}>
                  <CardView card={{ ...f.card, id: `fly-${f.card.id}` }} width={w} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </GameTable>
  );
}
