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

function dayLabel(iso: string): string {
  const d = new Date(iso);
  const today = new Date();
  const y = new Date();
  y.setDate(today.getDate() - 1);
  if (d.toDateString() === today.toDateString()) return 'Today';
  if (d.toDateString() === y.toDateString()) return 'Yesterday';
  return d.toLocaleDateString([], { weekday: 'short', day: 'numeric', month: 'short' });
}

const designZoom = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--z')) || 1;

/**
 * Help & support page (/help): a chat with Prime. Oldest message at the top,
 * newest at the bottom, the typing bar along the bottom edge. While the phone
 * keyboard is up the bar rides on top of it (the app keeps the page size still
 * while typing, so the keyboard would otherwise cover the bottom).
 */
export function HelpPage({ onBack }: { onBack: () => void }) {
  const [msgs, setMsgs] = useState<HelpMessage[] | null>(null);
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const [failed, setFailed] = useState(false);
  const [kb, setKb] = useState(0);
  const page = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLDivElement>(null);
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

  // How much of the page the keyboard covers, in design px.
  useEffect(() => {
    const vv = window.visualViewport;
    const measure = () => {
      const el = page.current;
      if (!el || document.activeElement !== box.current) return setKb(0);
      const rect = el.getBoundingClientRect();
      const visibleBottom = vv ? vv.offsetTop + vv.height : window.innerHeight;
      const cover = rect.bottom - visibleBottom;
      setKb(cover > 40 ? Math.round(cover / designZoom()) : 0);
    };
    const later = () => {
      measure();
      window.setTimeout(measure, 120);
      window.setTimeout(measure, 400);
    };
    vv?.addEventListener('resize', measure);
    vv?.addEventListener('scroll', measure);
    window.addEventListener('resize', measure);
    document.addEventListener('focusin', later);
    document.addEventListener('focusout', later);
    return () => {
      vv?.removeEventListener('resize', measure);
      vv?.removeEventListener('scroll', measure);
      window.removeEventListener('resize', measure);
      document.removeEventListener('focusin', later);
      document.removeEventListener('focusout', later);
    };
  }, []);

  // Newest message in view: on load, on a new message, and when the keyboard moves.
  useEffect(() => {
    const el = list.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [msgs?.length, kb]);

  // The box grows with the text, up to five lines.
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 120)}px`;
  }, [text]);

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
    box.current?.focus({ preventScroll: true });
  };

  const rows: { key: string; day?: string; m?: HelpMessage }[] = [];
  let lastDay = '';
  for (const m of msgs ?? []) {
    const d = dayLabel(m.at);
    if (d !== lastDay) rows.push({ key: 'd' + m.id, day: d });
    lastDay = d;
    rows.push({ key: 'm' + m.id, m });
  }
  const can = !!text.trim() && !busy;

  return (
    <div ref={page} className="pg-help" style={{ width: '390px', height: 'var(--sh)' }}>
      <header className="pg-help-head">
        <button type="button" onClick={onBack} aria-label="Back" className="press pg-help-back">
          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1B1830" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 6l-6 6 6 6" />
          </svg>
        </button>
        <span className="pg-help-avatar" aria-hidden="true">
          <HelpIcon size={22} />
        </span>
        <div className="pg-help-who-box">
          <h1 className="pg-help-title">Help &amp; support</h1>
          <span className="pg-help-sub">Prime team · usually replies within a day</span>
        </div>
      </header>

      <div ref={list} className="pg-help-list" role="log" aria-label="Messages" aria-live="polite">
        <div className="pg-help-msg them">
          <span className="pg-help-body">Hi 👋 Got a problem or a question? Write it below and we’ll reply here. Tell us which game and what you saw.</span>
        </div>
        {msgs === null ? (
          <p className="pg-help-note">{failed ? 'You’re offline. Your messages show up when you’re back online.' : 'Loading your messages…'}</p>
        ) : (
          rows.map((r) =>
            r.day ? (
              <span key={r.key} className="pg-help-day">
                {r.day}
              </span>
            ) : r.m ? (
              <div key={r.key} className={'pg-help-msg ' + (r.m.mine ? 'me' : 'them')}>
                {!r.m.mine ? <span className="pg-help-who">Prime</span> : null}
                <span className="pg-help-body">{r.m.body}</span>
                <span className="pg-help-at">{new Date(r.m.at).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}</span>
              </div>
            ) : null,
          )
        )}
      </div>

      <div className="pg-help-bar" style={{ paddingBottom: `${12 + kb}px` }}>
        {err ? (
          <span className="pg-help-err" role="alert">
            {err}
          </span>
        ) : null}
        <div className="pg-help-compose">
          <label htmlFor="help-text" className="vh">
            Your message
          </label>
          <textarea
            id="help-text"
            ref={box}
            rows={1}
            maxLength={1000}
            placeholder="Type a message…"
            value={text}
            onChange={(e) => (setText(e.target.value), setErr(''))}
          />
          <button type="button" className="pg-help-send press" disabled={!can} onClick={send} aria-label={busy ? 'Sending' : 'Send message'}>
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 19V5M5 12l7-7 7 7" />
            </svg>
          </button>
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
