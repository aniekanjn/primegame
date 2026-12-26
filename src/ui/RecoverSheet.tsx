// Email recovery sheet. mode 'link' (Settings): save an email for this username.
// mode 'recover' (Pick username): get a username back on a new phone.
import { useState } from 'react';
import { Sheet } from './Sheet';
import { EMAIL_RE, codeError, linkRecovery, recoverPlayer, sendCode, verifyCode } from '../app/auth';

type Step = 'email' | 'code' | 'done';

const ERR: Record<string, string> = {
  network: 'No connection. Check your internet and try again.',
  rate: 'Too many tries. Wait a minute, then try again.',
  wrong: 'That code didn’t work. Check it, or send a new one.',
  other: 'Something went wrong. Try again in a moment.',
  none: 'No username is saved with this email yet.',
  email_used: 'This email already belongs to another username.',
  no_username: 'Pick a username first.',
};

export function RecoverSheet({
  mode,
  player,
  onClose,
  onRecovered,
  onLinked,
}: {
  mode: 'link' | 'recover';
  player: string;
  onClose: () => void;
  onRecovered?: (p: { id: string; username: string; avatar: number }) => void;
  onLinked?: () => void;
}) {
  const [step, setStep] = useState<Step>('email');
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const [found, setFound] = useState<{ id: string; username: string; avatar: number } | null>(null);
  const okEmail = EMAIL_RE.test(email.trim());

  const send = async () => {
    if (!okEmail || busy) return;
    setBusy(true);
    setErr('');
    try {
      await sendCode(email, mode);
      setStep('code');
      setCode('');
    } catch (e) {
      setErr(ERR[codeError(e)]);
    }
    setBusy(false);
  };

  const check = async () => {
    const c = code.replace(/\D/g, '');
    if (c.length < 6 || busy) return; // 6 digits, or up to 8 if the project is set that way
    setBusy(true);
    setErr('');
    try {
      const token = await verifyCode(email, c);
      if (mode === 'link') {
        const r = await linkRecovery(token, player);
        if (r.error) setErr(ERR[r.error] ?? ERR.other);
        else {
          setStep('done');
          onLinked?.();
        }
      } else {
        const r = await recoverPlayer(token);
        if (r.error || !r.id || !r.username) setErr(ERR[r.error ?? 'other'] ?? ERR.other);
        else {
          setFound({ id: r.id, username: r.username, avatar: r.avatar ?? 0 });
          setStep('done');
        }
      }
    } catch (e) {
      setErr(ERR[codeError(e)]);
    }
    setBusy(false);
  };

  const title =
    step === 'done'
      ? mode === 'link'
        ? 'Email saved'
        : `Welcome back, @${found?.username}`
      : mode === 'link'
        ? 'Keep your username safe'
        : 'Get your username back';

  return (
    <Sheet label={title} onClose={busy ? undefined : onClose} closeX={step !== 'done'}>
      <span aria-hidden="true" style={{ fontSize: 40, marginTop: 4 }}>
        {step === 'done' ? '✅' : step === 'code' ? '📬' : '✉️'}
      </span>
      <h2 className="pg-sh-t">{title}</h2>
      {step === 'email' ? (
        <>
          <p className="pg-sh-p">
            {mode === 'link'
              ? 'Add your email. If you get a new phone, a code sent to it gets your username, points and streak back.'
              : 'Type the email you saved in Settings. We’ll send you a code.'}
          </p>
          <div className={'pg-sh-field' + (err ? ' bad' : '')}>
            <label htmlFor="rec-mail">Email</label>
            <input
              id="rec-mail"
              type="email"
              inputMode="email"
              autoComplete="email"
              autoCapitalize="none"
              spellCheck={false}
              value={email}
              onChange={(e) => setEmail(e.target.value.slice(0, 120))}
              onKeyDown={(e) => e.key === 'Enter' && send()}
            />
          </div>
          {err ? <span className="pg-sh-err" role="alert">{err}</span> : null}
          <button className="pg-sh-btn" disabled={!okEmail || busy} onClick={send}>
            {busy ? 'Sending…' : 'Send code'}
          </button>
        </>
      ) : step === 'code' ? (
        <>
          <p className="pg-sh-p">
            We sent a code to <b style={{ color: '#1B1830' }}>{email.trim().toLowerCase()}</b>. Type it here, or tap the link in the email. It can take a minute; check spam too.
          </p>
          <div className={'pg-sh-field' + (err ? ' bad' : '')}>
            <label htmlFor="rec-code">Code from the email</label>
            <input
              id="rec-code"
              className="code"
              inputMode="numeric"
              autoComplete="one-time-code"
              value={code}
              onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 8))}
              onKeyDown={(e) => e.key === 'Enter' && check()}
            />
          </div>
          {err ? <span className="pg-sh-err" role="alert">{err}</span> : null}
          <button className="pg-sh-btn" disabled={code.length < 6 || busy} onClick={check}>
            {busy ? 'Checking…' : 'Confirm'}
          </button>
          <button className="pg-sh-link" disabled={busy} onClick={() => { setStep('email'); setErr(''); }}>
            Use another email or send again
          </button>
        </>
      ) : (
        <>
          <p className="pg-sh-p">
            {mode === 'link'
              ? 'On a new phone, tap “Already have a username?” and use this email.'
              : 'Your username is back on this phone.'}
          </p>
          <button
            className="pg-sh-btn"
            onClick={() => (mode === 'recover' && found ? onRecovered?.(found) : onClose())}
          >
            {mode === 'recover' ? 'Let’s play' : 'Done'}
          </button>
        </>
      )}
    </Sheet>
  );
}
