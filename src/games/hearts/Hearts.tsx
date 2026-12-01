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
import TrickTable, { ResultPanel, ScoreBar, useComputerTurn, useDealt, useTrickPause } from "../tricks/TrickTable";
import { PASS_COUNT, YOU, computerMove, deal, isOver, isWon, legal, nextHand, pass, passFrom, passTo, passWay, play, points } from "./logic";
import type { Target } from "./logic";

/** Hearts against three computer players. No undo: taking back a card would let you see how the others answer it. */
export default function Hearts() {
  const ui = useUi();
  const t = ui.tricks;
  const [target, setTarget] = usePref<Target>("hearts.target", 100);
  const [state, setState, resumed] = useKeptGame("hearts", () => deal(initialSeed(randomSeed), 100));
  const [gameId, setGameId] = useState(0);
  const [picked, setPicked] = useState<string[]>([]);
  const over = isOver(state);
  const won = isWon(state);
  const { stats, seconds } = useSession(`hearts.${state.target}`, gameId, state.moves, won, () => {}, { over, resumed, game: "hearts" });

  const newGame = (seed = randomSeed(), to = target) => {
    setState(deal(seed, to));
    setGameId((n) => n + 1);
    setPicked([]);
  };

  // Pick up the saved target once it loads, if the match hasn't started.
  useEffect(() => {
    if (!resumed && state.moves === 0 && state.hand === 0 && state.target !== target) setState(deal(state.seed, target));
  }, [target]); // eslint-disable-line react-hooks/exhaustive-deps

  const { round } = state;
  const dealId = `${state.seed}-${state.hand}`;
  const dealt = useDealt(dealId, 13);
  const { shown, sweepTo, busy } = useTrickPause(round);
  const playing = state.phase === "play" && dealt && !busy;
  useComputerTurn(state, playing && round.turn !== YOU, computerMove, setState);

  // You, then whoever sits left, across and right (chosen in the Characters dialog).
  const table = useTable();
  const cast = [null, ...table];
  const names = [t.you, ...table.map((id) => characterName(ui, characterById(id)))];
  const way = passWay(state.hand);
  const passing = state.phase === "pass" && dealt;
  const yourTurn = playing && round.turn === YOU;
  const playable = yourTurn
    ? new Set(legal(state).map((c) => c.id))
    : passing
      ? new Set(round.hands[YOU].map((c) => c.id))
      : null;

  const onCard = (card: Card) => {
    if (passing) {
      setPicked((now) => (now.includes(card.id) ? now.filter((id) => id !== card.id) : [...now, card.id].slice(-PASS_COUNT)));
      return;
    }
    const next = play(state, card);
    if (next) setState(next);
  };

  const sendPass = () => {
    const next = pass(state, round.hands[YOU].filter((c) => picked.includes(c.id)));
    if (next) {
      setState(next);
      setPicked([]);
    }
  };

  const last = round.last;
  const lastPoints = last ? points(last.plays.map((p) => p.card)) : 0;
  const winner = state.scores.indexOf(Math.min(...state.scores));
  const result = state.history[state.history.length - 1];
  const withPoints = lastPoints ? t.withPoints(lastPoints) : "";
  const matchOver = won ? t.youWinMatch : t.winsMatch(names[winner]);

  const message = !dealt
    ? t.dealing
    : state.phase === "pass"
      ? t.passAsk(t.ways[way], names[passTo(YOU, way)])
      : busy && last
        ? last.winner === YOU ? t.youTake(withPoints) : t.takes(names[last.winner], withPoints)
        : state.phase === "done"
          ? over ? matchOver : t.endOfHand(state.hand + 1)
          : yourTurn
            ? state.received.length
              ? t.passedYou(names[passFrom(YOU, way)])
              : round.played.length === 0
                ? t.have2c
                : round.trick.length
                  ? t.follow
                  : !state.broken && round.hands[YOU].some((c) => c.suit === "H")
                    ? t.leadNoHearts
                    : t.lead
            : round.played.length === 0 && way === "hold" && round.trick.length === 0
              ? t.noPassing
              : t.toPlay(names[round.turn]);

  const panel = passing ? (
    <>
      <p className="tt-panel-title">{t.picked(picked.length, PASS_COUNT)}</p>
      <button type="button" className="btn tt-go" disabled={picked.length !== PASS_COUNT} onClick={sendPass}>
        {t.passTo(names[passTo(YOU, way)])}
      </button>
    </>
  ) : state.phase === "done" && !busy ? (
    <ResultPanel
      title={over ? matchOver : t.endOfHand(state.hand + 1)}
      head={t.heartsHead}
      rows={names.map((name, seat) => ({ label: name, cells: [result.points[seat], state.scores[seat]], mine: seat === YOU }))}
      notes={[
        ...(result.moon === null ? [] : [result.moon === YOU ? t.youMoon : t.moon(names[result.moon])]),
        ...(over ? [] : [t.matchEnds(state.target)]),
      ]}
      action={over ? ui.table.dealAgain : t.nextHand}
      onAction={() => (over ? newGame() : setState(nextHand(state)!))}
    />
  ) : null;

  return (
    <GameTable
      title={ui.games["/hearts"].name}
      tabs={
        <VariantTabs
          label={ui.table.gameTo}
          tabs={([50, 100] as Target[]).map((n) => ({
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
      characters
    >
      <TrickTable
        dealId={dealId}
        dealing={!dealt}
        seats={names.map((name, seat) => ({
          name,
          person: cast[seat],
          cards: round.hands[seat],
          status: t.pts(points(round.taken[seat])),
          turn: state.phase === "play" && round.turn === seat,
        }))}
        trick={shown}
        sweepTo={sweepTo}
        message={message}
        playable={playable}
        picked={passing ? new Set(picked) : undefined}
        fresh={new Set(state.received)}
        onCard={onCard}
        cardLabel={(card) => (passing ? t.pickToPass(cardName(ui, card)) : t.play(cardName(ui, card)))}
        panel={panel}
        scoreBar={
          <ScoreBar
            items={names.map((name, seat) => ({ label: name, value: state.scores[seat], mine: seat === YOU }))}
            note={t.gameToNote(state.target)}
            columns={names}
            rows={state.history.map((r, k) => ({ label: t.hand(k + 1), cells: r.points.map(String) }))}
            totals={state.scores}
          />
        }
      />
    </GameTable>
  );
}
