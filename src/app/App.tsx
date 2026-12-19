import { Suspense, useEffect, useRef } from 'react';
import { BrowserRouter, Navigate, Outlet, Route, Routes, useLocation, useNavigate, useParams } from 'react-router';
import { findGame } from '../games/registry';
import { useData, useProfile } from './store/store';
import { NameSheet } from './shell/NameSheet';
import { TabBar } from './shell/TabBar';
import { Welcome } from './screens/Welcome';
import { Games } from './screens/Games';
import { Scores } from './screens/Scores';
import { Settings } from './screens/Settings';
import { Friends } from './screens/Friends';

const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/';

export default function App() {
  return (
    <BrowserRouter basename={basename}>
      <Shell />
    </BrowserRouter>
  );
}

/** Applies shared settings to <html> so every game follows them. */
function useHtmlSettings() {
  const d = useData();
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.motion = d.settings.animations ? 'on' : 'off';
    root.dataset.text = d.settings.textSize;
  }, [d.settings.animations, d.settings.textSize]);
}

function Shell() {
  useHtmlSettings();
  const profile = useProfile();
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    // Keep the home address as /<repo>/ (with the slash) so it stays inside the offline cache's scope.
    const base = import.meta.env.BASE_URL;
    if (base !== '/' && window.location.pathname === base.replace(/\/$/, '')) {
      window.history.replaceState(window.history.state, '', base + window.location.search + window.location.hash);
    }
  }, [pathname]);

  return (
    <>
      <Routes>
        <Route path="/welcome" element={<Welcome />} />
        <Route element={<TabLayout />}>
          <Route index element={<HomeGate />} />
          <Route path="scores" element={<Scores />} />
          <Route path="settings" element={<Settings />} />
        </Route>
        <Route path="/friends" element={<Friends />} />
        <Route path="/join/:code" element={<Friends />} />
        <Route path="/play/:gameId/*" element={<GameHost />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      {/* First open: the name sheet sits over the page and can't be closed until a name is saved. */}
      {!profile.name && pathname !== '/welcome' && <NameSheet onSave={profile.setName} />}
    </>
  );
}

function TabLayout() {
  return (
    <>
      <Outlet />
      <TabBar />
    </>
  );
}

function HomeGate() {
  const { name } = useProfile();
  const location = useLocation();
  const fromWelcome = (location.state as { fromWelcome?: boolean } | null)?.fromWelcome;
  if (!name && !fromWelcome) return <Navigate to="/welcome" replace />;
  return <Games />;
}

function GameHost() {
  const { gameId } = useParams();
  // A fresh frame per game, so "back" always returns to where that game was opened from.
  return <GameFrame key={gameId} gameId={gameId} />;
}

function GameFrame({ gameId }: { gameId: string | undefined }) {
  const game = findGame(gameId);
  const location = useLocation();
  const navigate = useNavigate();
  const from = useRef<string>((location.state as { from?: string } | null)?.from ?? '/');
  if (!game) return <Navigate to="/" replace />;
  const GameRoutes = game.routes;
  return (
    <Suspense fallback={<div className="screen loading" role="status">Loading…</div>}>
      <GameRoutes onExit={() => navigate(from.current)} />
    </Suspense>
  );
}
