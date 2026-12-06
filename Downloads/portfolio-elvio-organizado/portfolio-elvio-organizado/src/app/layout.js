import '../styles/globals.css';

export const metadata = {
  title: 'Elvio — Portfólio | Sistemas de Informação, Código & Design',
  description:
    'Portfólio de Elvio — estudante de Sistemas de Informação na Uni7, criador do FrameLab, desenvolvedor back-end em formação e futuro designer gráfico. Fortaleza, CE.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="icon" href="data:," />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400&family=IBM+Plex+Mono:wght@400;500&family=Newsreader:ital,opsz,wght@1,6..72,400;1,6..72,500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
