'use client';

import { useState } from 'react';
import { profile, links } from '@/data/content';

// Links do menu (o menu principal do HTML fonte não tem "Contato",
// mas o menu móvel tem — por isso as duas listas).
const mainNavLinks = [
  { href: '#sobre', label: 'Sobre' },
  { href: '#trajetoria', label: 'Trajetória' },
  { href: '#projetos', label: 'Projetos' },
  { href: '#stack', label: 'Stack' },
  { href: '#identidade', label: 'Identidade' },
];

const mobileNavLinks = [
  ...mainNavLinks,
  { href: '#contato', label: 'Contato' },
  { href: '#avaliacoes', label: 'Avaliações' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header>
      <div className="wrap header-in">
        <a href="#top" className="logo">
          <span className="logo-mark">
            <img src={profile.profileCard.photo} alt={profile.profileCard.photoAlt} />
          </span>
          <span>
            ELVIO
            <small>FrameLab • Fortaleza</small>
          </span>
        </a>
        <nav className="nav" aria-label="Principal">
          {mainNavLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <a className="btn btn-dark" href={links.instagram}>
            {links.instagramHandle} ↗
          </a>
          <button
            className="menu-btn"
            type="button"
            aria-label="Abrir menu"
            aria-expanded={open}
            aria-controls="mobileNav"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? '✕' : '☰'}
          </button>
        </div>
      </div>
      <nav
        className={`mobile-nav${open ? ' open' : ''}`}
        id="mobileNav"
        aria-label="Menu móvel"
      >
        {mobileNavLinks.map((link) => (
          <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
