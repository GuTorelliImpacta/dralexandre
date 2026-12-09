// Gera apple-touch-icon.png (180px) e og-image.jpg (1200×630) renderizando HTML no Chromium.
import { chromium } from 'playwright';
import { readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const fr = (f) => pathToFileURL(new URL(`../src/assets/fonts/${f}`, import.meta.url).pathname).href;
const fonts = `
@font-face{font-family:F;src:url(${fr('fraunces-latin-wght-normal.woff2')});font-weight:100 900}
@font-face{font-family:F;font-style:italic;src:url(${fr('fraunces-latin-wght-italic.woff2')});font-weight:100 900}
@font-face{font-family:I;src:url(${fr('inter-latin-wght-normal.woff2')});font-weight:100 900}`;
const fav = readFileSync(new URL('../public/favicon.svg', import.meta.url), 'utf8');

const og = `<html><style>${fonts}
body{margin:0;width:1200px;height:630px;background:radial-gradient(60% 70% at 20% 40%,rgba(46,122,133,.35),transparent 70%),linear-gradient(35deg,#0E2F35,#14474F 60%,#1C5F68);color:#F3E8D5;font-family:I;position:relative;overflow:hidden}
.w{position:absolute;left:96px;top:0;bottom:0;display:flex;flex-direction:column;justify-content:center}
h1{font:400 128px/1 F;letter-spacing:-.03em;margin:0}
h1 i{color:#D9BC85}
.rule{width:96px;height:3px;background:#C6A15B;margin:36px 0 32px}
p{margin:0;font-size:32px;letter-spacing:.01em;color:#F3E8D5}
p.s{margin-top:10px;font-size:22px;letter-spacing:.16em;text-transform:uppercase;color:#D9BC85}
.bar{position:absolute;left:0;right:0;bottom:0;height:6px;background:repeating-linear-gradient(90deg,#C6A15B 0 36px,transparent 36px 52px);opacity:.6}
</style><body><div class="w"><h1>Núcleo <i>ATP</i></h1><div class="rule"></div><p>Dr. Alexandre Torelli · Medicina do Exercício e do Esporte</p><p class="s">Itaim Bibi · Santana — São Paulo</p></div><div class="bar"></div></body></html>`;

const browser = await chromium.launch();
const ctx = await browser.newContext({ deviceScaleFactor: 1 });
const page = await ctx.newPage();
await page.setViewportSize({ width: 1200, height: 630 });
// fontes por file:// só carregam a partir de uma página file://
const tmp = join(tmpdir(), 'og-nucleo-atp.html');
writeFileSync(tmp, og);
await page.goto(pathToFileURL(tmp).href, { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: new URL('../public/og-image.jpg', import.meta.url).pathname, type: 'jpeg', quality: 86 });

await page.setViewportSize({ width: 180, height: 180 });
await page.setContent(`<html><body style="margin:0;background:#0E2F35">${fav.replace('<svg ', '<svg width="180" height="180" ')}</body></html>`);
await page.screenshot({ path: new URL('../public/apple-touch-icon.png', import.meta.url).pathname, type: 'png' });
await browser.close();
