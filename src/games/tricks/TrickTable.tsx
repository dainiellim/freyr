"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { CARD_RATIO, CardView, flip, playSound, seatedWidth, sideRoom, useCardWidth } from "@/cards";
import type { Card } from "@/cards";
import Face from "@/components/Faces";
import { useTiny } from "@/lib/useTiny";
import { useUi } from "@/i18n/LocaleProvider";
import { YOU } from "./core";
import type { Play, Round } from "./core";

/*
 * The table shared by Hearts, Spades and Euchre: you at the bottom, the computer
 * players left, across and right, and the trick in the middle with each card in
 * front of the player who played it. The games supply the words and controls.
 */

const PLACES = ["bottom", "left", "top", "right"] as const;
type Place = (typeof PLACES)[number];


/** The angle cards are held at in each seat. */
const HELD: Record<Place, number> = { bottom: 0, top: 0, left: 90, right: -90 };

/**
 * Hands are held in a fan, like cards in a real hand: the cards sit round a circle, turning
 * more the further they are from the middle, up to ARC_TURN degrees at the ends of a full hand.
 * Yours curves up from the bottom edge, theirs round the table.
 */
const ARC_TURN = { you: 9, them: 9, side: 9 };

function arc(place: Place, k: number, n: number, cw: number, step: number): CSSProperties | undefined {
  if (n < 2) return undefined;
  const who = place === "bottom" ? "you" : place === "top" ? "them" : "side";
  // Every card's base sits on one circle, as when a hand is really held: a full hand of 13
  // spans ARC_TURN degrees each way, and fewer cards sit on the same circle, nearer the middle.
  const max = (ARC_TURN[who] * Math.PI) / 180;
  const radius = (6 * step) / Math.sin(max);
  const dx = (k - (n - 1) / 2) * step;
  const angle = Math.asin(Math.max(-1, Math.min(1, dx / radius)));
  const turn = (angle * 180) / Math.PI;
  const dip = radius - Math.sqrt(radius * radius - dx * dx);
  // Each card turns about the middle of its own edge (the card is cw long along the hand,
  // though its slot is only a step wide where the next card overlaps it).
  const mid = `${cw / 2}px`;
  switch (place) {
    case "bottom":
      return { transform: `translateY(${dip}px) rotate(${turn}deg)`, transformOrigin: `${mid} 100%` };
    case "top":
      return { transform: `translateY(${-dip}px) rotate(${-turn}deg)`, transformOrigin: `${mid} 0%` };
    case "left":
      return { transform: `translateX(${-dip}px) rotate(${-turn}deg)`, transformOrigin: `0% ${mid}` };
    case "right":
      return { transform: `translateX(${dip}px) rotate(${turn}deg)`, transformOrigin: `100% ${mid}` };
  }
}

/** Computer hands are drawn smaller than yours. */
const THEIR_SCALE = 0.7;

/**
 * Time for one dealt card, in ms. Each card's flight lasts exactly this long and the next leaves
 * the deck as it lands, so only one card is ever in the air, going round the table seat by seat.
 */
export const DEAL_STEP = 150;

/** How long a computer takes over each move, so you can follow the play. */
export const COMPUTER_DELAY = 750;

/** How long a played card takes to reach the middle. */
const PLAY_MS = 280;

/** How long a finished trick stays on the table, then how long it takes to sweep to its winner. */
const SHOW_MS = 1000;
const SWEEP_MS = 380;

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** One seat at the table. */
export interface SeatView {
  name: string;
  /** Which character's portrait to draw (Faces.tsx), or null for you. */
  person: string | null;
  cards: Card[];
  /** A short line after the name: a bid, tricks taken, points. Parts are separated by " · ". */
  status: string;
  /** It's this player's move. */
  turn: boolean;
  /** Sitting out this hand (a partner going alone in Euchre). */
  out?: boolean;
}

interface Props {
  seats: SeatView[];
  /** Cards in the middle of the table. */
  trick: Play[];
  /** The seat a finished trick is being swept to. */
  sweepTo: number | null;
  message: string;
  /** Your cards you can tap now, or null when it isn't your move. */
  playable: Set<string> | null;
  /** Your cards picked to pass, lifted out of the hand. */
  picked?: Set<string>;
  /** Cards just passed to you, outlined until your first play. */
  fresh?: Set<string>;
  onCard: (card: Card) => void;
  /** What tapping a card does, for screen readers: "Play the 7 of hearts". */
  cardLabel: (card: Card) => string;
  /** Controls over the middle of the table: passing, bidding, the result of a hand. */
  panel?: ReactNode;
  /** Something lying in the middle of the table, like Euchre's turned-up card. */
  middle?: (size: number) => ReactNode;
  scoreBar: ReactNode;
  /** Changes with each deal, so the cards are dealt in again. */
  dealId: string;
  /** The cards are being dealt. */
  dealing: boolean;
}

export default function TrickTable({
  seats,
  trick,
  sweepTo,
  message,
  playable,
  picked,
  fresh,
  onCard,
  cardLabel,
  panel,
  middle,
  scoreBar,
  dealId,
  dealing,
}: Props) {
  const ui = useUi();
  const board = useRef<HTMLDivElement>(null);
  const tiny = useTiny();
  const { width, viewport, room: fullRoom } = useCardWidth(board, 8, { min: 30, max: 92 });
  // Our table keeps a little more round the seats (score bar, names, message) than the sizing allows for.
  const room = fullRoom - 90;
  const w = seatedWidth(width, viewport, room);
  const tw = Math.round(w * THEIR_SCALE);
  // Cards in the middle: between the two hand sizes, or as small as theirs on a short screen.
  const mw = viewport < 500 ? tw : Math.round(w * 0.85);
  const mh = mw * CARD_RATIO;

  // Where the card you tapped was, so it flies from there to the middle.
  const tapped = useRef<{ id: string; rect: DOMRect } | null>(null);
  const tap = (card: Card, el: HTMLElement) => {
    tapped.current = { id: card.id, rect: el.getBoundingClientRect() };
    onCard(card);
  };

  // A new deal comes from the deck in the middle of the table: before the cards are drawn,
  // each one is given the way back to the deck (--from), and its deal-in flies it out from there.
  const deck = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const from = deck.current?.getBoundingClientRect();
    if (!dealing || !from || !board.current) return;
    for (const el of board.current.querySelectorAll<HTMLElement>(".tt-dealt")) {
      const to = el.getBoundingClientRect();
      const dx = from.left + from.width / 2 - (to.left + to.width / 2);
      const dy = from.top + from.height / 2 - (to.top + to.height / 2);
      el.style.setProperty("--from", `${dx}px ${dy}px`);
    }
  }, [dealId, dealing, w]);

  // A newly played card flies from the player's hand to its place in the middle.
  const shownCount = useRef(0);
  useLayoutEffect(() => {
    const before = shownCount.current;
    shownCount.current = trick.length;
    if (trick.length === before + 1 && sweepTo === null) playSound("card");
    if (trick.length !== before + 1 || sweepTo !== null || reducedMotion()) return;
    const { seat, card } = trick[trick.length - 1];
    const el = board.current?.querySelector<HTMLElement>(`[data-pile="trick"] [data-card="${card.id}"]`);
    const hand = board.current?.querySelector<HTMLElement>(`[data-pile="hand-${seat}"]`);
    if (!el || !hand) return;
    const from = tapped.current?.id === card.id ? tapped.current.rect : hand.getBoundingClientRect();
    tapped.current = null;
    const to = el.getBoundingClientRect();
    const dx = from.left + from.width / 2 - (to.left + to.width / 2);
    const dy = from.top + from.height / 2 - (to.top + to.height / 2);
    const turn = HELD[PLACES[seat]];
    const flight = el.animate(
      [
        { translate: `${dx}px ${dy}px`, rotate: `${turn}deg`, scale: seat === YOU ? 1.15 : 0.85 },
        { translate: "0 0", rotate: "0deg", scale: 1 },
      ],
      { duration: PLAY_MS, easing: "ease-out" },
    );
    return () => flight.cancel();
  }, [trick, sweepTo]);

  // A finished trick slides off to the player who took it.
  useLayoutEffect(() => {
    if (sweepTo === null || reducedMotion()) return;
    const hand = board.current?.querySelector<HTMLElement>(`[data-pile="hand-${sweepTo}"]`)?.getBoundingClientRect();
    const cards = board.current?.querySelectorAll<HTMLElement>('[data-pile="trick"] .fc-card');
    if (!hand || !cards) return;
    const flights = [...cards].map((el) => {
      const at = el.getBoundingClientRect();
      const dx = hand.left + hand.width / 2 - (at.left + at.width / 2);
      const dy = hand.top + hand.height / 2 - (at.top + at.height / 2);
      return el.animate([{ translate: "0 0", opacity: 1 }, { translate: `${dx}px ${dy}px`, opacity: 0, scale: 0.7 }], {
        duration: SWEEP_MS,
        easing: "ease-in",
        fill: "forwards",
      });
    });
    return () => flights.forEach((f) => f.cancel());
  }, [sweepTo]);

  const seat = (i: number) => {
    const s = seats[i];
    const place = PLACES[i];
    const side = place === "left" || place === "right";
    const mine = i === YOU;
    const cw = mine ? w : tw;
    const ch = cw * CARD_RATIO;
    // Cards spread out when there's room and overlap when there isn't. Side hands lie
    // sideways, facing the middle. Their space stays the same size as cards are played,
    // so the table doesn't change shape during a hand.
    const step = mine ? cw * 0.56 : cw * 0.6;
    // On a very small phone the others' hands are one card back with a count on it (useTiny).
    const stacked = tiny && !mine;
    const shown = stacked ? s.cards.slice(-1) : s.cards;
    // Side hands spread down the side of the table in a long curve, as far as the middle row allows.
    const fits = stacked ? cw : Math.min(cw + step * 12, Math.max(cw * 2, sideRoom(w, viewport, room)));
    // On a wider screen side hands also reach up into the empty corner beside the top hand
    // (the seat moves up by as much, so the table keeps its height), to fan out cleanly.
    const reach = side && !stacked && viewport >= 500 ? Math.max(0, Math.min(cw + step * 12 - fits, ch)) : 0;
    const length = fits + reach;
    // The gap between cards once they're squeezed into `length` (the slots shrink evenly).
    const spacing = Math.min(step, (length - cw) / Math.max(1, shown.length - 1));
    const fanStyle: CSSProperties = side ? { flexDirection: "column", width: ch, height: length } : { height: ch };
    const turned: CSSProperties | undefined =
      place === "left"
        ? { transformOrigin: "0 0", transform: `translate(${ch}px, 0) rotate(90deg)` }
        : place === "right"
          ? { transformOrigin: "0 0", transform: `translate(0, ${cw}px) rotate(-90deg)` }
          : undefined;
    const yourMove = mine && playable !== null;

    return (
      <section
        key={i}
        aria-label={s.name}
        className={`tt-seat tt-${place} ${s.turn ? "is-turn" : ""} ${s.out ? "is-out" : ""}`}
        style={reach ? { marginTop: -reach } : undefined}
      >
        <p className="tt-name">
          {s.person !== null && <Face id={s.person} size={Math.round(Math.max(24, tw * 0.55))} />}
          <span className="tt-who">
            <strong>{s.name}</strong>
            {/* Each part stays on one line; on a phone, side players get one line per part. */}
            {s.status
              .split(" · ")
              .filter(Boolean)
              .map((part) => (
                <span key={part} className="tt-part">
                  <span className="tt-dot"> · </span>
                  {part}
                </span>
              ))}
          </span>
        </p>
        <div data-pile={`hand-${i}`} className={`tt-fan ${stacked ? "is-stacked" : ""}`} style={fanStyle}>
          {stacked && s.cards.length > 0 && (
            <span className="tt-count" aria-label={ui.tricks.cardCount(s.cards.length)}>
              {s.cards.length}
            </span>
          )}
          {shown.map((card, k) => {
            const last = k === shown.length - 1;
            const can = yourMove && playable.has(card.id);
            const view = (
              <CardView
                card={mine ? card : flip(card, false)}
                width={cw}
                style={turned}
                className={`${fresh?.has(card.id) ? "tt-fresh" : ""} ${yourMove && !can ? "tt-dim" : ""}`}
              />
            );
            return (
              <div
                key={`${dealId}-${card.id}`}
                className={`relative ${side ? "min-h-0" : "min-w-0"} ${dealing ? "tt-dealt" : ""} ${picked?.has(card.id) ? "tt-picked" : ""}`}
                style={
                  {
                    flex: last ? `0 0 ${cw}px` : `0 1 ${step}px`,
                    ...(stacked ? {} : arc(place, k, shown.length, cw, spacing)),
                    // Dealt round the table one card at a time, starting left of you.
                    "--delay": `${(k * 4 + i) * DEAL_STEP}ms`,
                  } as CSSProperties
                }
              >
                {yourMove ? (
                  <button
                    type="button"
                    className="tt-card"
                    style={{ width: cw, height: ch }}
                    disabled={!can}
                    aria-label={cardLabel(card)}
                    aria-pressed={picked ? picked.has(card.id) : undefined}
                    onClick={(e) => tap(card, e.currentTarget)}
                  >
                    {view}
                  </button>
                ) : (
                  view
                )}
              </div>
            );
          })}
        </div>
      </section>
    );
  };

  // Each card in the middle sits in front of the player who played it.
  const spot = (seatIndex: number): CSSProperties => {
    const across = mw * 3.2;
    const down = mh * 1.9;
    switch (PLACES[seatIndex]) {
      case "bottom":
        return { left: (across - mw) / 2, top: down - mh };
      case "top":
        return { left: (across - mw) / 2, top: 0 };
      case "left":
        return { left: 0, top: (down - mh) / 2 };
      case "right":
        return { left: across - mw, top: (down - mh) / 2 };
    }
  };

  return (
    <div ref={board} className={`tt-table ${panel ? "has-panel" : ""}`}>
      <div className="tt-bar">{scoreBar}</div>
      {seats.map((_, i) => seat(i))}

      <div className="tt-middle">
        <div data-pile="trick" className="tt-trick" style={{ width: mw * 3.2, height: mh * 1.9 }}>
          {middle?.(mw)}
          {/* The deck the cards are dealt from, gone once they're all out. */}
          {dealing && (
            <div ref={deck} className="tt-deck" style={{ left: (mw * 3.2 - mw) / 2, top: (mh * 1.9 - mh) / 2, width: mw, height: mh }} aria-hidden>
              {[0, 1, 2, 3].map((i) => (
                <CardView key={i} card={{ id: `deck-${i}`, suit: "S", rank: 1, faceUp: false }} width={mw} style={{ left: -i * 1.5, top: -i * 1.5 }} />
              ))}
            </div>
          )}
          {trick.map(({ seat: by, card }, k) => (
            <CardView key={card.id} card={flip(card)} width={mw} style={{ ...spot(by), zIndex: k + 1 }} />
          ))}
        </div>
        {panel && <div className="tt-panel">{panel}</div>}
      </div>

      <p aria-live="polite" className="tt-message">
        {message}
      </p>
    </div>
  );
}

/** The totals across the top of the table, and a button for the hand-by-hand scores. */
export function ScoreBar({ items, note, columns, rows, totals }: {
  items: { label: string; value: number; mine?: boolean }[];
  /** A short line after the scores, like "Game to 100". */
  note: string;
} & SheetData) {
  const [open, setOpen] = useState(false);
  const t = useUi().tricks;
  return (
    <>
      <span className="tt-scores">
        {items.map((item) => (
          <span key={item.label} className={item.mine ? "tt-mine" : ""}>
            {item.label} <strong>{item.value}</strong>
          </span>
        ))}
      </span>
      <span className="tt-note">{note}</span>
      <button type="button" className="tt-sheet-button" onClick={() => setOpen(true)}>
        {t.scores}
      </button>
      {open && <ScoreSheet columns={columns} rows={rows} totals={totals} onClose={() => setOpen(false)} />}
    </>
  );
}

interface SheetData {
  /** Who scores: the players in Hearts, the two teams in Spades and Euchre. */
  columns: string[];
  rows: { label: string; cells: string[] }[];
  totals: number[];
}

/** Every hand's scores so far, and the totals. */
function ScoreSheet({ columns, rows, totals, onClose }: SheetData & { onClose: () => void }) {
  const ui = useUi();
  const t = ui.tricks;
  useEffect(() => {
    const close = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [onClose]);
  return (
    <div className="sheet-backdrop tt-sheet-backdrop" onClick={onClose}>
      <div className="tt-sheet" role="dialog" aria-modal="true" aria-labelledby="tt-sheet-title" onClick={(e) => e.stopPropagation()}>
        <p id="tt-sheet-title" className="sheet-title">
          {t.scoresTitle}
        </p>
        <table className="tt-sheet-table">
          <thead>
            <tr>
              <th scope="col">
                <span className="sr-only">{t.handCol}</span>
              </th>
              {columns.map((c) => (
                <th key={c} scope="col">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 && (
              <tr>
                <td colSpan={columns.length + 1}>{t.noHands}</td>
              </tr>
            )}
            {rows.map((row) => (
              <tr key={row.label}>
                <th scope="row">{row.label}</th>
                {row.cells.map((cell, k) => (
                  <td key={k}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <th scope="row">{t.total}</th>
              {totals.map((t, k) => (
                <td key={k}>{t}</td>
              ))}
            </tr>
          </tfoot>
        </table>
        <button type="button" className="sheet-cancel" onClick={onClose} autoFocus>
          {ui.table.close}
        </button>
      </div>
    </div>
  );
}


/** The end of a hand, over the middle of the table: a small score table, notes, and a button to go on. */
export function ResultPanel({ title, head, rows, notes = [], action, onAction }: {
  title: string;
  head: string[];
  rows: { label: string; cells: (string | number)[]; mine?: boolean }[];
  notes?: string[];
  action: string;
  onAction: () => void;
}) {
  return (
    <>
      <p className="tt-panel-title">{title}</p>
      <table className="tt-result">
        <thead>
          <tr>
            {head.map((h, k) => (
              <th key={k} scope="col">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.label} className={row.mine ? "tt-mine" : ""}>
              <th scope="row">{row.label}</th>
              {row.cells.map((cell, k) => (
                <td key={k}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {notes.map((note) => (
        <p key={note} className="tt-note-line">
          {note}
        </p>
      ))}
      <button type="button" className="btn tt-go" onClick={onAction} autoFocus>
        {action}
      </button>
    </>
  );
}

/** Points with a sign, like "+10" or "−40". */
export const signed = (n: number) => (n > 0 ? `+${n}` : n < 0 ? `−${-n}` : "0");

/**
 * After the last card of a trick, the trick stays on the table for a moment, then is
 * swept to the player who took it. Until then, `busy` holds up the next move.
 */
export function useTrickPause(round: Round) {
  const { last, trick } = round;
  const [seen, setSeen] = useState<{ of: unknown; sweeping: boolean; gone: boolean } | null>(null);
  useEffect(() => {
    if (!last || trick.length) return;
    if (reducedMotion()) {
      setSeen({ of: last, sweeping: false, gone: false });
      const timer = setTimeout(() => setSeen({ of: last, sweeping: false, gone: true }), SHOW_MS);
      return () => clearTimeout(timer);
    }
    setSeen({ of: last, sweeping: false, gone: false });
    const timers = [
      setTimeout(() => setSeen({ of: last, sweeping: true, gone: false }), SHOW_MS),
      setTimeout(() => setSeen({ of: last, sweeping: false, gone: true }), SHOW_MS + SWEEP_MS),
    ];
    return () => timers.forEach(clearTimeout);
  }, [last, trick.length]);
  const holding = !trick.length && last !== null && !(seen?.of === last && seen.gone);
  return {
    shown: trick.length ? trick : holding && last ? last.plays : [],
    sweepTo: holding && last && seen?.of === last && seen.sweeping ? last.winner : null,
    busy: holding,
  };
}

/** False until the cards of deal `dealId` have been dealt round the table. */
export function useDealt(dealId: string, cards: number) {
  const [done, setDone] = useState<string | null>(null);
  useEffect(() => {
    const timer = setTimeout(() => setDone(dealId), reducedMotion() ? 0 : cards * 4 * DEAL_STEP + 350);
    return () => clearTimeout(timer);
  }, [dealId, cards]);
  return done === dealId;
}

/** Plays a computer's move after a short wait, whenever `waiting` is true. */
export function useComputerTurn<S>(state: S, waiting: boolean, move: (s: S) => S | null, apply: (s: S) => void) {
  useEffect(() => {
    if (!waiting) return;
    const timer = setTimeout(() => {
      const next = move(state);
      if (next) apply(next);
    }, COMPUTER_DELAY);
    return () => clearTimeout(timer);
  }, [state, waiting]); // eslint-disable-line react-hooks/exhaustive-deps
}
