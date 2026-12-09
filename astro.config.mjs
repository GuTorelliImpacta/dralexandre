import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Domínio próprio ainda não definido (SPEC §11.5). Defina SITE_URL no build para o canonical/og:url/sitemap.
const site = process.env.SITE_URL || 'https://nucleoatp.com.br';

export default defineConfig({
  site,
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()], build: { assetsInlineLimit: 0 } }, // scripts sempre em arquivo (CSP script-src 'self')
  build: { inlineStylesheets: 'auto' },
  devToolbar: { enabled: false },
});
