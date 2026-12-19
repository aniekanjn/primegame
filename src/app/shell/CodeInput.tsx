import { useEffect, useId, useRef } from 'react';
import { applyCodeInput } from '../validate';

interface Props {
  value: string[];
  onChange: (boxes: string[]) => void;
  error?: boolean;
  describedBy?: string;
  autoFocus?: boolean;
  onEnter?: () => void;
}

/** 4 boxes for a room code. Uppercase A–Z and 2–9 only; pasting a whole code fills all four. */
export function CodeInput({ value, onChange, error, describedBy, autoFocus, onEnter }: Props) {
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  const labelId = useId();

  useEffect(() => {
    if (autoFocus) refs.current[value.findIndex((c) => !c) === -1 ? 3 : value.findIndex((c) => !c)]?.focus({ preventScroll: true });
    // only on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const focus = (i: number) => {
    const el = refs.current[Math.max(0, Math.min(3, i))];
    el?.focus();
    el?.select();
  };

  const put = (i: number, raw: string) => {
    const r = applyCodeInput(value, i, raw);
    onChange(r.boxes);
    focus(r.focus);
  };

  return (
    <div role="group" aria-labelledby={labelId} className="code-boxes">
      <span id={labelId} className="sr-only">Room code</span>
      {[0, 1, 2, 3].map((i) => (
        <input
          key={i}
          ref={(el) => {
            refs.current[i] = el;
          }}
          className={`code-box ${error ? 'err' : ''}`}
          type="text"
          inputMode="text"
          autoCapitalize="characters"
          autoComplete={i === 0 ? 'one-time-code' : 'off'}
          autoCorrect="off"
          spellCheck={false}
          aria-label={`Letter ${i + 1} of 4`}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={describedBy}
          value={value[i] ?? ''}
          onFocus={(e) => e.currentTarget.select()}
          onChange={(e) => {
            const old = value[i] ?? '';
            let raw = e.target.value;
            if (old && raw.length > 1 && raw.startsWith(old)) raw = raw.slice(old.length);
            else if (old && raw.length > 1 && raw.endsWith(old)) raw = raw.slice(0, -old.length);
            if (raw === '') {
              const next = [...value];
              next[i] = '';
              onChange(next);
              return;
            }
            put(i, raw);
          }}
          onPaste={(e) => {
            e.preventDefault();
            put(i, e.clipboardData.getData('text'));
          }}
          onKeyDown={(e) => {
            if (e.key === 'Backspace' && !value[i] && i > 0) {
              e.preventDefault();
              const next = [...value];
              next[i - 1] = '';
              onChange(next);
              focus(i - 1);
            } else if (e.key === 'ArrowLeft' && i > 0) {
              e.preventDefault();
              focus(i - 1);
            } else if (e.key === 'ArrowRight' && i < 3) {
              e.preventDefault();
              focus(i + 1);
            } else if (e.key === 'Enter') {
              e.preventDefault();
              onEnter?.();
            }
          }}
        />
      ))}
    </div>
  );
}
