import { education, experience } from "../data/portfolio";
import SectionHeading from "./SectionHeading";

function TimelineItem({ item, variant }) {
  return (
    <article className={`timeline__item timeline__item--${variant}`}>
      <span className="timeline__period">{item.period}</span>
      <h4 className="timeline__title">{item.title}</h4>
      <p className="timeline__place">{item.place ?? item.role}</p>
      <p className="timeline__text">{item.description}</p>

      {item.bullets && (
        <ul className="timeline__list">
          {item.bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
      )}
    </article>
  );
}

export default function Experience() {
  return (
    <section id="experiencia" className="section">
      <div className="container">
        <SectionHeading
          kicker="Trayectoria"
          title="Experiencia"
          description="Formación académica y equipos en los que he construido producto real."
        />

        <div className="timeline-grid">
          <div className="timeline reveal">
            <h3 className="timeline__heading">
              <i className="fa-solid fa-graduation-cap" aria-hidden="true" />
              Educación
            </h3>
            <div className="timeline__column">
              {education.map((item) => (
                <TimelineItem key={item.title} item={item} variant="edu" />
              ))}
            </div>
          </div>

          <div className="timeline reveal">
            <h3 className="timeline__heading">
              <i className="fa-solid fa-briefcase" aria-hidden="true" />
              Experiencia de trabajo
            </h3>
            <div className="timeline__column">
              {experience.map((item) => (
                <TimelineItem key={item.title} item={item} variant="work" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
