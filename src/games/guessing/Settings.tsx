import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { LEVELS, LEVEL_IDS } from './logic';
import { resetGame } from '../../app/store/store';
import { Dialog } from '../../app/shell/Overlay';
import { BackIcon, ResetIcon } from '../../app/shell/Icons';
import { HUB_NAME, Segmented } from '../../app/shell/ui';
import { BASE, useGuessingSettings } from './settings';

/** Guessing's own settings. Shared ones (name, sound, text size…) live in Prime Game Settings. */
export function GuessingSettings() {
  const navigate = useNavigate();
  const location = useLocation();
  const { settings, set } = useGuessingSettings();
  const [confirm, setConfirm] = useState(false);
  const back = () => {
    if (location.key !== 'default') navigate(-1);
    else navigate(BASE);
  };

  return (
    <div className="screen">
      <div className="titlebar">
        <button type="button" className="round-btn" aria-label="Back" onClick={back}>
          <BackIcon />
        </button>
        <h1>Guessing settings</h1>
      </div>

      <h2 className="section-h">Game</h2>
      <div className="card pad">
        <div className="row-title">Starting level</div>
        <div className="row-help">The level picked first when you tap Play.</div>
        <Segmented
          label="Starting level"
          options={LEVEL_IDS.map((id) => ({ id, name: LEVELS[id].name }))}
          value={settings.level}
          onChange={(level) => set({ level })}
        />
        <ul className="level-list">
          {LEVEL_IDS.map((id) => (
            <li key={id}>
              <b>{LEVELS[id].name}:</b> numbers {LEVELS[id].min} to {LEVELS[id].max}, {LEVELS[id].tries} tries
            </li>
          ))}
        </ul>
      </div>

      <h2 className="section-h">Scores</h2>
      <div className="card">
        <button type="button" className="list-row danger" onClick={() => setConfirm(true)}>
          Reset Guessing scores <ResetIcon />
        </button>
      </div>

      <p className="note">
        <Link to="/settings" className="text-link">Sound, text size and your name are in {HUB_NAME} Settings.</Link>
      </p>

      {confirm && (
        <Dialog
          title="Reset Guessing scores?"
          text="This clears your Guessing wins, games played and best guess. Other games keep their scores."
          confirm="Reset"
          cancel="Cancel"
          danger
          onConfirm={() => {
            resetGame('guessing');
            setConfirm(false);
          }}
          onCancel={() => setConfirm(false)}
        />
      )}
    </div>
  );
}
