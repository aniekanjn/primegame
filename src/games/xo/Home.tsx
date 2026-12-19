import { useState, type FormEvent } from 'react';
import { LEVELS, LEVEL_NAMES, type Level, type Mark as MarkT } from './logic';
import type { LocalMode } from './match';
import { Mark, OMark, XMark } from './Marks';
import { Sheet } from '../../app/shell/Overlay';
import { BackIcon, ChevronIcon, FriendsIcon, GearIcon } from '../../app/shell/Icons';
import { ErrorLine, HUB_NAME, mascot } from '../../app/shell/ui';
import { validateName } from '../../app/validate';

export type HomeSheet = 'none' | 'mode' | 'side' | 'friendName' | 'howto';

interface Props {
  sheet: HomeSheet;
  setSheet: (s: HomeSheet) => void;
  onBack: () => void;
  openSettings: () => void;
  /** What the Pick your side sheet is for. */
  pending: { mode: LocalMode; level: Level };
  pickComputer: (level: Level) => void;
  pickSamePhone: () => void;
  pickSide: (mark: MarkT) => void;
  friendName: string;
  setFriendName: (name: string) => void;
  online: () => void;
  onlineBusy: boolean;
  onlineError: string | null;
}

export function Home(p: Props) {
  const close = () => p.setSheet('none');
  return (
    <div className="screen xo">
      <div className="topbar">
        <button type="button" className="round-btn" aria-label={`Back to ${HUB_NAME}`} onClick={p.onBack}>
          <BackIcon />
        </button>
        <span className="xo-logo">
          <span className="xo-logo-tile" aria-hidden="true"><XMark size={18} color="#FFFFFF" stroke={5.33} /></span>XO
        </span>
        <button type="button" className="round-btn" aria-label="XO settings" onClick={p.openSettings}>
          <GearIcon />
        </button>
      </div>

      <div className="xo-hero" aria-hidden="true">
        <div className="circle" />
        <img className="mascot a-float" src={mascot()} alt="" />
        <div className="shadow" />
        <span className="xt t1 a-drift"><XMark size={34} stroke={3.53} /></span>
        <span className="xt t2 a-drift"><OMark size={38} color="#FFFFFF" stroke={3.79} /></span>
        <span className="xt t3 a-drift"><OMark size={30} stroke={4} /></span>
        <span className="xt t4 a-drift"><XMark size={28} color="#FFFFFF" stroke={3.43} /></span>
      </div>

      <h1 className="xo-title">
        Three in a row
        <br />
        <em>wins!</em>
      </h1>
      <p className="xo-sub">Play X and O against the computer or a friend.</p>

      <div className="xo-home-actions">
        {p.onlineError && <ErrorLine>{p.onlineError}</ErrorLine>}
        <button type="button" className="btn btn-primary a-pulse" onClick={() => p.setSheet('mode')}>
          PLAY
        </button>
        <div className="btn-row">
          <button type="button" className="btn btn-outline" onClick={p.online} disabled={p.onlineBusy}>
            <FriendsIcon />
            {p.onlineBusy ? 'Making a room…' : 'Online friend'}
          </button>
          <button type="button" className="btn btn-white" onClick={() => p.setSheet('howto')}>
            How to play
          </button>
        </div>
      </div>

      {p.sheet === 'mode' && (
        <Sheet title="Who do you want to play?" onClose={close}>
          <div className="choices">
            <div className="xo-cpu">
              <div className="xc-head">
                <img src={mascot()} alt="" />
                <span>
                  <span className="c-title">The computer</span>
                  <span className="c-sub" id="xo-levels-hint">Tap a level to start</span>
                </span>
              </div>
              <div className="xc-levels" role="group" aria-label="Computer level" aria-describedby="xo-levels-hint">
                {LEVELS.map((l) => (
                  <button key={l} type="button" onClick={() => p.pickComputer(l)} aria-label={`Play the computer on ${LEVEL_NAMES[l]}`}>
                    {LEVEL_NAMES[l]}
                  </button>
                ))}
              </div>
            </div>
            <button type="button" className="choice" onClick={p.pickSamePhone}>
              <span className="c-icon" aria-hidden="true"><PhoneIcon /></span>
              <span className="grow">
                <span className="c-title">Friend on this phone</span>
                <span className="c-sub">Take turns passing the phone</span>
              </span>
              <ChevronIcon />
            </button>
            <button type="button" className="choice" onClick={p.online} disabled={p.onlineBusy}>
              <span className="c-icon" aria-hidden="true"><GlobeIcon /></span>
              <span className="grow">
                <span className="c-title">{p.onlineBusy ? 'Making a room…' : 'Friend online'}</span>
                <span className="c-sub">Share a room code</span>
              </span>
              <ChevronIcon />
            </button>
          </div>
          {p.onlineError && <ErrorLine>{p.onlineError}</ErrorLine>}
        </Sheet>
      )}

      {p.sheet === 'side' && (
        <Sheet title="Pick your side" onClose={close}>
          <p className="sheet-sub">X always goes first. Tap one to start.</p>
          <div className="xo-sides">
            <button type="button" className="xo-side x" onClick={() => p.pickSide('X')}>
              <XMark size={64} stroke={3.5} />
              <span className="xs-big">Play as X</span>
              <span className="xs-small">You go first</span>
            </button>
            <button type="button" className="xo-side o" onClick={() => p.pickSide('O')}>
              <OMark size={64} stroke={3.5} />
              <span className="xs-big">Play as O</span>
              <span className="xs-small">{p.pending.mode === 'computer' ? 'Computer goes first' : 'Friend goes first'}</span>
            </button>
          </div>
          <p className="note">
            {p.pending.mode === 'computer' ? (
              <>Playing the computer on <strong>{LEVEL_NAMES[p.pending.level]}</strong>. Your score is kept until you leave.</>
            ) : (
              <>Pass the phone after each move. Your score is kept until you leave.</>
            )}
          </p>
        </Sheet>
      )}

      {p.sheet === 'friendName' && <FriendNameSheet initial={p.friendName} onClose={close} onSave={p.setFriendName} />}

      {p.sheet === 'howto' && <HowToSheet onClose={close} />}
    </div>
  );
}

function FriendNameSheet({ initial, onClose, onSave }: { initial: string; onClose: () => void; onSave: (n: string) => void }) {
  const [value, setValue] = useState(initial === 'Friend' ? '' : initial);
  const [err, setErr] = useState(false);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (value.trim() === '') {
      onSave('Friend');
      return;
    }
    const r = validateName(value);
    if (!r.ok) {
      setErr(true);
      return;
    }
    onSave(r.name);
  };
  return (
    <Sheet title="Who are you playing?" onClose={onClose}>
      <form onSubmit={submit} noValidate>
        <p className="sheet-sub">Type your friend’s name for the scoreboard. You can skip this.</p>
        <label htmlFor="xo-friend" className="field-label">Friend’s name</label>
        <input
          id="xo-friend"
          className="text-field"
          type="text"
          autoComplete="off"
          maxLength={20}
          placeholder="Friend"
          value={value}
          data-autofocus
          aria-invalid={err ? 'true' : undefined}
          aria-describedby={err ? 'xo-friend-err' : undefined}
          onChange={(e) => {
            setValue(e.target.value);
            setErr(false);
          }}
        />
        {err && <ErrorLine id="xo-friend-err">Use letters only, up to 20</ErrorLine>}
        <button type="submit" className="btn btn-primary" style={{ marginTop: 18 }}>
          START
        </button>
      </form>
    </Sheet>
  );
}

export function HowToSheet({ onClose }: { onClose: () => void }) {
  return (
    <Sheet title="How to play" onClose={onClose}>
      <ol className="steps">
        <li>
          <span className="step-icon" aria-hidden="true">
            <span style={{ display: 'flex', gap: 2 }}>
              <Mark mark="X" size={20} stroke={4.5} />
              <Mark mark="O" size={20} stroke={4.5} />
            </span>
          </span>
          <span>
            <b>Take turns</b>
            <span>X goes first, then O. Tap an empty box.</span>
          </span>
        </li>
        <li>
          <span className="step-icon" aria-hidden="true">
            <span className="xo-mini">
              {Array.from({ length: 9 }, (_, i) => (
                <span key={i} className={i % 4 === 0 ? 'on' : ''} />
              ))}
            </span>
          </span>
          <span>
            <b>Get three in a row</b>
            <span>Across, down or corner to corner.</span>
          </span>
        </li>
        <li>
          <span className="step-icon display" style={{ fontSize: '1.375rem' }} aria-hidden="true">=</span>
          <span>
            <b>Board full? It’s a draw</b>
            <span>Nobody wins that round.</span>
          </span>
        </li>
      </ol>
      <p className="note">
        <strong>Block your opponent!</strong> If they have two in a row, take the third box.
      </p>
      <button type="button" className="btn btn-primary plain" style={{ marginTop: 16 }} onClick={onClose}>
        Got it
      </button>
    </Sheet>
  );
}

const PhoneIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="6" y="2.5" width="12" height="19" rx="3" />
    <path d="M10.5 18h3" />
  </svg>
);

const GlobeIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
  </svg>
);
