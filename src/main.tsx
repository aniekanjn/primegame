import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/lilita-one/400.css';
import '@fontsource/instrument-sans/400.css';
import '@fontsource/instrument-sans/500.css';
import '@fontsource/instrument-sans/600.css';
import '@fontsource/instrument-sans/700.css';
import './styles/tokens.css';
import './styles/app.css';
import { initStore } from './app/store/store';
import { GAME_IDS } from './games/registry';
import App from './app/App';

const data = initStore(GAME_IDS);
// Apply saved motion / text size before the first paint.
document.documentElement.dataset.motion = data.settings.animations ? 'on' : 'off';
document.documentElement.dataset.text = data.settings.textSize;

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
