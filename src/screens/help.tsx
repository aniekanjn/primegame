// Help & support (/help): opened from Settings and the round button on the Leaderboard.
import { HelpPage } from '../ui/Help';
import { useBack } from './points';

export function Help() {
  const back = useBack('/settings');
  return <HelpPage onBack={back} />;
}
