import type { ChallengeState } from '../app/challenge';
import { Avatar } from './Avatar';
import './topref.css';

type Ref = NonNullable<ChallengeState['referrers']>[number];

function Dots({ n, of }: { n: number; of: number }) {
  return (
    <span className="tr-dots" aria-hidden="true">
      {Array.from({ length: of }, (_, i) => (
        <span key={i} className={i < n ? 'on' : undefined} />
      ))}
    </span>
  );
}

function Row({ r, need }: { r: Ref; need: number }) {
  return (
    <li className="tr-row" aria-label={`@${r.name}${r.me ? ', you' : ''}: ${r.friends} of ${need} friends who count`}>
      <span className="tr-av" aria-hidden="true">
        <Avatar i={r.avatar} size={26} stroke={3.6} />
      </span>
      <span className="tr-name">
        @{r.name}
        {r.me ? <span className="tr-you"> (you)</span> : null}
      </span>
      <Dots n={Math.min(r.friends, need)} of={need} />
      <span className="tr-count">
        {Math.min(r.friends, 99)}/{need}
      </span>
    </li>
  );
}

const naira = (n: number) => `₦${new Intl.NumberFormat('en-NG').format(n)}`;

/** Leaderboard, under the challenge card: who leads the top referrer prize (needs `min_referrals` friends who count). */
export function TopReferrer({ s, ended, onInvite, onRules }: { s: ChallengeState; ended: boolean; onInvite: () => void; onRules: () => void }) {
  const need = s.min_referrals ?? 5;
  const prize = naira(s.prizes?.referrer ?? 5000);
  const list = (s.referrers ?? []).filter((r) => r.friends > 0);
  const lead = list[0] && list[0].friends >= need ? list[0] : null;
  const rest = lead ? list.slice(1) : list;
  const mine = s.friends ?? 0;

  return (
    <section className="tr" aria-labelledby="tr-h">
      <div className="tr-head">
        <h2 id="tr-h" className="tr-label">
          TOP REFERRER · {prize}
        </h2>
        <button type="button" className="tr-link" onClick={onRules}>
          How it counts
        </button>
      </div>
      <div className={'tr-card' + (lead ? ' gold' : '')}>
        {lead ? (
          <div className="tr-lead">
            <span className="tr-lead-av" aria-hidden="true">
              <Avatar i={lead.avatar} size={38} stroke={3.4} />
              <span className="tr-crown">👑</span>
            </span>
            <span className="tr-lead-text">
              <span className="tr-lead-name">
                @{lead.name}
                {lead.me ? <span className="tr-you"> (you)</span> : null}
              </span>
              <span className="tr-sub">
                {lead.friends} friends counted · {ended ? 'top referrer' : 'leading'}
              </span>
            </span>
            <span className="tr-prize">{prize}</span>
          </div>
        ) : (
          <div className="tr-none">
            <span className="tr-medal" aria-hidden="true">
              🏅
            </span>
            <span className="tr-lead-text">
              <span className="tr-title">{ended ? 'No one qualified' : 'No one is eligible yet'}</span>
              <span className="tr-sub">
                {ended
                  ? `Nobody reached ${need} friends who count this time.`
                  : `The first to ${need} friends who count can win ${prize}. It’s still open!`}
              </span>
            </span>
          </div>
        )}
        {rest.length ? (
          <>
            <span className="tr-small">{lead ? 'ALSO CLOSE' : 'CLOSEST'}</span>
            <ul className="tr-list">
              {rest.map((r) => (
                <Row key={r.name} r={r} need={need} />
              ))}
            </ul>
          </>
        ) : null}
        {!ended ? (
          <div className="tr-you-row">
            <span className="tr-mine">
              Your friends: <b>{Math.min(mine, 99)} of {need}</b>
            </span>
            <button type="button" className="tr-invite press" onClick={onInvite}>
              🎁 Invite friends
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
