import { useLocation, useNavigate } from 'react-router';
import { Logo, mascot } from '../shell/ui';

const X = () => (
  <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
);
const O = () => (
  <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" aria-hidden="true"><circle cx="12" cy="12" r="7.5" /></svg>
);

export function Welcome() {
  const navigate = useNavigate();
  const location = useLocation();
  const next = (location.state as { next?: string } | null)?.next ?? '/';
  return (
    <div className="screen welcome">
      <Logo size="lg" />
      <div className="w-hero" aria-hidden="true">
        <span className="w-circle" />
        <img className="w-mascot a-float" src={mascot()} alt="" />
        <span className="w-shadow" />
        <span className="w-tile a-drift" style={{ ['--r' as string]: '-10deg', left: 0, top: '10%', width: 62, height: 62, borderRadius: 17, background: 'var(--accent)', color: '#fff', fontSize: 37 }}>7</span>
        <span className="w-tile a-drift" style={{ ['--r' as string]: '8deg', right: 4, top: '2%', width: 58, height: 58, borderRadius: 16, background: '#fff', color: '#000', animationDelay: '.5s' }}><X /></span>
        <span className="w-tile a-drift" style={{ ['--r' as string]: '-6deg', right: 0, top: '63%', width: 56, height: 56, borderRadius: 16, background: 'var(--accent)', color: '#fff', animationDelay: '1s' }}><O /></span>
        <span className="w-tile a-drift" style={{ ['--r' as string]: '10deg', left: 10, top: '67%', width: 50, height: 50, borderRadius: 14, background: '#fff', color: 'var(--accent-dark)', fontSize: 30, animationDelay: '1.5s' }}>?</span>
      </div>
      <h1 className="w-title">
        All your games
        <br />
        <span>in one box</span>
      </h1>
      <p className="w-text">Play Guessing, XO and more games. Just type your name to start.</p>
      <div className="w-actions">
        <button type="button" className="btn btn-primary a-pulse" onClick={() => navigate(next, { state: { fromWelcome: true } })}>
          GET STARTED
        </button>
        <p className="small-note" style={{ marginTop: 14 }}>No email or password needed.</p>
      </div>
    </div>
  );
}
