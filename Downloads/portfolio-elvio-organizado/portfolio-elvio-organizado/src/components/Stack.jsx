import { stack } from '@/data/content';

export default function Stack() {
  return (
    <section
      id="stack"
      style={{
        background: 'var(--bg2)',
        borderTop: '1px solid var(--line)',
        borderBottom: '1px solid var(--line)',
      }}
    >
      <div className="wrap">
        <div className="sec-head reveal">
          <div>
            <div className="kicker">05 — Stack</div>
            <h2>
              Habilidades em
              <br />
              construção
            </h2>
          </div>
          <p>
            Níveis honestos, baseados no que já foi praticado em aula e nos
            cursos — não em promessa.
          </p>
        </div>
        <div className="stack-grid">
          {stack.map((group) => (
            <div key={group.title} className="s-card reveal">
              <h3>
                {group.icon} {group.title}
              </h3>
              {group.items.map((skill) => (
                <div key={skill.name} className="skill">
                  <div className="skill-row">
                    <span>{skill.name}</span>
                    <span>{skill.level}</span>
                  </div>
                  <div className="bar">
                    <i style={{ width: `${skill.width}%` }} />
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
