import { LEVELS, LEVEL_IDS, type LevelId } from './logic';
import { Sheet } from '../../app/shell/Overlay';
import { BackIcon, ChevronIcon, FriendsIcon, GearIcon, PlusIcon, UpDownIcon } from '../../app/shell/Icons';
import { HUB_NAME, mascot } from '../../app/shell/ui';

export type HomeSheet = 'none' | 'levels' | 'howto' | 'friend';

interface Props {
  sheet: HomeSheet;
  setSheet: (s: HomeSheet) => void;
  onBack: () => void;
  levelId: LevelId;
  startLevel: (id: LevelId) => void;
  openSettings: () => void;
  online: boolean;
  onlineReady: boolean;
  createRoom: () => void;
  joinRoom: () => void;
  friendError: string | null;
  creating: boolean;
}

export function Home(p: Props) {
  const close = () => p.setSheet('none');
  return (
    <div className="screen">
      <div className="topbar">
        <button type="button" className="round-btn" aria-label={`Back to ${HUB_NAME}`} onClick={p.onBack}>
          <BackIcon />
        </button>
        <span className="g-logo">
          <span className="g-logo-tile" aria-hidden="true">?</span>Guessing
        </span>
        <button type="button" className="round-btn" aria-label="Guessing settings" onClick={p.openSettings}>
          <GearIcon />
        </button>
      </div>

      <div className="hero" aria-hidden="true">
        <div className="circle" />
        <img className="mascot a-float" src={mascot()} alt="" />
        <div className="shadow" />
        <span className="tile t1 a-drift">3</span>
        <span className="tile t2 a-drift">?</span>
        <span className="tile t3 a-drift">7</span>
        <span className="tile t4 a-drift">10</span>
      </div>

      <h1 className="home-title">
        Can you guess
        <br />
        my <em>number</em>?
      </h1>
      <p className="home-sub">Pick a number. I’ll tell you to go higher or lower.</p>

      <div className="home-actions">
        <button type="button" className="btn btn-primary a-pulse" onClick={() => p.setSheet('levels')}>
          PLAY
        </button>
        <div className="btn-row">
          <button type="button" className="btn btn-outline" onClick={() => p.setSheet('friend')}>
            <FriendsIcon />
            With a friend
          </button>
          <button type="button" className="btn btn-white" onClick={() => p.setSheet('howto')}>
            How to play
          </button>
        </div>
      </div>

      {p.sheet === 'levels' && (
        <Sheet title="Pick a level" onClose={close}>
          <p className="sheet-sub" style={{ marginTop: 4 }}>Tap a level to start. New here? Try Easy.</p>
          <nav aria-label="Levels" className="choices">
            {LEVEL_IDS.map((id) => {
              const l = LEVELS[id];
              return (
                <button key={id} type="button" className={`choice ${id === p.levelId ? 'on' : ''}`} onClick={() => p.startLevel(id)}>
                  <span className="grow">
                    <span className="c-title">{l.name}</span>
                    <span className="c-sub">
                      Numbers {l.min} to {l.max} · {l.tries} tries
                    </span>
                  </span>
                  <ChevronIcon size={26} />
                </button>
              );
            })}
          </nav>
          <p className="note">Tap a level and the game starts right away. You can switch levels any time after a round.</p>
        </Sheet>
      )}

      {p.sheet === 'howto' && <HowToSheet onClose={close} />}

      {p.sheet === 'friend' && (
        <Sheet title="Play with a friend" onClose={close}>
          {!p.online && (
            <div role="alert" className="inline-msg">
              <span className="im-icon" aria-hidden="true">!</span>
              <div className="im-1">You’re offline. Connect to the internet to play with a friend.</div>
            </div>
          )}
          {p.online && !p.onlineReady && (
            <div role="alert" className="inline-msg info">
              <span className="im-icon" aria-hidden="true">i</span>
              <div className="im-1">{`Friend mode isn’t switched on yet. Ask the person who shared ${HUB_NAME} with you.`}</div>
            </div>
          )}
          {p.friendError && (
            <div role="alert" className="inline-msg">
              <span className="im-icon" aria-hidden="true">!</span>
              <div className="im-1">{p.friendError}</div>
            </div>
          )}
          <p className="sheet-sub">
            You both get the <strong>same secret number</strong>. Whoever finds it in fewer tries wins!
          </p>
          <div className="choices">
            <button type="button" className="choice on" disabled={!p.online || !p.onlineReady || p.creating} onClick={p.createRoom}>
              <span className="c-icon" aria-hidden="true"><PlusIcon /></span>
              <span className="grow">
                <span className="c-title">{p.creating ? 'Making a room…' : 'Create a room'}</span>
                <span className="c-sub">Get a code to send to your friend</span>
              </span>
              <ChevronIcon />
            </button>
            <button type="button" className="choice" disabled={!p.online || !p.onlineReady} onClick={p.joinRoom}>
              <span className="c-icon" aria-hidden="true">#K7</span>
              <span className="grow">
                <span className="c-title">Join a friend</span>
                <span className="c-sub">Type the code your friend sent you</span>
              </span>
              <ChevronIcon />
            </button>
          </div>
          <p className="note">You both need to be online. No sign-up needed, just your name.</p>
        </Sheet>
      )}
    </div>
  );
}

function HowToSheet({ onClose }: { onClose: () => void }) {
  return (
    <Sheet title="How to play" onClose={onClose}>
      <ol className="steps">
        <li>
          <span className="step-icon" style={{ borderRadius: '50%', background: 'var(--accent-tint)' }} aria-hidden="true">
            <img src={mascot()} alt="" style={{ width: 40 }} />
          </span>
          <span>
            <b>I pick a secret number</b>
            <span>On Easy, it’s between 1 and 10.</span>
          </span>
        </li>
        <li>
          <span className="step-icon display" style={{ border: '2px solid #000', fontSize: '1.625rem' }} aria-hidden="true">3</span>
          <span>
            <b>You type a guess</b>
            <span>Tap the number pad, then press Guess.</span>
          </span>
        </li>
        <li>
          <span className="step-icon" aria-hidden="true"><UpDownIcon /></span>
          <span>
            <b>I say higher or lower</b>
            <span>Use the hint to make a better guess.</span>
          </span>
        </li>
      </ol>
      <p className="note" style={{ fontSize: '1.0625rem' }}>
        <strong>You have 3 tries on Easy.</strong> Find my number before they run out.
      </p>
      <button type="button" className="btn btn-primary plain" style={{ marginTop: 16 }} onClick={onClose}>
        Got it
      </button>
    </Sheet>
  );
}
