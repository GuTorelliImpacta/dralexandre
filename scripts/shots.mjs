// Screenshots de revisão visual (SPEC §10.2), uma imagem por seção.
// Uso: node scripts/shots.mjs [baseUrl] [saída] [desktop,tablet,mobile]
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';
const base = process.argv[2] || 'http://localhost:4321';
const out = process.argv[3] || 'screenshots';
const only = (process.argv[4] || 'desktop,tablet,mobile').split(',');
mkdirSync(out, { recursive: true });
const vps = { desktop: { width: 1440, height: 900 }, tablet: { width: 768, height: 1024 }, mobile: { width: 390, height: 844 } };
const sections = ['inicio', 'sobre', 'unidades', 'areas-atendimento', 'especialidades', 'implante-capilar', 'consulta', 'equipe', 'instagram', 'contato'];
const browser = await chromium.launch();
for (const [name, vp] of Object.entries(vps)) {
  if (!only.includes(name)) continue;
  const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  await page.goto(base, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1500);
  await page.screenshot({ path: `${out}/${name}-00-viewport.png` });
  let i = 1;
  for (const id of sections) {
    const el = page.locator(`#${id}`);
    await el.scrollIntoViewIfNeeded();
    await page.evaluate((s) => document.getElementById(s).scrollIntoView({ behavior: 'instant' }), id);
    await page.waitForTimeout(900);
    await el.screenshot({ path: `${out}/${name}-${String(i++).padStart(2, '0')}-${id}.png` });
  }
  await page.evaluate(() => document.querySelector('footer').scrollIntoView({ behavior: 'instant' }));
  await page.waitForTimeout(500);
  await page.locator('footer').screenshot({ path: `${out}/${name}-99-footer.png` });
  await ctx.close();
}
await browser.close();
