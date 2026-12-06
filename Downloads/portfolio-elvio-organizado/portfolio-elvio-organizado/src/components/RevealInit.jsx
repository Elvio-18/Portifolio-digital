'use client';

import { useEffect } from 'react';

// Reproduz o "reveal on scroll" do script do HTML fonte: observa os
// elementos .reveal e adiciona .visible quando entram na tela.
// (No CSS atual .reveal já começa visível, então é só fidelidade
// de comportamento.)
export default function RevealInit() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 },
    );
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return null;
}
