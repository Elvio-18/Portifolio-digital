// Renderiza trechos de texto com negrito (<strong>) e itálico (<em>)
// a partir dos segmentos definidos em src/data/content.js.
// Um segmento pode trazer `style` (estilo inline, como no HTML fonte).
export default function RichText({ segments }) {
  return (
    <>
      {segments.map((seg, i) =>
        seg.b ? (
          <strong key={i} style={seg.style}>
            {seg.t}
          </strong>
        ) : seg.i ? (
          <em key={i} style={seg.style}>
            {seg.t}
          </em>
        ) : (
          seg.t
        ),
      )}
    </>
  );
}
