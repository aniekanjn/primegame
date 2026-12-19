import { copyFileSync, existsSync } from 'node:fs';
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

export default defineConfig({
  // GitHub Pages serves the app from /<repo>/; the deploy workflow sets BASE_PATH.
  base: process.env.BASE_PATH || '/',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['mascot/*.webp', 'icons/apple-touch-icon.png', 'icons/favicon-64.png'],
      manifest: {
        // Same id as the old Prime app, so phones that installed it get this update.
        id: './',
        // The name under the icon on the phone. Inside the app it is just "Prime".
        name: 'Prime Games',
        short_name: 'Prime Games',
        description: 'All your games in one box. Play Guessing alone or with a friend, and more games are on the way.',
        start_url: './',
        scope: './',
        display: 'standalone',
        orientation: 'portrait',
        background_color: '#F9F9F9',
        theme_color: '#0F766E',
        categories: ['games', 'kids', 'education'],
        icons: [
          { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
          { src: 'icons/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
          { src: 'icons/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,png,webp,svg,woff2}'],
        globIgnores: ['**/404.html'],
        navigateFallback: 'index.html',
        // never cache the online game server
        runtimeCaching: [],
      },
    }),
    spaFallback(),
  ],
});
