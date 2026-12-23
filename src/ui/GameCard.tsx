// The game card (spec §6.4–6.6): a portrait card summing up a session, on a
// sheet over Home, with Share and Download.
import { useEffect, useRef, useState } from 'react';
import { Avatar, AVATAR_TINT } from './Avatar';
import { useLocation } from 'react-router';
import { takeCard, type Session } from '../app/session';
import { useData } from '../app/store/store';
import { holdPopups } from '../app/popups';
import { holdUpdates } from '../app/update';
import { cardPng, download, sharePng } from '../app/share';
import { inviteLink } from '../app/invite';
import './gamecard.css';

const GAME_NAME: Record<string, string> = { guessing: 'Guessing', xo: 'XO', walls: 'Walls' };
const LEVEL: Record<string, string> = { easy: 'Easy', medium: 'Medium', hard: 'Hard' };

export interface CardText {
  title: string;
  under: string;
  game: string;
  modeLine: string;
  winner: { avatar: number; name: string; badge: string; tone: 'green' | 'grey' };
  me: string;
  them: string;
  w: number;
  l: number;
  dots: Session['rounds'][number]['result'][];
  sub: string;
  statNum?: string;
  statText: string;
  points: number;
  zero: boolean;
  message: string;
}

const s = (n: number, one: string, many = one + 's') => `${n} ${n === 1 ? one : many}`;

function longestRun(rs: Session['rounds']) {
  let best = 0, cur = 0;
  for (const r of rs) {
    cur = r.result === 'win' ? cur + 1 : 0;
    best = Math.max(best, cur);
  }
  return best;
}

/** All the words on the card and its sheet, from a session. */
export function cardText(ss: Session, me: { username: string; avatar: number }): CardText {
  const game = GAME_NAME[ss.game] ?? ss.game;
  const rs = ss.rounds;
  const n = rs.length;
  const w = rs.filter((r) => r.result === 'win').length;
  const l = rs.filter((r) => r.result === 'loss').length;
  const draws = rs.filter((r) => r.result === 'draw').length;
  const points = rs.reduce((a, r) => a + r.points, 0);
  const at = '@' + me.username;
  const friend = ss.opponent === 'cpu' ? null : ss.opponent;
  const them = friend ? '@' + friend.username : 'Computer';
  const lv = ss.level ? LEVEL[ss.level] ?? ss.level : '';

  let statNum: string | undefined;
  let statText: string;
  if (ss.game === 'xo') [statNum, statText] = [String(longestRun(rs)), ' in a row'];
  else if (ss.game === 'walls') [statNum, statText] = [String(rs.reduce((a, r) => a + (r.stat ?? 0), 0)), ' walls'];
  else {
    const t = rs.map((r) => r.stat).filter((x): x is number => typeof x === 'number');
    [statNum, statText] = [t.length ? String(Math.min(...t)) : '–', ' best'];
  }
  const drawPart = draws ? s(draws, 'draw') + ' · ' : '';

  if (friend && ss.leftEarly) {
    return {
      title: 'You left the game',
      under: `${them} wins the game. Here’s how it went.`,
      game,
      modeLine: 'Online with a friend · left early',
      winner: { avatar: friend.avatar, name: them, badge: 'Left early', tone: 'grey' },
      me: at, them, w, l, dots: rs.map((r) => r.result),
      sub: `${s(n, 'round')} played`,
      statText: `${them} wins · you left`,
      // the points from rounds you finished stay; leaving shows in ink
      points,
      zero: true,
      message: `Rematch, ${them}? I had to dash.`,
    };
  }
  if (friend && ss.friendLeft && ss.friendLeftMid !== false) {
    return {
      title: `You win! ${them} left`,
      under: 'Your game card. Show it off.',
      game,
      modeLine: `Online with a friend · ${them} left`,
      winner: { avatar: me.avatar, name: at, badge: '🏆 Winner', tone: 'green' },
      me: at, them, w, l, dots: rs.map((r) => r.result),
      sub: drawPart + s(n, 'round'),
      statText: `${them} left the game`,
      points, zero: points <= 0,
      message: `${them} left our ${game} game, so I win. Rematch?`,
    };
  }
  if (friend) {
    const won = w > l, lost = w < l;
    return {
      title: won ? `You beat ${them}!` : `Nice session, ${at}!`,
      under: 'Your game card. Show it off.',
      game,
      modeLine: ss.friendLeft ? `Online with a friend · ${them} left` : 'Online with a friend',
      winner: lost
        ? { avatar: friend.avatar, name: them, badge: '🏆 Winner', tone: 'green' }
        : { avatar: me.avatar, name: at, badge: won ? '🏆 Winner' : 'Draw', tone: won ? 'green' : 'grey' },
      me: at, them, w, l, dots: rs.map((r) => r.result),
      sub: drawPart + s(n, 'round'),
      statNum, statText, points, zero: points <= 0,
      message: won
        ? `I beat ${them} ${w}–${l} at ${game}. Your turn?`
        : lost
          ? `${them} beat me ${l}–${w} at ${game}. Rematch?`
          : `${them} and I tied ${w}–${l} at ${game}. Decider?`,
    };
  }
  const guess = ss.game === 'guessing';
  const unfinished = !!ss.unfinished;
  return {
    title: unfinished ? 'Game summary' : `Nice session, ${at}!`,
    under: unfinished ? 'Your last round didn’t count. The rest did.' : 'Your game card. Show it off.',
    game,
    modeLine: (guess ? 'Solo' : 'Vs computer') + (lv ? ` · ${lv}` : ''),
    winner: { avatar: me.avatar, name: at, badge: `🏆 ${guess ? 'Found' : 'Won'} ${w} of ${n}`, tone: w > 0 ? 'green' : 'grey' },
    me: at, them, w, l, dots: rs.map((r) => r.result),
    sub: drawPart + s(n, 'round') + (unfinished ? ' finished' : ''),
    statNum: unfinished ? undefined : statNum,
    statText: unfinished ? 'Last round not counted' : statText,
    points, zero: points <= 0,
    message: guess ? `I found ${w} of ${n} numbers in Guessing. Beat that?` : `I won ${w} of ${n} at ${game}. Can you do better?`,
  };
}

function Sparkle({ x, y, size, o }: { x: number; y: number; size: number; o: number }) {
  return (
    <svg className="pg-gc-spark" aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" style={{ left: x, top: y, opacity: o }}>
      <path d="M12 2 L14 10 L22 12 L14 14 L12 22 L10 14 L2 12 L10 10 Z" fill="#FFFFFF" />
    </svg>
  );
}

export function GameCardView({ t, cardRef }: { t: CardText; cardRef?: React.Ref<HTMLDivElement> }) {
  return (
    <div ref={cardRef} className="pg-gc-card" role="img" aria-label={`Game card: ${t.game}, ${t.me} ${t.w}, ${t.them} ${t.l}, +${t.points} pts`}>
      <div className="pg-gc-top">
        <Sparkle x={18} y={12} size={14} o={0.9} />
        <Sparkle x={40} y={42} size={9} o={0.6} />
        <Sparkle x={250} y={12} size={16} o={0.85} />
        <Sparkle x={230} y={44} size={10} o={0.55} />
        <small>GAME SUMMARY</small>
        <b>{t.game}</b>
        <span>{t.modeLine}</span>
      </div>
      <div className="pg-gc-win">
        <span className="pg-gc-av" style={{ background: AVATAR_TINT[t.winner.avatar] ?? '#EEEAFE' }}>
          <Avatar i={t.winner.avatar} size={54} />
        </span>
        <span className="pg-gc-name">{t.winner.name}</span>
        <span className={'pg-gc-badge ' + t.winner.tone}>{t.winner.badge}</span>
      </div>
      <div className="pg-gc-strip">
        <span>{t.me}</span>
        <span className="pg-gc-score">
          {t.w}
          <i>–</i>
          {t.l}
        </span>
        <span>{t.them}</span>
      </div>
      <div className="pg-gc-dots">
        <div aria-label="Round results">
          {t.dots.slice(-40).map((d, i) => (
            <span key={i} className={'pg-gc-dot ' + d} />
          ))}
        </div>
        <span>{t.sub}</span>
      </div>
      <div className="pg-gc-foot">
        <span>
          {t.statNum !== undefined ? <b>{t.statNum}</b> : null}
          {t.statText}
        </span>
        <span className={'pts' + (t.zero ? ' zero' : '')}>+{t.points} pts</span>
      </div>
    </div>
  );
}

/** The sheet over Home. */
export function GameCardSheet({ session, me, onClose }: { session: Session; me: { username: string; avatar: number }; onClose: () => void }) {
  const t = cardText(session, me);
  const card = useRef<HTMLDivElement>(null);
  const [shared, setShared] = useState(false);
  const [saved, setSaved] = useState(false);
  useEffect(() => {
    holdPopups(true);
    holdUpdates(true);
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      holdPopups(false);
      holdUpdates(false);
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);
  const day = new Date().toISOString().slice(0, 10);
  const file = `prime-${session.game}-${day}.png`;
  const png = () => (card.current ? cardPng(card.current, { width: 1080 }) : Promise.resolve(null));
  return (
    <div className="pg-gc">
      <div className="pg-gc-scrim" aria-hidden="true" onClick={onClose} />
      <div className="pg-gc-sheet" role="dialog" aria-modal="true" aria-label={t.title}>
        <span className="pg-gc-grab" aria-hidden="true" />
        <div className="pg-gc-head">
          <div>
            <h2 className="pg-gc-title">{t.title}</h2>
            <p className="pg-gc-under">{t.under}</p>
          </div>
          <button className="pg-gc-x" aria-label="Close" onClick={onClose}>
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1B1830" strokeWidth="2.2" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        <GameCardView t={t} cardRef={card} />
        <div className="pg-gc-msg">
          <span aria-hidden="true">💬</span>
          <span>
            {`“${t.message}” `}
            <em>+ your invite link</em>
          </span>
        </div>
        <div className="pg-gc-btns">
          <button
            style={{ background: shared ? '#E3F7EA' : '#1B1830', color: shared ? '#157A43' : '#FFFFFF' }}
            onClick={async () => {
              const r = await sharePng(await png(), file, t.message, inviteLink(me.username, 'receipt'));
              if (r === 'shared') setShared(true);
              if (r === 'saved') setSaved(true);
            }}
          >
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 15V3M7 8l5-5 5 5M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6" />
            </svg>
            {shared ? 'Shared ✓' : 'Share'}
          </button>
          <button
            style={{ background: saved ? '#E3F7EA' : '#FFFFFF', color: saved ? '#157A43' : '#1B1830' }}
            onClick={async () => {
              const b = await png();
              if (b) {
                download(b, file);
                setSaved(true);
              }
            }}
          >
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 3v12M7 10l5 5 5-5M5 21h14" />
            </svg>
            {saved ? 'Saved ✓' : 'Download'}
          </button>
        </div>
      </div>
    </div>
  );
}

/** The game card on a Play online screen, after "Back to Play online" from a live game. */
export function LobbyCard() {
  const loc = useLocation();
  const d = useData();
  const [card, setCard] = useState(() => ((loc.state as { card?: boolean } | null)?.card ? takeCard() : null));
  if (!card) return null;
  return (
    <GameCardSheet session={card} me={{ username: d.profile.username ?? d.profile.name ?? 'you', avatar: d.profile.avatar }} onClose={() => setCard(null)} />
  );
}
