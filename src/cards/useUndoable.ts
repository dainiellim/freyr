"use client";

import { useCallback, useEffect, useState } from "react";
import { playSound } from "./sound";
import type { Sound } from "./sound";

export interface History<S> {
  past: S[];
  present: S;
}

/** Somewhere to keep the game and its undo stack while the page is closed, and pick it up again. */
export interface Keep<S> {
  load: () => History<S> | undefined;
  save: (history: History<S>) => void;
}

/**
 * State with an undo stack. `push` records a move; `undo` takes one back. With `keep`, a game
 * left earlier carries on with its undo stack, and `resumed` says so.
 */
export function useUndoable<S>(init: () => S, keep?: Keep<S>, sound: Sound = "card") {
  const [start] = useState(() => {
    const saved = keep?.load();
    return { resumed: saved !== undefined, history: saved ?? { past: [], present: init() } };
  });
  const [history, setHistory] = useState<History<S>>(start.history);
  useEffect(() => keep?.save(history), [history]); // eslint-disable-line react-hooks/exhaustive-deps

  /** Records a move, with its sound: the game's own unless the move has one of its own. */
  const push = useCallback((next: S | null, moveSound?: Sound) => {
    if (next === null) return;
    playSound(moveSound ?? sound);
    setHistory((h) => ({ past: [...h.past, h.present], present: next }));
  }, [sound]);

  /** Replace the present state without making a new undo step. */
  const replace = useCallback((next: S) => {
    setHistory((h) => ({ ...h, present: next }));
  }, []);

  const undo = useCallback(() => {
    playSound("slide");
    setHistory((h) =>
      h.past.length === 0 ? h : { past: h.past.slice(0, -1), present: h.past[h.past.length - 1] },
    );
  }, []);

  // No sound here: GameTable's New game and Restart play the deal.
  const reset = useCallback((next: S) => setHistory({ past: [], present: next }), []);

  return { state: history.present, push, replace, undo, reset, canUndo: history.past.length > 0, resumed: start.resumed };
}
