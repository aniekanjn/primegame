import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/bricolage-grotesque/latin-500.css';
import '@fontsource/bricolage-grotesque/latin-600.css';
import '@fontsource/bricolage-grotesque/latin-700.css';
import '@fontsource/bricolage-grotesque/latin-800.css';
import '@fontsource/inter/latin-400.css';
import '@fontsource/inter/latin-500.css';
import '@fontsource/inter/latin-600.css';
import '@fontsource/inter/latin-700.css';
import '@fontsource/caveat/latin-500.css';
import '@fontsource/caveat/latin-600.css';
import '@fontsource/caveat/latin-700.css';
import './ui/app.css';
import { initStore } from './app/store/store';
import { applySettings, startFitting } from './ui/frame';
import './app/install'; // catch the browser's install event before anything renders
import { startUpdates } from './app/update';
import { captureInvite } from './app/invite';
import { captureEmailLink } from './app/auth';
import App from './app/App';

document.documentElement.dataset.build = __BUILD__;
const data = initStore();
applySettings(data.settings);
captureInvite();
captureEmailLink();
startFitting();
startUpdates();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
