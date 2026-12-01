"use client";

import { useEffect, useState } from "react";
import { randomSeed } from "@/cards";
import { useUi } from "@/i18n/LocaleProvider";
import { cardName, characterName } from "@/i18n/ui-names";
import type { Card } from "@/cards";
import GameTable from "@/components/GameTable";
import VariantTabs from "@/components/VariantTabs";
import { initialSeed, usePref } from "@/lib/usePref";
import { useKeptGame } from "@/lib/memory";
import { characterById } from "@/components/Faces";
import { useTable } from "../tricks/table";
import { useSession } from "@/lib/useSession";
import TrickTable, { ResultPanel, ScoreBar, signed, useComputerTurn, useDealt, useTrickPause } from "../tricks/TrickTable";
import { partnerOf } from "../tricks/core";
import { NIL, YOU, bid, computerMove, deal, estimate, isOver, isWon, legal, nextHand, play } from "./logic";
import type { Target } from "./logic";

const BIDS = Array.from({ length: 14 }, (_, n) => n);
/** A bid as shown: Nil (betting on no tricks at all) is shown as 0, like most Spades sites. */
const bidText = (b: number) => (b === NIL ? "0" : String(b));

/** Spades: you and your partner (across) against the two computer players either side. No undo, as in any card game with hidden hands. */
export default function Spades() {
  const ui = useUi();
  const t = ui.tricks;
  const TEAMS = [t.us, t.them];
  const [target, setTarget] = usePref<Target>("spades.target", 500);
  const [state, setState, resumed] = useKeptGame("spades", () => deal(initialSeed(randomSeed), 500));
  const [gameId, setGameId] = useState(0);
  const over = isOver(state);
  const won = isWon(state);
  const { stats, seconds } = useSession(`spades.${state.target}`, gameId, state.moves, won, () => {}, { over, resumed, game: "spades" });

  const newGame = (seed = randomSeed(), to = target) => {
    setState(deal(seed, to));
    setGameId((n) => n + 1);
  };

  // Pick up the saved target once it loads, if the match hasn't started.
  useEffect(() => {
    if (!resumed && state.moves === 0 && state.hand === 0 && state.bids.every((b) => b === null) && state.target !== target) {
      setState(deal(state.seed, target));
    }
  }, [target]); // eslint-disable-line react-hooks/exhaustive-deps

  const { round } = state;
  const dealId = `${state.seed}-${state.hand}`;
  const dealt = useDealt(dealId, 13);
  const { shown, sweepTo, busy } = useTrickPause(round);
  const ready = dealt && !busy;
  const bidding = state.phase === "bid" && ready;
  const playing = state.phase === "play" && ready;
  const waitingOn = state.phase === "bid" ? state.bidder : round.turn;
  useComputerTurn(state, (bidding || playing) && waitingOn !== YOU, computerMove, setState);

  // You, then whoever sits left, across and right (chosen in the Characters dialog).
  const table = useTable();
  const cast = [null, ...table];
  const names = [t.you, ...table.map((id) => characterName(ui, characterById(id)))];
  const partner = names[partnerOf(YOU)];
  const yourTurn = playing && round.turn === YOU;
  const yourBid = bidding && state.bidder === YOU;
  const playable = yourTurn ? new Set(legal(state).map((c) => c.id)) : null;

  const onCard = (card: Card) => {
    const next = play(state, card);
    if (next) setState(next);
  };

  const last = round.last;
  const result = state.history[state.history.length - 1];
  const matchOver = won ? t.usWin(partner) : t.themWin(names[1], names[3]);

  const message = !dealt
    ? t.dealing
    : busy && last
      ? last.winner === YOU ? t.youTake("") : t.takes(names[last.winner], "")
      : state.phase === "done"
        ? over ? matchOver : t.endOfHand(state.hand + 1)
        : state.phase === "bid"
          ? yourBid ? t.bidAsk : t.bidding(names[state.bidder])
          : yourTurn
            ? round.trick.length
              ? t.follow
              : !state.broken && round.hands[YOU].some((c) => c.suit === "S")
                ? t.leadNoSpades
                : t.lead
            : t.toPlay(names[round.turn]);

  const partnerBid = state.bids[partnerOf(YOU)];
  const panel = yourBid ? (
    <>
      <p className="tt-panel-title">{t.bidTitle}</p>
      <p className="tt-note-line">
        {partnerBid === null ? t.partnerAfter(partner) : t.partnerBid(partner, bidText(partnerBid))}{" "}
        {t.handLooks(Math.max(1, Math.round(estimate(round.hands[YOU]))))}
      </p>
      <div className="tt-choices tt-bids">
        {BIDS.map((n) => (
          <button key={n} type="button" className="btn" onClick={() => setState(bid(state, n)!)} aria-label={t.bidLabel(bidText(n))} title={n === NIL ? t.nilTitle : undefined}>
            {bidText(n)}
          </button>
        ))}
      </div>
    </>
  ) : state.phase === "done" && !busy ? (
    <ResultPanel
      title={over ? matchOver : t.endOfHand(state.hand + 1)}
      head={t.spadesHead}
      rows={result.map((r, team) => ({
        label: TEAMS[team],
        cells: [r.bid, r.tricks, signed(r.points)],
        mine: team === 0,
      }))}
      notes={result.flatMap((r, team) => [
        ...r.nils.map((n) => (n.made ? t.nilMade(names[n.seat]) : t.nilFailed(names[n.seat]))),
        ...(r.penalties ? [t.bagPenalty(TEAMS[team])] : []),
      ])}
      action={over ? ui.table.dealAgain : t.nextHand}
      onAction={() => (over ? newGame() : setState(nextHand(state)!))}
    />
  ) : null;

  const status = (seat: number) => {
    const b = state.bids[seat];
    if (b === null) return state.phase === "bid" && state.bidder === seat && ready ? t.seatBidding : "";
    return t.seatBid(bidText(b), round.tricks[seat]);
  };

  return (
    <GameTable
      title={ui.games["/spades"].name}
      tabs={
        <VariantTabs
          label={ui.table.gameTo}
          tabs={([250, 500] as Target[]).map((n) => ({
            label: ui.table.pointsTab(n),
            current: n === state.target,
            onClick: () => {
              if (n === state.target) return;
              setTarget(n);
              newGame(randomSeed(), n);
            },
          }))}
        />
      }
      deal={state.seed}
      moves={state.moves}
      seconds={seconds}
      stats={stats}
      won={won}
      onNewGame={() => newGame()}
      onRestart={() => newGame(state.seed, state.target)}
      onUndo={() => {}}
      canUndo={false}
      statsPill={false}
      characters={ui.pickers.partner}
    >
      <TrickTable
        dealId={dealId}
        dealing={!dealt}
        seats={names.map((name, seat) => ({
          name,
          person: cast[seat],
          cards: round.hands[seat],
          status: [seat === state.dealer ? t.dealer : "", status(seat)].filter(Boolean).join(" · "),
          turn: state.phase !== "done" && waitingOn === seat,
        }))}
        trick={shown}
        sweepTo={sweepTo}
        message={message}
        playable={playable}
        onCard={onCard}
        cardLabel={(card) => t.play(cardName(ui, card))}
        panel={panel}
        scoreBar={
          <ScoreBar
            items={TEAMS.map((label, team) => ({ label, value: state.scores[team], mine: team === 0 }))}
            note={t.bagsNote(state.bags[0], state.bags[1], state.target)}
            columns={TEAMS}
            rows={state.history.map((r, k) => ({ label: t.hand(k + 1), cells: r.map((x) => signed(x.points)) }))}
            totals={state.scores}
          />
        }
      />
    </GameTable>
  );
}
