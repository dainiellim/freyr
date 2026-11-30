"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Wraps a game's undo to count how many times it was used this deal (the "Undos" stat), and
 * keeps the Moves count honest: an undo counts as a move, as in most solitaire games, so Moves
 * only ever goes up. (Undo rewinds the game state, move count included, so the moves it took
 * back are added on here.) Only counts when there was something to take back. Call
 * `resetUndos` on a new deal.
 *
 * `moves` is the game state's own count; use the returned `moves` for display, timer and stats.
 */
export function useCountedUndo(game: { undo: () => void; canUndo: boolean }, moves: number) {
  const [undos, setUndos] = useState(0);
  /** Moves taken back by undos so far this deal. */
  const [takenBack, setTakenBack] = useState(0);
  /** The move count just before an undo, until the rewound state arrives. */
  const before = useRef<number | null>(null);

  useEffect(() => {
    if (before.current === null) return;
    const back = before.current - moves;
    before.current = null;
    if (back > 0) setTakenBack((n) => n + back);
  }, [moves]);

  const undo = () => {
    if (!game.canUndo) return;
    before.current = moves;
    game.undo();
    setUndos((n) => n + 1);
  };

  const resetUndos = () => {
    before.current = null;
    setUndos(0);
    setTakenBack(0);
  };

  return { undo, undos, resetUndos, moves: moves + takenBack + undos };
}
