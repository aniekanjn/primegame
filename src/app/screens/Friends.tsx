import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import { GAMES, GAME_IDS, findGame } from '../../games/registry';
import { gameData, useData } from '../store/store';
import { NetError, onlineConfigured, rooms } from '../online/api';
import { useOnline } from '../online/useRoom';
import { CodeInput } from '../shell/CodeInput';
import { BackIcon } from '../shell/Icons';
import { ErrorLine, HUB_NAME } from '../shell/ui';
import { normalizeCode } from '../validate';

const OFFLINE = 'You’re offline. Connect to the internet and try again.';
const NOT_ON = `Friend mode isn’t switched on yet. Ask the person who shared ${HUB_NAME} with you.`;

export function Friends() {
  const params = useParams();
  const navigate = useNavigate();
  const d = useData();
  const online = useOnline();
  const initial = normalizeCode(params.code ?? '');
  const [boxes, setBoxes] = useState<string[]>([0, 1, 2, 3].map((i) => initial[i] ?? ''));
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [making, setMaking] = useState<string | null>(null);
  const [inviteErr, setInviteErr] = useState<string | null>(null);
  const code = boxes.join('');
  const ready = code.length === 4;
  const onlineGames = GAMES.filter((g) => g.online);

  const join = async () => {
    if (!ready || busy) return;
    if (!onlineConfigured) return setErr(NOT_ON);
    if (!online) return setErr(OFFLINE);
    setBusy(true);
    setErr(null);
    try {
      const r = await rooms.join(code, d.profile.deviceId, d.profile.name ?? '', GAME_IDS);
      if (r.result === 'ok' && findGame(r.game_id)) {
        navigate(`/play/${r.game_id}/room/${code}`, { state: { from: '/friends' } });
        return;
      }
      if (r.result === 'not_found') setErr(`We couldn’t find room ${code}. Check the code with your friend.`);
      else if (r.result === 'full') setErr('That room already has 2 players.');
      else if (r.result === 'expired') setErr('That code has expired. Ask your friend for a new one.');
      else setErr(`Update ${HUB_NAME} to play this game.`);
    } catch (e) {
      setErr(e instanceof NetError ? OFFLINE : 'Something went wrong. Try again.');
    } finally {
      setBusy(false);
    }
  };

  const make = async (gameId: string) => {
    const g = findGame(gameId);
    if (!g || making) return;
    setInviteErr(null);
    if (!onlineConfigured) return setInviteErr(NOT_ON);
    if (!online) return setInviteErr(OFFLINE);
    setMaking(gameId);
    try {
      const options = g.roomOptions?.(gameData(d, g.id).settings) ?? {};
      const c = await rooms.create(g.id, d.profile.deviceId, d.profile.name ?? '', options);
      navigate(`/play/${g.id}/room/${c}`, { state: { from: '/friends' } });
    } catch {
      setInviteErr('We couldn’t make a room. Check your internet and try again.');
      setMaking(null);
    }
  };

  return (
    <div className="screen">
      <div className="titlebar">
        <Link to="/" className="round-btn" aria-label="Back"><BackIcon /></Link>
        <h1>Play with a friend</h1>
      </div>

      <form
        className="card pad join-card"
        onSubmit={(e) => {
          e.preventDefault();
          void join();
        }}
      >
        <h2 className="jc-title">Got a code from a friend?</h2>
        <p className="jc-sub" id="code-help">Type the 4 letters and numbers, like X4N8.</p>
        <CodeInput
          value={boxes}
          onChange={(b) => {
            setBoxes(b);
            setErr(null);
          }}
          error={Boolean(err)}
          describedBy={err ? 'code-err' : 'code-help'}
          autoFocus={!initial}
          onEnter={() => void join()}
        />
        {err && <ErrorLine id="code-err">{err}</ErrorLine>}
        <button type="submit" className={`btn ${ready ? 'btn-primary' : 'btn-pale'}`} style={{ marginTop: 16 }} aria-disabled={!ready || busy}>
          {busy ? 'JOINING…' : 'JOIN'}
        </button>
      </form>

      {onlineGames.length > 0 && (
        <>
          <h2 className="section-h">Or invite a friend</h2>
          <p className="invite-sub">Pick a game and we’ll make a code to send.</p>
          {inviteErr && <ErrorLine>{inviteErr}</ErrorLine>}
          <div className="invite-grid">
            {onlineGames.map((g) => (
              <div key={g.id} className="card invite-tile">
                <g.Icon size={60} />
                <span className="it-name">{g.name}</span>
                <button
                  type="button"
                  className="btn-sm"
                  aria-label={`Make a code for ${g.name}`}
                  onClick={() => void make(g.id)}
                  disabled={making !== null}
                >
                  {making === g.id ? 'Making…' : 'Make a code'}
                </button>
              </div>
            ))}
          </div>
        </>
      )}

      <p className="note">
        <b>One code for every game.</b> When your friend types it in, the right game opens on both phones.
      </p>
    </div>
  );
}
