import { useEffect, useLayoutEffect, type ReactNode } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router';
import { useData } from './store/store';
import { setNavigator } from '../ui/go';
import { applySettings, fitRoute } from '../ui/frame';
import { setPlace, startStats } from './stats';
import { setUpdateCalm } from './update';
import { Founder } from '../screens/founder';
import { EmailLinkSheet } from '../ui/EmailLinkSheet';
import { LEADERBOARD } from './features';
import { InstallSheet } from '../ui/InstallSheet';
import { Home, NameScreen, Scores, Settings, Splash } from '../screens/app';
import { Invite } from '../screens/invite';
import { GuessOnline, Room, XoOnline } from '../screens/online';
import { GuessLose, GuessOnlinePlay, GuessPlay, GuessSettings, GuessStart, GuessWin } from '../screens/guessing';
import { XWho, XoGame, XoOnlinePlay, XoSettings } from '../screens/xo';
import { WallsGame, WallsOnline, WallsOnlinePlay, WallsSettings, WallsStart } from '../screens/walls';
import { GameLeaderboard, History, Leaderboard, PointsInfo } from '../screens/points';
import { ChallengeInfo } from '../screens/challenge';
import { Help } from '../screens/help';

const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/';

export default function App() {
  return (
    <BrowserRouter basename={basename}>
      <Shell />
    </BrowserRouter>
  );
}

/** Screens that need a username first send players without one (new, or from before usernames) to pick one. */
function Named({ children }: { children: ReactNode }) {
  const d = useData();
  return d.profile.username ? <>{children}</> : <Navigate to="/name" replace />;
}

function Shell() {
  const d = useData();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  useEffect(() => setNavigator((to) => navigate(to)), [navigate]);
  useEffect(() => applySettings(d.settings), [d.settings]);
  useEffect(() => startStats(), []);
  useLayoutEffect(() => fitRoute(pathname), [pathname]);
  useEffect(() => setPlace(pathname), [pathname]);
  useEffect(() => setUpdateCalm(pathname), [pathname]);
  useEffect(() => {
    window.scrollTo(0, 0);
    // Keep the home address as /<repo>/ (with the slash) so it stays inside the offline cache's scope.
    const base = import.meta.env.BASE_URL;
    if (base !== '/' && window.location.pathname === base.replace(/\/$/, '')) {
      window.history.replaceState(window.history.state, '', base + window.location.search + window.location.hash);
    }
  }, [pathname]);

  const n = (el: ReactNode) => <Named>{el}</Named>;
  return (
    <>
      <Routes>
        <Route index element={<Splash />} />
        <Route path="/welcome" element={<Navigate to="/name" replace />} />
        <Route path="/name" element={<NameScreen />} />
        <Route path="/home" element={n(<Home />)} />
        <Route path="/scores" element={n(<Scores />)} />
        <Route path="/settings" element={n(<Settings />)} />
        <Route path="/invite" element={n(<Invite />)} />
        <Route path="/room" element={n(<Room />)} />
        <Route path="/join/:code" element={n(<Room />)} />
        <Route path="/play/guessing" element={n(<GuessStart />)} />
        <Route path="/play/guessing/play" element={n(<GuessPlay />)} />
        <Route path="/play/guessing/won" element={n(<GuessWin />)} />
        <Route path="/play/guessing/lost" element={n(<GuessLose />)} />
        <Route path="/play/guessing/settings" element={n(<GuessSettings />)} />
        <Route path="/play/guessing/online" element={n(<GuessOnline />)} />
        <Route path="/play/guessing/online/:code" element={n(<GuessOnlinePlay />)} />
        <Route path="/play/xo" element={n(<XWho />)} />
        <Route path="/play/xo/game" element={n(<XoGame />)} />
        <Route path="/play/xo/settings" element={n(<XoSettings />)} />
        <Route path="/play/xo/online" element={n(<XoOnline />)} />
        <Route path="/play/xo/online/:code" element={n(<XoOnlinePlay />)} />
        <Route path="/play/walls" element={n(<WallsStart />)} />
        <Route path="/play/walls/game" element={n(<WallsGame />)} />
        <Route path="/play/walls/settings" element={n(<WallsSettings />)} />
        <Route path="/play/walls/online" element={n(<WallsOnline />)} />
        <Route path="/play/walls/online/:code" element={n(<WallsOnlinePlay />)} />
        {LEADERBOARD ? (
          <>
            <Route path="/leaderboard" element={n(<Leaderboard />)} />
            <Route path="/leaderboard/guessing" element={n(<GameLeaderboard game="guessing" />)} />
            <Route path="/leaderboard/xo" element={n(<GameLeaderboard game="xo" />)} />
            <Route path="/leaderboard/walls" element={n(<GameLeaderboard game="walls" />)} />
          </>
        ) : (
          <Route path="/leaderboard/*" element={<Navigate to="/scores" replace />} />
        )}
        <Route path="/history" element={n(<History />)} />
        <Route path="/points" element={n(<PointsInfo />)} />
        <Route path="/challenge" element={n(<ChallengeInfo />)} />
        <Route path="/help" element={n(<Help />)} />
        <Route path="/founder" element={<Founder />} />
        <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
      <InstallSheet />
      <EmailLinkSheet />
    </>
  );
}
