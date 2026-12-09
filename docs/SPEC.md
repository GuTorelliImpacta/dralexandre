# SPEC — Recriação do site Núcleo ATP | Dr. Alexandre Torelli

> **Para o Claude Code.** Recriar do zero o site institucional que hoje está publicado em
> `https://sa-v6ck2v55pk4jhot2ggtu57mt2a.goskip.app/2525fwfpvcpzz4n2v63xe2czri/`.
> Não há código-fonte. Esta spec é a **fonte da verdade**: traz 100% do conteúdo atual (textos, links, fotos)
> e define tudo o que muda em performance, UX/UI, movimento, acessibilidade, SEO, segurança e testes.
>
> **Regra de ouro:** o conteúdo (textos, dados, fotos, paleta) **não muda**. Muda a forma: layout,
> hierarquia, interações, peso da página e qualidade técnica. Todo texto entre aspas ou em blocos de conteúdo
> abaixo deve ser usado **literalmente** (mesma grafia, acentos e pontuação).

---

## 0. Resumo executivo

| Tema | Hoje | Meta |
|---|---|---|
| Peso das imagens | 9 PNGs de 1536×1024, **~21,5 MB** no total (2,0–2,9 MB cada), servidos de domínio de terceiro | AVIF/WebP responsivos, **~30–150 KB por foto**, self-hosted |
| Animações | `.reveal` (fade + subida) em **~45 elementos** — tudo "pisca" ao rolar; conteúdo nasce invisível (`opacity:0`) e some se o JS falhar | Uma entrada de hero coreografada, uma interação-assinatura nas especialidades, hovers discretos. Conteúdo nasce visível |
| CTAs | **11 links de WhatsApp**, "Agendar consulta" repetido 4×, avaliação do Google em 5 lugares | 1 CTA persistente (header) + CTAs contextuais só onde fazem sentido |
| Bugs visuais | capitular quebrada ("U ma abordagem", "C RM/SP"), título "Nos avalie no Google" invisível, coluna direita vazia no contato, CTA do header quebrando em 2 linhas no mobile, placeholder com ícone no lugar de foto no bloco de implante capilar | Zero bugs visuais, verificado por screenshot |
| Acessibilidade | texto dourado `#C6A15B` sobre creme = **2,0:1** (CRN, labels "ITAIM BIBI"/"SANTANA") | Todo texto ≥ 4,5:1 |
| SEO | sem favicon, sem `og:image`, sem canonical, sem sitemap; schema com `sameAs` errado | Completo e correto |
| Privacidade | URLs das fotos expõem o e-mail pessoal do médico (`aletorelli@icloud.com`) | Fotos self-hosted com nomes neutros |

**Metas mensuráveis (mobile, Lighthouse, 4G simulado):** Performance ≥ 95 · Acessibilidade 100 · Boas práticas 100 · SEO 100 · LCP < 2,0 s · CLS < 0,05 · INP < 200 ms · peso da 1ª carga < 600 KB · JS total < 15 KB (gzip).

---

## 1. Stack e estrutura

- **Astro 5 + Tailwind CSS v4**, site estático, zero JS por padrão (ilhas só onde necessário). Imagens via `astro:assets` (`<Picture>` com AVIF + WebP, `srcset` e `sizes`).
- Alternativa aceitável: Vite + HTML/CSS/TS puro. **Não** usar React/SPA para um site de uma página.
- Deploy: **Vercel** (headers de segurança no `vercel.json`).
- Fontes **self-hosted** (`@fontsource-variable/fraunces` e `@fontsource-variable/inter`), subset latin, `font-display: swap`, preload só do Fraunces usado no H1.
- Sem libs de animação. CSS + IntersectionObserver (≈1 KB).
- Estrutura sugerida:
  ```
  src/
    content/site.ts        ← TODO o conteúdo desta spec (tipado), nada hardcoded nos componentes
    components/            Header, Hero, Sobre, Unidades, Areas, Especialidades, ImplanteCapilar,
                           Consulta, Instagram, Equipe, Contato, Footer, Icon
    assets/photos/         fotos otimizadas (ver §3)
    styles/tokens.css
    scripts/               nav.ts, reveal.ts, especialidades.ts, form.ts
  public/ favicon.svg, og-image.jpg, robots.txt
  ```

---

## 2. Design system (paleta mantida)

### 2.1 Tokens de cor — **exatamente a paleta atual**
```css
--petrol-1: #0E2F35;  /* fundo escuro principal, footer */
--petrol-2: #14474F;  /* acento / hero */
--petrol-3: #1C5F68;
--petrol-4: #2A737D;
--ink:      #1A2A2C;  /* texto */
--paper:    #F3E8D5;  /* creme */
--paper-2:  #F8F1E3;  /* fundo claro principal */
--paper-3:  #FFFDF8;  /* superfícies (cards, inputs) */
--line:     #E6DCC8;  /* divisórias */
--line-2:   #CFC4AE;
--gold:     #C6A15B;  /* SÓ decorativo: linhas, ícones, fios, itálico do H1 sobre fundo escuro */
--gold-light:#D9BC85; /* texto dourado sobre fundo petróleo (7,8:1 ✓) */
--gold-text: #7A5B26; /* NOVO derivado: texto dourado sobre creme (meta ≥ 4,5:1 — validar com axe) */
--error:    #B42318;
```
Regra: `--gold` **nunca** como cor de texto sobre `--paper`/`--paper-2` (2,0:1). Usar `--gold-text`.

### 2.2 Tipografia
- Display: **Fraunces** (400/600, eixo `opsz`). Corpo/UI: **Inter** (400/500/600).
  - Bug atual: `--sans: system-ui, -apple-system, "Inter"` → o Inter é baixado mas quase nunca usado. Corrigir para `--sans: "Inter Variable", system-ui, sans-serif`.
- Escala (`clamp`):
  - H1: `clamp(2.5rem, 6.2vw, 5rem)`, line-height 1.02, tracking -0.025em, peso 400 (itálico 400 no destaque).
  - H2: `clamp(2rem, 4vw, 3.25rem)`, lh 1.08, tracking -0.02em.
  - H3: `1.375rem`, lh 1.2.
  - Corpo: `1.0625rem` (17px), lh 1.65. Pequeno: `0.875rem`. Eyebrow: `0.75rem`, uppercase, tracking 0.18em.
- Largura de leitura: parágrafos com `max-width: 62ch`.

### 2.3 Espaço, raio, sombra
- Seções: `padding-block: clamp(80px, 11vw, 144px)`. Container: `max-width: 1200px`, laterais 20px (mobile) / 48px (desktop).
- Raios **unificados**: 20px para cards/fotos, 999px para pílulas e botões. (Hoje há 12/14/0px misturados.)
- Sombra única de elevação: `0 20px 50px -20px rgba(14,47,53,.25)`. Sem sombra em tudo — só em foto em destaque e card ativo.
- Textura: manter a ideia das listras do hero apenas como **fio fino de 2px** na base do hero (decoração estática, sem animar).

### 2.4 Componentes
- **Botão primário** (pílula): fundo `--petrol-2`, texto `--paper`; no hero/fundos escuros inverte (fundo `--paper`, texto `--petrol-1`). Altura mínima 48px.
- **Botão secundário**: borda 1px, fundo transparente.
- **Link com seta**: texto + `→` que desliza 4px no hover.
- Ícones: SVG inline de traço 1.5px (manter os atuais), `aria-hidden="true"`.
- Badge "Em breve": pílula `--paper` com borda `--gold`, texto `--gold-text`.
- Estados obrigatórios em todo interativo: hover, `:focus-visible` (anel 2px `--gold` com offset 3px), `:active` (scale .97), disabled.

---

## 3. Fotos (mesmas fotos, outro tratamento)

As 9 imagens atuais são as únicas fotos do site e **devem ser mantidas**. Hoje vêm de `generated-images.adapta.one` (link de terceiro que pode expirar e expõe o e-mail do médico). **Baixar, otimizar e servir localmente.**

O pacote `assets/` entregue junto com esta spec já traz cada foto em 640/1024/1536 px, AVIF e WebP, com nomes neutros. Se preferir gerar no build, use as originais:

| Arquivo novo | Uso | URL original |
|---|---|---|
| `implante-hormonal` | Especialidade "Implante Hormonal" | `https://generated-images.adapta.one/aletorelli%40icloud.com/01a250dc-3bb7-7390-9636-3e49d42cf1cd/2026-12-07T14-40-26-210Z_Replace_the_instruments_inside_the_sterile_stainle.png` |
| `menopausa` | "Menopausa" | `…/2026-12-07T14-37-09-527Z_Original_user_intent_Editorial_portrait_photograp.png` |
| `andropausa` | "Andropausa" | `…/2026-12-07T14-37-06-313Z_Original_user_intent_Editorial_portrait_photograp.png` |
| `ganho-massa-muscular` | "Ganho de Massa Muscular" | `…/2026-12-07T14-37-07-261Z_Original_user_intent_Editorial_sports_medicine_ph.png` |
| `implante-capilar-fue` | "Implante Capilar" **e** foto do bloco de destaque de transplante (substitui o placeholder com ícone) | `…/2026-12-07T14-37-10-887Z_Original_user_intent_Editorial_medical_photograph.png` |
| `vibrolipoaspiracao` | "Vibrolipoaspiração" | `…/2026-12-07T14-47-42-127Z_Original_user_intent_Editorial_documentary_photog.png` |
| `planejamento-alimentar` | "Planejamento Alimentar" | `…/2026-12-07T14-50-41-751Z_Original_user_intent_Editorial_photography_of_a_c.png` |
| `nutricao-funcional` | "Nutrição Funcional" | `…/2026-12-07T14-50-43-582Z_Original_user_intent_Editorial_photography_of_a_b.png` |
| `dra-karina-affonso` | "Nutrição Oncológica" **e** seção Equipe | `…/2026-12-07T14-56-31-375Z_Original_user_intent_Create_a_professional_editor.png` |

(prefixo `…` = `https://generated-images.adapta.one/aletorelli%40icloud.com/01a250dc-3bb7-7390-9636-3e49d42cf1cd`)

Regras:
- `<Picture>` com `formats={['avif','webp']}`, `widths={[640,1024,1536]}`, `sizes` correto por layout, `width`/`height` explícitos (zero CLS).
- `loading="lazy"` + `decoding="async"` em todas, **exceto** a primeira foto visível acima da dobra no desktop (nenhuma hoje — o hero é tipográfico).
- `object-position` por foto para não cortar rostos: andropausa `30% 30%`, menopausa `65% 25%`, Karina `70% 20%`, implante capilar `55% 40%`, ganho muscular `50% 30%`.
- Fundo do contêiner = `--petrol-1` enquanto carrega (sem caixa cinza/branca). Fade-in de 400ms no `load` da imagem.
- **Manter os `alt` atuais** (estão bons). Lista em §5.

---

## 4. Movimento e interação

Princípio: **clínica premium = calma.** Movimento só onde guia o olhar. Nada de reveal em todo card.

### 4.1 O que sai
- Remover o `.reveal` genérico de todos os elementos.
- Nada de loops infinitos, parallax em texto, blobs, vidro, cursor customizado, scroll-jacking, smooth-scroll lib.

### 4.2 Entrada do hero (única entrada coreografada)
- Ordem: header (fade de cima) → eyebrow → H1 (linhas mascaradas subindo de 110% dentro de `overflow:hidden`, 90ms de stagger por linha) → lead → botões → links de unidade → faixa de pilares.
- Base: opacidade 0→1 + `translateY(24px)`→0, 800ms, `cubic-bezier(0.16, 1, 0.3, 1)`, stagger 120ms, tudo pronto em ~1,1s.
- **À prova de falha:** conteúdo nasce visível; só esconde se houver JS (`<html class="js">`) e um `setTimeout(1500)` força o estado final. Com `prefers-reduced-motion`: só fade de 200ms, sem deslocamento.
- O itálico "com precisão médica." entra por último com 150ms extra.

### 4.3 Assinatura da página — Especialidades em "índice editorial"
Substitui a parede de 9 cards iguais (hoje ~3 telas de rolagem idênticas) por uma lista que se lê como um índice de revista.
- **Desktop (≥1024px):** grid 5/7.
  - Esquerda: lista numerada `01`–`09` com os 9 títulos em Fraunces 1.75rem. Item ativo expande (accordion, `grid-template-rows: 0fr→1fr`, 400ms) mostrando o parágrafo e os 3 marcadores. Hover/foco/clique ativa. Primeiro item ativo por padrão.
  - Direita: **foto sticky** (`position: sticky; top: 120px`, raio 20px, `aspect-ratio 4/5`) que faz **crossfade de 500ms + leve assentamento de escala 1.04→1** ao trocar de especialidade. Só a foto ativa carrega imediatamente; as demais fazem preload quando a seção entra no viewport.
  - Navegação por teclado: setas ↑/↓ movem entre itens (padrão ARIA de accordion: `button[aria-expanded]` + `region[aria-labelledby]`).
- **Mobile/tablet (<1024px):** accordion vertical; ao abrir, a foto aparece dentro do item (16:10) acima do texto. Um item aberto por vez. Alvo de toque ≥ 48px.
- Badges mantidos: "técnica FUE" ao lado de Implante Capilar; "Em breve" + "a partir de 2027" em Vibrolipoaspiração.
- Âncoras: `#implante-hormonal` e `#implante-capilar-card` continuam existindo (abrem o item correspondente se acessadas por hash).

### 4.4 Momentos de apoio (discretos)
- **Revelação só de títulos de seção:** cada H2 entra uma vez (fade + 16px, 600ms) ao entrar no viewport. Corpo de texto e cards **não** animam.
- **Timeline "Como funciona a consulta":** a linha que liga os passos 1→4 é desenhada uma única vez quando a seção entra (`scaleX 0→1`, 1,2s, origem à esquerda; no mobile `scaleY`). Os números ficam estáticos.
- **Áreas de atendimento:** faixa tipográfica em Fraunces com os 9 itens separados por `·`, em **marquee lento (40s, linear)**, que pausa no hover/foco e fica **estático e quebrando linha** com `prefers-reduced-motion`. Duplicar a lista com `aria-hidden` na cópia; a lista real permanece um `<ul>` acessível.
- **Hovers:** fotos com zoom 1.03 em 600ms; links-seta deslizam 4px; botões mudam fundo em 200ms. Hovers desligados em `(hover: none)`.
- **Header:** transparente sobre o hero; ao rolar >24px vira `--paper-2` 92% com `backdrop-filter: blur(12px)` e borda inferior `--line` (300ms). Esconde ao rolar para baixo e volta ao rolar para cima (só após 600px).
- **Menu mobile:** gaveta em tela cheia `--petrol-1`, itens em Fraunces 2rem com stagger 50ms, `cubic-bezier(0.32,0.72,0,1)` 400ms; trava scroll do body; fecha no link, no Esc, no clique fora e no resize ≥1024px; foco preso dentro enquanto aberto e devolvido ao botão ao fechar.

---

## 5. Conteúdo e layout, seção por seção

> Textos em `>` são **literais**. Não reescrever.

### 5.0 `<head>`
- `lang="pt-BR"`.
- `<title>`: `Núcleo ATP | Dr. Alexandre Torelli — Medicina do Exercício e do Esporte em São Paulo`
- `meta description`: `Núcleo ATP — clínica do Dr. Alexandre Torelli, médico do exercício e do esporte. Emagrecimento, ganho de massa muscular, menopausa, andropausa, reposição hormonal, transplante capilar e nutrição. Unidades no Itaim Bibi e em Santana, São Paulo.`
- OG/Twitter: manter `og:site_name` "Núcleo ATP", `og:title` e `twitter:title` = `Núcleo ATP | Dr. Alexandre Torelli — Medicina do Exercício e do Esporte`, descrição = `Núcleo ATP — clínica do Dr. Alexandre Torelli, médico do exercício e do esporte. Emagrecimento, ganho muscular, menopausa, andropausa, implante capilar e nutrição. Unidades no Itaim Bibi e em Santana, São Paulo.`, `og:type` website, `og:locale` pt_BR, `twitter:card` summary_large_image.
- **Novo:** `og:image` 1200×630 (gerar: fundo `--petrol-1`, "Núcleo ATP" em Fraunces creme, "Dr. Alexandre Torelli · Medicina do Exercício e do Esporte" em Inter, fio dourado), `link rel=canonical`, `favicon.svg` (monograma "AT" ou "ATP" em Fraunces creme sobre petróleo) + `apple-touch-icon` 180px, `theme-color` `#0E2F35`.
- Remover `meta keywords` (sem efeito).
- JSON-LD: ver §7.

### 5.1 Header (fixo)
- Marca: **"Dr. Alexandre Torelli"** (Fraunces) + abaixo **"Medicina do Exercício e do Esporte"** (eyebrow).
- Links: `Sobre` → `#sobre` · `Especialidades` → `#especialidades` · `Implante Capilar` → `#implante-capilar` · `Consulta` → `#consulta` · `Contato` → `#contato`. Link ativo por scroll-spy (sublinhado dourado de 1px que desliza entre itens).
- CTA único e persistente: **"Agendar consulta"** → `https://wa.me/5511950889555` (target _blank, `rel="noopener noreferrer"`).
- **Mobile:** marca em 1 linha (só "Dr. Alexandre Torelli", subtítulo some < 400px); CTA vira ícone WhatsApp de 44px com `aria-label="Agendar consulta pelo WhatsApp"` + botão de menu. Corrige o bug atual do CTA quebrando em 2 linhas.
- Menu mobile: os mesmos 5 links + botão "Agendar consulta".
- Skip link "Pular para o conteúdo" → `#main` (manter).

### 5.2 Hero `#inicio` — fundo petróleo (gradiente atual: `radial-gradient(60% 55% at 22% 45%, rgba(46,122,133,.35), transparent 70%), linear-gradient(35deg, #0E2F35 0%, #14474F 55%, #1C5F68 100%)`)
Hoje "Núcleo ATP" aparece 4× na primeira tela (topbar, eyebrow, pílula e H1) e há 3 linhas de ações. Reorganizar sem perder texto:
- **Remover a topbar** "Núcleo ATP | Clínica Bodystrong" (o mesmo texto já está no eyebrow logo abaixo).
- Eyebrow: > Núcleo ATP · Clínica Bodystrong
- Pílula: > Saúde Metabólica e Hormonal
- H1 (quebra manual em 3 linhas no desktop): > Núcleo ATP — Saúde metabólica, hormonal e performance *com precisão médica.* (itálico `--gold-light`)
- Lead: > Medicina do Exercício e do Esporte aplicada a emagrecimento, ganho de massa muscular, saúde hormonal e transplante capilar.
- Ações: primário **"Agendar consulta"** (`https://wa.me/5511950889555`) + secundário **"Conhecer as especialidades"** (`#especialidades`).
- Linha de unidades — vira uma linha discreta de texto com ícone de pin (não botões):
  - > Unidade 1 · Itaim · Leve-me até lá → `https://waze.com/ul?q=Rua%20Joaquim%20Floriano%2C%20466%2C%20Itaim%20Bibi%2C%20S%C3%A3o%20Paulo%20-%20SP%2C%2004534-002&navigate=yes` (aria-label atual: "Abrir no Waze a rota até a Unidade 1, Núcleo ATP, Rua Joaquim Floriano, 466, Itaim Bibi")
  - > Unidade 2 · Santana · Leve-me até lá → `https://waze.com/ul?q=Rua%20Maria%20Curupaiti%2C%20441%2C%20Vila%20Ester%2C%20S%C3%A3o%20Paulo%20-%20SP%2C%2002452-001&navigate=yes` (aria-label: "Abrir no Waze a rota até a Unidade 2, Clínica Bodystrong, Rua Maria Curupaiti, 441, Vila Ester")
- Caption: > Atendimento com avaliação clínica, exames e plano individualizado.
- **Pilares** (faixa na base do hero, 4 colunas desktop / 2×2 mobile, separadas por fios dourados finos):
  1. **Medicina do Exercício e do Esporte** — Base clínica para treino e performance
  2. **Saúde hormonal** — Implantes, menopausa e andropausa
  3. **Transplante capilar FUE** — Coordenação médica e planejamento
  4. **Emagrecimento e composição corporal** — Metas graduais e mensuráveis
- Altura: `min-height: 100svh` só no desktop; no mobile altura natural (o hero atual ocupa >1 tela e empurra tudo).

### 5.3 Sobre `#sobre` — fundo `--paper-2`, grid 7/5
- Pílula: > Sobre o médico
- H2: > Medicina baseada em avaliação, exames e planejamento individual.
- Sub: > Uma abordagem sóbria e criteriosa para cada etapa do cuidado.
- Credenciais (linha em `--gold-text`, tracking leve): > CRM/SP 140909 · RQE 77907 · TEME 181100
- Parágrafos:
  > Atuo como médico do exercício e do esporte, com foco em emagrecimento, ganho de massa muscular e tratamento da menopausa e da andropausa. Realizo implantes hormonais desde 2017. Cada paciente é avaliado clinicamente antes de qualquer conduta, com solicitação de exames quando necessário e construção de um plano individualizado. O acompanhamento nutricional, funcional e oncológico integra esse cuidado.

  > Coordeno uma equipe de transplante capilar, com planejamento de linha frontal e coroa e acompanhamento da evolução. A partir de 2027, passarei também a realizar procedimentos de vibrolipoaspiração na clínica.

  > Minha prática segue a premissa de que resultados consistentes dependem de diagnóstico preciso, metas realistas e acompanhamento contínuo.
- **Bug a corrigir:** a capitular (`::first-letter`) hoje é aplicada no subtítulo e na linha de CRM ("U ma…", "C RM/SP…"). Se usar capitular, aplicar **somente** no 1º parágrafo do texto corrido (`.about-body > p:first-of-type::first-letter`), 3 linhas de altura, Fraunces, `--petrol-2`.
- Última frase ("Minha prática segue…") vira **citação em destaque**: Fraunces itálico 1.5rem, fio dourado à esquerda.
- Card lateral (sticky no desktop) "Áreas de atuação" com ícones atuais:
  - Medicina do Exercício e do Esporte
  - Emagrecimento e composição corporal
  - Menopausa e andropausa
  - Coordenação de transplante capilar FUE

### 5.4 Duas frentes `#unidades` — fundo `--paper`
- Pílula: > Duas frentes
- H2: > Núcleo ATP e Clínica Bodystrong
- Sub: > Duas unidades complementares, com o mesmo padrão de avaliação clínica.
- 2 cards lado a lado (empilhados no mobile), ícones atuais:
  - **Núcleo ATP** — > Unidade 1 · Núcleo de saúde metabólica e hormonal, com avaliação clínica e acompanhamento longitudinal, no Itaim Bibi — São Paulo. — link-seta: "Acompanhar @nucleoatp no Instagram →" → `https://instagram.com/nucleoatp`
  - **Clínica Bodystrong** — > Unidade 2 · Unidade de estética médica, performance e composição corporal, em Santana (Vila Ester) — São Paulo. — link-seta: "Acompanhar @clinicabodystrong no Instagram →" → `https://instagram.com/clinicabodystrong`
- Card com número grande "01"/"02" em Fraunces `--line-2` no canto (decorativo, `aria-hidden`).

### 5.5 Áreas de atendimento `#areas-atendimento` — faixa estreita, fundo `--petrol-1`, texto `--paper`
- H2 (visualmente pequeno, eyebrow-like): > Áreas de atendimento
- Sub: > Cuidado médico integrado, do diagnóstico ao acompanhamento.
- Itens (marquee lento, ver §4.4): Emagrecimento · Ganho de massa muscular · Menopausa · Andropausa · Reposição hormonal · Transplante capilar · Nutrição clínica · Composição corporal · Medicina do exercício e do esporte
- Funciona como respiro visual entre "Unidades" e "Especialidades" (hoje é uma lista solta que parece repetição).

### 5.6 Especialidades `#especialidades` — fundo `--paper-2` (layout em §4.3)
- Pílula: > Especialidades
- H2: > Nove frentes de cuidado, sempre com avaliação prévia.
- Sub: > Cada área é conduzida com critérios clínicos e plano individualizado.

| # | Título | Texto | Marcadores | Foto / alt |
|---|---|---|---|---|
| 01 | Implante Hormonal (`id="implante-hormonal"`) | Inserção de implantes hormonais para reposição prolongada, com avaliação clínica prévia, procedimento em consultório e monitoramento periódico. Realizado pelo Dr. Alexandre Torelli desde 2017. | Avaliação hormonal prévia · Inserção em consultório · Monitoramento periódico | implante-hormonal — "Ambiente de procedimento com instrumentais estéreis para implante hormonal — Núcleo ATP" |
| 02 | Menopausa | Tratamento da fase de transição hormonal com foco em sintomas, composição corporal, sono e qualidade de vida. | Terapia hormonal individualizada · Sintomas e sono · Massa muscular e óssea | menopausa — "Retrato de mulher em consulta sobre menopausa" |
| 03 | Andropausa | Avaliação da queda hormonal masculina, com foco em energia, libido, força e saúde metabólica. | Avaliação hormonal · Energia e libido · Performance e força | andropausa — "Retrato masculino em consulta sobre andropausa" |
| 04 | Ganho de Massa Muscular | Programa de hipertrofia com controle médico, periodização de treino e suporte nutricional e hormonal. | Avaliação de composição corporal · Periodização de treino · Suporte nutricional e hormonal | ganho-massa-muscular — "Atleta em treino de força com acompanhamento médico" |
| 05 | Implante Capilar + badge "técnica FUE" (`id="implante-capilar-card"`) | Transplante capilar com técnica FUE, sob coordenação médica e planejamento individualizado de linha frontal e coroa. | Técnica FUE · Planejamento de linha capilar · Acompanhamento pós-procedimento | implante-capilar-fue — "Fotografia médica de avaliação para transplante capilar FUE" |
| 06 | Vibrolipoaspiração + badge "Em breve" + linha "a partir de 2027" | Procedimento de contorno corporal por vibrolipoaspiração em ambiente cirúrgico completo, com equipe e instrumental dedicados, com previsão de início em 2027 na clínica. | Contorno corporal · Ambiente cirúrgico completo · Protocolo de recuperação | vibrolipoaspiracao — "Fotografia documental de procedimento de contorno corporal" |
| 07 | Planejamento Alimentar | Estratégia alimentar individualizada, integrada ao treino e ao objetivo clínico de cada paciente. | Plano individualizado · Integração com treino · Ajustes periódicos | planejamento-alimentar — "Carrinho de compras cheio de frutas, verduras e legumes orgânicos" |
| 08 | Nutrição Funcional | Abordagem nutricional que considera sintomas, exames e estilo de vida para apoiar equilíbrio metabólico, energia e composição corporal. | Avaliação individualizada · Foco em sintomas e metabolismo · Ajustes ao longo do acompanhamento | nutricao-funcional — "Mesa posta com refeição saudável, salada, vegetais e frutas" |
| 09 | Nutrição Oncológica | Acompanhamento nutricional de suporte em oncologia, com foco em manutenção de peso, massa muscular, sintomas e qualidade de vida durante o tratamento. | Suporte durante o tratamento · Manutenção de peso e massa muscular · Manejo de sintomas | dra-karina-affonso — "Nutricionista Dra. Karina Affonso em consultório" |

- Sem CTA por item (evita "agendar" em todo lugar). Ao fim da seção, um único link-seta discreto: "Agendar consulta" → `https://wa.me/5511950889555`.

### 5.7 Implante capilar (destaque) `#implante-capilar` — fundo `--petrol-2`, texto `--paper`, grid 6/6
- Pílula: > Implante capilar
- H2: > Transplante capilar com técnica FUE
- Lead: > O procedimento é conduzido por uma equipe coordenada pelo Dr. Alexandre Torelli, com desenho de linha capilar, extração e implantação de unidades foliculares e acompanhamento da evolução. Os resultados variam de acordo com cada paciente.
- Passos (lista ordenada, número em Fraunces `--gold-light`, sem caixas pesadas — só fio separador):
  - **01 · Avaliação e planejamento** — Análise da área doadora, definição de linha frontal e estratégia de coroa.
  - **02 · Procedimento (técnica FUE)** — Extração e implantação de unidades foliculares com planejamento individual.
  - **03 · Acompanhamento e resultado** — Revisões programadas para acompanhar a evolução do crescimento.
- CTA contextual (mantido, é o único CTA dourado do site): **"Falar sobre transplante capilar"** → `https://wa.me/5511950889555?text=Ol%C3%A1%2C%20gostaria%20de%20falar%20sobre%20transplante%20capilar.`
- **Foto:** substituir o placeholder atual (caixa com ícone de planta) pela foto `implante-capilar-fue`, recorte vertical 4/5, `object-position: 55% 40%`, com a legenda em pílula sobreposta: > Linha capilar e planejamento

### 5.8 Como funciona a consulta `#consulta` — fundo `--paper-2`
- Pílula: > Como funciona
- H2: > Como funciona a consulta
- Sub: > Quatro etapas para um cuidado claro, do primeiro atendimento ao acompanhamento.
- Timeline horizontal (desktop) / vertical (mobile), linha desenhada uma vez (§4.4):
  1. **Consulta e história clínica** — Levantamento detalhado do histórico, objetivos e queixas.
  2. **Exames e avaliação** — Solicitação e análise de exames conforme a necessidade de cada caso.
  3. **Plano individualizado** — Estratégia clínica, treino e nutrição definidos de forma personalizada.
  4. **Acompanhamento** — Revisões periódicas para ajustes e avaliação da evolução.

### 5.9 Equipe `#equipe` — fundo `--paper`, grid 5/7
(Mover para **antes** do Instagram: a pessoa vem logo após o processo de consulta, fluxo mais natural.)
- Foto `dra-karina-affonso` (4/5, `object-position: 70% 20%`), alt: "Dra. Karina Affonso, nutricionista, em consultório — Núcleo ATP"
- Pílula: > Equipe · H2: > Equipe
- Nome: **Dra. Karina Affonso** · Função: > Nutricionista · Registro (`--gold-text`): > CRN-3 96902
- Texto: > O acompanhamento nutricional da clínica é conduzido pela Dra. Karina Affonso, com atendimento individualizado voltado a planejamento alimentar, nutrição funcional e suporte nutricional em oncologia. O plano é construído a partir da avaliação clínica de cada paciente e integrado ao tratamento médico conduzido pelo Dr. Alexandre Torelli.
- Links: Instagram **@ka.affonso** → `https://www.instagram.com/ka.affonso`.
- **Removidos desta seção:** botão "Agendar consulta" (já está no header) e "Nos avalie no Google" (centralizado no Contato).

### 5.10 Instagram `#instagram` — faixa compacta, fundo `--paper-2`
- Pílula: > Instagram · H2: > Acompanhe nossos perfis · Sub: > Conteúdos das unidades e do consultório, direto da fonte.
- 3 cards-link horizontais (ícone + handle + descrição), hover: fundo `--paper-3` e seta aparece:
  - **@dralexandretorelli** — Saúde metabólica e hormonal → `https://instagram.com/dralexandretorelli`
  - **@nucleoatp** — Núcleo ATP → `https://instagram.com/nucleoatp`
  - **@clinicabodystrong** — Clínica Bodystrong → `https://instagram.com/clinicabodystrong`

### 5.11 Contato `#contato` — fundo `--paper`
- Pílula: > Contato e localização · H2: > Fale com a nossa equipe · Sub: > Agende pelo WhatsApp ou envie uma mensagem pelo formulário.
- **Layout corrigido** (hoje a coluna direita fica vazia e os cards do Google ficam espremidos): desktop grid 6/6 → **esquerda:** unidades + telefone; **direita:** formulário. Abaixo, em largura total: avaliações do Google.
- Bloco "Nossas unidades" — > Duas unidades em São Paulo para atendimento.
  - **Núcleo ATP — Unidade 1** · tag `ITAIM BIBI` (`--gold-text`) · endereço: Rua Joaquim Floriano, 466 — Conjunto 2315 / Itaim Bibi, São Paulo/SP / CEP 04534-002 · links: "Leve-me até lá" (Waze, URL do hero) · "Como chegar" → `https://www.google.com/maps/search/?api=1&query=Rua+Joaquim+Floriano%2C+466%2C+Conjunto+2315%2C+Itaim+Bibi%2C+S%C3%A3o+Paulo+-+SP%2C+04534-002` · WhatsApp (11) 95088-9555
  - **Clínica Bodystrong — Unidade 2** · tag `SANTANA` · Rua Maria Curupaiti, 441 — Sala 5013 / Vila Ester — São Paulo/SP / CEP 02452-001 · "Leve-me até lá" (Waze) · "Como chegar" → `https://www.google.com/maps/search/?api=1&query=Rua+Maria+Curupaiti%2C+441%2C+Sala+5013%2C+Vila+Ester%2C+S%C3%A3o+Paulo+-+SP%2C+02452-001` · WhatsApp (11) 95088-9555
  - Usar `<address>`. "Como chegar" e "Leve-me até lá" lado a lado como dois links pequenos (não botões grandes).
  - Opcional (recomendado): mapa estático leve (imagem) por unidade; **não** embutir iframe do Google Maps (pesa ~1 MB de JS de terceiros).
- Linha telefone: **Telefone e WhatsApp — atende as duas unidades** · (11) 95088-9555 → `https://wa.me/5511950889555`. No mobile, adicionar também `tel:+5511950889555`.
- Botão: **"Agendar pelo WhatsApp"** → `https://wa.me/5511950889555`.
- **Formulário** "Envie uma mensagem" — > Ao enviar, abriremos o WhatsApp com a mensagem pronta. Nenhum dado é armazenado.
  - Nome completo (`autocomplete="name"`, obrigatório) — placeholder "Seu nome" — helper "Como devemos te chamar."
  - E-mail ou telefone (obrigatório) — placeholder "voce@email.com ou (11) 90000-0000" — helper "Usaremos para retornar o contato." — **corrigir** `autocomplete` (hoje `email` aceita telefone): usar `autocomplete="on"`, `inputmode="text"`, validar como e-mail OU telefone BR (10–11 dígitos).
  - Interesse (select obrigatório) — "Selecione uma especialidade" + as 9: Implante Hormonal, Menopausa, Andropausa, Ganho de Massa Muscular, Implante Capilar, Vibrolipoaspiração, Planejamento Alimentar, Nutrição Funcional, Nutrição Oncológica.
  - Mensagem (opcional, `maxlength="600"` com contador) — placeholder "Conte brevemente seu objetivo" — helper "Opcional, mas ajuda na triagem."
  - Botão: **"Enviar pelo WhatsApp"**.
  - Mensagem gerada (manter exatamente): `Olá, Dr. Alexandre Torelli! Meu nome é {nome}. Contato: {contato}. Interesse: {interesse}.` + (se houver) ` Mensagem: {mensagem}` → `https://wa.me/5511950889555?text=` + `encodeURIComponent`.
  - **Validação inline** (hoje depende de um toast da plataforma goskip que não existirá no novo site): erro abaixo do campo, `aria-invalid`, `aria-describedby`, foco no 1º campo inválido, valida no blur e no submit. Mensagem de sucesso inline: "Abrindo o WhatsApp com sua mensagem." (`role="status"`). `trim()` e remoção de caracteres de controle antes de montar o texto.
- **Avaliações do Google** (um único bloco, largura total, 2 cards):
  - Título: > Nos avalie no Google — **bug:** hoje está em creme sobre creme (invisível). Usar `--ink`.
  - Card 1: eyebrow ITAIM BIBI · **Avalie a Unidade 1** · "Núcleo ATP | Dr. Alexandre Torelli | Unidade Itaim Bibi" · ★★★★★ → `https://share.google/HDhaeYqsJv0V45LxR`
  - Card 2: eyebrow SANTANA · **Avalie a Unidade 2** · "Clínica Bodystrong | Dr. Alexandre Torelli | Unidade Santana" · ★★★★★ → `https://maps.app.goo.gl/qJzKW6W8P5naGkMm7?g_st=ic`
  - Nota: > Sua avaliação ajuda outras pessoas a encontrarem um cuidado de verdade.
  - Cards em `--petrol-2` com texto creme (manter o visual escuro atual), lado a lado no desktop, sem quebrar "Avalie a Unidade 1" em duas linhas.

### 5.12 Footer — fundo `--petrol-1`
- Marca: **Dr. Alexandre Torelli** + `· CRM/SP 140909 · RQE 77907 · TEME 181100` (`--gold-light`) — em linha própria abaixo do nome no mobile.
- > Saúde Metabólica e Hormonal · Medicina do Exercício e do Esporte
- Coluna **Marcas:** Núcleo ATP · @nucleoatp (→ instagram.com/nucleoatp) · Clínica Bodystrong · @clinicabodystrong (→ instagram.com/clinicabodystrong)
- Coluna **Instagram:** @dralexandretorelli · @ka.affonso · (11) 95088-9555 (→ wa.me)
- Coluna **Avaliações:** "Avaliar Unidade 1 · Itaim Bibi" (→ share.google/HDhaeYqsJv0V45LxR) · "Avaliar Unidade 2 · Santana" (→ maps.app.goo.gl/qJzKW6W8P5naGkMm7). **Correção:** hoje o link genérico "Nos avalie no Google" do footer leva só à Unidade 2; nomear os dois explicitamente. Ícone alinhado ao texto (hoje fica empilhado acima).
- Legal:
  > Núcleo ATP · Dr. Alexandre Torelli · CRM/SP 140909 · RQE 77907 · TEME 181100

  > Este site tem caráter informativo e não substitui consulta médica. Resultados variam de acordo com cada paciente.

  > © 2026 Dr. Alexandre Torelli — Núcleo ATP | Clínica Bodystrong
  (ano via `new Date().getFullYear()` no build)

### 5.13 Mapa final de CTAs
| Onde | CTA | Destino |
|---|---|---|
| Header (persistente) | Agendar consulta | wa.me |
| Hero | Agendar consulta + Conhecer as especialidades | wa.me / #especialidades |
| Fim de Especialidades | link-seta "Agendar consulta" | wa.me |
| Implante capilar | Falar sobre transplante capilar | wa.me com texto |
| Contato | Agendar pelo WhatsApp + formulário | wa.me |
Sem botão flutuante de WhatsApp (o header já cumpre esse papel). Avaliações do Google: só Contato + footer.

---

## 6. Acessibilidade (WCAG 2.2 AA)
- Contraste ≥ 4,5:1 em todo texto (≥ 3:1 em texto ≥ 24px e ícones funcionais). Ver regra do dourado em §2.1.
- Hierarquia: um `<h1>`, `<h2>` por seção, `<h3>` nos itens. Landmarks: `header`, `nav`, `main`, `footer`.
- Alvos de toque ≥ 44×44 px (os links "Leve-me até lá" hoje têm ~20px de altura).
- Links externos: ícone ↗ discreto + texto "(abre em nova aba)" em `.sr-only`.
- Estrelas decorativas `aria-hidden`; o "G" dos cards de review `aria-hidden` (manter).
- `prefers-reduced-motion` respeitado em tudo (§4).
- Navegação completa por teclado, foco visível, ordem lógica, foco preso no menu aberto.
- `scroll-margin-top` = altura do header em todas as seções-âncora.

---

## 7. SEO técnico
- `canonical`, `og:image`, favicon, `robots.txt`, `sitemap.xml` (via `@astrojs/sitemap`).
- JSON-LD — manter o atual (`MedicalClinic`/`MedicalBusiness`, departments com os 2 endereços, `employee` Physician com CRM/RQE/TEME, `availableService`, `knowsAbout`) com correções:
  - `sameAs` hoje lista o Instagram da nutricionista como se fosse da clínica. Trocar por: `https://instagram.com/nucleoatp`, `https://instagram.com/clinicabodystrong`, `https://instagram.com/dralexandretorelli` + os 2 links do Google.
  - Adicionar `url`, `image` (og-image) e `"@id"`.
  - Adicionar a nutricionista como `Person` com `jobTitle: "Nutricionista"` e `identifier: "CRN-3 96902"`, `sameAs` @ka.affonso.
  - **Não inventar** horário de funcionamento, geo ou preço — só incluir se o Dr. Alexandre informar.
- Textos com HTML semântico real (hoje ok).

---

## 8. Segurança e privacidade
- Zero scripts de terceiros. Fontes e imagens self-hosted (elimina o vazamento do e-mail pessoal nas URLs das fotos e a dependência do `adapta.one` e do `shell.js` da goskip).
- `vercel.json` com headers:
  - `Content-Security-Policy: default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self'; font-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'`
  - `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`
  - `X-Content-Type-Options: nosniff` · `Referrer-Policy: strict-origin-when-cross-origin` · `Permissions-Policy: camera=(), microphone=(), geolocation=()` · `X-Frame-Options: DENY`
- Todo `target="_blank"` com `rel="noopener noreferrer"`.
- Formulário: nada é enviado ao servidor; dados só vão no texto do link do WhatsApp (manter a frase "Nenhum dado é armazenado." — é verdade e deve continuar sendo). Sem analytics que capture campos.
- Se for adicionar analytics: Vercel Web Analytics (sem cookies). Sem cookies → sem banner.
- Conformidade CFM (Res. 2.336/2023): manter nome + CRM + RQE visíveis e o aviso "não substitui consulta médica"; não adicionar antes/depois, preços ou promessas de resultado.

---

## 9. Performance — checklist
- Imagens conforme §3 (o maior ganho: ~21 MB → < 1 MB na página inteira).
- CSS crítico inline pelo Astro; resto em 1 arquivo. Remover regras duplicadas (hoje `.photo` é redefinido 4×).
- Fontes: 2 arquivos variáveis woff2 subset latin; preload só do Fraunces.
- JS: só nav/menu, scroll-spy, accordion das especialidades, marquee pause e formulário — tudo junto < 15 KB.
- `content-visibility: auto` + `contain-intrinsic-size` nas seções abaixo da dobra.
- Cache: assets com hash e `Cache-Control: public, max-age=31536000, immutable`.
- Animações só com `transform`/`opacity`; `will-change` só durante a animação.

---

## 10. Testes e critérios de aceite

### 10.1 Automáticos (rodar no CI e antes de cada deploy)
- **Lighthouse CI** (mobile) com budgets: Perf ≥ 95, A11y = 100, BP = 100, SEO = 100, LCP < 2,0 s, CLS < 0,05, TBT < 100 ms, peso total < 1,2 MB, imagens acima da dobra < 200 KB.
- **axe-core / @axe-core/playwright:** 0 violações.
- **Playwright** (Chromium + WebKit; viewports 390×844, 768×1024, 1440×900):
  - todas as âncoras do menu levam à seção certa e o link ativo atualiza;
  - menu mobile abre/fecha (botão, Esc, link, clique fora) e trava o scroll;
  - accordion de especialidades: 9 itens, abrir um fecha o anterior, foto troca, teclado (↑/↓/Enter) funciona, `#implante-hormonal` e `#implante-capilar-card` abrem o item certo;
  - formulário: erros inline nos 3 obrigatórios; com dados válidos abre `wa.me/5511950889555?text=` com o texto exato de §5.11 (interceptar `window.open`);
  - **teste de conteúdo:** comparar todos os textos da §5 com o DOM (nenhum texto perdido ou alterado) e todos os 20+ links externos com os destinos listados;
  - sem scroll horizontal em 320 px;
  - com `reducedMotion: 'reduce'`: conteúdo visível imediatamente, marquee estático;
  - com JS desabilitado: todo o conteúdo visível e legível (accordion vira lista aberta).
- **Link checker** (`lychee`) nos links externos.
- Validador de HTML e de schema (Rich Results Test / validator.schema.org).

### 10.2 Revisão visual (screenshots obrigatórios, olhar de verdade)
Desktop, tablet e mobile + um frame a ~100 ms do carregamento (sem flash branco) + reduced motion. Bloqueantes: texto sobreposto, CTA quebrando linha, foto com rosto cortado, contraste baixo, seção vazia, layout shift.

### 10.3 Pronto quando
- [ ] Todo o conteúdo da §5 presente, literal.
- [ ] As 9 fotos presentes, otimizadas, self-hosted, sem rosto cortado.
- [ ] Todos os bugs da §0 corrigidos.
- [ ] Metas de Lighthouse batidas em mobile.
- [ ] Testes da §10.1 passando.
- [ ] Publicado na Vercel com headers da §8 verificados (securityheaders.com nota A).

---

## 11. Pontos para validar com o Dr. Alexandre (não bloqueiam a implementação)
1. A foto da Dra. Karina aparece em "Nutrição Oncológica" e em "Equipe". Manter assim (default) ou ele prefere outra foto para a especialidade?
2. O link "Nos avalie no Google" genérico do footer levava só para a unidade Santana — confirmar que o footer pode mostrar as duas unidades.
3. Remoção da topbar "Núcleo ATP | Clínica Bodystrong" (o mesmo texto continua no hero) e dos botões "Agendar consulta"/"Nos avalie no Google" duplicados na seção Equipe.
4. Ele tem horário de atendimento e coordenadas das unidades? Melhoraria o Google (schema) sem mudar o visual.
5. Domínio próprio (ex.: nucleoatp.com.br) para o canonical e o `og:url`.
