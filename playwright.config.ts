import { defineConfig, devices } from '@playwright/test';

const projects = [
  { name: 'mobile', use: { ...devices['Desktop Chrome'], viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true } },
  { name: 'tablet', use: { ...devices['Desktop Chrome'], viewport: { width: 768, height: 1024 } } },
  { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } } },
];
// WebKit só se estiver instalado: WEBKIT=1 npx playwright test
if (process.env.WEBKIT) projects.push({ name: 'webkit-desktop', use: { ...devices['Desktop Safari'], viewport: { width: 1440, height: 900 } } } as never);

export default defineConfig({
  testDir: './tests',
  timeout: 30_000,
  fullyParallel: true,
  reporter: [['list']],
  use: { baseURL: 'http://localhost:4321', trace: 'off' },
  webServer: { command: 'npx astro build && npx astro preview --port 4321', url: 'http://localhost:4321', reuseExistingServer: true, timeout: 120_000 },
  projects,
});
