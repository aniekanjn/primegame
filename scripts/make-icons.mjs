// Renders the app icons (Pip on the ink tile, from the design's Icon board) into public/icons.
// Run: NODE_PATH=<folders with playwright and sharp> node scripts/make-icons.mjs
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const sharp = require('sharp');

const root = resolve(import.meta.dirname, '..');
mkdirSync(resolve(root, 'public/icons'), { recursive: true });

// The 300 x 300 tile from Icon.dc.html. radius: corner radius in tile units; scale: art size (maskable keeps a safe zone).
const tile = (radius, scale) => `<!doctype html><html><head><style>
html,body{margin:0;width:300px;height:300px;background:transparent;overflow:hidden}
.t{position:absolute;inset:0;border-radius:${radius}px;background:#1B1830;overflow:hidden}
.a{position:absolute;inset:0;transform:scale(${scale});transform-origin:50% 50%}
</style></head><body><div class="t"><div class="a">
<div style="position:absolute;left:30px;top:50px;width:240px;height:240px;border-radius:50%;background:radial-gradient(circle,rgba(183,172,250,.45) 0%,rgba(183,172,250,0) 68%)"></div>
<svg width="250" height="271" viewBox="0 0 120 130" fill="none" stroke="#1B1830" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" style="position:absolute;left:25px;top:78px;overflow:visible">
<g><path d="M26 70 Q10 62 9 50" stroke="#B7ACFA" stroke-width="4"/><circle cx="8" cy="44" r="7" fill="#FFFFFF"/></g>
<path d="M24 44 C18 20 44 12 56 28 C66 10 96 16 94 42 C112 50 110 86 92 94 C76 106 40 106 26 96 C8 88 8 52 24 44 Z" fill="#B7ACFA" stroke="#B7ACFA"/>
<g><circle cx="46" cy="57" r="14" fill="#FFFFFF" stroke="none"/><circle cx="74" cy="57" r="14" fill="#FFFFFF" stroke="none"/><circle cx="49" cy="54" r="7" fill="#1B1830" stroke="none"/><circle cx="77" cy="54" r="7" fill="#1B1830" stroke="none"/><circle cx="51.5" cy="51.5" r="2.2" fill="#FFFFFF" stroke="none"/><circle cx="79.5" cy="51.5" r="2.2" fill="#FFFFFF" stroke="none"/></g>
<path d="M50 78 Q60 92 70 78 Z" fill="#1B1830"/>
<circle cx="36" cy="74" r="5" fill="#F4A6C8" stroke="none" opacity=".8"/><circle cx="84" cy="74" r="5" fill="#F4A6C8" stroke="none" opacity=".8"/>
</svg></div></div></body></html>`;

const b = await chromium.launch();
async function shot(name, size, radius, scale) {
  const p = await b.newPage({ viewport: { width: 300, height: 300 }, deviceScaleFactor: 1024 / 300 });
  await p.setContent(tile(radius, scale));
  const png = await p.screenshot({ omitBackground: true });
  await sharp(png).resize(size, size).png().toFile(resolve(root, 'public/icons', name));
  await p.close();
}
await shot('icon-192.png', 192, 70, 1);
await shot('icon-512.png', 512, 70, 1);
await shot('maskable-512.png', 512, 0, 0.82);
await shot('apple-touch-icon.png', 180, 0, 1);
await shot('favicon-64.png', 64, 15, 1);
await b.close();
console.log('icons written');
