import { identity } from '@/data/content';
import RichText from './RichText';
import Routine from './Routine';

export default function Identity() {
  return (
    <section id="identidade">
      <div className="wrap">
        <div className="sec-head reveal">
          <div>
            <div className="kicker">06 — Identidade visual</div>
            <h2>
              FrameLab: limpo,
              <br />
              sóbrio, profissional
            </h2>
          </div>
        </div>
        <div className="identity">
          <div className="id-card reveal">
            <h3 style={{ margin: 0, fontSize: 18 }}>Paleta — tons neutros</h3>
            <p
              style={{
                color: 'var(--muted)',
                fontSize: 14.5,
                margin: '8px 0 0',
              }}
            >
              {identity.paletteIntro}
            </p>
            <div className="swatches">
              {identity.palette.map((color) => (
                <div key={color}>
                  <div
                    className="swatch"
                    style={{ background: color.toLowerCase() }}
                  />
                  <div className="swatch-label">{color}</div>
                </div>
              ))}
            </div>
            <p
              style={{
                fontSize: 13,
                color: 'var(--muted)',
                marginTop: 16,
              }}
            >
              <RichText segments={identity.typographySegments} />
            </p>
          </div>
          <div className="id-card reveal">
            <h3 style={{ margin: 0, fontSize: 18 }}>Princípios</h3>
            <ul className="principles">
              {identity.principles.map((principle, i) => (
                <li key={principle.title}>
                  <span className="num">{i + 1}</span>
                  <span>
                    <b>{principle.title}</b> {principle.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <Routine />
      </div>
    </section>
  );
}
