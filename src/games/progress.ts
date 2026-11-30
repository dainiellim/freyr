/**
 * Searches for headway in games where cards can always be shuffled about (Klondike,
 * FreeCell, Spider, Forty Thieves), so "is there a legal move?" says nothing useful.
 *
 * "Headway" is whatever `better` says: a card sent home or turned face up, say. A game can
 * only be won through such headway, so if no reachable position has it, the deal is lost.
 */
export interface Search<S, M> {
  /** Every move from a position, best first, with the position it leads to. */
  next: (s: S) => { move: M; state: S }[];
  key: (s: S) => string;
  better: (s: S) => boolean;
  limit?: number;
}

/**
 * The first move on the shortest way to headway (wrapped, so a move can be anything); null
 * when there is none at all; "unknown" when the search grew too big to finish.
 */
export function firstStep<S, M>(start: S, { next, key, better, limit = 5000 }: Search<S, M>): { move: M } | null | "unknown" {
  const seen = new Set([key(start)]);
  const queue: { state: S; first: { move: M } | null }[] = [{ state: start, first: null }];
  for (let head = 0; head < queue.length; head++) {
    if (seen.size > limit) return "unknown";
    const { state, first } = queue[head];
    for (const step of next(state)) {
      const lead = first ?? { move: step.move };
      if (better(step.state)) return lead;
      const k = key(step.state);
      if (seen.has(k)) continue;
      seen.add(k);
      queue.push({ state: step.state, first: lead });
    }
  }
  return null;
}

/** Can headway still be made? A search too big to finish counts as yes, so the worst a hard position can do is not show "no moves left". */
export const canProgress = <S, M>(start: S, search: Search<S, M>) => firstStep(start, search) !== null;
