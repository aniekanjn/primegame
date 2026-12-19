// Renders the Prime Game app icons (from the logo) into public/icons with Playwright.
// Run: NODE_PATH=$(npm root -g) node scripts/make-icons.mjs
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');

const root = resolve(import.meta.dirname, '..');
mkdirSync(resolve(root, 'public/icons'), { recursive: true });

// The logo: a 2×2 grid of rounded squares (three white, one #5EB8AE), tilted −8°.
// scale = how much of the canvas the grid takes; round = rounded-square background (favicon).
const html = (size, scale, round) => {
  const cell = size * scale * 0.42;
  const gap = size * scale * 0.16;
  return `<!doctype html><html><head><style>
html,body{margin:0;width:${size}px;height:${size}px;background:transparent}
.bg{position:absolute;inset:0;background:radial-gradient(circle at 50% 35%,#14897F 0%,#0F766E 60%,#0B5C55 100%);border-radius:${round ? size * 0.24 : 0}px}
.g{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%) rotate(-8deg);display:grid;grid-template-columns:repeat(2,${cell}px);gap:${gap}px}
.g span{width:${cell}px;height:${cell}px;border-radius:${cell * 0.27}px;background:#fff;box-shadow:0 ${size * 0.012}px ${size * 0.03}px rgba(0,0,0,.18)}
.g span:last-child{background:#5EB8AE}
</style></head><body><div class="bg"></div><div class="g"><span></span><span></span><span></span><span></span></div></body></html>`;
};

const b = await chromium.launch();
async function shot(name, size, scale, round) {
  const p = await b.newPage({ viewport: { width: size, height: size } });
  await p.setContent(html(size, scale, round));
  await p.screenshot({ path: resolve(root, 'public/icons', name), omitBackground: round });
  await p.close();
}
await shot('icon-192.png', 192, 0.56, false);
await shot('icon-512.png', 512, 0.56, false);
await shot('maskable-512.png', 512, 0.46, false);
await shot('apple-touch-icon.png', 180, 0.54, false);
await shot('favicon-64.png', 64, 0.62, true);
await b.close();
console.log('icons done');
