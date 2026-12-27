/* Challenge results pop-up over Home: once per phone, after a challenge ends. */
import { useEffect, useState } from 'react';
import { WHATSAPP_CHANNEL_URL, useChallenge, type ChallengeState } from '../app/challenge';
import { holdPopups } from '../app/popups';
import { Avatar } from './Avatar';
import './challenge.css';
import './results.css';

type Results = NonNullable<ChallengeState['results']>;
const SEEN = 'pg:results-seen:';
const naira = (n: number) => `₦${new Intl.NumberFormat('en-NG').format(n)}`;
const pts = (n: number) => new Intl.NumberFormat('en-NG').format(n);

function seen(id: string) {
  try {
    return localStorage.getItem(SEEN + id) === '1';
  } catch {
    return true;
  }
}

/** Home: whether to show the results now, and closing marks them seen. */
export function useResults() {
  const c = useChallenge('board');
  const [closed, setClosed] = useState(false);
  const id = c?.s.id ?? '';
  const r = c?.ended ? c.s.results : null;
  const show = !!(r && r.performer && id && !closed && !seen(id));
  return {
    show,
    r,
    title: c?.s.title ?? 'Challenge',
    close: () => {
      try {
        localStorage.setItem(SEEN + id, '1');
      } catch {
        /* ignore */
      }
      setClosed(true);
    },
  };
}

export function ResultsPop({ r, title, onClose }: { r: Results; title: string; onClose: () => void }) {
  useEffect(() => {
    holdPopups(true);
    return () => holdPopups(false);
  }, []);
  const p = r.performer!;
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 70 }}>
      <div className="pgwa-fade" onClick={onClose} style={{ position: 'absolute', inset: 0, background: 'rgba(27,24,48,.45)' }} />
      <div role="dialog" aria-modal="true" aria-labelledby="res-h" className="pgwa-pop res">
        <button type="button" onClick={onClose} aria-label="Close" className="press res-x">
          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1B1830" strokeWidth="2.4" strokeLinecap="round">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
        <span className="res-kicker">{title.toUpperCase()} · RESULTS</span>
        <h2 id="res-h" className="res-h">
          The challenge is over!
        </h2>
        <div className="res-win">
          <span className="res-av" aria-hidden="true">
            <Avatar i={p.avatar} size={38} stroke={3.4} />
            <span className="res-crown">👑</span>
          </span>
          <span className="res-col">
            <span className="res-small">1st · TOP PERFORMER</span>
            <span className="res-name">@{p.name}</span>
            <span className="res-sub">{pts(p.points)} points</span>
          </span>
        </div>
        {p.founder ? <p className="res-note">Heads up: @{p.name} is Prime’s founder.</p> : null}
        {r.runner_up ? (
          <div className="res-row">
            <span className="res-av sm" aria-hidden="true">
              <Avatar i={r.runner_up.avatar} size={26} stroke={3.6} />
            </span>
            <span className="res-col">
              <span className="res-small">2nd</span>
              <span className="res-name sm">@{r.runner_up.name}</span>
            </span>
            <span className="res-pts">{pts(r.runner_up.points)} pts</span>
          </div>
        ) : null}
        {r.referrer_carry ? (
          <div className="res-row">
            <span className="res-ico" aria-hidden="true">🎁</span>
            <span className="res-col">
              <span className="res-small">TOP REFERRER</span>
              <span className="res-text">No one reached 5 friends, so the {naira(r.referrer_carry)} carries over to the next challenge.</span>
            </span>
          </div>
        ) : null}
        <p className="res-more">
          <b>More challenges are coming!</b> Join our WhatsApp channel to hear first, and keep playing to stay ready.
        </p>
        <a href={WHATSAPP_CHANNEL_URL} target="_blank" rel="noopener" onClick={onClose} className="press res-wa">
          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24">
            <path d="M12 2.2a9.8 9.8 0 0 0-8.4 14.9L2.3 21.7l4.7-1.2A9.8 9.8 0 1 0 12 2.2z" fill="#FFFFFF" />
            <path d="M8.7 7.2c.2-.4.4-.4.7-.4h.5c.2 0 .4 0 .6.5l.8 1.9c.1.2.1.4 0 .6l-.5.7c-.1.2-.2.3 0 .6.5.9 1.6 2 2.5 2.4.3.1.4.1.6-.1l.7-.8c.2-.2.3-.2.6-.1l1.8.9c.3.1.4.2.4.4 0 .5-.1 1.2-.6 1.6-.5.5-1.5.9-2.5.7-2.5-.5-5.2-3.1-5.8-5.5-.3-1.2.1-2 .5-2.6z" fill="#25D366" />
          </svg>
          Join the WhatsApp channel
        </a>
        <button type="button" onClick={onClose} className="press res-later">
          Keep playing
        </button>
      </div>
    </div>
  );
}
