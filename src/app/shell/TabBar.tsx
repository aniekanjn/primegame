import { Link, useLocation } from 'react-router';
import { GearIcon, GridIcon, TrophyIcon } from './Icons';

const TABS = [
  { to: '/', label: 'Games', Icon: GridIcon },
  { to: '/scores', label: 'Scores', Icon: TrophyIcon },
  { to: '/settings', label: 'Settings', Icon: GearIcon },
];

export function TabBar() {
  const { pathname } = useLocation();
  return (
    <nav aria-label="Main" className="tabbar">
      {TABS.map(({ to, label, Icon }) => {
        const on = pathname === to;
        return (
          <Link key={to} to={to} className={`tab ${on ? 'on' : ''}`} aria-current={on ? 'page' : undefined}>
            <span className="tab-pill"><Icon size={24} /></span>
            <span className="tab-label">{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
