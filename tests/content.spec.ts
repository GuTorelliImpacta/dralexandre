import { test, expect } from '@playwright/test';
import * as site from '../src/content/site';
import { norm } from './helpers';

// Reúne recursivamente os textos literais do conteúdo (ignora URLs, ids e chaves técnicas).
const SKIP_KEYS = new Set(['success', 'href', 'icon', 'photo', 'position', 'slug', 'id', 'aria', 'ctaAria', 'igHref', 'waze', 'maps', 'n', 'alt', 'siteName', 'title', 'description', 'ogTitle', 'ogDescription']);
function strings(v: unknown, out: string[] = [], key = ''): string[] {
  if (typeof v === 'string') { if (!SKIP_KEYS.has(key) && !/^(https?:|tel:)/.test(v)) out.push(v); }
  else if (Array.isArray(v)) v.forEach((x) => strings(x, out, key));
  else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) strings(x, out, k);
  return out;
}

test('todo o texto da §5 está no DOM, literal', async ({ page }) => {
  await page.goto('/');
  // texto do DOM + atributos de formulário (placeholder / mensagens de erro)
  const body = norm(await page.evaluate(() => (document.body.textContent || '') + ' ' + [...document.querySelectorAll('[placeholder],[data-err]')].map((e) => (e.getAttribute('placeholder') || '') + ' ' + (e.getAttribute('data-err') || '')).join(' ')));
  const groups = [site.hero, site.sobre, site.unidades, site.areas, site.especialidades, site.implante, site.consulta, site.equipe, site.instagram, site.contato, site.nav, site.header];
  const missing: string[] = [];
  for (const g of groups) for (const s of strings(g)) if (!body.includes(norm(s))) missing.push(s);
  // H1 em linhas + destaque, e rodapé
  expect(body).toContain('Núcleo ATP — Saúde metabólica, hormonal e performance com precisão médica.');
  for (const s of [site.footer.legal, site.footer.disclaimer, site.footer.copyright(new Date().getFullYear()), site.footer.tagline, site.footer.brand, norm(site.footer.creds)]) if (!body.includes(s)) missing.push(s);
  for (const col of site.footer.cols) { missing.push(...(body.includes(col.title) ? [] : [col.title])); for (const l of col.links) if (!body.includes(l.label)) missing.push(l.label); }
  expect(missing).toEqual([]);
});

test('title, meta, canonical, og, JSON-LD', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(site.head.title);
  await expect(page.locator('meta[name=description]')).toHaveAttribute('content', site.head.description);
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', site.head.ogTitle);
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /og-image\.jpg$/);
  await expect(page.locator('link[rel=canonical]')).toHaveCount(1);
  await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
  expect(await page.locator('meta[name=keywords]').count()).toBe(0);
  const ld = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent() as string);
  const clinic = ld['@graph'][0];
  expect(clinic.sameAs).toEqual(expect.arrayContaining([site.IG.atp, site.IG.bodystrong, site.IG.alexandre, site.GOOGLE_REVIEW_1, site.GOOGLE_REVIEW_2]));
  expect(JSON.stringify(clinic.sameAs)).not.toContain('ka.affonso');
  expect(clinic.department).toHaveLength(2);
  const karina = ld['@graph'].find((n: { name?: string }) => n.name === 'Dra. Karina Affonso');
  expect(karina.identifier).toBe('CRN-3 96902');
});

test('links externos: destinos da spec, rel seguro, sem terceiros', async ({ page }) => {
  await page.goto('/');
  const hrefs = await page.$$eval('a[href^="http"]', (as) => as.map((a) => ({ href: (a as HTMLAnchorElement).href, rel: a.getAttribute('rel'), target: a.getAttribute('target') })));
  for (const a of hrefs) { expect(a.target).toBe('_blank'); expect(a.rel).toBe('noopener noreferrer'); }
  const set = new Set(hrefs.map((h) => h.href));
  const expected = [site.WHATSAPP, site.WHATSAPP_TRANSPLANTE, site.WAZE_1, site.WAZE_2, site.MAPS_1, site.MAPS_2, site.GOOGLE_REVIEW_1, site.GOOGLE_REVIEW_2, site.IG.alexandre, site.IG.atp, site.IG.bodystrong, site.IG.karina];
  for (const e of expected) expect(set, e).toContain(new URL(e).href);
  expect(hrefs.length).toBeGreaterThanOrEqual(20);
  // nenhum recurso de terceiros e nenhuma URL com o e-mail do médico
  const html = await page.content();
  expect(html).not.toMatch(/adapta\.one|icloud\.com|goskip/i);
});

test('9 fotos self-hosted, alts da spec, sem requisições a terceiros', async ({ page }) => {
  const external: string[] = [];
  page.on('request', (r) => { if (!r.url().startsWith('http://localhost')) external.push(r.url()); });
  await page.goto('/');
  const alts = await page.$$eval('img', (i) => i.map((x) => x.getAttribute('alt') || ''));
  for (const it of site.especialidades.items) expect(alts).toContain(it.alt);
  expect(alts).toContain(site.equipe.alt);
  expect(alts.filter(Boolean).length).toBeGreaterThanOrEqual(11);
  const files = await page.$$eval('picture source[type="image/avif"]', (s) => [...new Set(s.map((x) => (x.getAttribute('srcset') || '').split(',')[0].trim().split(/\s/)[0].replace(/-640\..*/, '')))]);
  expect(files.length).toBe(9);
  await page.waitForLoadState('networkidle');
  expect(external).toEqual([]);
});
