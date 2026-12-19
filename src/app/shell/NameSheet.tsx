import { useState, type FormEvent } from 'react';
import { validateName } from '../validate';
import { Sheet } from './Overlay';
import { CloseIcon } from './Icons';
import { ErrorLine, mascot } from './ui';

/**
 * First open: can't be closed until a name is saved (no onClose).
 * Edit mode (from Settings): current name filled in, a close ×, and SAVE.
 */
export function NameSheet({ initial = '', onClose, onSave }: { initial?: string; onClose?: () => void; onSave: (n: string) => void }) {
  const [value, setValue] = useState(initial);
  const [err, setErr] = useState<null | 'empty' | 'invalid'>(null);
  const editing = Boolean(onClose);
  const submit = (e?: FormEvent) => {
    e?.preventDefault();
    const r = validateName(value);
    if (!r.ok) {
      setErr(r.error);
      return;
    }
    onSave(r.name);
  };
  return (
    <Sheet title="" onClose={onClose} showHandle={editing} header="none" labelId="name-title">
      {editing && (
        <div className="name-close">
          <button type="button" className="round-btn flat" aria-label="Close" onClick={onClose}>
            <CloseIcon />
          </button>
        </div>
      )}
      <form onSubmit={submit} noValidate>
        <div className="name-avatar" aria-hidden="true">
          <img className="a-float8" src={mascot()} alt="" />
        </div>
        <h2 id="name-title" className="name-title">Welcome! What’s your name?</h2>
        <p className="sheet-sub center" style={{ marginTop: 10 }}>We’ll show it on your scores in every game.</p>
        <label htmlFor="player-name" className="field-label">Your name</label>
        <input
          id="player-name"
          className="text-field"
          type="text"
          autoComplete="given-name"
          maxLength={20}
          placeholder="Type your name"
          value={value}
          data-autofocus
          aria-invalid={err ? 'true' : undefined}
          aria-describedby={err ? 'name-err' : undefined}
          onChange={(e) => {
            setValue(e.target.value);
            setErr(null);
          }}
        />
        {err && <ErrorLine id="name-err">{err === 'empty' ? 'Please type your name' : 'Use letters only, up to 20'}</ErrorLine>}
        <button type="submit" className="btn btn-primary" style={{ marginTop: 18 }}>
          {editing ? 'SAVE' : 'LET’S PLAY'}
        </button>
        <p className="small-note">No email or password needed. Change your name any time in Settings.</p>
      </form>
    </Sheet>
  );
}
