import { copyFileSync, existsSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

// GitHub Pages has no server-side routing: serving index.html as 404.html makes
// links like /join/X4N8 or /play/guessing open the app instead of an error page.
function spaFallback(): Plugin {
  let outDir = 'dist';
  return {
    name: 'spa-404-fallback',
    apply: 'build',
    configResolved(c) {
      outDir = resolve(c.root, c.build.outDir);
    },
    closeBundle() {
      const index = resolve(outDir, 'index.html');
      if (existsSync(index)) copyFileSync(index, resolve(outDir, '404.html'));
    },
  };
}

// version.json: the build that is live. Phones fetch it (never cached) to spot
// a new version within a minute, see src/app/update.ts. Not in the offline cache.
function versionFile(build: string): Plugin {
  let outDir = 'dist';
  return {
    name: 'version-file',
    apply: 'build',
    configResolved(c) {
      outDir = resolve(c.root, c.build.outDir);
    },
    closeBundle() {
      writeFileSync(resolve(outDir, 'version.json'), JSON.stringify({ build }));
    },
  };
}

// Which build this is (shown as <html data-build>): the commit on GitHub, else the time.
const BUILD = (process.env.GITHUB_SHA || '').slice(0, 7) || process.env.BUILD_ID || new Date().toISOString().slice(0, 16);

export default defineConfig({
  define: { __BUILD__: JSON.stringify(BUILD) },
  // GitHub Pages serves the app from /<repo>/; the deploy workflow sets BASE_PATH.
  base: process.env.BASE_PATH || '/',
  plugins: [
    react(),
    VitePWA({
      // New versions take over by themselves; src/app/update.ts looks for them and reloads on a calm screen.
      registerType: 'autoUpdate',
      injectRegister: false,
      includeAssets: ['icons/apple-touch-icon.png', 'icons/favicon-64.png'],
      manifest: {
        // Same id as the old Prime app, so phones that installed it get this update.
        id: './',
        // The name under the icon on the phone. Inside the app it is just "Prime".
        name: 'Prime Games',
        short_name: 'Prime Games',
        description: 'Small games, big little wins. Guess the number, beat a friend at XO, and more on the way.',
        start_url: './',
        scope: './',
        display: 'standalone',
        orientation: 'portrait',
        background_color: '#FFFFFF',
        theme_color: '#FFFFFF',
        categories: ['games', 'kids', 'education'],
        icons: [
          { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
          { src: 'icons/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,png,svg,woff2}'],
        globIgnores: ['**/404.html'],
        cleanupOutdatedCaches: true,
        skipWaiting: true,
        clientsClaim: true,
        navigateFallback: 'index.html',
        // push notifications ("a new game just woke up")
        importScripts: ['push-sw.js'],
        // never cache the online game server
        runtimeCaching: [],
      },
    }),
    spaFallback(),
    versionFile(BUILD),
  ],
});
