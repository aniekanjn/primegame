import { useCallback, useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { pressDelete, pressDigit, validateValue, type GuessError, type Level } from '../game/logic';
import { DeleteIcon } from './Icons';
import type { Sfx } from '../feedback';

export type InputMsg =
  | null
  | { kind: 'empty' }
  | { kind: 'out_of_range'; typed: string }
  | { kind: 'repeat'; value: number };

interface Props {
  level: Level;
  previous: number[];
  /** Called only with valid guesses. May return an error found by the server. */
  onGuess: (value: number) => void | GuessError | null | Promise<void | GuessError | null>;
  message: ReactNode;
  disabled?: boolean;
  keyboard: boolean;
  fx: (kind: Sfx | 'buzz-tap' | 'buzz-error') => void;
  /** Changes when a new round starts, to clear the input. */
  roundKey: string | number;
}

export function GuessPanel({ level, previous, onGuess, message, disabled, keyboard, fx, roundKey }: Props) {
  const [input, setInput] = useState('');
  const [msg, setMsg] = useState<InputMsg>(null);
  const [shake, setShake] = useState(0);
  const [busy, setBusy] = useState(false);
  const msgId = useId();
  const range = `${level.min} to ${level.max}`;

  useEffect(() => {
    setInput('');
    setMsg(null);
  }, [roundKey]);

  const showError = useCallback(
    (err: GuessError, typed: string) => {
      if (err === 'empty') setMsg({ kind: 'empty' });
      else if (err === 'out_of_range') setMsg({ kind: 'out_of_range', typed });
      else setMsg({ kind: 'repeat', value: parseInt(typed, 10) });
      if (err !== 'repeat') setShake((s) => s + 1);
      fx('error');
      fx('buzz-error');
    },
    [fx],
  );

  const digit = useCallback(
    (d: string) => {
      if (disabled || busy) return;
      setMsg(null);
      setInput((cur) => {
        const next = pressDigit(cur, d, level);
        if (next === cur && cur.length >= level.maxDigits) setShake((s) => s + 1);
        return next;
      });
      fx('tap');
      fx('buzz-tap');
    },
    [disabled, busy, level, fx],
  );

  const del = useCallback(() => {
    if (disabled || busy) return;
    setMsg(null);
    setInput((cur) => pressDelete(cur));
    fx('tap');
    fx('buzz-tap');
  }, [disabled, busy, fx]);

  const inputRef = useRef(input);
  inputRef.current = input;

  const guess = useCallback(async () => {
    if (disabled || busy) return;
    const typed = inputRef.current;
    const err = validateValue(typed, level, previous);
    if (err) {
      showError(err, typed);
      return;
    }
    setBusy(true);
    try {
      const serverErr = await onGuess(parseInt(typed, 10));
      if (serverErr) showError(serverErr, typed);
      else {
        setInput('');
        setMsg(null);
      }
    } finally {
      setBusy(false);
    }
  }, [disabled, busy, level, previous, onGuess, showError]);

  // Physical keyboard: digits, Backspace, Enter. Everything else is ignored.
  useEffect(() => {
    if (!keyboard) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (/^[0-9]$/.test(e.key)) {
        e.preventDefault();
        digit(e.key);
      } else if (e.key === 'Backspace') {
        e.preventDefault();
        del();
      } else if (e.key === 'Enter') {
        const t = e.target as HTMLElement | null;
        if (t && t.tagName === 'BUTTON') return; // let a focused button do its own thing
        e.preventDefault();
        void guess();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [keyboard, digit, del, guess]);

  const isError = msg && msg.kind !== 'repeat';
  const boxClass = `guess-box ${isError ? 'error' : ''} ${shake ? 'a-shake' : ''}`;

  return (
    <>
      <div aria-live="polite">{message}</div>
      <div className="guess-label" id={`${msgId}-l`}>Your guess</div>
      <div
        key={shake}
        className={boxClass}
        role="textbox"
        aria-readonly="true"
        aria-labelledby={`${msgId}-l`}
        aria-invalid={isError ? 'true' : undefined}
        aria-describedby={msg ? msgId : `${msgId}-h`}
        aria-live="polite"
      >
        {input ? (
          <>
            <span className="digits">{input}</span>
            <span className="caret" aria-hidden="true" />
          </>
        ) : (
          <span className="placeholder">Tap a number below</span>
        )}
      </div>
      {msg ? (
        <div id={msgId} role="alert" className={`inline-msg ${msg.kind === 'repeat' ? 'info' : ''}`}>
          <span className="im-icon" aria-hidden="true">{msg.kind === 'repeat' ? 'i' : '!'}</span>
          <div>
            {msg.kind === 'empty' && <div className="im-1">Type a number first.</div>}
            {msg.kind === 'out_of_range' && (
              <>
                <div className="im-1">{msg.typed} is not between {level.min} and {level.max}.</div>
                <div className="im-2">Please pick a number from {range}. This didn’t use a try.</div>
              </>
            )}
            {msg.kind === 'repeat' && (
              <>
                <div className="im-1">You already tried {msg.value}.</div>
                <div className="im-2">Pick a different number.</div>
              </>
            )}
          </div>
        </div>
      ) : (
        <div id={`${msgId}-h`} className="helper">Numbers only, from {range}</div>
      )}

      <div className="keypad">
        {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((k) => (
          <button key={k} type="button" className="key" onClick={() => digit(k)} disabled={disabled}>
            {k}
          </button>
        ))}
        <button type="button" className="key" aria-label="Delete" onClick={del} disabled={disabled}>
          <DeleteIcon />
        </button>
        <button type="button" className="key" onClick={() => digit('0')} disabled={disabled}>
          0
        </button>
        <button type="button" className="key go" onClick={() => void guess()} disabled={disabled || busy}>
          {input ? `Guess ${input}` : 'Guess'}
        </button>
      </div>
    </>
  );
}

export function MascotBubble({ text }: { text: ReactNode }) {
  return (
    <div className="msg-area">
      <img className="game-mascot a-float8" src={`${import.meta.env.BASE_URL}mascot/mascot-happy.webp`} alt="" />
      <div className="bubble">{text}</div>
    </div>
  );
}

export function FeedbackCard({ result, value, k }: { result: 'low' | 'high'; value: number; k: number | string }) {
  const up = result === 'low';
  return (
    <div className="msg-area">
      <div className="feedback" key={k}>
        <span className={`arrow ${up ? 'a-up' : 'a-down'}`} aria-hidden="true">
          {up ? <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M12 19V5" /><path d="m5 12 7-7 7 7" /></svg>
            : <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14" /><path d="m19 12-7 7-7-7" /></svg>}
        </span>
        <div>
          <div className="f-title">{up ? 'Go higher!' : 'Go lower!'}</div>
          <div className="f-sub">
            {up ? `My number is bigger than ${value}.` : `My number is smaller than ${value}.`}
          </div>
        </div>
      </div>
    </div>
  );
}
