# Portfólio do Elvio — Next.js + Express (organizado)

Versão em código do portfólio, com o conteúdo exato da versão publicada
no Muse: **Next.js no front-end e Express com JavaScript no back-end**.
Aqui o código está organizado por pastas, pronto para abrir no VS Code:
cada seção do site é um componente React, todos os textos ficam num só
arquivo de dados e o CSS fica separado.

## Como rodar

```bash
npm install   # instala as dependências (Next.js, React e Express)
npm run dev   # desenvolvimento, em http://localhost:3000
```

Para a versão de produção:

```bash
npm run build
npm start
```

## Estrutura de pastas

```
portfolio-elvio-organizado/
├── package.json          # dependências e scripts (dev, build, start)
├── server.js             # servidor Express: serve o Next.js + APIs
├── next.config.js        # configuração do Next.js
├── jsconfig.json         # atalho @/ para importar de src/
├── public/               # imagens do site (servidas em /nome-do-arquivo)
│   ├── profile-elvio.webp    # foto de perfil (hero, menu e card)
│   ├── project-backend.webp  # ilustração do card CRUD
│   ├── project-conteudo.webp # ilustração do card FrameLab
│   └── project-design.webp   # ilustração do card de Design
├── src/
│   ├── app/              # páginas e rotas (App Router do Next.js)
│   │   ├── layout.js     # HTML base, metadados e fontes do Google
│   │   ├── page.js       # página inicial: só compõe as seções
│   │   └── api/          # rotas de API do Next (funcionam na Vercel)
│   │       ├── health/route.js   # GET /api/health
│   │       ├── profile/route.js  # GET /api/profile
│   │       ├── projects/route.js # GET /api/projects
│   │       └── feedback/route.js # GET + POST /api/feedback (avaliações)
│   ├── components/       # um arquivo por seção do site (React)
│   │   ├── Navbar.jsx         # cabeçalho fixo + menu mobile
│   │   ├── Hero.jsx           # hero em grade + marquee de temas
│   │   ├── ProfileAnalysis.jsx # 01 — Análise do perfil
│   │   ├── About.jsx          # 02 — Sobre / Quem é o Elvio fora do feed
│   │   ├── Trajectory.jsx     # 03 — Trajetória
│   │   ├── Projects.jsx       # 04 — Projetos (filtro em estado React)
│   │   ├── Stack.jsx          # 05 — Stack / Habilidades em construção
│   │   ├── Identity.jsx       # 06 — Identidade visual (paleta e princípios)
│   │   ├── Routine.jsx        # Rotina que sustenta o portfólio
│   │   ├── Contact.jsx        # 07 — Contato & links (botão copiar Linktree)
│   │   ├── Feedback.jsx       # 08 — Avaliações (nota 1-5 + feedback)
│   │   ├── Footer.jsx         # rodapé
│   │   ├── RevealInit.jsx     # animação de revelar ao rolar a página
│   │   └── RichText.jsx       # ajuda para negrito/itálico dos textos
│   ├── data/
│   │   └── content.js    # TODOS os textos e dados do site num só lugar
│   └── styles/
│       └── globals.css   # CSS completo (paleta neutra, dark mode, marquee)
```

## Como funciona

- **Front-end (Next.js + React):** `src/app/page.js` só junta os
  componentes de `src/components/`. Cada componente lê seus textos de
  `src/data/content.js` — para mudar um texto, edite só esse arquivo.
  Componentes com interatividade usam `'use client'`: `Navbar` (menu
  mobile), `Projects` (filtro Todos / Back-end / Conteúdo / Design em
  estado React) e `Contact` (botão "Copiar link do Linktree").
- **Back-end (Express):** `server.js` serve o Next.js e expõe as APIs
  `GET /api/health`, `GET /api/profile` e `GET /api/projects`, com os
  mesmos dados de `src/data/content.js`.
- **APIs no Next (Vercel):** as rotas em `src/app/api/` devolvem o
  mesmo JSON das APIs do Express. Na Vercel o `server.js` não roda, mas
  essas rotas sim — por isso `/api/health`, `/api/profile` e
  `/api/projects` funcionam lá também.
- **Avaliações dos visitantes:** a seção "08 — Avaliações"
  (`src/components/Feedback.jsx`) mostra a média das notas, a
  quantidade de avaliações e os feedbacks mais recentes, e deixa o
  visitante dar uma nota de 1 a 5 estrelas com um comentário. Os dados
  ficam num arquivo JSON no Vercel Blob (store `portifolio-feedback`):
  `GET /api/feedback` lê e `POST /api/feedback` salva. O acesso usa a
  variável `BLOB_READ_WRITE_TOKEN`, criada automaticamente na Vercel
  quando o store foi ligado ao projeto. Sem essa variável (por exemplo,
  rodando local sem configurar), o formulário mostra uma mensagem de
  erro ao enviar.

## Abrir no VS Code

1. Abra a pasta `portfolio-elvio-organizado` no VS Code
   (`File > Open Folder...`).
2. O atalho `@/` (configurado no `jsconfig.json`) permite importar
   qualquer arquivo de `src/` assim: `import X from '@/components/X'`.
3. Extensões recomendadas: **ESLint** e **Prettier** (o projeto usa
   JavaScript e JSX, sem TypeScript).

## Publicar com endereço próprio (Vercel)

1. Crie um repositório no GitHub (ex.: `portfolio-elvio`) e suba esta pasta.
2. Em https://vercel.com, importe o repositório. O Vercel detecta o
   Next.js sozinho — não precisa mudar nenhuma configuração.
3. O endereço inicial é algo como `portfolio-elvio.vercel.app`. Para
   trocar, em Settings → Domains dá para ligar um domínio próprio ou
   renomear o projeto.
4. Cada `git push` no repositório atualiza o site automaticamente.

## Observação sobre o conteúdo

Os textos são os mesmos do HTML exportado da versão do Muse, com uma
única exceção intencional: a nota de arquitetura. No HTML ela diz que o
site "foi entregue como página estática [...] pronta para migrar para
Next.js (front) + Express (API)". Nesta versão em código o site já roda
com essa arquitetura, então o texto foi atualizado para dizer a verdade
sobre esta versão (ver `architectureNote` em `src/data/content.js`).
