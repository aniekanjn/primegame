// A local match: against the computer or a friend on the same phone.

import { useEffect, useState } from 'react';
import { chooseMove } from './ai';
import { LEVEL_NAMES } from './logic';
import { canUndo, isYourTurn, move, nextRound, restart, turnOf, undo, undoAllowed, type Match } from './match';
import { GameView, type Banner, type ResultInfo } from './GameView';
import { Dialog } from '../../app/shell/Overlay';
import type { Fx } from '../../app/shell/feedback';
import { recordResult } from '../../app/store/store';
import { GAME_ID } from './settings';

const boxes = (line: number[]) => {
  const n = line.map((i) => i + 1);
  return `${n.slice(0, -1).join(', ')} and ${n[n.length - 1]}`;
};

interface Props {
  initial: Match;
  fx: Fx;
  onQuit: () => void;
  onChangeWho: () => void;
}

export function LocalGame({ initial, fx, onQuit, onChangeWho }: Props) {
  const [m, setM] = useState<Match>(initial);
  const [announce, setAnnounce] = useState('');
  const [ask, setAsk] = useState<null | 'quit' | 'restart'>(null);

  const vsComputer = m.mode === 'computer';
  const thinking = vsComputer && !m.result && turnOf(m) === m.them.mark;

  /** Applies a move and everything that follows from it (sound, scores, announcement). */
  const apply = (cur: Match, i: number) => {
    const mark = turnOf(cur);
    const next = move(cur, i);
    if (next === cur) return;
    setM(next);
    fx('tap');
    fx('buzz-tap');
    const r = next.result;
    if (r) {
      if (vsComputer) recordResult(GAME_ID, r.kind);
      if (r.kind === 'draw') {
        fx('tap');
        setAnnounce('It’s a draw! Nobody got three in a row.');
      } else {
        const winnerName = r.kind === 'win' ? next.you.name : next.them.name;
        fx(vsComputer && r.kind === 'lose' ? 'lose' : 'win');
        const head = vsComputer ? (r.kind === 'win' ? 'You win!' : 'Computer wins.') : `${winnerName} wins!`;
        setAnnounce(`${head} Three in a row: boxes ${boxes(r.line ?? [])}.`);
      }
      return;
    }
    const who = vsComputer ? (mark === cur.you.mark ? 'You' : 'Computer') : mark === cur.you.mark ? cur.you.name : cur.them.name;
    const nextLine = vsComputer
      ? mark === cur.you.mark ? 'Computer is thinking.' : 'Your turn.'
      : `${mark === cur.you.mark ? cur.them.name : cur.you.name}’s turn.`;
    setAnnounce(`${who} placed ${mark} in box ${i + 1}. ${nextLine}`);
  };

  // The computer plays after a short, natural pause.
  useEffect(() => {
    if (!thinking) return;
    const t = window.setTimeout(() => apply(m, chooseMove(m.board, m.them.mark, m.level)), 600 + Math.random() * 300);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [m, thinking]);

  const canTap = !m.result && (vsComputer ? isYourTurn(m) : true);

  let banner: Banner | null = null;
  if (thinking) banner = { kind: 'thinking', text: 'Computer is thinking' };
  else if (!m.result) {
    const t = turnOf(m);
    banner = vsComputer
      ? { kind: 'turn', mark: t, text: 'Your turn! Tap an empty box.' }
      : { kind: 'turn', mark: t, text: `${t === m.you.mark ? m.you.name : m.them.name}’s turn (${t})` };
  }

  let result: ResultInfo | null = null;
  if (m.result) {
    const r = m.result;
    if (r.kind === 'draw') result = { title: 'It’s a draw!', sub: 'Nobody got three in a row.', mood: 'happy' };
    else if (!vsComputer)
      result = {
        title: `${r.kind === 'win' ? m.you.name : m.them.name} wins!`,
        sub: 'Three in a row. Nice one!',
        mood: 'win',
        line: r.line,
        by: r.kind === 'win' ? 'you' : 'them',
      };
    else if (r.kind === 'win') result = { title: 'You win!', sub: 'Three in a row. Nice one!', mood: 'win', line: r.line, by: 'you' };
    else result = { title: 'Computer wins', sub: 'So close! Try to block next time.', mood: 'sad', line: r.line, by: 'them' };
  }

  const active = m.result ? null : turnOf(m) === m.you.mark ? 'you' : 'them';
  const label = vsComputer ? `VS COMPUTER · ${LEVEL_NAMES[m.level].toUpperCase()}` : 'FRIEND · SAME PHONE';
  const played = m.history.length > 0 || m.round > 1;

  const actions = m.result ? (
    <>
      <button
        type="button"
        className="btn btn-primary"
        onClick={() => {
          setM(nextRound(m));
          setAnnounce(`Round ${m.round + 1}.`);
        }}
      >
        NEXT ROUND
      </button>
      <button type="button" className="btn btn-white" onClick={onChangeWho}>
        Change who you play
      </button>
    </>
  ) : (
    <div className="btn-row xo-two">
      <button type="button" className="btn btn-white" onClick={() => (m.history.length ? setAsk('restart') : undefined)} aria-disabled={m.history.length === 0 ? 'true' : undefined}>
        <RestartIcon />
        Restart
      </button>
      {undoAllowed(m) && (
        <button
          type="button"
          className="btn btn-outline"
          disabled={!canUndo(m) || thinking}
          onClick={() => {
            setM(undo(m));
            setAnnounce(vsComputer ? 'Took back your last move.' : 'Took back the last move.');
          }}
        >
          <UndoIcon />
          Undo
        </button>
      )}
    </div>
  );

  return (
    <>
      <GameView
        label={label}
        round={m.round}
        you={{ name: m.you.name, mark: m.you.mark, score: m.score.you }}
        them={{ name: m.them.name, mark: m.them.mark, score: m.score.them }}
        draws={m.score.draws}
        active={active}
        board={m.board}
        canTap={canTap && ask === null}
        onTap={(i) => apply(m, i)}
        banner={banner}
        result={result}
        announce={announce}
        onQuit={() => (played ? setAsk('quit') : onQuit())}
        actions={actions}
      />
      {ask === 'quit' && (
        <Dialog
          title="Leave this game?"
          text="Your score for this match won’t be kept."
          confirm="Leave"
          cancel="Keep playing"
          onConfirm={onQuit}
          onCancel={() => setAsk(null)}
        />
      )}
      {ask === 'restart' && (
        <Dialog
          title="Restart this round?"
          text="The board is cleared. The score stays the same."
          confirm="Restart"
          cancel="Keep playing"
          onConfirm={() => {
            setM(restart(m));
            setAsk(null);
            setAnnounce('Round restarted.');
          }}
          onCancel={() => setAsk(null)}
        />
      )}
    </>
  );
}

const RestartIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
    <path d="M3 3v5h5" />
  </svg>
);
const UndoIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M9 14 4 9l5-5" />
    <path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11" />
  </svg>
);
