import { profile } from '@/data/content';
import RichText from './RichText';

export default function About() {
  return (
    <section id="sobre" style={{ paddingTop: 8 }}>
      <div className="wrap">
        <div className="sec-head reveal">
          <div>
            <div className="kicker">02 — Sobre</div>
            <h2>
              Quem é o Elvio
              <br />
              fora do feed
            </h2>
          </div>
          <p>{profile.aboutIntro}</p>
        </div>
        <div className="about-grid">
          <div className="about-main reveal">
            {profile.about.map((paragraph, i) => (
              <p key={i}>
                <RichText segments={paragraph} />
              </p>
            ))}
            <h3 className="about-sub">Conhecimentos técnicos — do currículo</h3>
            <div className="tags">
              {profile.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
            <h3 className="about-sub">Como eu trabalho</h3>
            <div className="tags">
              {profile.softSkills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </div>
          <div className="facts">
            <div className="fact reveal">
              <b>Formação &amp; objetivo</b>
              <div>{profile.education.title}</div>
              <p>{profile.education.text}</p>
            </div>
            <div className="fact reveal">
              <b>Cursos &amp; certificações</b>
              <ul>
                {profile.courses.map((course) => (
                  <li key={course.name}>
                    {course.name} <span>{course.year}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="fact reveal">
              <b>Projetos — do currículo</b>
              <ul>
                {profile.communityProjects.map((project) => (
                  <li key={project.name}>
                    {project.name} <span>{project.year}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="fact reveal">
              <b>Projeto / Marca pessoal</b>
              <div>{profile.personalBrand.title}</div>
              <p>{profile.personalBrand.text}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
