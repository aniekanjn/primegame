import { useEffect, useRef, useState } from 'react';
import { fetchHelp, sendHelp, type HelpMessage } from '../app/support';
import { holdPopups } from '../app/popups';
import { Sheet } from './Sheet';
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

/** Help & support: write to Prime, see the answers. */
export function HelpSheet({ onClose }: { onClose: () => void }) {
  const [msgs, setMsgs] = useState<HelpMessage[] | null>(null);
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const [failed, setFailed] = useState(false);
  const list = useRef<HTMLDivElement>(null);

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

  useEffect(() => {
    const el = list.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [msgs?.length]);

  const send = async () => {
    const body = text.trim();
    if (!body || busy) return;
    setBusy(true);
    setErr('');
    const r = await sendHelp(body);
    if (r === 'ok') {
      setText('');
      setMsgs((m) => [...(m ?? []), { id: Date.now(), mine: true, body, at: new Date().toISOString() }]);
      void fetchHelp(true).then((t) => t && setMsgs(t.messages));
    } else setErr(ERR[r] ?? ERR.offline);
    setBusy(false);
  };

  const empty = msgs !== null && msgs.length === 0;
  return (
    <Sheet label="Help and support" onClose={busy ? undefined : onClose} closeX>
      <span aria-hidden="true" className="pg-help-ico">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#4B3FA8" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-5A8 8 0 1 1 21 12z" />
          <path d="M9.6 9.6a2.5 2.5 0 1 1 3.4 2.3c-.6.3-1 .8-1 1.5M12 16.2h.01" />
        </svg>
      </span>
      <h2 className="pg-sh-t">Help &amp; support</h2>
      <p className="pg-sh-p">Got a problem or a question? Write to us here. We reply in this chat, usually within a day.</p>

      <div ref={list} className="pg-help-list" role="log" aria-label="Messages" aria-live="polite">
        {msgs === null ? (
          <p className="pg-help-note">{failed ? 'You’re offline. Your messages show up when you’re back online.' : 'Loading…'}</p>
        ) : empty ? (
          <p className="pg-help-note">No messages yet. Tell us what happened: which game, and what you saw.</p>
        ) : (
          msgs.map((m) => (
            <div key={m.id} className={'pg-help-msg ' + (m.mine ? 'me' : 'them')}>
              {!m.mine ? <span className="pg-help-who">Prime</span> : null}
              <span className="pg-help-body">{m.body}</span>
              <span className="pg-help-at">{when(m.at)}</span>
            </div>
          ))
        )}
      </div>

      <div className={'pg-sh-field pg-help-field' + (err ? ' bad' : '')}>
        <label htmlFor="help-text">Your message</label>
        <textarea
          id="help-text"
          rows={3}
          maxLength={1000}
          placeholder="Type your problem or question…"
          value={text}
          onChange={(e) => (setText(e.target.value), setErr(''))}
        />
      </div>
      {err ? (
        <span className="pg-sh-err" role="alert">
          {err}
        </span>
      ) : null}
      <button className="pg-sh-btn" disabled={!text.trim() || busy} onClick={send}>
        {busy ? 'Sending…' : 'Send message'}
      </button>
    </Sheet>
  );
}

/** The round Help button (Leaderboard: above your rank bar, on the right). */
export function HelpFab({ onOpen, unread }: { onOpen: () => void; unread: number }) {
  return (
    <button type="button" className="pg-help-fab press" onClick={onOpen} aria-label={unread ? `Help and support, ${unread} new ${unread === 1 ? 'reply' : 'replies'}` : 'Help and support'}>
      <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-5A8 8 0 1 1 21 12z" />
        <path d="M9.6 9.6a2.5 2.5 0 1 1 3.4 2.3c-.6.3-1 .8-1 1.5M12 16.2h.01" />
      </svg>
      {unread ? <span className="pg-help-dot" aria-hidden="true" /> : null}
    </button>
  );
}
