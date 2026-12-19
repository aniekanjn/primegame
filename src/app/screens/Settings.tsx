import { useState } from 'react';
import { Link } from 'react-router';
import { GAMES } from '../../games/registry';
import { resetAll, useProfile, useSettings } from '../store/store';
import { canVibrate } from '../shell/feedback';
import { Dialog } from '../shell/Overlay';
import { NameSheet } from '../shell/NameSheet';
import { ChevronIcon, ResetIcon } from '../shell/Icons';
import { APP_VERSION, HUB_NAME, Segmented, Toggle, mascot } from '../shell/ui';

export function Settings() {
  const profile = useProfile();
  const s = useSettings();
  const [editName, setEditName] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const withSettings = GAMES.filter((g) => g.settingsSummary);

  return (
    <div className="screen tabbed-screen">
      <h1 className="page-h">Settings</h1>
      <p className="page-p">These work in every game.</p>

      <div className="card pad profile">
        <span className="avatar" aria-hidden="true"><img src={mascot()} alt="" /></span>
        <div className="grow" style={{ minWidth: 0 }}>
          <div className="p-label">Your name</div>
          <div className="p-name">{profile.name ?? '—'}</div>
        </div>
        <button type="button" className="btn-sm" onClick={() => setEditName(true)} aria-label="Edit your name">Edit</button>
      </div>

      <h2 className="section-h">Sound and feel</h2>
      <div className="card">
        <Toggle label="Sound effects" help="Taps, pops and a cheer when you win." on={s.sound} onChange={(v) => s.set({ sound: v })} />
        {canVibrate && (
          <Toggle label="Vibration" help="A small buzz when you make a move." on={s.vibration} onChange={(v) => s.set({ vibration: v })} />
        )}
        <Toggle label="Animations" help="Turn off if movement bothers you." on={s.animations} onChange={(v) => s.set({ animations: v })} />
      </div>

      <h2 className="section-h">Display</h2>
      <div className="card pad">
        <div className="row-title">Text size</div>
        <Segmented
          label="Text size"
          options={[{ id: 'normal', name: 'Normal' }, { id: 'large', name: 'Large' }]}
          value={s.textSize}
          onChange={(v) => s.set({ textSize: v })}
        />
      </div>

      {withSettings.length > 0 && (
        <>
          <h2 className="section-h">Game settings</h2>
          <div className="card">
            {withSettings.map((g) => (
              <Link key={g.id} to={`/play/${g.id}/settings`} state={{ from: '/settings' }} className="game-row">
                <g.Icon size={44} />
                <span className="grow" style={{ minWidth: 0 }}>
                  <span className="gr-name">{g.name}</span>
                  <span className="gr-sub">{g.settingsSummary}</span>
                </span>
                <ChevronIcon size={22} />
              </Link>
            ))}
          </div>
        </>
      )}

      <h2 className="section-h">More</h2>
      <div className="card">
        <button type="button" className="list-row danger" onClick={() => setConfirmReset(true)}>
          Reset all scores <ResetIcon />
        </button>
        <div className="list-row static">
          About {HUB_NAME} <span className="muted">Version {APP_VERSION}</span>
        </div>
      </div>

      {editName && (
        <NameSheet
          initial={profile.name ?? ''}
          onClose={() => setEditName(false)}
          onSave={(n) => {
            profile.setName(n);
            setEditName(false);
          }}
        />
      )}
      {confirmReset && (
        <Dialog
          title="Reset all your scores?"
          text="This clears wins and games played in every game. Your name and settings stay."
          confirm="Reset"
          cancel="Cancel"
          danger
          onConfirm={() => {
            resetAll();
            setConfirmReset(false);
          }}
          onCancel={() => setConfirmReset(false)}
        />
      )}
    </div>
  );
}
