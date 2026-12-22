// Invite friends (spec §6.3): share picture, message, link, channels and the
// "Your invites" tally from the server.
import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router';
import { InviteView } from '../views/Invite';
import { useProfile } from '../app/store/store';
import { REFERRAL_POINTS, inviteLink, myInvites, type Invites, type Src } from '../app/invite';
import { cardPng, copy, download, sharePng, shareText } from '../app/share';
import { AVATAR_TINT } from '../ui/Avatar';

export const INVITE_MSG = 'I’m playing Prime Games 🎮 Guessing, XO and Walls, free. I bet you can’t beat me 😎 Tap my link and play me:';

const names = (l: string[]) => (l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' and ' + l[l.length - 1]);

/** "Copied ✓" for 2 s. */
function useFlash(): [boolean, () => void] {
  const [on, setOn] = useState(false);
  const t = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(t.current), []);
  return [
    on,
    () => {
      setOn(true);
      window.clearTimeout(t.current);
      t.current = window.setTimeout(() => setOn(false), 2000);
    },
  ];
}

export function Invite() {
  const navigate = useNavigate();
  const profile = useProfile();
  const u = profile.username ?? 'player';
  const [msg, setMsg] = useState(INVITE_MSG);
  const [stats, setStats] = useState<Invites | null>(null);
  const [msgDone, flashMsg] = useFlash();
  const [linkDone, flashLink] = useFlash();
  const [saved, flashSaved] = useFlash();
  const [toast, setToast] = useState('');
  const card = useRef<HTMLDivElement>(null);
  useEffect(() => {
    void myInvites().then(setStats);
  }, []);
  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(''), 2600);
    return () => window.clearTimeout(t);
  }, [toast]);

  const file = `prime-invite-${u}.png`;
  const png = () => (card.current ? cardPng(card.current, { frame: { w: 1080, h: 1350, bg: '#3B2F8F' } }) : Promise.resolve(null));
  const text = (src: Src) => `${msg.trim()} ${inviteLink(u, src)}`;
  const open = (url: string) => window.open(url, '_blank', 'noopener');

  const save = async () => {
    const b = await png();
    if (!b) return setToast('Couldn’t make the picture. Try again.');
    download(b, file);
    flashSaved();
  };
  const latest = stats?.latest ?? [];
  const back = () => {
    const idx = (window.history.state as { idx?: number } | null)?.idx ?? 0;
    if (idx > 0) navigate(-1);
    else navigate('/settings');
  };
  return (
    <InviteView
      v={{
        u,
        U: u.toUpperCase(),
        cardRef: card,
        msg,
        onMsg: (e: React.ChangeEvent<HTMLTextAreaElement>) => setMsg(e.target.value.slice(0, 280)),
        msgLabel: msgDone ? 'Copied ✓' : 'Copy',
        msgFg: msgDone ? '#157A43' : '#4B3FA8',
        copyMsg: async () => (await copy(text('copy'))) && flashMsg(),
        linkShort: inviteLink(u).replace(/^https?:\/\//, ''),
        linkLabel: linkDone ? 'Copied ✓' : 'Copy',
        linkBg: linkDone ? '#E3F7EA' : '#1B1830',
        linkFg: linkDone ? '#157A43' : '#FFFFFF',
        copyLink: async () => (await copy(inviteLink(u, 'copy'))) && flashLink(),
        saveLabel: saved ? 'Image saved ✓' : 'Download image',
        saveBg: saved ? '#E3F7EA' : '#FFFFFF',
        saveFg: saved ? '#157A43' : '#1B1830',
        save,
        shareWa: () => open('https://wa.me/?text=' + encodeURIComponent(text('wa'))),
        shareX: () => open('https://twitter.com/intent/tweet?text=' + encodeURIComponent(text('x'))),
        shareIg: async () => {
          const r = await sharePng(await png(), file, msg.trim(), inviteLink(u, 'ig'));
          if (r === 'saved') setToast('Picture saved. Post it on Instagram and add your link.');
          if (r === 'failed') setToast('Couldn’t make the picture. Try again.');
        },
        shareMore: async () => {
          if (!(await shareText(msg.trim(), inviteLink(u, 'share')))) {
            if (await copy(text('share'))) setToast('Message and link copied. Paste them anywhere.');
          }
        },
        opened: stats ? stats.opened : '–',
        joined: stats ? stats.joined : '–',
        ptsLabel: stats ? `+${stats.points}` : '–',
        latest: latest.map((p) => ({ avatar: p.avatar, bg: AVATAR_TINT[p.avatar] ?? '#F5F5F7' })),
        latestText: names(latest.map((p) => '@' + p.username)) + ' joined from your link',
        emptyText: stats
          ? `No one yet. You get +${REFERRAL_POINTS} pts when a friend plays their first game.`
          : 'Connect to the internet to see who joined.',
        on: { Settings: back },
        overlay: toast ? (
          <div role="status" style={{ position: 'absolute', left: 20, right: 20, bottom: 30, zIndex: 70, padding: '12px 16px', borderRadius: 18, background: '#1B1830', color: '#FFFFFF', fontSize: 14, fontWeight: 600, textAlign: 'center', boxShadow: '0 10px 24px rgba(27,24,48,.25)' }}>
            {toast}
          </div>
        ) : null,
      }}
    />
  );
}
