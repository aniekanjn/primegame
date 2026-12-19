import { useMemo } from 'react';
import { triesLeft, triesWord, type Round } from '../game/logic';
import { FeedbackCard, GuessPanel, MascotBubble } from '../components/GuessPanel';
import { CloseIcon } from '../components/Icons';
import type { Sfx } from '../feedback';

interface GameProps {
  round: Round;
  name: string | null;
  onGuess: (value: number) => void;
  onQuit: () => void;
  keyboard: boolean;
  fx: (k: Sfx | 'buzz-tap' | 'buzz-error') => void;
  roundId: number;
}

export function Game({ round, name, onGuess, onQuit, keyboard, fx, roundId }: GameProps) {
  const { level } = round;
  const left = triesLeft(round);
  const last = round.guesses[round.guesses.length - 1];
  const previous = useMemo(() => round.guesses.map((g) => g.value), [round.guesses]);
  const message =
    last && last.result !== 'correct' ? (
      <FeedbackCard result={last.result} value={last.value} k={round.guesses.length} />
    ) : (
      <MascotBubble
        text={
          <>
            {name ? `${name}, I` : 'I'}’m thinking of a number from {level.min} to {level.max}. What’s your guess?
          </>
        }
      />
    );

  return (
    <div className="screen fixed">
      <div className="topbar">
        <button type="button" className="round-btn" aria-label="Quit game" onClick={onQuit}>
          <CloseIcon size={20} />
        </button>
        <div className="label">
          {level.name.toUpperCase()} · {level.min} TO {level.max}
        </div>
        <div className="tries" aria-live="polite">{left === 1 ? '1 try left' : `${left} tries left`}</div>
      </div>
      <GuessPanel level={level} previous={previous} onGuess={onGuess} message={message} keyboard={keyboard} fx={fx} roundKey={roundId} />
    </div>
  );
}

const CONFETTI = [
  { left: '12%', c: '#0F766E', d: 0 }, { left: '24%', c: '#000', d: 0.15 }, { left: '38%', c: '#0F766E', d: 0.3 },
  { left: '55%', c: '#000', d: 0.05 }, { left: '68%', c: '#0F766E', d: 0.22 }, { left: '80%', c: '#000', d: 0.35 },
  { left: '90%', c: '#0F766E', d: 0.1 }, { left: '5%', c: '#000', d: 0.4 },
];

export function Confetti() {
  return (
    <>
      {CONFETTI.map((p, i) => (
        <span key={i} className="confetti" aria-hidden="true" style={{ left: p.left, background: p.c, animationDelay: `${p.d}s` }} />
      ))}
    </>
  );
}

interface EndProps {
  round: Round;
  name: string | null;
  onAgain: () => void;
  onChangeLevel: () => void;
}

export function Win({ round, name, onAgain, onChangeLevel }: EndProps) {
  const n = round.guesses.length;
  return (
    <div className="screen">
      <div className="banner">
        <Confetti />
        <img className="a-jump" src={`${import.meta.env.BASE_URL}mascot/mascot-win.webp`} alt="" />
      </div>
      <h1 className="result-title">{name ? `You got it, ${name}!` : 'You got it!'}</h1>
      <p className="result-text">
        My secret number was <span className="big-num">{round.secret}</span>. You found it in {triesWord(n)}.
      </p>
      <div className="result-actions">
        <button type="button" className="btn btn-primary" onClick={onAgain}>PLAY AGAIN</button>
        <button type="button" className="btn btn-white" onClick={onChangeLevel}>
          {round.level.id === 'hard' ? 'Change level' : 'Try a harder level'}
        </button>
      </div>
    </div>
  );
}

export function Lose({ round, onAgain, onChangeLevel }: EndProps) {
  return (
    <div className="screen">
      <div className="lose-hero" aria-hidden="true">
        <div className="circle" />
        <img className="a-sway" src={`${import.meta.env.BASE_URL}mascot/mascot-sad.webp`} alt="" />
      </div>
      <h1 className="result-title">So close!</h1>
      <p className="result-text">You used all {round.level.tries} tries this round.</p>
      <div className="secret-card">
        <span>My secret number was</span>
        <b>{round.secret}</b>
      </div>
      <div className="chips-label">Your guesses</div>
      <ul className="chips" style={{ listStyle: 'none', padding: 0, marginBottom: 0 }}>
        {round.guesses.map((g, i) => (
          <li key={i} className="chip">
            <b>{g.value}</b>
            {g.result === 'low' ? 'too low' : g.result === 'high' ? 'too high' : 'correct'}
          </li>
        ))}
      </ul>
      <div className="result-actions">
        <button type="button" className="btn btn-primary" onClick={onAgain}>TRY AGAIN</button>
        <button type="button" className="btn btn-white" onClick={onChangeLevel}>Change level</button>
      </div>
    </div>
  );
}
