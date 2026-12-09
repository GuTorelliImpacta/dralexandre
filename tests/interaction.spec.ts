import { test, expect } from '@playwright/test';
import * as site from '../src/content/site';

const isMobile = (w: number) => w < 1024;

test('menu: âncoras levam à seção certa e o link ativo atualiza (desktop)', async ({ page }, info) => {
  test.skip(isMobile(page.viewportSize()!.width), 'nav horizontal só no desktop');
  await page.goto('/');
  for (const l of site.nav) {
    await page.locator('[data-nav] a', { hasText: l.label }).click();
    const id = l.href.slice(1);
    await expect.poll(async () => Math.abs(await page.evaluate((i) => document.getElementById(i)!.getBoundingClientRect().top, id)), { timeout: 8000 }).toBeLessThan(120);
    await expect(page.locator(`[data-nav] a[href="${l.href}"]`)).toHaveAttribute('aria-current', 'true', { timeout: 5000 });
  }
});

test('menu mobile: abre/fecha por botão, Esc, link e clique fora; trava scroll; foco preso', async ({ page }) => {
  test.skip(!isMobile(page.viewportSize()!.width), 'gaveta só abaixo de 1024px');
  await page.goto('/');
  const btn = page.locator('[data-menu-btn]');
  const drawer = page.locator('[data-drawer]');
  await expect(drawer).toBeHidden();
  await btn.click();
  await expect(drawer).toBeVisible();
  await expect(btn).toHaveAttribute('aria-expanded', 'true');
  expect(await page.evaluate(() => getComputedStyle(document.body).overflow)).toBe('hidden');
  // foco preso: Tab repetido nunca sai da gaveta/botão
  for (let i = 0; i < 9; i++) {
    await page.keyboard.press('Tab');
    expect(await page.evaluate(() => !!document.activeElement!.closest('[data-drawer], [data-menu-btn]'))).toBe(true);
  }
  await page.keyboard.press('Escape');
  await expect(drawer).toBeHidden();
  await expect(btn).toBeFocused();
  expect(await page.evaluate(() => getComputedStyle(document.body).overflow)).not.toBe('hidden');
  // botão
  await btn.click(); await btn.click(); await expect(drawer).toBeHidden();
  // clique fora (área vazia da gaveta)
  await btn.click(); await page.mouse.click(10, 500); await expect(drawer).toBeHidden();
  // link
  await btn.click(); await drawer.locator('a.d-link', { hasText: 'Contato' }).click();
  await expect(drawer).toBeHidden();
  await expect.poll(() => page.evaluate(() => document.getElementById('contato')!.getBoundingClientRect().top), { timeout: 8000 }).toBeLessThan(120);
});

test('header: CTA do mobile é ícone de 44px e a marca cabe em 1 linha', async ({ page }) => {
  test.skip(!isMobile(page.viewportSize()!.width), 'só mobile');
  await page.goto('/');
  const cta = page.getByRole('link', { name: 'Agendar consulta pelo WhatsApp' });
  const box = (await cta.boundingBox())!;
  expect(Math.round(box.width)).toBeGreaterThanOrEqual(44); expect(Math.round(box.height)).toBeGreaterThanOrEqual(44);
  const brand = (await page.locator('.brand b').boundingBox())!;
  expect(brand.height).toBeLessThan(32);
});

test('especialidades: 9 itens, um aberto por vez, foto troca, teclado e hash', async ({ page }) => {
  await page.goto('/');
  const btns = page.locator('.spec-btn');
  await expect(btns).toHaveCount(9);
  await expect(page.locator('.spec-btn[aria-expanded="true"]')).toHaveCount(1);
  await expect(btns.nth(0)).toHaveAttribute('aria-expanded', 'true');
  await btns.nth(2).scrollIntoViewIfNeeded();
  await btns.nth(2).click();
  await expect(btns.nth(2)).toHaveAttribute('aria-expanded', 'true');
  await expect(btns.nth(0)).toHaveAttribute('aria-expanded', 'false');
  await expect(page.locator('.spec-btn[aria-expanded="true"]')).toHaveCount(1);
  if (page.viewportSize()!.width >= 1024) {
    await expect(page.locator('[data-spec-stage] figure.is-active')).toHaveAttribute('data-index', '2');
  }
  // teclado ↓ / ↑
  await btns.nth(2).focus();
  await page.keyboard.press('ArrowDown');
  await expect(btns.nth(3)).toBeFocused();
  await expect(btns.nth(3)).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('ArrowUp');
  await expect(btns.nth(2)).toBeFocused();
  // região associada
  const panelId = await btns.nth(2).getAttribute('aria-controls');
  await expect(page.locator(`#${panelId}`)).toHaveAttribute('aria-labelledby', (await btns.nth(2).getAttribute('id'))!);
  // hash
  await page.goto('/#implante-capilar-card');
  await expect(page.locator('#implante-capilar-card .spec-btn')).toHaveAttribute('aria-expanded', 'true');
  await page.goto('/#implante-hormonal');
  await page.evaluate(() => (location.hash = '#implante-capilar-card'));
  await expect(page.locator('#implante-capilar-card .spec-btn')).toHaveAttribute('aria-expanded', 'true');
  await page.evaluate(() => (location.hash = '#implante-hormonal'));
  await expect(page.locator('#implante-hormonal .spec-btn')).toHaveAttribute('aria-expanded', 'true');
});

test('formulário: erros inline e mensagem exata do WhatsApp', async ({ page }) => {
  await page.addInitScript(() => { (window as any).__opened = null; window.open = ((u: string) => { (window as any).__opened = u; return null; }) as any; });
  await page.goto('/#contato');
  const form = page.locator('#contact-form');
  await form.getByRole('button', { name: site.contato.form.submit }).click();
  for (const id of ['f-name', 'f-contact', 'f-interest']) {
    await expect(page.locator(`#${id}`)).toHaveAttribute('aria-invalid', 'true');
  }
  await expect(page.locator('#f-name-e')).toHaveText(site.contato.form.name.error);
  await expect(page.locator('#f-name')).toBeFocused();
  // contato inválido
  await page.fill('#f-name', 'Maria Souza');
  await page.fill('#f-contact', 'abc');
  await page.selectOption('#f-interest', { label: 'Menopausa' });
  await form.getByRole('button', { name: site.contato.form.submit }).click();
  await expect(page.locator('#f-contact')).toHaveAttribute('aria-invalid', 'true');
  expect(await page.evaluate(() => (window as any).__opened)).toBeNull();
  // válido (telefone) com mensagem
  await page.fill('#f-contact', '(11) 90000-0000');
  await page.fill('#f-msg', 'Quero   saber\nmais');
  await form.getByRole('button', { name: site.contato.form.submit }).click();
  await expect(page.locator('[data-status]')).toHaveText(site.contato.form.success);
  const url = await page.evaluate(() => (window as any).__opened as string);
  const text = 'Olá, Dr. Alexandre Torelli! Meu nome é Maria Souza. Contato: (11) 90000-0000. Interesse: Menopausa. Mensagem: Quero saber mais';
  expect(url).toBe('https://wa.me/5511950889555?text=' + encodeURIComponent(text));
  // e-mail válido, sem mensagem
  await page.fill('#f-contact', 'maria@email.com');
  await page.fill('#f-msg', '');
  await form.getByRole('button', { name: site.contato.form.submit }).click();
  expect(await page.evaluate(() => (window as any).__opened as string)).toBe('https://wa.me/5511950889555?text=' + encodeURIComponent('Olá, Dr. Alexandre Torelli! Meu nome é Maria Souza. Contato: maria@email.com. Interesse: Menopausa.'));
  // contador
  await page.fill('#f-msg', 'abc');
  await expect(page.locator('[data-counter]')).toHaveText('3/600');
});

test('sem rolagem horizontal em 320px', async ({ browser }) => {
  const ctx = await browser.newContext({ viewport: { width: 320, height: 700 } });
  const page = await ctx.newPage();
  await page.goto('/');
  await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 40)); } });
  const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(over).toBeLessThanOrEqual(0);
  await ctx.close();
});

test.describe('reduced motion', () => {
  test.use({ reducedMotion: 'reduce' });
  test('conteúdo visível de imediato e marquee estático', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.hero h1')).toBeVisible();
    await expect.poll(() => page.evaluate(() => getComputedStyle(document.querySelector('.hero .lead')!).opacity)).toBe('1');
    expect(await page.evaluate(() => getComputedStyle(document.querySelector('[data-marquee]')!).animationName)).toBe('none');
    expect(await page.evaluate(() => getComputedStyle(document.querySelector('[data-marquee] ul[aria-hidden]')!).display)).toBe('none');
    expect(await page.evaluate(() => document.querySelectorAll('.rv-armed').length)).toBe(0);
  });
});

test.describe('sem JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('todo o conteúdo visível; accordion vira lista aberta', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.hero h1')).toBeVisible();
    const panels = page.locator('.spec-panel');
    await expect(panels).toHaveCount(9);
    for (let i = 0; i < 9; i++) await expect(panels.nth(i)).toBeVisible();
    await expect(page.getByText(site.especialidades.items[8].text)).toBeVisible();
    expect(await page.evaluate(() => document.querySelectorAll('.rv-armed, .is-armed').length)).toBe(0);
    await expect(page.locator('#contato h2')).toBeVisible();
  });
});
