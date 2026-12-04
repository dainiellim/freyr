"use client";

import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { formatTime, playSound, playSoundOnArrival } from "@/cards";
import type { Stats } from "@/lib/usePref";
import type { Hint } from "@/games/hint";
import SoundToggle from "./SoundToggle";
import AdSlot from "./AdSlot";
import BackPicker from "./BackPicker";
import CharacterPicker from "./CharacterPicker";
import LogoSwitch from "./LogoSwitch";
import { useUi } from "@/i18n/LocaleProvider";

/** The Hint button: `find` gives one move to light up, for the position `state`. */
export interface HintButton {
  state: unknown;
  find: () => Hint | null;
}

/** An extra button that only shows up sometimes, e.g. Auto finish. */
export interface GameAction {
  label: string;
  icon: ReactNode;
  onClick: () => void;
}

const sel = (ids: string[], attr: "card" | "pile") => ids.map((id) => `.game-felt [data-${attr}="${id}"]`);

/**
 * CSS for a hint. A move glows the cards to move in ivory, and the card or empty pile they go
 * to more softly. Anything else (the stock) gets the strong glow.
 */
function hintCss({ cards, piles = [], move }: Hint) {
  const from = move ? sel(move.cards, "card") : [...sel(cards, "card"), ...sel(piles, "pile")];
  const to = move ? (move.onto ? sel([move.onto], "card") : sel([move.pile], "pile")) : [];
  let css = "";
  if (from.length) css += `${from.join(",")}{box-shadow:0 0 0 2px #f3ecd9,0 0 18px 6px rgba(255,255,255,.7);z-index:auto}@media (prefers-reduced-motion:no-preference){${from.join(",")}{animation:hint-glow 1s ease-in-out infinite alternate}}`;
  if (to.length) css += `${to.join(",")}{box-shadow:0 0 0 2px rgba(243,236,217,.55),0 0 12px 3px rgba(255,255,255,.3)}`;
  return css;
}

/**
 * A see-through copy of the hinted cards slides from where they are to where they go, twice,
 * then disappears. Skipped under reduced motion.
 */
function showGhost(move: NonNullable<Hint["move"]>) {
  const felt = document.querySelector<HTMLElement>(".game-felt");
  if (!felt || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};
  const cards = move.cards.map((id) => felt.querySelector<HTMLElement>(`[data-card="${id}"]`)).filter((el): el is HTMLElement => !!el);
  const lead = cards[0];
  if (!lead) return () => {};
  const base = felt.getBoundingClientRect();
  const start = lead.getBoundingClientRect();
  // Where the lead card lands: just below the card it goes onto in a column, right on top of it
  // on a foundation, or in the empty pile.
  const ontoEl = move.onto ? felt.querySelector<HTMLElement>(`[data-card="${move.onto}"]`) : null;
  const pileEl = felt.querySelector<HTMLElement>(`[data-pile="${move.pile}"]`);
  const target = (ontoEl ?? pileEl)?.getBoundingClientRect();
  if (!target) return () => {};
  const drop = ontoEl && move.pile.startsWith("t") ? start.width * 0.3 : 0;
  const dx = target.left - start.left;
  const dy = target.top + drop - start.top;

  const layer = document.createElement("div");
  layer.className = "hint-ghost";
  for (const el of cards) {
    const r = el.getBoundingClientRect();
    const copy = el.cloneNode(true) as HTMLElement;
    copy.removeAttribute("data-card");
    copy.style.left = `${r.left - base.left}px`;
    copy.style.top = `${r.top - base.top}px`;
    copy.style.translate = "";
    layer.appendChild(copy);
  }
  felt.appendChild(layer);
  const run = layer.animate(
    [
      { translate: "0 0", opacity: 0 },
      { translate: "0 0", opacity: 0.75, offset: 0.15 },
      { translate: `${dx}px ${dy}px`, opacity: 0.75, offset: 0.75 },
      { translate: `${dx}px ${dy}px`, opacity: 0 },
    ],
    { duration: 1100, iterations: 2, easing: "ease-in-out" },
  );
  const stop = () => layer.remove();
  run.onfinish = stop;
  return () => {
    run.cancel();
    stop();
  };
}

interface Props {
  /** The game's name in the bar ("Solitaire"). The variant shows in the tabs. */
  title: string;
  /** Links between variants of the same game, shown as tabs (Turn 1 / Turn 3). */
  tabs?: ReactNode;
  /** The deal's number. Not shown: it identifies the position (a closed "no moves" box stays closed for it). */
  deal: number;
  moves: number;
  seconds: number;
  /** Games played and won for this variant. Kept (in this browser) but not shown for now. */
  stats: Stats;
  won: boolean;
  onNewGame: () => void;
  onRestart: () => void;
  onUndo: () => void;
  canUndo: boolean;
  extra?: GameAction | null;
  hint?: HintButton;
  /** A short message over the table, e.g. why Spider's stock can't be dealt yet. */
  notice?: string;
  /** More counters for the floating stats, after Moves and Time (Stock, Undos). */
  counters?: { label: string; value: ReactNode }[];
  /** False for games without cards (Mahjong): no Card back button or Logo switch. */
  cardBacks?: boolean;
  /** Card tables: a Characters button to choose who you play with. The value names the seat across ("Partner" in Spades). */
  characters?: boolean | string;
  /** False for games with their own score bar (Spades, Hearts): no floating Moves/Time pill. */
  statsPill?: boolean;
  /** Set when no moves are left: a see-through box over the table. */
  stuck?: string;
  children: ReactNode;
}

/** Full-screen table: game bar (title, tabs, buttons, status) over the felt. The article starts below it. */
/** On narrow phones, long counter labels ("Movimientos") give way first and shorten to "Movim…"; short ones keep their room. */
const statClass = (label: string) => (label.length >= 8 ? "stat-long" : undefined);

export default function GameTable({
  title, tabs, deal, moves, seconds, won, onNewGame, onRestart, onUndo, canUndo, extra, hint, stuck, notice, counters = [], cardBacks = true, statsPill = true, characters, children,
}: Props) {
  const ui = useUi();
  const t = ui.table;
  const newGame = () => { playSound("deal"); onNewGame(); };
  const restart = () => { playSound("deal"); onRestart(); };

  useEffect(() => { if (moves === 0) playSoundOnArrival("deal"); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Keep the address clean: drop a ?deal= left in a link, once it has been read.
  useEffect(() => {
    const url = new URL(window.location.href);
    if (!url.searchParams.has("deal")) return;
    url.searchParams.delete("deal");
    window.history.replaceState(window.history.state, "", url);
  }, []);


  const [shown, setShown] = useState<{ state: unknown; marks: Hint | null } | null>(null);
  const showHint = hint && (() => setShown({ state: hint.state, marks: hint.find() }));
  const live = !won && hint && shown?.state === hint.state ? shown : null;
  const message = notice || (live && !live.marks && !stuck ? t.noMovesTip : undefined);
  const ghostFor = live?.marks?.move ? live : null;
  useEffect(() => (ghostFor?.marks?.move ? showGhost(ghostFor.marks.move) : undefined), [ghostFor]);

  const [picking, setPicking] = useState(false);
  const [casting, setCasting] = useState(false);
  const here = `${deal}:${moves}`;
  const [closedAt, setClosedAt] = useState<string | null>(null);
  const showStuck = !!stuck && !won && closedAt !== here;

  const buttons = (
    <>
      <button type="button" className="btn btn-primary" onClick={newGame}>
        <span className="icon" aria-hidden>+</span><span className="label">{t.newGame}</span>
      </button>
      <Btn icon="↺" label={t.restart} onClick={restart} />
      <Btn icon="↶" label={t.undo} onClick={onUndo} disabled={!canUndo} />
    </>
  );

  return (
    <section className="table-frame" aria-label={t.game(title)}>
      <Hud
        title={title}
        tabs={tabs}
        newGame={newGame}
        restart={restart}
        undo={onUndo}
        canUndo={canUndo}
        hint={hint ? { onClick: showHint } : false}
        extra={extra}
        cardBacks={cardBacks}
        characters={!!characters}
        pickBack={() => setPicking(true)}
        pickCharacters={() => setCasting(true)}
      />

      <div className="game-main">
      <div className={`felt game-felt ${statsPill ? "" : "no-stats"}`}>
        {children}
        {live?.marks && <style>{hintCss(live.marks)}</style>}
        {message && <p role="status" className="notice">{message}</p>}
        {/* Moves, time and the game's own counters float at the bottom of the table, in a strip kept clear of cards. */}
        {/* (Moves, Time, …) (How to play ↓), side by side under the table. Card tables have no stats pill, so the link sits in the corner, clear of your hand. */}
        {statsPill ? (
          <div className="game-foot">
          <div className="game-stats" data-testid="status">
            <span className={statClass(t.moves)}><span className="stat-label">{t.moves}</span> <b>{moves}</b></span>
            <span className={statClass(t.time)}><span className="stat-label">{t.time}</span> <b>{formatTime(seconds)}</b></span>
            {counters.map((c) => (
              <span key={c.label} className={statClass(c.label)}><span className="stat-label">{c.label}</span> <b>{c.value}</b></span>
            ))}
          </div>
          <a className="scroll-cue" href="#how-to-play" aria-label={t.howToPlay}><span className="cue-text">{t.howToPlay}</span> <DownArrow /></a>
          </div>
        ) : (
          <a className="scroll-cue in-corner" href="#how-to-play">{t.howToPlay} <DownArrow /></a>
        )}
      </div>
        {showStuck && (
          <div className="overlay see-through">
            <div className="dialog" role="alertdialog" aria-labelledby="stuck-msg">
              <button type="button" className="dialog-close" onClick={() => setClosedAt(here)} aria-label={t.close}>×</button>
              <p id="stuck-msg" className="dialog-title">{stuck}</p>
              <div className="dialog-actions">{buttons}</div>
            </div>
          </div>
        )}
        {won && (
          <div className="overlay">
            <div className="dialog" role="dialog" aria-labelledby="won-msg">
              <p id="won-msg" className="dialog-title">{t.won}</p>
              <p>{t.wonLine(moves, formatTime(seconds))}</p>
              <div className="dialog-actions">
                <button type="button" className="btn btn-primary" onClick={newGame} autoFocus>{t.dealAgain}</button>
              </div>
            </div>
          </div>
        )}
        {picking && <BackPicker onClose={() => setPicking(false)} />}
        {casting && <CharacterPicker onClose={() => setCasting(false)} across={typeof characters === "string" ? characters : undefined} />}
      {/* Right-hand ad column on wide screens, as on solitaired: [game][game][ad]. */}
      <aside className="ad-rail" aria-label="Advertisement">
        <AdSlot slot={process.env.NEXT_PUBLIC_AD_SLOT_RAIL} />
      </aside>
      </div>
    </section>
  );
}

/**
 * The bar above the table, grouped by what the buttons do: start a game (New game, in brass), step
 * back (Restart and Undo, joined), get help (Hint) and the game's own action; then the table's look
 * (card back, characters, logo) and sound on the right. SolitaireSkeleton draws it too, with the
 * buttons off (no handlers), so the bar doesn't move when the game takes over.
 */
export function Hud({
  title, tabs, newGame, restart, undo, canUndo = false, hint = false, extra, cardBacks = true, characters = false, pickBack, pickCharacters,
}: {
  title: string;
  tabs?: ReactNode;
  newGame?: () => void;
  restart?: () => void;
  undo?: () => void;
  canUndo?: boolean;
  /** Whether the game has a Hint button; without `onClick` it shows, switched off. */
  hint?: { onClick?: () => void } | false;
  extra?: GameAction | null;
  cardBacks?: boolean;
  characters?: boolean;
  pickBack?: () => void;
  pickCharacters?: () => void;
}) {
  const t = useUi().table;
  return (
    <div className="game-hud">
      {/* The game's name, not the page heading: each page's h1 opens the article below. */}
      <p className="game-title">{title}</p>
      {tabs}
      <span className="hud-divider" aria-hidden />
      <div className="toolbar">
        <button type="button" className="btn btn-primary" onClick={newGame} disabled={!newGame}>
          <span className="icon" aria-hidden>+</span><span className="label">{t.newGame}</span>
        </button>
        <div className="btn-group">
          <Btn icon="↺" label={t.restart} onClick={restart} disabled={!restart} />
          <Btn icon="↶" label={t.undo} onClick={undo} disabled={!undo || !canUndo} />
        </div>
        {hint && <Btn icon={<BulbIcon />} label={t.hint} className="btn btn-hint" onClick={hint.onClick} disabled={!hint.onClick} />}
        {extra && <Btn icon={extra.icon} label={extra.label} onClick={extra.onClick} />}
      </div>
      {cardBacks && (
        <div className="hud-tools">
          <Btn icon="🂠" label={t.cardBack} className="btn btn-quiet" onClick={pickBack} disabled={!pickBack} />
          {characters && <Btn icon={<PeopleIcon />} label={t.characters} className="btn btn-quiet" onClick={pickCharacters} disabled={!pickCharacters} />}
          <LogoSwitch />
        </div>
      )}
      <div className="hud-end"><SoundToggle /></div>
    </div>
  );
}

export function Btn({ icon, label, ...rest }: { icon: ReactNode; label: string } & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type="button" className="btn" aria-label={label} title={label} {...rest}>
      <span className="icon" aria-hidden>{icon}</span><span className="label">{label}</span>
    </button>
  );
}

/** The arrow on "How to play": a down arrow with a stem, pointing at the article below. */
function DownArrow() {
  return (
    <svg className="cue-arrow" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M8 2.5v10M3.5 8.5 8 13l4.5-4.5" />
    </svg>
  );
}

/** A plain line-drawn bulb in the text colour, for the Hint button (no emoji). */
/** Two people, for the Characters button. */
function PeopleIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 16 16" aria-hidden fill="currentColor">
      <circle cx="5.5" cy="5" r="2.4" />
      <path d="M1 13.5c0-2.6 2-4.4 4.5-4.4S10 10.9 10 13.5z" />
      <circle cx="11.2" cy="5.6" r="2" opacity=".75" />
      <path d="M10.6 9.4c2.4-.2 4.4 1.4 4.4 4.1h-4c0-1.6-.2-2.9-.4-4.1z" opacity=".75" />
    </svg>
  );
}

/** Auto finish: a fast-forward mark (two solid triangles), drawn so it reads as "play it out". */
export function FastForwardIcon() {
  return (
    <svg viewBox="0 0 16 16" width="15" height="15" fill="currentColor" stroke="currentColor" strokeWidth="1" strokeLinejoin="round">
      <path d="M1.8 3.6v8.8L7.6 8zM8.4 3.6v8.8L14.2 8z" />
    </svg>
  );
}

export function BulbIcon() {
  return (
    <svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5.5 11.5h5M6.3 14h3.4M8 1.8a4.4 4.4 0 0 0-2.6 8c.4.3.6.8.6 1.2v.5h4V11c0-.4.2-.9.6-1.2A4.4 4.4 0 0 0 8 1.8Z" />
    </svg>
  );
}
