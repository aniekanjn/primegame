// Renders the app icons (the waving mascot on teal) into public/icons with Playwright + sharp.
// Run: NODE_PATH=<folders with playwright and sharp> node scripts/make-icons.mjs [path/to/mascot.png]
// Without a path it uses public/mascot/mascot-happy.webp.
import { createRequire } from 'node:module';
import { readFileSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const sharp = require('sharp');

const root = resolve(import.meta.dirname, '..');
const src = process.argv[2] ?? resolve(root, 'public/mascot/mascot-happy.webp');
const mime = src.endsWith('.png') ? 'image/png' : 'image/webp';
const mascot = readFileSync(src).toString('base64');
mkdirSync(resolve(root, 'public/icons'), { recursive: true });

// pad = fraction of the canvas kept clear around the art (maskable icons need ~10%+)
const html = (pad, round) => `<!doctype html><html><head><style>
html,body{margin:0;width:1024px;height:1024px;background:transparent}
.bg{position:absolute;inset:0;background:radial-gradient(circle at 50% 38%,#14897F 0%,#0F766E 55%,#0B5C55 100%);border-radius:${round ? '220px' : '0'};overflow:hidden}
.art{position:absolute;inset:${pad * 1024}px}
.circle{position:absolute;left:10%;top:10%;width:80%;height:80%;border-radius:50%;background:rgba(255,255,255,.14)}
.m{position:absolute;left:12%;top:11%;width:76%}
</style></head><body><div class="bg"><div class="art"><div class="circle"></div>
<img class="m" src="data:${mime};base64,${mascot}"></div></div></body></html>`;

const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1024, height: 1024 } });
async function shot(name, size, pad, round) {
  await p.setContent(html(pad, round));
  await p.waitForTimeout(150);
  const buf = await p.screenshot({ omitBackground: round });
  await sharp(buf).resize(size, size).png({ palette: true, quality: 92, effort: 10 }).toFile(resolve(root, 'public/icons', name));
}
await shot('icon-192.png', 192, 0.04, false);
await shot('maskable-512.png', 512, 0.12, false);
await shot('apple-touch-icon.png', 180, 0.06, false);
await shot('favicon-64.png', 64, 0.02, true);
await b.close();
console.log('icons done');
