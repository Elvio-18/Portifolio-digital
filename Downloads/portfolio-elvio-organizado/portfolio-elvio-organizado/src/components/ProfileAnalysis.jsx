import { analysis } from '@/data/content';

export default function ProfileAnalysis() {
  return (
    <section style={{ paddingTop: 40 }}>
      <div className="wrap">
        <div className="sec-head reveal">
          <div>
            <div className="kicker">01 — Análise do perfil</div>
            <h2>
              O que o seu Instagram
              <br />
              já diz sobre você
            </h2>
          </div>
          <p>{analysis.intro}</p>
        </div>
        <div className="analysis">
          {analysis.cards.map((card) => (
            <article key={card.title} className="a-card reveal">
              <label>{card.title}</label>
              <h3>{card.headline}</h3>
              <p>{card.text}</p>
              <div className="tags">
                {card.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
        <p
          style={{
            margin: '14px 2px 0',
            fontSize: 13,
            color: 'var(--muted)',
          }}
        >
          {analysis.note}
        </p>
      </div>
    </section>
  );
}
