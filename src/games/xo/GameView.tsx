// The XO game screen, shared by computer, same-phone and online play.
// It only draws; the caller decides what a tap does.

import { useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import type { Board, Mark as MarkT } from './logic';
import { Mark } from './Marks';
import { mascot, type MascotMood } from '../../app/shell/ui';

export const Dots = () => (
  <span aria-hidden="true">
    <span className="p-dot">.</span>
    <span className="p-dot">.</span>
    <span className="p-dot">.</span>
  </span>
);

export interface Side {
  name: string;
  mark: MarkT;
  score: number;
}

export type Banner =
  | { kind: 'turn'; mark: MarkT; text: string }
  | { kind: 'thinking'; text: string }
  | { kind: 'waiting'; text: string };

export interface ResultInfo {
  title: string;
  sub: string;
  mood: MascotMood;
  line?: number[];
  /** Whose line it is: yours is teal, theirs is black. */
  by?: 'you' | 'them';
}

interface Props {
  label: string;
  round: number;
  you: Side;
  them: Side;
  draws: number;
  /** Whose turn it is, for the scoreboard outline (null when the round is over). */
  active: 'you' | 'them' | null;
  board: Board;
  canTap: boolean;
  onTap: (i: number) => void;
  banner: Banner | null;
  result: ResultInfo | null;
  announce: string;
  onQuit: () => void;
  actions: ReactNode;
  top?: ReactNode;
}

export function GameView(p: Props) {
  const [focusIdx, setFocusIdx] = useState(4);
  const cellRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: KeyboardEvent, i: number) => {
    const r = Math.floor(i / 3);
    const c = i % 3;
    let j = -1;
    if (e.key === 'ArrowRight') j = r * 3 + ((c + 1) % 3);
    else if (e.key === 'ArrowLeft') j = r * 3 + ((c + 2) % 3);
    else if (e.key === 'ArrowDown') j = ((r + 1) % 3) * 3 + c;
    else if (e.key === 'ArrowUp') j = ((r + 2) % 3) * 3 + c;
    else if (e.key === 'Home') j = r * 3;
    else if (e.key === 'End') j = r * 3 + 2;
    if (j < 0) return;
    e.preventDefault();
    setFocusIdx(j);
    cellRefs.current[j]?.focus();
  };

  const line = p.result?.line ?? [];
  const hitColor = p.result?.by === 'them' ? 'them' : 'you';

  return (
    <div className="screen fixed xo">
      {p.top}
      <div className="topbar">
        <button type="button" className="round-btn" aria-label="Quit game" onClick={p.onQuit}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
        </button>
        <div className="label xo-label">{p.label}</div>
        <div className="tries">Round {p.round}</div>
      </div>

      <div className="xo-scores">
        <ScoreCard side={p.you} on={p.active === 'you'} />
        <div className="xo-score">
          <span className="xs-name">Draws</span>
          <span className="xs-num">{p.draws}</span>
        </div>
        <ScoreCard side={p.them} on={p.active === 'them'} />
      </div>

      {p.banner && !p.result && <TurnBanner b={p.banner} />}

      <div role="grid" aria-label="Game board" className="xo-board">
        {[0, 1, 2].map((r) => (
          <div role="row" key={r} className="xo-row">
            {[0, 1, 2].map((c) => {
              const i = r * 3 + c;
              const m = p.board[i];
              const hit = line.indexOf(i);
              const label = `Box ${i + 1}, ${m ?? 'empty'}${hit >= 0 ? ', part of the winning line' : ''}`;
              return (
                <div role="gridcell" key={i} className="xo-gc">
                  <button
                    type="button"
                    ref={(el) => {
                      cellRefs.current[i] = el;
                    }}
                    className={`xo-cell ${hit >= 0 ? `hit ${hitColor}` : ''} ${p.canTap && !m ? 'open' : ''}`}
                    style={hit >= 0 ? { animationDelay: `${hit * 80}ms` } : undefined}
                    aria-label={label}
                    aria-disabled={!p.canTap || m !== null ? 'true' : undefined}
                    tabIndex={i === focusIdx ? 0 : -1}
                    onFocus={() => setFocusIdx(i)}
                    onKeyDown={(e) => onKey(e, i)}
                    onClick={() => {
                      if (p.canTap && m === null) p.onTap(i);
                    }}
                  >
                    {m && (
                      <span className="xo-mark" key={m}>
                        <Mark mark={m} size={56} stroke={3.86} color={hit >= 0 ? '#FFFFFF' : undefined} />
                      </span>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        ))}
      </div>

      {p.result && (
        <div className="xo-result" role="status">
          <img className="a-jump" src={mascot(p.result.mood)} alt="" />
          <span>
            <span className="xr-title">{p.result.title}</span>
            <span className="xr-sub">{p.result.sub}</span>
          </span>
        </div>
      )}

      <div className="sr-only" aria-live="polite">{p.announce}</div>

      <div className="xo-actions">{p.actions}</div>
    </div>
  );
}

function ScoreCard({ side, on }: { side: Side; on: boolean }) {
  return (
    <div className={`xo-score ${on ? 'on' : ''}`}>
      <span className="xs-name">
        <Mark mark={side.mark} size={16} stroke={6} />
        <span className="xs-text">{side.name}</span>
      </span>
      <span className="xs-num">{side.score}</span>
    </div>
  );
}

function TurnBanner({ b }: { b: Banner }) {
  if (b.kind === 'turn') {
    return (
      <div className="xo-banner" role="status" key={`t-${b.text}`}>
        <span className="xb-tile" aria-hidden="true"><Mark mark={b.mark} size={24} /></span>
        <span className="xb-text">{b.text}</span>
      </div>
    );
  }
  return (
    <div className="xo-banner soft" role="status" key={b.kind}>
      <img className="a-float" src={mascot()} alt="" />
      <span className="xb-text">{b.text}<Dots /></span>
    </div>
  );
}
