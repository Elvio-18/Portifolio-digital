import { routine } from '@/data/content';

export default function Routine() {
  return (
    <div style={{ marginTop: 28 }}>
      <div className="kicker" style={{ marginBottom: 12 }}>
        Rotina que sustenta o portfólio
      </div>
      <div className="routine">
        {routine.map((item) => (
          <div key={item.title} className="r-card reveal">
            <time>{item.time}</time>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
