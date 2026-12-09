// Lighthouse mobile (4G simulado) contra o build em preview. Uso: node scripts/lighthouse.mjs [url]
import lighthouse from 'lighthouse';
import { launch } from 'chrome-launcher';
import { chromium } from 'playwright';

const url = process.argv[2] || 'http://localhost:4321/';
const chrome = await launch({ chromePath: chromium.executablePath(), chromeFlags: ['--headless=new', '--no-sandbox'] });
const { lhr } = await lighthouse(url, { port: chrome.port, output: 'json', logLevel: 'error', formFactor: 'mobile', screenEmulation: { mobile: true, width: 390, height: 844, deviceScaleFactor: 2, disabled: false } });
await chrome.kill();
const sc = Object.fromEntries(Object.entries(lhr.categories).map(([k, v]) => [k, Math.round(v.score * 100)]));
const a = lhr.audits;
const m = { LCP_s: a['largest-contentful-paint'].numericValue / 1000, CLS: a['cumulative-layout-shift'].numericValue, TBT_ms: a['total-blocking-time'].numericValue, bytes_KB: Math.round(a['total-byte-weight'].numericValue / 1024) };
console.log(JSON.stringify({ scores: sc, metrics: m }, null, 2));
const fail = [];
if (sc.performance < 95) fail.push('performance');
for (const k of ['accessibility', 'best-practices', 'seo']) if (sc[k] < 100) fail.push(k);
if (m.LCP_s >= 2) fail.push('LCP'); if (m.CLS >= 0.05) fail.push('CLS'); if (m.TBT_ms >= 100) fail.push('TBT');
if (fail.length) { console.error('Abaixo da meta:', fail.join(', ')); process.exit(1); }
