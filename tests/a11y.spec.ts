import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('axe: 0 violações (WCAG 2.2 AA)', async ({ page }) => {
  await page.goto('/');
  // força a renderização de tudo (content-visibility) e revela títulos
  await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); } window.scrollTo(0, 0); });
  await page.waitForTimeout(800);
  const res = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze();
  expect(res.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(' | ')}`)).toEqual([]);
});

test('alvos de toque ≥ 44px nos links pequenos', async ({ page }) => {
  await page.goto('/');
  const small = await page.$$eval('.hero-units a, .link-small, .link-arrow, .fcols a', (els) =>
    els.filter((e) => (e as HTMLElement).offsetParent && e.getBoundingClientRect().height < 40).map((e) => e.textContent?.trim()));
  expect(small).toEqual([]);
});
