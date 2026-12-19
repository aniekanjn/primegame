import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { LEVELS, LEVEL_NAMES } from './logic';
import { resetGame } from '../../app/store/store';
import { Dialog } from '../../app/shell/Overlay';
import { BackIcon, ChevronIcon, ResetIcon } from '../../app/shell/Icons';
import { APP_VERSION, HUB_NAME, Segmented } from '../../app/shell/ui';
import { BASE, GAME_ID, useXoSettings } from './settings';
import { HowToSheet } from './Home';

/** XO's own settings. Shared ones (name, sound, text size…) live in Prime Settings. */
export function XoSettingsScreen() {
  const navigate = useNavigate();
  const location = useLocation();
  const { settings, set } = useXoSettings();
  const [confirm, setConfirm] = useState(false);
  const [howto, setHowto] = useState(false);
  const back = () => {
    if (location.key !== 'default') navigate(-1);
    else navigate(BASE);
  };

  return (
    <div className="screen xo">
      <div className="titlebar">
        <button type="button" className="round-btn" aria-label="Back" onClick={back}>
          <BackIcon />
        </button>
        <h1>XO settings</h1>
      </div>

      <h2 className="section-h">Game</h2>
      <div className="card pad">
        <div className="row-title">Computer level</div>
        <div className="row-help">How smart the computer plays.</div>
        <Segmented
          label="Computer level"
          options={LEVELS.map((id) => ({ id, name: LEVEL_NAMES[id] }))}
          value={settings.level}
          onChange={(level) => set({ level })}
        />
        <div className="row-title" style={{ marginTop: 20 }}>Who goes first</div>
        <div className="row-help">X always starts. Pick who gets X.</div>
        <Segmented
          label="Who goes first"
          options={[
            { id: 'me', name: 'Me' },
            { id: 'turns', name: 'Take turns' },
          ]}
          value={settings.first}
          onChange={(first) => set({ first })}
        />
      </div>

      <h2 className="section-h">More</h2>
      <div className="card">
        <button type="button" className="list-row" onClick={() => setHowto(true)}>
          How to play <ChevronIcon />
        </button>
        <button type="button" className="list-row danger" onClick={() => setConfirm(true)}>
          Reset XO scores <ResetIcon />
        </button>
        <div className="list-row static">
          About XO <span className="muted">Version {APP_VERSION}</span>
        </div>
      </div>

      <p className="note">
        <Link to="/settings" className="text-link">Sound, text size and your name are in {HUB_NAME} Settings.</Link>
      </p>

      {howto && <HowToSheet onClose={() => setHowto(false)} />}
      {confirm && (
        <Dialog
          title="Reset your XO scores?"
          text="This clears your XO wins, draws and losses. Your name, settings and other games stay."
          confirm="Reset"
          cancel="Cancel"
          danger
          onConfirm={() => {
            resetGame(GAME_ID);
            setConfirm(false);
          }}
          onCancel={() => setConfirm(false)}
        />
      )}
    </div>
  );
}
