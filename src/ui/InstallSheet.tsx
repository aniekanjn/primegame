import { useEffect, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { useLocation } from 'react-router';
import {
  alreadyHave,
  askedThisVisit,
  chromeIntentUrl,
  device,
  markAsked,
  markHave,
  startedAt,
  promptInstall,
  useInstall,
} from '../app/install';
import { usePopupsHeld } from '../app/popups';
import './install.css';

/**
 * The "Install Prime Games" pop-up. Until the app is installed it keeps coming
 * back: when someone opens the app in a browser (not the installed app), and
 * again after every finished game, on the next calm screen: Home, Scores,
 * Settings or a game's start page. Never over onboarding, a live game, a room
 * a friend is waiting in, or the founder page.
 */
const CALM = /^\/(home|scores|settings|leaderboard|invite|play\/(guessing|xo|walls)(\/settings)?)\/?$/;

const APP_LINK = () => new URL(import.meta.env.BASE_URL, window.location.origin).href;
const ICON = `${import.meta.env.BASE_URL}icons/icon-192.png`;

type Phase = 'ask' | 'installing' | 'copied';

export function InstallSheet() {
  const { pathname } = useLocation();
  const { way } = useInstall();
  const [open, setOpen] = useState(false);
  const [phase, setPhase] = useState<Phase>('ask');
  const first = useRef<HTMLButtonElement | HTMLAnchorElement | null>(null);
  const calm = CALM.test(pathname);
  const held = usePopupsHeld();

  // Decide when to show. Android Chrome can take a moment to say "installable",
  // so the menu steps wait until 2.5 s after the app opened; once that has passed
  // (say, behind the streak pop-up) they come up as quickly as anywhere else.
  useEffect(() => {
    if (open || !calm || held || !way || alreadyHave() || askedThisVisit()) return;
    const d = device();
    const wait = way === 'android' && !d.inApp ? Math.max(900, 2500 - (Date.now() - startedAt)) : 900;
    const t = window.setTimeout(() => {
      markAsked();
      setPhase('ask');
      setOpen(true);
    }, wait);
    return () => window.clearTimeout(t);
  }, [open, calm, held, way, pathname]);

  useEffect(() => {
    if (!open) return;
    const t = window.setTimeout(() => first.current?.focus({ preventScroll: true }), 60);
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('keydown', onKey);
    };
  }, [open, phase]);

  if (!open) return null;
  const close = () => setOpen(false);
  const have = () => {
    markHave();
    close();
  };
  const install = async () => {
    const yes = await promptInstall();
    if (yes) {
      setPhase('installing');
      window.setTimeout(close, 4000);
    } else close();
  };
  const copy = async () => {
    if (await copyText(APP_LINK())) setPhase('copied');
    else window.prompt('Copy this link', APP_LINK());
  };


  let title = 'Get Prime Games on your phone';
  let text: ReactNode =
    'Put it on your home screen. It opens in one tap, works without internet, and tells you when a new game lands.';
  let steps: ReactNode = null;
  let main: ReactNode = null;
  let extra: ReactNode = null;
  const notNow = (
    <button className="pg-inst-btn pg-inst-soft" onClick={close}>
      Not now
    </button>
  );
  const haveIt = (
    <button className="pg-inst-link" onClick={have}>
      I already have it
    </button>
  );

  if (phase === 'installing') {
    title = 'Installing…';
    text = 'Prime Games will be on your home screen in a moment. Next time, open it from there.';
    main = (
      <button ref={(el) => void (first.current = el)} className="pg-inst-btn pg-inst-main" onClick={close}>
        Done
      </button>
    );
  } else if (way === 'prompt') {
    main = (
      <button ref={(el) => void (first.current = el)} className="pg-inst-btn pg-inst-main" onClick={() => void install()}>
        <DownIcon />
        Install now
      </button>
    );
    extra = notNow;
  } else if (way === 'ios') {
    text = 'It takes three taps, and then it opens straight from your Home Screen.';
    steps = (
      <Steps>
        <li>
          Tap <ShareIcon /> <b>Share</b> in the browser bar
        </li>
        <li>
          Choose <PlusIcon /> <b>Add to Home Screen</b>
          <small>scroll down the list if you don’t see it</small>
        </li>
        <li>
          Tap <b>Add</b>
        </li>
      </Steps>
    );
    main = (
      <button ref={(el) => void (first.current = el)} className="pg-inst-btn pg-inst-main" onClick={close}>
        Got it
      </button>
    );
    extra = haveIt;
  } else if (way === 'android') {
    text = 'It takes two taps, and then it opens straight from your home screen.';
    steps = (
      <Steps>
        <li>
          Tap the menu <DotsIcon /> at the top of your browser
        </li>
        <li>
          Tap <b>Install app</b> or <b>Add to Home screen</b>
        </li>
        <li>
          Tap <b>Install</b>
        </li>
      </Steps>
    );
    main = (
      <button ref={(el) => void (first.current = el)} className="pg-inst-btn pg-inst-main" onClick={close}>
        Got it
      </button>
    );
    extra = haveIt;
  } else if (way === 'inapp-android') {
    title = 'Open in Chrome to install';
    text = 'Apps can’t be installed from inside this app’s browser. Open Prime in Chrome, then tap Install.';
    main = (
      <a ref={(el) => void (first.current = el)} className="pg-inst-btn pg-inst-main" href={chromeIntentUrl(APP_LINK())}>
        Open in Chrome
      </a>
    );
    extra = (
      <button className="pg-inst-btn pg-inst-soft" onClick={() => void copy()}>
        {phase === 'copied' ? 'Link copied' : 'Copy link'}
      </button>
    );
    extra = (
      <>
        {extra}
        <button className="pg-inst-link" onClick={close}>
          Not now
        </button>
      </>
    );
  } else if (way === 'inapp-ios') {
    title = 'Open in Safari to install';
    text = 'Apps can’t be installed from inside this app’s browser.';
    steps = (
      <Steps>
        <li>
          Tap <DotsIcon flat /> or <ShareIcon /> and choose <b>Open in Safari</b>
          <small>or copy the link below and paste it into Safari</small>
        </li>
        <li>
          In Safari, tap <ShareIcon /> then <b>Add to Home Screen</b>
        </li>
      </Steps>
    );
    main = (
      <button ref={(el) => void (first.current = el)} className="pg-inst-btn pg-inst-main" onClick={() => void copy()}>
        {phase === 'copied' ? 'Link copied. Paste it in Safari' : 'Copy link'}
      </button>
    );
    extra = notNow;
  }

  return createPortal(
    <div className="pg-inst">
      <div className="pg-inst-scrim" onClick={close} />
      <div role="dialog" aria-modal="true" aria-labelledby="pg-inst-title" className="pg-inst-sheet">
        <span aria-hidden="true" className="pg-inst-grab" />
        <div aria-hidden="true" className="pg-inst-art">
          <span className="pg-inst-glow" />
          <img src={ICON} alt="" width={84} height={84} className="pg-inst-icon" />
          <span className="pg-inst-badge">{phase === 'installing' ? <TickIcon /> : <DownIcon />}</span>
        </div>
        <h2 id="pg-inst-title" className="pg-inst-title">
          {title}
        </h2>
        <p className="pg-inst-text">{text}</p>
        {steps}
        <div className="pg-inst-actions">
          {main}
          {phase === 'installing' ? null : extra}
        </div>
      </div>
    </div>,
    document.body,
  );
}

/** Clipboard API first; in-app browsers often block it, so fall back to the old copy command. */
async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const t = document.createElement('textarea');
    t.value = text;
    t.setAttribute('readonly', '');
    t.style.cssText = 'position:fixed;top:0;left:0;opacity:0;font-size:16px';
    document.body.appendChild(t);
    t.select();
    t.setSelectionRange(0, text.length);
    let done = false;
    try {
      done = document.execCommand('copy');
    } catch {
      done = false;
    }
    t.remove();
    return done;
  }
}

function Steps({ children }: { children: ReactNode }) {
  return <ol className="pg-inst-steps">{children}</ol>;
}

const svg = {
  width: 18,
  height: 18,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2.2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const;

function DownIcon() {
  return (
    <svg aria-hidden="true" {...svg}>
      <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
    </svg>
  );
}
function TickIcon() {
  return (
    <svg aria-hidden="true" {...svg} strokeWidth={2.6}>
      <path d="M5 12.5l4.5 4.5L19 7" />
    </svg>
  );
}
function ShareIcon() {
  return (
    <span className="pg-inst-chip" role="img" aria-label="Share">
      <svg aria-hidden="true" {...svg} width={16} height={16} stroke="#0A84FF">
        <path d="M12 3v12M8 7l4-4 4 4M7 10H6a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-9a1 1 0 0 0-1-1h-1" />
      </svg>
    </span>
  );
}
function PlusIcon() {
  return (
    <span className="pg-inst-chip" aria-hidden="true">
      <svg {...svg} width={16} height={16}>
        <rect x="4" y="4" width="16" height="16" rx="4" />
        <path d="M12 8.5v7M8.5 12h7" />
      </svg>
    </span>
  );
}
function DotsIcon({ flat = false }: { flat?: boolean }) {
  return (
    <span className="pg-inst-chip" role="img" aria-label="menu">
      <svg aria-hidden="true" width={16} height={16} viewBox="0 0 24 24" fill="currentColor">
        {flat ? (
          <>
            <circle cx="5" cy="12" r="2" />
            <circle cx="12" cy="12" r="2" />
            <circle cx="19" cy="12" r="2" />
          </>
        ) : (
          <>
            <circle cx="12" cy="5" r="2" />
            <circle cx="12" cy="12" r="2" />
            <circle cx="12" cy="19" r="2" />
          </>
        )}
      </svg>
    </span>
  );
}
