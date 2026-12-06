'use client';

import { useState } from 'react';
import { projectFilters, projects, architectureNote } from '@/data/content';

// Bloco de código do card CRUD, com o mesmo destaque de sintaxe do
// HTML fonte (const em .k, strings em .s) e as mesmas quebras de linha.
function CodeBlock() {
  return (
    <div className="code">
      <span className="k">const</span>
      {' express = require('}
      <span className="s">'express'</span>
      {');\n'}
      <span className="k">const</span>
      {' app = express();\napp.use(express.json());\napp.get('}
      <span className="s">'/items'</span>
      {', (req,res)=> res.json([]));\napp.listen(3000);'}
    </div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState('all');
  const visibleProjects =
    filter === 'all'
      ? projects
      : projects.filter((project) => project.filter === filter);

  return (
    <section id="projetos">
      <div className="wrap">
        <div className="sec-head reveal">
          <div>
            <div className="kicker">04 — Projetos</div>
            <h2>
              Projetos &amp; frentes
              <br />
              de trabalho
            </h2>
          </div>
          <p>
            Filtre por área. O destaque é o back-end acadêmico real; as outras
            frentes mostram onde o design e o conteúdo entram.
          </p>
        </div>
        <div className="filters" aria-label="Filtrar projetos">
          {projectFilters.map((item) => (
            <button
              key={item.key}
              type="button"
              className={`filter${filter === item.key ? ' active' : ''}`}
              data-filter={item.key}
              onClick={() => setFilter(item.key)}
            >
              {item.label}
            </button>
          ))}
        </div>
        <div className="projects">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className="p-card reveal"
              data-cat={project.filter}
            >
              <img src={project.image} alt={project.imageAlt} />
              <div className="p-body">
                <div className="p-top">
                  <span className="p-cat">{project.category}</span>
                  <span
                    className="p-status"
                    style={project.statusStyle || undefined}
                  >
                    {project.status}
                  </span>
                </div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                {project.code && <CodeBlock />}
                <div className="p-stack">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                {project.repoLabel && (
                  <p
                    style={{
                      fontFamily: 'var(--mono)',
                      fontSize: 12,
                      color: 'var(--muted)',
                      wordBreak: 'break-all',
                      margin: 0,
                    }}
                  >
                    {project.repoLabel}
                  </p>
                )}
                {project.linkLabel && (
                  <a
                    href={project.repo}
                    className={project.linkClass}
                    style={{ alignSelf: 'flex-start' }}
                  >
                    {project.linkLabel}
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
        <div
          className="reveal"
          style={{
            marginTop: 16,
            background: 'var(--surface)',
            border: '1px dashed var(--line2)',
            borderRadius: 16,
            padding: '16px 18px',
            fontSize: 14,
            color: 'var(--ink2)',
          }}
        >
          <strong style={{ color: 'var(--ink)' }}>
            {architectureNote.title}
          </strong>{' '}
          {architectureNote.body}
          <b>{architectureNote.highlight1}</b>
          {architectureNote.middle}
          <b>{architectureNote.highlight2}</b>
          {architectureNote.end}
        </div>
      </div>
    </section>
  );
}
