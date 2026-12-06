import { profile, links } from '@/data/content';
import RichText from './RichText';

export default function Hero() {
  const { profileCard } = profile;

  return (
    <>
      <div className="wrap hero">
        <div className="hero-grid">
          <div>
            <span className="eyebrow">
              <span className="dot" />
              {profile.availability}
            </span>
            <h1>
              Código, design
              <br />
              e <em>rotina real</em>
              <br />
              de estudante.
            </h1>
            <p className="lead">
              <RichText segments={profile.leadSegments} />
            </p>
            <div className="hero-meta">
              {profile.badges.map((badge) => (
                <span key={badge} className="chip">
                  {badge}
                </span>
              ))}
            </div>
            <div className="hero-ctas">
              <a href="#projetos" className="btn btn-dark">
                Ver projetos ↓
              </a>
              <a href={links.linktree} className="btn">
                Meus links — Linktree ↗
              </a>
            </div>
            <p className="hero-note">→ {profile.heroNote}</p>
          </div>
          <div className="hero-visual reveal">
            <div className="hero-img">
              <img src={profile.heroPhoto} alt={profile.heroPhotoAlt} />
              <span className="hero-badge">
                <i />
                {profile.heroBadge}
              </span>
            </div>
            <div className="profile-card">
              <div className="avatar">
                <img src={profileCard.photo} alt={profileCard.photoAlt} />
              </div>
              <div>
                <h3>{profileCard.name}</h3>
                <p>{profileCard.subtitle}</p>
              </div>
              <div className="profile-stats">
                {profileCard.stats.map((stat) => (
                  <div key={stat.label}>
                    <b>{stat.value}</b>
                    <span>{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="topics">
        <div className="topics-track" id="topicsTrack">
          {[...profile.marquee, ...profile.marquee].map((topic, i) => (
            <span key={i} aria-hidden={i >= profile.marquee.length || undefined}>
              {topic}
              <i> •</i>
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
