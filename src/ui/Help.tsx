import { useEffect, useRef, useState } from 'react';
import { fetchHelp, sendHelp, type HelpMessage } from '../app/support';
import { holdPopups } from '../app/popups';
import './help.css';

const ERR: Record<string, string> = {
  empty: 'Type a message first.',
  long: 'That’s a bit long. Keep it under 1,000 characters.',
  slow: 'You’ve sent a lot of messages. Please wait a few minutes.',
  player: 'Play one game first, then write to us.',
  offline: 'You’re offline. Your message wasn’t sent; try again when you’re online.',
};

function when(iso: string): string {
  const d = new Date(iso);
  const today = new Date().toDateString() === d.toDateString();
  const t = d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  return today ? t : `${d.toLocaleDateString([], { day: 'numeric', month: 'short' })}, ${t}`;
}

/** Chat bubble with three dots: Help & support. */
export function HelpIcon({ size = 24, color = '#FFFFFF' }: { size?: number; color?: string }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
      <circle cx="8" cy="12" r="1.1" fill={color} stroke="none" />
      <circle cx="12" cy="12" r="1.1" fill={color} stroke="none" />
      <circle cx="16" cy="12" r="1.1" fill={color} stroke="none" />
    </svg>
  );
}

/**
 * Help & support page (/help): write to Prime, see the answers. The message box
 * sits at the top, so the phone keyboard never covers it; newest messages first.
 */
export function HelpPage({ onBack }: { onBack: () => void }) {
  const [msgs, setMsgs] = useState<HelpMessage[] | null>(null);
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const [sent, setSent] = useState(false);
  const [failed, setFailed] = useState(false);
  const box = useRef<HTMLTextAreaElement>(null);

  // No install or channel pop-up over the page while someone is typing.
  useEffect(() => {
    holdPopups(true);
    return () => holdPopups(false);
  }, []);

  useEffect(() => {
    let live = true;
    const load = async () => {
      const r = await fetchHelp(true);
      if (!live) return;
      if (r) {
        setMsgs(r.messages);
        setFailed(false);
      } else setFailed(true);
    };
    void load();
    const t = window.setInterval(load, 15_000);
    return () => {
      live = false;
      window.clearInterval(t);
    };
  }, []);

  const send = async () => {
    const body = text.trim();
    if (!body || busy) return;
    setBusy(true);
    setErr('');
    const r = await sendHelp(body);
    if (r === 'ok') {
      setText('');
      setSent(true);
      box.current?.blur();
      setMsgs((m) => [...(m ?? []), { id: Date.now(), mine: true, body, at: new Date().toISOString() }]);
      void fetchHelp(true).then((t) => t && setMsgs(t.messages));
    } else setErr(ERR[r] ?? ERR.offline);
    setBusy(false);
  };

  const list = msgs ? [...msgs].reverse() : null;
  return (
    <div className="pg-help" style={{ width: '390px', height: 'var(--sh)', boxSizing: 'border-box', background: '#FFFFFF', position: 'relative', overflow: 'hidden' }}>
      <div className="pg-help-scroll">
        <div className="pg-help-head">
          <button type="button" onClick={onBack} aria-label="Back" className="press pg-help-back">
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1B1830" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 6l-6 6 6 6" />
            </svg>
          </button>
          <h1 className="pg-help-title">Help &amp; support</h1>
          <span style={{ width: '44px' }} />
        </div>

        <div className="pg-help-intro">
          <span className="pg-help-ico" aria-hidden="true">
            <HelpIcon size={26} color="#4B3FA8" />
          </span>
          <p>Got a problem or a question? Write to us here. We reply on this page, usually within a day.</p>
        </div>

        <div className={'pg-sh-field pg-help-field' + (err ? ' bad' : '')}>
          <label htmlFor="help-text">Your message</label>
          <textarea
            id="help-text"
            ref={box}
            rows={4}
            maxLength={1000}
            placeholder="Type your problem or question…"
            value={text}
            onChange={(e) => (setText(e.target.value), setErr(''), setSent(false))}
          />
        </div>
        {err ? (
          <span className="pg-sh-err" role="alert">
            {err}
          </span>
        ) : sent ? (
          <span className="pg-help-sent" role="status">
            Sent ✓ We’ll reply here.
          </span>
        ) : null}
        <button type="button" className="pg-sh-btn" disabled={!text.trim() || busy} onClick={send}>
          {busy ? 'Sending…' : 'Send message'}
        </button>

        <h2 className="pg-help-h2">Your messages</h2>
        <div className="pg-help-list" role="log" aria-label="Messages, newest first" aria-live="polite">
          {list === null ? (
            <p className="pg-help-note">{failed ? 'You’re offline. Your messages show up when you’re back online.' : 'Loading…'}</p>
          ) : list.length === 0 ? (
            <p className="pg-help-note">No messages yet. Tell us what happened: which game, and what you saw.</p>
          ) : (
            list.map((m) => (
              <div key={m.id} className={'pg-help-msg ' + (m.mine ? 'me' : 'them')}>
                <span className="pg-help-who">{m.mine ? 'You' : 'Prime'}</span>
                <span className="pg-help-body">{m.body}</span>
                <span className="pg-help-at">{when(m.at)}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

/** The round Help button (Leaderboard: above your rank bar, on the right). */
export function HelpFab({ onOpen, unread }: { onOpen: () => void; unread: number }) {
  return (
    <button type="button" className="pg-help-fab press" onClick={onOpen} aria-label={unread ? `Help and support, ${unread} new ${unread === 1 ? 'reply' : 'replies'}` : 'Help and support'}>
      <HelpIcon size={25} />
      {unread ? <span className="pg-help-dot" aria-hidden="true" /> : null}
    </button>
  );
}
