// Renders the app icons into public/icons with Playwright (run: node scripts/make-icons.mjs)
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import { readFileSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const font = readFileSync(resolve(root, 'node_modules/@fontsource/lilita-one/files/lilita-one-latin-400-normal.woff2')).toString('base64');
const mascot = readFileSync(resolve(root, 'public/mascot/mascot-happy.png')).toString('base64');
mkdirSync(resolve(root, 'public/icons'), { recursive: true });

// pad = fraction of the canvas kept clear around the art (maskable icons need ~10%+)
const html = (pad, round) => `<!doctype html><html><head><style>
@font-face{font-family:L;src:url(data:font/woff2;base64,${font})}
html,body{margin:0;width:1024px;height:1024px;background:transparent}
.bg{position:absolute;inset:0;background:radial-gradient(circle at 50% 38%,#14897F 0%,#0F766E 55%,#0B5C55 100%);border-radius:${round ? '220px' : '0'};overflow:hidden}
.art{position:absolute;inset:${pad * 1024}px}
.circle{position:absolute;left:13%;top:16%;width:74%;height:74%;border-radius:50%;background:rgba(255,255,255,.14)}
.m{position:absolute;left:16%;top:22%;width:68%}
.q{position:absolute;right:2%;top:2%;width:30%;height:30%;border-radius:24%;background:#fff;color:#0F766E;font-family:L;display:flex;align-items:center;justify-content:center;transform:rotate(12deg);box-shadow:0 14px 30px rgba(0,0,0,.25)}
</style></head><body><div class="bg"><div class="art"><div class="circle"></div>
<img class="m" src="data:image/png;base64,${mascot}"><div class="q"><span style="font-size:${(1 - 2 * pad) * 230}px;line-height:1">?</span></div></div></div></body></html>`;

const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1024, height: 1024 } });
async function shot(name, size, pad, round, omitBg = false) {
  await p.setContent(html(pad, round));
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(100);
  const buf = await p.screenshot({ omitBackground: omitBg });
  const sharp = (await import('sharp')).default;
  await sharp(buf).resize(size, size).png().toFile(resolve(root, 'public/icons', name));
}
await shot('icon-512.png', 512, 0.04, false);
await shot('icon-192.png', 192, 0.04, false);
await shot('maskable-512.png', 512, 0.14, false);
await shot('apple-touch-icon.png', 180, 0.06, false);
await shot('favicon-64.png', 64, 0.02, true, true);
await shot('icon-preview.png', 512, 0.04, true, true);
await b.close();
console.log('icons done');
