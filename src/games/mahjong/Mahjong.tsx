"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties, RefObject } from "react";
import { boardRoom, randomSeed, useUndoable } from "@/cards";
import GameTable from "@/components/GameTable";
import { useUi } from "@/i18n/LocaleProvider";
import { useCountedUndo } from "../useCountedUndo";
import { initialSeed } from "@/lib/usePref";
import { keptHistory } from "@/lib/memory";
import { useSession } from "@/lib/useSession";
import { KINDS, TILE_BODY, TileFace, faceImage } from "./tiles";
import { tileName } from "@/i18n/ui-names";
import { COLUMNS, LAYERS, ROWS, SPOTS, deal, hint, isFree, isWon, openPairs, remove, reshuffle, tilesLeft } from "./logic";

const TILE_RATIO = 4 / 3;
/** How far each layer sits up and to the left, as a fraction of a tile's width. */
const LIFT_X = 0.12;
const LIFT_Y = 0.14;
/** Space between neighbouring tiles, as a fraction of a tile's width, so each reads as its own block. */
const GAP = 0.05;
const WIDE = COLUMNS + (LAYERS - 1) * LIFT_X;
const TALL = ROWS * TILE_RATIO + (LAYERS - 1) * LIFT_Y;
/** Tiles drop in one after another, bottom layer first. */
const STAGGER_MS = 6;
const DEAL_MS = SPOTS.length * STAGGER_MS + 350;
const GONE_MS = 240;

/** The widest tile that lets the whole board fit the felt and the first screen. */
function useTileWidth(board: RefObject<HTMLDivElement | null>) {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const el = board.current;
    if (!el) return;
    const measure = () => {
      // On a screen too short for it, scrolling a little beats tiles too small to read.
      const room = Math.max(boardRoom(el), 340);
      setWidth(Math.max(16, Math.min(80, Math.floor(el.clientWidth / WIDE), Math.floor(room / TALL))));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [board]);
  return width;
}

export default function Mahjong() {
  const ui = useUi();
  const [gameId, setGameId] = useState(0);
  const game = useUndoable(() => deal(initialSeed(randomSeed)), keptHistory("mahjong"), "tile");
  const { state, push, reset } = game;
  const { undo, undos, resetUndos, moves } = useCountedUndo(game, state.moves);
  const won = isWon(state);
  const { stats, seconds } = useSession("mahjong", gameId, moves, won, undo, { resumed: game.resumed, game: "mahjong" });

  /** A tapped tile waiting for its match. */
  const [picked, setPicked] = useState<number | null>(null);
  /** The pair just taken, fading out. */
  const [gone, setGone] = useState<{ k: number; kind: string }[]>([]);
  /** Counts deals and shuffles, each of which drops the tiles in again. */
  const [dropId, setDropId] = useState(0);
  const [dropping, setDropping] = useState(true);

  useEffect(() => setPicked(null), [state]);

  useEffect(() => {
    setDropping(true);
    const id = window.setTimeout(() => setDropping(false), DEAL_MS);
    return () => window.clearTimeout(id);
  }, [dropId]);

  useEffect(() => {
    if (!gone.length) return;
    const id = window.setTimeout(() => setGone([]), GONE_MS);
    return () => window.clearTimeout(id);
  }, [gone]);

  // Fetch the art up front, so tiles don't flash in as they drop.
  useEffect(() => {
    for (const kind of KINDS) new Image().src = faceImage(kind);
    new Image().src = TILE_BODY;
  }, []);

  const board = useRef<HTMLDivElement>(null);
  const w = useTileWidth(board);
  const h = w * TILE_RATIO;
  const tileW = Math.round(w * (1 - GAP));

  const newGame = (seed = randomSeed()) => {
    reset(deal(seed));
    setGameId((n) => n + 1);
    setDropId((n) => n + 1);
    setGone([]);
    resetUndos();
  };

  const tap = (k: number) => {
    if (!isFree(state.tiles, k)) return;
    if (picked === k) return setPicked(null);
    const next = picked === null ? null : remove(state, picked, k);
    if (!next) return setPicked(k);
    setGone([picked!, k].map((spot) => ({ k: spot, kind: state.tiles[spot]!.kind })));
    push(next);
  };

  const pairs = openPairs(state).length;
  const stuck = !won && pairs === 0;
  // Only worked out once stuck, since it can take several tries.
  const mixed = useMemo(() => (stuck ? reshuffle(state) : null), [stuck, state]);

  const place = (k: number): CSSProperties => {
    const { x, y, z } = SPOTS[k];
    return {
      left: (x / 2 + (LAYERS - 1 - z) * LIFT_X) * w,
      top: (y / 2) * h + (LAYERS - 1 - z) * LIFT_Y * w,
      width: tileW,
      height: tileW * TILE_RATIO,
    };
  };

  const shuffle = () => {
    if (!mixed) return;
    push(mixed);
    setDropId((n) => n + 1);
  };

  return (
    <GameTable
      title="Mahjong"
      cardBacks={false}
      hint={{
        state,
        find: () => {
          const pair = hint(state);
          return pair && { cards: pair.map((k) => `tile${k}`) };
        },
      }}
      deal={state.seed}
      moves={moves}
      seconds={seconds}
      stats={stats}
      won={won}
      onNewGame={() => newGame()}
      onRestart={() => newGame(state.seed)}
      onUndo={undo}
      canUndo={game.canUndo}
      extra={stuck && mixed ? { label: ui.table.shuffle, icon: "⇄", onClick: shuffle } : null}
      notice={stuck ? (mixed ? ui.table.mjShuffle : ui.table.mjStuck) : undefined}
      counters={[
        { label: ui.table.tiles, value: tilesLeft(state) },
        { label: ui.table.pairs, value: pairs },
        { label: ui.table.undos, value: undos },
      ]}
    >
      <div ref={board} className="board ms-room">
        <div
          key={dropId}
          className={`ms-board ${dropping ? "ms-dealing" : ""}`}
          style={w ? { width: WIDE * w, height: TALL * w } : { aspectRatio: `${WIDE} / ${TALL}` }}
        >
          {w > 0 &&
            state.tiles.map((tile, k) => {
              if (!tile) return null;
              const free = isFree(state.tiles, k);
              return (
                <button
                  key={k}
                  type="button"
                  data-card={`tile${k}`}
                  data-kind={tile.kind}
                  className={`ms-tile ${free ? "ms-free" : "ms-blocked"} ${k === picked ? "ms-picked" : ""}`}
                  style={{ ...place(k), "--ms-delay": `${k * STAGGER_MS}ms`, "--ms-z": SPOTS[k].z } as CSSProperties}
                  aria-label={free ? tileName(ui, tile.kind) : ui.table.blocked(tileName(ui, tile.kind))}
                  aria-pressed={k === picked}
                  aria-disabled={!free}
                  tabIndex={free ? 0 : -1}
                  onClick={() => tap(k)}
                >
                  <TileFace kind={tile.kind} width={tileW} />
                </button>
              );
            })}
          {gone.map(({ k, kind }) => (
            <span key={k} className="ms-gone" style={place(k)} aria-hidden>
              <TileFace kind={kind} width={tileW} />
            </span>
          ))}
        </div>
      </div>
    </GameTable>
  );
}
