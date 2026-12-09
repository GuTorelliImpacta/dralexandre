# Núcleo ATP | Dr. Alexandre Torelli

Site institucional recriado conforme [`docs/SPEC.md`](docs/SPEC.md). Astro 5 + Tailwind v4, estático, ~2,7 KB de JS (gzip), fontes e fotos self-hosted.

```bash
npm install
npm run dev        # desenvolvimento
npm run build      # gera dist/ (SITE_URL=https://seu-dominio npm run build define canonical/og:url/sitemap)
npm test           # Playwright: conteúdo, interação, a11y (axe), reduced-motion, sem JS
npm run lhci       # Lighthouse mobile contra http://localhost:4321 (após npm run preview)
node scripts/shots.mjs   # screenshots por seção (desktop/tablet/mobile)
```

- Todo o conteúdo está em `src/content/site.ts`.
- Headers de segurança e cache em `vercel.json`.
- `scripts/make-favicon.py` e `scripts/make-brand.mjs` regeneram favicon, apple-touch-icon e og-image.

## Pendências (SPEC §11)
Domínio próprio (canonical/og:url/sitemap usam `SITE_URL`, padrão `https://nucleoatp.com.br`), horário de atendimento e coordenadas (não inventados no schema), foto da Dra. Karina repetida em "Nutrição Oncológica" e "Equipe".
