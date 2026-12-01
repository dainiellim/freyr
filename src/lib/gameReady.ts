/**
 * Lets things that can wait (the header promo) hold back until the page's game has loaded its
 * pictures, so they don't compete with the cards for the connection. AssetGate marks it.
 */
let ready = false;
const waiting = new Set<() => void>();

export function markGameReady() {
  ready = true;
  waiting.forEach((run) => run());
  waiting.clear();
}

/** Runs `run` once the game is ready (straight away if it already is). Returns a cancel. */
export function onGameReady(run: () => void): () => void {
  if (ready) {
    run();
    return () => {};
  }
  waiting.add(run);
  return () => void waiting.delete(run);
}
