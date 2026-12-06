'use client';

import { useState } from 'react';
import { links } from '@/data/content';

export default function Contact() {
  // 'idle' | 'copied' | 'fallback' — igual ao script do HTML fonte:
  // com clipboard mostra "Link copiado: ...", sem ele mostra o link.
  const [copyState, setCopyState] = useState('idle');

  const copyLink = async () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(links.linktree);
        setCopyState('copied');
        setTimeout(() => setCopyState('idle'), 2600);
        return;
      } catch {
        // Cai no fallback abaixo se a cópia falhar.
      }
    }
    setCopyState('fallback');
    setTimeout(() => setCopyState('idle'), 2600);
  };

  return (
    <section id="contato" style={{ paddingTop: 8 }}>
      <div className="wrap">
        <div className="cta reveal">
          <div className="kicker" style={{ color: 'inherit', opacity: 0.6 }}>
            07 — Contato &amp; links
          </div>
          <h2>
            Vamos construir
            <br />
            o próximo projeto?
          </h2>
          <p>
            Estágio, projeto acadêmico, colaboração em conteúdo tech ou design
            — me chama pelo Instagram ou pelo Linktree. Todos os links oficiais
            estão lá.
          </p>
          <div className="cta-actions">
            <a className="btn" href={links.instagram}>
              Instagram — {links.instagramHandle} ↗
            </a>
            <a className="btn ghost" href={links.linktree}>
              Linktree — elviocoelho19 ↗
            </a>
            <button className="btn ghost" type="button" onClick={copyLink}>
              Copiar link do Linktree
            </button>
          </div>
          <div
            className={`copy-msg${copyState !== 'idle' ? ' show' : ''}`}
            id="copyMsg"
          >
            {copyState === 'fallback'
              ? `Link: ${links.linktreeShort}`
              : `Link copiado: ${links.linktreeShort} ✓`}
          </div>
          <p style={{ fontSize: 13, marginTop: 18, opacity: 0.55 }}>
            Repositório do projeto acadêmico no GitHub:{' '}
            <a
              href={links.github}
              style={{ textDecoration: 'underline', fontWeight: 600 }}
            >
              Elvio-18/CRUD-Gestao-Universitaria ↗
            </a>{' '}
            — também vinculado no card do projeto CRUD acima.
          </p>
        </div>
      </div>
    </section>
  );
}
