// Conteúdo do portfólio — extraído do HTML exportado da versão
// publicada no Muse (Portfolio_Elvio.bin) e organizado para o
// Next.js + Express. Todos os textos visíveis são idênticos aos do
// arquivo fonte, exceto a nota de arquitetura (ver comentário abaixo).
//
// Segmentos de texto rico usam { t: 'texto', b: true } para negrito
// (<strong>) e { t: 'texto', i: true } para itálico (<em>).

const profile = {
  name: 'Elvio Gabriel Coelho Giraudo',
  shortName: 'Elvio',
  brand: 'FrameLab',
  location: 'Fortaleza, CE',
  role: 'Estudante de Sistemas de Informação na Uni7',
  tagline: 'Código, design e rotina real de estudante.',
  availability: 'Disponível para projetos & estágios • Fortaleza, CE',
  leadSegments: [
    { t: 'Sou ' },
    { t: 'Elvio', b: true },
    { t: ', estudante de ' },
    { t: 'Sistemas de Informação na Uni7', b: true },
    { t: ' e criador do ' },
    { t: 'FrameLab', b: true },
    {
      t: '. Construo back-end com Node e Express, estudo design gráfico e compartilho no Instagram a jornada entre aula, código, setup e lifestyle — sem exagero, com consistência.',
    },
  ],
  badges: [
    '🎓 Uni7 — Sistemas de Informação',
    '💻 Node.js + Express',
    '🎨 Futuro designer gráfico',
    '📍 Fortaleza, CE',
  ],
  heroPhoto: '/profile-elvio.webp',
  heroPhotoAlt:
    'Foto de perfil profissional de Elvio com fundo sólido claro, óculos pretos e camisa preta, rosto totalmente visível',
  heroBadge: 'Foto de perfil • Elvio — FrameLab',
  profileCard: {
    photo: '/profile-elvio.webp',
    photoAlt: 'Foto de perfil de Elvio',
    name: 'Elvio — FrameLab',
    subtitle: 'Tech & Lifestyle • Blogueiro • Criador de conteúdo',
    stats: [
      { value: '18', label: 'Posts' },
      { value: 'SI', label: 'Uni7' },
      { value: 'CE', label: 'Fortaleza' },
    ],
  },
  marquee: [
    'Programação',
    'Python',
    'Node.js',
    'Express',
    'Setup & Workspace',
    'Rotina de estudos',
    'Design gráfico',
    'Tech & Lifestyle',
  ],
  heroNote:
    'Portfólio construído a partir da análise do Instagram @elvio.coe e da trajetória acadêmica.',
  aboutIntro:
    'Descrição profissional baseada no currículo de Elvio Gabriel Coelho Giraudo — formação, conhecimentos técnicos, cursos, certificações e projetos.',
  // Parágrafos do "Quem é o Elvio fora do feed", com os destaques
  // em negrito exatamente como no HTML fonte.
  about: [
    [
      { t: 'Sou ' },
      { t: 'Elvio Gabriel Coelho Giraudo', b: true },
      { t: ', estudante do ' },
      { t: '4º semestre de Sistemas de Informação na UNI7', b: true },
      { t: ', em Fortaleza (CE), em busca da ' },
      { t: 'primeira oportunidade profissional na área de tecnologia', b: true },
      {
        t: '. Tenho grande facilidade de aprendizado, comprometimento e entusiasmo para aplicar meus conhecimentos acadêmicos na prática, contribuindo com a equipe enquanto me desenvolvo continuamente.',
      },
    ],
    [
      { t: 'Minha base combina ' },
      { t: 'tecnologia, suporte e criação', b: true },
      { t: '. Domino o ' },
      { t: 'Pacote Office', b: true },
      { t: ', faço ' },
      { t: 'montagem e reparo de computadores', b: true },
      { t: ' e atuo com ' },
      { t: 'design no Canva e ferramentas de IA para design', b: true },
      { t: ', ' },
      { t: 'edição de vídeo com CapCut e OBS Studio', b: true },
      { t: ' e ' },
      { t: 'edição de fotografia no Adobe Photo Express', b: true },
      { t: '. Também tenho experiência com ' },
      { t: 'captação de leads', b: true },
      {
        t: ' e com criação e venda de infoprodutos digitais em plataformas como Kiwify e Hotmart.',
      },
    ],
    [
      {
        t: 'Fora da sala de aula, levo a tecnologia para a comunidade: apresentei em ',
      },
      { t: 'rede pública', b: true },
      { t: ' projetos sobre o ' },
      { t: 'uso de ferramentas de IA para estudos com foco no ENEM', b: true },
      { t: ' e sobre ' },
      { t: 'privacidade e segurança de dados nas redes sociais', b: true },
      {
        t: '. É esse perfil — técnico, comunicativo e proativo — que também sustento no FrameLab, transformando estudo e rotina em portfólio.',
      },
    ],
  ],
  skills: [
    'Pacote Office',
    'Montagem e reparo de computadores',
    'Design com Canva',
    'Captação de Leads',
    'Ferramentas de IA para design',
    'CapCut • OBS Studio',
    'Adobe Photo Express',
  ],
  softSkills: [
    'Proatividade',
    'Comunicação interpessoal',
    'Trabalho em equipe',
    'Facilidade de aprendizagem',
    'Atendimento ao público',
  ],
  education: {
    title: 'Sistemas de Informação — Uni7 • 4º semestre',
    text: 'Fortaleza / CE — em busca da primeira oportunidade profissional em tecnologia',
  },
  courses: [
    { name: 'Informática Básica e Pacote Office — Senac Centro', year: '(2024)' },
    { name: 'Introdução ao Mundo de Dados — Preditiva.ai', year: '(2025)' },
    { name: 'Banco de Dados — Fundação Bradesco', year: '(2025)' },
    { name: 'Algoritmos — Curso em Vídeo', year: '(2025)' },
    { name: 'Workshop Imersão Digital — Digital College', year: '(2025)' },
    { name: 'Jovens Empreendedores Digitais — IFCE', year: '(2026)' },
    { name: 'Montagem e Reparo de Microcomputadores — SENAI', year: '(2026)' },
  ],
  communityProjects: [
    {
      name: 'Criação e venda de infoprodutos digitais — Kiwify, Hotmart e redes sociais',
      year: '(2023)',
    },
    {
      name: 'Projeto em rede pública: IA para estudos com foco no ENEM',
      year: '(2024)',
    },
    {
      name: 'Projeto em rede pública: privacidade e segurança de dados nas redes sociais',
      year: '(2026)',
    },
  ],
  personalBrand: {
    title: 'FrameLab — @elvio.coe',
    text: 'Tech & Lifestyle • linktr.ee/elviocoelho19',
  },
};

const links = {
  // Hrefs exatamente como no HTML fonte (Instagram sem "www").
  instagram: 'https://instagram.com/elvio.coe',
  instagramHandle: '@elvio.coe',
  linktree:
    'https://linktr.ee/elviocoelho19?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAZXh0bgNhZW0CMTEAcGRvZgJzcnRjBmFwcF9pZA85MzY2MTk3NDMzOTI0NTkAAaePJ4baPlyA6urlaGlk-VWF5m9q-tQRUmDdFP_xXv8Y8l1OjmcQxVcrPd_ENA_aem_GMuf2I7A4GH_4Z49Z-sitQ',
  linktreeShort: 'linktr.ee/elviocoelho19',
  // Definidos aqui (e servidos pela API), mas não renderizados no
  // HTML fonte — por isso não aparecem em nenhum componente.
  linkedin: 'https://www.linkedin.com/in/elvio-gabriel-8744b92b9',
  whatsapp: 'https://wa.me/85992341246',
  github: 'https://github.com/Elvio-18/CRUD-Gestao-Universitaria',
};

const analysis = {
  intro:
    'Leitura do @elvio.coe: posicionamento, temas recorrentes e identidade que deram base a este portfólio.',
  cards: [
    {
      title: 'Posicionamento',
      headline: 'Tech & Lifestyle, sem personagem',
      text: 'Bio direta — blogueiro, futuro designer gráfico e universitário em SI. O perfil mistura tecnologia com vida real: não é só código, é rotina.',
      tags: ['FrameLab', 'Criador', 'Fortaleza'],
    },
    {
      title: 'Conteúdo recorrente',
      headline: 'Código, setup e constância',
      text: 'Programação e Python, setup gamer e espaço de trabalho, rotina de estudos e treino. A força está na repetição: estudar, montar, compartilhar.',
      tags: ['Python', 'Setup', 'Estudos', 'Lifestyle'],
    },
    {
      title: 'Identidade visual',
      headline: 'Limpa, sóbria, profissional',
      text: 'Preferência por visual minimalista, sem cores vibrantes nem desenho caricato. Tons neutros, respiro e hierarquia clara — a mesma linguagem deste site.',
      tags: ['Minimalista', 'Neutros', 'Profissional'],
    },
  ],
  note:
    'Nota sobre WhatsApp: não há acesso de leitura às conversas/arquivos pessoais do WhatsApp pelo Muse — por isso nenhum dado de lá foi inventado aqui. Links públicos usados: Instagram e Linktree da bio.',
};

const trajectory = [
  {
    period: 'Atual • Uni7',
    title: 'Sistemas de Informação — Uni7',
    label: 'Graduação',
    labelLight: false,
    text: 'Base em programação, lógica e desenvolvimento de sistemas. Projeto prático em aula: servidor back-end CRUD com Node e Express, trabalhando rotas, requisições e organização de código.',
  },
  {
    period: 'Atual • Senac Centro',
    title: 'Introdução ao Mundo Digital — Senac',
    label: 'Curso livre',
    labelLight: true,
    text: 'Curso focado em Microsoft 365 e noções de informática. Reforço de produtividade, ferramentas e presença digital profissional.',
  },
  {
    period: 'Em construção • Online',
    title: 'FrameLab — Criação de conteúdo',
    label: 'Marca pessoal',
    labelLight: true,
    text: 'Perfil @elvio.coe com 18 publicações sobre programação, setup, rotina de estudos e lifestyle. Laboratório público para testar design, roteiro e constância — com roteiros maiores e mais detalhados.',
  },
];

const projectFilters = [
  { key: 'all', label: 'Todos' },
  { key: 'backend', label: 'Back-end' },
  { key: 'conteudo', label: 'Conteúdo' },
  { key: 'design', label: 'Design' },
];

const projects = [
  {
    id: 'crud-gestao-universitaria',
    filter: 'backend',
    category: 'Back-end • Acadêmico',
    title: 'CRUD Gestão Universitária — Node.js + Express',
    description:
      'Servidor back-end acadêmico de gestão universitária com operações de criar, ler, atualizar e deletar. Estrutura de rotas, respostas JSON e organização em Express — a base para evoluir para Next.js no front-end e APIs mais completas. Código completo disponível no GitHub.',
    code: "const express = require('express');\nconst app = express();\napp.use(express.json());\napp.get('/items', (req,res)=> res.json([]));\napp.listen(3000);",
    image: '/project-backend.webp',
    imageAlt: 'Ilustração minimalista de servidor, banco de dados e API',
    tags: ['Node.js', 'Express', 'JavaScript', 'REST'],
    repo: 'https://github.com/Elvio-18/CRUD-Gestao-Universitaria',
    repoLabel: 'github.com/Elvio-18/CRUD-Gestao-Universitaria',
    linkLabel: 'Ver repositório no GitHub ↗',
    linkClass: 'btn btn-dark',
    status: 'Feito em aula',
  },
  {
    id: 'framelab-conteudo',
    filter: 'conteudo',
    category: 'Conteúdo • Instagram',
    title: 'FrameLab — Tech & Lifestyle',
    description:
      'Série de conteúdo no @elvio.coe sobre rotina de estudante de SI em Fortaleza: Python, setup, estudos e lifestyle. 18 posts publicados e identidade em evolução para design gráfico.',
    code: null,
    image: '/project-conteudo.webp',
    imageAlt: 'Ilustração de mesa de estudos com notebook e caderno',
    tags: ['Instagram', 'Roteiro', 'Reels', 'Linktree'],
    repo: 'https://instagram.com/elvio.coe',
    repoLabel: null,
    linkLabel: 'Abrir Instagram ↗',
    linkClass: 'btn',
    status: 'Ativo',
  },
  {
    id: 'estudos-design',
    filter: 'design',
    category: 'Design • Em formação',
    title: 'Estudos de Design & Identidade',
    description:
      'Direção visual do FrameLab: paleta neutra, tipografia limpa e composição sóbria. Interesse em design gráfico aplicado a conteúdo tech — sem infantilizar, sem poluir.',
    code: null,
    image: '/project-design.webp',
    imageAlt: 'Ilustração de mesa de design com paleta de cores neutras, papéis e tablet',
    tags: ['Identidade visual', 'Tipografia', 'Layout', 'Microsoft 365'],
    repo: 'https://linktr.ee/elviocoelho19?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAZXh0bgNhZW0CMTEAcGRvZgJzcnRjBmFwcF9pZA85MzY2MTk3NDMzOTI0NTkAAaePJ4baPlyA6urlaGlk-VWF5m9q-tQRUmDdFP_xXv8Y8l1OjmcQxVcrPd_ENA_aem_GMuf2I7A4GH_4Z49Z-sitQ',
    repoLabel: null,
    linkLabel: null,
    linkClass: null,
    status: 'Estudando',
    // No HTML fonte, o selo deste card tem estilo inline próprio.
    statusStyle: {
      background: 'var(--bg2)',
      color: 'var(--ink2)',
      borderColor: 'var(--line)',
    },
  },
];

// ÚNICA divergência intencional de texto em relação ao HTML do Muse:
// lá a nota diz que o site "foi entregue como página estática rápida
// (HTML/CSS/JS) [...] já está pronta para migrar para Next.js (front)
// + Express (API) quando você for hospedar a versão completa". Nesta
// versão em código o site JÁ roda com essa arquitetura, então copiar o
// texto literal faria o site se descrever errado. O texto abaixo mantém
// o título original e diz a verdade sobre esta versão.
const architectureNote = {
  title: 'Arquitetura que você pediu — e como este site se encaixa:',
  body: 'você citou Node + Next.js no front-end e Express com JS no back-end. Esta versão roda exatamente assim: ',
  highlight1: 'Next.js (front)',
  middle: ' + ',
  highlight2: 'Express (API)',
  end: ', servindo o site e as APIs /api/profile e /api/projects.',
};

const stack = [
  {
    icon: '💻',
    title: 'Back-end',
    items: [
      { name: 'Node.js', level: 'Em prática', width: 62 },
      { name: 'Express', level: 'Em prática', width: 60 },
      { name: 'APIs REST / CRUD', level: 'Em prática', width: 58 },
    ],
  },
  {
    icon: '🌐',
    title: 'Front-end',
    items: [
      { name: 'JavaScript', level: 'Estudando', width: 52 },
      { name: 'HTML & CSS', level: 'Estudando', width: 55 },
      { name: 'Next.js', level: 'Próximo passo', width: 28 },
    ],
  },
  {
    icon: '🐍',
    title: 'Linguagens & Base',
    items: [
      { name: 'Python', level: 'Conteúdo + estudos', width: 48 },
      { name: 'Lógica de programação', level: 'Em prática', width: 60 },
      { name: 'Informática / M365', level: 'Senac', width: 64 },
    ],
  },
  {
    icon: '🎨',
    title: 'Design & Conteúdo',
    items: [
      { name: 'Identidade visual', level: 'Explorando', width: 42 },
      { name: 'Roteiro para Reels', level: 'Em prática', width: 56 },
      { name: 'Design gráfico', level: 'Objetivo', width: 38 },
    ],
  },
];

const identity = {
  paletteIntro:
    'Extraída das ilustrações e da preferência do perfil: preto suave, pedras e beges quentes. Nada vibrante, nada caricato.',
  palette: ['#161513', '#3D3A36', '#8A8175', '#B8B0A3', '#F6F4F1'],
  typographySegments: [
    { t: 'Tipografia: ' },
    { t: 'Archivo', b: true, style: { color: 'var(--ink)' } },
    { t: ' para títulos e texto, ' },
    { t: 'IBM Plex Mono', b: true, style: { color: 'var(--ink)' } },
    { t: ' para detalhes técnicos, ' },
    { t: 'Newsreader itálico', i: true },
    { t: ' para destaques editoriais.' },
  ],
  principles: [
    {
      title: 'Rosto e ideia sempre visíveis.',
      text: 'Em designs com foto, enquadramento sem cortar o rosto. Em texto, hierarquia sem esconder o essencial.',
    },
    {
      title: 'Sem pessoas reais inventadas.',
      text: 'Ilustração e animação no lugar de cenas realistas falsas — coerente com o conteúdo do FrameLab.',
    },
    {
      title: 'Menos, mas constante.',
      text: 'Rotina real de estudante vale mais que produção perfeita e rara.',
    },
  ],
};

// Horários em caixa alta exatamente como no HTML fonte.
const routine = [
  { time: '06:00 — 06:30', title: 'Acordar + café', text: 'Começo cedo, sem pressa. Café antes de qualquer tela virar distração.' },
  { time: 'MANHÃ • UNI7', title: 'Aulas de SI', text: 'Faculdade em Fortaleza. É daqui que saiu o projeto CRUD em Node + Express.' },
  { time: 'SENAC • CENTRO', title: 'Mundo Digital', text: 'Microsoft 365 e informática, no Centro de Fortaleza.' },
  { time: 'FOCO • META', title: 'Estudar sem celular', text: 'A principal distração é o celular. Estudar sem mexer nele é o sinal de progresso.' },
];

module.exports = {
  profile,
  links,
  analysis,
  trajectory,
  projectFilters,
  projects,
  architectureNote,
  stack,
  identity,
  routine,
};
