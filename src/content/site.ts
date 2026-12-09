// Todo o conteúdo do site (SPEC §5). Nada de texto hardcoded nos componentes.

export const WHATSAPP = 'https://wa.me/5511950889555';
export const WHATSAPP_TRANSPLANTE =
  'https://wa.me/5511950889555?text=Ol%C3%A1%2C%20gostaria%20de%20falar%20sobre%20transplante%20capilar.';
export const TEL = 'tel:+5511950889555';
export const PHONE_LABEL = '(11) 95088-9555';

export const WAZE_1 =
  'https://waze.com/ul?q=Rua%20Joaquim%20Floriano%2C%20466%2C%20Itaim%20Bibi%2C%20S%C3%A3o%20Paulo%20-%20SP%2C%2004534-002&navigate=yes';
export const WAZE_2 =
  'https://waze.com/ul?q=Rua%20Maria%20Curupaiti%2C%20441%2C%20Vila%20Ester%2C%20S%C3%A3o%20Paulo%20-%20SP%2C%2002452-001&navigate=yes';
export const MAPS_1 =
  'https://www.google.com/maps/search/?api=1&query=Rua+Joaquim+Floriano%2C+466%2C+Conjunto+2315%2C+Itaim+Bibi%2C+S%C3%A3o+Paulo+-+SP%2C+04534-002';
export const MAPS_2 =
  'https://www.google.com/maps/search/?api=1&query=Rua+Maria+Curupaiti%2C+441%2C+Sala+5013%2C+Vila+Ester%2C+S%C3%A3o+Paulo+-+SP%2C+02452-001';

export const GOOGLE_REVIEW_1 = 'https://share.google/HDhaeYqsJv0V45LxR';
export const GOOGLE_REVIEW_2 = 'https://maps.app.goo.gl/qJzKW6W8P5naGkMm7?g_st=ic';

export const IG = {
  alexandre: 'https://instagram.com/dralexandretorelli',
  atp: 'https://instagram.com/nucleoatp',
  bodystrong: 'https://instagram.com/clinicabodystrong',
  karina: 'https://www.instagram.com/ka.affonso',
};

export const head = {
  title: 'Núcleo ATP | Dr. Alexandre Torelli — Medicina do Exercício e do Esporte em São Paulo',
  description:
    'Núcleo ATP — clínica do Dr. Alexandre Torelli, médico do exercício e do esporte. Emagrecimento, ganho de massa muscular, menopausa, andropausa, reposição hormonal, transplante capilar e nutrição. Unidades no Itaim Bibi e em Santana, São Paulo.',
  ogTitle: 'Núcleo ATP | Dr. Alexandre Torelli — Medicina do Exercício e do Esporte',
  ogDescription:
    'Núcleo ATP — clínica do Dr. Alexandre Torelli, médico do exercício e do esporte. Emagrecimento, ganho muscular, menopausa, andropausa, implante capilar e nutrição. Unidades no Itaim Bibi e em Santana, São Paulo.',
  siteName: 'Núcleo ATP',
};

export const creds = 'CRM/SP 140909 · RQE 77907 · TEME 181100';

export const nav = [
  { label: 'Sobre', href: '#sobre' },
  { label: 'Especialidades', href: '#especialidades' },
  { label: 'Implante Capilar', href: '#implante-capilar' },
  { label: 'Consulta', href: '#consulta' },
  { label: 'Contato', href: '#contato' },
];

export const header = {
  brand: 'Dr. Alexandre Torelli',
  sub: 'Medicina do Exercício e do Esporte',
  cta: 'Agendar consulta',
  ctaAria: 'Agendar consulta pelo WhatsApp',
};

export const hero = {
  eyebrow: 'Núcleo ATP · Clínica Bodystrong',
  pill: 'Saúde Metabólica e Hormonal',
  h1: ['Núcleo ATP — Saúde metabólica,', 'hormonal e performance'],
  h1Accent: 'com precisão médica.',
  lead: 'Medicina do Exercício e do Esporte aplicada a emagrecimento, ganho de massa muscular, saúde hormonal e transplante capilar.',
  primary: 'Agendar consulta',
  secondary: 'Conhecer as especialidades',
  units: [
    {
      label: 'Unidade 1 · Itaim',
      link: 'Leve-me até lá',
      href: WAZE_1,
      aria: 'Unidade 1 · Itaim · Leve-me até lá — abrir no Waze a rota até a Unidade 1, Núcleo ATP, Rua Joaquim Floriano, 466, Itaim Bibi',
    },
    {
      label: 'Unidade 2 · Santana',
      link: 'Leve-me até lá',
      href: WAZE_2,
      aria: 'Unidade 2 · Santana · Leve-me até lá — abrir no Waze a rota até a Unidade 2, Clínica Bodystrong, Rua Maria Curupaiti, 441, Vila Ester',
    },
  ],
  caption: 'Atendimento com avaliação clínica, exames e plano individualizado.',
  pillars: [
    { title: 'Medicina do Exercício e do Esporte', text: 'Base clínica para treino e performance' },
    { title: 'Saúde hormonal', text: 'Implantes, menopausa e andropausa' },
    { title: 'Transplante capilar FUE', text: 'Coordenação médica e planejamento' },
    { title: 'Emagrecimento e composição corporal', text: 'Metas graduais e mensuráveis' },
  ],
};

export const sobre = {
  pill: 'Sobre o médico',
  h2: 'Medicina baseada em avaliação, exames e planejamento individual.',
  sub: 'Uma abordagem sóbria e criteriosa para cada etapa do cuidado.',
  creds,
  paragraphs: [
    'Atuo como médico do exercício e do esporte, com foco em emagrecimento, ganho de massa muscular e tratamento da menopausa e da andropausa. Realizo implantes hormonais desde 2017. Cada paciente é avaliado clinicamente antes de qualquer conduta, com solicitação de exames quando necessário e construção de um plano individualizado. O acompanhamento nutricional, funcional e oncológico integra esse cuidado.',
    'Coordeno uma equipe de transplante capilar, com planejamento de linha frontal e coroa e acompanhamento da evolução. A partir de 2027, passarei também a realizar procedimentos de vibrolipoaspiração na clínica.',
  ],
  quote: 'Minha prática segue a premissa de que resultados consistentes dependem de diagnóstico preciso, metas realistas e acompanhamento contínuo.',
  cardTitle: 'Áreas de atuação',
  areas: [
    { icon: 'activity', text: 'Medicina do Exercício e do Esporte' },
    { icon: 'scale', text: 'Emagrecimento e composição corporal' },
    { icon: 'hormone', text: 'Menopausa e andropausa' },
    { icon: 'hair', text: 'Coordenação de transplante capilar FUE' },
  ],
};

export const unidades = {
  pill: 'Duas frentes',
  h2: 'Núcleo ATP e Clínica Bodystrong',
  sub: 'Duas unidades complementares, com o mesmo padrão de avaliação clínica.',
  cards: [
    {
      n: '01',
      icon: 'building',
      title: 'Núcleo ATP',
      text: 'Unidade 1 · Núcleo de saúde metabólica e hormonal, com avaliação clínica e acompanhamento longitudinal, no Itaim Bibi — São Paulo.',
      link: 'Acompanhar @nucleoatp no Instagram',
      href: IG.atp,
    },
    {
      n: '02',
      icon: 'heart',
      title: 'Clínica Bodystrong',
      text: 'Unidade 2 · Unidade de estética médica, performance e composição corporal, em Santana (Vila Ester) — São Paulo.',
      link: 'Acompanhar @clinicabodystrong no Instagram',
      href: IG.bodystrong,
    },
  ],
};

export const areas = {
  h2: 'Áreas de atendimento',
  sub: 'Cuidado médico integrado, do diagnóstico ao acompanhamento.',
  items: [
    'Emagrecimento',
    'Ganho de massa muscular',
    'Menopausa',
    'Andropausa',
    'Reposição hormonal',
    'Transplante capilar',
    'Nutrição clínica',
    'Composição corporal',
    'Medicina do exercício e do esporte',
  ],
};

export type Especialidade = {
  id?: string;
  slug: string;
  title: string;
  badge?: string;
  note?: string;
  text: string;
  bullets: string[];
  photo: string;
  alt: string;
  position: string;
};

export const especialidades = {
  pill: 'Especialidades',
  h2: 'Nove frentes de cuidado, sempre com avaliação prévia.',
  sub: 'Cada área é conduzida com critérios clínicos e plano individualizado.',
  cta: 'Agendar consulta',
  items: [
    {
      id: 'implante-hormonal',
      slug: 'implante-hormonal',
      title: 'Implante Hormonal',
      text: 'Inserção de implantes hormonais para reposição prolongada, com avaliação clínica prévia, procedimento em consultório e monitoramento periódico. Realizado pelo Dr. Alexandre Torelli desde 2017.',
      bullets: ['Avaliação hormonal prévia', 'Inserção em consultório', 'Monitoramento periódico'],
      photo: 'implante-hormonal',
      alt: 'Ambiente de procedimento com instrumentais estéreis para implante hormonal — Núcleo ATP',
      position: '50% 50%',
    },
    {
      slug: 'menopausa',
      title: 'Menopausa',
      text: 'Tratamento da fase de transição hormonal com foco em sintomas, composição corporal, sono e qualidade de vida.',
      bullets: ['Terapia hormonal individualizada', 'Sintomas e sono', 'Massa muscular e óssea'],
      photo: 'menopausa',
      alt: 'Retrato de mulher em consulta sobre menopausa',
      position: '65% 25%',
    },
    {
      slug: 'andropausa',
      title: 'Andropausa',
      text: 'Avaliação da queda hormonal masculina, com foco em energia, libido, força e saúde metabólica.',
      bullets: ['Avaliação hormonal', 'Energia e libido', 'Performance e força'],
      photo: 'andropausa',
      alt: 'Retrato masculino em consulta sobre andropausa',
      position: '30% 30%',
    },
    {
      slug: 'ganho-massa-muscular',
      title: 'Ganho de Massa Muscular',
      text: 'Programa de hipertrofia com controle médico, periodização de treino e suporte nutricional e hormonal.',
      bullets: ['Avaliação de composição corporal', 'Periodização de treino', 'Suporte nutricional e hormonal'],
      photo: 'ganho-massa-muscular',
      alt: 'Atleta em treino de força com acompanhamento médico',
      position: '50% 30%',
    },
    {
      id: 'implante-capilar-card',
      slug: 'implante-capilar',
      title: 'Implante Capilar',
      badge: 'técnica FUE',
      text: 'Transplante capilar com técnica FUE, sob coordenação médica e planejamento individualizado de linha frontal e coroa.',
      bullets: ['Técnica FUE', 'Planejamento de linha capilar', 'Acompanhamento pós-procedimento'],
      photo: 'implante-capilar-fue',
      alt: 'Fotografia médica de avaliação para transplante capilar FUE',
      position: '55% 40%',
    },
    {
      slug: 'vibrolipoaspiracao',
      title: 'Vibrolipoaspiração',
      badge: 'Em breve',
      note: 'a partir de 2027',
      text: 'Procedimento de contorno corporal por vibrolipoaspiração em ambiente cirúrgico completo, com equipe e instrumental dedicados, com previsão de início em 2027 na clínica.',
      bullets: ['Contorno corporal', 'Ambiente cirúrgico completo', 'Protocolo de recuperação'],
      photo: 'vibrolipoaspiracao',
      alt: 'Fotografia documental de procedimento de contorno corporal',
      position: '50% 50%',
    },
    {
      slug: 'planejamento-alimentar',
      title: 'Planejamento Alimentar',
      text: 'Estratégia alimentar individualizada, integrada ao treino e ao objetivo clínico de cada paciente.',
      bullets: ['Plano individualizado', 'Integração com treino', 'Ajustes periódicos'],
      photo: 'planejamento-alimentar',
      alt: 'Carrinho de compras cheio de frutas, verduras e legumes orgânicos',
      position: '50% 50%',
    },
    {
      slug: 'nutricao-funcional',
      title: 'Nutrição Funcional',
      text: 'Abordagem nutricional que considera sintomas, exames e estilo de vida para apoiar equilíbrio metabólico, energia e composição corporal.',
      bullets: ['Avaliação individualizada', 'Foco em sintomas e metabolismo', 'Ajustes ao longo do acompanhamento'],
      photo: 'nutricao-funcional',
      alt: 'Mesa posta com refeição saudável, salada, vegetais e frutas',
      position: '50% 50%',
    },
    {
      slug: 'nutricao-oncologica',
      title: 'Nutrição Oncológica',
      text: 'Acompanhamento nutricional de suporte em oncologia, com foco em manutenção de peso, massa muscular, sintomas e qualidade de vida durante o tratamento.',
      bullets: ['Suporte durante o tratamento', 'Manutenção de peso e massa muscular', 'Manejo de sintomas'],
      photo: 'dra-karina-affonso',
      alt: 'Nutricionista Dra. Karina Affonso em consultório',
      position: '70% 20%',
    },
  ] satisfies Especialidade[],
};

export const implante = {
  pill: 'Implante capilar',
  h2: 'Transplante capilar com técnica FUE',
  lead: 'O procedimento é conduzido por uma equipe coordenada pelo Dr. Alexandre Torelli, com desenho de linha capilar, extração e implantação de unidades foliculares e acompanhamento da evolução. Os resultados variam de acordo com cada paciente.',
  steps: [
    { n: '01', title: 'Avaliação e planejamento', text: 'Análise da área doadora, definição de linha frontal e estratégia de coroa.' },
    { n: '02', title: 'Procedimento (técnica FUE)', text: 'Extração e implantação de unidades foliculares com planejamento individual.' },
    { n: '03', title: 'Acompanhamento e resultado', text: 'Revisões programadas para acompanhar a evolução do crescimento.' },
  ],
  cta: 'Falar sobre transplante capilar',
  caption: 'Linha capilar e planejamento',
  photo: 'implante-capilar-fue',
  alt: 'Fotografia médica de avaliação para transplante capilar FUE',
  position: '55% 40%',
};

export const consulta = {
  pill: 'Como funciona',
  h2: 'Como funciona a consulta',
  sub: 'Quatro etapas para um cuidado claro, do primeiro atendimento ao acompanhamento.',
  steps: [
    { title: 'Consulta e história clínica', text: 'Levantamento detalhado do histórico, objetivos e queixas.' },
    { title: 'Exames e avaliação', text: 'Solicitação e análise de exames conforme a necessidade de cada caso.' },
    { title: 'Plano individualizado', text: 'Estratégia clínica, treino e nutrição definidos de forma personalizada.' },
    { title: 'Acompanhamento', text: 'Revisões periódicas para ajustes e avaliação da evolução.' },
  ],
};

export const equipe = {
  pill: 'Equipe',
  h2: 'Equipe',
  name: 'Dra. Karina Affonso',
  role: 'Nutricionista',
  reg: 'CRN-3 96902',
  text: 'O acompanhamento nutricional da clínica é conduzido pela Dra. Karina Affonso, com atendimento individualizado voltado a planejamento alimentar, nutrição funcional e suporte nutricional em oncologia. O plano é construído a partir da avaliação clínica de cada paciente e integrado ao tratamento médico conduzido pelo Dr. Alexandre Torelli.',
  ig: '@ka.affonso',
  igHref: IG.karina,
  photo: 'dra-karina-affonso',
  alt: 'Dra. Karina Affonso, nutricionista, em consultório — Núcleo ATP',
  position: '70% 20%',
};

export const instagram = {
  pill: 'Instagram',
  h2: 'Acompanhe nossos perfis',
  sub: 'Conteúdos das unidades e do consultório, direto da fonte.',
  cards: [
    { handle: '@dralexandretorelli', text: 'Saúde metabólica e hormonal', href: IG.alexandre },
    { handle: '@nucleoatp', text: 'Núcleo ATP', href: IG.atp },
    { handle: '@clinicabodystrong', text: 'Clínica Bodystrong', href: IG.bodystrong },
  ],
};

export const contato = {
  pill: 'Contato e localização',
  h2: 'Fale com a nossa equipe',
  sub: 'Agende pelo WhatsApp ou envie uma mensagem pelo formulário.',
  unitsTitle: 'Nossas unidades',
  unitsSub: 'Duas unidades em São Paulo para atendimento.',
  units: [
    {
      name: 'Núcleo ATP — Unidade 1',
      tag: 'ITAIM BIBI',
      address: ['Rua Joaquim Floriano, 466 — Conjunto 2315', 'Itaim Bibi, São Paulo/SP', 'CEP 04534-002'],
      waze: WAZE_1,
      maps: MAPS_1,
    },
    {
      name: 'Clínica Bodystrong — Unidade 2',
      tag: 'SANTANA',
      address: ['Rua Maria Curupaiti, 441 — Sala 5013', 'Vila Ester — São Paulo/SP', 'CEP 02452-001'],
      waze: WAZE_2,
      maps: MAPS_2,
    },
  ],
  wazeLabel: 'Leve-me até lá',
  mapsLabel: 'Como chegar',
  phoneTitle: 'Telefone e WhatsApp — atende as duas unidades',
  button: 'Agendar pelo WhatsApp',
  form: {
    title: 'Envie uma mensagem',
    note: 'Ao enviar, abriremos o WhatsApp com a mensagem pronta. Nenhum dado é armazenado.',
    name: { label: 'Nome completo', placeholder: 'Seu nome', helper: 'Como devemos te chamar.', error: 'Informe seu nome completo.' },
    contact: {
      label: 'E-mail ou telefone',
      placeholder: 'voce@email.com ou (11) 90000-0000',
      helper: 'Usaremos para retornar o contato.',
      error: 'Informe um e-mail válido ou um telefone com DDD.',
    },
    interest: { label: 'Interesse', placeholder: 'Selecione uma especialidade', error: 'Selecione uma especialidade.' },
    message: { label: 'Mensagem', placeholder: 'Conte brevemente seu objetivo', helper: 'Opcional, mas ajuda na triagem.' },
    submit: 'Enviar pelo WhatsApp',
    success: 'Abrindo o WhatsApp com sua mensagem.',
  },
  reviews: {
    title: 'Nos avalie no Google',
    note: 'Sua avaliação ajuda outras pessoas a encontrarem um cuidado de verdade.',
    cards: [
      {
        tag: 'ITAIM BIBI',
        title: 'Avalie a Unidade 1',
        text: 'Núcleo ATP | Dr. Alexandre Torelli | Unidade Itaim Bibi',
        href: GOOGLE_REVIEW_1,
      },
      {
        tag: 'SANTANA',
        title: 'Avalie a Unidade 2',
        text: 'Clínica Bodystrong | Dr. Alexandre Torelli | Unidade Santana',
        href: GOOGLE_REVIEW_2,
      },
    ],
  },
};

export const footer = {
  brand: 'Dr. Alexandre Torelli',
  creds: '· CRM/SP 140909 · RQE 77907 · TEME 181100',
  tagline: 'Saúde Metabólica e Hormonal · Medicina do Exercício e do Esporte',
  cols: [
    {
      title: 'Marcas',
      links: [
        { label: 'Núcleo ATP', text: 'Núcleo ATP' },
        { label: '@nucleoatp', href: IG.atp },
        { label: 'Clínica Bodystrong', text: 'Clínica Bodystrong' },
        { label: '@clinicabodystrong', href: IG.bodystrong },
      ],
    },
    {
      title: 'Instagram',
      links: [
        { label: '@dralexandretorelli', href: IG.alexandre },
        { label: '@ka.affonso', href: IG.karina },
        { label: PHONE_LABEL, href: WHATSAPP },
      ],
    },
    {
      title: 'Avaliações',
      links: [
        { label: 'Avaliar Unidade 1 · Itaim Bibi', href: GOOGLE_REVIEW_1 },
        { label: 'Avaliar Unidade 2 · Santana', href: GOOGLE_REVIEW_2 },
      ],
    },
  ] as { title: string; links: { label: string; href?: string; text?: string }[] }[],
  legal: 'Núcleo ATP · Dr. Alexandre Torelli · CRM/SP 140909 · RQE 77907 · TEME 181100',
  disclaimer: 'Este site tem caráter informativo e não substitui consulta médica. Resultados variam de acordo com cada paciente.',
  copyright: (year: number) => `© ${year} Dr. Alexandre Torelli — Núcleo ATP | Clínica Bodystrong`,
};
