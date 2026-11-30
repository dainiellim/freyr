"use client";

import { useEffect, useRef, useState } from "react";
import { useTimer } from "@/cards";
import { recall, remember } from "./memory";
import { useStats } from "./usePref";

/**
 * Timer, played/won counters and Ctrl+Z for one game. `gameId` changes on every
 * new deal or restart; the timer starts on the first move.
 *
 * `over` stops the timer when a game can end without a win (a lost match). `resumed`
 * is set when the page picks up a game left earlier in the visit: it was already counted,
 * and its clock carries on from where it stopped. `game` names the table, to keep its clock.
 */
export function useSession(
  statsKey: string,
  gameId: number,
  moves: number,
  won: boolean,
  undo: () => void,
  { over = won, resumed = false, game = statsKey }: { over?: boolean; resumed?: boolean; game?: string } = {},
) {
  const [stats, record] = useStats(statsKey);
  const counted = useRef({ played: resumed && moves > 0 ? gameId : -1, won: resumed && won ? gameId : -1 });

  useEffect(() => {
    if (moves > 0 && counted.current.played !== gameId) {
      counted.current.played = gameId;
      record("played");
    }
  }, [moves, gameId, record]);

  useEffect(() => {
    if (won && counted.current.won !== gameId) {
      counted.current.won = gameId;
      record("won");
    }
  }, [won, gameId, record]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z") {
        e.preventDefault();
        undo();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [undo]);

  // The clock starts on the first move and keeps going until the game ends or a new one is
  // dealt. Undo can take the move count back to 0, but the game has still started.
  const [startedId, setStartedId] = useState(resumed && moves > 0 ? gameId : -1);
  const started = startedId === gameId || moves > 0;
  useEffect(() => {
    if (moves > 0 && startedId !== gameId) setStartedId(gameId);
  }, [moves, gameId, startedId]);

  const seconds = useTimer(started && !over, gameId, (resumed && recall<number>(`clock.${game}`)) || 0);
  useEffect(() => remember(`clock.${game}`, seconds), [game, seconds]);
  return { stats, seconds };
}
