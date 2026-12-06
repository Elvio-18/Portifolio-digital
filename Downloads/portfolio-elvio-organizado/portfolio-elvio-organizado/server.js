// Back-end em Express (JavaScript) servindo o front-end em Next.js.
// Roda em desenvolvimento com `npm run dev` e em produção com `npm run build` + `npm start`.
const express = require('express');
const next = require('next');
const { projects, profile, links } = require('./src/data/content');

const port = parseInt(process.env.PORT, 10) || 3000;
const dev = process.env.NODE_ENV !== 'production';
const app = next({ dev });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  const server = express();
  server.use(express.json());

  // API do portfólio (Express)
  server.get('/api/health', (req, res) => {
    res.json({ status: 'ok', app: 'portfolio-elvio' });
  });

  server.get('/api/profile', (req, res) => {
    res.json({ profile, links });
  });

  server.get('/api/projects', (req, res) => {
    res.json(projects);
  });

  // Todo o resto vai para o Next.js
  server.all('*', (req, res) => handle(req, res));

  server.listen(port, () => {
    // eslint-disable-next-line no-console
    console.log(`> Portfólio no ar em http://localhost:${port}`);
  });
});
