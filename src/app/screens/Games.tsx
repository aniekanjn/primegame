import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { GAMES } from '../../games/registry';
import { markSeen, useData, useSettings } from '../store/store';
import { Sheet } from '../shell/Overlay';
import { ChevronIcon, CloseIcon, FriendsIcon, PlusIcon } from '../shell/Icons';
import { HUB_NAME, Logo, Toggle, initialOf, mascot } from '../shell/ui';

export function Games() {
  const d = useData();
  const settings = useSettings();
  const [soon, setSoon] = useState(false);
  const name = d.profile.name;
  const fresh = GAMES.filter((g) => !d.seenGames.includes(g.id));

  // If the player doesn't want the note, quietly mark new games as seen.
  useEffect(() => {
    if (!d.settings.notifyNewGames && fresh.length > 0) markSeen(fresh.map((g) => g.id));
  }, [d.settings.notifyNewGames, fresh]);

  const banner = d.settings.notifyNewGames ? fresh[0] : undefined;

  return (
    <div className="screen tabbed-screen">
      <div className="topbar">
        <Logo />
        <Link to="/settings" className="avatar-btn" aria-label="Your profile and settings">
          {initialOf(name)}
        </Link>
      </div>

      {banner && (
        <div className="new-banner" role="status">
          <banner.Icon size={40} />
          <span className="grow nb-text">New game: {banner.name}!</span>
          <Link to={`/play/${banner.id}`} state={{ from: '/' }} className="btn-sm" onClick={() => markSeen([banner.id])}>
            Play
          </Link>
          <button type="button" className="round-btn flat small" aria-label="Close" onClick={() => markSeen([banner.id])}>
            <CloseIcon size={16} />
          </button>
        </div>
      )}

      <div className="greet">
        <div className="grow" style={{ minWidth: 0 }}>
          <h1 className="greet-h">Hi {name ? `${name}!` : 'there!'}</h1>
          <p className="greet-p">What do you want to play today?</p>
        </div>
        <span className="greet-mascot" aria-hidden="true">
          <img className="a-float" src={mascot()} alt="" />
        </span>
      </div>

      <h2 className="section-h">Your games</h2>
      <div className="stack">
        {GAMES.map((g) => (
          <Link
            key={g.id}
            to={`/play/${g.id}`}
            state={{ from: '/' }}
            aria-label={g.cardLabel}
            className={`game-card ${g.card} ${g.card === 'accent' ? 'a-pulse' : ''}`}
          >
            <span className="gc-body">
              <span className="gc-name">{g.name}</span>
              <span className="gc-tag">{g.tagline}</span>
              <span className="gc-play">PLAY</span>
            </span>
            <g.Art />
          </Link>
        ))}

        <button type="button" className="soon-btn" onClick={() => setSoon(true)}>
          <span className="soon-plus" aria-hidden="true"><PlusIcon size={20} /></span>
          More games coming soon
        </button>

        <Link to="/friends" state={{ from: '/' }} className="friend-card">
          <span className="fc-icon" aria-hidden="true"><FriendsIcon size={24} /></span>
          <span className="grow" style={{ minWidth: 0 }}>
            <span className="fc-title">Play with a friend</span>
            <span className="fc-sub">Make a room code or type one in</span>
          </span>
          <ChevronIcon size={22} />
        </Link>
      </div>

      {soon && (
        <Sheet title="More games soon" onClose={() => setSoon(false)}>
          <div className="soon-hero" aria-hidden="true">
            <img className="a-jump" src={mascot('win')} alt="" />
          </div>
          <p className="sheet-sub center">
            New games will show up right here on your Games page. There’s nothing extra to download.
          </p>
          <div className="card soft" style={{ marginTop: 16 }}>
            <Toggle
              label="Tell me when a game arrives"
              help={`We’ll show a small note when you open ${HUB_NAME}.`}
              on={settings.notifyNewGames}
              onChange={(v) => settings.set({ notifyNewGames: v })}
            />
          </div>
          <button type="button" className="btn btn-primary plain" style={{ marginTop: 18 }} onClick={() => setSoon(false)}>
            OK
          </button>
        </Sheet>
      )}
    </div>
  );
}
