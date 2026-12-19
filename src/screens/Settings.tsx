import { LEVELS, LEVEL_IDS, type LevelId } from '../game/logic';
import type { Settings as S } from '../storage';
import { BackIcon, ChevronIcon, ResetIcon } from '../components/Icons';
import { canVibrate } from '../feedback';

interface Props {
  name: string;
  settings: S;
  levelId: LevelId;
  onBack: () => void;
  onEditName: () => void;
  onLevel: (id: LevelId) => void;
  onSettings: (s: Partial<S>) => void;
  onHowTo: () => void;
  onReset: () => void;
}

function Toggle({ label, help, on, onChange }: { label: string; help: string; on: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="toggle-row">
      <div className="grow">
        <div className="row-title">{label}</div>
        <div className="row-help">{help}</div>
      </div>
      <button type="button" role="switch" aria-checked={on} aria-label={label} className="switch" onClick={() => onChange(!on)}>
        <span className="knob" />
      </button>
    </div>
  );
}

function Segmented<T extends string>({ label, options, value, onChange }: {
  label: string; options: { id: T; name: string }[]; value: T; onChange: (v: T) => void;
}) {
  const move = (e: React.KeyboardEvent, i: number) => {
    let j = -1;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') j = (i + 1) % options.length;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') j = (i - 1 + options.length) % options.length;
    if (j < 0) return;
    e.preventDefault();
    onChange(options[j].id);
    const btns = (e.currentTarget.parentElement as HTMLElement).querySelectorAll('button');
    (btns[j] as HTMLButtonElement).focus();
  };
  return (
    <div role="radiogroup" aria-label={label} className="segmented" style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}>
      {options.map((o, i) => (
        <button
          key={o.id}
          type="button"
          role="radio"
          aria-checked={value === o.id}
          tabIndex={value === o.id ? 0 : -1}
          onClick={() => onChange(o.id)}
          onKeyDown={(e) => move(e, i)}
        >
          {o.name}
        </button>
      ))}
    </div>
  );
}

export function Settings(p: Props) {
  return (
    <div className="screen scroll">
      <div className="titlebar">
        <button type="button" className="round-btn" aria-label="Back" onClick={p.onBack}>
          <BackIcon />
        </button>
        <h1 style={{ fontSize: '2.25rem' }}>Settings</h1>
      </div>

      <div className="card pad profile">
        <span className="avatar" aria-hidden="true"><img src={`${import.meta.env.BASE_URL}mascot/mascot-happy.webp`} alt="" /></span>
        <div className="grow" style={{ minWidth: 0 }}>
          <div className="p-label">Your name</div>
          <div className="p-name">{p.name || '—'}</div>
        </div>
        <button type="button" className="btn-sm" onClick={p.onEditName}>Edit</button>
      </div>

      <h2 className="section-h">Game</h2>
      <div className="card pad">
        <div className="row-title">Starting level</div>
        <div className="row-help">The level picked first when you tap Play.</div>
        <Segmented
          label="Starting level"
          options={LEVEL_IDS.map((id) => ({ id, name: LEVELS[id].name }))}
          value={p.levelId}
          onChange={p.onLevel}
        />
      </div>

      <h2 className="section-h">Sound and feel</h2>
      <div className="card">
        <Toggle label="Sound effects" help="Clicks and a cheer when you win." on={p.settings.sound} onChange={(v) => p.onSettings({ sound: v })} />
        {canVibrate && (
          <Toggle label="Vibration" help="A small buzz when you tap keys." on={p.settings.vibration} onChange={(v) => p.onSettings({ vibration: v })} />
        )}
        <Toggle label="Animations" help="Turn off if movement bothers you." on={p.settings.animations} onChange={(v) => p.onSettings({ animations: v })} />
      </div>

      <h2 className="section-h">Display</h2>
      <div className="card pad">
        <div className="row-title">Text size</div>
        <Segmented
          label="Text size"
          options={[{ id: 'normal', name: 'Normal' }, { id: 'large', name: 'Large' }]}
          value={p.settings.textSize}
          onChange={(v) => p.onSettings({ textSize: v })}
        />
      </div>

      <h2 className="section-h">More</h2>
      <div className="card">
        <button type="button" className="list-row" onClick={p.onHowTo}>
          How to play <ChevronIcon size={22} />
        </button>
        <button type="button" className="list-row danger" onClick={p.onReset}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}><ResetIcon /> Reset my scores</span>
        </button>
        <div className="list-row" style={{ cursor: 'default' }}>
          About Prime <span className="muted">Version 1.0</span>
        </div>
      </div>
      <div style={{ height: 12 }} />
    </div>
  );
}
