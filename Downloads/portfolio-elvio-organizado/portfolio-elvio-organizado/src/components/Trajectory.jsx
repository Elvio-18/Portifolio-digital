import { trajectory } from '@/data/content';

export default function Trajectory() {
  return (
    <section
      id="trajetoria"
      style={{
        background: 'var(--surface)',
        borderTop: '1px solid var(--line)',
        borderBottom: '1px solid var(--line)',
      }}
    >
      <div className="wrap">
        <div className="sec-head reveal">
          <div>
            <div className="kicker">03 — Trajetória</div>
            <h2>
              Da sala de aula
              <br />
              ao back-end
            </h2>
          </div>
          <p>
            Três frentes que andam juntas: faculdade, formação complementar e
            criação de conteúdo.
          </p>
        </div>
        <div className="timeline reveal">
          {trajectory.map((step) => (
            <div key={step.title} className="t-item">
              <span className="t-date">{step.period}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
              <span className={`badge${step.labelLight ? ' light' : ''}`}>
                {step.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
