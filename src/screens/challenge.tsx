// The ₦20,000 Challenge screens and the WhatsApp channel pop-up (23 Dec update).
import { LEADERBOARD } from '../app/features';
import { useEffect, useState, type ReactNode } from 'react';
import { useNavigate } from 'react-router';
import { ChallengeBanner, ChallengeCard, ChallengeShareSheet, type ChallengeVals } from '../ui/Challenge';
import { ChallengeInfoView } from '../views/ChallengeInfo';
import { useChallenge, type ChallengeView } from '../app/challenge';
import { cardPng, copy, download, sharePng } from '../app/share';
import { inviteLink } from '../app/invite';
import { at, getData, useData } from '../app/store/store';
import { holdPopups } from '../app/popups';
import { WhatsAppJoin } from '../ui/WhatsAppJoin';
import { TopReferrer } from '../ui/TopReferrer';
import { useBack } from './points';

const fmt = (n: number) => n.toLocaleString('en-US');
const SHARE_TEXT = '₦20,000 is up for grabs on Prime Games 🏆 You could win it just by playing free games. Start here:';

function vals(c: ChallengeView, openCh: () => void, claim: () => void): ChallengeVals {
  const s = c.s;
  const rank = s.rank ?? 0;
  const pts = s.points ?? 0;
  const first = rank === 1 && pts > 0;
  const won = !!(s.won?.performer || s.won?.referrer);
  const prize = s.won?.performer ? s.prizes?.performer ?? 15000 : s.prizes?.referrer ?? 5000;
  return {
    title: s.title ?? '₦20,000 Challenge',
    rank,
    // Only game points since the challenge started count; with none yet you aren't ranked.
    ranked: pts > 0,
    rankLabel: `#${rank}`,
    rankBig: pts > 0 ? `#${rank}` : '–',
    rankText: pts <= 0 ? 'Not ranked yet' : first ? 'You’re #1 🎉' : 'Challenge rank',
    toFirst: pts <= 0
      ? 'play a game to join'
      : first
        ? `${fmt(pts)} pts · top performer`
        : `${fmt(pts)} pts · ${fmt(s.to_first ?? 0)} to #1`,
    friends: s.friends ?? 0,
    friendsText: `Minimum of ${s.min_referrals ?? 5} referrals`,
    cdD: c.cdD,
    cdH: c.cdH,
    cdM: c.cdM,
    cdS: c.cdS,
    cdShort: c.cdShort,
    cdPoster: c.cdPoster,
    claimState: !c.ended ? 'locked' : won ? 'won' : 'ended',
    claimLabel: `Claim ${c.naira(prize)}`,
    claim,
    openCh,
  };
}

/** Home: the card under the streak card, while the challenge runs. */
export function ChallengeHome(): ReactNode {
  const c = useChallenge('home');
  if (!c) return null;
  return <ChallengeCard v={vals(c, () => undefined, () => undefined)} />;
}

const poster: { el: HTMLElement | null } = { el: null };
type Done = '' | 'shared' | 'saved' | 'copied';

/** Leaderboard: the banner, and the share sheet it opens. */
export function useChallengeBoard(): { banner: ReactNode; sheet: ReactNode } {
  const c = useChallenge('board');
  const navigate = useNavigate();
  const d = useData();
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState<Done>('');
  useEffect(() => {
    if (!open) return;
    holdPopups(true);
    return () => holdPopups(false);
  }, [open]);
  if (!c) return { banner: null, sheet: null };
  // Once it ends the Leaderboard goes back to normal; a winner keeps the card for Claim prize.
  if (c.ended && !c.s.won?.performer && !c.s.won?.referrer) return { banner: null, sheet: null };
  const u = d.profile.username ?? 'player';
  const link = inviteLink(u, 'challenge');
  const file = `prime-challenge-${u}.png`;
  const png = () => (poster.el ? cardPng(poster.el, { width: 1080 }) : Promise.resolve(null));
  const lu = new URL(link);
  const ok = (k: Done) => (done === k ? { bg: '#E3F7EA', fg: '#157A43' } : null);
  const show = (v: boolean) => {
    setOpen(v);
    setDone('');
  };
  const v = vals(c, () => show(true), () => navigate('/challenge'));
  return {
    banner: (
      <>
        <ChallengeBanner v={v} />
        {c.ended ? null : (
          <TopReferrer s={c.s} ended={false} onInvite={() => navigate('/invite')} onRules={() => navigate('/challenge')} />
        )}
      </>
    ),
    sheet: open ? (
      <ChallengeShareSheet
        v={{
          closeCh: () => show(false),
          posterRef: (el) => (poster.el = el),
          at: at(u),
          codeLabel: `CODE ${at(u).toUpperCase()}`,
          linkShort: (lu.pathname.replace(/^\/|\/$/g, '') || lu.host) + '/' + lu.search,
          cdPoster: c.cdPoster,
          chShare: async () => {
            const r = await sharePng(await png(), file, SHARE_TEXT, link);
            if (r === 'shared' || r === 'saved') setDone(r);
          },
          chShLabel: done === 'shared' ? 'Shared ✓' : 'Share to status or chat',
          chShBg: ok('shared')?.bg ?? '#1B1830',
          chShFg: ok('shared')?.fg ?? '#FFFFFF',
          chSave: async () => {
            const b = await png();
            if (b) {
              download(b, file);
              setDone('saved');
            }
          },
          chSvLabel: done === 'saved' ? 'Saved ✓' : 'Download',
          chSvBg: ok('saved')?.bg ?? '#F5F5F7',
          chSvFg: ok('saved')?.fg ?? '#1B1830',
          chCopy: async () => {
            if (await copy(`${SHARE_TEXT} ${link}`)) setDone('copied');
          },
          chCpLabel: done === 'copied' ? 'Copied ✓' : 'Copy link',
          chCpBg: ok('copied')?.bg ?? '#F5F5F7',
          chCpFg: ok('copied')?.fg ?? '#1B1830',
        }}
      />
    ) : null,
  };
}

/** /challenge · How it works. */
export function ChallengeInfo() {
  // Back goes back (not a new Leaderboard page), so Leaderboard's back doesn't loop here.
  const back = useBack(LEADERBOARD ? '/leaderboard' : '/scores');
  return <ChallengeInfoView v={{ on: { Leaderboard: back } }} />;
}

const SEEN = 'pg:channel-prompt-seen';
export const channelPromptSeen = () => {
  try {
    return localStorage.getItem(SEEN) === '1';
  } catch {
    return true;
  }
};
const markSeen = () => {
  try {
    localStorage.setItem(SEEN, '1');
  } catch {
    /* ignore */
  }
};
const ASK = 'pg:channel-prompt-due';
/** Name → Home: show the WhatsApp pop-up once, on the next Home. */
export function askChannelOnHome() {
  if (channelPromptSeen()) return;
  try {
    sessionStorage.setItem(ASK, '1');
  } catch {
    /* ignore */
  }
}
export function takeChannelPrompt(): boolean {
  try {
    if (sessionStorage.getItem(ASK) !== '1' || channelPromptSeen()) return false;
    sessionStorage.removeItem(ASK);
    return true;
  } catch {
    return false;
  }
}

export function ChannelPrompt({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    holdPopups(true);
    return () => holdPopups(false);
  }, []);
  const close = () => {
    markSeen();
    onClose();
  };
  return (
    <WhatsAppJoin
      name={at(getData().profile.username ?? getData().profile.name)}
      onFollow={close}
      onClose={close}
    />
  );
}
