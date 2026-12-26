// A tapped email link (instead of typing the code) opens Prime with a sign-in
// token. This finishes what the code would have done: save the email to this
// username (Settings) or bring the username back (new phone).
import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router';
import { Sheet } from './Sheet';
import { linkRecovery, recoverPlayer, takeEmailLink } from '../app/auth';
import { getData, setUsername } from '../app/store/store';
import { holdPopups } from '../app/popups';

type Shown = { icon: string; title: string; text: string; go?: boolean };

const NONE =
  'No username is saved with this email yet. On the phone or browser where you play, open Settings → Keep your username safe, add this email, then try again.';

export function EmailLinkSheet() {
  const navigate = useNavigate();
  const [shown, setShown] = useState<Shown | null>(null);
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    const l = takeEmailLink();
    if (!l) return;
    holdPopups(true);
    if (l.error || !l.token) {
      setShown({ icon: '⏰', title: 'That link has expired', text: 'Email links work once and only for a short time. Ask for a new code and type it in.' });
      return;
    }
    const token = l.token;
    const p = getData().profile;
    const mode = l.mode ?? (p.username ? 'link' : 'recover');
    setShown({ icon: '✉️', title: 'Checking your email…', text: 'One moment.' });
    (async () => {
      try {
        if (mode === 'link' && p.username) {
          const r = await linkRecovery(token, p.deviceId);
          if (r.ok) setShown({ icon: '✅', title: 'Email saved', text: `On a new phone, tap “Already have a username?” and use this email to get @${p.username} back.` });
          else if (r.error === 'email_used') setShown({ icon: '✉️', title: 'Email already used', text: 'This email already belongs to another username. Use a different email.' });
          else throw new Error(r.error);
        } else {
          const r = await recoverPlayer(token);
          if (r.id && r.username) {
            if (r.id !== p.deviceId) setUsername(r.username, r.id, r.avatar ?? 0);
            setShown({ icon: '✅', title: `Welcome back, @${r.username}`, text: 'Your username, points and streak are on this phone.', go: true });
          } else if (r.error === 'none') setShown({ icon: '✉️', title: 'No username found', text: NONE });
          else throw new Error(r.error);
        }
      } catch {
        setShown({ icon: '⚠️', title: 'Something went wrong', text: 'Check your internet, then ask for a new code and type it in.' });
      }
    })();
  }, []);

  if (!shown) return null;
  const busy = shown.title.startsWith('Checking');
  const close = () => {
    setShown(null);
    holdPopups(false);
    if (shown.go) navigate('/home', { replace: true });
  };
  return (
    <Sheet label={shown.title} onClose={busy ? undefined : close}>
      <span aria-hidden="true" style={{ fontSize: 40, marginTop: 4 }}>
        {shown.icon}
      </span>
      <h2 className="pg-sh-t">{shown.title}</h2>
      <p className="pg-sh-p">{shown.text}</p>
      {busy ? null : (
        <button className="pg-sh-btn" onClick={close}>
          {shown.go ? 'Let’s play' : 'OK'}
        </button>
      )}
    </Sheet>
  );
}
